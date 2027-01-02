// Yurt dışı askerî üsler: dost ülkenin bir şehrinde kira karşılığı üs. Ordun oraya gidip gelir, ev sahibine saldırmak zorlaşır, savaş çıkarsa karar senindir.
// Durum o.ek.us = { L: [{ u, p, sh, g }], el } ; yalnız oyuncunun üsleri tutulur
import { OLAYLAR, ilk, ist } from './olaylar.js'; import { ekli, para } from './beyin.js';
const TAVAN = 6, cl = (v, a, b) => v < a ? a : v > b ? b : v, buyuk = s => s.replace(/^./, x => x.toLocaleUpperCase('tr'));
export const us = {
  usler() { return this.ek.us?.L || []; },
  usVar(c, u) { return c === this.ben && !!this.ek.us?.L.some(q => q.u === u); },
  usBedel() { return Math.max(.01, this.C[this.ben].gsyh * .0012); },
  usKira() { return Math.max(.0008, this.C[this.ben].gsyh * .00008); },
  /** üssün kurulacağı yer: istenen şehir, yoksa kıyıdaki en büyük şehir */
  usYeri(u, p = -1) { const S = this.sehirler(u).filter(s => this.hakim[s[5]] === u), m = this.h.merkez; return S.find(s => s[5] === p) || S.slice(0, 16).find(s => this.denizYakin(m[2 * s[5]], m[2 * s[5] + 1], 3)) || S[0]; },
  /** kabul ihtimali ve hesaba kattıkları */
  usSans(u) {
    const B = this.ben, U = this.C[u], r = this.iliski(B, u), n = []; let s = (r - 15) / 60 + (this.muttefik(B, u) ? .35 : 0); if (r < 30) n.push('aranız yeterince sıcak değil'); if (this.muttefik(B, u)) n.push('müttefiksiniz');
    const d = this.C.filter(c => c.parca && c.usta < 0 && c.i !== B && this.iliski(u, c.i) < -40 && this.komsuUlkeler(u).has(c.i)).sort((a, b) => b.ordu - a.ordu)[0]; if (d) { s += .2; n.push(`${ekli(d.ad, 'den')} korkuyorlar`); } if (U.ordu > this.C[B].ordu) { s -= .35; n.push('kendi ordularına güveniyorlar'); } if (U.para < 0) { s += .15; n.push('paraya ihtiyaçları var'); } return { s: cl(s, 0, .97), n };
  },
  usKur(c, u, p = -1) {
    u = this.efendi(u); const B = this.ben, V = this.ek.us ||= { L: [] }, U = this.C[u], A = this.C[B], f = this.usBedel(); if (c !== B || !U || u === B || !this.var(u)) return [false, 'Önce bir ülke seç.']; if (this.usVar(B, u)) return [false, `${ekli(U.ad, 'de')} zaten üssün var: ${V.L.find(q => q.u === u).sh}.`]; if (this.savas(B, u)) return [false, `${ekli(U.ad, 'le')} savaştasın. Üs kurmanın öbür yolu işgal.`];
    if (V.L.length >= TAVAN) return [false, `En çok ${TAVAN} üs tutabilirsin. Önce birini kapat.`]; const k = this.kalan('us', B, u); if (k) return [false, `${U.ad} daha yeni hayır dedi, ${k} gün sonra yine sor.`]; if (A.para < f) return [false, `Üs kurmak ${para(f)} tutuyor, hazinen yetmiyor.`]; const y = this.usYeri(u, p); if (!y) return [false, `${ekli(U.ad, 'de')} üs kurulacak bir şehir yok.`]; const { s, n } = this.usSans(u);
    if (this.sans() >= s) { this.bekle.set(`us${B},${u}`, this.gun + 120); return [false, `${U.ad} yabancı asker istemedi${n.length ? `: ${n[0]}` : ''}. İlişkiyi ısıtırsan şansın artar.`]; }
    A.para -= f; U.para += f * .4; V.L.push({ u, p: y[5], sh: y[0], g: this.gun }); this.iliskiEkle(B, u, 6); for (const d of this.C) if (d.parca && d.usta < 0 && d.i !== B && d.i !== u && this.iliski(u, d.i) < -35) this.iliskiEkle(B, d.i, -8); this.yaz(`${A.ad}, ${ekli(y[0], 'de')} askerî üs açtı. Kapıdaki ilk nöbeti iki ülkenin askeri birlikte tuttu.`, 'iliski', [B, u]); this.bildir('yapi');
    return [true, `${ekli(y[0], 'de')} üs açıldı, ${para(f)} tuttu. "${ekli(y[0], 'e')} asker gönder" yazarsan birlik yollarız.`];
  },
  usKapat(c, u) { const V = this.ek.us, q = V?.L.find(x => x.u === u); if (c !== this.ben || !q) return [false, 'Orada üssün yok.']; V.L.splice(V.L.indexOf(q), 1); this.iliskiEkle(c, u, -4); this.bildir('yapi'); return [true, `${ekli(q.sh, 'de')}ki üs kapandı. Masa tenisi masası ev sahibine kaldı.`]; },
  usGunu() {
    const V = this.ek.us, B = this.ben; if (B < 0 || !V?.L.length || this.ek.surgun) return; const A = this.C[B], at = q => V.L.splice(V.L.indexOf(q), 1);
    for (const q of [...V.L]) {
      const U = this.C[q.u], sahip = this.efendi(this.sahip[q.p]); if (this.savas(B, q.u) || !this.var(q.u) || sahip === B || U.usta >= 0) { at(q); if (this.savas(B, q.u)) this.yaz(`${U.ad}, ${ekli(q.sh, 'de')}ki üssünü kapattı. Birliklerin dönüş yolunda.`, 'kriz', [B, q.u]); continue; }
      if (this.gun % 5 === 0) for (const s of this.savasta(q.u)) { const t = this.taraf(q.u, s); if (q.sv === s.id || this.taraf(B, s) || !t || this.olay) continue; const d = s[t === 'A' ? 'B' : 'A'][0]; if (d === undefined) continue; q.sv = s.id; this.siraya('usSavas', { u: q.u, d, s: s.id, sh: q.sh }, 0); }
      if ((this.gun + q.u) % 30) continue; A.para -= this.usKira(); U.para += this.usKira() * .6; const r = this.iliski(B, q.u); if (r < 65) this.iliskiEkle(B, q.u, .8); this.nfzEkle?.(B, q.u, .6);
      if (r < -5) { at(q); this.yaz(`${U.ad}, ${ekli(q.sh, 'de')}ki üssünün kirasını yenilemedi. Kapıya asma kilit taktılar.`, 'kriz', [B, q.u]); } else if (!this.olay && this.gun - q.g > 120 && this.gun - (V.son ?? -999) > 240 && this.sans() < .12) { V.son = this.gun; this.siraya(['usKaza', 'usDugun', 'usCasus'][this.sans() * 3 | 0], { u: q.u, sh: q.sh }, 0); }
    }
  }
};
const ad = (o, u) => o.C[u].ad, kapat = (o, u) => { const V = o.ek.us; V.L = V.L.filter(q => q.u !== u); o.bildir('yapi'); };
function katil(o, c) { const s = o.savaslar.find(x => x.id === c.s), t = s && o.taraf(c.u, s); if (!t || o.taraf(o.ben, s)) return 'Sen karar verene kadar savaş bitmiş.'; const k = t === 'A' ? 'B' : 'A'; s[t].push(o.ben); for (const x of s[k]) o.iliskiEkle(o.ben, x, -60); ilk(o, c.u, 30); o.yaz(`${ad(o, o.ben)}, ${ekli(c.sh, 'de')}ki üssü vurulunca ${ekli(ad(o, c.u), 'in')} safında savaşa girdi.`, 'savas', [o.ben, c.u]); return `${ad(o, c.u)} sokaklarında bayrağını asıyorlar. Artık bu senin de savaşın.`; }
const OL = {
  usSavas: { b: 'Üssün dibinde savaş', y: (o, c) => `${ekli(ad(o, c.u), 'le')} ${ad(o, c.d)} savaşıyor. ${ekli(c.sh, 'de')}ki üssünün komutanı tek satır yazdı: "Ne yapalım?"`, s: [
    ['Ev sahibinin yanında savaş', (o, c) => `${ekli(ad(o, c.d), 'e')} karşı savaşa girersin, ilişki 30 artar`, katil],
    ['Silah ver, karışma', (o, c) => `${para(Math.max(.01, o.C[o.ben].gsyh * .0015))} gider, ${ad(o, c.d)} kızar`, (o, c) => { const f = Math.max(.01, o.C[o.ben].gsyh * .0015); if (o.C[o.ben].para < f) return 'Hazine yetmedi, yalnız battaniye gitti.'; o.C[o.ben].para -= f; o.C[c.u].para += f; ilk(o, c.u, 12); ilk(o, c.d, -15); return 'Üssün deposu o gece boşaldı. Sabah sayım yapan er "fare yemiş" yazdı.'; }],
    ['Üssü boşalt', 'Savaştan uzak durursun, ev sahibi bunu unutmaz', (o, c) => { kapat(o, c.u); ilk(o, c.u, -25); ilk(o, c.d, 6); return 'Son kamyon şafakta çıktı. Ev sahibi el sallamadı.'; }]] },
  usKaza: { b: 'Tank bahçeye girdi', y: (o, c) => `${ekli(c.sh, 'de')}ki üsten çıkan bir tank yolu karıştırıp muhtarın domates bahçesinden geçti.`, s: [
    ['Özür dile, bahçeyi yenile', 'İlişki artar', (o, c) => { o.C[o.ben].para -= o.usKira(); ilk(o, c.u, 8); return 'Askerler bir hafta domates dikti. Muhtar ilk kasayı karargâha yolladı.'; }], ['Tank haklıydı de', 'Ordu güler, ev sahibi gülmez', (o, c) => { ilk(o, c.u, -12); ist(o, 1); return 'Gazete manşeti: "Domates geri vermedi."'; }]] },
  usDugun: { b: 'Üsten bir düğün haberi', y: (o, c) => `${ekli(c.sh, 'de')}ki üste görevli bir çavuş, şehrin fırıncısının kızıyla evleniyor. İki ülkenin bandosu aynı marşı çalamıyor.`, s: [
    ['Düğüne bando ve hediye yolla', 'İlişki artar, istikrar artar', (o, c) => { o.C[o.ben].para -= o.usKira(); ilk(o, c.u, 10); ist(o, 2); return 'İki bando iki ayrı şarkı çaldı, kimse fark etmedi.'; }], ['Çavuşu geri çağır', 'Kural kuraldır, kimse sevinmez', (o, c) => { ilk(o, c.u, -8); return 'Çavuş geri geldi, yanında fırıncı da vardı.'; }]] },
  usCasus: { b: 'Mutfakta bir yabancı', y: (o, c) => `${ekli(c.sh, 'de')}ki üssün aşçısının çorbadan çok haritalarla ilgilendiği anlaşıldı.`, s: [
    ['Ev sahibiyle birlikte sorgula', 'İlişki artar, kimin adamı olduğu çıkar', (o, c) => { const d = o.C.filter(x => x.parca && x.usta < 0 && x.i !== o.ben && x.i !== c.u).sort((a, b) => o.iliski(o.ben, a.i) - o.iliski(o.ben, b.i))[0]; ilk(o, c.u, 7); if (d) ilk(o, d.i, -6); return d ? `Aşçı konuştu: ${d.ad} hesabına çalışıyormuş. Çorbası da iyi değildi.` : 'Aşçı konuşmadı ama tarif defteri şifreliydi.'; }], ['Yanlış harita ver, kalsın', 'Yüzde elli: düşman kanar ya da sen gülünç olursun', (o, c) => { if (o.sans() < .5) { o.C[o.ben].teknik = Math.min(1.7, o.C[o.ben].teknik + .006); return 'Karşı taraf üç ay boş bir vadiyi dinledi.'; } ist(o, -2); return 'Sahte haritayı bizim birlik de kullandı, iki gün kayboldular.'; }]] }
};
Object.assign(OLAYLAR, Object.fromEntries(Object.entries(OL).map(([k, e]) => [k, { ...e, k: () => null, a: 0 }])));
/** Ülke kartındaki satır */
export function usYazi(o, u, btn, es) {
  const B = o.ben, q = o.usler().find(x => x.u === u); if (u === B || o.savas(B, u)) return ''; if (q) return `<p class="not">${es(buyuk(ekli(q.sh, 'de')))} üssün var, ayda ${para(o.usKira())} kira. Birliklerin orada durabilir.</p><div class="iki">${btn('usGit', 'Haritada göster', `data-n="${u}"`) + btn('usKapat', 'Üssü kapat', `data-n="${u}"`)}</div>`;
  const k = o.kalan('us', B, u); return o.iliski(B, u) < 10 ? '' : `<div class="iki">${btn('usKur', k ? `Üs kurma ${k} gün sonra` : 'Askerî üs kur', k ? 'disabled' : `data-n="${u}"`)}</div>`;
}
/** haritada üs: bayrak direği ve hangar */
export function usCiz(z, c) {
  const o = z.o; if (z.sadeHarita || z.v.s < .9) return; const m = o.h.merkez; for (const q of o.usler()) { const [X, Y, , uz] = z.ekran(m[2 * q.p], m[2 * q.p + 1]); if (X < -30 || Y < -30 || X > z.G + 30 || Y > z.Y + 30 || uz > 3) continue; const b = Math.min(17, 7 + z.v.s * .8); c.save(); c.translate(X - b * 1.6, Y - b * 1.3); c.scale(b, b); c.lineJoin = 'round'; c.lineWidth = .16; c.strokeStyle = '#12282E'; c.fillStyle = '#5E6F52'; c.beginPath(); c.moveTo(-1, .5); c.lineTo(-1, 0); c.arc(-.3, 0, .7, Math.PI, 0); c.lineTo(.4, .5); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#24332A'; c.fillRect(-.6, -.05, .6, .55); c.beginPath(); c.moveTo(.85, .5); c.lineTo(.85, -1.3); c.stroke(); c.fillStyle = '#D93A26'; c.beginPath(); c.moveTo(.85, -1.3); c.lineTo(1.75, -1); c.lineTo(.85, -.7); c.closePath(); c.fill(); c.stroke(); c.restore(); }
}
