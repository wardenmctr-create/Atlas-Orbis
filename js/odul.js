// Tamamlanan hedefin ödülünü oyuncu seçer: üç kutudan biri. Açılmayan kutu Hedefler sayfasında bekler, bir şey kaçmaz.
import { mil, buy, ist, ilk, hedefKur } from './olaylar.js'; import { ekli, para } from './beyin.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), guc = k => Math.min(2, 1 + .15 * (k - 1));
const sehir = o => { const l = o.sehirler(o.ben); return l.length ? l[o.sans() * Math.min(10, l.length) | 0][0] : 'başkent'; };
const enBuyuk = o => o.birlikleri(o.ben, 'kara').filter(b => b.asker > .5).sort((a, b) => b.asker - a.asker)[0];
/** ad, ne verdiği (g: büyüklük), uygula → haber metni, koşul */
export const ODUL = {
  kasa: ['Hazine sandığı', (o, g) => `${para(mil(o, 12 * g))} hemen kasaya`, (o, g) => { o.C[o.ben].para += mil(o, 12 * g); return 'Sandık açıldı. Maliye bakanı ilk kez güldü.'; }],
  senlik: ['Üç gün şenlik', (o, g) => `İstikrar +${Math.round(10 * g)}`, (o, g) => { ist(o, 10 * g); return `${sehir(o)} meydanında üç gün davul çaldı. Dördüncü gün davulcu uyudu, şehir de.`; }],
  fab: ['Sanayi hamlesi', () => 'Ekonomi uzun süre daha hızlı büyür', (o, g) => { buy(o, 2.4 * g); return `${sehir(o)} yanında yeni fabrikaların bacası tütüyor.`; }],
  okul: ['Askerî akademi', (o, g) => `Ordunun tekniği %${(3.5 * g).toLocaleString('tr', { maximumFractionDigits: 1 })} artar`, (o, g) => { const c = o.C[o.ben]; c.teknik = Math.min(1.7, c.teknik * (1 + .035 * g)); return 'Akademi ilk mezunlarını verdi. Kep atma töreninde iki cam kırıldı.'; }, o => o.C[o.ben].teknik < 1.65],
  gonul: ['Gönüllü dalgası', (o, g) => `${Math.max(1, Math.round(o.C[o.ben].ordu * .07 * g)).toLocaleString('tr')} bin gönüllü eğitime başlar`, (o, g) => { const c = o.C[o.ben], n = Math.max(1, c.ordu * .07 * g); c.rezerv += n; c.kota += n; return 'Askerlik şubelerinin önünde kuyruk var. Kimi bıyığını yeni çizmiş.'; }],
  seref: ['Şeref sancağı', o => `En büyük birliğin (${enBuyuk(o)?.ad || ''}) %20 büyür`, o => { const b = enBuyuk(o); if (!b) return 'Sancak saraya asıldı.'; const n = b.asker * .2; b.asker += n; o.C[o.ben].ordu += n; return `${b.ad} şeref sancağını aldı. Sancağı kim taşıyacak diye kura çekildi.`; }, o => !!enBuyuk(o)],
  elci: ['Dostluk turu', (o, g) => `Savaşta olmadığın bütün komşularla ilişki +${Math.round(14 * g)}`, (o, g) => { const S = new Set([...o.komsuUlkeler(o.ben).keys()].map(x => o.efendi(x))); for (const u of S) if (u !== o.ben && o.var(u) && !o.savas(o.ben, u)) ilk(o, u, Math.round(14 * g)); return 'Elçilerin kapı kapı dolaştı. Hepsi aynı lokumu götürdü, kimse söylemedi.'; }, o => [...o.komsuUlkeler(o.ben).keys()].some(x => o.efendi(x) !== o.ben && !o.savas(o.ben, o.efendi(x)))]
};
export const odul = {
  ekl: (a, h) => ekli(a, h),
  /** hedef bitince çağrılır: üç farklı kutu hazırlar */
  odulKoy(h) { const L = Object.keys(ODUL).filter(k => !ODUL[k][3] || ODUL[k][3](this)), s = []; while (s.length < 3 && L.length) s.push(L.splice(this.sans() * L.length | 0, 1)[0]); (this.ek.odl ||= []).push({ m: h.metin, k: h.kat, s, g: this.gun }); },
  odulAl(i, k) { const q = this.ek.odl?.[i]; if (!q || !q.s.includes(k)) return [false, 'Bu kutu artık yok.']; const O = ODUL[k]; if (O[3] && !O[3](this)) return [false, 'Bu ödül şu an işe yaramaz, başka kutu seç.']; this.ek.odl.splice(i, 1); const m = O[2](this, guc(q.k)); this.yaz(`${O[0]}: ${m}`, 'zafer', [this.ben]); return [true, m]; },
  odulYazi(q, k) { return [ODUL[k][0], ODUL[k][1](this, guc(q.k))]; },
  /** beğenmediği hedefi değiştirir; her hedef yeri 120 günde bir */
  hedefDegis(i) { const h = this.hedefler[i], y = h && (h.y || (['eko', 'dost'].includes(h.tur) ? h.tur : 'toprak')), b = h ? this.kalan('hd' + y, this.ben, 0) : 0; if (!h) return [false, 'Böyle bir hedef yok.']; if (h.tur === 'geri') return [false, 'Önce vatan. Bu hedef değişmez.']; if (b) return [false, `Bunu yeni değiştirdin. ${b} gün sonra yeniden değiştirebilirsin.`];
    const A = [1, 2, 3].map(n => hedefKur(this, y, h.kat, (h.v || 0) + n)).find(x => x.metin !== h.metin && !this.hedefler.some(z => z.metin === x.metin)); if (!A) return [false, 'Meclis daha iyi bir hedef bulamadı.']; this.hedefler[i] = A; this.bekle.set(`hd${y}${this.ben},0`, this.gun + 120); return [true, `Yeni hedef: ${A.metin}.`]; }
};
