// Harita çekirdeği: yaylar (iki yanındaki parçayı bilen çizgiler) üstüne kurulu topoloji.
// Kademeler, seçim, kesme ve ülke yüzeyleri hep bu yaylardan türetilir.
export const EN = 4096;
export const X = lon => (lon + 180) / 360 * EN;
export const Y = lat => EN / 2 * .62 - EN / (2 * Math.PI) * 1.25 * Math.log(Math.tan(Math.PI / 4 + .4 * lat * Math.PI / 180));
export const BOY = Y(-60);
/** x'i haritanın içine sarar: dünya yatayda devamlıdır */
export const sar = x => ((x % EN) + EN) % EN;
const H = 8, GX = EN / H; // ızgara hücresi
const buyut = (d, n) => { if (n <= d.length) return d; const y = new d.constructor(Math.ceil(n * 1.25)); y.set(d); return y; };

export class Harita {
  constructor(m, b64) {
    const s = atob(b64), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    let p = 0; const uv = () => { let r = 0, k = 1, c; do { c = b[p++]; r += (c & 127) * k; k *= 128; } while (c > 127); return r; }, sv = () => { const n = uv(); return n % 2 ? -(n + 1) / 2 : n / 2; };
    const n = uv(); this.nY = n; this.L = new Int32Array(n * 1.2 | 0); this.R = new Int32Array(this.L.length); this.B = new Uint32Array(this.L.length); this.S = new Uint32Array(this.L.length); this.D1 = new Int32Array(this.L.length); this.D2 = new Int32Array(this.L.length);
    this.x = new Float32Array(2e6); this.y = new Float32Array(2e6); this.w = new Uint8Array(2e6); this.nP = 0; this.nD = 0;
    const dug = new Map(), yL = new Map(); let l = 0, qx = 0, qy = 0;
    const d = (a, c) => { const k = a * 200000 + c; let v = dug.get(k); if (v === undefined) dug.set(k, v = this.nD++); return v; };
    for (let a = 0; a < n; a++) {
      l += uv(); const dr = sv(); this.L[a] = l; this.R[a] = dr ? l + dr : -1; const c = uv(); this.B[a] = this.nP; if (this.nP + c > this.x.length) { this.x = buyut(this.x, this.nP + c); this.y = buyut(this.y, this.nP + c); this.w = buyut(this.w, this.nP + c); }
      for (let i = 0; i < c; i++) { qx += sv(); qy += sv(); let yy = yL.get(qy); if (yy === undefined) yL.set(qy, yy = Y(qy / 1e3)); this.x[this.nP] = X(qx / 1e3); this.y[this.nP++] = yy; if (!i) this.D1[a] = d(qx, qy); if (i === c - 1) this.D2[a] = d(qx, qy); }
      this.S[a] = this.nP;
    }
    const N = this.n = m.seviye.length; this.N0 = N; this.meta = m;
    this.kok = Int32Array.from({ length: N }, (_, i) => i); this.alt = new Uint8Array(N); // kesilmiş parçanın kökeni ve derinliği
    this.yari = Int32Array.from(this.kok); this.alan = Float64Array.from(m.alan); this.nufus = Float64Array.from(m.nufus); this.ulke = new Int16Array(N);
    this.ust = Array.from({ length: 10 }, () => new Int32Array(N)); const son = new Int32Array(10); let u = -1;
    for (let i = 0; i < N; i++) { const k = +m.seviye[i]; if (k <= 1) u++; for (let j = Math.max(1, k); j < 10; j++) son[j] = i; for (let j = 1; j < 10; j++) this.ust[j][i] = j === 9 ? i : son[j]; this.ulke[i] = u; }
    this.agirlik();
    this.izgara = new Map(); for (let a = 0; a < n; a++) this.izgarayaKoy(a);
    this.merkez = new Float32Array(N * 2.4 | 0); this.kiyi = new Uint8Array(N); this.merkezle();
  }
  izgarayaKoy(a) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = this.B[a]; i < this.S[a]; i++) { const x = this.x[i], y = this.y[i]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    for (let gy = Math.floor(y0 / H); gy <= y1 / H; gy++) for (let gx = Math.floor(x0 / H); gx <= x1 / H; gx++) { const g = gy * GX + gx, l = this.izgara.get(g); l ? l.push(a) : this.izgara.set(g, [a]); } }
  agirlik() { // parça -> yaylar
    const c = new Uint32Array(this.n + 1); for (let a = 0; a < this.nY; a++) { c[this.L[a] + 1]++; if (this.R[a] >= 0) c[this.R[a] + 1]++; }
    for (let i = 0; i < this.n; i++) c[i + 1] += c[i]; const q = c.slice(), y = new Uint32Array(c[this.n]); for (let a = 0; a < this.nY; a++) { y[q[this.L[a]]++] = a; if (this.R[a] >= 0) y[q[this.R[a]]++] = a; } this.pb = c; this.py = y; this.pd = new Map();
  }
  lonx(v) { return X(v / 1e3); }
  laty(v) { return Y(v / 1e3); }
  yaylar(p) { return this.pd.get(p) || (p < this.N0 ? this.py.subarray(this.pb[p], this.pb[p + 1]) : []); }
  merkezle() { const n = this.n, k = new Float64Array(n), sx = new Float64Array(n), sy = new Float64Array(n); for (let a = 0; a < this.nY; a++) { const l = this.L[a], r = this.R[a]; if (r < 0) this.kiyi[l] = 1; for (let i = this.B[a] + 1; i < this.S[a]; i++) this.parcaTopla(l, r, i, k, sx, sy); } for (let i = 0; i < n; i++) { this.merkez[2 * i] = k[i] ? sx[i] / k[i] : 0; this.merkez[2 * i + 1] = k[i] ? sy[i] / k[i] : 0; } this.dikisMerkez(); }
  /** 180. boylamda harita ikiye ayrılır ama aynı parça iki yanda sürer: bu parçaların ortasını birleştirerek bul */
  dikis() { const S = [], g = new Set(); for (let gy = 0; gy <= BOY / H; gy++) for (const a of this.izgara.get(gy * GX) || []) { if (g.has(a)) continue; g.add(a); for (let i = this.B[a] + 1; i < this.S[a]; i++) if (this.x[i] <= 0 && this.x[i - 1] <= 0 && this.y[i] !== this.y[i - 1]) S.push([this.L[a], this.y[i - 1], this.y[i]]); } return S; }
  dikisMerkez() { for (const p of new Set(this.dikis().map(q => q[0]))) { let k = 0, X = 0, Y = 0; for (const a of this.yaylar(p)) for (let i = this.B[a] + 1; i < this.S[a]; i++) { const x = (this.x[i] + this.x[i - 1]) / 2, u = Math.hypot(this.x[i] - this.x[i - 1], this.y[i] - this.y[i - 1]) + 1e-9; k += u; X += u * (x < EN / 2 ? x + EN : x); Y += u * (this.y[i] + this.y[i - 1]) / 2; } if (k) { this.merkez[2 * p] = sar(X / k); this.merkez[2 * p + 1] = Y / k; } } }
  parcaTopla(l, r, i, k, sx, sy) { // kenar uzunluğu ağırlıklı orta
    const x = (this.x[i] + this.x[i - 1]) / 2, y = (this.y[i] + this.y[i - 1]) / 2, u = Math.hypot(this.x[i] - this.x[i - 1], this.y[i] - this.y[i - 1]) + 1e-6; k[l] += u; sx[l] += x * u; sy[l] += y * u; if (r >= 0) { k[r] += u; sx[r] += x * u; sy[r] += y * u; } }
  komsular(p, f) { for (const a of this.yaylar(p)) { const o = this.L[a] === p ? this.R[a] : this.L[a]; if (o >= 0 && o !== p) f(o); } if (this.kat) { const k = this.kat.get(p); if (k) for (const q of k) f(q); } }
  /** bir parçanın verilen kademedeki kümesi */
  dugum(p, k) { return k >= 11 ? p : k === 10 ? 1e7 + this.yari[p] : this.ust[k][this.kok[p]]; }
  kumeyiAc(id, k, f) { // kümedeki bütün parçalar
    if (k >= 11) return f(id); if (k === 10) { const y = id - 1e7; for (let i = 0; i < this.n; i = i ? i + 1 : 1) if (this.yari[i] === y) f(i); return; }
    const u = this.ust[k]; for (let i = id; i < this.N0 && u[i] === id; i++) f(i); for (let i = this.N0; i < this.n; i++) if (u[this.kok[i]] === id) f(i); }
  /** noktanın parçası: sağa giden ışının ilk kestiği kenarın hangi yanındayız? */
  bul(x, y, ham) {
    if (!ham) x = sar(x);
    const gy = Math.floor(y / H); let ex = 1e9, e = -1;
    for (let gx = Math.floor(x / H); gx < GX + 1; gx++) { for (const a of this.izgara.get(gy * GX + gx) || []) for (let i = this.B[a] + 1; i < this.S[a]; i++) { const y0 = this.y[i - 1], y1 = this.y[i]; if (y0 > y === y1 > y) continue; const q = this.x[i - 1] + (this.x[i] - this.x[i - 1]) * (y - y0) / (y1 - y0); if (q > x && q < ex) { ex = q; e = y1 > y0 ? this.R[a] : this.L[a]; } } if (ex < (gx + 1) * H) break; }
    return e;
  }
  /** ayrıntı düzeyi: her noktanın önemini (Douglas-Peucker) ilk kullanımda hesapla */
  onem(a) { const b = this.B[a], s = this.S[a]; if (this.w[b] === 9) return; this.w[b] = this.w[s - 1] = 9; const st = [[b, s - 1]]; while (st.length) { const [i, j] = st.pop(); if (j - i < 2) continue; const ax = this.x[i], ay = this.y[i], dx = this.x[j] - ax, dy = this.y[j] - ay, U = Math.hypot(dx, dy); let m = 0, mi = i + 1; for (let k = i + 1; k < j; k++) { const px = this.x[k] - ax, py = this.y[k] - ay, q = U ? Math.abs(px * dy - py * dx) / U : Math.hypot(px, py); if (q > m) { m = q; mi = k; } } this.w[mi] = m > 1.2 ? 4 : m > .4 ? 3 : m > .12 ? 2 : 1; st.push([i, mi], [mi, j]); } }
  /** yaylardan kapalı alan yolu; yan(a) => 1 ileri, -1 geri, 0 alma */
  yol(liste, yan, lod, P = new Path2D()) {
    const bas = new Map(); for (const a of liste) { const v = yan(a); if (!v) continue; const s = v > 0 ? this.D1[a] : this.D2[a], l = bas.get(s); l ? l.push(v > 0 ? a : ~a) : bas.set(s, [v > 0 ? a : ~a]); }
    const nokta = (r, ilk) => { const a = r < 0 ? ~r : r; if (lod > 1) this.onem(a); const b = this.B[a], s = this.S[a]; if (r >= 0) { for (let i = ilk ? b : b + 1; i < s; i++) if (lod < 2 || this.w[i] >= lod) ilk ? (P.moveTo(this.x[i], this.y[i]), ilk = 0) : P.lineTo(this.x[i], this.y[i]); } else for (let i = ilk ? s - 1 : s - 2; i >= b; i--) if (lod < 2 || this.w[i] >= lod) ilk ? (P.moveTo(this.x[i], this.y[i]), ilk = 0) : P.lineTo(this.x[i], this.y[i]); return r >= 0 ? this.D2[a] : this.D1[a]; };
    for (const [s, l] of bas) while (l.length) { let u = nokta(l.pop(), 1); while (u !== s) { const o = bas.get(u); if (!o || !o.length) break; u = nokta(o.pop(), 0); } P.closePath(); }
    return P;
  }
  cizgi(P, a, lod) { if (lod > 1) this.onem(a); const b = this.B[a], s = this.S[a]; let q = this.x[b]; P.moveTo(q, this.y[b]); for (let i = b + 1; i < s; i++) if (lod < 2 || this.w[i] >= lod) { const x = this.x[i]; if (x === q && (x <= 0 || x >= EN)) P.moveTo(x, this.y[i]); else P.lineTo(x, this.y[i]); q = x; } } // harita dikişi çizilmez
  /** görünür dikdörtgendeki yaylar */
  *gorunen(x0, y0, x1, y1, D) { if (!D) { if (!this.damga || this.damga.length < this.nY) this.damga = new Uint32Array(this.L.length); D = this.damga; } const t = this.tur = (this.tur || 0) + 1; for (let gy = Math.floor(y0 / H); gy <= y1 / H; gy++) for (let gx = Math.max(0, Math.floor(x0 / H)); gx <= Math.min(GX, x1 / H); gx++) for (const a of this.izgara.get(gy * GX + gx) || []) if (D[a] !== t) { D[a] = t; yield a; } }

  // ------------------------------------------------------------------ kesme
  yayEkle(l, r, xs, ys, d1, d2) { const a = this.nY++; for (const k of ['L', 'R', 'B', 'S', 'D1', 'D2']) this[k] = buyut(this[k], this.nY); for (const k of ['x', 'y', 'w']) this[k] = buyut(this[k], this.nP + xs.length); this.L[a] = l; this.R[a] = r; this.B[a] = this.nP; for (let i = 0; i < xs.length; i++) { this.x[this.nP] = xs[i]; this.y[this.nP] = ys[i]; this.w[this.nP++] = 0; } this.S[a] = this.nP; this.D1[a] = d1; this.D2[a] = d2; this.izgarayaKoy(a); return a; }
  sahipListe(p) { let l = this.pd.get(p); if (!l) this.pd.set(p, l = [...this.yaylar(p)]); return l; }
  parcaEkle(a, oran, tur) { const n = this.n++; for (const k of ['kok', 'yari', 'alt', 'alan', 'nufus', 'ulke', 'kiyi']) this[k] = buyut(this[k], this.n); this.merkez = buyut(this.merkez, this.n * 2); this.kok[n] = this.kok[a]; this.alt[n] = this.alt[a] = Math.min(2, this.alt[a] + (tur ? 1 : 0)); this.yari[n] = tur && this.alt[n] === 2 ? this.yari[a] : n; this.ulke[n] = this.ulke[a]; this.alan[n] = this.alan[a] * oran; this.alan[a] *= 1 - oran; this.nufus[n] = this.nufus[a] * oran; this.nufus[a] *= 1 - oran; this.pd.set(n, []); return n; }
  halkalar(p) { const bas = new Map(), out = []; for (const a of this.yaylar(p)) { if (this.L[a] === this.R[a]) continue; const f = this.L[a] === p, s = f ? this.D1[a] : this.D2[a]; (bas.get(s) || bas.set(s, []).get(s)).push(f ? a : ~a); } for (const [s, l] of bas) while (l.length) { const h = []; let r = l.pop(); for (;;) { const a = r < 0 ? ~r : r; if (r >= 0) for (let i = this.B[a]; i < this.S[a] - 1; i++) h.push(this.x[i], this.y[i]); else for (let i = this.S[a] - 1; i > this.B[a]; i--) h.push(this.x[i], this.y[i]); const u = r >= 0 ? this.D2[a] : this.D1[a]; if (u === s) break; const o = bas.get(u); if (!o || !o.length) break; r = o.pop(); } out.push(h); } return out; }
  olcu(p) { let s = 0; for (const h of this.halkalar(p)) for (let i = 0, j = h.length - 2; i < h.length; j = i, i += 2) s += h[j] * h[i + 1] - h[i] * h[j + 1]; return Math.abs(s / 2); }
  /** kapalı çokgenle kes. Döner: {ic: içerde kalan parçalar, yeni: [[eski, yeni]...]}. sadece: yalnız bu parçaları kes */
  kes(sekil, sadece = null, tur = 0) {
    let S = []; for (const [x, y] of sekil) { const q = S[S.length - 1]; if (!q || Math.hypot(q[0] - x, q[1] - y) > 1e-3) S.push([x + 1.37e-4, y + 2.11e-4]); }
    if (S.length > 2 && Math.hypot(S[0][0] - S[S.length - 1][0], S[0][1] - S[S.length - 1][1]) < 1e-3) S.pop(); if (S.length < 3) return { ic: [], yeni: [] };
    let al = 0; S.forEach((q, i) => { const w = S[(i + 1) % S.length]; al += q[0] * w[1] - w[0] * q[1]; }); if (al > 0) S.reverse(); // ekranda saat yönünün tersi: içerisi solda
    const n = S.length, kesim = Array.from({ length: n }, () => []), bak = new Map(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    S.forEach(([x, y], i) => { const [u, v] = S[(i + 1) % n]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); const ax = Math.min(x, u), bx = Math.max(x, u), ay = Math.min(y, v), by = Math.max(y, v); for (let gy = Math.floor(ay / H); gy <= by / H; gy++) for (let gx = Math.floor(ax / H); gx <= bx / H; gx++) for (const a of this.izgara.get(gy * GX + gx) || []) { if (sadece && !sadece.has(this.L[a]) && !sadece.has(this.R[a])) continue; let q = bak.get(a); if (!q) bak.set(a, q = new Set()); q.add(i); } });
    const ici = (px, py) => { if (px < x0 || px > x1 || py < y0 || py > y1) return false; let k = false; for (let i = 0, j = n - 1; i < n; j = i++) if (S[i][1] > py !== S[j][1] > py && px < (S[j][0] - S[i][0]) * (py - S[i][1]) / (S[j][1] - S[i][1]) + S[i][0]) k = !k; return k; };
    const dokunan = new Set(), yy = [];
    for (const [a, ks] of bak) {
      const vur = []; for (let i = this.B[a] + 1; i < this.S[a]; i++) for (const k of ks) { const [px, py] = S[k], [qx, qy] = S[(k + 1) % n], ax = this.x[i - 1], ay = this.y[i - 1], dx = this.x[i] - ax, dy = this.y[i] - ay, ex = qx - px, ey = qy - py, d = dx * ey - dy * ex; if (!d) continue; const t = ((px - ax) * ey - (py - ay) * ex) / d, s = ((px - ax) * dy - (py - ay) * dx) / d; if (t >= 0 && t < 1 && s >= 0 && s < 1) vur.push([i - this.B[a], t, k, s, ax + dx * t, ay + dy * t]); }
      if (vur.length) yy.push([a, vur.sort((p, q) => p[0] - q[0] || p[1] - q[1])]);
    }
    for (const [a, vur] of yy) { // yayı kesişimlerde böl
      const l = this.L[a], r = this.R[a], b = this.B[a], e = this.S[a], sd = this.D2[a], px = [...this.x.subarray(b, e)], py = [...this.y.subarray(b, e)]; let i0 = 0, bx = null, bd = this.D1[a]; const par = [];
      for (const [i, , k, s, x, y] of vur) { const d = this.nD++; kesim[k].push([s, d, x, y]); const xs = [], ys = []; if (bx) { xs.push(bx[0]); ys.push(bx[1]); } for (let q = i0; q < i; q++) { xs.push(px[q]); ys.push(py[q]); } xs.push(x); ys.push(y); par.push([xs, ys, bd, d]); i0 = i; bx = [x, y]; bd = d; }
      par.push([[bx[0], ...px.slice(i0)], [bx[1], ...py.slice(i0)], bd, sd]);
      const sl = this.sahipListe(l), sr = r >= 0 ? this.sahipListe(r) : null; dokunan.add(l); if (r >= 0) dokunan.add(r);
      par.forEach(([xs, ys, d1, d2], i) => { if (!i) { this.S[a] = this.B[a] + 0; this.B[a] = this.nP; for (const k of ['x', 'y', 'w']) this[k] = buyut(this[k], this.nP + xs.length); xs.forEach((x, q) => { this.x[this.nP] = x; this.y[this.nP] = ys[q]; this.w[this.nP++] = 0; }); this.S[a] = this.nP; this.D2[a] = d2; } else { const y = this.yayEkle(l, r, xs, ys, d1, d2); sl.push(y); if (sr) sr.push(y); } });
    }
    // şeklin kendi yayları
    const nk = []; S.forEach(([x, y], k) => { nk.push([-1, x, y]); kesim[k].sort((p, q) => p[0] - q[0]).forEach(([, d, u, v]) => nk.push([d, u, v])); });
    const ilk = nk.findIndex(q => q[0] >= 0), par = []; if (ilk < 0) { const d = this.nD++; par.push([[d, ...S[0]], ...nk.slice(1), [d, ...S[0]]]); } else { let c = [nk[ilk]]; for (let i = 1; i <= nk.length; i++) { const q = nk[(ilk + i) % nk.length]; c.push(q); if (q[0] >= 0) { par.push(c); c = [q]; } } }
    const cift = new Map(), ekle = [];
    for (const c of par) { let u = 0; for (let i = 1; i < c.length; i++) u += Math.hypot(c[i][1] - c[i - 1][1], c[i][2] - c[i - 1][2]); let t = u * .5, mx, my; for (let i = 1; i < c.length; i++) { const d = Math.hypot(c[i][1] - c[i - 1][1], c[i][2] - c[i - 1][2]); if (t <= d || i === c.length - 1) { const f = d ? Math.min(1, t / d) : 0; mx = c[i - 1][1] + (c[i][1] - c[i - 1][1]) * f; my = c[i - 1][2] + (c[i][2] - c[i - 1][2]) * f; break; } t -= d; } const p = this.bul(mx, my, 1); if (p < 0 || sadece && !sadece.has(p)) continue; dokunan.add(p); ekle.push([p, c]); }
    const kesilen = new Set(ekle.map(e => e[0])), yeni = [];
    for (const p of kesilen) { const once = this.olcu(p), y = this.parcaEkle(p, 0, tur); cift.set(p, y); yeni.push([p, y]); cift.set(~p, once); }
    for (const p of kesilen) { const y = cift.get(p), kal = [], git = this.pd.get(y); for (const a of this.sahipListe(p)) { const i = this.B[a], m = this.S[a] - i > 2 ? i + 1 : -1; const mx = m < 0 ? (this.x[i] + this.x[i + 1]) / 2 : this.x[m], my = m < 0 ? (this.y[i] + this.y[i + 1]) / 2 : this.y[m]; if (ici(mx, my)) { if (this.L[a] === p) this.L[a] = y; else this.R[a] = y; git.push(a); } else kal.push(a); } this.pd.set(p, kal); }
    for (const [p, c] of ekle) { const y = cift.get(p), a = this.yayEkle(y, p, c.map(q => q[1]), c.map(q => q[2]), c[0][0], c[c.length - 1][0]); this.pd.get(y).push(a); this.pd.get(p).push(a); }
    for (const [p, y] of yeni) { const o = Math.min(1, Math.max(0, this.olcu(y) / (cift.get(~p) || 1))), A = this.alan[p], N = this.nufus[p]; this.alan[y] = A * o; this.alan[p] = A * (1 - o); this.nufus[y] = N * o; this.nufus[p] = N * (1 - o); for (const q of [p, y]) { let k = 0, sx = 0, sy = 0, d = 0; for (const a of this.yaylar(q)) { if (this.R[a] < 0) d = 1; for (let i = this.B[a] + 1; i < this.S[a]; i++) { const u = Math.hypot(this.x[i] - this.x[i - 1], this.y[i] - this.y[i - 1]) + 1e-9; k += u; sx += u * (this.x[i] + this.x[i - 1]) / 2; sy += u * (this.y[i] + this.y[i - 1]) / 2; } } this.kiyi[q] = d; if (k) { this.merkez[2 * q] = sx / k; this.merkez[2 * q + 1] = sy / k; } } }
    const ic = new Set(yeni.map(q => q[1])); for (const p of sadece || Array(this.n).keys()) if (!ic.has(p) && !cift.has(p) && ici(this.merkez[2 * p], this.merkez[2 * p + 1])) { const a = this.yaylar(p)[0]; if (a !== undefined && ici(this.x[this.B[a]], this.y[this.B[a]])) ic.add(p); }
    if (yeni.length) this.dikisMerkez(); return { ic: [...ic], yeni };
  }
  /** 10. ve 11. kademe: parçayı uzun ekseninin ortasından ikiye böl */
  ikiyeBol(p) { const h = this.halkalar(p).sort((a, b) => b.length - a.length).flat(); let n = h.length / 2, mx = 0, my = 0; for (let i = 0; i < h.length; i += 2) { mx += h[i] / n; my += h[i + 1] / n; } let a = 0, b = 0, c = 0; for (let i = 0; i < h.length; i += 2) { const x = h[i] - mx, y = h[i + 1] - my; a += x * x; b += x * y; c += y * y; } const t = .5 * Math.atan2(2 * b, a - c), ux = Math.cos(t), uy = Math.sin(t), U = 60; return this.kes([[mx - uy * U, my + ux * U], [mx + uy * U, my - ux * U], [mx + uy * U + ux * U, my - ux * U + uy * U], [mx - uy * U + ux * U, my + ux * U + uy * U]], new Set([p]), 1); }
}
/** bir parça->değer dizisini boyanabilir yüzeylere çeviren katman (artımlı) */
export class Katman {
  constructor(h, deger) { this.h = h; this.v = deger; this.s = new Map(); this.yol = new Map(); for (let a = 0; a < h.nY; a++) this.yayGuncelle(a); }
  al(p) { return p < 0 ? -1 : this.v[p]; }
  yayGuncelle(a, eski) { const l = this.al(this.h.L[a]), r = this.al(this.h.R[a]); if (eski) for (const c of eski) if (c >= 0) { this.s.get(c)?.delete(a); this.yol.delete(c); } if (l !== r) for (const c of [l, r]) if (c >= 0) { let s = this.s.get(c); if (!s) this.s.set(c, s = new Set()); s.add(a); this.yol.delete(c); } }
  degis(ps, yaz) { const ys = new Set(), es = new Set(); for (const p of ps) { es.add(this.al(p)); for (const a of this.h.yaylar(p)) { ys.add(a); es.add(this.al(this.h.L[a])); es.add(this.al(this.h.R[a])); } } for (const p of ps) yaz(p); for (const a of ys) this.yayGuncelle(a, es); }
  /** sınır kutusu (yol kurmadan) */
  kutu(c) { let m = this.yol.get(c); if (!m) this.yol.set(c, m = []); if (!m.kutu) { const k = m.kutu = [1e9, 1e9, -1e9, -1e9], h = this.h; for (const a of this.s.get(c) || []) for (let i = h.B[a]; i < h.S[a]; i++) { const x = h.x[i], y = h.y[i]; if (x < k[0]) k[0] = x; if (x > k[2]) k[2] = x; if (y < k[1]) k[1] = y; if (y > k[3]) k[3] = y; } } return m.kutu; }
  yuzey(c, lod) { let m = this.yol.get(c); if (!m) this.yol.set(c, m = []); if (!m[lod]) { const s = this.s.get(c); m[lod] = s && s.size ? this.h.yol(s, a => this.al(this.h.L[a]) === c ? 1 : -1, lod) : new Path2D(); } return m[lod]; }
}
