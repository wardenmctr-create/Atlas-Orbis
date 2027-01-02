// Ticaret gemileri: oyuncunun ticaret ortaklarıyla arasında gidip gelen küçük gemiler. Yalnız görüntüdür, oyunun hesabına dokunmaz; oyun durunca gemiler de durur.
import { EN } from './harita.js';
const HIZ = EN * 800 / 40000, RENK = ['#D93A26', '#F4C64E', '#3FA7D6', '#6AA84F', '#E8E6DF', '#8E5BA6'];
/** ülkenin denize açılan en büyük şehri */
function liman(o, c) { const m = o.h.merkez; for (const s of o.sehirler(c).slice(0, 14)) { const x = m[2 * s[5]], y = m[2 * s[5] + 1]; if (o.denizYakin(x, y, 2)) return [x, y, s[5]]; } return null; }
function hat(o, u) { const a = liman(o, o.ben), b = liman(o, u); if (!a || !b) return null; const P = o.denizYolu(a[0], a[1], b[0], b[1], o.ben); if (!P || P.length < 2) return null; const T = [0]; for (let i = 1; i < P.length; i++) T.push(T[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return T.at(-1) < 12 ? null : { P, T, L: T.at(-1) }; }
function yer(H, u) { let i = 1; while (i < H.T.length - 1 && H.T[i] < u) i++; const k = (u - H.T[i - 1]) / (H.T[i] - H.T[i - 1] || 1), a = H.P[i - 1], b = H.P[i]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, b[0] - a[0]]; }
function gemi(c, x, y, b, yon, cag, n, t) {
  c.save(); c.translate(x, y); c.scale(yon * b, b); c.lineJoin = 'round'; c.fillStyle = '#ffffff70'; c.beginPath(); c.ellipse(-.25, .36, 1.25, .13, 0, 0, 7); c.fill(); c.strokeStyle = '#12282E'; c.lineWidth = .14;
  if (cag === 1815) { c.fillStyle = '#FFF8E6'; for (const [u, h] of [[-.45, .95], [.25, 1.15]]) { c.beginPath(); c.moveTo(u, -h); c.quadraticCurveTo(u + .75, -h * .55, u, -.1); c.closePath(); c.fill(); c.stroke(); } }
  else if (cag && cag < 1950) { c.fillStyle = '#E8E6DF'; c.fillRect(-.45, -.45, .9, .45); c.strokeRect(-.45, -.45, .9, .45); c.fillStyle = RENK[n % 3]; c.fillRect(-.14, -.95, .28, .5); c.strokeRect(-.14, -.95, .28, .5); c.fillStyle = '#4A4A4A70'; for (let i = 1; i < 4; i++) { c.beginPath(); c.arc(-.25 * i, -1 - .2 * i, .1 + .07 * i, 0, 7); c.fill(); } }
  else { for (let i = 0; i < 3; i++) { c.fillStyle = RENK[(n + i * 2) % 6]; const h = i === 1 ? .55 : .38; c.fillRect(-.4 + i * .42, -h, .42, h); c.strokeRect(-.4 + i * .42, -h, .42, h); } c.fillStyle = '#fff'; c.fillRect(-.88, -.75, .36, .75); c.strokeRect(-.88, -.75, .36, .75); }
  c.fillStyle = cag === 1815 ? '#8A5A33' : '#B5342A'; c.beginPath(); c.moveTo(-1.1, -.04); c.lineTo(1.25, -.04); c.lineTo(.92, .36); c.lineTo(-.95, .36); c.closePath(); c.fill(); c.stroke(); c.restore();
}
/** her karede çağrılır; yeni rotalar teker teker hesaplanır ki harita takılmasın */
export function gemiCiz(z, c, t) {
  const o = z.o, B = o.ben, s = z.v.s; if (B < 0 || z.sadeHarita || o.ek.surgun || !(s > .8 || z.ticGoster)) return; let G = z.gem; const no = `${B},${o.kapaliBogaz(B)},${o.gun / 60 | 0}`;
  if (!G || G.o !== o) G = z.gem = { o, H: new Map(), t: 0, g: o.gun, k: t }; if (G.no !== no) { G.no = no; G.eski = new Set(G.H.keys()); }
  const T = o.ticaretleri(B); if (t - G.t > 350) { const u = T.find(u => !G.H.has(u)) ?? T.find(u => G.eski?.has(u)); if (u !== undefined) { G.H.set(u, hat(o, u)); G.eski?.delete(u); G.t = t; } }
  const f = o.gun - G.g, dt = t - G.k; G.k = t; if (Math.abs(f) > 12 || f < 0) G.g = o.gun; else G.g += f * Math.min(1, dt / 450); let var_ = 0; const ab = (o.ablukalar?.get(B) || 0) > .25;
  for (const u of T) { const H = G.H.get(u); if (!H) continue;
    if (z.ticGoster) { c.beginPath(); let on = 0; for (const [x, y] of H.P) { const [X, Y] = z.ekran(x, y); if (X < -9000) { on = 0; continue; } on ? c.lineTo(X, Y) : c.moveTo(X, Y); on = 1; } c.setLineDash([2, 7]); c.lineCap = 'round'; c.strokeStyle = ab ? '#E0201B' : '#fff'; c.lineWidth = 2.6; c.stroke(); c.setLineDash([]); }
    if (ab) continue; const n = o.ticaretDeger(B, u) > 2 ? 2 : 1; for (let i = 0; i < n; i++) { let q = (G.g * HIZ + u * 37 + i * H.L) % (2 * H.L), yon = 1; if (q > H.L) { q = 2 * H.L - q; yon = -1; } const [x, y, d] = yer(H, q), [X, Y, , uz] = z.ekran(x, y); if (X < -30 || Y < -30 || X > z.G + 30 || Y > z.Y + 30 || uz > 3) continue; gemi(c, X, Y, Math.min(13, 5 + s * .8), d * yon < 0 ? -1 : 1, o.cag, u + i, t); var_ = 1; } }
  if (var_ && Math.abs(o.gun - G.g) > .03 || T.some(u => !G.H.has(u))) z.canli = true;
}
