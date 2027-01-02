// Devlet bütçesi: oyuncu her ay vergi gelirinden altı işe pay ayırır. Etki hemen değil, pay sürdükçe yavaş yavaş gelir; kesilince yavaş yavaş söner. Durum o.ek.btc (pay 0-3) ve o.ek.btb (olgunluk 0-1) içinde durur.
const cl = (v, a, b) => v < a ? a : v > b ? b : v, tr = (v, n = 1) => v.toLocaleString('tr', { maximumFractionDigits: n });
/** ad, tam etkiye kaç ayda ulaşır, tam etkideyken ne yazar (m: olgunluk), olgunlaşınca çıkan haber */
export const KALEM = {
  okul: ['Okullar', 30, m => `Ekonomi yılda %${tr(m * 1.3)} daha hızlı büyür`, 'Köy okullarından ilk mühendisler çıktı. Anneleri diplomayı televizyonun üstüne koydu.', 'Ağır yürür ama en çok o büyütür'],
  yol: ['Yol ve enerji', 14, m => `Ekonomi yılda %${tr(m * .8)} daha hızlı büyür`, 'Ülkenin iki ucu bir günlük yol oldu. Kamyoncular ilk kez kestirmeden gidiyor.', 'Etkisi çabuk görülür'],
  saglik: ['Sağlık', 18, m => `İstikrar ${tr(m * 9, 0)} puan daha yukarıda durur`, 'Her ilçede bir hastane var artık. Sıra yine var ama sandalye de var.', 'Halkı rahatlatır'],
  bilim: ['Bilim', 20, m => `Araştırmalar %${tr(m * 35, 0)} kısa sürer`, 'Laboratuvarların ışığı gece de sönmüyor. Elektrik faturasını kimse sormuyor.', 'Yeni başlayan araştırmaları kısaltır'],
  kultur: ['Kültür ve tanıtım', 16, m => `Dünya ile ilişkin ${tr(m * 12, 0)} puana kadar ısınır`, 'Dizilerin altmış ülkede izleniyor. Yabancılar çay bardağı soruyor.', 'Ülkeler seni daha çok sever'],
  ordu: ['Savunma', 12, m => `Ordunun tekniği yılda %${tr(m * 3)} gelişir`, 'Askerin botu yeni, telsizi çalışıyor. Başçavuş kusur bulamadığı için huzursuz.', 'Asker sayısını değil, gücünü artırır']
}, PAY = ['Yok', 'Az', 'Orta', 'Bol'], BIRIMPAY = .05;
export const butce = {
  btcPay() { const b = this.ek.btc; return b ? Object.values(b).reduce((t, x) => t + x, 0) * BIRIMPAY : 0; },
  btcM(k) { return this.ek.btb?.[k] || 0; },
  btcHiz() { return this.ek.btb ? this.btcM('okul') * .00108 + this.btcM('yol') * .00067 : 0; },
  btcAyar(k, s) {
    if (!KALEM[k]) return [false, 'Böyle bir kalem yok.']; s = cl(Math.round(s), 0, 3); const b = this.ek.btc ||= {}, e = b[k] || 0, C = this.C[this.ben]; if (s > e && C.para < 0) return [false, 'Hazine ekside. Önce açığı kapat, sonra pay dağıt.'];
    if (s) b[k] = s; else delete b[k]; this.butce(C, C.amb || 0); const net = C.gelir - C.gider; return [true, `${KALEM[k][0]} payı ${e === s ? 'zaten' : 'artık'} ${PAY[s].toLocaleLowerCase('tr')}.${net < 0 ? ' Dikkat, hazine her ay eriyor.' : ''}`];
  },
  btcGunu() {
    const b = this.ek.btc, B = this.ben; if (!b || this.gun % 30 || B < 0 || !this.var(B)) return; const C = this.C[B], m = this.ek.btb ||= {};
    if (C.para < 0 && Object.keys(b).length) { for (const k in b) if (!--b[k]) delete b[k]; this.yaz('Hazine boşaldı, maliye bütün bütçe paylarını bir kademe kıstı.', 'kriz', [B]); }
    for (const k in KALEM) { const h = (b[k] || 0) / 3, e = m[k] || 0; if (!h && !e) continue; const y = h > e ? Math.min(h, e + 1 / KALEM[k][1]) : Math.max(h, e - .04); m[k] = y; if (y >= .999 && e < .999 && !(this.ek.btn ||= {})[k]) { this.ek.btn[k] = 1; this.yaz(KALEM[k][3], 'zafer', [B]); } }
    if (m.ordu) C.teknik = Math.min(1.7, C.teknik + m.ordu * .0025);
    if (m.kultur > .05) for (const c of this.C) if (c.parca && c.i !== B && c.usta < 0 && this.sans() < .25 && this.iliski(B, c.i) < (this.taban.get(this.ik(B, c.i)) ?? 0) + m.kultur * 12 && !this.savas(B, c.i)) this.iliskiEkle(B, c.i, 1);
  }
};
/** Ekonomi panelindeki Bütçe bölümü */
export function butceYazi(o, { btn, para }) {
  const C = o.C[o.ben], b = o.ek.btc || {}, v = o.dokum?.ge[0][1] || C.gelir || 0, net = (C.gelir || 0) - (C.gider || 0);
  return `<p class="not">Vergi gelirinden her ay pay ayır. Etkisi pay sürdükçe birikir, kesersen yavaşça söner.</p><div class="btcO"><span>Ayrılan pay<b>${para(v * o.btcPay())}</b></span><span>Aylık kalan<b class="${net < 0 ? 'eksi' : ''}">${(net < 0 ? '-' : '+') + para(Math.abs(net))}</b></span></div>` +
    Object.entries(KALEM).map(([k, q]) => { const s = b[k] || 0, m = o.btcM(k); return `<div class="btcS"><div><b>${q[0]}</b><small>${m > .02 ? q[2](m) : q[4]}</small></div><i class="gb"><u style="width:${Math.round(m * 100)}%"></u></i><div class="secenek">${PAY.map((a, i) => btn('butcePay', a, `data-k="${k}" data-n="${i}" aria-label="${q[0]}: ${a}"`, s === i ? 'acik' : '')).join('')}</div></div>`; }).join('') + `<p class="not">Her kademe vergi gelirinin %${tr(BIRIMPAY * 100, 0)} kadarını götürür. Hazine eksiye düşerse maliye payları kendisi kısar.</p>`;
}
