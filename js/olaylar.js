// Barış dönemini dolduran seçimli olaylar ve ülke hedefleri. Yalnız oyuncuya gelir. Kişi adı geçmez.
const mil = (o, k) => o.C[o.ben].gsyh * .001 * k; // ülke büyüklüğüne göre para birimi
const buy = (o, y) => { o.C[o.ben].buyume += y / 100 * .03; }; // y: uzun vadede GSYH'ye yaklaşık yüzde etkisi
const ist = (o, d) => { const c = o.C[o.ben]; c.istikrar = Math.max(3, Math.min(100, c.istikrar + d)); };
const par = (o, k) => { o.C[o.ben].para += mil(o, k); };
const ilk = (o, u, d) => o.iliskiEkle(o.ben, u, d);
const sec = (o, l) => l.length ? l[o.sans() * l.length | 0] : null;
const komsu = (o, f = () => true) => sec(o, [...new Set([...o.komsuUlkeler(o.ben).keys()].map(k => o.efendi(k)))].filter(k => k !== o.ben && o.var(k) && !o.savas(o.ben, k) && f(k)));
const buyuk = (o, f = () => true) => sec(o, o.C.filter(c => c.parca && c.usta < 0 && c.i !== o.ben && !o.savas(o.ben, c.i) && f(c.i)).sort((a, b) => b.gsyh - a.gsyh).slice(0, 25).map(c => c.i));
const ad = (o, u) => o.C[u].ad;
const bas = o => ({});
export const OLAYLAR = {
  kedi: { a: 1, k: bas, b: 'Meclise kedi girdi', y: () => 'Bir sokak kedisi bütçe görüşmesinde kürsüye yattı. Ülke bütçeyi unuttu, kediyi konuşuyor.', s: [
    ['Resmî kedi ilan et', 'Halk bayılır', o => { ist(o, 4); par(o, -.2); return 'Kediye makam minderi verildi. Anketlerde birinci.'; }],
    ['Bütçeyi hızla geçir', 'Ekonomi büyür, fark eden kızar', o => { buy(o, 1.2); ist(o, -3); return 'Herkes kediye bakarken bütçe onaylandı.'; }],
    ['Kediyi dışarı çıkar', 'İstikrar düşer', o => { ist(o, -5); return 'Kedi çıkarıldı. Meydanda miyavlı protesto var.'; }]] },
  yemek: { a: 2, k: o => { const u = komsu(o, k => o.iliski(o.ben, k) > -50); return u === null ? null : { u }; }, b: 'Yemek kimin?', y: (o, c) => `${ad(o, c.u)} senin milli yemeğini kendi adına tescil ettirdi. Sosyal medya savaş istiyor.`, s: [
    ['Ortak mutfak festivali yap', 'İlişki artar', (o, c) => { par(o, -.6); ilk(o, c.u, 14); return 'İki taraf da doydu, tartışma kapandı.'; }],
    ['Uluslararası dava aç', 'İstikrar artar, ilişki düşer', (o, c) => { ist(o, 5); ilk(o, c.u, -12); return 'Hâkim iki tarafı da tattı, karar yıllar sürecek.'; }],
    ['Onların tatlısını tescil et', 'Yarı yarıya', (o, c) => { if (o.sans() < .5) { ist(o, 7); ilk(o, c.u, -6); return 'Karşı hamle tuttu, ülke kahkahaya boğuldu.'; } ilk(o, c.u, -18); return 'Şaka anlaşılmadı, büyükelçi geri çağrıldı.'; }]] },
  internet: { a: 2, k: bas, b: 'İnternet gitti', y: () => 'Bir çapa ana kabloyu kopardı. İnsanlar birbirinin yüzüne bakmak zorunda kaldı.', s: [
    ['Acil onarım gemisi yolla', 'Pahalı, ekonomi korunur', o => { par(o, -2); buy(o, .4); return 'Kablo bir gecede bağlandı.'; }],
    ['Uydu hattı kur', 'Çok pahalı, teknoloji artar', o => { par(o, -4.5); o.C[o.ben].teknik += .03; return 'Ülke artık yedek uydu hattına sahip.'; }],
    ['Kitap okuma haftası ilan et', 'Bedava, ekonomi zarar görür', o => { ist(o, 3); buy(o, -.8); return 'Kütüphanelerde yer kalmadı, borsada herkes gitti.'; }]] },
  harita: { a: 2, k: o => { const u = komsu(o); return u === null ? null : { u }; }, b: 'Haritada hata var', y: (o, c) => `${ad(o, c.u)} ders kitaplarında sınırını üç santim kaydırmış. "Baskı hatası" diyorlar.`, s: [
    ['Cetvel hediye et', 'Halk güler, ilişki biraz düşer', (o, c) => { ist(o, 4); ilk(o, c.u, -4); return 'Altın kaplama cetvel törenle teslim edildi.'; }],
    ['Kitapların toplanmasını iste', 'İlişki sert düşer, istikrar artar', (o, c) => { ist(o, 6); ilk(o, c.u, -18); return 'Kitaplar toplandı, kızgınlık kaldı.'; }],
    ['Görmezden gel', 'İlişki artar, içeride tepki', (o, c) => { ist(o, -4); ilk(o, c.u, 8); return 'Konu kapandı ama muhalefet kapatmadı.'; }]] },
  hayalet: { a: 2, k: o => o.birlikleri(o.ben, 'kara').length > 2 ? {} : null, b: 'Kayıp konvoy', y: () => 'Bir ikmal konvoyu navigasyona uyup tarlaya girdi. Köylüler çay ikram ediyor.', s: [
    ['Köye yol yap', 'Para gider, halk sever', o => { par(o, -1.2); ist(o, 5); buy(o, .3); return 'Köy yola, konvoy adrese kavuştu.'; }],
    ['Haritacıları eğit', 'Teknoloji artar', o => { par(o, -2); o.C[o.ben].teknik += .015; return 'Ordunun haritaları yenilendi.'; }],
    ['Tatbikattı de', 'Yarı yarıya', o => { if (o.sans() < .5) { ist(o, 4); return 'Herkes inandı. Köylüler bile.'; } ist(o, -5); return 'Çay fotoğrafları yayıldı, kimse inanmadı.'; }]] },
  robot: { a: 2, k: o => o.C[o.ben].teknik > .8 ? {} : null, b: 'Robot memur', y: () => 'Yapay zekâlı memur bir günde bütün evrakı bitirdi. Kalan memurlar tedirgin.', s: [
    ['Her daireye koy', 'Ekonomi ve teknoloji artar, istikrar düşer', o => { buy(o, 2); o.C[o.ben].teknik += .015; ist(o, -6); return 'Kuyruklar bitti, kahvehaneler doldu.'; }],
    ['Çay molası öğret', 'İstikrar artar', o => { ist(o, 5); return 'Robot artık "öğleden sonra gel" diyebiliyor.'; }],
    ['Fişini çek', 'Bir şey değişmez', o => { ist(o, 1); return 'Evrak yeniden birikmeye başladı.'; }]] },
  sinir: { a: 3, k: o => { const u = komsu(o, k => o.iliski(o.ben, k) < 25 && !o.muttefik(o.ben, k)); return u === null ? null : { u }; }, b: 'Sınırda silah sesleri', y: (o, c) => `${ad(o, c.u)} devriyesi ile sınır birliklerin çatıştı. Halk cevap bekliyor.`, s: [
    ['Nota ver', 'İlişki biraz düşer', (o, c) => { ilk(o, c.u, -6); ist(o, 1); return 'Nota iletildi, sınır sakinleşti.'; }],
    ['Sınıra birlik yığ', 'İstikrar artar, ilişki sert düşer', (o, c) => { ilk(o, c.u, -20); ist(o, 4); par(o, -.6); return `${ad(o, c.u)} sınırına yeni birlikler kaydırıldı.`; }],
    ['Olayı kapat', 'İlişki düzelir, içeride tepki çeker', (o, c) => { ilk(o, c.u, 14); ist(o, -4); return 'Ortak soruşturma kuruldu, içeride tepki var.'; }]] },
  ticaret: { a: 3, k: o => { const u = buyuk(o, k => o.iliski(o.ben, k) > -15); return u === null ? null : { u }; }, b: 'Ticaret heyeti kapıda', y: (o, c) => `${ad(o, c.u)} gümrükleri indiren bir anlaşma öneriyor.`, s: [
    ['İmzala', 'Ekonomi büyür, ilişki artar', (o, c) => { buy(o, 1.2); ilk(o, c.u, 12); return `${ad(o, c.u)} ile ticaret anlaşması imzalandı.`; }],
    ['Sıkı pazarlık et', 'Yarı yarıya: çok kazanç ya da kırgınlık', (o, c) => { if (o.sans() < .5) { buy(o, 2.4); ilk(o, c.u, 4); return 'Pazarlık tuttu, şartlar lehine.'; } ilk(o, c.u, -10); return 'Heyet masadan kalktı.'; }],
    ['Yerli üreticiyi koru', 'İstikrar artar', (o, c) => { ist(o, 3); ilk(o, c.u, -5); return 'Teklif geri çevrildi, üreticiler memnun.'; }]] },
  grev: { a: 9, k: o => o.C[o.ben].vergi > 37 ? {} : null, b: 'Vergi isyanı', y: o => `Vergi oranı %${Math.round(o.C[o.ben].vergi)}. Büyük şehirlerde genel grev başladı.`, s: [
    ['Vergiyi 8 puan indir', 'Gelir azalır, istikrar artar', o => { o.C[o.ben].vergi -= 8; ist(o, 6); return 'Vergi indi, grev bitti.'; }],
    ['Ücretlere zam yap', 'Hazineden para çıkar', o => { par(o, -3.5); ist(o, 3); return 'Zam kabul edildi, işçiler döndü.'; }],
    ['Grevi bastır', 'İstikrar ve ekonomi zarar görür', o => { ist(o, -9); buy(o, -.8); return 'Grev bastırıldı, öfke sürüyor.'; }]] },
  darbe: { a: 6, k: o => o.C[o.ben].istikrar < 42 ? {} : null, b: 'Kışlada fısıltılar', y: () => 'İstihbarat, bazı komutanların yönetimi devirmeyi konuştuğunu bildiriyor.', s: [
    ['Komutanları görevden al', 'Ordu %8 küçülür, istikrar artar', o => { o.C[o.ben].ordu *= .92; ist(o, 7); return 'Komuta kademesi değişti.'; }],
    ['Halka seslen', 'Yarı yarıya', o => { if (o.sans() < .5) { ist(o, 10); return 'Meydanlar doldu, plan dağıldı.'; } ist(o, -6); return 'Konuşma karşılık bulmadı.'; }],
    ['Önemseme', 'Risklidir', o => { if (o.sans() < .45) { ist(o, -14); o.C[o.ben].ordu *= .88; par(o, -3); return 'Darbe girişimi oldu, kanlı bastırıldı.'; } return 'Söylenti kendiliğinden söndü.'; }]] },
  deprem: { a: 1, k: bas, b: 'Şiddetli deprem', y: o => 'Ülkenin kalabalık bir bölgesinde binalar yıkıldı.', s: [
    ['Bütün imkânları seferber et', 'Pahalı, istikrar artar', o => { par(o, -4); ist(o, 5); return 'Bölge hızla ayağa kaldırıldı.'; }],
    ['Dünyadan yardım iste', 'Az para, bir dost kazandırır', o => { par(o, -1.5); const u = komsu(o) ?? buyuk(o); if (u !== null) ilk(o, u, 18); return u === null ? 'Yardım ekipleri geldi.' : `İlk ekipler ${ad(o, u)} ülkesinden geldi.`; }],
    ['Sınırlı yardım gönder', 'İstikrar düşer', o => { par(o, -.5); ist(o, -8); return 'Bölge halkı yalnız bırakıldığını söylüyor.'; }]] },
  maden: { a: 2, k: bas, b: 'Yeni maden yatağı', y: () => 'Jeologlar değerli bir maden yatağı buldu.', s: [
    ['Devlet işletsin', 'Pahalı, uzun vadede kazandırır', o => { par(o, -2.5); buy(o, 2.2); return 'Devlet işletmesi kuruldu.'; }],
    ['Yabancı şirkete sat', 'Hemen para, istikrar düşer', o => { par(o, 5); ist(o, -4); return 'İşletme hakkı satıldı.'; }],
    ['Doğayı koru', 'İstikrar artar', o => { ist(o, 4); return 'Bölge koruma altına alındı.'; }]] },
  goc: { a: 4, k: o => { const u = [...o.komsuUlkeler(o.ben).keys()].map(k => o.efendi(k)).find(k => k !== o.ben && o.savasta(k).length && !o.savas(o.ben, k)); return u === undefined ? null : { u }; }, b: 'Sınırda siviller', y: (o, c) => `${ad(o, c.u)} topraklarındaki savaştan kaçan binlerce kişi sınırında bekliyor.`, s: [
    ['Kapıları aç', 'İlişki artar, istikrar biraz düşer', (o, c) => { ilk(o, c.u, 16); ist(o, -4); buy(o, .6); return 'Siviller içeri alındı.'; }],
    ['Sınırda kamp kur', 'Para harcanır', (o, c) => { par(o, -1.5); ilk(o, c.u, 7); return 'Sınırda kamplar kuruldu.'; }],
    ['Kapıları kapat', 'İlişki düşer', (o, c) => { ilk(o, c.u, -12); ist(o, 1); return 'Sınır kapatıldı.'; }]] },
  silah: { a: 2, k: bas, b: 'Ordunun isteği', y: () => 'Genelkurmay eskiyen araçların yenilenmesini istiyor.', s: [
    ['Dışarıdan hazır al', 'Pahalı, hemen güçlenirsin', o => { par(o, -4); o.C[o.ben].teknik += .04; return 'Yeni araçlar birliklere dağıtıldı.'; }],
    ['Yerli proje başlat', 'Daha ucuz, daha küçük etki', o => { par(o, -2); o.C[o.ben].teknik += .02; buy(o, .5); return 'Yerli üretim hattı açıldı.'; }],
    ['Bütçe yok', 'Ordu küser', o => { ist(o, -3); return 'İstek geri çevrildi.'; }]] },
  casus: { a: 2, k: o => { const u = buyuk(o, k => o.iliski(o.ben, k) < 15 && !o.muttefik(o.ben, k)); return u === null ? null : { u }; }, b: 'Yabancı casus yakalandı', y: (o, c) => `Başkentte ${ad(o, c.u)} hesabına çalışan bir ağ ortaya çıktı.`, s: [
    ['Dünyaya duyur', 'İstikrar artar, ilişki sert düşer', (o, c) => { ilk(o, c.u, -22); ist(o, 4); return 'Diplomatlar sınır dışı edildi.'; }],
    ['Sessizce takas et', 'İlişki artar', (o, c) => { ilk(o, c.u, 9); return 'Takas gizlice yapıldı.'; }],
    ['Çift taraflı kullan', 'Yarı yarıya: teknoloji ya da kriz', (o, c) => { if (o.sans() < .5) { o.C[o.ben].teknik += .03; return 'Ağ sana çalışıyor, önemli planlar ele geçti.'; } ilk(o, c.u, -28); return 'Oyun ortaya çıktı, kriz büyüdü.'; }]] },
  kurak: { a: 2, k: bas, b: 'Kurak bir yıl', y: () => 'Hasat yarıya indi, ekmek fiyatı yükseliyor.', s: [
    ['Tahıl ithal et', 'Para harcanır', o => { par(o, -2.5); ist(o, 2); return 'Gemiler limana yanaştı.'; }],
    ['Fiyatları sabitle', 'Ekonomi zarar görür', o => { buy(o, -1); ist(o, 1); return 'Fiyatlar donduruldu.'; }],
    ['Piyasaya bırak', 'İstikrar düşer', o => { ist(o, -7); return 'Fırınların önünde kuyruklar uzadı.'; }]] },
  okul: { a: 2, k: bas, b: 'Üniversiteler dolup taşıyor', y: () => 'Gençler yeni üniversite ve laboratuvar istiyor.', s: [
    ['Büyük yatırım yap', 'Pahalı, ekonomi ve teknoloji', o => { par(o, -3.5); buy(o, 1.8); o.C[o.ben].teknik += .015; return 'Yeni kampüslerin temeli atıldı.'; }],
    ['Burs ver', 'Ucuz, istikrar', o => { par(o, -1); ist(o, 3); return 'Burs programı başladı.'; }],
    ['Ertele', 'Gençler kızar', o => { ist(o, -4); return 'Kampüslerde protestolar var.'; }]] },
  oyunlar: { a: 1, k: o => o.savasta(o.ben).length ? null : {}, b: 'Büyük spor şöleni', y: () => 'Dünya oyunlarına ev sahipliği yapman öneriliyor.', s: [
    ['Ev sahibi ol', 'Çok pahalı, istikrar ve itibar', o => { par(o, -5); ist(o, 7); for (let i = 0; i < 4; i++) { const u = buyuk(o); if (u !== null) ilk(o, u, 6); } return 'Açılış törenini bütün dünya izledi.'; }],
    ['Hakkı devret', 'Bir ülkeyle ilişki artar', o => { const u = buyuk(o); if (u !== null) ilk(o, u, 14); return u === null ? 'Hak devredildi.' : `Oyunlar ${ad(o, u)} ülkesine gitti.`; }]] },
  tatbikat: { a: 3, k: o => { const u = buyuk(o, k => o.muttefik(o.ben, k)); return u === null ? null : { u }; }, b: 'Ortak tatbikat daveti', y: (o, c) => `Müttefikin ${ad(o, c.u)} büyük bir ortak tatbikat düzenliyor.`, s: [
    ['Tam kadro katıl', 'Para harcanır, ordu gelişir', (o, c) => { par(o, -1.5); ilk(o, c.u, 12); o.C[o.ben].teknik += .015; return 'Tatbikat başarıyla bitti.'; }],
    ['Gözlemci gönder', 'Az etki', (o, c) => { ilk(o, c.u, 3); return 'Gözlemciler gönderildi.'; }],
    ['Katılma', 'İlişki düşer', (o, c) => { ilk(o, c.u, -10); return `${ad(o, c.u)} kararı soğuk karşıladı.`; }]] },
  boru: { a: 2, k: o => { const u = buyuk(o, k => !o.muttefik(o.ben, k)), v = buyuk(o, k => k !== u); return u === null || v === null || u === v ? null : { u, v }; }, b: 'Enerji hattı yarışı', y: (o, c) => `${ad(o, c.u)} ve ${ad(o, c.v)} aynı enerji hattını topraklarından geçirmek istiyor. Yalnız birini seçebilirsin.`, s: [
    ['Birinciyi seç', 'İlk ülke sevinir, öbürü kızar', (o, c) => { ilk(o, c.u, 18); ilk(o, c.v, -14); buy(o, 1.2); return `Hat ${ad(o, c.u)} ile yapılacak.`; }],
    ['İkinciyi seç', 'İkinci ülke sevinir, öbürü kızar', (o, c) => { ilk(o, c.v, 18); ilk(o, c.u, -14); buy(o, 1.2); return `Hat ${ad(o, c.v)} ile yapılacak.`; }],
    ['İkisini de reddet', 'Tarafsız kal', (o, c) => { ist(o, 2); return 'İki teklif de geri çevrildi.'; }]] },
  banka: { a: 2, k: bas, b: 'Bankalar sallanıyor', y: () => 'Büyük bir banka battı, tasarruf sahipleri panikte.', s: [
    ['Bankayı kurtar', 'Hazineden büyük para', o => { par(o, -5); ist(o, 2); return 'Banka kurtarıldı, panik dindi.'; }],
    ['Batmasına izin ver', 'Ekonomi küçülür', o => { buy(o, -2); ist(o, -3); return 'Banka kapandı, piyasa sarsıldı.'; }],
    ['Geçici vergi koy', 'Vergi 5 puan artar', o => { const c = o.C[o.ben]; c.vergi = Math.min(60, c.vergi + 5); return 'Kurtarma yeni vergiyle ödendi.'; }]] },
  ozerk: { a: 4, k: o => { const b = sec(o, o.bagli(o.ben)); return b ? { u: b.i } : null; }, b: 'Bağlı ülkeden mektup', y: (o, c) => `${ad(o, c.u)} yönetimi gelirinden daha çok pay istiyor.`, s: [
    ['Payı artır', 'Para gider, istikrar artar', o => { par(o, -2); ist(o, 3); return 'Pay artırıldı.'; }],
    ['Vali gönder', 'İstikrar düşer, para gelir', o => { par(o, 2); ist(o, -5); return 'Yeni vali göreve başladı.'; }],
    ['Bağımsızlık ver', 'Ülke ayrılır, dost kalır', (o, c) => { o.bagimsiz(c.u); ist(o, 2); return `${ad(o, c.u)} artık bağımsız.`; }]] },
};
OLAYLAR.ultimatom = { a: 0, k: () => null, b: 'Uluslararası ültimatom', y: (o, c) => `${c.blok}, ${ad(o, c.u)} saldırısını durdurmanı istiyor. Durmazsan ${c.n} ülke ambargo koymaya hazırlanıyor.`, s: [
  ['Ateşkesi kabul et', 'Savaş biter, işgal ettiğin yerler geri verilir', (o, c) => { const s = o.savaslar.find(x => x.id === c.s); if (s) o.baris(s, o.ben, c.u, []); return 'Ateşkes imzalandı, birlikler geri çekildi.'; }],
  ['Görüşmeleri uzat', 'Ambargo 20 gün gecikir', (o, c) => { const s = o.savaslar.find(x => x.id === c.s); if (s) s.ertele = 20; return 'Diplomatlar zaman kazandı.'; }],
  ['Reddet', 'İçeride destek artar, ambargo gelir', o => { ist(o, 4); return 'Ültimatom reddedildi.'; }]] };
