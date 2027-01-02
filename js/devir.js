// Devirler: bilgisayarın yönettiği ülkeler yıllar süren atılım, durgunluk ya da iç karışıklık yaşar. Sıralama böylece değişir.
import { OLAYLAR } from './olaylar.js'; import { ekli, para } from './beyin.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v;
export const DEVIR = { atilim: 'Ekonomik atılım', durgun: 'Durgunluk', karis: 'İç karışıklık' };
/** sebepler: [cümle, hangi çağlarda, kime uyar]. Çağ yazmıyorsa hep geçerli; r: kişi başına gelirin dünya ortalamasına oranı, k: kıyısı var mı */
const NEDEN = {
  atilim: [['yeni limanlar ve serbest ticaret', 0, (r, k) => k], ['sınır ticareti ve yeni yollar', 0, (r, k) => !k], ['ucuz ve çalışkan iş gücü', 0, r => r < 1], ['yabancı yatırım yağmuru'], ['okullara yatırılan yıllar'], ['kıyıya dizilen oteller', [0, 1985], (r, k) => k && r < 2], ['dünyaya satılan yeni makineler', [0, 1985], r => r > 1.5], ['çip ve yazılım fabrikaları', [0, 1985], r => r > .6], ['ülkeyi baştan başa geçen demiryolu', [1815, 1914, 1920]], ['dumanı tüten yeni dokuma tezgâhları', [1815, 1914, 1920]], ['ağır sanayi hamlesi', [1914, 1920, 1938, 1985]]],
  durgun: [['batan bankalar'], ['boşalan fabrikalar'], ['dağ gibi dış borç'], ['yaşlanan nüfus', [0], r => r > 1.6], ['düşen ihracat'], ['patlayan emlak balonu', [0, 1985], r => r > .8], ['üst üste kötü hasat', [1815, 1914, 1920, 1938]], ['durmayan fiyat artışı']],
  karis: [['ekmeğe gelen zam'], ['ödenmeyen asker maaşları'], ['sonucu tartışmalı seçim', [0, 1914, 1920, 1985]], ['saraydan sızan rüşvet defteri'], ['meydanda vurulan bir öğrenci', [0, 1914, 1920, 1938, 1985]], ['elektrik kesintileri', [0, 1985], r => r < 1], ['taht kavgası', [1815]], ['uzayan grevler', [0, 1914, 1920, 1938, 1985]]]
};
const ILAN = {
  atilim: [(a, n) => `${a} ekonomisi şaha kalktı. Sebebi ${n}.`, (a, n) => `Herkes ${ekli(a, 'i')} konuşuyor: ${n} ülkeyi uçuruyor.`, (a, n) => `${ekli(a, 'de')} vinçten gökyüzü görünmüyor. Ekonomistlere göre sebep ${n}.`],
  durgun: [(a, n) => `${a} ekonomisi tekledi. Suçlu belli: ${n}.`, (a, n) => `${ekli(a, 'de')} vitrinler boşaldı, ${n} ülkeyi yavaşlattı.`, (a, n) => `${a} uzun bir durgunluğa girdi, konuşulan tek şey ${n}.`],
  karis: [(a, n) => `${ekli(a, 'de')} halk sokağa döküldü. Kıvılcım: ${n}.`, (a, n) => `${a} karıştı, ${n} bardağı taşırdı.`, (a, n) => `${ekli(a, 'de')} barikatlar kuruldu. Her şey ${n} yüzünden başladı.`]
};
const BITIS = {
  atilim: a => `${ekli(a, 'in')} altın yılları geride kaldı, ekonomi normal temposuna döndü.`, durgun: a => `${a} durgunluktan çıktı, dükkânlar yeniden açılıyor.`, karis: a => `${ekli(a, 'de')} sokaklar yatıştı, hayat normale dönüyor.`
};
export const devir = {
  devri(i) { return this.C[i]?.dv || null; },
  devirYazi(i) { const d = this.devri(i); return d ? `${DEVIR[d.t]}. Sebebi: ${d.n}.` : ''; },
  devirBasla(c, t) {
    const ort = this.C.reduce((a, x) => a + (x.parca ? x.gsyh : 0), 0) / this.C.reduce((a, x) => a + (x.parca ? x.nufus : 0), 0), r = c.gsyh / c.nufus / ort, kiyi = this.kiyiBul(c.i) >= 0, L = NEDEN[t].filter(x => (!x[1] || x[1].includes(this.cag || 0)) && (!x[2] || x[2](r, kiyi))), n = L[this.sans() * L.length | 0][0], R = (a, b) => a + this.sans() * (b - a), sur = t === 'atilim' ? R(1100, 2600) : t === 'durgun' ? R(900, 2000) : R(330, 800);
    c.dv = { t, n, g: this.gun, s: this.gun + sur | 0, h: +(t === 'atilim' ? R(.0018, .0042) : t === 'durgun' ? -R(.002, .0036) : -.0018).toFixed(5), i: t === 'karis' ? Math.round(R(40, 62)) : t === 'durgun' ? 7 : 0 }; if (t === 'karis') c.istikrar = Math.min(c.istikrar, 52);
    this.yaz(ILAN[t][this.sans() * 3 | 0](c.ad, n), t === 'atilim' ? 'olay' : 'kriz', [c.i]);
    const B = this.ben; if (t === 'karis' && B >= 0 && this.var(B) && !this.ek.surgun && !this.savas(B, c.i) && this.gun - (this.ek.dvG ?? -999) > 420 && [...this.komsuUlkeler(B).keys()].some(k => this.efendi(k) === c.i)) { this.ek.dvG = this.gun; this.siraya('devirK', { u: c.i }, 12); }
  },
  devirGunu() {
    if (this.gun % 30 !== 21) return;
    for (const c of this.C) { const d = c.dv; if (!d) continue; if (!c.parca || c.usta >= 0 || c.i === this.ben) { delete c.dv; continue; } const dus = d.t === 'karis' && ((c.darbeG ?? -1) > d.g || (c.kpsG ?? -1) > d.g); if (dus || this.gun >= d.s) { delete c.dv; c.dvS = this.gun; if (!dus) this.yaz(BITIS[d.t](c.ad), 'olay', [c.i]); } }
    if (this.gun < 150 || this.krz() || this.sans() > (this.cag ? .2 : .32)) return;
    const L = this.C.filter(c => c.parca && c.usta < 0 && c.i !== this.ben && c.nufus > 4e5 && !c.dv && this.gun - (c.dvS ?? -9999) > 1000 && !this.savasta(c.i).length); let top = 0; const W = L.map(c => top += Math.pow(c.gsyh, .45)), r = this.sans() * top, c = L[W.findIndex(w => w >= r)]; if (!c) return;
    const ort = this.C.reduce((t, x) => t + (x.parca ? x.gsyh : 0), 0) / this.C.reduce((t, x) => t + (x.parca ? x.nufus : 0), 0), z = cl(Math.log2(c.gsyh / c.nufus / ort) / 3, -1, 1), dev = c.gsyh > 3000 ? .1 : .32; const a = .4 - z * .12, k = dev - z * .12, s = this.sans(); this.devirBasla(c, s < a ? 'atilim' : s < a + Math.max(.04, k) ? 'karis' : 'durgun');
  }
};
const ad = (o, c) => o.C[c.u].ad, bed = (o, c) => Math.max(.02, Math.min(o.C[o.ben].gsyh * .002, o.C[c.u].gsyh * .01));
Object.assign(OLAYLAR, { devirK: { b: 'Komşu karıştı', k: () => null, a: 0, y: (o, c) => `${ekli(ad(o, c), 'de')} sokaklar yanıyor. Hem yönetim hem muhalifler adamlarını sana yolladı, ikisi de aynı bekleme salonunda oturuyor.`, s: [
  ['Yönetime destek ol', (o, c) => `${para(bed(o, c))} gider, karışıklık erken biter, sana minnettar kalırlar`, (o, c) => { const u = o.C[c.u], p = bed(o, c); o.C[o.ben].para -= p; u.para += p; o.iliskiEkle(o.ben, c.u, 22); if (u.dv?.t === 'karis') { u.dv.i = Math.round(u.dv.i * .45); u.dv.s = Math.min(u.dv.s, o.gun + 150); } u.istikrar = Math.min(100, u.istikrar + 8); return 'Para sandıklarla sınırı geçti. Maaşlar ödenince kışlalar sustu.'; }],
  ['Muhalifleri kolla', 'Darbe ihtimali artar. Tutarsa yeni yönetim dostun olur, sızarsa aranız bozulur', (o, c) => { const u = o.C[c.u], s = o.sans(); if (s < .4) { o.darbe(u); o.iliskiEkle(o.ben, c.u, 45); return `Gece telefonlar kesildi, sabah ${ekli(ad(o, c), 'de')} yeni bir yönetim vardı. İlk tebrik senden gitti.`; } if (s < .7) { o.iliskiEkle(o.ben, c.u, -28); o.yaz(`${ad(o, c)}, ${ekli(o.C[o.ben].ad, 'i')} muhalifleri beslemekle suçladı.`, 'kriz', [c.u, o.ben]); return 'Kuryenin çantası sınırda açıldı. İçinden senin mührün çıktı.'; } u.istikrar -= 8; return 'Yardım ulaştı, ama muhalifler onu kimin yöneteceği konusunda birbirine girdi.'; }],
  ['Karışma, sınırı tut', 'İstikrarın 1 artar', (o, c) => { const B = o.C[o.ben]; B.istikrar = Math.min(100, B.istikrar + 1); return 'İki heyete de çay ikram edildi, ikisi de eli boş döndü.'; }]] } });
