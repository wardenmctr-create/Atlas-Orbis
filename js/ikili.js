// Tek telefonda ikili: iki kişi aynı dünyada sırayla 30'ar gün oynar. Kişiye ait her şey sıra değişince saklanır.
const AL = ['hedefler', 'olay', 'teklifler', 'sohbet', 'puan', 'sonOlaylar'], EK = ['mir', 'surgun', 'krz', 'haf', 'senet', 'engel', 'bask', 'halk', 'durum', 'dEski', 'foto', 'fotG', 'terc', 'kroki', 'sira', 'anit', 'joker', 'blof', 'bas', 'casus', 'borc', 'kusG', 'dag', 'dagT', 'org', 'odl', 'anaG', 'koltukG', 'ozel'];
const bos = () => ({ hedefler: [], olay: null, teklifler: [], sohbet: { no: 0, l: [], kota: {} }, puan: 0, sonOlaylar: [], ek: { bas: [], casus: 0 } });
const isaret = o => { for (const c of o.C) c.oyuncu = 0; const K = o.ek.iki; if (K) o.C[K.l[1 - K.s]].oyuncu = 1; };
export const ikiSure = 30;
export function ikiBasla(o, b) { o.ek.iki = { l: [o.ben, b], s: 0, bit: o.gun + ikiSure, d: [null, bos()] }; isaret(o); }
export function ikiBitir(o) { delete o.ek.iki; isaret(o); }
export const ikiKur = isaret;
/** sırayı ötekine geçirir. döner: sıradaki ülke */
export function ikiGec(o) {
  const K = o.ek.iki, a = { ek: {} }; for (const k of AL) a[k] = o[k]; for (const k of EK) if (o.ek[k] !== undefined) { a.ek[k] = o.ek[k]; delete o.ek[k]; } K.d[K.s] = a; K.s = 1 - K.s; const g = K.d[K.s] || bos(); K.d[K.s] = null; for (const k of AL) o[k] = g[k]; Object.assign(o.ek, g.ek); o.ben = K.l[K.s]; K.bit = o.gun + ikiSure; isaret(o); o.teklifler = o.teklifler.filter(t => o.var(t.kimden) && (!t.savas || o.savaslar.some(s => s.id === t.savas))); return o.ben;
}
export const ikiKalan = o => o.ek.iki ? Math.max(0, o.ek.iki.bit - o.gun) : 0;
/** öteki oyuncuya teklif bırakır; motor onun yerine karar vermez */
export const ikiMi = (o, i) => !!o.ek.iki && o.ek.iki.l[1 - o.ek.iki.s] === i;
export function ikiTeklif(o, t) { const K = o.ek.iki, d = K.d[1 - K.s]; if (d.teklifler.some(x => x.tur === t.tur && x.savas === t.savas)) return [false, 'Bu teklif zaten onun masasında.']; d.teklifler.push({ ...t, kimden: o.ben, g: o.gun }); return [false, `Teklifin bırakıldı. Sırası gelince ${o.C[K.l[1 - K.s]].ad} cevap verecek.`]; }
/** mesajı ötekinin telefon ekranına düşürür */
export function ikiMesaj(o, m, ac, ekle) { const K = o.ek.iki, d = K.d[1 - K.s], ben = o.ben, sh = o.sohbet; try { o.sohbet = d.sohbet; o.ben = K.l[1 - K.s]; const s = ac(o, [ben]); ekle(o, s, ben, m); s.yeni++; } finally { o.sohbet = sh; o.ben = ben; } }
