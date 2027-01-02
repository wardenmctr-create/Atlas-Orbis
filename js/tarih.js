import { sade, cag } from './komut.js'; import { ARASTIR } from './strateji.js'; import { BIRIM } from './kuvvet.js'; import { TABLO38, USTA38, HUR38, MIT38, ILG38, BAG38, AR38, TAK38, TAKIL38, NOT38, bas38, gun38 } from './cag38.js'; import { TABLO85, ORAN85, USTA85, MIT85, ILG85, BAG85, AR85, TAK85, TAKIL85, NOT85, bas85, gun85 } from './cag85.js'; import { TABLO20, USTA20, HUR20, MIT20, ILG20, BAG20, AR20, TAK20, TAKIL20, NOT20, bas20, gun20 } from './cag20.js'; import { TABLO15, USTA15, HUR15, MIT15, ILG15, BAG15, AR15, TAK15, TAKIL15, NOT15, bas15, gun15 } from './cag15.js';
// Çağlar: 1815 (cag15.js), 1914 ve 1938 (cag38.js). 1914 senaryosunun ülkeleri, orduları ve olay akışı. Sayılar yaklaşıktır; sınırlar veri/1914.json dosyasından gelir.
// kod: ad, bayrak, bağlı olduğu ülke, nüfus (milyon), ekonomi (bugünkü milyar $ ölçeğinde), asker (bin), topçu, uçak, gemi, denizaltı
const ac = m => m.split('\n').map(s => { const [a, b, u, ...n] = s.split('|'), i = a.indexOf(' '); return [a.slice(0, i), a.slice(i + 1), b, u, ...n.map(Number)]; }), ciftler = m => m.split('|').map(s => { const [a, b, v] = s.split(' '); return v === undefined ? [a, b] : [a, b, +v]; });
const U = ac(`RUS Rusya İmparatorluğu|ru||164|1850|1300|6500|240|50|25
DEU Alman İmparatorluğu|h-german-empire||67|1900|800|7000|230|85|28
AUT Avusturya-Macaristan|h-austria-hungary||52|800|450|2600|60|30|6
FRA Fransa|fr||40|1150|740|4500|140|60|50
GBR Britanya İmparatorluğu|gb||46|1800|250|1300|110|140|65
ITA İtalya Krallığı|h-italy-kingdom||36|760|290|2000|50|40|18
TUR Osmanlı İmparatorluğu|h-ottoman||21|190|230|1000|8|13|0
JPN Japon İmparatorluğu|jp||52|580|270|1200|12|45|13
USA Amerika Birleşik Devletleri|us||99|4100|100|700|20|60|30
CHN Çin Cumhuriyeti|h-roc-1912||430|1900|450|1000|4|8|0
SRB Sırbistan Krallığı|rs||4.5|38|90|420|3|0|0
MNE Karadağ Krallığı|h-montenegro-kingdom||.4|3|12|60|0|0|0
ALB Arnavutluk|al||.8|5|4|8|0|0|0
BGR Bulgaristan Krallığı|bg||4.8|52|85|700|5|1|0
ROU Romanya Krallığı|ro||7.7|100|95|700|8|2|0
GRC Yunanistan Krallığı|gr||4.8|58|60|350|4|10|2
BEL Belçika|be||7.6|256|60|340|12|0|0
NLD Hollanda|nl||6.2|200|40|300|4|12|7
LUX Lüksemburg|lu||.26|12|.5|0|0|0|0
CHE İsviçre|ch||3.9|130|35|300|3|0|0
ESP İspanya Krallığı|es||20|330|140|700|6|12|0
PRT Portekiz|pt||6|60|30|200|0|6|1
DNK Danimarka|dk||2.9|95|14|120|0|7|6
SWE İsveç|se||5.6|140|45|400|4|13|5
NOR Norveç|no||2.4|48|16|120|0|6|4
MEX Meksika|mx||15|200|60|200|4|1|0
BRA Brezilya|br||24|150|35|250|2|10|3
ARG Arjantin|ar||7.9|240|30|250|2|10|0
CHL Şili|cl||3.5|80|20|180|0|9|0
COL Kolombiya|co||5|48|8|40|0|0|0
PER Peru|pe||4.3|35|8|50|0|3|2
VEN Venezuela|ve||2.9|26|8|30|0|1|0
BOL Bolivya|bo||1.9|14|6|20|0|0|0
ECU Ekvador|ec||1.7|12|5|15|0|0|0
PRY Paraguay|py||.7|6|3|10|0|0|0
URY Uruguay|uy||1.2|30|7|40|0|1|0
CUB Küba|cu||2.4|50|6|30|0|1|0
IRN İran (Kaçar)|h-persia||10|75|14|40|0|0|0
AFG Afganistan Emirliği|af||5.5|24|40|80|0|0|0
ETH Habeşistan İmparatorluğu|h-ethiopia-empire||9|34|65|50|0|0|0
THA Siyam Krallığı|h-siam||8.5|55|26|100|2|2|0
NPL Nepal|np||5.6|18|25|30|0|0|0
KGZ Tibet|h-tibet||2|6|5|4|0|0|0
MNG Moğolistan|mn||.7|3|5|6|0|0|0
SAU Necid Emirliği|h-nejd||1.2|4|16|4|0|0|0
LBR Liberya|lr||1.3|4|2|2|0|0|0
IND Britanya Hindistanı|h-british-raj|GBR|315|1630|150|500|0|4|0
CAN Kanada|ca|GBR|7.9|280|8|80|0|2|2
AUS Avustralya|au|GBR|5|200|12|80|0|6|2
NZL Yeni Zelanda|nz|GBR|1.1|45|4|20|0|1|0
ZAF Güney Afrika Birliği|gb|GBR|7|75|10|40|0|0|0
EGY Mısır|h-egypt-khedivate|GBR|12|88|18|40|0|0|0
SDN İngiliz-Mısır Sudanı|gb|GBR|5|10|8|10|0|0|0
NGA Nijerya Kolonisi|gb|GBR|17|40|6|8|0|0|0
GHA Altın Kıyısı|gb|GBR|2.5|12|2|4|0|0|0
KEN Britanya Doğu Afrikası|gb|GBR|6|12|3|4|0|0|0
ZWE Rodezya|gb|GBR|4|9|2|4|0|0|0
MYS Malaya|gb|GBR|3|22|2|4|0|0|0
LKA Seylan|gb|GBR|4.2|32|2|4|0|0|0
DZA Cezayir|fr|FRA|5.6|52|45|60|0|0|0
TUN Tunus|tn|FRA|1.9|13|12|16|0|0|0
MAR Fas|ma|FRA|4.5|26|20|20|0|0|0
SEN Fransız Batı Afrikası|fr|FRA|11|24|14|12|0|0|0
COG Fransız Ekvator Afrikası|fr|FRA|3.5|7|6|6|0|0|0
VNM Fransız Hindiçini|fr|FRA|17|95|14|24|0|2|0
MDG Madagaskar|fr|FRA|3|12|4|6|0|0|0
TZA Alman Doğu Afrikası|h-german-empire|DEU|7.7|16|7|20|0|1|0
NAM Alman Güneybatı Afrikası|h-german-empire|DEU|.25|3|5|24|0|0|0
CMR Kamerun Kolonisi|h-german-empire|DEU|3|7|3|8|0|0|0
TGO Togo Kolonisi|h-german-empire|DEU|1|3|1|2|0|0|0
WSM Alman Samoası|h-german-empire|DEU|.04|.3|.1|0|0|0|0
COD Belçika Kongosu|h-belgian-congo|BEL|10|20|15|12|0|0|0
IDN Hollanda Doğu Hint Adaları|nl|NLD|50|360|36|80|0|6|0
SUR Surinam|nl|NLD|.1|1|.3|0|0|0|0
AGO Portekiz Angolası|pt|PRT|3|7|4|6|0|0|0
MOZ Portekiz Mozambiki|pt|PRT|3|7|4|6|0|0|0
GNB Portekiz Ginesi|pt|PRT|.3|1|1|0|0|0|0
LBY İtalyan Libyası|h-italy-kingdom|ITA|.9|6|30|40|2|0|0
ERI İtalyan Eritresi|h-italy-kingdom|ITA|.4|2|5|8|0|0|0
SOM İtalyan Somalisi|h-italy-kingdom|ITA|.4|1|3|4|0|0|0
KOR Kore|jp|JPN|16|115|20|30|0|0|0
TWN Formoza|jp|JPN|3.5|26|5|10|0|0|0
FIN Finlandiya Büyük Dükalığı|fi|RUS|3.1|48|5|10|0|0|0
ISL İzlanda|is|DNK|.09|2|.1|0|0|0|0
GRL Grönland|dk|DNK|.01|.2|.1|0|0|0|0
PHL Filipinler|us|USA|9.5|75|12|30|0|2|0
PRI Porto Riko|us|USA|1.1|10|1|0|0|0|0
CYP Kıbrıs|gb|GBR|.28|3|.5|0|0|0|0
PNG Yeni Gine|gb|GBR|.8|3|.5|0|0|0|0
KWT Kuveyt|gb|GBR|.04|.5|.3|0|0|0|0
QAT Katar|gb|GBR|.03|.3|.2|0|0|0|0
GNQ İspanyol Ginesi|es|ESP|.2|1|.3|0|0|0|0`);
const USTA = { NCL: 'FRA', WLF: 'FRA', PYF: 'FRA', DJI: 'FRA', COM: 'FRA', VUT: 'FRA', CPV: 'PRT', STP: 'PRT', MAC: 'PRT', ABW: 'NLD', CUW: 'NLD', SXM: 'NLD', FRO: 'DNK', VIR: 'DNK', ALD: 'RUS', ASM: 'USA', GUM: 'USA', MNP: 'DEU', PLW: 'DEU', FSM: 'DEU', MHL: 'DEU', NRU: 'DEU', USG: 'USA', UMI: 'USA' }, HUR = new Set('DOM HTI NIC CRI PAN GTM HND SLV BTN'.split(' '));
const MIT = 'FRA RUS|FRA GBR|GBR RUS|RUS SRB|SRB MNE|DEU AUT|GBR JPN|GBR PRT|GBR BEL|SRB GRC'.split('|').map(s => s.split(' '));
const ILG = 'AUT SRB -82|DEU FRA -72|RUS TUR -58|GRC TUR -48|BGR SRB -60|BGR GRC -48|BGR ROU -42|BGR TUR -15|AUT RUS -52|DEU RUS -42|DEU GBR -38|AUT FRA -30|AUT GBR -12|ITA AUT -28|ITA TUR -38|ITA DEU 15|DEU TUR 46|AUT TUR 30|AUT BGR 32|DEU BGR 28|GBR TUR -12|FRA TUR -5|CHN JPN -35|RUS JPN -10|USA MEX -40|USA GBR 30|USA FRA 30|ROU AUT -8|ROU DEU 20|ROU RUS 8|ALB SRB -45|ALB GRC -35|ALB MNE -35|MNE AUT -45|MNE RUS 50|DEU BEL -12|DEU LUX 5|FRA BEL 45|FRA ITA 5|GBR ITA 15|TUR SAU -25|CHL PER -35|BOL CHL -30|KGZ CHN -35|MNG CHN -35|MNG RUS 40|IRN RUS -25|IRN TUR 0|ETH ITA -30|SWE DEU 30|SWE RUS -25|ESP FRA 15|ARG CHL -10|GRC GBR 30|GRC FRA 25'.split('|').map(s => { const [a, b, v] = s.split(' '); return [a, b, +v]; });
/** saldırıya uğrayana koşma olasılığı */
export const BAG14 = { SRB: { RUS: .97, MNE: .95, FRA: .35, GRC: .25 }, MNE: { SRB: .9, RUS: .6 }, RUS: { FRA: .95, GBR: .5, SRB: .9 }, FRA: { RUS: .95, GBR: .8, BEL: .15 }, GBR: { FRA: .8, RUS: .6, JPN: .6, PRT: .35 }, BEL: { GBR: .97, FRA: .9 }, AUT: { DEU: .97, TUR: .2, BGR: .25 }, DEU: { AUT: .95, TUR: .35, BGR: .2 }, TUR: { DEU: .7, AUT: .5 }, LUX: { FRA: .4 }, PRT: { GBR: .8 }, GRC: { GBR: .35, FRA: .35, SRB: .3 }, JPN: { GBR: .6 }, ROU: { RUS: .3 }, MEX: {}, CUB: { USA: .9 }, PAN: { USA: .95 } };
/** araştırmaların 1914'teki karşılığı: ad ve etki yazısı */
export const AR14 = { zirh: ['Siper harbi', 'Kara birliklerin %6 daha güçlü savaşır.'], komuta: ['Telsizli karargâh'], motor: ['Makineli tüfekli uçak', 'Uçakların %20 daha etkili.'], suru: ['Zeplin filosu', 'Keşif ve bombardıman için hazırlık.'], kalkan: ['Uçaksavar topu', 'Daha çok düşman uçağı düşürürsün.'], govde: ['Dretnot zırhı'], otomasyon: ['Yürüyen bant'], enerji: ['Elektrikli fabrikalar'], tarim: ['Yapay gübre'], siber: ['Şifre odası'], uydu: ['Keşif balonları'] };
const TAK14 = { TUR: ['osmanli', 'osmanli devleti'], AUT: ['avusturya macaristan', 'macaristan'], IND: ['hindistan'], THA: ['siyam'], ETH: ['habesistan'], IRN: ['kacar'], RUS: ['carlik'], DEU: ['almanlar'] }, TAKIL = { KGZ: ['tibet'], SAU: ['necid'] };
const AR0 = JSON.stringify(ARASTIR), BR0 = Object.fromEntries(Object.entries(BIRIM).map(([k, b]) => [k, [b.ad, b.kisa]]));
/** çağa göre araştırma ve araç adları; yeni oyun ve yüklenen kayıt için */
const CAG = { 1914: { U, USTA, HUR, MIT, ILG, BAG: BAG14, AR: AR14, TAK: TAK14, TAKIL, TZ: ['KGZ', 'SAU', 'TZA', 'SEN', 'COG', 'IND'], BAS: [['TUR', /^İstanbul/], ['RUS', /petersburg/i], ['IND', /^Kalküta/]] }, 1815: { U: ac(TABLO15), USTA: USTA15, HUR: new Set(HUR15.split(' ')), MIT: ciftler(MIT15), ILG: ciftler(ILG15), BAG: BAG15, AR: AR15, TAK: TAK15, TAKIL: TAKIL15, TZ: Object.keys(TAKIL15), BAS: [['TUR', /^İstanbul/], ['RUS', /petersburg/i], ['IND', /^Kalküta/], ['AUT', /^Viyana/], ['DEU', /^Berlin/], ['BRA', /^Rio de Janeiro/], ['CHN', /^Pekin/], ['JPN', /^Tokyo/], ['USA', /^Washington/], ['NLD', /^Amsterdam/], ['ITA', /^Torino/], ['MLT', /^Napoli/], ['MDV', /^Pune/], ['PAK', /^Lahor/], ['IRN', /^Tahran/], ['OMN', /^Maskat/], ['MAR', /^Fes/], ['NGA', /^Sokoto/], ['LIE', /^Münih/], ['COL', /^Bogotá/], ['POL', /^Varşova/], ['PRT', /^Lizbon/], ['ESP', /^Madrid/]] }, 1920: { U: ac(TABLO20), USTA: USTA20, HUR: new Set(HUR20.split(' ')), MIT: ciftler(MIT20), ILG: ciftler(ILG20), BAG: BAG20, AR: AR20, TAK: TAK20, TAKIL: TAKIL20, TZ: Object.keys(TAKIL20), BAS: [['TUR', /^Ankara/], ['CYN', /^İstanbul/], ['SYR', /^Şam/], ['RUS', /^Moskova/], ['KOS', /^Mekke/], ['SAU', /^Riyad/], ['CHN', /^Pekin/], ['IND', /^Yeni Delhi|^Delhi/], ['AUS', /^Melbourne/]] }, 1938: { U: ac(TABLO38), USTA: USTA38, HUR: new Set(HUR38.split(' ')), MIT: ciftler(MIT38), ILG: ciftler(ILG38), BAG: BAG38, AR: AR38, TAK: TAK38, TAKIL: TAKIL38, TZ: ['KGZ', 'PRK', 'SEN', 'COG', 'ARE', 'ISR', 'IND'], BAS: [['CHN', /^Çongçing|^Chongqing/], ['IND', /^Yeni Delhi|^Delhi/]] }, 1985: { U: ac(TABLO85), USTA: USTA85, ORAN: ORAN85, HUR: new Set(), MIT: ciftler(MIT85), ILG: ciftler(ILG85), BAG: BAG85, AR: AR85, TAK: TAK85, TAKIL: TAKIL85, TZ: Object.keys(TAKIL85), BAS: [['DEU', /^Bonn/], ['KOS', /^Berlin/], ['SDS', /^Aden/], ['AFG', /^Gazni|^Bamyan/], ['RUS', /^Moskova/], ['SRB', /^Belgrad/]] } };
export const cagi = o => CAG[o.cag] || CAG[1914], CAG0 = { 1815: [1815, 2, 20], 1914: [1914, 5, 27], 1920: [1920, 7, 10], 1938: [1938, 10, 14], 1985: [1985, 2, 11] };
/** bir ülkenin çağındaki gücü ve adı; yeni oyun ve yüklenen kayıt için */
export function cagKur(o) {
  Object.assign(ARASTIR, JSON.parse(AR0)); for (const k in BR0) [BIRIM[k].ad, BIRIM[k].kisa] = BR0[k]; cag.not = ''; cag.yil = o.cag || 0; if (!o.cag) return;
  const AR = cagi(o).AR; for (const k in AR) { ARASTIR[k][0] = AR[k][0]; if (AR[k][1]) ARASTIR[k][5] = AR[k][1]; }
  if (o.cag === 1985) { BIRIM.fuze.ad = 'Orta menzilli füze'; cag.not = NOT85; return; }
  if (o.cag === 1920) { BIRIM.ucak.ad = 'Çift kanatlı uçak'; BIRIM.ucak.kisa = 'uçak'; BIRIM.topcu.ad = 'Top'; BIRIM.gemi.ad = 'Zırhlı ve kruvazör'; BIRIM.tank.ad = 'Hafif tank'; cag.not = NOT20; return; }
  if (o.cag === 1938) { BIRIM.ucak.ad = 'Pervaneli savaş uçağı'; BIRIM.hss.ad = 'Uçaksavar topu'; BIRIM.hss.kisa = 'uçaksavar bataryası'; cag.not = NOT38; return; }
  if (o.cag === 1815) { BIRIM.topcu.ad = 'Sahra topu'; BIRIM.gemi.ad = 'Yelkenli savaş gemisi'; BIRIM.gemi.kisa = 'kalyon'; cag.not = NOT15; return; }
  BIRIM.ucak.ad = 'Çift kanatlı uçak'; BIRIM.ucak.kisa = 'uçak'; BIRIM.topcu.ad = 'Top'; BIRIM.gemi.ad = 'Zırhlı ve kruvazör';
  cag.not = 'ÖNEMLİ: Bu oyun 1914 senaryosunda, Haziran 1914\'te başlıyor. Ülkeler o günün devletleridir (Osmanlı, Avusturya-Macaristan, Alman İmparatorluğu gibi). Bugünün teknolojisi, kurumları ve ülkeleri (NATO, AB, internet, nükleer silah, füze, SİHA) yoktur ve ağza alınmaz; haberler telgrafla, yolculuk trenle ve gemiyle olur. Para tutarları oyunun bugünkü dolar ölçeğindedir. Gerçek kişilerin adını kullanma.';
}
/** Oyun kurulurken çağrılır: sahipleri, nüfusu, ekonomiyi ve orduları 1914'e çevirir */
export function caga(o, d) {
  const { U, USTA, HUR, TAK, TAKIL, TZ, BAS, ORAN } = cagi(o), h = o.h, ix = o.ix, R = d.sahip; let p = 0; for (let i = 0; i < R.length; i += 2) for (let k = 0, c = ix.get(d.kod[R[i]]); k < R[i + 1]; k++) o.sahip[p++] = c; o.hakim.set(o.sahip); o.asil.set(o.sahip);
  const T = new Map(U.map(u => [ix.get(u[0]), u])), n = o.C.length, N = new Float64Array(n), E = new Float64Array(n); for (let q = 0; q < h.n; q++) { const c = o.sahip[q]; N[c] += h.nufus[q]; E[c] += o.eko[q]; }
  for (let q = 0; q < h.n; q++) { const c = o.sahip[q], t = T.get(c), y = h.nufus[q]; if (t) { const pay = N[c] ? y / N[c] : 0; h.nufus[q] = t[4] * 1e6 * pay; o.eko[q] = t[5] * (.75 * pay + .25 * (E[c] ? o.eko[q] / E[c] : pay)); } else if (ORAN) { h.nufus[q] = y * ORAN[0]; o.eko[q] *= ORAN[1]; } else { h.nufus[q] = y * .2; o.eko[q] = y * .2 / 1e6 * 4; } }
  const en = new Map(); for (const s of h.meta.sehirler) { const c = o.sahip[s[5]], e = en.get(c); if (!e || s[3] > e[3]) en.set(c, s); }
  for (const c of o.C) { const t = T.get(c.i); c.eski = 1; if (ORAN && c.usta >= 0) c.usta = o.sahip.includes(c.usta) ? c.usta : -1; if (t) { if (!TZ.includes(c.k)) c.tak = [sade(c.ad), ...(TAK[c.k] || [])]; c.ad = t[1]; c.bayrak = t[2]; c.usta = t[3] ? ix.get(t[3]) : -1; if (TAKIL[c.k]) c.tak = TAKIL[c.k]; c.t14 = t.slice(6); } else if (ORAN) { if (USTA[c.k] !== undefined) c.usta = ix.get(USTA[c.k]) ?? -1; } else if (!HUR.has(c.k)) { const u = USTA[c.k] || 'GBR'; c.usta = ix.get(u); c.bayrak = T.get(c.usta)[2]; } if (c.i === c.usta) c.usta = -1; if (c.baskent < 0 || o.sahip[c.baskent] !== c.i) c.baskent = en.get(c.i)?.[5] ?? -1; }
  for (const [k, r] of BAS) { const s = h.meta.sehirler.filter(s => r.test(s[0]) && o.sahip[s[5]] === ix.get(k)).sort((a, b) => b[3] - a[3])[0]; if (s) o.C[ix.get(k)].baskent = s[5]; }
}
/** ordular ve ilişkiler: ozetle() sonrası */
export function cagOrdu(o) {
  for (const c of o.C) { const t = c.t14, b = Math.pow(c.nufus / 1e6, .62) * 8 || 1; if (t || o.cag !== 1985) c.ordu = t ? t[0] : Math.min(4, c.nufus / 1e6 * 1.5); c.guc = c.ordu / b; c.donanma = c.kiyi && t ? (t[3] + t[4]) * 3 : 0; c.rezerv = c.nufus / 1000 * .014; }
  const { MIT, ILG } = cagi(o), i = k => o.ix.get(k); for (const [a, b] of MIT) o.ittifakKur(i(a), i(b), 1); for (const [a, b, v] of ILG) o.iliskiler.set(o.ik(i(a), i(b)), v); if (o.cag === 1938) bas38(o); if (o.cag === 1815) bas15(o); if (o.cag === 1920) bas20(o); if (o.cag === 1985) bas85(o);
}
/** 1914 yazının akışı; oyuncunun ülkesi kendi kararını verir */
export function cagGunu(o) {
  const g = o.gun, i = k => o.ix.get(k), A = i('AUT'), S = i('SRB'), D = i('DEU'), F = i('FRA'), R = i('RUS'), B = i('BEL'), G = i('GBR'), T = i('TUR'), J = i('JPN'), I = i('ITA'), sv = (a, b) => o.savas(a, b), serbest = a => a !== o.ben && o.var(a) && o.C[a].usta < 0, boy = (a, y, k) => { if (!o.var(a) || o.C[a].usta >= 0) return; if (a !== o.ben) { if (k !== undefined && o.muttefik(a, k)) o.ittifakBoz(a, k, 1); return o.katil(a, y, k); } const s = o.savas(y, k); if (!s || o.taraf(a, s) || a === I && o.ek.tk?.some(x => x === 'th1914cagriITA' || x === 'th1938romaITA') || o.savasta(a).length || o.teklifler.some(t => t.savas === s.id)) return; o.teklifler.push({ tur: 'cagri', kimden: y, savas: s.id, g, ic: o.muttefik(a, k) ? 1 : 0 }); o.bildir('teklif'); };
  if (o.cag === 1985) return gun85(o, boy); if (o.cag === 1938) return gun38(o, boy); if (o.cag === 1920) return gun20(o, boy); if (o.cag === 1815) return gun15(o, boy);
  if (g === 1) o.yaz('Saraybosna\'da Avusturya-Macaristan veliahtı suikastla öldürüldü. Viyana, Sırbistan\'ı suçluyor.', 'kriz', [A, S]);
  if (g === 25 && o.var(A) && o.var(S)) o.yaz('Viyana, Belgrad\'a 48 saatlik ültimatom verdi.', 'kriz', [A, S]);
  if (g === 30 && serbest(A) && o.var(S) && !sv(A, S)) o.savasAc(A, S, 'Saraybosna suikastını gerekçe göstererek');
  // saldıranın müttefiki de savaşa katılır
  if (g === 35) { const k = sv(A, R) ? R : sv(A, F) ? F : S; if (sv(A, k) && !sv(D, k)) boy(D, A, k); } if (g === 38 && serbest(D) && sv(D, R) && !sv(D, F) && o.var(F)) o.savasAc(D, F, 'seferberliği gerekçe göstererek');
  if (g === 40 && serbest(D) && sv(D, F) && o.var(B) && !sv(D, B) && B !== o.ben) o.savasAc(D, B, 'Paris yolunu açmak için');
  if (g === 42 && !sv(G, D) && o.var(D) && (sv(D, B) || sv(D, F))) boy(G, sv(D, B) ? B : F, D);
  if (g === 56 && sv(G, D) && !sv(J, D)) boy(J, G, D);
  if (g === 124 && sv(D, R) && !sv(T, R)) boy(T, D, R);
  if (g === 60 || g === 126) for (const s of o.savaslar) if (s.g >= 30 && [A, D, F, R].some(x => o.taraf(x, s))) s.buyuk = 1;
  if (g === 300 && sv(A, R) && !sv(i('ITA'), A)) boy(i('ITA'), R, A);
  if (g === 470 && o.var(S) && sv(A, S)) boy(i('BGR'), A, S); if (g === 790 && sv(A, R)) boy(i('ROU'), R, A);
  if (g === 1013 && sv(D, F)) boy(i('USA'), F, D);
  if (g === 808) { o.yaz('Cephede yeni bir silah görüldü: tank. Artık herkes üretebilir.', 'kriz', [G]); }
}
