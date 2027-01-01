// Tarihî kararlar: 1815, 1914, 1938 ve 1985'te günü gelince oyuncunun ülkesine gelen seçimli olaylar. Her seçimin oyunda gerçek bir karşılığı vardır.
import { OLAYLAR, ist, buy, par, ilk } from './olaylar.js'; import { CAG0 } from './tarih.js'; import { birles, ayir, SSCB } from './cag85.js';
const N = (o, k) => o.ix.get(k), var_ = (o, ...k) => k.every(x => o.var(N(o, x)) && o.C[N(o, x)].usta < 0), baris = o => !o.savasta(o.ben).length, sv = (o, a, b) => o.savas(N(o, a), N(o, b)), ord = (o, k) => { const c = o.C[o.ben]; for (const b of o.birlikleri(o.ben, 'kara')) b.asker *= k; c.ordu *= k; }, egit = (o, n) => { const c = o.C[o.ben]; c.kota += Math.min(n, c.rezerv); }, arac = (o, s, t, n) => { const b = o.birlikleri(o.ben, s)[0]; if (b) b.kv[t] = (b.kv[t] || 0) + n; return !!b; }, iv = (o, k, d) => o.var(N(o, k)) && N(o, k) !== o.ben && ilk(o, N(o, k), d), pakt = (o, k) => { const u = N(o, k); if (u !== o.ben && o.var(u) && !o.savas(o.ben, u) && !o.muttefik(o.ben, u)) o.ittifakKur(o.ben, u); }, ac = (o, k, m) => { const u = N(o, k); return u !== o.ben && o.var(u) && !o.savas(o.ben, u) && o.savasAc(o.ben, u, m); }, kat = (o, y, k) => { const s = sv(o, y, k); if (s && !o.taraf(o.ben, s) && !o.savas(o.ben, N(o, y))) o.katil(o.ben, N(o, y), N(o, k)); };
/** gün, ülkeler (boşsa herkes), şart, başlık, metin, seçenekler */
const K = { 1815: {
  elba: ['22.3.1815', 'FRA', () => true, 'Masada dört harita', 'Paris alkışlıyor, Avrupa toplanıyor. Viyana\'daki elçiler seni tanımadıklarını ilan etmek üzere.', [
    ['Barış mektupları yolla', 'Yarı yarıya: Viyana ve Petersburg kenarda kalır', o => { if (o.sans() < .55) { o.ek.ko15 = 1; iv(o, 'AUT', 35); iv(o, 'RUS', 35); return 'Viyana ve Petersburg cevap yazmaya karar verdi. Ordularından biri eksik sayılır, ikisi bayram.'; } ist(o, 3); return 'Mektuplar açılmadan geri geldi. Posta ücretini de sen ödedin.'; }],
    ['Önce kuzeye vur', 'Hollanda\'ya hemen savaş açılır', o => { ist(o, 6); ac(o, 'NLD', 'düşman toplanmadan davranmak için'); return 'Kuzey yolunda toz bulutu var. Aceleci bir toz.'; }],
    ['Eski askerleri çağır', 'Ordu büyür', o => { egit(o, 120); par(o, -3); ist(o, 3); return 'Dolaplardan eski üniformalar çıktı. Bazıları biraz dar geliyor.'; }]]],
  anayasa: ['22.4.1815', 'FRA', () => true, 'Yeni anayasa', 'Meclis, eski imparatorluğun bu sefer biraz daha az imparatorluk olmasını istiyor.', [
    ['Özgürlükçü metni imzala', 'İstikrar artar', o => { ist(o, 9); return 'Halk metni beğendi, okuyanlar daha da beğendi.'; }],
    ['Savaştan sonra konuşuruz', 'Ordu toplanır, meclis küser', o => { egit(o, 60); ist(o, -5); return 'Meclis ayağa kalktı, sonra yerine oturdu.'; }]]],
  takovo: ['18.4.1815', 'TUR', o => o.C[N(o, 'SRB')].usta === o.ben, 'Takovo\'da fısıltılar', 'Sırp köylerinde silah toplandığı haberi geldi. Paskalya\'dan önce bir şey olacak gibi.', [
    ['Özerklik tanı', 'Ayaklanma çıkmaz, içeride tepki olur', o => { o.ek.sirp = 1; iv(o, 'SRB', 30); ist(o, -5); iv(o, 'RUS', 10); return 'Knez fermanı öptü, sonra dikkatlice bir daha okudu.'; }],
    ['Kaleleri doldur', 'Asker toplanır, ayaklanma yine de çıkabilir', o => { egit(o, 40); par(o, -2); return 'Belgrad kalesinde nöbet üçe çıktı.'; }],
    ['Söylentidir de', 'Bedava', o => { ist(o, 2); return 'Söylenti sana bir mektup yazdı ama ulaşmadı.'; }]]],
  balo: ['15.6.1815', 'GBR NLD DEU', o => sv(o, 'GBR', 'FRA') || sv(o, 'DEU', 'FRA'), 'Cepheden önceki gece balo', 'Brüksel\'de büyük bir balo var. Subayların yarısı davetli, öbür yarısı davet bekliyor.', [
    ['Balo sürsün', 'Moral artar', o => { ist(o, 6); return 'Subaylar cepheye dans ayakkabısıyla gitti.'; }],
    ['Herkes birliğine', 'Ordu hazırlanır', o => { egit(o, 20); ist(o, -2); return 'Orkestra boş salona bir marş çaldı.'; }]]],
  baris15: ['9.6.1815', 'AUT RUS', () => true, 'Haritanın son sayfası', 'Viyana Kongresi son oturumunda. Sınırlar çizildi, mürekkep hâlâ yaş.', [
    ['Kutsal bir ittifak öner', 'Büyük devletlerle bağ güçlenir', o => { for (const k of ['AUT', 'RUS', 'DEU']) iv(o, k, 20); ist(o, 3); return 'Üç hükümdar imzaladı, Londra "çok şiirsel" dedi.'; }],
    ['Küçük devletleri topla', 'Alman ve İtalyan devletleri yaklaşır', o => { for (const k of ['LIE', 'MCO', 'AND', 'LUX', 'SMR', 'VAT', 'ITA']) iv(o, k, 16); return 'Otuz dokuz elçi aynı kapıdan geçmeye çalıştı.'; }],
    ['Balolara devam', 'Para gider, halk sever', o => { par(o, -2); ist(o, 6); return 'Kongre ilerlemiyor, dans ediyor.'; }]]],
  eflak: ['1.10.1815', 'RUS', () => true, 'Sıcak deniz dosyası', 'Genelkurmay boğazlara, saray Kafkasya\'ya, hazine ise hiçbir yere bakmak istiyor.', [
    ['Kafkasya\'da kaleler kur', 'Ordu büyür, İran tedirgin olur', o => { egit(o, 90); iv(o, 'IRN', -18); return 'Yeni kalelerin adı uzun, yolu daha uzun.'; }],
    ['Odessa\'yı serbest liman yap', 'Ekonomi büyür', o => { par(o, -2); buy(o, 4); return 'Limanda on iki dil konuşuluyor, hepsinde pazarlık var.'; }],
    ['Köylüyü rahatlat', 'İstikrar artar', o => { ist(o, 7); buy(o, 1); iv(o, 'TUR', 3); return 'Toprak sahipleri surat astı, köyler türkü söyledi.'; }]]],
  yazsiz: ['1.7.1816', '', () => true, 'Temmuzda kar', 'Gökyüzü gri, buğday yeşil kaldı. Yaşlılar böyle yaz görmediklerini söylüyor, gençler de görmüyor zaten.', [
    ['Ambarları aç', 'Para gider, istikrar artar', o => { par(o, -4); ist(o, 6); return 'Ekmek kuyruğu uzun ama yürüyor.'; }],
    ['Uzaktan tahıl al', 'Çok para, ekonomi korunur', o => { par(o, -6); buy(o, 2); return 'Gemiler buğdayla döndü, fareler de bedava geldi.'; }],
    ['Dua günü ilan et', 'Ucuz, riskli', o => { if (o.sans() < .5) { ist(o, 3); return 'Ertesi gün güneş açtı. Yarım saat.'; } ist(o, -7); return 'Dolu yağdı.'; }]]],
  bolivar: ['10.9.1815', 'ESP', o => o.C[N(o, 'COL')].usta === o.ben, 'Atlantik\'in öte yanı', 'Kolonilerden gelen mektuplar her ay biraz daha az saygılı.', [
    ['Sömürgelere temsil hakkı ver', 'Koloniler yatışır, saray kızar', o => { for (const k of ['MEX', 'COL', 'VEN', 'PER', 'CHL', 'GTM']) iv(o, k, 20); ist(o, -4); buy(o, 2); return 'Karakas\'tan ilk kez teşekkür geldi, yazım hatası sanıldı.'; }],
    ['Büyük bir filo yolla', 'Para gider, ordu büyür', o => { par(o, -6); egit(o, 50); arac(o, 'deniz', 'gemi', 4); return 'Filo yelken açtı, üçte biri deniz tuttu.'; }],
    ['Vergiyi artır', 'Hazine dolar, öfke büyür', o => { par(o, 7); for (const k of ['MEX', 'COL', 'VEN', 'PER', 'CHL']) iv(o, k, -15); return 'Altın gemileri geldi, arkalarından küfürler.'; }]]],
  kavala: ['1.9.1815', 'TUR', () => true, 'Nizamlı ordu', 'Genç subaylar talimli, sıra sıra yürüyen bir ordu istiyor. Yeniçeri ocağı kazanlara bakıyor.', [
    ['Talimli bölükler kur', 'Ordu güçlenir, kazan kalkabilir', o => { o.C[o.ben].teknik *= 1.06; par(o, -4); if (o.sans() < .4) { ist(o, -12); return 'Bölükler kuruldu, kazan da kaldırıldı. İki haber aynı ulakla geldi.'; } return 'İlk bölük düzgün yürüdü. Çarşı esnafı alkışladı.'; }],
    ['Ocağı hoş tut', 'Para gider, ortalık sakin', o => { par(o, -3); ist(o, 5); return 'Kazanlar kaynadı, içinde bu sefer pilav vardı.'; }],
    ['Topçuyu yenile', 'Yeni toplar gelir', o => { par(o, -4); arac(o, 'kara', 'topcu', 110); return 'Tophane geceleri de çalışıyor.'; }]]],
  buhar: ['1.3.1816', 'GBR', () => true, 'Makineye karşı çekiç', 'Dokumacılar geceleri fabrikalara girip tezgâhları kırıyor. Fabrikatörler asker istiyor.', [
    ['Makineleri koru', 'Ekonomi büyür, halk kızar', o => { buy(o, 5); ist(o, -7); return 'Makineler nöbetçiyle uyuyor.'; }],
    ['Ücretlere taban koy', 'İstikrar artar', o => { par(o, -3); ist(o, 6); return 'Dokumacılar çekiçleri duvara astı.'; }],
    ['Buharlı gemi dene', 'Donanma büyür', o => { par(o, -4); arac(o, 'deniz', 'gemi', 3); buy(o, 1); return 'Gemi rüzgârsız yürüdü, denizciler şapkalarını yedi.'; }]]],
  bati: ['1.5.1815', 'USA', () => true, 'Batıya bakan kulübe', 'Savaş yeni bitti. Yerleşimciler nehrin öte yanını, kıyı şehirleri ise ticareti istiyor.', [
    ['Kanal kazdır', 'Para gider, ekonomi uzun süre büyür', o => { par(o, -6); buy(o, 7); return 'İlk kürek vuruldu, kürek kırıldı, ikincisi geldi.'; }],
    ['Florida için elçi yolla', 'İspanya\'yla ilişki bozulur, hazine dolar', o => { iv(o, 'ESP', -12); par(o, 3); return 'Elçi sıcaktan şikâyet etti ama portakalları övdü.'; }],
    ['Orduyu büyüt', 'Asker toplanır', o => { egit(o, 25); return 'Yeni askerlerin yarısı şapka beğenmiyor.'; }]]],
  misir: ['1.12.1815', 'CHN', () => true, 'Limandaki sandıklar', 'Kanton limanına gelen sandıklarda çay parası yerine afyon var.', [
    ['Limanı denetle', 'Halk korunur, Britanya kızar', o => { ist(o, 6); iv(o, 'GBR', -20); return 'Sandıklar denize döküldü. Balıklar üç gün uyudu.'; }],
    ['Gümrüğü artır', 'Hazine dolar', o => { par(o, 5); iv(o, 'GBR', -6); return 'Tüccarlar ödedi ve fişini istedi.'; }],
    ['Görmezden gel', 'İstikrar azalır', o => { ist(o, -6); iv(o, 'GBR', 8); return 'Rapor uzun bir rafa kaldırıldı.'; }]]] },
1914: {
  gemiler: ['1.8.1914', 'TUR', o => var_(o, 'GBR', 'DEU'), 'Parası ödenmiş iki gemi', 'Halkın bağışıyla Britanya tersanesine ısmarlanan iki zırhlıya Londra el koydu. Aynı hafta Almanya iki savaş gemisi öneriyor.', [
    ['Alman gemilerini al', 'Donanma büyür, Almanya yaklaşır, Britanya uzaklaşır', o => { arac(o, 'deniz', 'gemi', 4); iv(o, 'DEU', 22); iv(o, 'GBR', -25); ist(o, 5); return 'Gemiler Boğaz\'dan girdi. Mürettebatın fesleri biraz büyük geldi.'; }],
    ['Londra\'dan para iste', 'Hazine dolar, Almanya soğur', o => { par(o, 9); iv(o, 'DEU', -10); iv(o, 'GBR', 6); return 'Para geldi, içinden "üzgünüz" yazan bir not çıktı.'; }],
    ['Tarafsız kal', 'İki taraf da saygı duyar', o => { iv(o, 'GBR', 6); iv(o, 'DEU', 4); ist(o, -4); return 'Halk gemilerin parasını soruyor, cevap hazırlanıyor.'; }]]],
  muhur: ['23.7.1914', 'AUT', o => var_(o, 'SRB') && !sv(o, 'AUT', 'SRB'), 'Mühürlü mektup', 'Belgrad\'a gidecek ültimatom masanda. İçine ne yazılacağına sen karar veriyorsun.', [
    ['Kabul edilmeyecek şartlar yaz', 'Sırbistan\'a savaş açılır', o => { ist(o, 5); ac(o, 'SRB', 'ültimatomu geri çevrilince'); return 'Cevap tam zamanında geldi, beğenilmedi.'; }],
    ['Ortak soruşturma iste', 'Savaş çıkmaz, içeride tepki olur', o => { iv(o, 'SRB', 25); iv(o, 'RUS', 15); ist(o, -6); return 'Belgrad kabul etti. Genelkurmay haritaları sessizce katladı.'; }],
    ['Mektubu çekmecede unut', 'Hiçbir şey olmaz, olabildiği kadar', o => { ist(o, -3); iv(o, 'DEU', -8); return 'Berlin üç telgraf çekti: "Mektup nerede?"'; }]]],
  belgrad: ['25.7.1914', 'SRB', o => var_(o, 'AUT') && !sv(o, 'AUT', 'SRB'), '48 saat', 'Viyana on maddelik ültimatom yolladı. Dokuzu yutulur, biri boğazda kalır.', [
    ['Hepsini kabul et', 'İstikrar çok düşer, Viyana yumuşar', o => { ist(o, -14); iv(o, 'AUT', 45); return 'Viyana şaşırdı, böyle bir cevaba hazırlık yapılmamıştı.'; }],
    ['Dokuzunu kabul et', 'Dünya seni haklı bulur', o => { iv(o, 'RUS', 15); iv(o, 'FRA', 12); iv(o, 'GBR', 12); return 'Diplomatlar cevabı övdü, Viyana okumadan katladı.'; }],
    ['Seferber ol', 'Asker toplanır', o => { egit(o, 60); iv(o, 'RUS', 10); iv(o, 'AUT', -20); ist(o, 5); return 'Köylerde davullar çalıyor.'; }]]],
  tren: ['30.7.1914', 'RUS', o => sv(o, 'AUT', 'SRB'), 'Seferberlik tarifesi', 'Demiryolu çizelgesi yalnız genel seferberliğe göre yazılmış. Kısmisi diye bir tren yok.', [
    ['Genel seferberlik', 'Çok asker toplanır, Almanya\'yla ara bozulur', o => { egit(o, 320); iv(o, 'DEU', -30); return 'Milyonlarca asker yolda, yarısı doğru trende.'; }],
    ['Yalnız güneyde', 'Az asker, Almanya daha az kızar', o => { egit(o, 120); iv(o, 'DEU', -8); ist(o, -3); return 'Tarifeyi elle yeniden yazan memur üç gündür uyumuyor.'; }],
    ['Bekle', 'Sırbistan kırılır, Almanya yatışır', o => { iv(o, 'SRB', -25); iv(o, 'DEU', 12); return 'Kuzen kuzene telgraf çekti, ikisi de kibardı.'; }]]],
  taksi: ['5.9.1914', 'FRA', o => !baris(o), 'Taksiler cepheye', 'Cephe başkente yaklaştı. Garnizonun araç sayısı yetmiyor ama Paris\'te bolca taksi var.', [
    ['Altı yüz taksi çağır', 'Ordu ve istikrar artar', o => { egit(o, 40); ist(o, 7); par(o, -.5); return 'Askerler cepheye taksiyle gitti. Taksimetreler açıktı.'; }],
    ['Treni bekle', 'Ucuz ama yavaş', o => { egit(o, 15); return 'Tren geldi, iki gün sonra.'; }]]],
  noel: ['24.12.1914', '', o => !baris(o), 'Siperde bir ses', 'Karşı siperden şarkı geliyor. Sonra bir baş göründü, sonra bir top yuvarlandı.', [
    ['Bırak oynasınlar', 'İstikrar artar, komutanlar homurdanır', o => { ist(o, 6); return 'Maç 3-2 bitti. İki taraf da kendi kazandığını söylüyor.'; }],
    ['Siperlere dönsünler', 'Disiplin artar, moral düşer', o => { ist(o, -3); egit(o, 5); return 'Emir okundu. Top ortada kaldı.'; }]]],
  cagri: ['19.4.1915', 'ITA', o => sv(o, 'FRA', 'DEU') && !o.savas(o.ben, N(o, 'AUT')), 'İki davetiye', 'Londra da Viyana da savaş sonrası için harita yolladı. Londra\'nınki daha geniş.', [
    ['Londra\'nın safına geç', 'Avusturya-Macaristan\'a karşı savaşa girersin', o => { kat(o, 'FRA', 'DEU'); ac(o, 'AUT', 'Alpler\'in öte yanını isteyerek'); iv(o, 'GBR', 20); iv(o, 'FRA', 20); par(o, 5); return 'Eski ittifak belgesi kibarca yırtıldı.'; }],
    ['Viyana\'yla kal', 'Almanya ve Avusturya-Macaristan yaklaşır', o => { iv(o, 'AUT', 35); iv(o, 'DEU', 25); iv(o, 'FRA', -20); return 'Viyana inanamadı, belgeyi iki kez okudu.'; }],
    ['İkisini de geri çevir', 'Barış sürer, sokak karışır', o => { ist(o, -5); buy(o, 2); return 'Meydanlarda iki ayrı miting var, ikisi de sana kızgın.'; }]]],
  gemi: ['8.5.1915', 'USA', o => sv(o, 'GBR', 'DEU'), 'Batan yolcu gemisi', 'Yolcu gemisi denizaltı torpidosuyla battı. Gazetelerin ilk sayfasında başka haber yok.', [
    ['Sert nota ver', 'Almanya\'yla ara bozulur, halk destekler', o => { iv(o, 'DEU', -25); ist(o, 4); return 'Nota üçüncü taslakta nota olmaktan çıktı, mektup gibi oldu.'; }],
    ['Savaşa hazırlan', 'Asker toplanır, para gider', o => { egit(o, 120); par(o, -4); iv(o, 'DEU', -35); return 'Kışlalar kuruluyor, çamur şimdiden hazır.'; }],
    ['Ticarete devam', 'Hazine dolar', o => { par(o, 7); ist(o, -5); return 'Fabrikalar üç vardiya, vicdanlar tek.'; }]]],
  grip: ['1.10.1918', '', () => true, 'Salgın', 'Ağır bir grip şehirden şehre atlıyor. Hastanelerde yatak kalmadı.', [
    ['Her yeri kapat', 'Ekonomi yavaşlar, can kurtulur', o => { buy(o, -2); ist(o, 4); return 'Tiyatrolar kapandı, maske takmayan ceza yedi.'; }],
    ['Yalnız hastaneleri güçlendir', 'Para gider', o => { par(o, -5); ist(o, -2); return 'Okullar koğuş oldu.'; }],
    ['Haberi sansürle', 'Ordu yıpranır, istikrar düşer', o => { ord(o, .95); ist(o, -7); return 'Gazeteler yazmadı, herkes zaten biliyordu.'; }]]] },
1938: {
  krom: ['10.1.1939', 'TUR', o => var_(o, 'DEU', 'GBR'), 'Krom kime?', 'Çelik için krom lazım ve krom sende. Berlin peşin para, Londra uzun dostluk öneriyor.', [
    ['Berlin\'e sat', 'Çok para, Almanya yaklaşır', o => { par(o, 11); iv(o, 'DEU', 18); iv(o, 'GBR', -14); return 'Vagonlar kuzeybatıya gidiyor.'; }],
    ['Londra\'ya sat', 'Orta para, Britanya ve Fransa yaklaşır', o => { par(o, 6); iv(o, 'GBR', 18); iv(o, 'FRA', 10); iv(o, 'DEU', -12); return 'Gemiler İskenderun\'da yükleniyor.'; }],
    ['İkisine de az az', 'Az para, kimse küsmez', o => { par(o, 4); iv(o, 'DEU', 4); iv(o, 'GBR', 4); return 'İki elçi aynı gün teşekküre geldi, kapıda karşılaştı.'; }]]],
  fuar: ['30.4.1939', '', baris, 'Dünya fuarı', 'New York\'ta "yarının dünyası" sergisi açılıyor. Her ülkeye bir pavyon ayrılmış.', [
    ['Görkemli bir pavyon kur', 'Para gider, dünya seni sever', o => { par(o, -2.5); ist(o, 4); iv(o, 'USA', 12); iv(o, 'GBR', 5); iv(o, 'FRA', 5); return 'Pavyonun önünde kuyruk var. Sebebi klima olabilir.'; }],
    ['Bir stant yeter', 'Ucuz', o => { par(o, -.4); iv(o, 'USA', 4); return 'Stant küçük ama lokumu bitmiş.'; }],
    ['O parayla top al', 'Ordun güçlenir', o => { par(o, -2); arac(o, 'kara', 'topcu', 40); return 'Yarının dünyası için daha gerçekçi bir hazırlık.'; }]]],
  prag: ['14.3.1939', 'DEU', o => var_(o, 'CZE') && !sv(o, 'DEU', 'CZE'), 'Kalan Çekoslovakya', 'Generaller Prag yolunun açık olduğunu söylüyor. Londra ve Paris, verilen sözün tutulmasını bekliyor.', [
    ['Sözü tut', 'Batı\'yla ara düzelir, pazar büyür', o => { iv(o, 'GBR', 22); iv(o, 'FRA', 20); iv(o, 'CZE', 30); iv(o, 'POL', 12); buy(o, 3); return 'Avrupa bir bahar daha nefes aldı.'; }],
    ['Prag\'a yürü', 'Savaş çıkar, Batı düşman olur', o => { ac(o, 'CZE', 'verdiği sözü çiğneyerek'); iv(o, 'GBR', -25); iv(o, 'FRA', -20); return 'Londra\'da şemsiyeler kapandı.'; }],
    ['Ticaretle bağla', 'Para gider, etki artar', o => { par(o, -3); iv(o, 'CZE', 14); buy(o, 1.5); return 'Tanktan önce tüccar gitti.'; }]]],
  koridor: ['1.8.1939', 'POL', o => var_(o, 'DEU') && !sv(o, 'DEU', 'POL'), 'Sınırda motor sesleri', 'Batı sınırında her gece motor sesi duyuluyor. Londra "kışkırtmayın" diyor.', [
    ['Gizlice seferber ol', 'Asker toplanır', o => { egit(o, 150); par(o, -3); iv(o, 'DEU', -8); return 'Gizli seferberlik afişleri her duvarda asılı.'; }],
    ['Koridoru pazarlığa aç', 'Almanya yumuşar, halk kızar', o => { iv(o, 'DEU', 28); ist(o, -9); return 'Berlin dinliyor gibi yapıyor.'; }],
    ['Müttefiklere yaslan', 'Britanya ve Fransa yaklaşır', o => { iv(o, 'GBR', 15); iv(o, 'FRA', 15); return 'Londra "sonuna kadar yanınızdayız" dedi. Sonun nerede olduğu sorulmadı.'; }]]],
  pakt: ['23.8.1939', 'RUS', o => var_(o, 'DEU') && !sv(o, 'DEU', 'RUS'), 'Beklenmedik misafir', 'Berlin\'den bir uçak indi, çantasında saldırmazlık paktı var. Batılı heyet de hâlâ otelde bekliyor.', [
    ['Berlin\'le imzala', 'Almanya ısınır, Batı soğur', o => { iv(o, 'DEU', 75); iv(o, 'GBR', -18); iv(o, 'FRA', -18); iv(o, 'POL', -20); return 'İmzadan sonra iki taraf da mürekkebi kontrol etti.'; }],
    ['Batılı heyeti çağır', 'Britanya ve Fransa yaklaşır', o => { iv(o, 'GBR', 35); iv(o, 'FRA', 35); iv(o, 'POL', 15); iv(o, 'DEU', -15); return 'Heyet pijamayla geldi ama geldi.'; }],
    ['İkisini de oyala', 'Zaman kazanır, asker toplarsın', o => { egit(o, 250); return 'Herkese aynı çay, aynı gülümseme.'; }]]],
  koyokulu: ['17.4.1940', 'TUR', baris, 'Köyde okul', 'Öğretmen adayları kendi okullarını kendileri yapmak istiyor. Kereste ve bütçe lazım.', [
    ['Her bölgeye bir okul', 'Para gider, ekonomi uzun süre büyür', o => { par(o, -5); buy(o, 6); ist(o, 5); return 'Sabah ders, öğlen tuğla, akşam mandolin.'; }],
    ['Birkaç yerde dene', 'Az para, az etki', o => { par(o, -1.5); buy(o, 2); return 'İlk okulun çatısı bitti, zili yok, kaşıkla çalıyorlar.'; }],
    ['Bütçe orduya', 'Ordun güçlenir', o => { egit(o, 30); return 'Kereste siper oldu.'; }]]],
  hazir: ['1.9.1939', 'TUR', o => baris(o) && sv(o, 'DEU', 'POL'), 'Ekmek mi, siper mi?', 'Kuzeybatıda savaş çıktı. Trakya\'da hat kurmak için genç köylüleri silah altına almak gerekiyor, tarlada hasat var.', [
    ['Seferber ol', 'Ordu büyür, ekonomi zorlanır', o => { egit(o, 180); buy(o, -3); ist(o, -3); return 'Trakya kazma sesiyle uyanıyor.'; }],
    ['Yarı yarıya', 'Dengeli', o => { egit(o, 70); buy(o, -1); return 'Gündüz tarla, gece nöbet.'; }],
    ['Hasat bitsin', 'Ekonomi korunur', o => { buy(o, 1.5); ist(o, 3); return 'Ambarlar dolu, siperler yarım.'; }]]],
  uclu: ['19.10.1939', 'TUR', o => baris(o) && var_(o, 'GBR', 'FRA'), 'Üç imza', 'Londra ve Paris karşılıklı yardım antlaşması öneriyor. Berlin ve Moskova da masaya bakıyor.', [
    ['İmzala', 'Britanya ve Fransa müttefikin olur, savaş çağrısı gelebilir', o => { pakt(o, 'GBR'); pakt(o, 'FRA'); iv(o, 'DEU', -15); par(o, 6); return 'İmzalar atıldı, altına küçük bir "ama" eklendi.'; }],
    ['Dostluk yeter', 'İlişki artar, yükümlülük yok', o => { iv(o, 'GBR', 15); iv(o, 'FRA', 12); iv(o, 'DEU', -4); return 'Fotoğraf çekildi, metin bir sayfa.'; }],
    ['Kimseyle imzalama', 'İçeride rahatlık, dışarıda soru işareti', o => { ist(o, 4); iv(o, 'GBR', -6); return 'Herkes sana aynı soruyu soruyor, aynı cevabı alıyor.'; }]]],
  golkiyisi: ['12.10.1939', 'FIN', o => var_(o, 'RUS') && !sv(o, 'RUS', 'FIN'), 'Sınırı geri çek', 'Moskova sınırı birkaç kilometre geriye istiyor, karşılığında kuzeyde orman öneriyor.', [
    ['Reddet, kızakları hazırla', 'Ordu büyür', o => { egit(o, 90); ist(o, 8); iv(o, 'RUS', -12); return 'Kar yağıyor. Bu iyi haber.'; }],
    ['Pazarlık et', 'Moskova yumuşar, halk kızar', o => { iv(o, 'RUS', 30); ist(o, -6); return 'Haritada beş santim konuşuldu, üçünde anlaşıldı.'; }],
    ['Kuzeyden destek iste', 'İsveç ve Norveç yaklaşır', o => { iv(o, 'SWE', 20); iv(o, 'NOR', 18); par(o, 2); return 'Stockholm battaniye ve gönüllü yolladı.'; }]]],
  karne: ['1.2.1940', '', o => o.savaslar.some(s => s.buyuk), 'Karne defteri', 'Savaş uzadıkça şeker, kahve ve benzin azalıyor. Dükkânların önünde kuyruk var.', [
    ['Karneye bağla', 'Herkese az ama eşit', o => { ist(o, 3); par(o, 2); buy(o, -1); return 'Kahve artık nohuttan yapılıyor. Kimse nohudu suçlamıyor.'; }],
    ['Pazara bırak', 'Ekonomi canlı, halk kızgın', o => { buy(o, 1.5); ist(o, -6); return 'Şeker kuyumcuda satılıyor.'; }],
    ['Bostan kampanyası yap', 'Ucuz, sevimli, etkili', o => { ist(o, 5); par(o, -.5); return 'Meclis bahçesine lahana ekildi. Lahanalar tarafsız.'; }]]],
  siperhatti: ['20.3.1939', 'FRA', baris, 'Hattın bittiği yer', 'Doğu sınırındaki büyük tahkimat Belçika önünde bitiyor. Generaller orada ormana güveniyor.', [
    ['Hattı denize uzat', 'Çok para, ordu ve moral artar', o => { par(o, -8); arac(o, 'kara', 'topcu', 400); ist(o, 5); iv(o, 'BEL', -6); return 'Beton kuzeye yürüyor.'; }],
    ['Tank tümeni kur', 'Para gider, tank gelir', o => { par(o, -7); arac(o, 'kara', 'tank', 220); return 'Tanklar artık telsizli. Artık bağırmak gerekmiyor.'; }],
    ['Ormana güven', 'Bedava', o => { ist(o, 1); return 'Orman yazılı cevap vermedi.'; }]]],
  radar: ['15.5.1939', 'GBR', () => true, 'Kıyıda garip kuleler', 'Mühendisler uçağı görmeden duyan kuleler yaptı. Hava kuvvetleri ise daha çok uçak istiyor.', [
    ['Kuleleri kıyıya diz', 'Hava savunma ve moral artar', o => { par(o, -5); arac(o, 'kara', 'hss', 26); ist(o, 4); return 'Kuleler çalışıyor. Halka "pilotlar havuç yiyor" dendi.'; }],
    ['Uçak fabrikası aç', 'Uçak gelir', o => { par(o, -6); arac(o, 'hava', 'ucak', 260); return 'Gece vardiyasında radyo sonuna kadar açık.'; }],
    ['İkisinden de biraz', 'Dengeli', o => { par(o, -5.5); arac(o, 'kara', 'hss', 10); arac(o, 'hava', 'ucak', 110); return 'Hazine bakanı iki kez iç çekti.'; }]]],
  roma: ['8.6.1940', 'ITA', o => sv(o, 'DEU', 'FRA') && !o.savas(o.ben, N(o, 'FRA')) && !o.savas(o.ben, N(o, 'DEU')), 'Balkon konuşması', 'Meydan dolu, mikrofon açık. Ordu hazır olmadığını söylüyor, kimse yüksek sesle söylemiyor.', [
    ['Almanya\'nın yanında gir', 'Fransa ve Britanya\'yla savaşırsın', o => { kat(o, 'DEU', 'FRA'); iv(o, 'DEU', 25); return 'Alkış uzun sürdü, konuşma daha uzun.'; }],
    ['Tarafsız kal', 'Ekonomi ve istikrar artar', o => { buy(o, 3); ist(o, 4); iv(o, 'DEU', -20); iv(o, 'GBR', 15); return 'Meydan dağıldı, lokantalar doldu.'; }],
    ['Arabulucu ol', 'Dünya seni över', o => { for (const k of ['GBR', 'FRA', 'DEU', 'USA']) iv(o, k, 9); ist(o, 2); return 'Roma\'da konferans öneriliyor. Menü şimdiden hazır.'; }]]],
  odunc: ['11.3.1941', 'USA', o => baris(o) && var_(o, 'GBR'), 'Komşunun hortumu', 'Londra\'nın parası bitti ama ihtiyacı bitmedi. "Evi yanan komşuya hortum ödünç verilir" diyenler var.', [
    ['Ödünç ver', 'Britanya güçlenir, fabrikalar çalışır', o => { const g = o.C[N(o, 'GBR')]; par(o, -4); g.para += g.gsyh * .012; g.ordu *= 1.1; iv(o, 'GBR', 25); iv(o, 'DEU', -20); buy(o, 2); return 'Gemiler yola çıktı. Hortumun geri gelmeyeceğini herkes biliyor.'; }],
    ['Peşin parayla sat', 'Hazine dolar', o => { par(o, 7); iv(o, 'GBR', -6); return 'Londra son altınlarını saydı.'; }],
    ['Karışma', 'İçeride rahatlık', o => { ist(o, 3); iv(o, 'GBR', -12); return 'Okyanus geniş, umut da.'; }]]],
  petrol: ['1.8.1941', 'JPN', o => var_(o, 'USA') && !sv(o, 'JPN', 'USA'), 'Petrol on sekiz ay', 'Amerika petrolü kesti. Depolarda on sekiz aylık yakıt var, donanma saatte ton ton yakıyor.', [
    ['Washington\'la anlaş', 'Ticaret döner, ordu küser', o => { iv(o, 'USA', 45); iv(o, 'GBR', 20); ist(o, -9); buy(o, 3); return 'Tankerler yeniden yolda, generaller odalarında.'; }],
    ['Güneye in', 'Amerika ve Britanya\'yla savaş', o => { ac(o, 'USA', 'petrol ambargosunu gerekçe göstererek'); ac(o, 'GBR', 'güneyin petrolüne yönelerek'); return 'Pasifik\'te radyo sustu.'; }],
    ['Tasarruf et', 'Ekonomi yavaşlar', o => { buy(o, -3); ist(o, -2); return 'Otobüsler odunla çalışıyor, yokuşta inip itiliyor.'; }]]],
  burma: ['1.3.1939', 'CHN', o => sv(o, 'JPN', 'CHN'), 'Dağdan geçen yol', 'Kıyı düşman elinde. Dağların üstünden Burma\'ya kazma kürekle yol açılabilir.', [
    ['Yolu aç', 'Para gider, yardım gelir', o => { par(o, -3); arac(o, 'kara', 'topcu', 180); ist(o, 6); iv(o, 'GBR', 10); iv(o, 'USA', 10); return 'Yedi yüzden fazla viraj. Şoförler sayıyor.'; }],
    ['Fabrikaları içeri taşı', 'Ekonomi korunur', o => { buy(o, 4); par(o, -2); return 'Makineler nehir teknelerinde, ustalar yanında yürüyor.'; }],
    ['Yeni tümenler kur', 'Çok asker', o => { egit(o, 300); return 'Her köyden bir bölük, her bölükten bir şarkı.'; }]]],
  ural: ['10.7.1941', 'RUS', o => sv(o, 'DEU', 'RUS'), 'Fabrikayı sırtla', 'Batıdaki fabrikalar cepheye çok yakın. Mühendisler hepsini söküp Urallar\'a taşımayı öneriyor.', [
    ['Trenlere yükle', 'Ekonomi sarsılır, tank üretimi artar', o => { buy(o, -2); par(o, -3); arac(o, 'kara', 'tank', 900); return 'Çatısız fabrikada ilk tank yapıldı, üstüne kar yağıyordu.'; }],
    ['Yerinde çalışsın', 'Kısa vadede kazanç', o => { par(o, 5); ist(o, -4); return 'Bacalar tütüyor, ufukta da duman var.'; }]]],
  demir: ['20.3.1940', 'SWE', o => var_(o, 'DEU'), 'Demir cevheri', 'Kuzeydeki madenin müşterisi Almanya, Britanya satışı durdurmanı istiyor.', [
    ['Satmaya devam', 'Para gelir', o => { par(o, 9); iv(o, 'DEU', 15); iv(o, 'GBR', -14); return 'Trenler tarafsızca kuzeye gidiyor.'; }],
    ['Yarıya indir', 'Denge', o => { par(o, 3); iv(o, 'GBR', 4); return 'İki taraf da yarısından memnun değil, demek ki doğru oran.'; }],
    ['Kes', 'Britanya yaklaşır, Almanya kızar', o => { iv(o, 'GBR', 22); iv(o, 'DEU', -30); ist(o, 2); return 'Maden sustu, sınır devriyesi arttı.'; }]]]
}, 1985: {
  kaset: ['20.5.1985', '', baris, 'Walkman çağı', 'Gençlerin kulağında küçük kulaklıklar var. Yaşlılar bütün neslin sağır olduğunu düşünüyor.', [
    ['Yerli kasetçalar üret', 'Para gider, ekonomi büyür', o => { par(o, -2); buy(o, 2); return 'İlk yerli kasetçalar çıktı. Kaseti ara sıra yiyor ama sesi temiz.'; }],
    ['Devlet radyosuna pop koy', 'İstikrar artar', o => { ist(o, 5); return 'Haber bülteninden sonra synth solosu çaldı, spiker de mırıldandı.'; }],
    ['Gürültüyü yasakla', 'Yaşlılar sevinir, gençler küser', o => { ist(o, -3); egit(o, 6); return 'Gençler sokaktan çekildi. Yarısı can sıkıntısından orduya yazıldı.'; }]]],
  stinger: ['1.2.1986', 'USA', o => sv(o, 'RUS', 'AFG'), 'Omuzdan atılan kutu', 'Afgan dağlarındaki direnişçiler helikopterlerden yakınıyor. Depoda omuzdan atılan yeni füzeler var.', [
    ['Sandıkları yolla', 'Afganistan güçlenir, Moskova çok kızar', o => { const A = o.C[N(o, 'AFG')]; A.dst = .45; A.ordu += 20; par(o, -.3); iv(o, 'AFG', 15); iv(o, 'RUS', -14); o.kutEkle(5); return 'Katırlar yükü beğenmedi, pilotlar hiç beğenmedi.'; }],
    ['Yalnız ilaç ve battaniye', 'Direnişçiler biraz sevinir', o => { iv(o, 'AFG', 7); return 'Battaniyelerin etiketi özenle sökülmüş.'; }],
    ['Karışma', 'Moskova\'yla hava yumuşar', o => { iv(o, 'RUS', 8); o.kutEkle(-3); iv(o, 'AFG', -12); return 'Dosya kapandı, üstüne kahve fincanı kondu.'; }]]],
  santral: ['26.4.1986', 'RUS', () => true, 'Gece 01.23', 'Kiev\'in kuzeyindeki santralin dördüncü bloğu patladı. Rüzgâr kuzeybatıya esiyor ve İsveç telefon ediyor.', [
    ['Her şeyi dünyaya anlat', 'Para gider, dünya saygı duyar, içeride sarsıntı', o => { par(o, -6); ist(o, -5); for (const k of ['USA', 'DEU', 'FRA', 'GBR', 'SWE', 'FIN']) iv(o, k, 10); o.kutEkle(-6); return 'Yüz bin kişi otobüslerle taşındı. Yabancı doktorlar ilk uçakla geldi.'; }],
    ['Sessizce temizle', 'Daha az para, öğrenilince güven sarsılır', o => { par(o, -4); ist(o, -9); for (const k of ['SWE', 'FIN', 'DEU', 'POL']) iv(o, k, -12); return 'Kutlama yürüyüşü yapıldı, rüzgâr haberi herkesten önce yaydı.'; }]]],
  gemi: ['27.3.1987', 'TUR GRC', o => !sv(o, 'TUR', 'GRC') && var_(o, 'TUR', 'GRC'), 'Ege\'de bir araştırma gemisi', 'Petrol arayacak gemi tartışmalı sulara doğru yola çıktı. İki donanma da demir aldı.', [
    ['Gemiyi donanmayla yolla', 'İçeride alkış, karşı kıyıyla ilişki dibe iner', o => { ist(o, 7); iv(o, o.C[o.ben].k === 'TUR' ? 'GRC' : 'TUR', -30); return 'Bir gece boyunca iki donanma birbirinin ışıklarını saydı.'; }],
    ['Kendi sularında kalsın', 'Gerginlik düşer', o => { iv(o, o.C[o.ben].k === 'TUR' ? 'GRC' : 'TUR', 14); ist(o, -2); iv(o, 'USA', 8); return 'Gemi rotayı on derece kırdı, herkes nefes aldı.'; }],
    ['Kırmızı hat kur', 'Karşı başkentle doğrudan telefon', o => { iv(o, o.C[o.ben].k === 'TUR' ? 'GRC' : 'TUR', 22); par(o, -.3); return 'İlk aramada iki taraf da "siz kapatın" dedi.'; }]]],
  telsiz: ['28.5.1987', 'RUS', baris, 'Meydana inen küçük uçak', 'Genç bir pilot, kiralık pervaneli uçağıyla bütün radarların altından geçip başkentin meydanına indi.', [
    ['Radarları yenile', 'Hava savunman güçlenir', o => { par(o, -2); arac(o, 'kara', 'hss', 60); return 'Yeni radar serçeleri de görüyor. Nöbetçiler uyuyamıyor.'; }],
    ['Generalleri emekli et', 'Ordu küçülür, para artar', o => { ord(o, .96); par(o, 2); ist(o, 3); return 'Otuz general aynı gün balık tutmaya başladı.'; }],
    ['Pilotu çaya çağır', 'Dünya güler, gerginlik düşer', o => { o.kutEkle(-5); iv(o, 'DEU', 12); ist(o, -2); return 'Pilot çayı sevdi, iniş izni yine de yok.'; }]]],
  ates: ['20.8.1988', 'IRN IRQ', o => sv(o, 'IRN', 'IRQ'), 'Sekiz yıl sonra bir mektup', 'Arabulucular ateşkes metnini getirdi. Sınır başladığı yere dönecek, kimse kazandı denmeyecek.', [
    ['İmzala', 'Savaş biter, sınırlar eskisi gibi kalır', o => { const s = sv(o, 'IRN', 'IRQ'); if (s) { s.don = 0; o.baris(s, N(o, 'IRQ'), N(o, 'IRN'), []); } ist(o, 8); return 'Siperlerdeki askerler önce inanmadı, sonra şarkı söyledi.'; }],
    ['Savaş sürsün', 'Cephe yeniden hareketlenir', o => { const s = sv(o, 'IRN', 'IRQ'); if (s) s.don = 0; ist(o, -8); return 'Arabulucular metni katlayıp cebine koydu.'; }]]],
  kopru: ['15.2.1989', 'RUS', o => sv(o, 'RUS', 'AFG'), 'Köprünün öbür yakası', 'Kurmaylar Afganistan\'dan çekilme planını masaya koydu. Konvoylar bir haftada köprüyü geçebilir.', [
    ['Askeri eve getir', 'Savaş biter, dünya rahatlar', o => { const s = sv(o, 'RUS', 'AFG'); if (s) { s.don = 0; o.baris(s, N(o, 'AFG'), o.ben, []); } ist(o, 6); iv(o, 'USA', 14); iv(o, 'CHN', 14); iv(o, 'PAK', 14); o.kutEkle(-8); return 'Son konvoy köprüden geçti. Karşı yakada anneler bekliyordu.'; }],
    ['Kalmaya devam', 'Savaş sürer, halk yorulur', o => { const s = sv(o, 'RUS', 'AFG'); if (s) s.don = 0; ist(o, -9); return 'Dağlar aynı yerde, sabır azalıyor.'; }]]],
  duvar: ['9.11.1989', 'KOS', baris, 'Basın toplantısındaki soru', 'Sözcü "kapılar hemen açılıyor" dedi, oysa kâğıtta öyle yazmıyordu. Binlerce kişi duvara yürüyor.', [
    ['Kapıları aç', 'Batı\'yla aran düzelir, istikrar sarsılır', o => { ist(o, -14); iv(o, 'DEU', 70); iv(o, 'USA', 30); iv(o, 'RUS', -12); o.kutEkle(-12); o.ek.duvar = 1; o.yaz('Berlin Duvarı açıldı. Gece yarısı insanlar çekiçle geldi, sabaha hatıra taşı satılıyordu.', 'baris', [o.ben, N(o, 'DEU')]); return 'Sınır polisi önce şaşırdı, sonra çiçekleri vazoya koydu.'; }],
    ['"Yanlış anlaşıldı" de', 'Her şey eskisi gibi kalır, halk küser', o => { ist(o, -8); iv(o, 'DEU', -15); iv(o, 'RUS', 6); return 'Sözcünün mikrofonu o gece bozuldu.'; }],
    ['Sandık kur', 'Biraz para gider, halk yatışır', o => { par(o, -2); ist(o, 4); iv(o, 'DEU', 20); return 'Oy pusulası ilk kez iki satırdan uzun.'; }]]],
  tek: ['3.10.1990', 'DEU', o => baris(o) && o.ek.duvar && o.C[N(o, 'KOS')].parca && !o.savasta(N(o, 'KOS')).length && o.iliski(o.ben, N(o, 'KOS')) > 20, 'Gece yarısı tek bayrak', 'Doğu\'daki meclis oyladı: sana katılmak istiyorlar. Fatura uzun, şarkı hazır.', [
    ['Birleş', 'Doğu Almanya sana katılır, hazineye yük biner', o => { const E = N(o, 'KOS'), R = N(o, 'RUS'); if (o.muttefik(R, E)) o.ittifakBoz(R, E, 1); birles(o, o.ben, E, 'Almanya', 'İki Almanya gece yarısı tek ülke oldu. Havai fişekler iki yakadan birden atıldı.'); par(o, -8); return 'Trenler artık sınırda durmuyor, yalnızca alışkanlıktan yavaşlıyor.'; }],
    ['Ayrı ama kardeş kalalım', 'Doğu\'yla ittifak', o => { pakt(o, 'KOS'); iv(o, 'KOS', 25); ist(o, -3); return 'İki ülke, tek futbol takımı. Kaleci kavgası sürüyor.'; }]]],
  petrol: ['2.8.1990', 'IRQ', o => baris(o) && var_(o, 'KWT'), 'Güneydeki küçük komşu', 'Savaştan kalan borç kabarık ve alacaklıların başında Kuveyt var. Generaller haritada güneyi gösteriyor.', [
    ['Kuveyt\'e gir', 'Savaş çıkar, dünya karşına dizilir', o => { ac(o, 'KWT', 'petrol ve borç kavgasını bahane ederek'); return 'Tanklar çölde yol sormadan ilerliyor. Dünya telefon başında.'; }],
    ['Borcu masada konuş', 'Az para gelir, komşular yatışır', o => { par(o, 4); iv(o, 'KWT', 15); iv(o, 'SAU', 15); iv(o, 'USA', 10); return 'Borcun yarısı silindi, öbür yarısı hurmayla ödenecek.'; }]]],
  sirp: ['25.6.1991', 'SRB', baris, 'Altı parçalı masa', 'Slovenya, Hırvatistan ve Makedonya ayrılmak istiyor. Ortak ordu kimin emrini dinleyeceğini soruyor.', [
    ['Barışla ayrılsınlar', 'Üç yeni ülke kurulur, dünya saygı duyar', o => { const y = ayir(o, o.ben, [['SVN', 'Slovenya', 'si'], ['HRV', 'Hırvatistan', 'hr'], ['MKD', 'Makedonya', 'mk']]); for (const c of y) o.iliskiEkle(o.ben, c, 30); for (const k of ['DEU', 'ITA', 'AUT', 'USA']) iv(o, k, 15); return 'Ayrılık metni üç dilde imzalandı, tercümana gerek kalmadı.'; }],
    ['Yeni bir anayasa öner', 'Para gider, yarı yarıya tutar', o => { par(o, -5); if (o.sans() < .5) { ist(o, 4); return 'Herkes biraz mutsuz oldu, yani anlaşma adil.'; } ist(o, -16); return 'Masa dağıldı, sandalyeler paylaşılamadı.'; }],
    ['Orduyu yolla', 'Birlik korunur, istikrar çöker', o => { ist(o, -20); for (const k of ['DEU', 'USA', 'GBR', 'FRA', 'ITA', 'AUT']) iv(o, k, -22); return 'Yol kavşaklarında tanklar var. Kimse düğün yapmıyor.'; }]]],
  son: ['26.12.1991', 'RUS', o => baris(o) && (o.C[o.ben].istikrar < 62 || o.ek.varsB), 'Kulede hangi bayrak', 'On dört cumhuriyetin temsilcisi salonda. Kimi ayrılmak, kimi daha gevşek bir birlik istiyor.', [
    ['Serbest bırak', 'On dört yeni ülke kurulur, ülken küçülür ama rahatlar', o => { const y = ayir(o, o.ben, SSCB); o.C[o.ben].ad = 'Rusya'; o.C[o.ben].bayrak = 'ru'; ist(o, 12); for (const c of y) o.iliskiler.set(o.ik(c, o.ben), ['EST', 'LVA', 'LTU', 'GEO'].includes(o.C[c].k) ? -10 : 35); iv(o, 'USA', 30); o.yaz('Sovyetler Birliği dağıldı. On beş yeni elçilik binası aranıyor.', 'kriz', [o.ben, ...y]); return 'Bayrak akşam indi. Sabah kimse hangi marşı söyleyeceğini bilmiyordu.'; }],
    ['Yeni birlik antlaşması', 'Baltıklar ayrılır, öbürleri kalır', o => { const y = ayir(o, o.ben, SSCB.slice(0, 3)); ist(o, 2); par(o, -4); for (const c of y) o.iliskiler.set(o.ik(c, o.ben), -5); iv(o, 'USA', 12); return 'Antlaşmanın adı uzun, kısaltması daha da uzun.'; }],
    ['Kimse bir yere gitmiyor', 'Birlik korunur, istikrar çok düşer', o => { ist(o, -24); iv(o, 'USA', -18); iv(o, 'DEU', -15); return 'Salonun kapıları kapandı. İçeride çay servisi sürüyor.'; }]]]
} };
const gunu = (y, t) => { const [g, a, z] = t.split('.').map(Number); return Math.round((Date.UTC(z, a - 1, g) - Date.UTC(...CAG0[y])) / 864e5); }, L = {};
for (const y in K) L[y] = Object.entries(K[y]).map(([id, [t, u, k, b, m, s]]) => { const ad = 'th' + y + id; OLAYLAR[ad] = { a: 0, k: () => null, b, y: () => m, s }; return { ad, g: gunu(y, t), u: u ? u.split(' ') : null, k }; });
/** günü gelen kararı oyuncuya sorar; masada başka olay varsa on gün bekler */
export function kararBak(o) { const l = L[o.cag]; if (!l || o.ben < 0 || o.olay || !o.var(o.ben) || o.C[o.ben].usta >= 0) return; const kod = o.C[o.ben].k, T = o.ek.tk ||= []; for (const q of l) { const im = q.ad + kod; if (o.gun < q.g || o.gun > q.g + 10 || q.u && !q.u.includes(kod) || T.includes(im) || !q.k(o)) continue; T.push(im); o.olay = { id: q.ad, c: {}, g: o.gun }; o.bildir('olay'); return; } }
