// Dünya harikaları: gerçek eserler haritada yerinde durur, toprağı alan onlara da sahip olur. Oyuncu kendi eserini diker, rekor kırar; bot ülkeler de yarışır. Durum o.ek.hrk içinde durur.
import { OLAYLAR } from './olaylar.js'; import { ekli } from './beyin.js'; import { yapiSimge, yapiEkle } from './yapiciz.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, tr = (v, n = 1) => v.toLocaleString('tr', { maximumFractionDigits: n }), es = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const ETKI = { turizm: 'Turist getirir, her ay para kazandırır', huzur: 'Halk gurur duyar, istikrar artar', bilim: 'Bilimi hızlandırır, ordu da gelişir', itibar: 'Ülkelerle ilişkin yavaş yavaş düzelir' };
// ad, boylam, enlem, bitiş yılı, çizim, etki
export const ESER = `Eyfel Kulesi|2.294|48.858|1889|kule|turizm
Ayasofya|28.98|41.008|537|kubbe|itibar
Selimiye Camii|26.559|41.678|1575|kubbe|huzur
Giza Piramitleri|31.134|29.979|-2560|piramit|turizm
Kolezyum|12.492|41.89|80|arena|turizm
Pisa Kulesi|10.397|43.723|1372|egik|turizm
Tac Mahal|78.042|27.175|1653|kubbe|turizm
Çin Seddi|116.57|40.43|1600|sur|itibar
Yasak Şehir|116.397|39.916|1420|saray|huzur
Kremlin|37.617|55.752|1495|kale2|huzur
Petro Sarayı|29.907|59.885|1723|saray|turizm
Big Ben|-0.125|51.5|1859|saat|itibar
Stonehenge|-1.826|51.179|-2000|tas|turizm
Özgürlük Heykeli|-74.044|40.689|1886|heykel|itibar
Golden Gate Köprüsü|-122.478|37.82|1937|kopru|turizm
Machu Picchu|-72.545|-13.163|1450|basamak|turizm
Chichén Itzá|-88.568|20.684|900|basamak|turizm
Akropolis|23.726|37.971|-432|sutun|itibar
Petra|35.444|30.329|-100|sutun|turizm
Persepolis|52.891|29.935|-515|sutun|itibar
İsfahan Nakş-ı Cihan Meydanı|51.677|32.657|1629|kubbe|turizm
Registan|66.975|39.655|1660|kubbe|bilim
Kurtarıcı İsa Heykeli|-43.21|-22.952|1931|heykel|itibar
Sidney Opera Binası|151.215|-33.857|1973|yelken|turizm
Burç Halife|55.274|25.197|2010|kule|turizm
Angkor Wat|103.867|13.412|1150|basamak|turizm
Borobudur|110.204|-7.608|825|basamak|huzur
Himeji Kalesi|134.694|34.839|1609|pagoda|turizm
Elhamra Sarayı|-3.588|37.176|1390|saray|turizm
Sagrada Família|2.174|41.404|2010|katedral|turizm
Köln Katedrali|6.958|50.941|1880|katedral|huzur
Brandenburg Kapısı|13.378|52.516|1791|sutun|itibar
Versay Sarayı|2.12|48.805|1715|saray|itibar
Potala Sarayı|91.117|29.658|1694|pagoda|huzur
Lalibela Kiliseleri|39.041|12.032|1250|tas|huzur
Timbuktu Medreseleri|-3.007|16.773|1327|medrese|bilim
Hattuşa|34.615|40.02|-1400|sur|bilim
Göbeklitepe|38.922|37.223|-9500|tas|bilim
Efes Celsus Kütüphanesi|27.341|37.939|117|sutun|bilim
İskenderiye Kütüphanesi|29.909|31.209|2002|medrese|bilim
CN Kulesi|-79.387|43.643|1976|kule|turizm
Moai Heykelleri|-109.29|-27.126|1500|heykel|turizm`.split('\n').map((q, no) => { const [ad, b, e, y, t, k] = q.split('|'); return { no, ad, b: +b, e: +e, y: +y, t, k }; });
// yeni eser türleri: ad, çizim, etki, birim, orta boyun bedeli (GSYH binde), gün, çağların rekoru [boy, ülke, ad] (1815, 1914-1920, 1938, 1985, bugün)
export const TUR = {
  kule: ['Kule', 'kule', 'turizm', 'metre', 5, 840, [[142, 'FRA', 'Strazburg Katedrali'], [300, 'FRA', 'Eyfel Kulesi'], [381, 'USA', 'Empire State'], [553, 'CAN', 'CN Kulesi'], [828, 'ARE', 'Burç Halife']]],
  heykel: ['Heykel', 'heykel', 'itibar', 'metre', 2.5, 540, [[23, 'ITA', 'San Carlo Heykeli'], [46, 'USA', 'Özgürlük Heykeli'], [46, 'USA', 'Özgürlük Heykeli'], [85, 'RUS', 'Anavatan Heykeli'], [182, 'IND', 'Birlik Heykeli']]],
  kopru: ['Asma köprü', 'kopru', 'turizm', 'metre açıklık', 4, 720, [[72, 'GBR', 'Wearmouth Köprüsü'], [521, 'GBR', 'Forth Köprüsü'], [1280, 'USA', 'Golden Gate'], [1410, 'GBR', 'Humber Köprüsü'], [2023, 'TUR', '1915 Çanakkale Köprüsü']]],
  saray: ['Saray', 'saray', 'huzur', 'oda', 4.5, 780, Array(5).fill([8700, 'CHN', 'Yasak Şehir'])],
  kutuphane: ['Büyük kütüphane', 'medrese', 'bilim', 'milyon kitap', 3, 660, [[.6, 'FRA', 'Paris Kütüphanesi'], [3.5, 'FRA', 'Paris Kütüphanesi'], [6, 'USA', 'Kongre Kütüphanesi'], [20, 'USA', 'Kongre Kütüphanesi'], [39, 'USA', 'Kongre Kütüphanesi']]]
};
export const OLCEK = [['Gösterişli', .45, .6], ['Dev', .8, 1], ['Rekor', 1.06, 1.7]];
const LAF = { kule: ['Tepesine çıkan, komşu ülkenin çamaşırını görüyor.', 'Kuşlar yolunu değiştirdi, yükseklikten.'], heykel: ['Burnu biraz büyük olmuş, kimse söylemeye cesaret edemedi.', 'Güvercinler şimdiden sahiplendi.'], kopru: ['İlk geçen bir balıkçıydı, ücret almadılar.', 'İki yakanın düğünleri birleşti.'], saray: ['Bir bakan içeride kayboldu, üç gündür aranıyor.', 'Temizlik için ayrı bakanlık kurulması konuşuluyor.'], kutuphane: ['İlk kitabı geri getirmeyen de başbakan oldu.', 'İçeride fısıldamak bile yankı yapıyor.'] };
export const harika = {
  hrCag() { return { 1815: 0, 1914: 1, 1920: 1, 1938: 2, 1985: 3 }[this.cag] ?? 4; },
  hrk() { return this.ek.hrk ||= { L: [], R: Object.fromEntries(Object.keys(TUR).map(t => [t, [...TUR[t][6][this.hrCag()]]])), S: {} }; },
  /** haritadaki bütün eserler: { ad, t (çizim), k (etki), x, y, p, bit?, boy? } */
  eserler() {
    if (!this.HRE) { const y0 = this.cag || 9999; this.HRE = ESER.filter(e => e.y <= y0).map(e => ({ ...e, id: 'e' + e.no, x: this.h.lonx(e.b * 1e3), y: this.h.laty(e.e * 1e3), yil: e.y, p: -1 })); this.hrN = 0; }
    const L = this.hrk().L; if (this.hrN !== this.h.n || this.hrU !== L.length) { this.hrN = this.h.n; this.hrU = L.length; for (const e of [...this.HRE, ...L]) { let p = this.h.bul(e.x, e.y); for (let r = 1; p < 0 && r < 14; r++) for (let a = 0; a < 8 && p < 0; a++) p = this.h.bul(e.x + Math.cos(a * .785) * r * 1.5, e.y + Math.sin(a * .785) * r * 1.5); if (p >= 0) e.p = p; } }
    return [...this.HRE, ...L];
  },
  eserSahip(e) { return e.p < 0 ? -1 : this.efendi(this.sahip[e.p]); },
  eserleri(c) { return this.eserler().filter(e => this.eserSahip(e) === c && !(e.bit > this.gun)); },
  harikaBoy(t, n) { const r = this.hrk().R[t][0] * OLCEK[n][1]; return r > 20 ? Math.ceil(r) : Math.ceil(r * 10) / 10; },
  harikaBedel(c, t, n) { return this.C[c].gsyh * TUR[t][4] * OLCEK[n][2] / 1000; },
  harikaOlur(c, t, n, p) { const C = this.C[c]; if (!TUR[t] || !OLCEK[n]) return 'Böyle bir eser yok.'; if (p === undefined || p < 0 || this.sahip[p] !== c || this.hakim[p] !== c) return 'Eser kendi toprağında dikilir.'; if (this.hrk().L.some(e => e.c === c && e.bit > this.gun)) return 'Zaten bir eser yükseliyor. O bitsin, ustalar aynı ustalar.'; const b = this.harikaBedel(c, t, n); return C.para < b ? `Hazinede ${tr(C.para)} milyar $ var, bu iş ${tr(b)} milyar $ ister.` : ''; },
  harikaKur(c, t, n, p, ad = '') {
    const e = this.harikaOlur(c, t, n, p); if (e) return [false, e]; const C = this.C[c], m = this.h.merkez, s = this.h.meta.sehirler.filter(q => q[5] === p).sort((a, b) => b[3] - a[3])[0], x = s ? this.h.lonx(s[1]) : m[2 * p], y = s ? this.h.laty(s[2]) : m[2 * p + 1], g = Math.round(TUR[t][5] * [.75, 1, 1.35][n]), D = TUR[t];
    ad = String(ad).replace(/[<>"]/g, '').trim().slice(0, 40) || `${s?.[0] || C.ad} ${({ kule: 'Kulesi', heykel: 'Heykeli', kopru: 'Köprüsü', saray: 'Sarayı', kutuphane: 'Kütüphanesi' })[t]}`; C.para -= this.harikaBedel(c, t, n); const q = { id: 'y' + this.no++, ad, t: D[1], tr: t, k: D[2], x, y, p, c, boy: this.harikaBoy(t, n), n, bas: this.gun, bit: this.gun + g }; this.hrk().L.push(q);
    if (c === this.ben) this.bildir('birlik', null); return [true, `${ad} için temel atıldı. ${tr(q.boy)} ${D[3]}, ${Math.round(g / 30)} ayda bitecek.`, q];
  },
  harikaSayi(c, k) { return this.eserleri(c).reduce((t, e) => t + (e.k === k ? e.rek ? 2 : 1 : 0), 0); },
  harikaGunu() {
    const H = this.hrk(), B = this.ben;
    for (const e of H.L) if (e.bit === this.gun) { const c = this.eserSahip(e), C = this.C[c]; if (!C) continue; const R = H.R[e.tr], rk = e.boy > R[0], es_ = this.C[this.ix.get(R[1])]; if (rk) { for (const q of H.L) if (q.tr === e.tr) delete q.rek; H.R[e.tr] = [e.boy, C.k, e.ad]; e.rek = 1; }
      this.yaz(`${C.ad} ${ekli(e.ad, 'i')} açtı: ${tr(e.boy)} ${TUR[e.tr][3]}.${rk ? ` ${R[2]} artık dünya ikincisi.` : ''}`, rk ? 'zafer' : 'olay', rk && es_ && es_ !== C ? [c, es_.i] : [c]); if (rk && R[1] === this.C[B]?.k && c !== B) this.iliskiEkle(B, c, -2); if (c === B) { this.siraya('harikaAc', { id: e.id }, 1); if (rk) this.basar('rekor'); } }
    if (this.gun % 5 === 2 && B >= 0) { const il = !H.S.n; for (const e of this.eserler()) { const s = this.eserSahip(e), a = H.S[e.id]; if (s < 0) continue; if (a !== undefined && a !== s && (a === B || s === B)) { this.yaz(s === B ? `${e.ad} artık ${ekli(this.C[B].ad, 'in')}.` : `${e.ad} elden gitti, kapısındaki bayrağı ${this.C[s].ad} değiştirdi.`, s === B ? 'zafer' : 'kriz', [B, s]); this.C[B].istikrar = cl(this.C[B].istikrar + (s === B ? 1.5 : -2.5), 0, 100); } H.S[e.id] = s; } H.S.n = 1; if (!il && this.eserleri(B).length >= 8) this.basar('harika'); }
    if (this.gun % 30 !== 23) return; const par = new Map(); for (const e of this.eserler()) { const s = this.eserSahip(e); if (s < 0 || e.bit > this.gun || this.efendi(this.hakim[e.p]) !== s) continue; const C = this.C[s], g = (e.rek ? 2 : 1) * Math.pow(.8, par.get(s + e.k) || 0); par.set(s + e.k, (par.get(s + e.k) || 0) + 1);
      if (e.k === 'turizm') C.para += C.gsyh * .00007 * g; else if (e.k === 'huzur') C.istikrar = Math.min(96, C.istikrar + .16 * g); else if (e.k === 'bilim') C.teknik += .0005 * g; else if (s === B && this.sans() < .7) { const L = this.C.filter(c => c.parca && c.usta < 0 && c.i !== B && !this.savas(B, c.i) && this.iliski(B, c.i) < 60); if (L.length) this.iliskiEkle(B, L[this.sans() * L.length | 0].i, 1.5 * g); } }
    if (this.sans() < .05) { const L = this.C.filter(c => c.parca && c.usta < 0 && c.i !== B && !c.oyuncu && c.gsyh > 60 && c.istikrar > 58 && !this.savasta(c.i).length && !H.L.some(e => e.c === c.i && (e.bit > this.gun || this.gun - e.bit < 2500))); if (L.length) { const c = L[this.sans() * L.length | 0], K = Object.keys(TUR), t = K[this.sans() * K.length | 0], n = this.sans() < .45 ? 2 : this.sans() < .5 ? 1 : 0, S = this.h.meta.sehirler.filter(s => this.sahip[s[5]] === c.i && this.hakim[s[5]] === c.i).sort((a, b) => b[3] - a[3]).slice(0, 4), s = S[this.sans() * S.length | 0]; if (s && c.para > this.harikaBedel(c.i, t, n)) { const r = this.harikaKur(c.i, t, n, s[5]); if (r[0] && n === 2) this.yaz(`${c.ad}, ${ekli(s[0], 'de')} dünya rekoru denemesine başladı: ${tr(r[2].boy)} ${TUR[t][3]}.`, 'olay', [c.i]); } } }
  }
};
const acilan = (o, c) => o.hrk().L.find(e => e.id === c.id);
Object.assign(OLAYLAR, { harikaAc: { b: 'Açılış günü', k: () => null, a: 0, y: (o, c) => { const e = acilan(o, c); return e ? `${e.ad} bitti. ${LAF[e.tr][o.gun % 2]}${e.rek ? ' Üstelik dünyanın en büyüğü artık bu.' : ''} Açılış nasıl olsun?` : 'Açılış günü geldi.'; }, s: [
  ['Halk bayramı', 'İstikrar artar', o => { const C = o.C[o.ben]; C.istikrar = Math.min(100, C.istikrar + 6); return 'Meydan sabaha kadar boşalmadı.'; }],
  ['Dünya liderlerini çağır', 'Dost olmayanlar da gelir, ilişkiler düzelir', o => { const L = o.C.filter(c => c.parca && c.usta < 0 && c.i !== o.ben && !o.savas(o.ben, c.i)).sort((a, b) => b.gsyh - a.gsyh).slice(0, 12); for (const c of L) o.iliskiEkle(o.ben, c.i, 4); return `${L.length} lider geldi, aile fotoğrafında herkes ortada durmak istedi.`; }],
  ['Bilet sat', 'Para gelir', o => { const C = o.C[o.ben], p = C.gsyh * .0012; C.para += p; return `İlk ayın bileti tükendi, kasaya ${tr(p, 2)} milyar $ girdi.`; }]] } });

// --- çizimler (ortası 0,0; aşağı yukarı 24 birim)
const K = '#12282E', yol = (c, l, kap = 1) => { c.beginPath(); l.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (kap) c.closePath(); }, dol = (c, r) => { c.fillStyle = r; c.fill(); c.stroke(); }, kutu = (c, x, y, g, h, r) => { c.beginPath(); c.rect(x, y, g, h); dol(c, r); };
yapiEkle({
  kule(c) { yol(c, [[-1.2, -14], [1.2, -14], [3, -3], [8, 9], [4.5, 9], [0, 2], [-4.5, 9], [-8, 9], [-3, -3]]); dol(c, '#C98A4B'); kutu(c, -3.6, -3.4, 7.2, 2, '#8A5A2B'); kutu(c, -2.2, -9, 4.4, 1.6, '#8A5A2B'); },
  kubbe(c) { for (const x of [-11, 8.6]) { kutu(c, x, -8, 2.4, 17, '#F3EBD8'); yol(c, [[x - .4, -8], [x + 1.2, -13], [x + 2.8, -8]]); dol(c, '#3E7C8C'); } kutu(c, -7, 0, 14, 9, '#F3EBD8'); c.beginPath(); c.arc(0, 0, 6.6, Math.PI, 0); c.closePath(); dol(c, '#5AA0B0'); c.beginPath(); c.moveTo(0, -6.6); c.lineTo(0, -10); c.stroke(); c.beginPath(); c.moveTo(-2, 9); c.lineTo(-2, 5); c.arc(0, 5, 2, Math.PI, 0); c.lineTo(2, 9); c.closePath(); dol(c, '#8A6A4A'); },
  piramit(c) { yol(c, [[3, -3], [12, 9], [-2, 9]]); dol(c, '#D9B26A'); yol(c, [[-4, -11], [7, 9], [-13, 9]]); dol(c, '#E9C982'); yol(c, [[-4, -11], [7, 9], [-1, 9]]); dol(c, '#C79F55'); },
  arena(c) { c.beginPath(); c.ellipse(0, -3, 12, 5.5, 0, 0, 7); dol(c, '#9C7F5A'); c.beginPath(); c.moveTo(-12, -3); c.lineTo(-11, 6); c.quadraticCurveTo(0, 13, 11, 6); c.lineTo(12, -3); c.quadraticCurveTo(0, 6, -12, -3); dol(c, '#E0CBA2'); c.fillStyle = '#6B5337'; for (const [x, y] of [[-8.5, 1.5], [-5, 3.4], [-1.2, 4.2], [2.6, 4], [6.4, 2.2]]) c.fillRect(x, y, 2, 3.6); },
  egik(c) { c.rotate(.13); kutu(c, -4, -12, 8, 21, '#F3EBD8'); c.fillStyle = '#9C8F78'; for (let y = -10; y < 8; y += 3.6) for (const x of [-2.8, -.6, 1.6]) c.fillRect(x, y, 1.2, 2); kutu(c, -3, -15, 6, 3, '#E0CBA2'); },
  sur(c) { yol(c, [[-13, 9], [-13, 1], [-6, 1], [-6, 3], [3, -3], [3, -5], [12, -8], [12, 1], [3, 6], [-4, 9]]); dol(c, '#B9A98C'); kutu(c, -11, -5, 6, 9, '#CDBE9F'); kutu(c, 2, -11, 6, 10, '#CDBE9F'); c.fillStyle = '#5B4A3A'; c.fillRect(-9, -2, 2, 3); c.fillRect(4, -8, 2, 3); },
  saray(c) { kutu(c, -12, -1, 24, 10, '#F0DDB0'); kutu(c, -4, -5, 8, 14, '#F7EBCB'); yol(c, [[-13, -1], [-10, -5], [-4, -5], [-4, -1]]); dol(c, '#A8442F'); yol(c, [[13, -1], [10, -5], [4, -5], [4, -1]]); dol(c, '#A8442F'); yol(c, [[-5, -5], [0, -11], [5, -5]]); dol(c, '#C8574A'); c.fillStyle = '#6B5337'; for (const x of [-10, -7, 5.4, 8.4]) c.fillRect(x, 2, 1.8, 4); c.fillRect(-1.4, 3, 2.8, 6); },
  kale2(c) { kutu(c, -12, 2, 24, 7, '#B5483A'); for (const [x, y] of [[-9, -4], [-2.5, -7], [5, -4]]) { kutu(c, x, y, 5, 13, '#C8574A'); yol(c, [[x - .6, y], [x + 2.5, y - 6.5], [x + 5.6, y]]); dol(c, '#3F7F5F'); } c.fillStyle = '#F4C64E'; c.beginPath(); c.arc(0, -14, 1.5, 0, 7); c.fill(); },
  saat(c) { kutu(c, -3.4, -7, 6.8, 16, '#D9B26A'); yol(c, [[-4, -7], [0, -15], [4, -7]]); dol(c, '#4A5B62'); c.beginPath(); c.arc(0, -3.6, 2.6, 0, 7); dol(c, '#fff'); c.lineWidth = .9; c.beginPath(); c.moveTo(0, -5.2); c.lineTo(0, -3.6); c.lineTo(1.2, -3); c.stroke(); },
  tas(c) { for (const x of [-11, -4, 3, 8.6]) kutu(c, x, -3, 3, 12, '#8E9A9C'); kutu(c, -12, -6, 12, 3, '#A9B4B5'); kutu(c, 2, -6, 10.5, 3, '#A9B4B5'); },
  heykel(c) { kutu(c, -5, 4, 10, 5.5, '#B9A98C'); yol(c, [[-3.4, 4], [-2.6, -5], [2.6, -5], [3.8, 4]]); dol(c, '#6FB0A0'); c.beginPath(); c.arc(0, -7.4, 2.4, 0, 7); dol(c, '#6FB0A0'); c.lineWidth = 2.4; c.strokeStyle = '#4E8C7E'; c.beginPath(); c.moveTo(2, -4); c.lineTo(6, -11); c.stroke(); c.fillStyle = '#F4C64E'; c.beginPath(); c.arc(6.4, -12.6, 1.9, 0, 7); c.fill(); },
  kopru(c) { c.strokeStyle = '#C8452F'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-6, 8); c.lineTo(-6, -9); c.moveTo(6, 8); c.lineTo(6, -9); c.stroke(); c.lineWidth = 1.2; c.beginPath(); c.moveTo(-13, 2); c.quadraticCurveTo(-8, -4, -6, -9); c.quadraticCurveTo(0, 5, 6, -9); c.quadraticCurveTo(8, -4, 13, 2); for (const x of [-3, 0, 3]) { c.moveTo(x, 3); c.lineTo(x, Math.abs(x) ? -3.6 : -2); } c.stroke(); c.strokeStyle = K; c.lineWidth = 2; c.beginPath(); c.moveTo(-13, 3.4); c.lineTo(13, 3.4); c.stroke(); },
  basamak(c) { kutu(c, -12, 5, 24, 4, '#B9A98C'); kutu(c, -9, 1, 18, 4, '#C7B899'); kutu(c, -6, -3, 12, 4, '#B9A98C'); kutu(c, -3.4, -8, 6.8, 5, '#D8CCB4'); kutu(c, -1.6, -3, 3.2, 12, '#8F8066'); },
  sutun(c) { yol(c, [[-12, -4], [0, -11], [12, -4]]); dol(c, '#F3EBD8'); for (const x of [-10.4, -5.6, -1.2, 3.2, 8]) kutu(c, x, -4, 2.4, 11, '#FBF6EA'); kutu(c, -12.5, 7, 25, 2.6, '#D8CCB4'); },
  yelken(c) { kutu(c, -13, 6, 26, 3.4, '#B98B6B'); for (const [x, b] of [[5, 7], [-1, 10], [-8, 13]]) { c.beginPath(); c.moveTo(x - 3, 6); c.quadraticCurveTo(x - 2, 6 - b, x + 5, 6 - b * 1.2); c.quadraticCurveTo(x + 7, 2, x + 6, 6); c.closePath(); dol(c, '#FFFFFF'); } },
  pagoda(c) { for (const [y, g] of [[6, 9], [0, 7], [-6, 5]]) { kutu(c, -g + 2, y - 2, 2 * g - 4, 5, '#FBF6EA'); yol(c, [[-g - 2, y - 1], [-g + 2, y - 5], [g - 2, y - 5], [g + 2, y - 1]]); dol(c, '#4A5B62'); } },
  katedral(c) { kutu(c, -7, -1, 14, 10, '#C7B899'); for (const x of [-9, -3, 4]) { const u = x === -3 ? 5 : 0; kutu(c, x, -5 - u, 5, 14 + u, '#D8CCB4'); yol(c, [[x, -5 - u], [x + 2.5, -12 - u * .6], [x + 5, -5 - u]]); dol(c, '#8F8066'); } c.beginPath(); c.arc(-.5, 1, 1.9, 0, 7); dol(c, '#5AA0B0'); },
  medrese(c) { kutu(c, -12, -2, 24, 11, '#D9B26A'); kutu(c, -5, -9, 10, 18, '#E9C982'); c.beginPath(); c.moveTo(-3, 9); c.lineTo(-3, 0); c.quadraticCurveTo(-2.6, -4, 0, -6); c.quadraticCurveTo(2.6, -4, 3, 0); c.lineTo(3, 9); c.closePath(); dol(c, '#3E7C8C'); c.fillStyle = '#6B5337'; for (const x of [-10, -7.4, 6, 8.6]) c.fillRect(x, 2, 1.6, 3.6); }
});
/** haritada eserler: yakınlaşınca, üst üste binmeden */
export function harikaCiz(z, c) {
  const o = z.o, s = z.v.s; if (!o?.eserler || s < 3.2) return; const b = Math.min(38, 15 + s * 1.3), G = []; for (const e of o.eserler()) { if (e.p < 0) continue; const [X, Y] = z.ekran(e.x, e.y); if (X < -40 || Y < -40 || X > z.G + 40 || Y > z.Y + 40) continue; const biz = o.eserSahip(e) === o.ben; if (e.bit > o.gun && !biz && s < 7) continue; if (G.some(q => Math.hypot(q[0] - X, q[1] - Y) < b * .8)) continue; G.push([X, Y]); const x = X - b * 1.15, y = Y - b * .95; if (e.rek) { c.fillStyle = '#F4C64E66'; c.beginPath(); c.arc(x, y, b * .72, 0, 7); c.fill(); } yapiSimge(c, e.t, x, y, b, e.bit > o.gun ? (o.gun - e.bas) / (e.bit - e.bas) : 1); if (s > 9) { c.save(); c.font = '700 13px "Alegreya Sans",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'bottom'; c.lineWidth = 3.5; c.lineJoin = 'round'; c.strokeStyle = '#ffffffd9'; c.fillStyle = K; c.strokeText(e.ad, x, y - b * .6); c.fillText(e.ad, x, y - b * .6); c.restore(); } }
}
/** yeni eser penceresi: şehir, boy ve ad */
export function harikaSor(o, t, soru, btn, yap, sonuc) {
  const B = o.ben, D = TUR[t], S = o.h.meta.sehirler.map((s, n) => [s, n]).filter(([s]) => o.sahip[s[5]] === B && o.hakim[s[5]] === B).sort((a, b) => b[0][3] - a[0][3]).slice(0, 24); if (!S.length) return sonuc([false, 'Eser dikecek şehrin yok.']);
  soru(`<h2>${D[0]} dik</h2><p class="not">${ETKI[D[2]]}. Dünya rekoru ${tr(o.hrk().R[t][0])} ${D[3]}, ${es(o.hrk().R[t][2])}. Rekoru kıran eserin etkisi iki kat olur.</p><label class="gz2">Nerede<select id="hrS">${S.map(([s, n]) => `<option value="${n}">${es(s[0])}</option>`).join('')}</select></label><label class="gz2">Ne kadar büyük<select id="hrB">${OLCEK.map((q, n) => `<option value="${n}"${n === 1 ? ' selected' : ''}>${q[0]}: ${tr(o.harikaBoy(t, n))} ${D[3]}, ${tr(o.harikaBedel(B, t, n))} mr $</option>`).join('')}</select></label><label class="gz2">Adı<input id="hrA" maxlength="40" placeholder="Boş bırakırsan şehrin adı verilir"></label>`, [['Temeli at', () => { const d = k => document.getElementById(k).value; sonuc(yap('harikaKur', B, t, +d('hrB'), o.h.meta.sehirler[+d('hrS')][5], d('hrA'))); }, 'ana'], ['Vazgeç', null]]);
}
/** Ekonomi bölümündeki sekme */
export function harikaYazi(o, btn, resim) {
  const B = o.ben, H = o.hrk(), L = o.eserler().filter(e => o.eserSahip(e) === B), yil = e => e.bit > o.gun ? `${Math.ceil((e.bit - o.gun) / 30)} ay kaldı` : e.tr ? `${tr(e.boy)} ${TUR[e.tr][3]}${e.rek ? ', dünya rekoru' : ''}` : e.yil < 0 ? `MÖ ${-e.yil}` : e.yil + ' yılından beri';
  return `<h3>Senin eserlerin${L.length ? ` (${L.length})` : ''}</h3>${L.length ? `<div class="yapilar">${L.map(e => `<button data-e="hrGit" data-n="${e.id}">${resim(e.t, 34)}<span><b>${es(e.ad)}</b><small>${yil(e)}. ${ETKI[e.k]}</small></span></button>`).join('')}</div>` : '<p class="not">Toprağında henüz bir dünya harikası yok. Birini dik ya da olan bir yeri al.</p>'}<h3>Yeni eser dik</h3><div class="secenek">${Object.entries(TUR).map(([k, t]) => btn('hrYeni', `${resim(t[1], 30)}${t[0]}`, `data-n="${k}"`)).join('')}</div><h3>Dünya rekorları</h3>${Object.entries(H.R).map(([k, r]) => { const c = o.C[o.ix.get(r[1])]; return `<div class="satir">${resim(TUR[k][1], 34)}<b>${es(r[2])}<br><small>${TUR[k][0]}, ${tr(r[0])} ${TUR[k][3]}${c ? ', ' + es(c.ad) : ''}</small></b></div>`; }).join('')}`;
}
