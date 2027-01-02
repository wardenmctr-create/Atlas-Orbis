// Yazarak senaryo kurma ("Yunanistan'ı Türkiye'ye ver") ve günün senaryosu. Ekrana dokunmaz.
import { sade } from './komut.js'; import { ulkeBul } from './emir.js'; import { ekli } from './beyin.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), tr = v => Math.round(v).toLocaleString('tr');
export const ozut = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; h = Math.imul(h ^ h >>> 15, 2246822519) >>> 0; return (h ^ h >>> 13) >>> 0; };
export const ORNEK = ["Yunanistan'ı Türkiye'ye ver", 'Rusya ile Çin savaşta', 'Türkiye ile Japonya müttefik', 'Almanya ordusu 3 kat', 'İtalya ekonomisi yarıya', "Selanik'i Bulgaristan'a ver"];
function carpan(m, ham) { if (/yari(ya|si)?\b/.test(m)) return .5; const k = /(\d+(?:[.,]\d+)?) ?kat/.exec(m); if (k) return cl(+k[1].replace(',', '.'), .1, 20); const y = /(?:% ?|yüzde )(\d+)/i.exec(ham); if (y) return cl(1 + (/azal|dus|kucul/.test(m) ? -1 : 1) * y[1] / 100, .1, 20); return { iki: 2, uc: 3, dort: 4, bes: 5, on: 10 }[/\b(iki|uc|dort|bes|on) kat/.exec(m)?.[1]] || 0; }
/** tek satır. döner [oldu, açıklama] */
function satir(o, ham) {
  const m = sade(ham), U = ulkeBul(o, m, 1), ad = i => o.C[i].ad, kat = carpan(m, ham); let sh = null; if (/\bver(il)?|\bkat(il)?sin|\bolsun|bagla/.test(m) && !kat) for (const s of o.h.meta.sehirler) { const a = sade(s[0]); if (a.length > 2 && new RegExp(`(^| )${a.replace(/[^a-z0-9 ]/g, '')}( |$)|(^| )${a.replace(/[^a-z0-9 ]/g, '')}['’]`).test(m) && !U.some(u => sade(ad(u)) === a) && (!sh || s[3] > sh[3])) sh = s; }
  const alici = l => l.find(i => { const a = sade(ad(i)), j = m.indexOf(a); return j >= 0 && /^['’ ]?[yn]?[ea]\b/.test(m.slice(j + a.length)); }) ?? l.at(-1);
  if (!U.length) return [0, 'Ülke adı bulamadım ya da o ülke artık haritada yok.']; if (/savas/.test(m) && U.length > 1) { if (o.savas(U[0], U[1])) return [0, 'Zaten savaştalar.']; o.ittifak.delete?.(o.ik(U[0], U[1])); o.iliskiEkle(U[0], U[1], -60); o.savasAc(U[0], U[1], 'senaryo gereği'); return o.savas(U[0], U[1]) ? [1, `${ad(U[0])} ile ${ad(U[1])} savaşta.`] : [0, 'Bu savaş kurulamadı.']; }
  if (/muttefik|ittifak/.test(m) && U.length > 1) { o.iliskiEkle(U[0], U[1], 90); o.ittifak.add(o.ik(U[0], U[1])); return [1, `${ad(U[0])} ile ${ad(U[1])} müttefik.`]; } if (/dost|kardes/.test(m) && U.length > 1) { o.iliskiEkle(U[0], U[1], 80); return [1, `${ad(U[0])} ile ${ad(U[1])} dost.`]; } if (/dusman|kavgali|kus\b/.test(m) && U.length > 1) { o.iliskiEkle(U[0], U[1], -120); return [1, `${ad(U[0])} ile ${ad(U[1])} düşman.`]; }
  if (kat && /ordu|asker/.test(m)) { const C = o.C[U[0]]; C.ordu *= kat; C.rezerv *= kat; for (const b of o.birlikleri(U[0], 'kara')) { b.asker *= kat; for (const k in b.kv) b.kv[k] = Math.round(b.kv[k] * kat); } return [1, `${ekli(ad(U[0]), 'in')} ordusu ${tr(C.ordu)} bin.`]; }
  if (kat && /ekonomi|zengin|gsyh|para|hazine/.test(m)) { const C = o.C[U[0]]; if (/para|hazine/.test(m)) C.para *= kat; else { for (let p = 0; p < o.h.n; p++) if (o.sahip[p] === U[0]) { o.eko[p] *= kat; o.buy[p] *= kat; } C.para *= kat; o.ozetle(); } return [1, `${ad(U[0])} ekonomisi değişti.`]; }
  if (/bagimsiz/.test(m)) { const i = U.find(x => o.C[x].usta >= 0); if (i === undefined) return [0, `${ad(U[0])} zaten bağımsız.`]; o.bagimsizKil(i); return [1, `${ad(i)} bağımsız.`]; }
  if (sh) { const a = alici(U), l = []; const k = o.sahip[sh[5]]; if (k === a) return [0, `${sh[0]} zaten onların.`]; o.h.kumeyiAc(o.h.dugum(sh[5], 7), 7, q => { if (o.sahip[q] === k) l.push(q); }); o.ilhak(l, a); return [1, `${sh[0]} ve çevresi artık ${ekli(ad(a), 'in')}.`]; }
  if (/\bver|kat(il)?sin|bagla|olsun|\bal/.test(m) && U.length > 1) { const a = alici(U), l = U.filter(x => x !== a); for (const v of l) { const P = []; for (let p = 0; p < o.h.n; p++) if (o.sahip[p] === v) P.push(p); o.ilhak(P, a); } return [1, `${l.map(ad).join(', ')} artık ${ekli(ad(a), 'in')}.`]; }
  return [0, 'Bu satırı anlamadım.'];
}
export function senaryoUygula(o, metin) { const r = String(metin).split(/\n|;/).map(x => x.trim()).filter(Boolean).slice(0, 40).map(x => { try { return [x, ...satir(o, x)]; } catch (e) { console.error(e); return [x, 0, 'Bu satır uygulanamadı.']; } }); o.temizle(); o.ozetle(); o.uyarla(); o.taban = new Map(o.iliskiler); o.surum++; o.kirli = 1; return r; }

// ------------------------------------------------ günün senaryosu
const ULKE = ['TUR', 'GRC', 'ROU', 'POL', 'ESP', 'ITA', 'EGY', 'IRN', 'IRQ', 'SAU', 'VNM', 'THA', 'MEX', 'ARG', 'COL', 'PER', 'NGA', 'ETH', 'ZAF', 'DZA', 'MAR', 'UKR', 'SWE', 'FIN', 'KAZ', 'UZB', 'PAK', 'BGD', 'MMR', 'AUS', 'CAN', 'CHL', 'HUN', 'BGR', 'SRB', 'AZE', 'GEO', 'JPN', 'KOR', 'PHL'];
export const bugun = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const gunTohum = t => ozut('atlas ' + t), gunUlke = (o, t) => o.ix.get(ULKE[gunTohum(t) % ULKE.length]) ?? o.ix.get('TUR');
const GT = { eko: ['Ekonomini bir yılda %5 büyüt', c => c.gsyh, c => c.gsyh * 1.05], ordu: ['Ordunu bir yılda yarı yarıya büyüt', c => c.ordu, c => c.ordu * 1.5], toprak: ['Bir yılda topraklarını %8 genişlet', c => c.alan, c => c.alan * 1.08], huzur: ['İstikrarı %90 yap', c => c.istikrar, () => 90], dost: ['Bir yılda iki yeni müttefik bul', (c, o) => o.C.filter(x => x.parca && x.usta < 0 && x.i !== c.i && o.muttefik(c.i, x.i)).length, (c, o) => GT.dost[1](c, o) + 2] };
export const gunGorev = t => Object.keys(GT)[(gunTohum(t) >>> 7) % 5], gorevAdi = t => GT[gunGorev(t)][0];
export function gunBasla(o, t) { const c = o.C[o.ben], g = GT[gunGorev(t)]; o.ek.gs = { t, tur: gunGorev(t), g0: o.gun, bit: o.gun + 365, bas: g[1](c, o), ist: g[2](c, o) }; }
export const gunYol = o => { const s = o.ek.gs, c = o.C[o.ben]; if (!s) return 0; const v = GT[s.tur][1](c, o); return cl((v - s.bas) / (s.ist - s.bas || 1), 0, 1); };
/** bittiyse puanı döner */
export function gunBak(o) { const s = o.ek.gs; if (!s || s.puan !== undefined) return null; const y = o.var(o.ben) ? gunYol(o) : 0; if (y < 1 && o.gun < s.bit && o.var(o.ben)) return null; s.puan = Math.round(y >= 1 ? 600 + 400 * cl((s.bit - o.gun) / 365, 0, 1) : 600 * y); s.son = o.gun - s.g0; return s; }
const imza = (t, u, p) => (ozut(`${t}|${u}|${p}|orbis`) % 46656).toString(36).toUpperCase().padStart(3, '0');
export const gunMetin = (o, ad = '') => { const s = o.ek.gs, k = o.C[o.ben].k, n = Math.round(s.puan / 200); return `Atlas Orbis ${s.t}\n${ad ? `Oyuncu: ${ad}\n` : ''}${o.C[o.ben].ad}: ${GT[s.tur][0]}\n${'🟩'.repeat(n)}${'⬜'.repeat(5 - n)} ${s.puan}/1000 (${s.son} gün)\nKod: ${k}-${s.puan}-${imza(s.t, k, s.puan)}`; };
/** arkadaşın yolladığı metindeki kod doğru mu */
export function gunDenetle(m) { const t = /(\d{4}-\d\d-\d\d)/.exec(m)?.[1], k = /([A-Z]{3})-(\d{1,4})-([0-9A-Z]{3})\b/.exec(m); return !t || !k ? null : { t, k: k[1], p: +k[2], ok: imza(t, k[1], +k[2]) === k[3] }; }
