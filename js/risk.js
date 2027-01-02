// Avcı hesabı: bir ülke saldırmadan önce kazancı, bedeli ve riski tartar. Bilgisayar ülkeleri buna göre karar verir.
import { KAYNAK } from './kaynak.js';
const NUK = new Set('USA RUS CHN GBR FRA IND PAK ISR PRK'.split(' '));
const cl = (v, a, b) => v < a ? a : v > b ? b : v;
export const nukleer = c => !c.eski && NUK.has(c.k) || !!c.nuk;
const guc = c => c.ordu * c.teknik * (.55 + c.istikrar / 200);
/** döner: {puan, oran, sans, kayip, soru:[{s, c, p}]} puan > 0 ise saldırmak mantıklı. soru: her sorunun cevabı ve puana etkisi */
export function riskHesabi(o, a, b) {
  const A = o.C[a = o.efendi(a)], B = o.C[b = o.efendi(b)], il = o.iliski(a, b), kom = o.komsuUlkeler(a), kb = o.komsuUlkeler(b), soru = [], ekle = (s, c, p) => soru.push({ s, c, p: Math.round(p) });
  // 1. Gücüm yeter mi? Kimler yardıma gelir?
  let yardim = 0, nk = nukleer(B) ? 1 : 0; const gel = []; for (const c of o.C) { const p = o.savasaGirer(a, b, c.i); if (!p) continue; const yakin = kom.has(c.i) || kb.has(c.i) ? .8 : Math.min(.35, 5 * Math.pow(c.donanma, .6) / (c.ordu + 1)); yardim += guc(c) * p * yakin; if (nukleer(c)) nk = Math.max(nk, p * .7); if (p > .25) gel.push(c); }
  if (a !== o.ben && o.ben >= 0 && o.usVar(o.ben, b) && !gel.includes(o.C[o.ben])) { yardim += guc(o.C[o.ben]) * .2; gel.push(o.C[o.ben]); }
  const baska = o.savasta(a).length, zir = c => o.birlikleri(c.i, 'kara').length ? o.zirh(o.birlikleri(c.i, 'kara').map(x => [x, 1])) : .8, bm = o.h.merkez, G = guc(A) * zir(A) * o.havaEtki(a, b, B.baskent >= 0 ? [bm[2 * B.baskent], bm[2 * B.baskent + 1]] : null) * (baska ? .45 : 1), D = guc(B) * zir(B) * 1.12 * (o.savasta(b).length ? .6 : 1), oran = G / (D + yardim + .5), sans = Math.pow(oran, 2.2) / (Math.pow(oran, 2.2) + 1.3);
  ekle('Gücüm yeter mi?', `kazanma ihtimali %${Math.round(sans * 100)}`, (sans - .55) * 90); if (gel.length) ekle('Kimler yardıma gelir?', o.adlar(gel.sort((x, y) => y.ordu - x.ordu)), -Math.min(20, gel.length * 3));
  // 2. Ne kaybederim?
  const kayip = cl(.5 / Math.pow(Math.max(.3, oran), 1.1), .04, .9); ekle('Bana neye mal olur?', `ordumun %${Math.round(kayip * 100)} kadarı`, -kayip * 45);
  if (nk) ekle('Nükleer risk var mı?', nukleer(B) ? 'karşımdaki nükleer güç' : 'yardımcıları nükleer güç', -nk * (nukleer(A) ? 38 : 70));
  // 3. Ekonomim dayanır mı?
  const amb = Math.min(.45, o.tepkililer(a, b, 38).reduce((t, c) => t + cl(c.gsyh / 90000, 0, .25), 0)), ay = A.para / Math.max(.01, (A.gider || .1) * (a === o.ben ? 1.1 : 1.5) - (A.gelir || 0) * (1 - amb)); if (amb > .02) ekle('Dünya ne der?', `ambargo gelirimi %${Math.round(amb * 100)} azaltır`, -amb * 75);
  if (ay > 0 && ay < 12) ekle('Param yeter mi?', `hazinem ${Math.max(0, Math.round(ay))} ay dayanır`, -(12 - ay) * 1.6);
  // 4. Ben ne durumdayım?
  if (A.istikrar < 60) ekle('Ne durumdayım?', `istikrarım %${Math.round(A.istikrar)}`, -(60 - A.istikrar) * .7); if (baska) ekle('Başka cephem var mı?', 'zaten savaştayım', -28);
  if (A.kyk) { const k = Object.keys(A.kyk).find(k => o.yataklar().some(y => y.k === k && o.ytSahip(y) === b && y.v > .008)); if (k) ekle('Kaynağa muhtaç mıyım?', `${KAYNAK[k][0].toLocaleLowerCase('tr')} bende yok, onda var`, 8 + (1 - A.kyk[k]) * 40); }
  let arka = 0; for (const k of new Set([...kom.keys()].map(x => o.efendi(x)))) if (k !== a && k !== b && o.iliski(a, k) < -35 && !o.savas(a, k)) arka += guc(o.C[k]) / (G + 1); if (arka > .15) ekle('Arkamdan vuran olur mu?', 'düşman komşularım bekliyor', -Math.min(22, arka * 14));
  // 5. Hedef ne durumda?
  if (B.istikrar < 50) ekle('Hedef zayıf mı?', `istikrarı %${Math.round(B.istikrar)}`, (50 - B.istikrar) * .5); if (o.savasta(b).length) ekle('Hedef meşgul mü?', 'başka bir savaşta', 10);
  // 6. İlişkiyi bozmaya değer mi?
  ekle('Aramız nasıl?', `ilişki ${Math.round(il)}`, il < 0 ? -il * .5 : -il * 1.4 - 6); if (il > -25) ekle('Haklı bir sebebim var mı?', 'savaşı kimseye anlatamam', -24); if (o.muttefik(a, b)) ekle('Müttefikime ihanet mi?', 'güvenimi kaybederim', -80);
  // 7. Ne kazanırım?
  ekle('Ne kazanırım?', `${B.gsyh.toLocaleString('tr', { maximumFractionDigits: B.gsyh < 100 ? 1 : 0 })} milyar $ ekonomi`, cl(Math.log10(1 + 12 * B.gsyh / (A.gsyh + .1)) * 12 + Math.log10(1 + 6 * B.alan / (A.alan + 1)) * 8, 1, 22) * sans);
  return { puan: soru.reduce((t, x) => t + x.p, 0) - 18, oran, sans, kayip, soru };
}
/** savaş sürerken: devam etmeye değer mi? döner: 'devam' | 'anlas' (elindekiyle bitir) | 'pes' (toprak vererek bitir) */
export function savasHesabi(o, c, s) {
  const C = o.C[c], t = o.taraf(c, s), D = s[t === 'A' ? 'B' : 'A'].map(i => o.C[i]), d = o.durum(c, s), bas = s.bas?.[c] || C.ordu, erime = 1 - C.ordu / bas, or = guc(C) / (D.reduce((q, x) => q + guc(x), 0) + .5), yil = (o.gun - s.g) / 365;
  const yuk = Math.max(0, erime) * 60 + (C.para <= 0 ? 15 : 0) + Math.max(0, 45 - C.istikrar) * .9 + yil * 14 + (or < .6 ? (.6 - or) * 40 : 0) - Math.max(0, d) * .35;
  return d < -12 && yuk > 38 ? 'pes' : yuk > 32 ? 'anlas' : 'devam';
}
