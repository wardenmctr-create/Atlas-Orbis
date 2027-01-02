// Havadan sudan konuşma: ülkenin sofrası, takımı, günü ve huyu. Cevaplar o ülkenin kendi verilerinden kurulur.
import { ekli, bin, para, arasi, huy, dostDusman, plan } from './beyin.js'; import { riskHesabi } from './risk.js';
/** kod: yemek | içecek | spor | hayvan | müzik ve oyun | övündüğü yer */
const KUL = Object.fromEntries(`TUR kebap|çay|futbol|kangal|halay|Kapadokya
GRC musakka|uzo|basketbol|baykuş|sirtaki|Akropolis
AZE plov|çay|satranç|Karabağ atı|mugam|Alev Kuleleri
DEU sosis|bira|futbol|kartal|teknosu|Köln Katedrali
FRA soğan çorbası|şarap|bisiklet|horoz|akordeon|Eyfel Kulesi
GBR balık ve patates|sütlü çay|kriket|aslan|rock|Big Ben
ITA makarna|espresso|futbol|kurt|opera|Kolezyum
ESP paella|sangria|futbol|boğa|flamenko|Elhamra
PRT morina|porto şarabı|futbol|horoz|fado|Lizbon yokuşları
RUS borş|kvas|buz hokeyi|ayı|balalayka|Kızıl Meydan
UKR borş|kompot|boks|leylek|kopuz|Kiev Lavrası
POL pierogi|vişne likörü|voleybol|kartal|mazurka|Krakov meydanı
ROU sarmale|erik rakısı|jimnastik|vaşak|hora|Bran Kalesi
BGR banitsa|ayran|güreş|aslan|horo|Rila Manastırı
SRB çevap|erik rakısı|sutopu|kartal|trompet|Kalemegdan
HUN gulaş|tokay şarabı|sutopu|at|çardaş|Tuna kıyısı
AUT şnitzel|kahve|kayak|kartal|vals|Schönbrunn
CHE fondü|sıcak çikolata|kayak|inek|dağ borusu|Matterhorn
NLD ringa balığı|sütlü kahve|buz pateni|inek|org|yel değirmenleri
BEL midye|bira|bisiklet|aslan|caz|Brüksel meydanı
SWE köfte|kahve|buz hokeyi|geyik|pop|Stockholm adaları
NOR somon|kahve|kayak|geyik|keman|fiyortlar
FIN balık çorbası|kahve|buz hokeyi|ayı|metal|binlerce göl
DNK açık sandviç|bira|hentbol|kuğu|caz|Nyhavn
IRL patates yahnisi|siyah bira|rugbi|koyun|keman|Moher Kayalıkları
USA hamburger|buzlu kahve|beyzbol|kel kartal|caz|Büyük Kanyon
CAN poutine|akçaağaç şurubu|buz hokeyi|kunduz|folk|Niagara
MEX taco|kakao|güreş|kartal|mariachi|Chichén Itzá
BRA feijoada|kahve|futbol|papağan|samba|Rio sahili
ARG mangal|mate|futbol|at|tango|And Dağları
CHL empanada|şarap|tenis|kondor|cueca|Atacama
PER ceviche|mor mısır şerbeti|voleybol|lama|cajón|Machu Picchu
COL arepa|kahve|bisiklet|kondor|cumbia|kahve tepeleri
CUB pilav ve fasulye|şeker kamışı suyu|boks|papağan|son|Havana sahili
CHN ördek|yeşil çay|masa tenisi|panda|davul|Çin Seddi
JPN suşi|yeşil çay|sumo|turna|taiko davulu|Fuji Dağı
KOR kimçi|arpa çayı|tekvando|saksağan|pop|Gyeongbokgung
PRK soğuk erişte|arpa çayı|tekvando|uçan at|marş|Paektu Dağı
IND köri|sütlü baharatlı çay|kriket|kaplan|sitar|Tac Mahal
PAK biryani|sütlü çay|kriket|kar leoparı|kavvali|Lahor Kalesi
BGD pirinç ve balık|sütlü çay|kriket|kaplan|baul|Sundarbans
IDN nasi goreng|zencefil çayı|badminton|komodo ejderi|gamelan|Borobudur
VNM pho|buzlu kahve|futbol|manda|bambu flüt|Ha Long Koyu
THA acılı karides çorbası|buzlu çay|Tay boksu|fil|ksilofon|Bangkok tapınakları
IRN safranlı pilav|çay|güreş|leopar|tar|Persepolis
IRQ mezgufi balığı|limon çayı|futbol|ceylan|ud|Babil
SYR içli köfte|çay|futbol|şahin|ud|Palmira
LBN tabule|kahve|basketbol|sırtlan|dabke|Baalbek
ISR humus|nar suyu|basketbol|ibibik|klezmer|Masada
JOR mansaf|kahve|at yarışı|oriks|dabke|Petra
SAU kabsa|kahve|deve yarışı|deve|kılıç dansı|Medain Salih
ARE hurma ve pilav|kahve|deve yarışı|şahin|ud|Dubai kulesi
EGY koşari|hibisküs şerbeti|futbol|kedi|tef|piramitler
LBY bazin|yeşil çay|at yarışı|deve|tef|Leptis Magna
TUN kuskus|nane çayı|hentbol|tilki|malouf|Kartaca
DZA kuskus|nane çayı|futbol|çöl tilkisi|rai|Cezayir kasbahı
MAR tajin|nane çayı|futbol|aslan|gnava|Marakeş
ETH injera|kahve|uzun koşu|aslan|krar|Lalibela
KEN ugali|sütlü çay|uzun koşu|aslan|davul|Masai Mara
NGA jollof pilavı|palmiye şarabı|futbol|kartal|afrobeat|Lagos
ZAF mangal|rooibos çayı|rugbi|ceylan|koro|Masa Dağı
KAZ beşbarmak|kımız|boks|kar leoparı|dombra|bozkır
UZB plov|yeşil çay|kuraş|hüma kuşu|doira|Registan
KGZ beşbarmak|kımız|kökbörü|at|kopuz|Isık Göl
TKM pişme|yeşil çay|at yarışı|Ahal Teke atı|dutar|Derveze
GEO haçapuri|şarap|güreş|kurt|çok sesli türkü|Kazbek
ARM dolma|nar suyu|satranç|kartal|duduk|Garni
AFG mantı|yeşil çay|buzkaşi|kar leoparı|rubab|Bamyan
AUS mangal|kahve|kriket|kanguru|didgeridoo|Uluru
NZL kuzu|kahve|rugbi|kivi|haka|fiyortlar
MNG buharda koyun|tuzlu süt çayı|güreş|at|gırtlak müziği|bozkır
ALB byrek|kahve|futbol|kartal|çifteli|Berat`.split('\n').map(x => [x.slice(0, 3), x.slice(4).split('|')]));
const YEDEK = ['pilav', 'çay', 'futbol', 'at', 'davul', 'eski çarşı'], rast = l => l[Math.random() * l.length | 0], sayiH = (o, i, n) => { let h = n * 97 + 13; for (const c of o.C[i].k) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h % 1000 / 1000; };
/** huya göre cümle sonu; her zaman değil */
const KUYRUK = { 'resmî': ['Kayıtlara böyle geçebilir.', 'Bunu resmî görüş saymayın.'], 'şakacı': ['Tutanak tutan arkadaş kalemi bıraktı.'], 'tüccar': ['İhracatını da konuşuruz.', 'Sana özel fiyat olur.'], 'gururlu': ['Dünyada eşi yoktur.', 'Tartışmaya kapalıyız.'], 'suskun': [], 'babacan': ['Aç gelme ama, yolda acıkırsın.', 'Üşütme kendini, hava oynak.'], 'kuşkucu': ['Niye sordun?', 'Bunu kim sordurdu sana?'], 'açık': ['Gerçek bu.', 'Süslemeye gerek yok.'] };
/** eski çağda çağdaş müzik ve kuleler yerine yedekler */
export function kultur(o, i) { const q = KUL[o.C[i].k] || YEDEK; return !o.cag || o.cag === 1985 ? q : q.map((x, n) => /tekno|\bpop\b|\brock\b|metal|afrobeat|\brai\b|Dubai|basketbol|voleybol/i.test(x) || o.cag < 1900 && /caz|futbol|bisiklet|espresso|sutopu|hentbol|badminton|rugbi|hokey|kriket|beyzbol|Eyfel|Big Ben|tenisi/i.test(x) ? n === 2 ? 'at yarışı' : YEDEK[n] : x); }
const kulup = o => !o.cag || o.cag === 1985, tus = o => o.cag && o.cag < 1985 ? 'mektup' : 'mesaj';
/** o ülkenin günü: gerçek gündemden iki parça */
function gunu(o, i) {
  const c = o.C[i], S = o.savasta(i)[0], P = plan(o, i), g = o.gunluk.filter(x => x.kim[0] === i && o.gun - x.g < 25 && x.metin.length < 110).at(-1), a = [], b = [];
  if (S) a.push(`Sabah cepheden gelen haritalara baktım`, o.cag === 1815 ? 'Geceyi ulak bekleyerek geçirdim' : 'Geceyi telsiz başında geçirdim'); if (c.istikrar < 50) a.push('Sabah meydandaki kalabalığı dinledim, hepsi haklı'); if (c.para < 0) a.push('Bütün gün borç verecek adam aradım'); if (P?.tur === 'silahlan') a.push('Kışlada yeni gelenleri gezdim'); if (P?.tur === 'yakinlas' && P.u >= 0) a.push(`${ekli(o.C[P.u].ad, 'in')} elçisiyle üç saat oturdum`);
  a.push('Sabah bütçe toplantısı vardı, uyuyan iki bakan saydım', 'Bir köprü açtım, makas kesmedi', 'Öğlene kadar imza attım, elim hâlâ uyuşuk', 'Bir okula gittim, çocuklar benden zor soru sordu'); b.push(`akşam ${kultur(o, i)[0]} yiyip yattım`, 'gerisi evrak', `sonra da senin ${tus(o)} geldi`, `akşama ${kultur(o, i)[4]} dinledim, kafam dağıldı`);
  return [`${rast(a)}, ${rast(b)}.`, g ? `${g.metin} Onunla uğraştım.` : `${rast(a)}. Sen ne yaptın?`, `${rast(a)}, ${rast(b)}.`];
}
function savasMi(o, i) {
  const B = o.ben, v = o.iliski(i, B), { dus } = dostDusman(o, i), d = dus.find(x => x[0] !== B && x[1] < -30), W = o.savaslar.length, P = plan(o, i), g = o.cag && o.cag < 1985 ? 0 : o.kutG?.() || 0, l = [];
  if (P?.tur === 'savas' && P.u !== B) l.push(`Çıkacaksa ${o.C[P.u].ad} tarafından çıkar. Hazırlığımız tamam.`); if (d) l.push(`Bizim çevrede ateşe en yakın yer ${o.C[d[0]].ad} sınırı.`); l.push(W ? `Dünyada şu an ${W === 1 ? 'bir savaş' : W + ' savaş'} sürüyor. Bir sonrakini tahmin etmek zor değil, önlemek zor.` : 'Şu an dünyada tek kurşun atılmıyor. Böyle zamanlarda daha çok korkarım.'); if (g > 55) l.push(`Dünya gerginliği %${Math.round(g)}. Ben olsam sığınağın anahtarını bulurdum.`);
  if (v < -25) l.push(`Bizimle senin aranda mı? ${riskHesabi(o, B, i).sans > .5 ? 'Umarım çıkmaz, hazır değiliz desem inanmazsın.' : 'Çıkarsa pişman olan sen olursun.'}`); else if (v > 30) l.push('Bizden sana savaş gelmez, gerisini bilemem.'); return l;
}
/** [kalıp, (bağlam) => cümleler, ilişki etkisi] */
const KONU = [
  [/ne yapt(in|iniz)|gunun nasil|bugun ne|neler yaptin|napt(in|iniz)/, k => gunu(k.o, k.i)],
  [/ne (konusuyo|diyo)\w*duk|nerede kalmis|konu neydi/, k => { const e = k.ben.filter(q => q.m.length > 12).at(-2); return e ? [`"${e.m.slice(0, 70)}" yazmıştın. Oradan devam edelim.`, `Son ciddi lafın şuydu: "${e.m.slice(0, 70)}"`] : ['Daha konuya girmedik ki. Sen başlat.']; }],
  [/soz ver(mis|di|din)|sozun(u|uz|uzu)? ?(unut|nerede|noldu|ne oldu)/, k => { const a = arasi(k.o, k.i, k.B, 1)[0]; return [a ? `Aramızdaki son kayıt şu: "${a.metin}" Söz buysa arkasındayız.` : 'Defterde sana verilmiş bir söz görünmüyor. Ne demiştik, yaz da bakalım.', 'Hangi söz? Yazıya dökülmediyse hatırlatman gerekecek.']; }],
  [/savas (cik|olur|olacak|cikar|geliyor)|dunya savasi/, k => savasMi(k.o, k.i)],
  [/yemek|\bacikt|\bcay\b|kahve|kebap|baklava|sofra|mutfa/, k => k.v > 8 ? [`Bizde ${k.q[0]} olur, yanında ${k.q[1]}. Gel, bir tabak ayıralım.`, `${k.Q(0)} yemeden bu ülkeyi tanıdım deme.`, `Elçin geçen gün ${k.q[0]} yedi, üçüncü tabakta durdurduk.`, `Ben ${k.q[0]} derim, halk da öyle der. Yanına ${k.q[1]}.`] : [`${k.Q(0)} severiz ama sofraya dostlar oturur.`, `Bizde ${k.q[0]} meşhurdur. Tarifini vermeyiz, hele sana.`, `Mutfakta ${k.q[0]} var ama sana tabak koymadık daha.`]],
  [/sarki yarisma|yarismada? .*(oy|gul)|(oy|gul)(unu|u|leri\w*)? .*(ver|bize|bana)/, k => { const q = k.o.ek.srk, i = k.o.ek.srkS?.at(-1); if (!q && !i) return ['Yarışma mı? Bizim şarkı hazır, salon arıyoruz.', 'Daha başvuru açılmadı. Solistimiz her sabah balkonda prova yapıyor, komşular şikâyetçi.']; if (q && !q.bit) return q.S[k.i] ? [`Biz "${q.S[k.i][2]}" ile geliyoruz. Jürimize karışamam ama kulakları var.`, `"${q.S[k.i][2]}" aklından çıkmayacak. Bizim kabinede üç gündür kimse başka şey mırıldanmıyor.`] : ['Bu yıl katılmıyoruz, televizyonun başındayız.']; const V = q.oy?.find(x => x[0] === k.i), n = V ? V[1].indexOf(k.B) : -1; return n >= 0 ? [`Sana ${[5, 3, 2, 1][n]} gül verdik. Jürinin yarısı hâlâ mırıldanıyor.`] : V && q.S[k.B] ? ['Jüri bağımsız. Ben de duyunca şaşırdım, inan.'] : [`O geceyi ${k.o.C[i[1]].ad} kazandı, "${i[2]}" hâlâ kulağımda.`]; }],
  [/futbol|\bmac(i|in|lar|a|ta)?\b|takim|sampiyon|kupa|\bspor|olimpiyat/, k => { const s = k.q[2], S = k.o.ek.kup?.sam, l = [`Bizde ${s} konuşulunca meclis bile boşalır.`, `${k.Q(2)} deyince bir dururuz. Gerisi hobi.`]; if (!kulup(k.o)) return [`Bizim gençler ${s} ile uğraşır, askerler de bahis oynar.`, 'Spor mu? Dün süvariler yarıştı, at kazandı.']; const a = Math.round(k.o.kupaGuc(k.i)), b = Math.round(k.o.kupaGuc(k.B)); l.push(a > b ? `Bizim takım seninkini yener. Penaltılara kalırsa söz veremem.` : `Sizin takım iyi, kabul. Hakemi biz seçelim o zaman.`, `Kalecimiz ${k.v > 20 ? 'sana selam söyledi' : 'senin forvetleri rüyasında yakalamış'}.`); return l; }],
  [/\bkedi|\bkopek|hayvan|\bkus\b|\bat(in|iniz)? var/, k => [`Evde kedi var, sarayda ${k.q[3]}. İkisi de söz dinlemiyor.`, `Bizim hayvanımız ${k.q[3]}. Armada heybetli durur, yakından biraz şapşal.`, `Çalışma odasında bir kedi yaşıyor, bütün gizli belgelerin üstünde o yatıyor.`]],
  [/muzik|sarki|dans|konser|turku|calgi/, k => [`Şu an yan odada ${k.q[4]} çalıyor, duymuyor musun?`, `${k.Q(4)} başlayınca bakanlar bile oturamaz.`, `Bizim müzik ${k.q[4]}. Elçin bir gece denedi, ertesi gün topalladı.`]],
  [/tatil|gezmey|gezilecek|turist|ziyarete|nereyi gor/, k => [`Gelirsen ilk durak ${k.q[5]}. ${k.v > 8 ? 'Kapıda ben karşılarım.' : 'Vizeyi biraz bekletebiliriz.'}`, `${k.Q(5)} fotoğraflarda güzel, yerinde daha güzel.`, k.v > 8 ? 'Bu yaz heyet yerine aileni yolla, daha iyi anlaşırız.' : 'Turist ol gel, asker olma yeter.']],
  [/iyi geceler|uyku|uyuyaca|yatiyorum|ruya/, k => [`İyi geceler. Nöbetçiler bizde de uyanık.`, k.v < -20 ? 'Sen uyu. Biz bir gözümüz açık yatıyoruz.' : 'Uyu bakalım, dünya sabaha kadar yerinde durur.', `Gece lambası söndü. Yarın ilk ${tus(k.o)} senden gelsin.`]],
  [/gunaydin/, k => [`Günaydın. ${k.Q(1)} henüz gelmedi, yavaş konuş.`, 'Günaydın, gazeteyi görmeden iyi olduğunu söyleyemem.', 'Sana da. Sabahın ilk evrakı senden geldi.']],
  [/destekle(r|y|m)|yanimda (mi|ol|dur)|arkamda/, k => [k.o.muttefik(k.i, k.B) ? 'Yanındayız. İmza kurumadan unutacak değiliz.' : k.v > 30 ? 'Sözle evet, askerle ittifak olursa.' : k.v > -15 ? 'Neyi desteklediğimizi önce duyalım.' : 'Seni mi? Önce geçen yılları konuşalım.', k.v > 30 ? 'Konuşmalarda arkandayız. Konu savaşsa ayrıca oturalım.' : 'Destek karşılıklıdır. Sen bizi ne zaman destekledin?']],
  [/\bbm\b|\boy (ver|kullan)/, k => [k.v > 25 ? 'Elimiz senin için kalkar, öbür el cebimizde durur.' : 'Oyumuzu saat on ikiye kadar belli etmeyiz.', k.v > 25 ? 'Temsilcimize söyledik, doğru düğmeye basacak.' : 'Çekimser kalırız, en rahat koltuk orası.']],
  [/fikra|guldur|espri/, k => [`Üç ülke bir bara girmiş, ikisi ittifak kurmuş, üçüncüsü hesabı ödemiş. ${k.v > 20 ? 'Biz değiliz merak etme.' : 'Dikkat et, üçüncü sensin.'}`, `Bizim generale sormuşlar: "Plan ne?" O da haritayı ters çevirmiş, "Şimdi de onlar düşünsün" demiş.`, `İki elçi konuşuyormuş. Biri "Açık olayım" demiş. Öbürü korkudan istifa etmiş.`]],
  [/sikildi|canim sikk|moral\w* boz|uzgun|yoruldum|bunaldim/, k => [k.v > 8 ? `Gel ${k.q[5]} havası al, iki ${k.q[1]} içeriz, geçer.` : 'Koltuk böyledir, hepimizin canı sıkkın.', `${k.o.C[k.B].istikrar < 55 ? `İstikrarın %${Math.round(k.o.C[k.B].istikrar)}, benim de canım sıkılırdı.` : 'Halkın memnun görünüyor, biraz nefes al.'}`, 'Ben öyle zamanlarda haritayı kapatıp pencereyi açıyorum.']],
  [/tavsiye|ogut|akil ver|sence ne yap|ne yapmali/, k => { const b = k.o.C[k.B], l = []; if (b.para < 0) l.push('Önce kasayı düzelt. Parasız ordu yürür ama dönemez.'); if (b.vergi > 34) l.push(`Vergin %${Math.round(b.vergi)}. Biraz indir, halk nefes alsın.`); if (b.istikrar < 50) l.push('Sınırı bırak, içeriye bak. Halkın kaynıyor.'); const d = dostDusman(k.o, k.B).dus[0]; if (d && d[1] < -30) l.push(`${ekli(k.o.C[d[0]].ad, 'e')} dikkat et, aranızdaki hava hiç iyi değil.`); l.push('Dost sayını düşman sayından bir fazla tut. Hepsi bu.', 'Az konuş, çok ticaret yap.'); return l; }],
  [/(en (iyi|sevdigin|guclu)|favori) (ulke|lider|dost|muttefik)|kimi sev/, k => { const { dost } = dostDusman(k.o, k.i), d = dost[0]; return d && d[1] > 20 ? [d[0] === k.B ? 'Yüzüne söylemek olmaz ama sensin.' : `${o2(k, d[0])} derim. Zor günde ilk arayan onlar olur.`, d[0] === k.B ? 'Şu sıra sen. Şımarma.' : `Gönlümüz ${ekli(k.o.C[d[0]].ad, 'den')} yana. ${k.v > 20 ? 'Sen de fena değilsin.' : 'Sen listeye yeni girdin, sondan.'}`] : ['Kimseye fazla bağlanmıyoruz, ayrılığı zor oluyor.']; }],
  [/seni sev|seviyorum|\bask(im|imiz)?\b|evlen/, k => [k.v > 40 ? 'Biz de seni. Ama sınır kapısını yine de kilitleriz.' : 'Aşk ayrı, gümrük ayrı.', 'Bunu elçine yazdıralım mı, yoksa aramızda mı kalsın?', k.v < -10 ? 'Bu hafta sınırımıza asker yığmazsan inanırım.' : 'Kırmızı karanfili bekliyorum o zaman.'], 1],
  [/kac yas|dogum gun|yasin/, k => [`Yaşımızı saymayı ${300 + (sayiH(k.o, k.i, 3) * 900 | 0)} yılında bıraktık.`, 'Bayrağa göre genciz, dertlere göre ihtiyar.', 'Doğum günümüzde top atışı yapılır, korkma diye söylüyorum.']],
  [/uzayli|hayalet|ufo|sihir|falci|burc/, k => [`${!o1(k) ? 'Radarda' : 'Dürbünde'} bir şey gördük, elçin şemsiye açmış.`, 'Falcı dedi ki uzun boylu bir ülke para isteyecek. Senin boyun kaç?', 'O dosyayı açarsak ikimiz de uyuyamayız.']],
  [/(ulkem|turkiye|biz(im)?|bizi)\w* (hakkinda|nasil|sevi|begen)|hakkimda/, k => { const b = k.o.C[k.B]; return [`${bin(b.ordu)} askerin, ${para(b.gsyh)} ekonomin var. ${k.v > 20 ? 'Yanımızda olmana seviniyoruz.' : 'Karşımızda olmanı istemeyiz.'}`, k.v > 20 ? `${ekli(b.ad, 'den')} geleni geri çevirmeyiz.` : `${b.ad} deyince içeride iki kişi oflar, üç kişi dosya açar.`]; }],
  [/ne (is|ise) yara|neye yarar|ne ister(sin|siniz)|ne lazim/, k => [`Şu an en çok ${k.o.C[k.i].para < 0 ? 'paraya' : k.o.C[k.i].istikrar < 55 ? 'huzura' : 'sakin bir yıla'} ihtiyacımız var.`, k.v > 0 ? 'Bir ticaret anlaşması fena olmaz.' : 'Bir özürle başlayabilirsin.']],
  [/\b(okey|ok|peki|iyi|guzel|hmm+|hm|aynen|tabii?|dogru|haklisin)\b\W*$/, k => ['Güzel. Başka?', 'Sende sıra.', `İyi, ${k.q[1]} soğumadan bitirelim.`, 'Aynen.']]
];
const o1 = k => k.o.cag && k.o.cag < 1985, o2 = (k, j) => k.o.C[j].ad;
/** anlaşılmayan söz: kelimeyi geri okumadan, sorunun türüne ve ülkenin huyuna göre */
function genel(k) {
  const m = k.m, h = k.h; let l;
  if (/ne zaman|kac gun|ne vakit/.test(m)) l = ['Takvimde işaretli bir gün yok. Sen bir tarih ver, ona göre konuşalım.', 'Yakında desem inanma, acele etmiyoruz.', `${k.o.savasta(k.i).length ? 'Savaş bitmeden gün veremem.' : 'Bu mevsim zor, bir sonrakine bakarız.'}`];
  else if (/\bnere(de|ye|si|den)?\b/.test(m)) l = [`Bizde her yol ${ekli(k.q[5], 'e')} çıkar, orayı deneyelim.`, 'Haritanın başına geçince söylerim, burası dar.'];
  else if (/\bkim(i|in|e|ler)?\b/.test(m)) l = ['İsim verirsem yarın gazetede okurum.', `Bizim tarafta bu işe ben bakıyorum. Sizde kim bakıyor?`];
  else if (/neden|niye|nicin/.test(m)) l = ['Sebebi uzun, kısası şu: o gün öyle gerekti.', k.v < -8 ? 'Bunu bana değil, geçen yıllara sor.' : 'İçeride çok tartışıldı, böyle çıktı.'];
  else if (/\bnasil\b/.test(m)) l = ['Yavaş yavaş, kimseyi kızdırmadan.', 'Uzmanımız izinde, ben olsam önce küçüğünü denerdim.'];
  else if (/\bkac\b/.test(m)) l = ['Tam sayıyı masada söylerim, yazıya gelmez.', 'Az değil, çok da değil.'];
  else if (/\b(mi|mu|misin|musun|misiniz|musunuz|midir|mudur)\b/.test(m)) l = ['Evet ya da hayır demeden önce ne sorduğunu anlamam lazım. Biraz açar mısın?', 'Soruyu çözemedim, bir de başka türlü yaz.', 'Yanlış anlayıp söz vermiş olmayayım. Tam olarak neyi soruyorsun?'];
  else if (k.soru) l = ['Buna verecek bir cevabım yok, uydurmayayım.', 'Soruyu tam anlamadım. Biraz açar mısın?', 'Bunu bilmiyorum, açık konuşayım.'];
  else l = k.v < -20 ? ['Okudum. Niyetini arıyorum, bulamadım.', 'Bunu dosyaya koyduk, üstüne soru işareti çizdik.', 'Konuya gel istersen.'] : ['Okuyorum, anlat.', 'Tam anlamadım. Bizden istediğin bir şey mi var?', 'Burayı kaçırdım, biraz açar mısın?'];
  if (h === 'suskun') l = l.map(x => x.split('. ')[0].replace(/\.?$/, x.includes('?') && !x.includes('. ') ? '' : '.').replace(/\?\.$/, '?')); return l;
}
/** { m, d } ya da konu dışıysa null; son = 1 ise mutlaka cevap verir */
export function muhabbet(o, s, i, m, soru, sec, son = 0) {
  const q = kultur(o, i), B = o.ben, h = huy(o, i)[0], k = { o, i, B, m, soru, h, q, v: o.iliski(i, B), ben: s.m.filter(x => x.k < 0), Q: n => q[n][0].toLocaleUpperCase('tr') + q[n].slice(1) };
  const z = son ? null : KONU.find(x => x[0].test(m)); if (!z && !son) return null; let r = sec('m' + (z ? KONU.indexOf(z) : 'g'), z ? z[1](k) : genel(k)); if (z && /yemek|tatil|muzik/.test(z[0].source) && Math.random() < .25 && KUYRUK[h]?.length && !/\?$/.test(r)) r += ' ' + sec('ky' + h, KUYRUK[h]); return { m: r, d: z?.[2] || 0 };
}
