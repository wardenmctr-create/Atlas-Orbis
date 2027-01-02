// Harita modları: ülkeleri ilişkiye, güce, zenginliğe, huzura, orduya ya da nüfuza göre boyar
const cl = (v, a, b) => v < a ? a : v > b ? b : v, oku = r => [1, 3, 5].map(i => parseInt(r.slice(i, i + 2), 16));
const ara = (L, t) => { t = cl(t, 0, 1) * (L.length - 1); const i = Math.min(L.length - 2, t | 0), a = oku(L[i]), b = oku(L[i + 1]), f = t - i; return '#' + a.map((v, j) => Math.round(v + (b[j] - v) * f).toString(16).padStart(2, '0')).join(''); };
const IKI = ['#C4473A', '#E3A08F', '#EDE6D3', '#9CCAC6', '#3F949A'], TEK = ['#F3ECD8', '#C9DCCB', '#8FC0BB', '#3F949A'], BEN = '#F4C64E', MUT = '#5B7FC4', SAV = '#7E1F2B';
/** kim hangi birlikte: [ad, renk, üye mi] */
const PR = ['#3F949A', '#B0618F', '#7A9A3F'], birler = o => [...(o.ek.org ? [[o.ek.org.ad, BEN, i => i === o.ben || i in o.ek.org.gv]] : []), ...(o.ek.pkt || []).map((q, n) => [q.ad, PR[n % 3], i => q.U.includes(i)]), ...(o.C.some(c => c.parca && o.natoda(c)) ? [['NATO', MUT, i => o.natoda(o.C[i])]] : []), ...(o.C.some(c => c.parca && o.kga(c)) ? [[o.cag === 1985 ? 'Varşova Paktı' : 'KGAÖ', '#C4473A', i => o.kga(o.C[i])]] : [])]; let SON;
const sira = (o, f) => { const v = o.C.map(c => c.parca ? f(c) : 0), s = v.filter(x => x > 0).sort((a, b) => a - b); return i => s.length < 2 ? .5 : s.findIndex(x => x >= v[i]) / (s.length - 1); };
/** ad, ne gösterdiği, renk merdiveni, [az, çok], ek işaretler, ülke -> renk kurucu */
export const MOD = {
  siyasi: ['Ülkeler', 'Her ülke kendi renginde'],
  iliski: ['İlişkiler', 'Seni kim seviyor, kim sevmiyor', IKI, ['kötü', 'iyi'], [[MUT, 'müttefik'], [SAV, 'savaşta']], o => i => { const e = o.efendi(i), B = o.efendi(o.ben); return e === B ? BEN : o.savas(B, e) ? SAV : o.muttefik(B, e) ? MUT : ara(IKI, (o.iliski(B, e) + 100) / 200); }],
  guc: ['Güç', 'Ekonomi, ordu ve toprak birlikte', TEK, ['zayıf', 'güçlü'], [], o => { const P = new Map(o.gucSirasi().map(q => [q.i, q.p])); return i => ara(TEK, Math.sqrt((P.get(o.efendi(i)) || 0) / 100)); }],
  zengin: ['Zenginlik', 'Kişi başına düşen gelir', TEK, ['fakir', 'zengin'], [], o => { const s = sira(o, c => c.gsyh / (c.nufus || 1)); return i => ara(TEK, s(i)); }],
  huzur: ['Huzur', 'İstikrar. Kızıl yerler patlamaya hazır', IKI, ['karışık', 'sakin'], [], o => i => ara(IKI, (o.C[i].istikrar - 25) / 60)],
  ordu: ['Ordu', 'Kimin ordusu büyük', TEK, ['küçük', 'büyük'], [], o => { const s = sira(o, c => c.ordu * c.teknik); return i => ara(TEK, s(i)); }],
  blok: ['Bloklar', 'Dünya ikiye bölününce kim kimin yanında', ['#C4473A', '#EDE6D3', '#3F949A'], ['bir blok', 'öbür blok'], [['#EDE6D3', 'tarafsız']], o => i => { const y = o.kutYan(i), L = o.ek.kut?.L || [], e = o.efendi(i); return y < 0 ? '#EDE6D3' : y ? e === L[1] ? '#3F949A' : '#8FC0BB' : e === L[0] ? '#C4473A' : '#E3A08F'; }],
  birlik: ['Birlikler', 'Senin birliğin, paktlar ve eski ittifaklar', null, null, o => { const L = birler(o); return L.length ? [...L.map(q => [q[1], q[0]]), ['#EDE6D3', 'birliksiz']] : [['#EDE6D3', 'henüz birlik yok']]; }, o => { const L = birler(o); return i => L.find(q => q[2](o.efendi(i)))?.[1] || '#EDE6D3'; }],
  goc: ['Göç', 'Kim evini bıraktı, kim kapısını açtı', ['#B5533C', '#EDE6D3', '#3F7F99'], ['gidiyor', 'ağırlıyor'], [], o => i => { const e = o.efendi(i), n = Math.max(1e5, o.C[e].nufus), d = (o.gocGelen(e) - o.gocGiden(e)) / n; return ara(['#B5533C', '#EDE6D3', '#3F7F99'], .5 + Math.sign(d) * Math.min(.5, Math.sqrt(Math.abs(d)) * 1.6)); }],
  nufuz: ['Nüfuzun', 'Sözün nerede ne kadar geçiyor', TEK, ['hiç', 'çok'], [[BEN, 'senin']], o => i => o.efendi(i) === o.efendi(o.ben) ? BEN : ara(TEK, o.nfz(i, o.ben) / 80)]
};
/** z.mod seçiliyse bütün ülkelerin rengini hesaplar; yenile: her şey baştan çizilsin */
export function modKur(z, k) { SON = z.o; z.mod = MOD[k]?.[5] ? k : ''; modHesap(z); z.temaDegis(); }
export function modHesap(z) { if (!z.mod) { z.modR = null; return false; } const f = MOD[z.mod][5](z.o), es = z.modR, y = z.o.C.map(c => f(c.i)); z.modR = y; return !es || y.some((r, i) => r !== es[i]); }
export const modYazi = k => { const m = MOD[k]; return `<b>${m[0]}</b>${m[2] ? `<span class="mdB"><small>${m[3][0]}</small><i style="background:linear-gradient(90deg,${m[2].join(',')})"></i><small>${m[3][1]}</small></span>` : ''}${(typeof m[4] === 'function' ? m[4](SON) : m[4]).map(([r, a]) => `<span class="mdI"><i style="background:${r}"></i><small>${String(a).replace(/[<&]/g, '')}</small></span>`).join('')}`; };
