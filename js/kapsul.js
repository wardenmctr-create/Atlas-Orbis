// Zaman kapsülü: oyuncu geleceğe mektup ve tahmin gömer, günü gelince o günkü ülkeyle bugünkü yan yana konur. Önceki oyunun kapsülü yeni oyunda kazıda çıkar.
// Durum o.ek.kap = { L: [{ id, g, ac, not, z, T: [[tür, ülke]] }], A: [açılanlar], no, bul }
import { OLAYLAR, ist, par, ilk } from './olaylar.js'; import { ekli, para } from './beyin.js';
/** önceki oyundan kalan kapsülü arayüz verir, motor tek başına çalışırken boştur */
export const eskiKap = { al: () => null };
const SURE = [1, 3, 5, 10], yuzde = (a, b) => Math.round((b / Math.max(1e-9, a) - 1) * 100), tr = (n, d = 1) => n.toLocaleString('tr', { maximumFractionDigits: d }), km2 = n => n >= 1e6 ? `${tr(n / 1e6, 2)} milyon km²` : `${tr(Math.round(n), 0)} km²`, nf = n => n >= 1e6 ? `${tr(n / 1e6)} milyon` : `${tr(Math.round(n / 1e3), 0)} bin`;
const mus = (o, a, b) => o.muttefik(a, b) || o.iliski(a, b) > 20;
/** tahminler: [zorluk 1-3, cümle, tuttu mu] */
const TAH = {
  sira: [2, () => 'Güç sıralamasında yükseliriz', (o, k, s) => s.sira < k.z.sira || s.sira === 1],
  para: [1, (o, u, y) => `Ekonomimiz en az yüzde ${Math.round((1.03 ** y - 1) * 100)} büyür`, (o, k, s, u, y) => s.gsyh >= k.z.gsyh * 1.03 ** y],
  toprak: [3, () => 'Toprağımız büyür', (o, k, s) => s.alan > k.z.alan * 1.005],
  baris: [2, () => 'O güne dek hiç savaşmayız', (o, k) => !o.savasta(o.ben).length && !(o.ek.savaslar || []).some(x => x.g > k.g)],
  dost: [1, (o, u) => `${ekli(o.C[u].ad, 'le')} hâlâ dostuz`, (o, k, s, u) => o.var(u) && mus(o, o.ben, u)],
  kus: [2, (o, u) => `${ekli(o.C[u].ad, 'le')} barışırız`, (o, k, s, u) => o.var(u) && o.iliski(o.ben, u) > 10],
  yok: [3, (o, u) => `${o.C[u].ad} haritadan silinir`, (o, k, s, u) => !o.var(u)],
  bir: [3, (o, u) => `${o.C[u].ad} dünyanın en güçlüsü olur`, (o, k, s, u) => o.gucSirasi()[0].i === u]
};
export const tahYazi = (o, [t, u], y) => TAH[t][1](o, u, y), yilFark = k => Math.max(1, Math.round((k.ac - k.g) / 365));
export const kapsul = {
  kapV() { return this.ek.kap ||= { L: [], A: [], no: 1 }; },
  kapOlc() { const B = this.ben, c = this.C[B], S = this.gucSirasi(); let alan = 0; for (let p = 0; p < this.h.n; p++) if (this.sahip[p] === B) alan += this.h.alan[p]; return { gsyh: c.gsyh, alan: Math.round(alan), nufus: Math.round(c.nufus), ordu: Math.round(c.ordu * 10) / 10, sira: S.findIndex(q => q.i === B) + 1, bir: S[0]?.i, ist: Math.round(c.istikrar) }; },
  /** o günkü dünyaya göre seçilebilecek tahminler */
  kapSec() {
    const B = this.ben, R = this.C.filter(c => c.parca && c.usta < 0 && c.i !== B && !this.savas(B, c.i)), K = new Set([...this.komsuUlkeler(B).keys()].map(k => this.efendi(k))), yk = c => this.iliski(B, c.i) + (K.has(c.i) ? 15 : 0) + Math.log(1 + c.gsyh) * 2;
    const D = R.filter(c => mus(this, B, c.i)).sort((a, b) => yk(b) - yk(a))[0], H = R.filter(c => this.iliski(B, c.i) < 0).sort((a, b) => this.iliski(B, a.i) - this.iliski(B, b.i) + (K.has(b.i) - K.has(a.i)) * 30)[0], Z = this.C.filter(c => c.parca && c.usta < 0 && c.i !== B && (this.savasta(c.i).length || c.istikrar < 35) && c.nufus > 3e5).sort((a, b) => a.istikrar + Math.log(a.gsyh + 1) * 4 - b.istikrar - Math.log(b.gsyh + 1) * 4)[0], G = this.gucSirasi().filter(q => q.i !== B)[1];
    return [['para'], ['sira'], ['toprak'], ['baris'], D && ['dost', D.i], H && ['kus', H.i], Z && ['yok', Z.i], G && ['bir', G.i]].filter(Boolean).filter(t => t[0] !== 'sira' || this.gucSirasi()[0].i !== B);
  },
  kapGom(c, yil, not, T = []) {
    const V = this.kapV(), C = this.C[c]; if (c !== this.ben || !C.parca) return [false, 'Gömecek toprağın yok.']; if (!SURE.includes(yil)) return [false, 'Kapsül 1, 3, 5 ya da 10 yıllığına gömülür.']; not = String(not || '').replace(/\s+/g, ' ').trim().slice(0, 200); if (!not) return [false, 'Boş kapsül gömülmez. İçine bir iki söz yaz.']; if (V.L.length >= 3) return [false, 'Toprağın altında zaten üç kapsülün var. Birinin açılmasını bekle.'];
    const G = this.kapSec(), t = T.slice(0, 3).filter(x => G.some(q => q[0] === x[0] && q[1] === x[1])), k = { id: V.no++, g: this.gun, ac: this.gun + Math.round(yil * 365.25), not, z: this.kapOlc(), T: t }; V.L.push(k); return [true, `Kapsül ${ekli(this.yerYakin(this.h.merkez[2 * C.baskent], this.h.merkez[2 * C.baskent + 1]) || C.ad, 'de')} gömüldü. ${yil} yıl sonra haber verilecek.`, k];
  },
  /** hazır: günü geldi; değilse meraktan erken açılır, tahminler sayılmaz */
  kapCoz(id, erken) { const V = this.kapV(), i = V.L.findIndex(k => k.id === id); if (i < 0) return null; const k = V.L.splice(i, 1)[0], s = this.kapOlc(), y = yilFark(k); k.s = s; k.b = this.gun; k.R = erken ? [] : k.T.map(([t, u]) => TAH[t][2](this, k, s, u, y) ? 1 : 0); if (erken) k.er = 1; V.A.push(k); if (V.A.length > 12) V.A.shift(); return k; },
  kapErken(id) { const k = this.kapCoz(id, 1); if (!k) return [false, 'Öyle bir kapsül yok.']; ist(this, -1); return [true, 'Merakına yenildin, kapsülü erken açtın. Tahminler sayılmadı, kazmayı tutan işçi hiç konuşmuyor.']; },
  kapGunu() {
    if (this.ben < 0 || !this.var(this.ben) || this.olay) return; const V = this.ek.kap, k = V?.L.find(q => q.ac <= this.gun); if (k) { const r = this.kapCoz(k.id); this.siraya('kapAc', { id: r.id }, 0); return; }
    if (this.gun > 240 && this.gun % 45 === 13 && !V?.bul && !this.savasta(this.ben).length && this.sans() < .3) { const e = eskiKap.al(this); this.kapV().bul = 1; this.siraya('kapBul', { e: e && e.not ? { not: String(e.not).slice(0, 200), ulke: String(e.ulke || '').slice(0, 40), yil: +e.yil || 0 } : null, v: this.sans() * 4 | 0 }, 0); }
  }
};
const bulK = (o, id) => o.kapV().A.find(k => k.id === id), fark = (o, k) => { const d = yuzde(k.z.gsyh, k.s.gsyh), a = yuzde(k.z.alan, k.s.alan), L = []; L.push(d > 3 ? `ekonomi yüzde ${d} büyümüş` : d < -3 ? `ekonomi yüzde ${-d} küçülmüş` : 'ekonomi yerinde saymış'); if (Math.abs(a) >= 1) L.push(a > 0 ? `toprak yüzde ${a} artmış` : `toprağın yüzde ${-a} kadarı gitmiş`); if (k.z.sira !== k.s.sira) L.push(`${k.z.sira}. sıradan ${k.s.sira}. sıraya ${k.s.sira < k.z.sira ? 'çıkılmış' : 'düşülmüş'}`); return L.join(', '); };
const odul = (o, k) => k.T.reduce((t, [a], i) => t + (k.R[i] ? TAH[a][0] : 0), 0), hep = k => k.T.length > 1 && k.R.every(Boolean);
/** önceki oyun yoksa çağa göre eski bir kutu */
const ESKI = [
  ['Kazıdan çıkan kutuda bir anahtar ve bir kâğıt var: "Kapıyı kilitledik mi, emin değilim."', 'Anahtar şehirdeki bütün kapılarda denendi. Belediye tuvaletini açtı.'],
  ['Kutudan bir kavanoz turşu ve bir not çıkıyor: "Yüz yıl beklesin, lezzeti oturur."', 'Turşu gerçekten oturmuş. Tadan bekçi iki gün ayağa kalkmadı ama tarifini istedi.'],
  ['İçinde bir çocuğun çizdiği gelecek şehri var. Her evin çatısında bir balık duruyor.', 'Mimarlar bir ay tartıştı. Bir mahallede çatılara küçük balıklar kondu, kediler taşındı.'],
  ['Kutuda yalnızca bir borç senedi var: "Bunu bulan, bakkala on iki kuruş borcumu ödesin."', 'Bakkalın torunu bulundu, on iki kuruş törenle ödendi. Faizini sormadı.']
];
const SON = {
  bos: ['Mektup meydanda okundu. Arka sıradakiler duymadı ama alkışladı.', 'Mektup kısa sürdü, alkış uzun. Bir nine "bunu yazan büyümüş" dedi.', 'Okurken sesin titredi, rüzgâra verdin. Hava yaprak kımıldatmıyordu.'],
  var: ['Tutan tahminlerde alkış koptu, tutmayanlarda hoparlör bozuldu.', 'Tutanlar büyük harfle okundu, tutmayanlar hızlıca geçildi.', 'Kalabalık her tahminden önce bahse girdi. Simitçi zengin oldu.'],
  yok: ['Hiçbiri tutmadı. Meydan gülmekten dağılamadı, yine de iyi bir gündü.', 'Tek tahmin bile tutmadı. Biri bağırdı: "Reis, tersini yaz!"', 'Hepsi yanlış çıktı. Falcılar odası sana fahri üyelik yolladı.'],
  muze: ['Mektup cam vitrine girdi. En çok bakılan yeri, silinip yeniden yazılmış kelime.', 'Müzede önüne ip çekildi. Çocuklar ipin altından geçip okuyor.', 'Hediyelik dükkânında mektubun havlusu çıktı, yıkanınca yazı siliniyor.', 'Bekçi her akşam mektubu sesli okuyup ışığı öyle kapatıyor.']
};
const OL = {
  kapAc: { b: 'Kapsülün günü geldi', y: (o, c) => { const k = bulK(o, c.id); if (!k) return 'Kapsül boş çıktı.'; const y = yilFark(k), t = k.T.map((q, i) => `${tahYazi(o, q, y)}: ${k.R[i] ? 'tuttu' : 'tutmadı'}.`).join(' '); return `${y} yıl önce gömdüğün kutu açıldı. Kendi yazın: "${k.not}" O günden bugüne ${fark(o, k)}.${t ? ` Tahminlerin: ${t}` : ''}`; }, s: [
    ['Meydanda oku', 'İstikrar artar, tutan tahminler kadar fazlası', (o, c) => { const k = bulK(o, c.id), p = k ? odul(o, k) : 0; ist(o, 3 + p * 1.5); o.basar('kapsul'); if (k && hep(k)) { o.basar('kahin'); return 'Bütün tahminlerin tuttu. Kalabalık bir süre sustu, sonra biri loto numarası sordu.'; } return SON[!k?.T.length ? 'bos' : p ? 'var' : 'yok'][c.id % 3]; }],
    ['Müzeye koy', 'Hazineye bilet parası, tutan tahminler kadar fazlası', (o, c) => { const k = bulK(o, c.id), p = k ? odul(o, k) : 0; par(o, .8 + p * .5); o.basar('kapsul'); if (k && hep(k)) o.basar('kahin'); return SON.muze[c.id % 4]; }]] },
  kapBul: { b: 'Kazıda bir kutu', y: (o, c) => c.e ? `Metro kazan işçiler paslı bir kutu buldu. İçindeki kâğıtta "${c.e.not}" yazıyor. İmza: ${c.e.ulke || 'okunmuyor'}${c.e.yil ? `, ${c.e.yil}` : ''}. Tarihçiler çıldırdı, çünkü bizim tarihimizde böyle bir şey hiç olmadı.`.replace('Metro kazan', o.cag && o.cag < 1938 ? 'Kuyu kazan' : 'Metro kazan') : `Yol işçileri eski bir kutu buldu. ${ESKI[c.v][0]}`, s: [
    ['Halka göster', 'İstikrar artar', (o, c) => { ist(o, 4); return c.e ? 'Kutuyu görmek için kuyruk oldu. Yaşlı bir adam yazıyı okuyup "ben bunu hatırlıyorum" dedi, sonra adını da unuttu.' : ESKI[c.v][1]; }],
    ['Sen de bir tane göm', 'Ekonomi istemez, bir mektup ister', (o, c) => { ist(o, 1); return 'Yer ayrıldı. Hedefler sayfasındaki zaman kapsülüne mektubunu yazabilirsin.'; }]] }
};
Object.assign(OLAYLAR, Object.fromEntries(Object.entries(OL).map(([k, e]) => [k, { ...e, k: () => null, a: 0 }])));
const gunY = (o, g) => o.tarih(g).toLocaleDateString('tr', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), es = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
/** Hedefler sayfasındaki bölüm */
export function kapYazi(o, { btn }) {
  const V = o.ek.kap || { L: [], A: [] }; return `<h3>Zaman kapsülü</h3>${V.L.map(k => `<div class="satir"><b>${gunY(o, k.ac)}</b><small>${k.T.length ? `mektup ve ${k.T.length} tahmin` : 'mektup'}</small>${btn('kapErken', 'Aç', `data-n="${k.id}"`)}</div>`).join('') || '<p class="not">Gelecekteki kendine bir mektup yaz, tahminlerini de koy. Yıllar sonra aynı oyunda açılır.</p>'}<div class="iki">${V.L.length < 3 ? btn('kapYeni', 'Kapsül göm') : ''}${V.A.length ? btn('kapEski', `Açılanlar (${V.A.length})`) : ''}</div>`;
}
export function kapAcilan(o) { return `<h2>Açılan kapsüller</h2>${[...o.kapV().A].reverse().map(k => { const y = yilFark(k), S = [['Ekonomi', para(k.z.gsyh), para(k.s.gsyh)], ['Toprak', km2(k.z.alan), km2(k.s.alan)], ['Nüfus', nf(k.z.nufus), nf(k.s.nufus)], ['Güç sırası', k.z.sira + '.', k.s.sira + '.'], ['İstikrar', '%' + k.z.ist, '%' + k.s.ist]]; return `<div class="kayit"><p style="margin:4px 0">"${es(k.not)}"</p><table class="kapT"><tr><th></th><th>${o.tarih(k.g).getUTCFullYear()}</th><th>${o.tarih(k.b).getUTCFullYear()}</th></tr>${S.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>${k.er ? '<p class="not">Erken açıldı, tahminler sayılmadı.</p>' : k.T.map((t, i) => `<p class="not">${es(tahYazi(o, t, y))}: <b>${k.R[i] ? 'tuttu' : 'tutmadı'}</b></p>`).join('')}</div>`; }).join('')}`; }
/** gömme penceresi */
export function kapSor(o, { soru, haber, yap, bitti }, ilkNot = '') {
  const G = o.kapSec(), $ = q => document.querySelector('#soru ' + q); let y = 5; const T = () => G.map((t, i) => `<label class="anahtar"><span>${es(tahYazi(o, t, y))}</span><input type="checkbox" data-t="${i}"></label>`).join('');
  soru(`<h2>Zaman kapsülü</h2><div class="secenek">${SURE.map(s => `<button type="button" data-y="${s}" class="${s === y ? 'acik' : ''}">${s} yıl</button>`).join('')}</div><label>Gelecekteki kendine<textarea id="kapN" rows="3" maxlength="200" style="width:100%;box-sizing:border-box" placeholder="Mesela: Umarım o adayı almamışızdır.">${es(ilkNot)}</textarea></label><p class="not">Tahminler, en çok üç. Zor olan tutarsa ödülü de büyük.</p><div id="kapT">${T()}</div>`, [['Göm', () => { const n = $('#kapN').value, L = [...document.querySelectorAll('#kapT input:checked')].map(e => G[+e.dataset.t]), r = yap('kapGom', o.ben, y, n, L); haber(r[1], r[0] ? 'zafer' : 'kriz'); if (!r[0]) return 1; bitti(r[2]); }], ['Vazgeç', () => {}]]);
  const bag = () => document.querySelectorAll('#kapT input').forEach(e => e.onchange = () => { if (document.querySelectorAll('#kapT input:checked').length > 3) { e.checked = false; haber('En çok üç tahmin.', ''); } }); bag();
  document.querySelectorAll('#soru [data-y]').forEach(b => b.onclick = () => { y = +b.dataset.y; document.querySelectorAll('#soru [data-y]').forEach(q => q.classList.toggle('acik', q === b)); const s = [...document.querySelectorAll('#kapT input')].map(e => e.checked); $('#kapT').innerHTML = T(); document.querySelectorAll('#kapT input').forEach((e, i) => { e.checked = s[i]; }); bag(); });
}
