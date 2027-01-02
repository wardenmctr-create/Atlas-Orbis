// Cephe anları: savaş sürerken kendi kolordunun başına gelen küçük olaylar. Her birinin yeri, birliği ve haritadaki etkisi gerçektir. Durum: o.ek.cph = son gelenler
import { OLAYLAR, ist, par, ilk } from './olaylar.js'; import { ekli } from './beyin.js'; import { enlem } from './kuvvet.js';
const yok = () => null, ad = (o, u) => o.C[u].ad, sayi = v => Math.max(1, Math.round(v * 1000)).toLocaleString('tr'), eski = o => o.cag && o.cag < 1900;
/** olayın bağlı olduğu taarruz ve birlik hâlâ orada mı */
const G = (o, c) => { const b = o.birlikler.find(x => x.id === c.b && x.c === o.ben), e = o.emirler.find(x => x.id === c.e); return b && e && o.savas(o.ben, c.u) ? { b, e } : null; };
const ekle = (o, b, n) => { n = Math.max(n, -b.asker * .5); b.asker += n; const C = o.C[b.c]; C.ordu = Math.max(0, C.ordu + n); return Math.abs(n); }, rez = (o, b, n) => { const C = o.C[b.c]; n = Math.min(n, C.rezerv); C.rezerv -= n; return ekle(o, b, n); };
/** taarruza n günlük yol kazandırır ya da n gün bekletir */
const iler = (o, e, n) => { e.birikim += n * o.hiz(e.oran || 1, e.asker) * 1.5; }, dur = (o, e, n) => { e.dur = Math.max(e.dur || 0, o.gun) + n; }, kv = (b, t, n) => { b.kv[t] = Math.max(0, (b.kv[t] || 0) + n); };
const GEC = 'Haber ulaştığında cephe çoktan yer değiştirmişti.';
/** saldırırken (s: 1) ya da savunurken (s: 2) gelir */
const H = {
  cpKopru: { s: 1, b: 'Köprü hâlâ ayakta', y: (o, c) => `${c.ad}, ${c.s} yakınında sağlam bir köprü buldu. ${ekli(ad(o, c.u), 'in')} istihkâmcıları fitili arıyor, birisi kibriti unutmuş.`, l: [
    ['Koşun', 'Tutarsa günlerce yol kazanılır, patlarsa kayıp olur', (o, { b, e }) => { if (o.sans() < .62) { iler(o, e, 7); return 'Köprü alındı. Karşı taraf kibriti hâlâ arıyor.'; } return `Kibrit bulunmuş. ${sayi(ekle(o, b, -b.asker * .05))} asker kaybedildi.`; }],
    ['Kendi köprümüzü kuralım', 'Üç gün sürer, kayıp olmaz', (o, { e }) => { dur(o, e, 3); iler(o, e, 2); return 'İstihkâm üç günde köprüyü kurdu, açılışına kurdele bile buldu.'; }],
    ['Gece yüzerek geçin', 'Az kişiyle, şansa bağlı', (o, { b, e }) => { if (o.sans() < .5) { iler(o, e, 5); return 'Karşıya geçildi. Üniformalar üç gün çamaşır ipinde kaldı.'; } ekle(o, b, -.15); return 'Akıntı onları başladıkları kıyıya geri getirdi.'; }]] },
  cpKasaba: { s: 1, b: 'Kasaba boşalmıyor', y: (o, c) => `${c.s} yolundaki kasabada yaşlılar evden çıkmıyor: "Bu kapıdan üç ordu geçti, hepsi ayakkabısını çıkardı." ${c.ad} emir bekliyor.`, l: [
    ['Etrafından dolaşın', 'Dört gün gecikir, dünya bunu sever', (o, { e }, c) => { dur(o, e, 4); ilk(o, c.u, 5); o.tehditEkle(-.02); return 'Kolordu dolaştı. Kasabadan arkalarından su döküldü.'; }],
    ['Araba yollayıp taşıyın', 'Para gider, yol açılır', (o, { e }) => { par(o, -.5); iler(o, e, 3); return 'Herkes taşındı. Son gelen sobasını da getirdi, hâlâ yanıyordu.'; }],
    ['Yolu zorla açın', 'Hızlıdır, ama bütün dünya izler', (o, { e }, c) => { iler(o, e, 6); ist(o, -2); o.tehditEkle(.03); ilk(o, c.u, -10); return 'Yol açıldı. Haberi ordudan hızlı yayıldı.'; }]] },
  cpSarki: { s: 3, b: 'Karşı siper şarkı söylüyor', y: (o, c) => `${c.s} önünde gece sessiz. Karşı siperden bir türkü yükseldi, nakaratı bizimkiler de biliyor. ${c.ad} ne yapacağını soruyor.`, l: [
    ['Eşlik edin', 'Birkaç gün silahlar susar, kin azalır', (o, { e }, c) => { dur(o, e, 4); ist(o, 2); ilk(o, c.u, 8); return 'Nakaratı iki ordu birlikte söyledi. İkinci kıtayı kimse hatırlamadı.'; }],
    ['Şarkı bitmeden baskın', 'Yol kazanılır, askerin içi sızlar', (o, { e }, c) => { e.c === o.ben ? iler(o, e, 6) : dur(o, e, 8); ist(o, -3); ilk(o, c.u, -8); return 'Baskın tuttu. O gece kimse şarkı söylemedi.'; }],
    ['Daha yüksek söyleyin', 'Şansa bağlı', (o, { b }) => { if (o.sans() < .6) { ist(o, 3); return 'Bizim koro kazandı. Karşıdan alkış geldi.'; } ekle(o, b, -.03); return 'Yarışma büyüdü, sesi kısılan otuz asker revirde.'; }]] },
  cpDepo: { s: 1, b: 'Kapısı açık depo', y: (o, c) => `${ekli(ad(o, c.u), 'in')} ${c.s} yakınındaki deposu kapısı açık bulundu. İçeride sandıklar, üstünde "lütfen almayın" yazan bir kâğıt var.`, l: [
    ['Alın', 'Silah çıkabilir, tuzak da', (o, { b }) => { if (o.sans() < .6) { const n = 4 + (o.sans() * 8 | 0); kv(b, 'topcu', n); return `${n} sağlam top çıktı. Kâğıdı da çerçevelettiler.`; } return `Tuzakmış. ${sayi(ekle(o, b, -b.asker * .03))} asker kaybedildi.`; }],
    ['Önce istihkâm baksın', 'Yavaş ve güvenli', (o, { b, e }) => { dur(o, e, 2); kv(b, 'topcu', 3); return 'Üç top ve kırk sandık reçel çıktı. Reçel aynı gün tükendi.'; }],
    ['Yakın gitsin', 'Karşı tarafın ordusu biraz erir', (o, x, c) => { const U = o.C[c.u]; U.ordu *= .985; for (const b of o.birlikleri(c.u, 'kara')) b.asker *= .985; return 'Depo üç gün yandı. Karşı taraf bir hafta kuru ekmek yiyecek.'; }]] },
  cpBoluk: { s: 1, b: 'Kayıp bölük', y: (o, c) => `${ekli(c.ad, 'in')} bir bölüğü haritayı ters tutmuş ve ${ekli(ad(o, c.u), 'in')} hatlarının arkasına çıkmış. Kimse fark etmemiş, onlar da yeni anlamış.`, l: [
    ['Madem oradalar, devam', 'Cephe yarılabilir ya da bölük esir düşer', (o, { b, e }) => { if (o.sans() < .5) { iler(o, e, 9); return 'Bölük arkadan dolaştı, cephe çözüldü. Harita artık hep ters tutuluyor.'; } ekle(o, b, -.18); return 'Bölük esir düştü. Haritayı düzeltip geri verdiler.'; }],
    ['Sessizce geri dönün', 'Kayıp olmaz', (o, { b }) => { ekle(o, b, 0); ist(o, 1); return 'Geri döndüler, yanlarında karşı tarafın aşçısı da var. Kendisi istemiş.'; }],
    ['Trafiği yönetsinler', 'Karşı tarafı karıştırır', (o, { e }) => { iler(o, e, 4); return 'Bölük kavşağa geçip düşman arabalarını göle yolladı. Kimse sorgulamadı.'; }]] },
  cpEsir: { s: 3, b: 'Konuşkan esir', y: (o, c) => `${c.ad} bir ${ad(o, c.u)} subayını esir aldı. Sorulmadan konuşuyor: önce çocukluğunu anlattı, sıra birliklerin yerine geliyor.`, l: [
    ['Çay verin, dinleyin', 'Üç günde bitmez ama işe yarar', (o, { e }) => { e.c === o.ben ? iler(o, e, 5) : dur(o, e, 6); return 'Dokuzuncu bardakta bütün mevzileri çizdi. Resmi de fena değilmiş.'; }],
    ['Takas edin', 'Kendi askerlerin döner, kin azalır', (o, { b }, c) => { const n = ekle(o, b, .25); ilk(o, c.u, 5); return `${sayi(n)} askerimiz döndü. Karşı taraf subayı geri alırken biraz düşündü.`; }],
    ['Evine mektup yazdırın', 'Karşı tarafta moral düşer', (o, x, c) => { o.C[c.u].istikrar = Math.max(3, o.C[c.u].istikrar - 3); return '"Burada üç öğün sıcak yemek var" cümlesi başkentlerinde elden ele dolaşıyor.'; }]] },
  cpGeneral: { s: 1, b: 'General beklemek istemiyor', y: (o, c) => `${c.ad} komutanı ${c.s} üstüne bu gece yürümek istiyor. Kurmaylar "ikmal yetişmedi" diyor, general "yetişsin" diyor.`, l: [
    ['Yürüsün', 'Çok yol alınır, kayıp da olur', (o, { b, e }) => { iler(o, e, 8); return `Gece yürüyüşü tuttu, ama ${sayi(ekle(o, b, -b.asker * .04))} asker düştü. General haritaya bıyığıyla yeni ok çizdi.`; }],
    ['İkmali beklesin', 'Beş gün durur, birlik güçlenir', (o, { b, e }) => { dur(o, e, 5); return `${sayi(rez(o, b, .6))} takviye ve bin kazan çorba geldi. General çorbaya küs.`; }],
    ['Yazı tura atsın', 'General bunu ciddiye alır', (o, { b, e }) => { if (o.sans() < .5) { iler(o, e, 6); return 'Tura geldi, yürüdüler. Para şimdi sancağa dikili.'; } dur(o, e, 4); rez(o, b, .3); return 'Yazı geldi. General parayı dört gün boyunca inceledi.'; }]] },
  cpKis: { s: 3, kis: 1, b: 'Ayaz', y: (o, c) => `${c.s} önünde gece eksi yirmi. ${c.ad} haber yolladı: çorba kepçede donuyor, nöbetçiler birbirini sayarak ısınıyor.`, l: [
    ['Kazak ve kömür yolla', 'Para gider, asker sağlam kalır', (o, { b }) => { par(o, -.6); ekle(o, b, .05); ist(o, 1); return 'Bütün ülke kazak ördü. Kolların boyu tutmuyor ama sıcak.'; }],
    ['Köylere dağılsınlar', 'Bir hafta cephe durur', (o, { e }) => { dur(o, e, 7); return 'Asker sobanın başında. Ev sahipleri gitmelerini istemiyor, odunu onlar kırıyor.'; }],
    ['Dayansınlar', 'Bedava, ama kışın hesabı ağır', (o, { b }) => { const n = ekle(o, b, -b.asker * .05); ist(o, -1); return `${sayi(n)} asker donarak saf dışı kaldı.`; }]] },
  cpSahte: { s: 2, b: 'Tahta ordu', y: (o, c) => `Bir marangoz ${c.s} önüne dizmek için ${eski(o) ? 'tahtadan top' : 'tahtadan tank'} yapmış. Uzaktan gerçek gibi, yakından cila kokuyor. ${ad(o, c.u)} keşfe çıkmak üzere.`, l: [
    ['İki yüz tane daha', 'İnanırlarsa taarruz durur', (o, { e }) => { par(o, -.25); if (o.sans() < .65) { dur(o, e, 14); return 'Karşı taraf iki hafta plan değiştirdi. Marangoza madalya, ağaçlara saygı duruşu.'; } return 'Yağmur yağdı, tahta ordu şişti. Karşıdan gülme sesi geldi.'; }],
    ['Gerçeğini getir', 'Yedeklerden takviye gider', (o, { b }) => `${sayi(rez(o, b, 1.2))} asker ${c0(b)} yanına yetişti.`],
    ['Marangozu cepheye al', 'Siperler sağlamlaşır', (o, { e }) => { dur(o, e, 5); ist(o, 1); return 'Siperlere kapı, pencere ve bir de raf takıldı. Askerler çıkmak istemiyor.'; }]] },
  cpTabela: { s: 2, b: 'Ters tabelalar', y: (o, c) => `${c.s} köylüleri gece bütün yol tabelalarını ters çevirmiş. Muhtar soruyor: "Devam edelim mi, postacı da kayboldu."`, l: [
    ['Devam edin', 'Düşman oyalanır, posta gecikir', (o, { e }) => { dur(o, e, 7); return 'Bir düşman alayı aynı çeşmenin önünden dört kere geçti.'; }],
    ['Kayboldukları yerde bekleyin', 'Pusu: düşman kayıp verir', (o, { e }, c) => { const U = o.C[c.u]; let n = 0; for (const b of e.birlik || []) { const k = b.asker * .04; b.asker -= k; n += k; } U.ordu = Math.max(0, U.ordu - n); return `Yanlış yola sapan ${sayi(n)} asker pusuya düştü. Tabela müzeye kaldırılacak.`; }],
    ['Düzeltin, yakışmaz', 'Dünya takdir eder', (o, x, c) => { ilk(o, c.u, 4); ist(o, -1); o.tehditEkle(-.02); return 'Tabelalar düzeldi. Muhtar küs, postacı memnun.'; }]] }
};
const c0 = b => ekli(b.ad, 'in');
for (const id in H) { const x = H[id]; OLAYLAR[id] = { a: 0, sv: 1, k: yok, b: x.b, y: x.y, s: x.l.map(([a, n, f]) => [a, n, (o, c) => { const g = G(o, c); return g ? f(o, g, c) : GEC; }]) }; }
export const cephe = {
  cepheAni() {
    const B = this.ben; if (B < 0 || this.gun % 4 || this.ek.surgun || this.kalan('cph', B, 0) || this.olay || this.sans() > .22) return; const L = this.emirler.filter(e => !e.yolda && !e.durgun && e.birlik?.length && e.yer && (e.dur || 0) <= this.gun && (e.c === B ? e.kime >= 0 && this.savas(B, e.kime) : e.kime === B)); if (!L.length) return;
    const e = L[this.sans() * L.length | 0], s = e.c === B ? 1 : 2, u = s === 1 ? e.kime : e.c, ay = this.tarih().getUTCMonth(), lat = enlem(e.yer[1]) * 180 / Math.PI, kis = lat > 37 && [11, 0, 1].includes(ay) || lat < -37 && [5, 6, 7].includes(ay), A = s === 1 ? e.birlik.filter(b => b.asker > 1 && this.birlikler.includes(b)) : this.birlikleri(B, 'kara').filter(b => b.asker > 1 && !b.yol).map(b => [b, (b.x - e.yer[0]) ** 2 + (b.y - e.yer[1]) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, 1).map(x => x[0]); if (!A.length) return; const b = A[this.sans() * A.length | 0], S = this.ek.cph ||= [];
    const K = Object.keys(H).filter(k => (H[k].s & s) && !S.includes(k) && (!H[k].kis || kis)); if (!K.length) { S.splice(0, 4); return; } const k = K[this.sans() * K.length | 0]; S.push(k); if (S.length > 7) S.shift(); this.bekle.set(`cph${B},0`, this.gun + 34); this.siraya(k, { e: e.id, b: b.id, u, ad: b.ad, s: this.yerYakin(...(s === 1 ? [b.x, b.y] : e.yer)) }, 0);
  }
};