export function olaySec(o) { const l = []; for (const [id, e] of Object.entries(OLAYLAR)) { if (o.sonOlaylar.includes(id)) continue; const c = e.k(o); if (c) l.push([id, c, e.a]); } let t = l.reduce((s, x) => s + x[2], 0) * o.sans(); for (const [id, c, a] of l) if ((t -= a) <= 0) return { id, c }; return null; }
// ------------------------------------------------------------ hedefler
const muttefikSay = o => o.C.filter(c => c.parca && c.usta < 0 && c.i !== o.ben && o.muttefik(o.ben, c.i)).length;
export function hedefBasla(o) { if (!o.hedefler.length) o.hedefler = ['eko', 'toprak', 'dost'].map(t => hedefKur(o, t)); }
export function hedefKur(o, tur, kat = 1) {
  const c = o.C[o.ben], h = { tur, kat, son: o.gun + 365 * 3, bas: 0, ist: 0 };
  if (tur === 'eko') { h.bas = c.gsyh; h.ist = c.gsyh * (1.1 + .02 * kat); h.metin = `Ekonomiyi %${10 + 2 * kat} büyüt`; }
  else if (tur === 'dost') { h.bas = muttefikSay(o); h.ist = h.bas + (kat > 1 ? 2 : 1); h.metin = `${h.ist - h.bas} yeni müttefik kazan`; }
  else { const k = [...new Set([...o.komsuUlkeler(o.ben).keys()].map(x => o.efendi(x)))].filter(x => x !== o.ben && o.var(x) && !o.muttefik(o.ben, x)).map(x => o.C[x]).filter(x => x.ordu < c.ordu * 1.3).sort((a, b) => o.iliski(o.ben, a.i) - o.iliski(o.ben, b.i) || b.ordu - a.ordu)[0]; h.bas = c.alan;
    if (k) { h.u = k.i; const a = Math.max(200, Math.round(Math.min(k.alan * .15, c.alan * .1) / 100) * 100); h.ist = c.alan + a; h.metin = `Topraklarını ${a.toLocaleString('tr')} km² genişlet (gözün ${k.ad} üzerinde)`; } else { h.tur = 'huzur'; h.bas = c.istikrar; h.ist = Math.min(90, Math.max(78, c.istikrar + 8)); h.metin = `İstikrarı %${Math.round(h.ist)} yap`; } }
  return h;
}
export const hedefDeger = (o, h) => { const c = o.C[o.ben]; return h.tur === 'eko' ? c.gsyh : h.tur === 'dost' ? muttefikSay(o) : h.tur === 'huzur' ? c.istikrar : c.alan; };
export function hedefBak(o) {
  hedefBasla(o);
  o.hedefler = o.hedefler.map(h => { const v = hedefDeger(o, h), t = h.tur === 'huzur' ? 'toprak' : h.tur; if (v >= h.ist) { par(o, 10); ist(o, 6); o.puan += 100 * h.kat; o.yaz(`Hedef tamamlandı: ${h.metin}. Hazineye ${mil(o, 10).toFixed(1)} milyar $ ve istikrar geldi.`, 'zafer', [o.ben]); return hedefKur(o, t, h.kat + 1); } if (o.gun > h.son) { ist(o, -3); o.yaz(`Hedefin süresi doldu: ${h.metin}.`, 'kriz', [o.ben]); return hedefKur(o, t, h.kat); } return h; });
}
