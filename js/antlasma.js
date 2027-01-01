// Barış antlaşmasına konan maddeler: bağlılık, silahsızlanma, ittifaktan çıkma, ticaret imtiyazı
const cl = (v, a, b) => v < a ? a : v > b ? b : v;
/** ad, açıklama, masadaki ağırlığı (savaş durumuyla kıyaslanır) */
export const MADDE = {
  bagla: ['Bana bağlansın', 'Ülke ayakta kalır, sana haraç verir', 58],
  silah: ['Silahsızlansın', 'Ordusu üçte bire iner, beş yıl büyüyemez', 24],
  ittifak: ['İttifaklarından çıksın', 'Dostları bir dahaki sefere gelmez', 15],
  imtiyaz: ['Ticaret imtiyazı versin', 'Beş yıl her ay pay alırsın', 12]
};
export const antlasma = {
  /** masadaki durum: bütün cephe ya da karşındaki ülkenin kendi çöküşü, hangisi büyükse. Dostları güçlüyse biraz daha direnir */
  masaDurum(ben, s, r) { const d = this.durum(ben, s), t = this.taraf(ben, s), K = s[t], B = s[t === 'A' ? 'B' : 'A']; let a = 0, n = 0; for (let p = 0; p < this.h.n; p++) if (this.efendi(this.sahip[p]) === r) { const w = this.h.nufus[p] + this.h.alan[p] * 20; n += w; if (K.includes(this.efendi(this.hakim[p]))) a += w; } const g = l => l.reduce((q, x) => q + this.C[x].ordu, 1); return cl(Math.max(d, a ? 96 * a / n + Math.min(0, 10 * Math.log10(g(K) / g(B))) : d), -100, 100); },
  /** küçük ülkeyi bağlamak kolay, dev bir ülkeyi bağlamak çok zor */
  maddeBedel(ben, r, mad = []) { const A = this.C[ben], B = this.C[r], k = cl(Math.pow((B.nufus + 1) / (A.nufus + 1), .3), .6, 1.7); return mad.reduce((t, m) => t + (MADDE[m]?.[2] || 0) * (m === 'bagla' ? k : 1), 0); },
  maddeOlur(r, m) { const C = this.C[r]; return m === 'ittifak' ? this.C.some(x => x.parca && x.i !== r && this.muttefik(r, x.i)) : m === 'silah' ? C.ordu > 1 && !(C.silah?.g > this.gun) : true; },
  maddeUygula(a, r, mad = []) {
    const A = this.C[a], B = this.C[r]; if (!mad.length || !B.parca || !A.parca || B.usta >= 0) return; const son = this.gun + 1800, kim = [a, r];
    if (mad.includes('ittifak')) { let n = 0; for (const x of this.C) if (x.parca && x.i !== r && x.i !== a && this.muttefik(r, x.i)) { this.ittifakBoz(r, x.i, 1); n++; } if (n) this.yaz(`Antlaşma gereği ${B.ad} bütün ittifaklarından çekildi.`, 'baris', kim); }
    if (mad.includes('silah')) { B.silah = { g: son, t: Math.max(1, B.ordu * .35), a }; this.silahBak(B); this.yaz(`${B.ad} ordusunun büyük kısmını terhis ediyor. Beş yıl yeni asker alamayacak.`, 'baris', kim); }
    if (mad.includes('bagla')) {
      for (const s of [...this.savasta(r)]) { if (s.A[0] === r || s.B[0] === r) this.bitir(s); else { s.A = s.A.filter(x => x !== r); s.B = s.B.filter(x => x !== r); } } this.temizle();
      for (const c of this.C) if (c.usta === r) { c.usta = a; c.sad = undefined; } for (const x of this.C) if (x.i !== r && this.muttefik(r, x.i)) this.ittifakBoz(r, x.i, 1);
      B.usta = a; B.hrc = 1; B.sad = 42; B.kota = 0; for (let p = 0; p < this.h.n; p++) if (this.sahip[p] === r && this.hakim[p] !== r) this.hakim[p] = r; this.ozetle(); this.uyarla(); this.surum++; this.dirL = null; this.kirli = 1; this.bildir('toprak', this.hepsi(a)); this.yaz(`${B.ad} artık ${A.ad} ülkesine bağlı.`, 'baris', kim); if (a === this.ben) this.tehditEkle(cl(B.nufus / (A.nufus + 1), .08, .4));
    } else if (mad.includes('imtiyaz')) { (this.ek.imt ||= []).push({ a, b: r, g: son }); this.yaz(`${B.ad}, limanlarını ve gümrüğünü ${A.ad} tüccarlarına açtı.`, 'baris', kim); }
  },
  silahBak(c) { const s = c.silah; if (!s) return; if (this.gun >= s.g || this.savasta(c.i).length || c.usta >= 0) { delete c.silah; return; } if (c.ordu > s.t) { c.rezerv += (c.ordu - s.t) * .5; c.ordu = s.t; } c.kota = 0; this.uyarla(); },
  imtPay(x) { return this.C[x.b].gsyh * .0011; },
  /** c'nin imtiyazlardan aylık geliri */
  imtGelir(c) { return (this.ek.imt || []).reduce((t, x) => t + (x.a === c ? this.imtPay(x) : x.b === c ? -this.imtPay(x) : 0), 0); },
  antlasmaGunu() {
    if (this.gun % 30) return; for (const c of this.C) if (c.silah) this.silahBak(c);
    if (this.ek.imt?.length) this.ek.imt = this.ek.imt.filter(x => { if (this.gun > x.g || !this.var(x.a) || !this.var(x.b) || this.efendi(x.b) === this.efendi(x.a) || this.savas(x.a, x.b)) return false; const p = this.imtPay(x); this.C[x.b].para -= p; this.C[x.a].para += p; return true; });
  }
};
