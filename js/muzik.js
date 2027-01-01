// Müzik dosyadan gelmez, ölçü ölçü o an bestelenir. Hava durumuna göre değişir: barış, gergin, savaş; 1815'te vals.
const f = n => 440 * Math.pow(2, (n - 69) / 12);
/** kök, dizi, akor dereceleri, vuruş süresi (sn), ölçüdeki vuruş */
export const HAVA = {
  baris: { kok: 50, dizi: [0, 2, 3, 5, 7, 9, 10], yol: [[0, 3, 4, 2], [0, 5, 3, 4], [0, 2, 6, 3]], v: .92, n: 4, yog: .5 },
  gergin: { kok: 48, dizi: [0, 1, 4, 5, 7, 8, 10], yol: [[0, 1, 0, 6], [0, 3, 1, 0]], v: 1.05, n: 4, yog: .3 },
  savas: { kok: 45, dizi: [0, 2, 3, 5, 7, 8, 11], yol: [[0, 5, 3, 4], [0, 0, 5, 4], [0, 3, 0, 4]], v: .6, n: 4, yog: .45, davul: 1 },
  vals: { kok: 53, dizi: [0, 2, 4, 5, 7, 9, 11], yol: [[0, 4, 5, 3], [0, 3, 4, 0], [0, 5, 1, 4]], v: .52, n: 3, yog: .55, vals: 1 }
};
const nota = (h, d) => h.kok + 12 * Math.floor(d / 7) + h.dizi[(d % 7 + 7) % 7];
function ses(c, hedef, hz, t, sure, g, tur, kes, gir = .01) { const o = c.createOscillator(), a = c.createGain(), q = c.createBiquadFilter(); o.type = tur; o.frequency.value = hz; q.type = 'lowpass'; q.frequency.value = kes; a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(g, t + gir); a.gain.setTargetAtTime(.0001, t + Math.max(gir, sure * .45), sure * .22); o.connect(q).connect(a).connect(hedef); o.start(t); o.stop(t + sure * 1.6); }
function vur(c, hedef, t, g, hz) { const o = c.createOscillator(), a = c.createGain(); o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * .45, t + .16); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0001, t + .32); o.connect(a).connect(hedef); o.start(t); o.stop(t + .34); }
/** bir ölçü yazar, süresini döndürür. B: bestecinin aklındakiler */
export function olcu(c, hedef, t, ad, B, r = Math.random) {
  const h = HAVA[ad]; if (B.ad !== ad) { B.ad = ad; B.i = 0; B.son = 7; } if (B.i % 4 === 0 && (B.i % 16 === 0 || !B.yol)) { B.yol = h.yol[r() * h.yol.length | 0]; B.ezgi = null; } const a = B.yol[B.i % 4], S = h.v * h.n;
  if (h.vals) { ses(c, hedef, f(nota(h, a) - 12), t, h.v, .07, 'triangle', 900); for (const k of [1, 2]) for (const d of [2, 4]) ses(c, hedef, f(nota(h, a + d)), t + k * h.v, h.v * .5, .022, 'triangle', 1600); }
  else { ses(c, hedef, f(nota(h, a) - 12), t, S, .075, 'triangle', 420, .25); for (const d of [0, 2, 4]) ses(c, hedef, f(nota(h, a + d)), t, S * 1.05, .019, 'sawtooth', ad === 'savas' ? 620 : 520, S * .3); }
  if (h.davul) { for (const [k, g, z] of [[0, .16, 92], [1.5, .07, 120], [2, .12, 92], [3, .07, 120], [3.5, .09, 120]]) if (g > .1 || r() < .75) vur(c, hedef, t + k * h.v, g, z); }
  // ezgi: dört ölçülük cümle kurulur, sonra ufak değişiklikle yinelenir
  const C = B.ezgi ||= [], k = B.i % 4; let L = C[k]; if (!L || r() < .3) { L = []; for (let v = 0; v < h.n; v += h.vals ? 1 : .5) if (r() < h.yog * (v % 1 ? .55 : 1)) { let d = B.son + [-2, -1, -1, 0, 1, 1, 2][r() * 7 | 0]; if (v === 0) d = a + 7 + [0, 2, 4][r() * 3 | 0]; B.son = d = Math.max(5, Math.min(14, d)); L.push([v, d]); } C[k] = L; }
  if (B.i % 8 < 6 || h.vals) for (const [v, d] of L) ses(c, hedef, f(nota(h, d)), t + v * h.v + r() * .012, h.v * 1.7, .05, 'triangle', 2200, .006);
  B.i++; return S;
}
export function muzikKur({ baglam, hava }) {
  const oku = () => { try { return localStorage.getItem('ao-muzik') === '1'; } catch { return false; } }; let acik = oku(), cikis = null, son = 0, B = {};
  const kapat = () => { if (!cikis) return; const q = cikis, c = baglam(); cikis = null; try { q.gain.setTargetAtTime(0, c.currentTime, .15); setTimeout(() => q.disconnect(), 900); } catch {} };
  const ac = c => { const g = c.createGain(), y = c.createDelay(1), b = c.createGain(); g.gain.value = 1.1; y.delayTime.value = .34; b.gain.value = .26; g.connect(c.destination); const giris = c.createGain(); giris.connect(g); giris.connect(y); y.connect(b).connect(g); b.connect(y); cikis = g; cikis.giris = giris; son = c.currentTime + .1; B = {}; };
  setInterval(() => { const c = baglam(); if (!acik || document.hidden || !c || c.state !== 'running') return; const a = hava(); if (!a) return kapat(); if (!cikis) ac(c); if (son < c.currentTime) son = c.currentTime + .05; if (son < c.currentTime + 1.2) son += olcu(c, cikis.giris, son, a, B); }, 400);
  return { acik: () => acik, ayar(v) { acik = v; try { localStorage.setItem('ao-muzik', v ? '1' : '0'); } catch {} if (!v) kapat(); } };
}
