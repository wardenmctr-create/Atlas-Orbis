// 1815 senaryosu: eski imparatorun Elba'dan dönüp Paris'e girdiği 20 Mart 1815'te başlar. Sayılar yaklaşıktır; sınırlar veri/1815.json dosyasından gelir (tools/6-1815.mjs).
// kod: ad, bayrak, bağlı olduğu ülke, nüfus (milyon), ekonomi (bugünkü milyar $ ölçeğinde), asker (bin), top, uçak, gemi, denizaltı. Küçük Alman ve İtalyan devletleri, bugünkü küçük ülkelerin kodlarını kullanır
export const TABLO15 = `FRA Fransa İmparatorluğu|fr||30|330|290|1100|0|60|0
GBR Britanya İmparatorluğu|gb||18.5|340|150|600|0|160|0
RUS Rusya İmparatorluğu|ru||44|340|520|2000|0|45|0
AUT Avusturya İmparatorluğu|h-habsburg||27|260|330|1100|0|6|0
DEU Prusya Krallığı|h-prussia||10.4|120|190|700|0|0|0
TUR Osmanlı İmparatorluğu|h-ottoman||19|190|210|700|0|24|0
ESP İspanya Krallığı|es||11|110|120|350|0|18|0
PRT Portekiz Krallığı|pt||3|32|45|120|0|10|0
NLD Birleşik Hollanda Krallığı|nl||5.5|85|42|160|0|16|0
SWE İsveç Krallığı|se||2.5|32|45|150|0|14|0
NOR Norveç Krallığı|no|SWE|.9|11|12|40|0|3|0
DNK Danimarka Krallığı|dk||1.6|22|26|90|0|2|0
CHE İsviçre Konfederasyonu|ch||1.7|22|25|60|0|0|0
LIE Bavyera Krallığı|h-bavaria||3.6|44|52|150|0|0|0
MCO Württemberg ve Baden|h-wurttemberg||2.4|28|28|80|0|0|0
AND Saksonya Krallığı|h-saxony||1.3|18|18|50|0|0|0
IMN Hannover Krallığı|h-hanover|GBR|1.4|16|20|50|0|0|0
LUX Hessen ve Kuzey Alman Beylikleri|h-hesse||1.8|20|18|40|0|0|0
ITA Sardinya Krallığı|h-savoy||4|40|32|90|0|3|0
SMR Toskana Büyük Dükalığı|h-tuscany||2.3|27|9|30|0|0|0
VAT Papalık Devleti|h-papal||2.5|24|8|24|0|0|0
MLT Napoli Krallığı|h-two-sicilies||6.6|58|62|130|0|6|0
POL Polonya Krallığı|pl|RUS|3.3|26|30|90|0|0|0
FIN Finlandiya Büyük Dükalığı|fi|RUS|1.1|9|6|20|0|0|0
SRB Sırbistan Paşalığı|rs|TUR|.45|3|7|10|0|0|0
MNE Karadağ|h-montenegro-kingdom||.1|.6|7|4|0|0|0
ROU Eflak ve Boğdan|ro|TUR|2.4|15|6|12|0|0|0
EGY Mısır Hidivliği|h-egypt-khedivate|TUR|4|30|32|80|0|3|0
LBY Trablusgarp|h-ottoman|TUR|.6|4|7|20|0|2|0
TUN Tunus Beyliği|h-tunis-beylik|TUR|1.1|8|10|30|0|3|0
DZA Cezayir Dayılığı|h-algiers|TUR|2.8|18|18|60|0|6|0
MAR Fas Sultanlığı|ma||3.5|22|28|40|0|2|0
SAU Necid Emirliği|h-nejd||1.4|4|24|8|0|0|0
ARE Sahil Emirlikleri|h-trucial||.15|1|5|4|0|3|0
OMN Umman ve Zanzibar|h-zanzibar||.9|7|10|24|0|8|0
YEM Yemen İmamlığı|ye||2.5|8|12|8|0|0|0
IRN İran (Kaçar)|h-persia||6.5|48|70|140|0|0|0
AFG Afganistan (Dürrani)|af||6|28|45|60|0|0|0
PAK Sih İmparatorluğu|h-sikh||6.5|44|48|120|0|0|0
MDV Maratha Konfederasyonu|h-maratha||38|180|95|300|0|0|0
IND Doğu Hindistan Şirketi|h-eic|GBR|120|560|190|500|0|12|0
LKA Seylan|gb|GBR|1.2|8|4|10|0|0|0
NPL Nepal Krallığı|np||3.6|14|24|30|0|0|0
BTN Bhutan|bt||.3|1|3|0|0|0|0
MMR Birmanya İmparatorluğu|mm||4.2|26|50|80|0|2|0
THA Siyam Krallığı|h-siam||4.6|30|42|90|0|2|0
KHM Kamboçya|kh|THA|1.2|6|6|10|0|0|0
VNM Vietnam İmparatorluğu|vn||7.6|44|68|150|0|8|0
MYS Malay Sultanlıkları|my||.6|5|8|12|0|0|0
BRN Brunei Sultanlığı|bn||.5|3|5|6|0|0|0
IDN Hollanda Doğu Hint Adaları|nl|NLD|17|78|20|50|0|5|0
CHN Büyük Çing İmparatorluğu|h-qing||372|1750|640|1300|0|18|0
KOR Joseon Krallığı|kr||10.5|56|52|80|0|4|0
JPN Japonya (Edo)|jp||30|190|150|120|0|0|0
KAZ Kazak Hanlığı|kz||2.2|9|36|4|0|0|0
UZB Buhara Emirliği|uz||2.4|12|24|20|0|0|0
TKM Hive Hanlığı|tm||.9|5|14|10|0|0|0
KGZ Hokand Hanlığı|kg||1.7|9|18|16|0|0|0
PHL Filipinler|es|ESP|2.2|12|7|24|0|2|0
USA Amerika Birleşik Devletleri|us||8.4|120|28|130|0|14|0
CAN Britanya Kuzey Amerikası|gb|GBR|.75|10|15|50|0|2|0
GRL Grönland|dk|DNK|.01|.1|.05|0|0|0|0
ISL İzlanda|dk|DNK|.05|.5|.05|0|0|0|0
MEX Yeni İspanya|es|ESP|6.3|62|48|120|0|1|0
GTM Guatemala Kaptanlığı|es|ESP|1.6|9|6|16|0|0|0
CUB Küba Kaptanlığı|es|ESP|.85|14|14|60|0|3|0
DOM Santo Domingo|es|ESP|.1|.8|2|6|0|0|0
HTI Haiti|ht||.55|6|18|30|0|0|0
JAM Britanya Batı Hint Adaları|gb|GBR|.9|16|10|40|0|3|0
COL Yeni Granada|es|ESP|2|16|14|36|0|0|0
VEN Venezuela Kaptanlığı|es|ESP|.75|9|13|30|0|0|0
PER Peru Genel Valiliği|es|ESP|2.4|22|20|50|0|1|0
CHL Şili Kaptanlığı|es|ESP|.8|8|7|20|0|0|0
ARG Birleşik La Plata Eyaletleri|ar||.55|9|15|36|0|1|0
URY Doğu Eyaleti|uy||.06|1|4|6|0|0|0
PRY Paraguay|py||.15|1.4|4|8|0|0|0
BRA Brezilya Krallığı|br|PRT|3.8|38|26|80|0|6|0
SUR Surinam|nl|NLD|.07|1.4|1|4|0|0|0
ETH Habeşistan|h-ethiopia-empire||6|14|32|6|0|0|0
SEN Fransız Senegali|fr|FRA|.9|2|2|4|0|0|0
GIN Futa Calon|h-generic-kingdom||1.3|3|7|0|0|0|0
SLE Sierra Leone Kolonisi|gb|GBR|.4|1|1|4|0|0|0
GMB Gambiya|gb|GBR|.1|.4|.3|0|0|0|0
GNB Portekiz Ginesi|pt|PRT|.2|.5|.5|2|0|0|0
MRT Trarza Emirliği|h-generic-tribal||.3|1|4|0|0|0|0
MLI Bambara Krallığı|h-generic-kingdom||1.6|4|11|0|0|0|0
BFA Mossi Krallıkları|h-generic-tribal||1.5|3|9|0|0|0|0
GHA Aşanti İmparatorluğu|h-generic-kingdom||2.4|9|32|4|0|0|0
BEN Dahomey Krallığı|h-generic-kingdom||.8|3|10|2|0|0|0
NGA Sokoto Halifeliği|h-generic-kingdom||11|28|44|2|0|0|0
CMR Kamerun Krallıkları|h-generic-tribal||1.5|3|6|0|0|0|0
TCD Bornu ve Vaday|h-generic-kingdom||2.6|6|16|0|0|0|0
SDN Sennar Sultanlığı|h-generic-kingdom||2.6|6|10|0|0|0|0
SDS Darfur Sultanlığı|h-generic-kingdom||1.2|3|8|0|0|0|0
SOM Somali Sultanlıkları|h-generic-tribal||1|2|6|0|0|0|0
KEN Masai Toprakları|h-generic-tribal||1.6|3|7|0|0|0|0
UGA Buganda Krallığı|h-generic-kingdom||1.8|4|12|0|0|0|0
RWA Ruanda ve Burundi|h-generic-kingdom||1.6|3|10|0|0|0|0
TZA Doğu Afrika Krallıkları|h-generic-tribal||2.6|5|9|0|0|0|0
COD Lunda İmparatorluğu|h-generic-kingdom||8|13|22|0|0|0|0
COG Loango Krallığı|h-generic-tribal||.6|1.5|4|0|0|0|0
AGO Portekiz Angolası|pt|PRT|2.3|4|4|10|0|0|0
MOZ Portekiz Mozambiki|pt|PRT|1.8|3|3|8|0|0|0
ZWE Rozvi Krallığı|h-generic-kingdom||.9|2|7|0|0|0|0
BWA Tsvana Beylikleri|h-generic-tribal||.15|.5|2|0|0|0|0
NAM Nama ve Herero Toprakları|h-generic-tribal||.15|.4|2|0|0|0|0
ZAF Kap Kolonisi|gb|GBR|.18|2|6|20|0|1|0
SWZ Zulu ve Komşu Krallıklar|h-generic-kingdom||1|3|16|0|0|0|0
MDG Merina Krallığı|h-merina||1.7|5|16|4|0|0|0
AUS Yeni Güney Galler|gb|GBR|.35|2|1.5|4|0|0|0
NZL Maori Kabileleri|h-generic-tribal||.1|.5|5|0|0|0|0
PNG Papua Kabileleri|h-generic-tribal||.9|1|4|0|0|0|0
UMI Hawaii Krallığı|h-hawaii||.14|.7|3|3|0|1|0`;
export const USTA15 = { NCL: '', VUT: '', SLB: '', WSM: '', TON: '', FJI: '', KIR: '', TUV: '', WLF: '', PYF: '', COK: '', NIU: '', NRU: '', MHL: 'ESP', FSM: 'ESP', PLW: 'ESP', GUM: 'ESP', MNP: 'ESP', GNQ: 'ESP', CPV: 'PRT', STP: 'PRT', ABW: 'NLD', CUW: 'NLD', SXM: 'NLD', VIR: 'DNK', BLM: 'SWE', MAF: 'FRA', COM: 'OMN', SPM: 'FRA' }, HUR15 = Object.keys(USTA15).filter(k => !USTA15[k]).join(' ') + ' BTN';
export const MIT15 = 'GBR RUS|GBR AUT|GBR DEU|RUS AUT|RUS DEU|AUT DEU|GBR NLD|GBR PRT|GBR SWE|AUT SMR|AUT VAT|AUT ITA|AUT LIE|AUT MCO|DEU LUX|KOR CHN|ARG URY';
export const ILG15 = 'FRA GBR -82|FRA DEU -84|FRA AUT -62|FRA RUS -60|FRA NLD -55|FRA ESP -58|FRA PRT -50|FRA SWE -42|FRA ITA -45|FRA LIE -12|FRA MCO -10|FRA AND 12|FRA LUX -12|FRA CHE -8|FRA MLT 42|FRA USA 22|FRA TUR 8|FRA DNK 5|MLT AUT -75|MLT VAT -40|MLT GBR -35|MLT SMR -35|MLT ITA -30|DEU AND -42|DEU AUT 30|DEU LIE -8|AUT TUR 2|RUS TUR -40|RUS IRN -32|RUS SWE 15|RUS FRA -60|GBR ESP 30|GBR USA -25|GBR TUR 12|GBR IRN 20|GBR NPL -60|GBR MDV -42|GBR MMR -18|GBR CHN -8|GBR HTI 5|GBR OMN 25|ESP ARG -72|ESP PRT 5|ESP USA -18|ESP HTI -15|PRT URY -32|PRT ARG -22|USA HTI -10|FRA HTI -55|TUR SAU -82|TUR IRN -18|TUR MNE -30|IRN AFG -25|AFG PAK -50|PAK MDV 5|MDV IND -42|MMR THA -62|THA VNM -18|VNM KOR 5|CHN KGZ -18|UZB KGZ -35|UZB TKM -35|UZB IRN -32|KAZ RUS 15|KAZ KGZ -25|JPN KOR 5|MAR ESP -12|SAU OMN -38|SAU ARE 28|SAU YEM -20|GHA BEN -15|NGA TCD -45|MLI NGA -15|SDN SDS -25|ETH SDN -15|DNK SWE -30|DNK GBR -25|DNK FRA 10|CHE AUT 12|PRY ARG -25|ARG PER -30'.replace('|FRA DNK 5', '').replace('|RUS FRA -60', '');
/** saldırıya uğrayana koşma olasılığı */
export const BAG15 = { NLD: { GBR: .97, DEU: .95, RUS: .7, AUT: .7 }, GBR: { DEU: .8, AUT: .7, RUS: .7, NLD: .9, PRT: .7 }, DEU: { GBR: .8, RUS: .85, AUT: .75, LUX: .7 }, AUT: { RUS: .75, DEU: .75, GBR: .6, LIE: .7, MCO: .6 }, RUS: { GBR: .5, DEU: .7, AUT: .6 }, PRT: { GBR: .95 }, ESP: { GBR: .06, PRT: .25 }, SWE: { GBR: .5, RUS: .2 }, ITA: { AUT: .9, GBR: .5 }, VAT: { AUT: .9 }, SMR: { AUT: .95 }, LIE: { AUT: .85 }, MCO: { AUT: .8 }, AND: { AUT: .3 }, LUX: { DEU: .85 }, CHE: { AUT: .5, FRA: .2 }, TUR: { GBR: .25 }, IRN: { GBR: .15 }, KOR: { CHN: .95 }, VNM: { CHN: .3 }, ARG: { URY: .5 }, URY: { ARG: .4 }, MLT: { FRA: .15 }, DNK: { RUS: .15 }, OMN: { GBR: .3 } };
export const AR15 = { zirh: ['Avcı piyadesi', 'Kara birliklerin %6 daha güçlü savaşır.'], lojistik: ['Menzil ve ikmal arabaları'], komuta: ['Kurmay okulu'], motor: ['Sıcak hava balonu', 'Gökyüzüne ilk adım. Şimdilik yalnız rüzgâr nereye isterse.'], suru: ['Congreve roketi', 'Gürültüsü isabetinden büyük bir silahın ilk denemeleri.'], kalkan: ['Sahra tabyaları', 'Surların ve siperlerin yeni usulü.'], govde: ['Bakır kaplı tekneler', 'Donanman %20 daha güçlü.'], amfibi: ['Düz tabanlı çıkarma kayıkları'], otomasyon: ['Buhar makineli dokuma'], enerji: ['Kömür ocakları'], tarim: ['Patates ve nöbetleşe ekim'], siber: ['Gizli mektup odası'], uydu: ['Optik telgraf ve gözcüler'] };
export const TAK15 = { GBR: ['ingiltere', 'britanya', 'ingilizler'], RUS: ['rusya', 'carlik'], TUR: ['osmanli', 'osmanli devleti'], DEU: ['prusya', 'almanya'], FRA: ['napolyon', 'bonapart', 'fransa', 'fransizlar'], CHN: ['cing', 'qing'], THA: ['siyam', 'tayland'], ETH: ['habesistan'], IRN: ['kacar'], MEX: ['yeni ispanya'], COL: ['yeni granada'], ARG: ['la plata'], NGA: ['sokoto'], GHA: ['asanti'], MMR: ['birmanya', 'burma'], KOR: ['kore', 'joseon'] };
export const TAKIL15 = { LIE: ['bavyera'], MCO: ['wurttemberg', 'baden'], AND: ['saksonya'], IMN: ['hannover'], LUX: ['hessen', 'kuzey alman beylikleri'], ITA: ['sardinya', 'piyemonte'], SMR: ['toskana'], VAT: ['papalik', 'papa'], MLT: ['napoli', 'sicilya'], MDV: ['maratha', 'marathalar'], PAK: ['sih', 'sihler', 'pencap'], IND: ['dogu hindistan sirketi', 'hindistan', 'sirket'], SAU: ['necid', 'suudi'], ARE: ['sahil emirlikleri'], JAM: ['bati hint adalari', 'jamaika'], GTM: ['guatemala'], SWZ: ['zulu', 'zulular'], UMI: ['hawaii'], URY: ['dogu eyaleti', 'uruguay'], TCD: ['bornu', 'vaday'], SDN: ['sennar'], SDS: ['darfur'], COD: ['lunda'], RWA: ['ruanda', 'burundi'], MLI: ['bambara'], BFA: ['mossi'], UZB: ['buhara'], TKM: ['hive'], KGZ: ['hokand'], KAZ: ['kazak', 'kazaklar'], IDN: ['dogu hint adalari', 'endonezya'], AUS: ['yeni guney galler', 'avustralya'] };
export const NOT15 = 'ÖNEMLİ: Bu oyun 1815 senaryosunda, 20 Mart 1815\'te başlıyor: eski imparator Elba\'dan dönüp Paris\'e girdi. Ülkeler o günün devletleridir (Osmanlı, Prusya, Avusturya İmparatorluğu, Napoli, Yeni İspanya gibi). Uçak, tank, tren, telefon, elektrik, internet, NATO, BM ve bugünün teknolojisi yoktur ve ağza alınmaz; haberler atlı ulakla ve yelkenliyle günler sonra gelir, ordular tüfek, süngü, süvari ve topla savaşır. Para tutarları oyunun bugünkü dolar ölçeğindedir. Gerçek kişilerin adını kullanma.';
const SIFIR = Date.UTC(1815, 2, 20), gn = t => { const [g, a, y] = t.split('.').map(Number); return Math.round((Date.UTC(y, a - 1, g) - SIFIR) / 864e5); };
/** orduların eğitimi */
const NIT = { FRA: 1.35, GBR: 1.3, DEU: 1.15, RUS: 1, AUT: 1, NLD: .9, TUR: .8, ESP: .8, MLT: .65, CHN: .6, JPN: .7, IND: 1.1, MDV: .8, PAK: 1.15, NPL: 1.25, EGY: 1.05, IRN: .75, SRB: 1.1, ARG: 1.1, USA: .95, HTI: 1.1, SWZ: .75 };
const acik = (o, a, b, g, ka, kb) => { const A = o.ix.get(a), B = o.ix.get(b); if (!o.C[A].parca || !o.C[B].parca) return; o.savaslar.push({ id: o.no++, A: [A], B: [B], g, kayipA: ka, kayipB: kb, teklif: 0, ic: '', saldirgan: A, kurban: B, bas: { [A]: o.C[A].ordu, [B]: o.C[B].ordu } }); };
const SEHIR = { 'Tel Aviv': 'Yafa', Tokyo: 'Edo', Oslo: 'Christiania', 'Ho Chi Minh Kenti': 'Saygon', Nursultan: 'Akmola', Jakarta: 'Batavia', Cakarta: 'Batavia', Kaliningrad: 'Königsberg', Volgograd: 'Çariçin', Donetsk: 'Azak bozkırı', Mumbai: 'Bombay', Chennai: 'Madras', Helsinki: 'Helsingfors', Bratislava: 'Pressburg', 'Gdańsk': 'Danzig', 'Wrocław': 'Breslau', 'Poznań': 'Posen', Szczecin: 'Stettin', Zagreb: 'Agram', Ljubljana: 'Laibach', Lviv: 'Lemberg', Podgorica: 'Cetinje', Dnipro: 'Yekaterinoslav', Harkiv: 'Harkov', Seul: 'Hanyang', 'İslamabad': 'Ravalpindi', 'Yeni Delhi': 'Delhi', Riyad: 'Diriye' };
/** zaten süren savaşlar: Napoli ile Avusturya, Nepal seferi, Necid seferi, La Plata'nın bağımsızlığı */
export function bas15(o) { const A = o.ek.sehAd ||= {}; o.h.meta.sehirler.forEach((s, i) => { const y = SEHIR[s.ad0 ?? s[0]]; if (y) A[i] = y; }); for (const k in NIT) o.C[o.ix.get(k)].teknik *= NIT[k]; acik(o, 'MLT', 'AUT', 0, 1, 1); acik(o, 'GBR', 'NPL', 0, 2, 3); acik(o, 'TUR', 'SAU', 0, 9, 11); acik(o, 'ARG', 'ESP', 0, 4, 6); }
const G = Object.fromEntries(Object.entries({ bas: '21.3.1815', ittifak: '25.3.1815', yanar: '11.4.1815', takovo: '23.4.1815', yuruyus: '12.5.1815', nepal: '4.3.1816', yazsiz: '5.6.1816', laplata: '9.7.1816', cezayir: '27.8.1816', sili: '12.2.1817', maratha: '5.11.1817', granada: '7.8.1819', rum: '25.3.1821', karakas: '24.6.1821', lima: '28.7.1821', meksika: '27.9.1821', brezilya: '7.9.1822' }).map(([k, v]) => [gn(v), k]));
/** yazılı akış: her adım ancak ülkeler oradaysa ve karar oyuncuya ait değilse kendiliğinden olur */
export function gun15(o, boy) {
  const k = G[o.gun]; if (!k) return; const i = k => o.ix.get(k), [F, B, R, A, D, N, T, S, E] = ['FRA', 'GBR', 'RUS', 'AUT', 'DEU', 'NLD', 'TUR', 'SRB', 'ESP'].map(i), sv = (a, b) => o.savas(a, b), var_ = a => o.var(a) && o.C[a].usta < 0, serbest = a => a !== o.ben && !o.C[a].oyuncu && var_(a), ac = (a, b, s) => serbest(a) && o.var(b) && !sv(a, b) && !o.muttefik(a, b) && o.savasAc(a, b, s);
  const kop = (c, m, ad, bayrak) => { const q = i(c), C = o.C[q]; if (!C.parca || C.usta !== E) return; C.usta = -1; if (ad) C.ad = ad; if (bayrak) C.bayrak = bayrak; C.ordu = Math.max(C.ordu, C.nufus / 1e6 * 7 + 6); C.teknik *= 1.15; o.iliskiEkle(q, E, -80); o.yaz(m, 'kriz', [q, E]); if (E !== o.ben || !sv(q, E)) o.savasAc(q, E, 'bağımsızlığını ilan ederek'); o.surum++; };
  const AKIS = {
    bas() { o.yaz('Eski imparator Elba\'dan kaçtı, tek kurşun atmadan Paris\'e girdi. Viyana\'daki balo yarıda kaldı.', 'kriz', [F]); },
    ittifak() { if (!var_(F)) return; o.yaz('Viyana\'da toplanan büyük devletler, Paris\'teki yönetimi tanımadıklarını ilan etti. Yedinci koalisyon kuruluyor.', 'kriz', [F, B, R, A, D]); for (const a of [B, D, A, R]) o.iliskiEkle(a, F, -8); },
    yanar() { o.yaz('Hint adalarında bir yanardağ patladı, sesi iki bin kilometre öteden duyuldu. Gökyüzü aylarca puslu kalacak.', 'olay', [i('IDN')]); },
    takovo() { const C = o.C[S]; if (!C.parca || C.usta !== T || o.ek.sirp) return; if (T === o.ben) { o.ek.sirp = 1; } C.usta = -1; C.ad = 'Sırbistan Prensliği'; C.ordu = Math.max(C.ordu, 16); o.iliskiEkle(S, T, -70); o.savasAc(S, T, 'Takovo\'da ayaklanarak'); },
    yuruyus() { if (!var_(F)) return; const u = o.ek.ko15 ? [B, D] : [B, D, A, R], ilk = u.find(a => a !== o.ben && var_(a) && !sv(a, F)); if (ilk === undefined) return; if (ac(ilk, F, 'Viyana kararını gerekçe göstererek')) { for (const a of [...u, N, i('LIE'), i('MCO'), i('LUX'), i('ITA')]) if (a !== ilk && !sv(a, F)) boy(a, ilk, F); const s = sv(ilk, F); if (s) s.buyuk = 1; } },
    nepal() { const P = i('NPL'), s = sv(B, P); if (!s || B === o.ben || P === o.ben) return; const l = []; for (let p = 0; p < o.h.n; p++) if (o.sahip[p] === P && o.h.ulke[p] === i('IND')) l.push(p); o.baris(s, B, P, l, 0); },
    yazsiz() { o.yaz('Haziranda kar yağdı. Avrupa ve Amerika\'da hasat çürüyor, buna "yazı olmayan yıl" diyorlar.', 'kriz', [B, F, i('USA')]); for (const k of ['GBR', 'FRA', 'DEU', 'CHE', 'LIE', 'MCO', 'LUX', 'USA', 'NLD', 'AUT']) { const C = o.C[i(k)]; if (C.parca && C.i !== o.ben) { C.istikrar -= 5; C.buyume -= .0006; } } },
    laplata() { const a = i('ARG'); if (var_(a)) { o.yaz('Tucumán\'da toplanan meclis, La Plata\'nın bağımsızlığını dünyaya duyurdu.', 'kriz', [a, E]); o.C[a].istikrar += 8; } },
    cezayir() { const Z = i('DZA'); if (o.C[Z].parca && !sv(B, T)) { o.yaz('Britanya ve Hollanda gemileri esirler için Cezayir limanını topa tuttu.', 'kriz', [B, N, Z]); o.C[Z].ordu *= .85; o.iliskiEkle(B, T, -10); } },
    sili() { kop('CHL', 'And Dağları\'nı aşan ordu Santiago\'ya girdi. Şili ayakta.', 'Şili', 'cl'); const C = i('CHL'), a = i('ARG'); if (sv(C, E) && var_(a) && a !== o.ben && !sv(a, E)) boy(a, C, E); },
    maratha() { ac(B, i('MDV'), 'Hindistan\'ın batısını şirketin korumasına almak için'); },
    granada() { kop('COL', 'Boyacá köprüsündeki zaferden sonra Yeni Granada bağımsızlığını ilan etti.', 'Gran Kolombiya', 'co'); },
    karakas() { kop('VEN', 'Carabobo ovasında İspanyol ordusu dağıldı, Karakas bağımsız.', 'Venezuela', 've'); },
    lima() { kop('PER', 'Lima meydanında bağımsızlık ilan edildi.', 'Peru', 'pe'); },
    meksika() { kop('MEX', 'Üç Garanti Ordusu Meksiko\'ya girdi. Yeni İspanya artık yok.', 'Meksika İmparatorluğu', 'mx'); const g = o.C[i('GTM')]; if (g.parca && g.usta === E) { g.usta = -1; g.ad = 'Orta Amerika Birleşik Eyaletleri'; } },
    brezilya() { const P = i('PRT'), C = o.C[i('BRA')]; if (!C.parca || C.usta !== P || P === o.ben) return; C.usta = -1; C.ad = 'Brezilya İmparatorluğu'; C.ordu = Math.max(C.ordu, 34); o.iliskiEkle(C.i, P, -45); o.yaz('Ipiranga kıyısında tek bir cümle duyuldu, Brezilya Portekiz\'den ayrıldı.', 'kriz', [C.i, P]); },
    rum() { const H = i('GRC'), C = o.C[H], l = []; if (!var_(T) || C.parca) return; for (let p = 0; p < o.h.n; p++) if (o.sahip[p] === T && o.h.ulke[p] === H && /Mora|Peloponez|Orta Yunanistan|Attik|Batı Yunanistan/.test(o.h.meta.iller[o.h.meta.il[p]])) l.push(p); if (!l.length) return; C.ad = 'Yunan Geçici Yönetimi'; C.bayrak = 'h-greece-cross'; C.usta = -1; C.eski = 1; o.ilhak(l, H); C.baskent = o.h.meta.sehirler.filter(s => o.sahip[s[5]] === H).sort((a, b) => b[3] - a[3])[0]?.[5] ?? l[0]; C.ordu = 24; C.teknik = 1; C.istikrar = 70; o.iliskiEkle(H, T, -90); o.iliskiEkle(R, H, 40); o.savasAc(H, T, 'Mora\'da ayaklanarak'); }
  }; AKIS[k]();
}
