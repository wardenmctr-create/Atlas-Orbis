// Ülkeler arası haberlerin sebebi: metin dünyanın o anki hâlinden seçilir, çoğunun küçük de olsa gerçek bir etkisi vardır.
import { cumle } from './cumle.js'; import { km } from './kuvvet.js';
const sec = (o, l) => l[o.sans() * l.length | 0];
/** a ile b arasında ne oldu: [haber, etki?]. Son kullanılan kalıplar bir süre beklemeye alınır */
export function sebepli(o, a, b, iyi) {
  const es = o.cag, at = es === 1815, A = a.ad, B = b.ad, L = [], e = (w, k, m, f) => L.push([w, k, m, f]), Da = o.dusmanlar(a.i), Db = o.dusmanlar(b.i), ad = i => o.C[i].ad, ortak = [...Da].filter(d => Db.has(d)), dost = [...Db].filter(d => o.iliski(a.i, d) > 30), komsu = [...o.komsuUlkeler(a.i).keys()].some(x => o.efendi(x) === b.i), sehir = c => { const l = o.sehirler(c.i); return l.length ? sec(o, l.slice(0, 8))[0] : ''; }, sa = sehir(a), sb = sehir(b), bitisik = o.komsuUlkeler(a.i).has(b.i), liman = b.kiyi ? sec(o, o.sehirler(b.i).slice(0, 14).filter(s => o.h.kiyi[s[5]])) : 0, sB = o.savaslar.find(s => s.saldirgan === b.i && !o.taraf(a.i, s)), kurban = sB && o.var(sB.kurban) ? sB.kurban : -1, hasim = o.C.find(c => c.i !== a.i && c.i !== b.i && c.usta < 0 && c.parca && o.iliski(a.i, c.i) < -45 && o.iliski(b.i, c.i) < -45), rakip = o.C.find(c => c.i !== a.i && c.i !== b.i && c.usta < 0 && c.parca && o.iliski(a.i, c.i) < -40 && o.iliski(b.i, c.i) > 40), deniz = a.kiyi && b.kiyi, zengin = a.para > a.gsyh * .012 && a.gsyh > b.gsyh * 1.5;
  const sinir = () => { const t = a.baskent, m = o.h.merkez; if (t < 0) return ''; let y = 1e9, n = ''; for (const s of o.sehirler(b.i).slice(0, 60)) { const d = Math.hypot(m[2 * s[5]] - m[2 * t], m[2 * s[5] + 1] - m[2 * t + 1]); if (d < y) { y = d; n = s[0]; } } return n; }; // b'nin a'ya en yakın büyük şehri
  if (iyi) {
    if (ortak.length) e(9, 'o1', ad(ortak[0]), () => { a.istikrar += 1; b.istikrar += 1; });
    if (Db.size && !ortak.length && !dost.length) { e(6, 'o2', ad([...Db][0]), () => b.istikrar += 2); if (zengin) e(6, 'o3', '', () => { const u = Math.min(a.para * .1, b.gsyh * .002); a.para -= u; b.para += u; }); }
    if (hasim) e(4, 'o4', hasim.ad);
    if (zengin && b.para < 0) e(7, 'o5', '', () => { const u = Math.min(a.para * .15, b.gsyh * .006); a.para -= u; b.para += u; });
    if (b.istikrar < 45) e(5, 'o6', '', () => b.istikrar += 2);
    if (bitisik) { e(3, 'o7', '', () => { a.buyume += .0001; b.buyume += .0001; }); e(2, 'o8', ''); if (sa && sb) e(3, 'o9', '', () => { a.buyume += .0002; b.buyume += .0002; }); }
    if (deniz && liman && a.donanma > 6) e(3, 'o10', '');
    if (sa && sb) e(2, 'o11', '');
    if (!es) { e(2, 'o12', '', () => b.istikrar += .5); e(2, 'o13', ''); if (!Da.size && !Db.size && o.muttefik(a.i, b.i)) e(5, 'o14', ''); }
    else { e(2, 'o15', ''); e(2, 'o16', '', () => b.istikrar += 1); }
    e(2, 'o18', ''); e(2, 'o17', '', () => { a.buyume += .0001; b.buyume += .0001; });
  } else {
    if (kurban >= 0) { e(8, 'k1', ad(kurban)); if (o.sans() < .4) e(6, 'k2', ad(kurban), () => b.istikrar -= .5); }
    if (dost.length) e(8, 'k3', ad(dost[0]));
    if (rakip) e(6, 'k4', rakip.ad);
    if (o.ambargo.has(a.i * 4096 + b.i) || o.ambargo.has(b.i * 4096 + a.i)) e(6, 'k5', '');
    if (komsu) { e(4, 'k6', ''); e(3, 'k7', '', () => b.istikrar -= .5); if (a.ordu > b.ordu * 1.4) e(4, 'k8', '', () => b.istikrar -= 1); e(2, 'k9', ''); }
    if (deniz && (() => { const m = o.h.merkez, p = a.baskent, q = b.baskent; return p >= 0 && q >= 0 && km(m[2 * p], m[2 * p + 1], m[2 * q], m[2 * q + 1]) < 2600; })()) e(3, 'k10', '');
    if (b.istikrar < 40) e(4, 'k11', '', () => b.istikrar -= 1);
    if (b.gsyh > 300 && a.gsyh > 100) e(3, 'k12', '', () => { b.buyume -= .0001; });
    e(2, 'k16', ''); e(2, 'k13', '');
    e(2, 'k14', '');
    if (!es) e(2, 'k15', '', () => b.buyume -= .0001);
  }
  const S = o.ek.sbp ||= [], bn = a.i === o.ben ? b.i : b.i === o.ben ? a.i : -1, M = bn < 0 ? null : ((o.ek.sbk ||= {})[bn] = (o.ek.sbk[bn] || []).filter(q => o.gun - q[1] < 540)), es0 = M ? L.filter(x => !M.some(q => q[0] === x[1])) : L, l0 = es0.filter(x => !S.includes(x[1])), l = l0.length ? l0 : es0, K = l.length ? l : L; let r = o.sans() * K.reduce((t, x) => t + x[0], 0), q = K[0]; for (const x of K) if ((r -= x[0]) <= 0) { q = x; break; } S.push(q[1]); if (S.length > 14) S.shift(); M?.push([q[1], o.gun]); q[3]?.();
  return cumle(o, q[1], { A, B, sa, sb, d: q[2], l: liman ? liman[0] : '', yan: bitisik, S: sinir() || sb || sa, v: at ? 'taş yol' : es ? 'demiryolu' : 'hızlı tren' });
}
