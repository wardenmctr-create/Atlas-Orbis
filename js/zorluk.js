// Oyun başlamadan ülkenin ne kadar zor olduğunu söyler: ekonomi sırası, komşuların gücü ve niyeti, dostlar, içerideki hava.
import { ekli } from './beyin.js';
/** tarihin getireceği belalar: rakamlardan görünmez */
const TARIH = { 1815: { FRA: [60, 'bütün Avrupa üstüne yürüyecek'] }, 1914: { DEU: [26, 'iki cepheli savaş kapıda'], FRA: [24, 'Alman orduları sınırda'], SRB: [25, 'ilk kurşun senin kapında'], BEL: [25, 'iki devin arasındaki yolsun'] }, 1938: { POL: [25, 'iki dev senin topraklarını konuşuyor'], CZE: [25, 'komşun sınır bölgeni istiyor'], FRA: [22, 'doğuda fırtına büyüyor'], DEU: [16, 'dünyanın yarısı sana karşı birleşebilir'] } };
const ADI = ['Kolay', 'Orta', 'Zor', 'Çok zor'];
/** [derece 0-3, adı, en belirleyici iki sebep] */
export function zorluk(o, i) {
  const c = o.C[i], L = o.C.filter(x => x.parca && x.usta < 0), guc = x => x.ordu * x.teknik, g = guc(c) + .1, es = L.filter(x => x.gsyh > c.gsyh).length + 1, ko = [...new Set([...o.komsuUlkeler(i).keys()].map(k => o.efendi(k)))].filter(k => k !== i && o.C[k]?.parca), S = []; let p = 0;
  const sv = o.savasta(i).length; if (sv) { const D = [...o.dusmanlar(i)].filter(k => o.C[k].parca).sort((a, b) => guc(o.C[b]) - guc(o.C[a])); p += 30; S.push([40, `${D[0] !== undefined ? ekli(o.C[D[0]].ad, 'le') : 'biriyle'} savaşta başlıyorsun`]); }
  const t = TARIH[o.cag]?.[c.k]; if (t) { p += t[0]; S.push([50, t[1]]); }
  const H = ko.filter(k => !o.muttefik(i, k) && o.iliski(i, k) < 0).map(k => [k, guc(o.C[k]) / g]).sort((a, b) => b[1] - a[1]), gu = H.filter(x => x[1] > 1.3);
  if (gu.length) { const e = Math.min(26, 9 * Math.log2(gu[0][1] + 1)) + Math.min(10, (gu.length - 1) * 4); p += e; S.push([e, `${o.C[gu[0][0]].ad} senden güçlü, aranız da iyi değil`]); } else if (ko.length && !H.length) { p -= 8; S.push([-8, 'komşularınla aran iyi']); } else if (!ko.length) { p -= 10; S.push([-10, 'kara sınırın yok']); }
  const ek = es <= 8 ? -22 : es <= 25 ? -8 : es <= 60 ? 6 : es <= 120 ? 15 : 22; p += ek; S.push([ek, es <= 25 ? `dünyanın ${es}. ekonomisi` : es > 60 ? `ekonomin küçük, dünyada ${es}. sırada` : `ekonomide dünyada ${es}. sırada`]);
  const is = (62 - c.istikrar) * .6; if (is > 5) { p += is; S.push([is, `istikrar düşük, %${Math.round(c.istikrar)}`]); } const mt = L.filter(x => x.i !== i && o.muttefik(i, x.i)).length; if (mt) { const m = -Math.min(14, 4 + mt); p += m; S.push([m, `${mt} müttefikin var`]); }
  const d = p < -12 ? 0 : p < 12 ? 1 : p < 34 ? 2 : 3, yon = d > 1 || t ? 1 : d ? 0 : -1; S.sort((a, b) => yon ? yon * (b[0] - a[0]) : Math.abs(b[0]) - Math.abs(a[0])); return [d, ADI[d], S.slice(0, 2).map(x => x[1]), p];
}
/** öneri: her basışta başka derecede, adı duyulmuş ama herkesin seçmediği bir ülke */
export function oner(o, n, eski) { const L = o.C.filter(c => c.parca && c.usta < 0 && c.nufus > 2e6 && !eski.includes(c.i)).map(c => [c, zorluk(o, c.i)[0]]), d = n % 3, K = L.filter(x => x[1] === d).sort((a, b) => b[0].gsyh - a[0].gsyh).slice(0, 24), M = K.length ? K : L; return M.length ? M[Math.random() * M.length | 0][0].i : -1; }
