// Şart defteri: sohbette bir ülke "şunu yaparsan bunu yaparım" derse buraya yazılır. Oyuncu işi yapınca ülke sözünü kendiliğinden tutar. Durum: o.ek.srt
import { para, ekli, unutma, eylemYap, yapabilir, yardimTavan } from './beyin.js'; import { yazdir } from './sohbet.js'; import { km } from './kuvvet.js'; import { riskHesabi } from './risk.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, ad = (o, i) => o.C[i]?.ad || '';
/** oyuncunun u ülkesinin sınırına yakın kara birlikleri */
export function sinirda(o, u, uz = 160) {
  const S = new Set(), h = o.h, m = h.merkez, B = o.ben; for (const a of o.K.s.get(u) || []) { const l = h.L[a], r = h.R[a]; if (r < 0) continue; if (o.sahip[l] === B) S.add(l); else if (o.sahip[r] === B) S.add(r); } if (!S.size) return null;
  const P = [...S].filter((_, i) => i % Math.ceil(S.size / 60) === 0); return o.birlikleri(B, 'kara').filter(b => P.some(p => km(b.x, b.y, m[2 * p], m[2 * p + 1]) < uz));
}
const asker = (o, u) => (sinirda(o, u) || []).reduce((t, b) => t + b.asker, 0);
/** birlikleri sınırdan içerideki şehirlere çeker */
export function sinirCek(o, Y, u) {
  const L = sinirda(o, u), m = o.h.merkez, B = o.ben; if (!L) return { ok: 0, m: `${ekli(ad(o, u), 'le')} kara sınırın yok.` }; const bos = L.filter(b => !b.em); if (!bos.length) return { ok: 0, m: `${ad(o, u)} sınırında çekilecek boş birliğin yok.` };
  const h = o.h, K = []; for (const a of o.K.s.get(u) || []) { const l = h.L[a], r = h.R[a]; if (r >= 0 && (o.sahip[l] === B || o.sahip[r] === B)) K.push(l); } const uzak = p => Math.min(...K.filter((_, i) => i % Math.ceil(K.length / 40) === 0).map(k => km(m[2 * k], m[2 * k + 1], m[2 * p], m[2 * p + 1])));
  const S = o.sehirler(B).filter(s => o.hakim[s[5]] === B).slice(0, 60).map(s => [s, uzak(s[5])]), I = S.filter(s => s[1] > 260); if (!I.length) I.push(...S.sort((a, b) => b[1] - a[1]).slice(0, 2)); let n = 0, t = 0; const yer = new Set();
  for (const b of bos) { const s = I.slice().sort((p, q) => km(b.x, b.y, m[2 * p[0][5]], m[2 * p[0][5] + 1]) - km(b.x, b.y, m[2 * q[0][5]], m[2 * q[0][5] + 1]))[0]; if (s && Y('birlikGit', b.id, m[2 * s[0][5]], m[2 * s[0][5] + 1])[0]) { n++; t += b.asker; yer.add(s[0][0]); } }
  return n ? { ok: 1, hiz: 1, m: `${n} birlik (${Math.round(t)} bin asker) ${ad(o, u)} sınırından çekiliyor, yeni yerleri ${[...yer].slice(0, 3).join(', ')}.` } : { ok: 0, m: 'Birlikler yol bulamadı.' };
}
/** oyuncudan istenen iş: [geçerli mi, yazısı, ilerleme 0-1] */
const IS = {
  para: [(o, q) => q.n > 0 && q.n <= o.C[o.ben].gsyh * .05, (o, q) => `${para(q.n)} gönder`, (o, q) => q.od ? 1 : 0],
  iliski: [(o, q) => q.h >= 0 && o.iliski(o.ben, q.h) < 40 && !o.savas(o.ben, q.h), (o, q) => `${ekli(ad(o, q.h), 'le')} ilişkini ${q.hd} puana çıkar`, (o, q) => cl((o.iliski(o.ben, q.h) - q.b0) / (q.hd - q.b0 || 1), 0, 1)],
  ambargo: [(o, q) => q.h >= 0 && !o.ambargo.has(o.ben * 4096 + q.h) && !o.muttefik(o.ben, q.h), (o, q) => `${ekli(ad(o, q.h), 'e')} ambargo koy`, (o, q) => o.ambargo.has(o.ben * 4096 + q.h) ? 1 : 0],
  ambargo_kaldir: [(o, q) => q.h >= 0 && o.ambargo.has(o.ben * 4096 + q.h), (o, q) => `${ad(o, q.h)} üstündeki ambargonu kaldır`, (o, q) => o.ambargo.has(o.ben * 4096 + q.h) ? 0 : 1],
  savas: [(o, q) => q.h >= 0 && q.h !== q.i && !o.savas(o.ben, q.h) && !o.muttefik(q.i, q.h), (o, q) => `${ekli(ad(o, q.h), 'e')} savaş aç`, (o, q) => o.savas(o.ben, q.h) ? 1 : 0],
  baris: [(o, q) => q.h >= 0 && !!o.savas(o.ben, q.h), (o, q) => `${ekli(ad(o, q.h), 'le')} savaşını bitir`, (o, q) => o.savas(o.ben, q.h) ? 0 : 1],
  ittifak_boz: [(o, q) => q.h >= 0 && o.muttefik(o.ben, q.h), (o, q) => `${ekli(ad(o, q.h), 'le')} ittifakını bitir`, (o, q) => o.muttefik(o.ben, q.h) ? 0 : 1],
  ticaret_boz: [(o, q) => q.h >= 0 && o.ek.ticaret.includes(o.ik(o.ben, q.h)), (o, q) => `${ekli(ad(o, q.h), 'le')} ticaret anlaşmanı bitir`, (o, q) => o.ek.ticaret.includes(o.ik(o.ben, q.h)) ? 0 : 1],
  asker_yig: [(o, q) => q.h >= 0 && sinirda(o, q.h) !== null && q.b0 < o.C[o.ben].ordu * .3, (o, q) => `${ad(o, q.h)} sınırına ${Math.round(q.hd)} bin asker yığ`, (o, q) => cl(asker(o, q.h) / q.hd, 0, 1)],
  asker_cek: [(o, q) => q.h >= 0 && q.b0 > .5, (o, q) => `${ad(o, q.h)} sınırındaki askerini ${Math.round(q.hd)} bine indir`, (o, q) => cl((q.b0 - asker(o, q.h)) / (q.b0 - q.hd || 1), 0, 1)]
};
/** ülkenin karşılığında yapacağı iş */
const KAR = {
  ticaret: o => 'ticaret anlaşması', ittifak: o => 'ittifak', saldirmazlik: o => 'iki yıl saldırmazlık', para_ver: (o, q) => para(q.km), silah_ver: (o, q) => `${para(q.km)} değerinde silah`, ambargo: (o, q) => `${ekli(ad(o, q.kh), 'e')} ambargo`, ambargo_kaldir: (o, q) => `${ad(o, q.kh)} üstündeki ambargonun kalkması`, savasa_katil: o => 'savaşta yanında yer alması', savas: (o, q) => `${ekli(ad(o, q.kh), 'e')} savaş`, dostluk: o => 'daha sıcak ilişkiler'
};
/** söz tutulunca ülkenin ağzından */
const OLDU = {
  ticaret: () => 'ticaret anlaşmasını imzaladık', ittifak: () => 'artık müttefikiz', saldirmazlik: () => 'iki yıl sınırını geçmeyeceğiz', para_ver: (o, q) => `${para(q.km)} yola çıktı`, silah_ver: (o, q) => `${para(q.km)} değerinde silah yola çıktı`, ambargo: (o, q) => `${ekli(ad(o, q.kh), 'e')} ambargo koyduk`, ambargo_kaldir: (o, q) => `${ad(o, q.kh)} üstündeki ambargoyu kaldırdık`, savasa_katil: () => 'ordumuz yanında savaşa giriyor', savas: (o, q) => `${ekli(ad(o, q.kh), 'e')} savaş ilan ettik`, dostluk: () => 'sana artık başka gözle bakıyoruz'
};
export const sartlar = (o, i = -1) => (o.ek.srt || []).filter(q => i < 0 || q.i === i), sartNe = (o, q) => IS[q.t][1](o, q), sartKar = (o, q) => KAR[q.k](o, q), sartYuz = (o, q) => IS[q.t][2](o, q);
export const SART_IS = Object.keys(IS), SART_KAR = Object.keys(KAR);
/** Claude'un yazdığı şart; oyunda karşılığı yoksa deftere girmez */
export function sartEkle(o, i, x, kod) {
  const B = o.ben, t = String(x.tur || ''), k = String(x.karsilik || ''); if (!IS[t] || !KAR[k] || !o.var(i) || o.C[i].usta >= 0 || o.savas(B, i)) return null; const ef = v => { const u = kod(v); return u >= 0 && o.var(u) ? o.efendi(u) : -1; }, q = { id: o.sohbet.no = o.sohbet.no + 1, i, t, h: ef(x.hedef), n: +x.miktar || 0, k, kh: ef(x.karsilikHedef), km: +x.karsilikMiktar || 0, g: o.gun, b: o.gun + 180 };
  if (q.h === B || t === 'para' && q.n <= 0) { if (q.h !== B) return null; q.h = ['asker_yig', 'asker_cek'].includes(t) ? i : -1; } if (q.h < 0 && t === 'asker_cek') q.h = i;
  if (t === 'iliski') { q.b0 = o.iliski(B, q.h); q.hd = Math.round(Math.min(60, Math.max(0, q.b0 + 20))); } if (t === 'asker_yig' || t === 'asker_cek') { if (q.h < 0) return null; q.b0 = asker(o, q.h); q.hd = t === 'asker_yig' ? Math.max(1, o.C[B].ordu * .4) : q.b0 * .4; }
  if (k === 'para_ver' || k === 'silah_ver') { q.km = Math.min(q.km, yardimTavan(o, i)); if (!(q.km > 0)) q.k = 'dostluk'; } if (['ambargo', 'ambargo_kaldir', 'savas'].includes(k) && q.kh < 0) return null; if (k === 'ittifak' && (o.iliski(B, i) < 15 || o.muttefik(B, i)) || k === 'ticaret' && o.ek.ticaret.includes(o.ik(B, i)) || k === 'savasa_katil' && !o.savasta(B).length && t !== 'savas') q.k = 'dostluk';
  if (k === 'savas' && (q.kh === B || q.kh === i || o.savas(i, q.kh) || o.muttefik(i, q.kh) || riskHesabi(o, i, q.kh).sans < .35)) return null;
  if (!IS[t][0](o, q)) return null; const L = o.ek.srt ||= [], e = L.findIndex(y => y.i === i); if (e >= 0 && L[e].t === t && L[e].h === q.h && L[e].k === q.k && Math.abs(L[e].n - q.n) < 1e-9) return L[e]; if (e >= 0) L.splice(e, 1); if (L.length > 7) L.shift(); L.push(q); return q;
}
export const sartSil = (o, id) => { o.ek.srt = sartlar(o).filter(q => q.id !== +id); };
function yap(o, q) {
  const B = o.ben, i = q.i, v = o.iliski(B, i), yuk = (en, cok) => { if (v < en) o.iliskiEkle(B, i, Math.min(cok, en - v)); }; if (q.k === 'dostluk') { o.iliskiEkle(B, i, 16); return true; }
  if (q.k === 'saldirmazlik') { o.bekle.set(`b${B},${i}`, o.gun + 730); o.bekle.set(`b${i},${B}`, o.gun + 730); o.yaz(`${ad(o, B)} ile ${ad(o, i)} saldırmazlık anlaşması imzaladı. İki yıl kimse sınırı geçmeyecek.`, 'iliski', [B, i]); return true; }
  if (q.k === 'ticaret') yuk(6, 40); else if (q.k === 'ittifak') yuk(42, 28); else if (q.k === 'savasa_katil') yuk(52, 25); else if (q.k === 'para_ver') { const m = Math.min(q.km, o.C[i].para * .6); if (!(m > q.km * .3)) return false; q.km = m; o.C[i].para -= m; o.C[B].para += m; o.yaz(`${ad(o, i)}, ${ekli(ad(o, B), 'e')} söz verdiği ${para(m)} tutarını gönderdi.`, 'iliski', [i, B]); return true; } else if (q.k === 'silah_ver') yuk(32, 60); else if (q.k === 'savas') { if (o.savas(i, q.kh)) return true; if (o.kalan('b', i, q.kh) || o.muttefik(i, q.kh)) return false; return !!o.savasAc(i, q.kh); } return eylemYap(o, i, q.k, q.kh, q.km);
}
/** şart yerine geldi: ülke sözünü tutar, tutamıyorsa açıkça söyler */
function bitir(o, q) {
  sartSil(o, q.id); const ne = sartNe(o, q), kar = sartKar(o, q), ol = yap(o, q), old = OLDU[q.k](o, q); o.iliskiEkle(o.ben, q.i, ol ? 4 : 12); o.ek.guv = cl((o.ek.guv ?? 60) + 3, 0, 100); unutma(o, q.i, `Oyuncu şartımızı yerine getirdi (${ne}). ${ol ? `Karşılığını verdik: ${kar}.` : `Söz verdiğimiz şeyi (${kar}) veremedik, ona borçluyuz.`}`);
  yazdir(o, q.i, ol ? [`İstediğimiz oldu. Biz de sözümüzdeyiz: ${old}.`, `Gördük, yapmışsın. Söz sözdür, ${old}.`, `Doğrusu bu kadar çabuk beklemiyorduk. ${old[0].toLocaleUpperCase('tr') + old.slice(1)}.`][(q.id + o.gun) % 3] : `Sen üstüne düşeni yaptın ama ${kar} şu an elimizden gelmiyor. Bunu unutmayız, bir iyilik borcumuz var.`);
}
export function sartOde(o, id) { const q = sartlar(o).find(x => x.id === +id), C = o.C[o.ben]; if (!q || q.t !== 'para') return [false, 'Böyle bir şart yok.']; if (C.para < q.n) return [false, `Hazinede ${para(q.n)} yok.`]; C.para -= q.n; o.C[q.i].para += q.n; q.od = 1; bitir(o, q); return [true, `${para(q.n)} ${ekli(ad(o, q.i), 'e')} gönderildi.`]; }
/** her gün: dönerse o gün yerine gelen şart vardır */
export function sartGun(o) {
  if (o.ben < 0 || !o.ek.srt?.length) return false; let var_ = false; for (const q of [...o.ek.srt]) { if (!o.var(q.i) || o.C[q.i].usta >= 0 || o.savas(o.ben, q.i) || q.h >= 0 && !o.var(q.h)) { sartSil(o, q.id); continue; } if (q.t.startsWith('asker') && o.gun % 2) continue; if (sartYuz(o, q) >= .999) { bitir(o, q); var_ = true; } else if (o.gun > q.b) { sartSil(o, q.id); unutma(o, q.i, `Oyuncuya şart koşmuştuk (${sartNe(o, q)}), altı ay bekledik, yapmadı. Teklif kalktı.`); } } return var_;
}
/** sohbet istemine giden satır */
export const sartYazi = (o, i) => sartlar(o, i).map(q => `\nOyuncuya koştuğun şart (${o.tarih(q.g).toISOString().slice(0, 10)}): "${sartNe(o, q)}", karşılığı: ${sartKar(o, q)}. Şu ana kadar %${Math.round(sartYuz(o, q) * 100)} yerine geldi. Yerine gelince oyun karşılığını kendiliğinden verir; şartı yeniden anlatma, oyuncu sorarsa ilerlemeyi söyle.`).join('');
/** Claude yokken: ülke istenen şey (k) için kendi derdine göre gerçek bir şart bulur ve deftere yazar */
export function sartOner(o, i, k, kh = -1, km = 0) {
  const B = o.ben, b = o.C[B], c = o.C[i], v = o.iliski(i, B), l = [], ek = (t, h, a, n = 0) => l.push([a * (.6 + Math.random() * .8), { tur: t, hedef: h, miktar: n, karsilik: k, karsilikHedef: kh, karsilikMiktar: km }]); if (v < -75 || o.savas(B, i)) return null; const e = sartlar(o, i)[0]; if (e && e.k === k) return e;
  if (o.ambargo.has(B * 4096 + i)) ek('ambargo_kaldir', i, 99); const L = o.C.filter(x => x.parca && x.usta < 0 && x.i !== i && x.i !== B).map(x => [x.i, o.iliski(i, x.i)]), dus = L.filter(x => x[1] < -35 && x[0] !== kh).sort((p, q) => p[1] - q[1]).slice(0, 4), dost = L.filter(x => x[1] > 45 && o.iliski(B, x[0]) < -15 && !o.savas(B, x[0])).sort((p, q) => q[1] - p[1]).slice(0, 2);
  for (const [x] of dus) { if (o.ek.ticaret.includes(o.ik(B, x)) && !o.muttefik(B, x)) ek('ticaret_boz', x, 3); else if (!o.muttefik(B, x) && o.iliski(B, x) < 30) ek('ambargo', x, 2); } for (const [x] of dost) ek('iliski', x, 1.8); if (v < 15 && o.komsuUlkeler(i).has(B) && asker(o, i) > c.ordu * .25) ek('asker_cek', i, 3); const n = Math.min(b.gsyh * .002, c.gsyh * .004, b.para * .3); if (n > .004 && k !== 'para_ver') ek('para', -1, 2, +n.toPrecision(1));
  for (const [, x] of l.sort((p, q) => q[0] - p[0])) { const q = sartEkle(o, i, x, h => h); if (q) return q; } return null;
}
