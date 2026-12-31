// 2. adım: birleşik karolar (u.json, satır başına bir özellik) -> iç içe 9 kademeli harita verisi
// kullanım: node 2-kademeler.mjs <atlasVeri> <çalışmaKlasörü> <çıktıKlasörü>
import fs from 'fs'; import readline from 'readline';
const [,, AT, W, OUT] = process.argv;
const meta = JSON.parse(fs.readFileSync(AT + '/atlas2.regions.json')), uName = JSON.parse(fs.readFileSync(W + '/ilce-ad.json'));
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(1) + 's', ...a);
const V = 8388608, vx = [], vy = [], vid = new Map();
const vert = (x, y) => { const k = Math.round((x + 180) * 1e4) * 2e6 + Math.round((y + 90) * 1e4); let i = vid.get(k); if (i === undefined) { i = vx.length; vx.push(Math.round(x * 1e4) / 1e4); vy.push(Math.round(y * 1e4) / 1e4); vid.set(k, i); } return i; };
const mids = new Map();
// uzun kenarları iki komşu için aynı noktalardan böl (sonradan bölme yapabilmek için)
function edgePts(a, b) {
  const rev = a > b, lo = rev ? b : a, hi = rev ? a : b, dx = vx[hi] - vx[lo], dy = vy[hi] - vy[lo], n = Math.min(24, Math.floor(Math.hypot(dx * Math.cos(vy[lo] * Math.PI / 180), dy) / 0.06));
  if (n < 1) return [];
  const k = lo * V + hi; let m = mids.get(k);
  if (!m) { m = []; for (let i = 1; i <= n; i++) m.push(vert(vx[lo] + dx * i / (n + 1), vy[lo] + dy * i / (n + 1))); mids.set(k, m); }
  return rev ? [...m].reverse() : m;
}
const area = r => { let s = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; s += (vx[b] - vx[a]) * (Math.sin(vy[a] * Math.PI / 180) + Math.sin(vy[b] * Math.PI / 180)); } return s * Math.PI / 180 * 6371 * 6371 / 2; };
// --- karoları oku
const tiles = [];
for await (const line of readline.createInterface({ input: fs.createReadStream(W + '/u.json') })) {
  if (!line.startsWith('{')) continue; const f = JSON.parse(line.replace(/,$/, '')); if (f.properties.r == null || !f.geometry) continue;
  const rings = [];
  for (const p of f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates) for (const r of p) {
    const v = []; for (const c of r) { const i = vert(c[0], c[1]); if (v[v.length - 1] !== i) v.push(i); }
    if (v.length > 1 && v[0] === v[v.length - 1]) v.pop(); if (v.length < 3) continue;
    const o = []; for (let i = 0; i < v.length; i++) o.push(v[i], ...edgePts(v[i], v[(i + 1) % v.length])); rings.push(o);
  }
  if (rings.length) tiles.push({ r: f.properties.r, u: f.properties.u ?? -1, rings, a: Math.abs(rings.reduce((s, r) => s + area(r), 0)) });
}
log('karo', tiles.length, 'nokta', vx.length);
// --- bölge kökleri (Atlas Studio'da bölünmüş parçalar kendi iline döner)
const root = meta.regions.map((r, i) => r.p ?? i);
const uHome = new Map(), acc = new Map();
for (const t of tiles) { t.r = root[t.r]; if (t.u < 0) continue; const k = t.u * 10000 + t.r, s = (acc.get(k) || 0) + t.a; acc.set(k, s); }
for (const [k, a] of acc) { const u = Math.floor(k / 10000), r = k % 10000, h = uHome.get(u); if (!h || a > h[1]) uHome.set(u, [r, a]); }
// birim = (il, ilçe); evinin dışına taşan karolar komşu birime katılır
const units = [], uid = new Map();
const tu = tiles.map(t => { if (t.u >= 0 && uHome.get(t.u)[0] === t.r) { let k = uid.get(t.u); if (k === undefined) { k = units.length; units.push({ r: t.r, u: t.u }); uid.set(t.u, k); } return k; } return -1; });
const edges = new Map(); tiles.forEach((t, i) => t.rings.forEach(r => r.forEach((a, j) => edges.set(a * V + r[(j + 1) % r.length], i))));
const elen = (a, b) => Math.hypot((vx[a] - vx[b]) * Math.cos(vy[a] * Math.PI / 180), vy[a] - vy[b]);
let open = tiles.map((t, i) => i).filter(i => tu[i] < 0);
for (let pass = 0; open.length && pass < 40; pass++) {
  const next = [], set = [];
  for (const i of open) {
    const w = new Map(); for (const r of tiles[i].rings) r.forEach((a, j) => { const b = r[(j + 1) % r.length], n = edges.get(b * V + a); if (n !== undefined && n !== i && tu[n] >= 0 && tiles[n].r === tiles[i].r) w.set(tu[n], (w.get(tu[n]) || 0) + elen(a, b)); });
    let best = -1, bw = 0; for (const [k, l] of w) if (l > bw) { bw = l; best = k; }
    best >= 0 ? set.push([i, best]) : next.push(i);
  }
  if (!set.length) break; for (const [i, k] of set) tu[i] = k; open = next;
}
// hâlâ sahipsiz: büyükse kendi birimi, küçükse aynı ildeki en yakın birim
const regUnits = new Map(); units.forEach((u, k) => { if (!regUnits.has(u.r)) regUnits.set(u.r, []); regUnits.get(u.r).push(k); });
const cen = new Map(); tiles.forEach((t, i) => { if (tu[i] >= 0 && !cen.has(tu[i])) cen.set(tu[i], t.rings[0][0]); });
const lone = new Map();
for (const i of open) { const t = tiles[i], c = regUnits.get(t.r); if (c && t.a < 400) { let b = 0, d = 1e9; for (const k of c) { const q = elen(cen.get(k), t.rings[0][0]); if (q < d) { d = q; b = k; } } tu[i] = b; } else { let k = lone.get(t.r); if (k === undefined) { k = units.length; units.push({ r: t.r, u: -1 }); lone.set(t.r, k); } tu[i] = k; } }
// --- birimleri kenar kümesinden halkalara çevir
function trace(set) {
  const out = new Map(); for (const e of set) { const a = Math.floor(e / V), b = e % V; out.has(a) ? out.get(a).push(b) : out.set(a, [b]); }
  const rings = [];
  for (const [s, l] of out) while (l.length) {
    const r = [s]; let p = s, c = l.pop();
    while (c !== s) { r.push(c); const o = out.get(c); if (!o || !o.length) break; let k = 0; if (o.length > 1) { const ang = Math.atan2(vy[p] - vy[c], vx[p] - vx[c]); let bd = 9; o.forEach((n, i) => { let d = ang - Math.atan2(vy[n] - vy[c], vx[n] - vx[c]); while (d <= 1e-9) d += 2 * Math.PI; if (d < bd) { bd = d; k = i; } }); } p = c; c = o.splice(k, 1)[0]; }
    if (r.length > 2) rings.push(r);
  }
  return rings;
}
const sets = units.map(() => new Set());
tiles.forEach((t, i) => { const s = sets[tu[i]]; for (const r of t.rings) r.forEach((a, j) => { const b = r[(j + 1) % r.length]; if (!s.delete(b * V + a)) s.add(a * V + b); }); });
units.forEach((u, k) => { u.rings = trace(sets[k]); u.a = Math.abs(u.rings.reduce((s, r) => s + area(r), 0)); u.c = meta.regions[u.r].country; sets[k] = null; });
tiles.length = 0; edges.clear(); log('birim', units.length);
// --- ikiye bölme: iki sınır noktası arasında içerden geçen, dengeli ve kısa kiriş
const cross = (a, b, c) => (vx[b] - vx[a]) * (vy[c] - vy[a]) - (vy[b] - vy[a]) * (vx[c] - vx[a]);
function halve(u) {
  const rs = [...u.rings].sort((a, b) => Math.abs(area(b)) - Math.abs(area(a))), sgn = Math.sign(area(rs[0]));
  const outer = rs.filter(r => Math.sign(area(r)) === sgn), holes = rs.filter(r => Math.sign(area(r)) !== sgn), tot = u.a;
  const inR = (v, r) => { let k = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((vy[r[i]] > vy[v]) !== (vy[r[j]] > vy[v]) && vx[v] < (vx[r[j]] - vx[r[i]]) * (vy[v] - vy[r[i]]) / (vy[r[j]] - vy[r[i]]) + vx[r[i]]) k = !k; return k; };
  const withHoles = os => [...os, ...holes.filter(h => os.some(o => inR(h[0], o) || o.includes(h[0])))];
  if (outer.length > 1 && Math.abs(area(outer[0])) < tot * .75) return [withHoles([outer[0]]), withHoles(outer.slice(1))];
  const R = outer[0], n = R.length; if (n < 5) return null;
  const st = Math.max(1, Math.ceil(n / 44)), c = []; for (let i = 0; i < n; i += st) c.push(i);
  const P = [0]; const cl = Math.cos(vy[R[0]] * Math.PI / 180), X = i => vx[i] * cl; for (let i = 0; i < n; i++) { const a = R[i], b = R[(i + 1) % n]; P.push(P[i] + (X(a) - X(R[0])) * (vy[b] - vy[R[0]]) - (X(b) - X(R[0])) * (vy[a] - vy[R[0]])); }
  const A = P[n], cand = [], sq = Math.sqrt(Math.abs(A));
  for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) { const a = R[c[i]], b = R[c[j]]; const s = (P[c[j]] - P[c[i]] + (X(b) - X(R[0])) * (vy[a] - vy[R[0]]) - (X(a) - X(R[0])) * (vy[b] - vy[R[0]])) / A; const bal = Math.abs(s - .5); if (bal < .3) cand.push([Math.hypot(X(a) - X(b), vy[a] - vy[b]) / sq + bal * 3, c[i], c[j]]); }
  cand.sort((a, b) => a[0] - b[0]); const near = [R, ...holes];
  next: for (const [, i, j] of cand.slice(0, 90)) {
    const a = R[i], b = R[j]; if (a === b) continue;
    for (const r of near) for (let k = 0; k < r.length; k++) { const p = r[k], q = r[(k + 1) % r.length]; if (p === a || q === a || p === b || q === b) continue; if (cross(a, b, p) * cross(a, b, q) <= 0 && cross(p, q, a) * cross(p, q, b) <= 0) continue next; }
    const m = vert((vx[a] + vx[b]) / 2, (vy[a] + vy[b]) / 2); if (!inR(m, R)) continue;
    const mid = edgePts(a, b), r1 = [...R.slice(i, j + 1), ...[...mid].reverse()], r2 = [...R.slice(j), ...R.slice(0, i + 1), ...mid];
    const h1 = holes.filter(h => inR(h[0], r1)), rest = outer.slice(1).concat(holes.filter(h => !h1.includes(h)));
    return [[r1, ...h1], [r2, ...rest]];
  }
  return null;
}
// --- ülke başına kademe hedefleri
const byC = new Map(); units.forEach((u, k) => { if (!byC.has(u.c)) byC.set(u.c, []); byC.get(u.c).push(k); });
const plan = new Map();
for (const [c, l] of byC) {
  const A = l.reduce((s, k) => s + units[k].a, 0), regs = new Set(l.map(k => units[k].r)).size, n2 = l.filter(k => units[k].u >= 0).length, m1 = A / regs, q = n2 / regs;
  const t1 = regs < 4 ? 3 : m1 < 1300 ? 9 : regs >= 60 || (m1 < 9000 && regs >= 15) ? 7 : 3;
  const t2 = t1 === 9 ? 0 : t1 === 7 ? (q >= 2.5 ? 9 : 0) : q >= 12 || (q >= 2.5 && A / n2 < 1500) ? 9 : q >= 2.5 ? 7 : 0;
  const n = {}; n[t1] = regs; if (t2) n[t2] = n2;
  n[7] ??= n[9] ? n[9] / 12 : n[3] * 6; n[9] ??= Math.min(n[7] * 12, Math.max(n[7], A / 1000)); n[3] ??= n[7] / 6;
  n[3] = Math.max(1, n[3]); n[7] = Math.max(n[3], Math.min(n[7], Math.max(1, A / 250))); n[9] = Math.max(n[7], n[9]);
  const g = (a, b, t) => a * Math.pow(b / a, t); n[2] = Math.max(1, n[3] / 2.5); n[4] = g(n[3], n[7], .25); n[5] = g(n[3], n[7], .5); n[6] = g(n[3], n[7], .75); n[8] = g(n[7], n[9], .5);
  for (const k in n) n[k] = Math.max(1, Math.round(n[k])); plan.set(c, { t1, t2, n, A });
  // gerçek ilçe yoksa en büyükleri bölerek hedefe ulaş
  if (t2 !== 9) { const q = l.slice().sort((a, b) => units[a].a - units[b].a); let cnt = l.length;
    while (cnt < n[9] && q.length) { const k = q.pop(), u = units[k], h = u.a > 50 && halve(u); if (!h) continue; const nu = { ...u, rings: h[1] }; u.rings = h[0]; u.a = Math.abs(u.rings.reduce((s, r) => s + area(r), 0)); nu.a = Math.abs(nu.rings.reduce((s, r) => s + area(r), 0)); const id = units.length; units.push(nu); l.push(id); cnt++; for (const z of [k, id]) { let lo = 0, hi = q.length; while (lo < hi) { const m = lo + hi >> 1; units[m >= 0 ? q[m] : 0].a < units[z].a ? lo = m + 1 : hi = m; } q.splice(lo, 0, z); } } }
}
log('bölünmüş birim', units.length, 'TUR', JSON.stringify(plan.get('TUR')), 'DEU', JSON.stringify(plan.get('DEU')));
// --- komşuluk
const N = units.length, E = new Map(); units.forEach((u, k) => u.rings.forEach(r => r.forEach((a, j) => E.set(a * V + r[(j + 1) % r.length], k))));
const adj = Array.from({ length: N }, () => new Map());
for (const [e, k] of E) { const a = Math.floor(e / V), b = e % V, o = E.get(b * V + a); if (o !== undefined && o !== k) adj[k].set(o, (adj[k].get(o) || 0) + elen(a, b)); }
units.forEach(u => { let r = u.rings[0]; for (const q of u.rings) if (Math.abs(area(q)) > Math.abs(area(r))) r = q; let x = 0, y = 0; for (const v of r) { x += vx[v]; y += vy[v]; } u.x = x / r.length; u.y = y / r.length; });
// --- iç içe birleştirme: 8'den 2'ye
const par = {}; let cur = new Int32Array(N).map((_, i) => i);
for (const [c, l] of byC) for (const k of l) units[k].cc = c;
function merge(ids, target, gOf, conOf) { // ids: şimdiki düğümler
  const node = new Map(); for (const g of ids) node.set(g.id, g); let cnt = node.size; const done = [];
  const heap = [...node.values()]; const push = g => { heap.push(g); let i = heap.length - 1; while (i) { const p = i - 1 >> 1; if (heap[p].w <= heap[i].w) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], e = heap.pop(); if (heap.length) { heap[0] = e; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1].w < heap[c].w) c++; if (heap[i].w <= heap[c].w) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return t; };
  heap.sort((a, b) => a.w - b.w); const byCon = new Map(); for (const g of node.values()) { if (!byCon.has(g.con)) byCon.set(g.con, new Set()); byCon.get(g.con).add(g); }
  while (cnt > target && heap.length) {
    const g = pop(); if (g.dead || g.v !== undefined && g.stale) continue;
    let best = null, bs = -1; for (const [o, len] of g.adj) { const h = node.get(o); if (!h || h.con !== g.con) continue; const s = len / Math.sqrt(h.w + g.w) / Math.pow(h.w + g.w, .35); if (s > bs) { bs = s; best = h; } }
    if (!best) { let d = 1e9; const S = byCon.get(g.con); if (S.size > 1) for (const h of S) if (h !== g) { const q = Math.hypot((h.x - g.x) * Math.cos(g.y * Math.PI / 180), h.y - g.y); if (q < d) { d = q; best = h; } } if (!best) continue; }
    const m = { id: g.id, con: g.con, w: g.w + best.w, x: (g.x * g.w + best.x * best.w) / (g.w + best.w), y: (g.y * g.w + best.y * best.w) / (g.w + best.w), adj: new Map(g.adj), mem: g.mem.length > best.mem.length ? (g.mem.push(...best.mem), g.mem) : (best.mem.push(...g.mem), best.mem) };
    for (const [o, len] of best.adj) m.adj.set(o, (m.adj.get(o) || 0) + len); m.adj.delete(g.id); m.adj.delete(best.id);
    for (const [o, len] of best.adj) { const h = node.get(o); if (h && h !== g) { h.adj.delete(best.id); h.adj.set(g.id, (h.adj.get(g.id) || 0) + len); } }
    g.dead = best.dead = true; node.delete(best.id); node.set(m.id, m); const S = byCon.get(g.con); S.delete(g); S.delete(best); S.add(m); push(m); cnt--;
  }
  return node;
}
for (let k = 8; k >= 2; k--) {
  const nxt = new Int32Array(N);
  for (const [c, l] of byC) {
    const p = plan.get(c), con = i => { const u = units[i]; if (p.t1 === k || (p.t2 !== k && p.t1 < k)) return 'r' + u.r; if (p.t2 === k || p.t2 && p.t2 < k) return 'r' + u.r + 'u' + u.u; return 'c'; };
    const g = new Map(); for (const i of l) { const id = cur[i]; let n = g.get(id); if (!n) g.set(id, n = { id, con: con(i), w: 0, x: 0, y: 0, adj: new Map(), mem: [] }); n.mem.push(i); n.w += units[i].a; n.x += units[i].x * units[i].a; n.y += units[i].y * units[i].a; for (const [o, len] of adj[i]) if (cur[o] !== id && units[o].cc === c) n.adj.set(cur[o], (n.adj.get(cur[o]) || 0) + len); }
    for (const n of g.values()) { n.x /= n.w; n.y /= n.w; }
    const target = p.t1 === k || p.t2 === k ? 1 : p.n[k];
    for (const n of merge([...g.values()], target).values()) { const id = Math.min(...[n.mem.reduce((a, b) => a < b ? a : b)]); for (const i of n.mem) nxt[i] = id; }
  }
  par[k] = nxt; cur = nxt; log('kademe', k, new Set(nxt).size);
}
// --- nüfus ve şehirler
const grid = new Map(); units.forEach((u, k) => { let x0 = 999, x1 = -999, y0 = 99, y1 = -99; for (const r of u.rings) for (const v of r) { x0 = Math.min(x0, vx[v]); x1 = Math.max(x1, vx[v]); y0 = Math.min(y0, vy[v]); y1 = Math.max(y1, vy[v]); } u.b = [x0, y0, x1, y1]; for (let x = Math.floor(x0); x <= x1; x++) for (let y = Math.floor(y0); y <= y1; y++) { const g = x * 1000 + y; grid.has(g) ? grid.get(g).push(k) : grid.set(g, [k]); } });
const at = (x, y) => { for (const k of grid.get(Math.floor(x) * 1000 + Math.floor(y)) || []) { const u = units[k]; if (x < u.b[0] || x > u.b[2] || y < u.b[1] || y > u.b[3]) continue; let q = false; for (const r of u.rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((vy[r[i]] > y) !== (vy[r[j]] > y) && x < (vx[r[j]] - vx[r[i]]) * (y - vy[r[i]]) / (vy[r[j]] - vy[r[i]]) + vx[r[i]]) q = !q; if (q) return k; } return -1; };
const cities = []; for (const c of meta.cities) { let k = at(c[2], c[3]); if (k < 0) for (let t = 1; t < 17 && k < 0; t++) k = at(c[2] + Math.cos(t * .785) * .04 * Math.ceil(t / 8), c[3] + Math.sin(t * .785) * .04 * Math.ceil(t / 8)); if (k < 0) continue; cities.push([c[0], Math.round(c[2] * 1e3), Math.round(c[3] * 1e3), c[4], c[5], k]); units[k].cp = (units[k].cp || 0) + c[4]; if (!units[k].cb || c[4] > units[k].cb[1]) units[k].cb = [c[0], c[4]]; }
for (const [c, l] of byC) { const P = meta.countries.find(q => q.code === c)?.pop || 0, urb = l.reduce((s, k) => s + (units[k].cp || 0), 0), f = urb ? Math.min(1, P * .55 / urb) : 0, rest = P - urb * f, W2 = l.reduce((s, k) => s + Math.sqrt(units[k].a), 0); for (const k of l) units[k].pop = Math.round((units[k].cp || 0) * f + rest * Math.sqrt(units[k].a) / W2); }
// --- yaylar: aynı (sol, sağ) çiftine ait ardışık kenarlar
const eo = (a, b) => { const o = E.get(a * V + b); return o === undefined ? -1 : o; }, deg = new Map(), used = new Set(), arcs = [];
for (const e of E.keys()) { const a = Math.floor(e / V), b = e % V; if (E.has(b * V + a) && a > b) continue; deg.set(a, (deg.get(a) || 0) + 1); deg.set(b, (deg.get(b) || 0) + 1); }
const dp = pts => { const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1; const st = [[0, pts.length - 1]]; while (st.length) { const [i, j] = st.pop(); let m = 0, mi = -1; const ax = vx[pts[i]], ay = vy[pts[i]], dx = vx[pts[j]] - ax, dy = vy[pts[j]] - ay, L = Math.hypot(dx, dy); for (let k = i + 1; k < j; k++) { const px = vx[pts[k]] - ax, py = vy[pts[k]] - ay, q = L ? Math.abs(px * dy - py * dx) / L : Math.hypot(px, py); if (q > m) { m = q; mi = k; } } if (m > .0035) { keep[mi] = 1; st.push([i, mi], [mi, j]); } } return pts.filter((_, i) => keep[i]); };
for (const pass of [0, 1]) units.forEach((u, k) => u.rings.forEach(r => { const n = r.length; for (let j = 0; j < n; j++) { const a = r[j], b = r[(j + 1) % n]; if (used.has(a * V + b) || (!pass && deg.get(a) === 2)) continue; const o = eo(b, a), pts = [a]; let i = j; for (;;) { const p = r[i % n], q = r[(i + 1) % n]; used.add(p * V + q); used.add(q * V + p); pts.push(q); i++; if (deg.get(q) !== 2 || q === a || eo(r[(i + 1) % n], q) !== o || used.has(q * V + r[(i + 1) % n])) break; } arcs.push([k, o, dp(pts)]); } }));
log('yay', arcs.length, 'nokta', arcs.reduce((s, a) => s + a[2].length, 0));
// kıyı yönü denizde -1; bütün birimleri ülke, 2..8 kademe sırasına diz ki tekrarlar sıkışsın
const cl = [...byC.keys()].sort(), ci = new Map(cl.map((c, i) => [c, i])), ord = units.map((_, i) => i).sort((a, b) => { let d = ci.get(units[a].cc) - ci.get(units[b].cc); for (let k = 2; k <= 8 && !d; k++) d = par[k][a] - par[k][b]; return d || a - b; }), pos = new Int32Array(N); ord.forEach((o, i) => pos[o] = i);
const bytes = []; const uv = n => { while (n > 127) { bytes.push(n % 128 | 128); n = Math.floor(n / 128); } bytes.push(n); }, sv = n => uv(n < 0 ? -n * 2 - 1 : n * 2);
arcs.sort((a, b) => pos[a[0]] - pos[b[0]]); uv(arcs.length); let L = 0, X = 0, Y = 0;
for (const [l, r, p] of arcs) { uv(pos[l] - L); L = pos[l]; r < 0 ? uv(0) : sv(pos[r] - L || 0), 0; uv(p.length); for (const v of p) { const x = Math.round(vx[v] * 1e3), y = Math.round(vy[v] * 1e3); sv(x - X); sv(y - Y); X = x; Y = y; } }
fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(OUT + '/yaylar.txt', Buffer.from(bytes).toString('base64'));
// kademe sınırları: k kademesinde yeni grup başlıyorsa bit açık
const lvl = ord.map((o, i) => { if (!i) return 0; const p = ord[i - 1]; if (units[o].cc !== units[p].cc) return 1; for (let k = 2; k <= 8; k++) if (par[k][o] !== par[k][p]) return k; return 9; });
const latin = s => s && /^[\p{Script=Latin}\d\s.,'’`()\-\/&]+$/u.test(s);
const tidy = s => { s = s.trim().replace(/\s+/g, ' '); return s === s.toUpperCase() && s.length > 3 ? s.toLowerCase().replace(/(^|[\s\-(])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) : s; };
const nm = units.map(u => { const n = u.u >= 0 ? uName[u.u][1] : ''; return latin(n) && !/^\d+$/.test(n) ? tidy(n) : u.cb ? u.cb[0] : meta.regions[u.r].nameTr || meta.regions[u.r].name; });
const gdp = {}; try { for (const f of JSON.parse(fs.readFileSync(W + '/../geo/ne_50m_admin_0_countries.json')).features) gdp[f.properties.ADM0_A3] = f.properties.GDP_MD; } catch {}
const countries = cl.map(c => { const m = meta.countries.find(q => q.code === c) || {}, sv = (m.sov || c).replace(/.$/, ''), h = m.type === 'Dependency' || m.type === 'Lease' || m.type === 'Country' ? { GB: 'GBR', FR: 'FRA', US: 'USA', DN: 'DNK', NL: 'NLD', AU: 'AUS', NZ: 'NZL', FI: 'FIN', CH: 'CHN', KA: 'KAZ', CU: 'CUB' }[sv] : { GIB: 'GBR', IOT: 'GBR', FLK: 'GBR' }[c]; return { k: c, n: m.nameTr || c, i: m.iso2 || '', p: m.pop || 0, g: gdp[c] || 0, b: h && h !== c ? h : undefined, cap: m.capital }; });
const cityIx = new Map(meta.cities.map((c, i) => [c, i])); countries.forEach(c => { const q = meta.cities[c.cap]; delete c.cap; if (q) { const j = cities.findIndex(z => z[0] === q[0] && Math.abs(z[1] - q[2] * 1e3) < 2); if (j >= 0) c.h = j; } });
// iller: her birimin gerçek ili (ad için)
const provs = [], pi = new Map(), pr = ord.map(o => { const r = units[o].r; if (!pi.has(r)) { pi.set(r, provs.length); provs.push(meta.regions[r].nameTr || meta.regions[r].name); } return pi.get(r); });
cities.forEach(c => c[5] = pos[c[5]]);
fs.writeFileSync(OUT + '/harita.json', JSON.stringify({ surum: 1, ulkeler: countries, seviye: lvl.join(''), ad: nm && ord.map(o => nm[o]), il: pr, iller: provs, alan: ord.map(o => Math.max(1, Math.round(units[o].a))), nufus: ord.map(o => units[o].pop), sehirler: cities, tip: Object.fromEntries([...plan].map(([c, p]) => [c, [p.t1, p.t2]])) }));
log('bitti', fs.statSync(OUT + '/yaylar.txt').size, fs.statSync(OUT + '/harita.json').size);
