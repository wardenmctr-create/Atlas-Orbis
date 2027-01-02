// Barış dönemini dolduran seçimli olaylar ve ülke hedefleri. Yalnız oyuncuya gelir. Kişi adı geçmez.
export const mil = (o, k) => o.C[o.ben].gsyh * .001 * k; // ülke büyüklüğüne göre para birimi
export const buy = (o, y) => { o.C[o.ben].buyume += y / 100 * .03; }; // y: uzun vadede GSYH'ye yaklaşık yüzde etkisi
export const ist = (o, d) => { const c = o.C[o.ben]; c.istikrar = Math.max(3, Math.min(100, c.istikrar + d)); };
export const par = (o, k) => { o.C[o.ben].para += mil(o, k); };
export const ilk = (o, u, d) => o.iliskiEkle(o.ben, u, d);
const sec = (o, l) => l.length ? l[o.sans() * l.length | 0] : null;
const komsu = (o, f = () => true) => sec(o, [...new Set([...o.komsuUlkeler(o.ben).keys()].map(k => o.efendi(k)))].filter(k => k !== o.ben && o.var(k) && !o.savas(o.ben, k) && f(k)));
const buyuk = (o, f = () => true) => sec(o, o.C.filter(c => c.parca && c.usta < 0 && c.i !== o.ben && !o.savas(o.ben, c.i) && f(c.i)).sort((a, b) => b.gsyh - a.gsyh).slice(0, 25).map(c => c.i));
const ad = (o, u) => o.C[u].ad;
const bas = o => ({});
/** olayın başlığı, metni, seçenekleri. Claude'un ülkeye özel yazdığı olay da aynı kalıba girer */
export const olayi = (e, o) => e.id !== 'ozel' ? (x => typeof x?.b === 'function' ? { ...x, b: x.b(o, e.c) } : x)(OLAYLAR[e.id]) : { b: e.c.b, y: () => e.c.y, s: e.c.s.map(q => [q.a, q.i, o => { ist(o, q.t); buy(o, q.k); par(o, q.p); if (q.u >= 0 && q.u !== o.ben && o.var(q.u)) ilk(o, q.u, q.v); return q.m; }]) };
/** aynı olayın farklı anlatımları; seçilen anlatım olayla birlikte saklanır */
const cesit = (o, c, L) => L[(c.n ??= o.ek.csN = (o.ek.csN || 0) + 1) % L.length];
const SINIR = [u => `${u} devriyesi ile sınır birliklerin çatıştı. Halk cevap bekliyor.`, u => `${u} tarafından gelen bir koyun sürüsü mayına bastı, iki taraf da ateş açtı. Koyunlar dışında herkes kızgın.`, u => `${u} ile aranda kalan küçük karakol bu sabah iki bayrakla uyandı. Kimse kendi bayrağını indirmiyor.`, u => `Sınırda gece tatbikatı vardı, ${u} bunu saldırı sandı. Üç yaralı ve çok sayıda öfkeli telefon var.`, u => `${u} askerleri köprünün senin tarafındaki korkuluğunu söktü. Görüntüler bütün meydanlarda izleniyor.`, u => `Bir çobanın kavgası büyüdü, ${u} sınırında iki taraf da siper kazıyor.`, u => `${u} gözetleme kulesini yirmi metre içeri taşıdı. Yerel halk kuleyi çevirdi, hava gergin.`];
const DAYAT = [(u, v) => `${u} sınır olayı için ${v} ve özür istiyor.`, (u, v) => `${u} elçisi oturmadan konuştu: ${v} tazminat, kırk sekiz saat süre.`, (u, v) => `${u} gazeteleri manşeti hazırlamış: "Ya ${v} ya savaş".`, (u, v) => `${u} bir fatura yolladı. En altta ${v} yazıyor, açıklama kısmında "gururumuz".`];
const FIRSAT = [u => `${u} senden çekiniyor, sınır olayı için elçi yolladı. Nasıl karşılarsın?`, u => `${u} elçisi kapıda, elinde baklava kutusu var. Sınırdaki olayı unutmanı umuyor.`, u => `${u} birliklerini sınırdan çekti ve konuşmak istiyor. İlk söz sende.`];
export const OLAYLAR = {
  kirmizi: { b: 'Kırmızı çizgi aşıldı', k: () => null, y: (o, c) => `${o.C[c.a].ad}, koruyacağını söylediğin ${o.C[c.b].ad} ülkesine girdi. ${c.n > 1 ? `Bu ${c.n}. çizgin, herkes patlamış mısır alıyor.` : 'Bütün dünya sana bakıyor.'}`, s: [
    ['Sözünü tut', 'Saldırgana savaş açarsın, sözün dünyada ağır basar', (o, c) => { o.ek.guven = Math.min(1, o.guven() + .25); const s = o.savas(c.a, c.b); if (s && !o.taraf(o.ben, s)) { s[o.taraf(c.b, s)].push(o.ben); if (o.muttefik(o.ben, c.a)) o.ittifakBoz(o.ben, c.a, 1); o.iliskiEkle(o.ben, c.a, -70); o.iliskiEkle(o.ben, c.b, 25); } return `${o.C[o.ben].ad} sözünü tuttu, ${o.C[c.b].ad} için savaşa girdi.`; }],
    ['Silah yolla', 'Savaşa girmeden yardım edersin, güvenin biraz azalır', (o, c) => { const u = Math.min(Math.max(0, o.C[o.ben].para) * .15, o.C[o.ben].gsyh * .003); o.C[o.ben].para -= u; o.C[c.b].para += u; o.C[c.b].ordu *= 1.06; o.ek.guven = o.guven() * .8; o.iliskiEkle(o.ben, c.b, 8); o.iliskiEkle(o.ben, c.a, -15); return 'Silahlar yola çıktı. Çizgi pembeye döndü.'; }],
    ['Yeni bir çizgi çiz', 'Bir adım geriye. Sözünün değeri yarıya iner', (o, c) => { o.ek.kacan = c.n; o.ek.guven = o.guven() * .5; o.iliskiEkle(o.ben, c.b, -25); o.basar('pembe'); return ['"Bu sefer gerçekten kırmızı" dendi.', 'Yeni çizgi biraz daha koyu kırmızı seçildi.', 'Kırtasiye kırmızı kalem göndermeyi bıraktı.'][Math.min(2, c.n - 1)]; }]] },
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
  sinir: { a: 0, k: o => { const u = komsu(o, k => o.iliski(o.ben, k) < 25 && !o.muttefik(o.ben, k)); return u === null ? null : { u }; }, b: 'Sınırda silah sesleri', y: (o, c) => cesit(o, c, SINIR)(ad(o, c.u)), s: [
    ['Nota ver', 'İlişki biraz düşer', (o, c) => { ilk(o, c.u, -6); ist(o, 1); return cesit(o, c, ['Nota iletildi, sınır sakinleşti.', `${ad(o, c.u)} notayı aldı, iki gün sonra siperler boşaldı.`, 'Büyükelçi üç sayfa okudu, karşı taraf bir cümleyle özür diledi.', 'Nota gitti, cevap gelmedi. Ama silahlar sustu.']); }],
    ['Sınıra birlik yığ', 'İstikrar artar, ilişki sert düşer', (o, c) => { ilk(o, c.u, -20); ist(o, 4); par(o, -.6); return cesit(o, c, [`${ad(o, c.u)} sınırına yeni birlikler kaydırıldı.`, `Tanklar ${ad(o, c.u)} sınırına dizildi, karşı taraf dürbünle sayıyor.`, 'Birlikler geceden yola çıktı, sabah sınır köyleri motor sesiyle uyandı.']); }],
    ['Olayı kapat', 'İlişki düzelir, içeride tepki çeker', (o, c) => { ilk(o, c.u, 14); ist(o, -4); return cesit(o, c, ['Ortak soruşturma kuruldu, içeride tepki var.', 'İki komutan el sıkıştı. Gazeteler bu kareyi hiç sevmedi.', `${ad(o, c.u)} zararı ödemeyi kabul etti, meclis "az" dedi.`]); }]] },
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
  deprem: { a: 0, k: () => null, b: 'Şiddetli deprem', y: o => 'Ülkenin kalabalık bir bölgesinde binalar yıkıldı.', s: [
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
  ozerk: { a: 1.2, k: o => { const b = sec(o, o.bagli(o.ben)); return b ? { u: b.i } : null; }, b: 'Bağlı ülkeden mektup', y: (o, c) => `${ad(o, c.u)} yönetimi gelirinden daha çok pay istiyor.`, s: [
    ['Payı artır', 'Para gider, istikrar artar', o => { par(o, -2); ist(o, 3); return 'Pay artırıldı.'; }],
    ['Vali gönder', 'İstikrar düşer, para gelir', o => { par(o, 2); ist(o, -5); return 'Yeni vali göreve başladı.'; }],
    ['Bağımsızlık ver', 'Ülke ayrılır, dost kalır', (o, c) => { o.bagimsiz(c.u); ist(o, 2); return `${ad(o, c.u)} artık bağımsız.`; }]] },
  mektup: { a: 4, sv: 1, k: bas, b: 'Cepheden mektup', y: () => '"Anne, burada her şey yolunda. Çorap gönder. Bir de çay. Çorap acil değil." Mektup bütün ülkede okunuyor.', s: [
    ['Çay ve çorap seferberliği', 'Az para, istikrar artar', o => { par(o, -.8); ist(o, 5); return 'Cepheye üç vagon çay gitti. Çoraplar yolda kayboldu.'; }],
    ['Mektubu gazeteye bas', 'İstikrar biraz artar', o => { ist(o, 3); return 'Ülke bir gün boyunca aynı mektubu konuştu.'; }],
    ['Sansürle', 'İstikrar düşer', o => { ist(o, -4); return 'Mektuptan geriye yalnız "çay" kelimesi kaldı.'; }]] },
  gonullu: { a: 3, sv: 1, k: bas, b: 'Gönüllüler kapıda', y: () => 'Şubelerin önünde sıra var. Aralarında 74 yaşında bir balıkçı da bekliyor.', s: [
    ['Hepsini al', 'Ordu büyür, ekonomi zarar görür', o => { const c = o.C[o.ben], n = Math.min(c.rezerv * .1, c.ordu * .06 + 1); c.rezerv -= n; c.ordu += n; buy(o, -.5); return 'Gönüllüler eğitime alındı. Balıkçı aşçıbaşı oldu.'; }],
    ['Fabrikalara yönlendir', 'Ekonomi artar', o => { buy(o, .7); return 'Vardiyalar doldu, üretim arttı.'; }],
    ['Evlerine gönder', 'Bir şey değişmez', o => { ist(o, 1); return 'Balıkçı gitmedi, kapıda çay satıyor.'; }]] },
  karaborsa: { a: 3, sv: 1, k: bas, b: 'Karaborsa', y: () => 'Şeker tezgâh altına indi. Bir kilosu bir bisiklet ediyor.', s: [
    ['Karneye bağla', 'İstikrar artar, ekonomi küçülür', o => { ist(o, 4); buy(o, -.6); return 'Karne dağıtıldı. Herkes eşit derecede mutsuz.'; }],
    ['Depoları bas', 'Yarı yarıya', o => { if (o.sans() < .5) { par(o, 1.5); ist(o, 3); return 'Depodan altı ton şeker, bir de kayıp belediye başkanı çıktı.'; } ist(o, -4); return 'Yanlış depo basıldı. İçeride doğum günü varmış.'; }],
    ['Görmezden gel', 'İstikrar düşer', o => { ist(o, -5); return 'Bisiklet kalmadı.'; }]] },
  siginak: { a: 3, sv: 1, k: o => isgalPay(o) > .03 ? {} : null, b: 'Sığınaklar doluyor', y: () => 'Cepheye yakın şehirlerde halk yeraltına indi. Battaniye ve umut eksik.', s: [
    ['Trenlerle taşı', 'Pahalı, istikrar artar', o => { par(o, -2.5); ist(o, 7); return 'Siviller güvenli bölgelere taşındı.'; }],
    ['Moral konseri ver', 'Ucuz, istikrar biraz artar', o => { par(o, -.3); ist(o, 3); return 'Sığınakta verilen konser radyodan yayıldı.'; }],
    ['Direnin de', 'Yarı yarıya', o => { if (o.sans() < .5) { ist(o, 6); return 'Konuşma ayakta alkışlandı.'; } ist(o, -6); return '"Sen de gel" diye bağırdılar.'; }]] },
};
OLAYLAR.ultimatom = { a: 0, k: () => null, b: 'Uluslararası ültimatom', y: (o, c) => `${c.blok}, ${ad(o, c.u)} saldırısını durdurmanı istiyor. Durmazsan ${c.n} ülke ambargo koymaya hazırlanıyor.`, s: [
  ['Ateşkesi kabul et', 'Savaş biter, işgal ettiğin yerler geri verilir', (o, c) => { const s = o.savaslar.find(x => x.id === c.s); if (s) o.baris(s, o.ben, c.u, []); return 'Ateşkes imzalandı, birlikler geri çekildi.'; }],
  ['Görüşmeleri uzat', 'Ambargo 20 gün gecikir', (o, c) => { const s = o.savaslar.find(x => x.id === c.s); if (s) s.ertele = 20; return 'Diplomatlar zaman kazandı.'; }],
  ['Reddet', 'İçeride destek artar, ambargo gelir', o => { ist(o, 4); return 'Ültimatom reddedildi.'; }]] };
export const NESELI = new Set('kedi yemek internet harita robot oyunlar hayalet ticaret okul tatbikat boru maden'.split(' '));
/** topraklarının ne kadarı düşman elinde (0..1) */
export const isgalPay = (o, c = o.ben) => { let a = 0, t = 0; for (let p = 0; p < o.h.n; p++) if (o.sahip[p] === c) { t += o.h.nufus[p]; if (o.efendi(o.hakim[p]) !== o.efendi(c)) a += o.h.nufus[p]; } return t ? a / t : 0; };
export function olaySec(o) { const l = [], sv = o.savasta(o.ben).length, is = sv ? isgalPay(o) : 0; for (const [id, e] of Object.entries(OLAYLAR)) { if (o.sonOlaylar.includes(id) || (o.eskiCag ? ['internet', 'robot', 'hayalet'] : o.cag ? ['internet', 'hayalet'] : []).includes(id) || o.cag === 1815 && ['boru', 'oyunlar', 'tatbikat', 'mars', 'gazeteci'].includes(id) || sv && NESELI.has(id) || (e.sv && !sv) || (is > .15 && !e.sv)) continue; const c = e.k(o); if (c) l.push([id, c, e.a]); } let t = l.reduce((s, x) => s + x[2], 0) * o.sans(); for (const [id, c, a] of l) if ((t -= a) <= 0) return { id, c }; return null; }
// ------------------------------------------------------------ hedefler
const benimAlan = o => { let a = 0; for (let p = 0; p < o.h.n; p++) if (o.sahip[p] === o.ben && o.hakim[p] === o.ben) a += o.h.alan[p]; return a; };
const muttefikSay = o => o.C.filter(c => c.parca && c.usta < 0 && c.i !== o.ben && o.muttefik(o.ben, c.i)).length;
export function hedefBasla(o) { if (!o.hedefler.length) o.hedefler = ['eko', 'toprak', 'dost'].map(t => hedefKur(o, t)); }
/** v: aynı yerde sıradaki tür. Her yerin (ekonomi, güç, dostluk) iki üç çeşit hedefi var, sırayla gelir */
export function hedefKur(o, tur, kat = 1, v = kat - 1) {
  const c = o.C[o.ben], h = { tur, kat, v, y: tur === 'geri' ? 'toprak' : tur, son: o.gun + 365 * 3, bas: 0, ist: 0 }, in_ = (m, t, u, b, i) => Object.assign(h, { metin: m, tur: t, u, bas: b, ist: i });
  const L = o.C.filter(x => x.parca && x.usta < 0 && x.i !== o.ben && !o.savas(o.ben, x.i));
  if (tur === 'eko' && v % 2 === 1) { const k = L.filter(x => x.gsyh > c.gsyh * 1.02 && x.gsyh < c.gsyh * 1.3).sort((a, b) => a.gsyh - b.gsyh)[Math.min(2, kat >> 1)] || L.filter(x => x.gsyh > c.gsyh * 1.02 && x.gsyh < c.gsyh * 1.3).sort((a, b) => a.gsyh - b.gsyh)[0]; if (k) return in_(`Ekonomide ${o.ekl(k.ad, 'i')} geç`, 'gec', k.i, c.gsyh / k.gsyh, 1); }
  const K = new Set([...o.komsuUlkeler(o.ben).keys()].map(x => o.efendi(x))), dev = new Set([...L].sort((a, b) => b.gsyh - a.gsyh).slice(0, 8).map(x => x.i));
  if (tur === 'dost' && (v % 2 === 1 || muttefikSay(o) > 12)) { const k = L.filter(x => (K.has(x.i) || dev.has(x.i)) && o.iliski(o.ben, x.i) < 15 && o.iliski(o.ben, x.i) > -80).sort((a, b) => K.has(b.i) - K.has(a.i) || o.iliski(o.ben, a.i) - o.iliski(o.ben, b.i))[0]; if (k) { const b = Math.round(o.iliski(o.ben, k.i)), i = Math.max(25, Math.min(50, b + 50)); return in_(`${o.ekl(k.ad, 'le')} arayı düzelt, ilişkiyi ${i} yap`, 'bar', k.i, b, i); } }
  if (tur === 'toprak' && v % 3 === 1 && isgalPay(o) <= .12) { const g = x => x.ordu * x.teknik, k = L.filter(x => (K.has(x.i) || (dev.has(x.i) && c.gsyh > x.gsyh * .3)) && g(x) > g(c) * 1.05 && g(x) < g(c) * 1.7).sort((a, b) => o.iliski(o.ben, a.i) - o.iliski(o.ben, b.i))[0]; if (k) return in_(`Ordunu ${o.ekl(k.ad, 'in')} ordusundan güçlü yap`, 'guc', k.i, g(c) / g(k), 1); }
  if (tur === 'toprak' && v % 3 === 2 && c.istikrar < 78 && isgalPay(o) <= .12) return in_(`İstikrarı %${Math.round(Math.min(88, c.istikrar + 12))} yap`, 'huzur', undefined, c.istikrar, Math.min(88, c.istikrar + 12));
  if (tur === 'eko') { o.hizHesap(); const y = Math.max(5, Math.round(c.hizT * 3200 + 1 + 2 * kat)); h.bas = c.gsyh; h.ist = c.gsyh * (1 + y / 100); h.metin = `Ekonomiyi üç yılda %${y} büyüt`; }
  else if (tur === 'dost') { h.bas = muttefikSay(o); h.ist = h.bas + (kat > 1 ? 2 : 1); h.metin = `${h.ist - h.bas} yeni müttefik kazan`; }
  else if (tur === 'geri' || isgalPay(o) > .12) { h.tur = 'geri'; h.bas = benimAlan(o); h.ist = c.alan * .97; h.metin = 'İşgal edilen topraklarını geri al'; }
  else if (c.parca < 4) { h.tur = 'huzur'; h.bas = Math.min(c.istikrar, 60); h.ist = Math.min(90, Math.max(70, c.istikrar + 8)); h.metin = `Küçük ama ayakta: istikrarı %${Math.round(h.ist)} yap`; }
  else { const k = [...new Set([...o.komsuUlkeler(o.ben).keys()].map(x => o.efendi(x)))].filter(x => x !== o.ben && o.var(x) && !o.muttefik(o.ben, x)).map(x => o.C[x]).filter(x => x.ordu < c.ordu * 1.3).sort((a, b) => o.iliski(o.ben, a.i) - o.iliski(o.ben, b.i) || b.ordu - a.ordu)[0]; h.bas = c.alan;
    if (k) { h.u = k.i; const a = Math.max(200, Math.round(Math.min(k.alan * .15, c.alan * .1) / 100) * 100); h.ist = c.alan + a; h.metin = `Topraklarını ${a.toLocaleString('tr')} km² genişlet (gözün ${k.ad} üzerinde)`; } else { h.tur = 'huzur'; h.bas = c.istikrar; h.ist = Math.min(97, Math.max(78, c.istikrar + 8)); h.metin = `İstikrarı %${Math.round(h.ist)} yap`; } }
  return h;
}
export const hedefDeger = (o, h) => { const c = o.C[o.ben]; return h.tur === 'eko' ? c.gsyh : h.tur === 'gec' ? c.gsyh / (o.C[h.u].gsyh || 1) : h.tur === 'bar' ? o.iliski(o.ben, h.u) : h.tur === 'guc' ? c.ordu * c.teknik / (o.C[h.u].ordu * o.C[h.u].teknik + .01) : h.tur === 'dost' ? muttefikSay(o) : h.tur === 'huzur' ? c.istikrar : h.tur === 'geri' ? benimAlan(o) : c.alan; };
OLAYLAR.koalisyon = { a: 0, k: () => null, b: 'Seni durdurma grubu', y: (o, c) => `${o.adlar(c.l.map(i => o.C[i]))} senin büyümenden korkup birleşti. İki ay içinde geri adım atmazsan birlikte saldıracaklar.`, s: [
  ['Son aldığını geri ver', 'Grup dağılır, son savaşta aldığın yerler gider', o => { const k = (o.ek.kin || []).filter(k => k.a === o.ben && o.var(k.b)).pop(); o.ek.koal = null; o.ek.teh = .3; if (k) { const l = []; for (let p = 0; p < o.h.n; p++) if (o.sahip[p] === o.ben && o.kokeni(p) === k.b) l.push(p); if (l.length && l.length < o.C[o.ben].parca * .6) { o.ilhak(l, k.b); o.ek.kin = o.ek.kin.filter(x => x !== k); ilk(o, k.b, 25); } } ist(o, -6); return 'Topraklar geri verildi, grup dağıldı.'; }],
  ['Aralarını boz', 'Yarı yarıya: en güçlüsü vazgeçer', (o, c) => { par(o, -2); if (o.sans() < .55 && o.ek.koal) { const g = o.ek.koal.u.shift(); ilk(o, g, 15); return `${ad(o, g)} gruptan ayrıldı: "Biz sadece yemeğe gelmiştik."`; } return 'Mektubun gruba iletilmiş, hep birlikte güldüler.'; }],
  ['Gelsinler', 'İstikrar artar, savaş yaklaşır', o => { ist(o, 7); return 'Halk arkanda. Sınıra birlik yığ, iki ayın var.'; }]] };
OLAYLAR.dayatma = { a: 0, k: () => null, b: 'Karşı tarafın dayatması', y: (o, c) => cesit(o, c, DAYAT)(ad(o, c.u), c.v.toLocaleString('tr') + ' milyar $') + ` Ordusu seninkinin ${c.g.toLocaleString('tr')} katı gücünde.`, s: [
  ['Öde ve özür dile', 'Para gider, halk kızar', (o, c) => { o.C[o.ben].para -= c.v; o.C[c.u].para += c.v; ilk(o, c.u, 18); ist(o, -6); return 'Ödendi. Basın buna "barış" dedi, kahvehane başka bir şey dedi.'; }],
  ['Pazarlığa otur', 'Yarı yarıya', (o, c) => { if (o.sans() < .55) { o.C[o.ben].para -= c.v * .3; ilk(o, c.u, 10); return 'Üçte birine anlaşıldı, özür yerine baklava gitti.'; } ilk(o, c.u, -8); return 'Masa devrildi, baklava da.'; }],
  ['Reddet', 'Savaş çıkabilir, istikrar artar', (o, c) => { ist(o, 6); ilk(o, c.u, -15); if (o.sans() < .25 + .25 * Math.min(1.5, c.g) && !o.savas(o.ben, c.u)) { o.savasAc(c.u, o.ben, 'dayatması reddedilince'); return `${ad(o, c.u)} savaş ilan etti.`; } return 'Blöf yapıyorlarmış, geri adım attılar.'; }]] };
OLAYLAR.firsat = { a: 0, k: () => null, b: 'Rakip geri adım attı', y: (o, c) => cesit(o, c, FIRSAT)(ad(o, c.u)), s: [
  ['Tazminat al', 'Para gelir, ilişki düşer', (o, c) => { const u = Math.min(mil(o, 3), o.C[c.u].gsyh * .01); o.C[c.u].para -= u; o.C[o.ben].para += u; ilk(o, c.u, -10); return 'Ödediler, makbuz istediler.'; }],
  ['Elini sık', 'İlişki artar', (o, c) => { ilk(o, c.u, 20); return 'Sınırda ortak piknik yapıldı.'; }],
  ['Elçiyi kapıda beklet', 'İstikrar artar, ilişki sert düşer', (o, c) => { ist(o, 4); ilk(o, c.u, -18); return 'Elçi dört saat bekledi, çay bile verilmedi.'; }]] };
OLAYLAR.kusatma = { a: 0, sv: 1, k: () => null, b: 'Son kale', y: (o, c) => `${ad(o, c.u)} birlikleri başkentin kapısında.`, s: [
  ['Kuşatmayı yar', 'Ordunun %8\'i gider, düşman geriler', (o, c) => { const C = o.C[o.ben], e = o.emirler.find(x => x.id === c.e); C.ordu *= .92; if (e) { const D = o.C[e.c]; for (const b of o.birlikleri(e.c, 'kara')) if (b.em === e.id) b.asker *= .7; D.ordu = Math.max(0, D.ordu - e.asker * .3); e.dur = o.gun + 20; } ist(o, 6); return 'Gece yarısı çıkış yapıldı, kuşatma yarıldı. Yirmi gün kazandık.'; }],
  ['Köprüleri uçur', 'Düşman 45 gün durur, ekonomi zarar görür', (o, c) => { const e = o.emirler.find(x => x.id === c.e); if (e) e.dur = o.gun + 45; buy(o, -1.5); return 'Köprüler gitti. Düşman nehre bakıp duruyor.'; }],
  ['Şehri boşalt', 'Başkent taşınır, istikrar düşer', o => { const C = o.C[o.ben], s = o.sehirler(o.ben).filter(s => o.hakim[s[5]] === o.ben && s[5] !== C.baskent).sort((a, b) => b[3] - a[3])[0]; ist(o, -6); if (!s) return 'Gidecek başka şehir yok, herkes geri döndü.'; C.baskent = s[5]; o.surum++; return `Hükümet ${s[0]} şehrine taşındı. Arşiv yolda ıslandı.`; }]] };
OLAYLAR.anahtar = { a: 0, sv: 1, k: () => null, b: 'Kapıdaki anahtar', y: (o, c) => `${c.ad} belediye başkanı beyaz bayrakla geldi: "Yağma olmayacağına söz verin, şehrin anahtarı sizin."`, s: [
  ['Söz ver, anahtarı al', 'Şehir savaşmadan teslim olur', (o, c) => { if (!o.savas(o.ben, c.u)) return 'Savaş bitti, başkan evine döndü.'; o.sehirDevret(c.p, o.ben); ist(o, 2); return `${c.ad} kapılarını açtı. Anahtar hiçbir kapıya uymuyor ama olsun.`; }],
  ['Şartsız teslim iste', 'Yarı yarıya', (o, c) => { if (o.sans() < .5 && o.savas(o.ben, c.u)) { o.sehirDevret(c.p, o.ben); ilk(o, c.u, -8); par(o, 1); return `${c.ad} şartsız teslim oldu.`; } return 'Başkan kapıyı içeriden kilitledi.'; }],
  ['Geri gönder', 'Dünya takdir eder', (o, c) => { for (const u of [buyuk(o), buyuk(o)]) if (u !== null) ilk(o, u, 5); return 'Başkan sağ salim döndü, hikâyesi gazetelere çıktı.'; }]] };
/** daha kurulduğu an tamam sayılan hedefi atlar */
const acikHedef = (o, t, kat, v = kat - 1) => { let h; for (let n = 0; n < 4; n++) { h = hedefKur(o, t, kat, v + n); if (h.ist > hedefDeger(o, h) + (h.tur === 'huzur' ? 2 : 0) && h.ist > h.bas) break; } return h; };
export function hedefBak(o) {
  if (!o.C[o.ben].parca || o.ek.surgun || isgalPay(o) > .6) return; // haritadan silinmiş ya da çökmüş ülkenin hedefi ölçülmez
  hedefBasla(o);
  o.hedefler = o.hedefler.map(h => { const v = hedefDeger(o, h), t = h.y || (h.tur === 'huzur' || h.tur === 'geri' || h.tur === 'rovans' ? 'toprak' : h.tur); if (['gec', 'bar', 'guc'].includes(h.tur) && !o.var(h.u)) return hedefKur(o, t, h.kat); if (h.tur === 'toprak' && isgalPay(o) > .12) return hedefKur(o, 'geri', h.kat); if (h.tur === 'geri' && isgalPay(o) < .01 && !o.savasta(o.ben).length && v < h.ist * .99) return hedefKur(o, 'toprak', h.kat); if (v >= h.ist && h.ist > h.bas && (h.tur !== 'rovans' || h.u === undefined || !o.kinleri || o.kinleri(o.ben, h.u).some(k => k.g > h.son - 365 * 6))) { ist(o, 2); o.puan += 100 * h.kat; o.odulKoy(h); o.yaz(`Hedef tamamlandı: ${h.metin}. Ödülün hazır, üç kutudan birini seç.`, 'zafer', [o.ben]); return acikHedef(o, t, h.kat + 1); } if (o.gun > h.son) { ist(o, -3); o.yaz(`Hedefin süresi doldu: ${h.metin}.`, 'kriz', [o.ben]); return acikHedef(o, t, h.kat, (h.v || 0) + 1); } return h; });
}
