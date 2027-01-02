// Maliye bakanı: oyuncu savaşla uğraşırken vergiyi ve ticaret ortaklarını kendisi ayarlar. Vergiye elle dokununca çekilir (o.ek.mal = 0), düğmeyle geri döner.
import { para, ekli } from './beyin.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v;
export const maliye = {
  malAcik() { return this.ek.mal !== 0; },
  malAyar(a) { this.ek.mal = a ? 1 : 0; if (a) this.malBak(); const c = this.C[this.ben]; return [true, a ? `Vergi ve ticaret maliye bakanında. Vergi %${Math.round(c.vergi)}, ayda ${para(c.gelir - c.gider)} kalıyor.` : 'Vergiyi ve ticareti artık sen yönetiyorsun.']; },
  /** ayda bir: kasa boşalıyorsa vergi biraz artar, rahatsa iner; boş yer varsa en kazançlı ortakla anlaşır */
  malBak() {
    const B = this.ben, C = this.C[B]; this.butce(C, C.amb || 0); const net = C.gelir - C.gider, pay = C.para / (C.gsyh || 1); let v = C.vergi;
    if (pay < 0 || net < 0 && pay < .01) v += pay < 0 ? 2 : 1; else if (C.istikrar < 45 && net > 0) v--; else if (pay > .006 && net > C.gelir * .12 && v > 25) v--; C.vergi = v > C.vergi ? Math.max(C.vergi, Math.min(v, 33)) : Math.max(v, 20); this.butce(C, C.amb || 0);
    const T = this.ticaretleri(B); if (T.length >= this.ticaretTavan(B)) return; const a = this.C.filter(c => c.parca && c.usta < 0 && c.i !== B && this.iliski(B, c.i) > 18 && !T.includes(c.i) && !this.savas(B, c.i) && !this.ambargo.has(c.i * 4096 + B) && !this.ambargo.has(B * 4096 + c.i) && !this.kalan('t', B, c.i)).sort((x, y) => this.ticaretDeger(B, y.i) - this.ticaretDeger(B, x.i))[0]; if (a) this.ticaretTeklif(B, a.i);
  },
  malGunu() {
    const B = this.ben; if (B < 0 || this.gun % 30 !== 15 || this.ek.surgun || !this.var(B)) return; const C = this.C[B]; if (this.malAcik()) this.malBak();
    if (C.para < 0 && this.gun - (this.ek.malG ?? -999) > 360) { this.ek.malG = this.gun; this.yaz(`Kasa boşaldı, ${ekli(C.ad, 'in')} maaşları taksitle ödeniyor. Giderler kısıldığı için hazine her ay biraz toparlanacak.`, 'kriz', [B]); }
  },
  /** yoksul ülkede asker de ucuzdur: başlangıç ordusu gelirin üçte birinden çoğunu yemez */
  maasKat(c) { if (c.i !== this.ben) return 1; const t = (c.ordu0 || c.ordu) * .0016 * c.teknik; return t > 0 && c.gelir > 0 ? cl(.34 * c.gelir * 25 / (c.vergi || 25) / t, .02, 1) : 1; },
  /** bin askeri silah altına almanın bedeli */
  kaydPara(c) { return .012 * this.C[c].teknik * (c === this.ben ? cl(this.C[c].mk ?? 1, .25, 1) : 1); },
  /** cephede alınan yerlerden gelen aylık para: barışa kadar sürer */
  isgalGelir(c) { return c === this.ben && this.gnmE ? Math.min(this.gnmE * .06 / 12, this.C[c].gsyh * .02 / 12) : 0; },
  /** oyuncunun gideri. Ordu büyüyünce yalnız ordunun masrafı artar; kasa boşsa maaşlar taksitlenir, açık kendi kendine büyümez */
  kisinti(C) { if (C.para >= 0) return 0; return Math.max(0, C.gider - C.gelir * .85); }
};
export function maliyeYazi(o, { btn }) { const a = o.malAcik(); return `<h3>Maliye bakanı</h3><p class="not">${a ? 'Vergiyi kasaya göre ayarlıyor, boş yer oldukça en kazançlı ülkeyle ticaret anlaşması yapıyor. Sen cepheye bak.' : 'Vergi ve ticaret sende.'}</p>${btn('maliye', a ? 'Ben yöneteceğim' : 'Maliye bakanı yönetsin', `data-n="${a ? 0 : 1}"`, a ? '' : 'ana')}`; }
