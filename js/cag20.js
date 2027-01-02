// 1920 senaryosu: 10 Ağustos 1920'de, Sevr'in imzalandığı gün başlar. Sayılar yaklaşıktır; sınırlar veri/1920.json dosyasından gelir. CYN kodu İstanbul hükûmeti, KOS kodu Hicaz'dır.
import { TABLO38, USTA38 } from './cag38.js';
// kod: ad, bayrak, bağlı olduğu ülke, nüfus (milyon), ekonomi (bugünkü milyar $ ölçeğinde), asker (bin), topçu, uçak, gemi, denizaltı, tank. Burada olmayanlar 1938 tablosundan küçültülür.
const T = `TUR Ankara Hükûmeti|tr||11.4|72|134|210|9|0|0|0
GRC Yunanistan Krallığı|gr||5.1|84|200|430|75|14|2|0
CYN Osmanlı Devleti|h-ottoman|GBR|1.9|15|9|20|0|4|0|0
ARM Ermenistan|am||1.2|4|27|60|2|0|0|0
GEO Gürcistan|ge||2.6|10|24|60|3|0|0|0
KOS Hicaz Krallığı|z-ok-14232b-1f7a4d-f4f1e6-yok-b3202a||.85|3|9|8|0|0|0|0
SAU Necid Sultanlığı|h-nejd||1.6|3|14|4|0|0|0|0
SYR Suriye ve Kilikya Mandası|fr|FRA|3.1|22|48|110|30|0|0|12
LBN Büyük Lübnan|lb|FRA|.65|7|4|8|0|0|0|0
IRQ Irak Mandası|gb|GBR|2.8|15|46|90|40|0|0|0
ISR Filistin Mandası|gb|GBR|.75|6|9|20|8|0|0|0
EGY Mısır Sultanlığı|h-egypt-khedivate|GBR|13|74|30|80|30|3|0|0
RUS Sovyet Rusya|h-ussr||131|640|1500|5200|320|28|18|30
POL Polonya|pl||26.5|310|520|1500|210|0|0|110
DEU Almanya|de||62|1650|100|290|0|28|0|0
AUT Avusturya|at||6.5|150|28|90|0|0|0|0
CZE Çekoslovakya|cz||13.6|185|140|650|110|0|0|0
HUN Macaristan Krallığı|hu||8|120|38|120|0|0|0|0
FRA Fransa|fr||39|1020|730|5600|1500|95|48|1600
GBR Britanya İmparatorluğu|gb||44|2050|340|2600|1500|320|105|400
IRL İrlanda|ie|GBR|3.1|58|18|30|6|0|0|0
ITA İtalya Krallığı|h-italy-kingdom||36.5|760|330|2900|600|100|52|60
JPN Japon İmparatorluğu|jp||56|760|270|1000|280|110|24|4
USA Amerika Birleşik Devletleri|us||106|5200|200|2400|1300|320|95|700
CHN Çin Cumhuriyeti|h-roc-1912||435|1750|1250|500|40|8|0|0
SRB Sırp, Hırvat ve Sloven Krallığı|h-yugoslavia-kingdom||12|112|190|900|90|4|2|8
ROU Romanya Krallığı|ro||15.6|145|240|950|160|5|1|60
BGR Bulgaristan Krallığı|bg||4.9|52|33|110|0|1|0|0
ALB Arnavutluk|al||.83|5|8|10|0|0|0|0
ETH Habeşistan İmparatorluğu|h-ethiopia-empire||11|26|95|90|0|0|0|0
MNG Dış Moğolistan|mn|CHN|.62|3|5|4|0|0|0|0
YEM Yemen İmamlığı|ye||3|7|14|16|0|0|0|0
IRN Kaçar İranı|h-persia||11.5|62|38|100|0|1|0|0
AFG Afganistan Emirliği|af||6|22|45|90|0|0|0|0
HTI Haiti|ht|USA|2.1|9|3|4|0|0|0|0
DOM Dominik Cumhuriyeti|do|USA|.9|8|2|4|0|0|0|0`.split('\n'), var_ = new Set(T.map(s => s.slice(0, 3)));
export const TABLO20 = [...T, ...TABLO38.split('\n').filter(s => !var_.has(s.slice(0, 3)) && !/^(PRK|MMR) /.test(s)).map(s => { const [a, b, u, n, e, as, tp, uc, gm, dz] = s.split('|'); return [a, b, u, (n * .8).toPrecision(3), (e * .6).toPrecision(3), (as * .75).toPrecision(3), Math.round(tp * .6), Math.round(uc * .2), Math.round(gm * .8), Math.round(dz * .5), 0].join('|'); })].join('\n');
export const USTA20 = { ...USTA38, VIR: 'USA', NRU: 'AUS' }, HUR20 = 'NIC CRI PAN GTM HND SLV BTN';
export const MIT20 = 'FRA POL|FRA BEL|GBR FRA|GBR JPN|GBR PRT|CAN GBR|AUS GBR|NZL GBR|ZAF GBR|SRB CZE|KOS GBR';
export const ILG20 = 'TUR GRC -94|TUR GBR -52|TUR FRA -44|TUR ITA -18|TUR CYN -58|TUR ARM -66|TUR GEO -12|TUR RUS 26|TUR AFG 42|TUR IRN 12|TUR BGR 18|TUR SAU 4|TUR KOS -30|TUR SYR -35|TUR USA 2|TUR DEU 18|GRC GBR 52|GRC FRA 8|GRC ITA -26|GRC BGR -46|GRC ALB -25|GRC SRB 22|GRC ROU 30|GRC CYN -45|RUS POL -92|RUS GBR -46|RUS FRA -48|RUS JPN -48|RUS ROU -42|RUS FIN -32|RUS EST 2|RUS LVA -6|RUS LTU 16|RUS GEO -38|RUS ARM -28|RUS IRN 8|RUS DEU 12|RUS USA -28|RUS MNG 20|POL DEU -52|POL LTU -58|POL CZE -36|POL HUN 45|POL ROU 35|POL LVA 18|DEU FRA -72|DEU GBR -28|DEU BEL -48|DEU AUT 48|DEU CZE -18|DEU USA -12|DEU DNK -14|DEU ITA 5|HUN ROU -64|HUN CZE -62|HUN SRB -48|HUN AUT 2|SRB ITA -44|SRB BGR -46|SRB ALB -30|SRB ROU 35|CZE ROU 32|CZE FRA 45|ITA GBR 8|ITA FRA -4|ITA ALB -22|BGR ROU -42|KOS SAU -62|KOS FRA -25|SAU GBR 16|USA GBR 22|USA FRA 20|USA JPN -18|USA MEX -28|JPN CHN -46|CHN GBR -10|CHN MNG -20|EGY GBR -36|IRL GBR -58|IRQ GBR -32|SYR FRA -28|AFG GBR -34|IRN GBR -22|CHL PER -38|BOL PRY -28|BOL CHL -22|FIN SWE 8|EST LVA 30|ETH ITA -14'.trim();
/** saldırıya uğrayana koşma olasılığı */
export const BAG20 = { GRC: { GBR: .04, SRB: .1 }, POL: { FRA: .45, ROU: .15 }, FRA: { GBR: .6, BEL: .85, POL: .4 }, BEL: { FRA: .95, GBR: .9 }, GBR: { FRA: .5, CAN: .9, AUS: .9, NZL: .95, ZAF: .8, JPN: .3 }, CZE: { SRB: .6, FRA: .5, ROU: .5 }, SRB: { CZE: .5, FRA: .35, ROU: .4 }, ROU: { FRA: .3, CZE: .4, SRB: .35 }, CAN: { GBR: .95, USA: .8 }, AUS: { GBR: .95, NZL: .95 }, NZL: { GBR: .95, AUS: .95 }, ZAF: { GBR: .9 }, PRT: { GBR: .8 }, AUT: { ITA: .2 }, GEO: {}, ARM: {}, TUR: { RUS: .08 }, KOS: { GBR: .1 }, CUB: { USA: .95 }, PAN: { USA: .95 }, LUX: { FRA: .8, BEL: .8 }, NLD: { GBR: .6 } };
export const AR20 = { zirh: ['Siper harbi', 'Kara birliklerin %6 daha güçlü savaşır.'], komuta: ['Telsizli karargâh'], motor: ['Makineli tüfekli uçak', 'Uçakların %20 daha etkili.'], suru: ['Bombardıman uçağı', 'Uçakların daha uzağı döver.'], kalkan: ['Uçaksavar topu', 'Daha çok düşman uçağı düşürürsün.'], govde: ['Dretnot zırhı'], otomasyon: ['Yürüyen bant'], enerji: ['Elektrikli fabrikalar'], tarim: ['Yapay gübre'], siber: ['Şifre odası'], uydu: ['Keşif balonları'] };
export const TAK20 = { TUR: ['turkiye', 'ankara hukumeti', 'turkler'], RUS: ['rusya', 'sovyetler', 'sovyet rusya', 'sovyet'], GBR: ['ingiltere', 'britanya'], SRB: ['yugoslavya', 'sirbistan', 'yugoslav'], CZE: ['cekya', 'cekoslovakya'], IND: ['hindistan'], THA: ['siyam', 'tayland'], ETH: ['habesistan', 'etiyopya'], SYR: ['suriye', 'kilikya', 'cukurova'], ISR: ['filistin'], IRN: ['kacar', 'iran'], DEU: ['alman'], MNG: ['mogolistan'] }, TAKIL20 = { KGZ: ['tibet'], SEN: ['fransiz bati afrikasi'], COG: ['ekvator afrikasi'], ARE: ['umman kiyisi'], ISR: ['filistin'], MYS: ['malaya', 'singapur'], CYN: ['osmanli', 'osmanli devleti', 'istanbul hukumeti'], KOS: ['hicaz'], SAU: ['necid'] };
export const NOT20 = 'ÖNEMLİ: Bu oyun 1920 senaryosunda, Ağustos 1920\'de başlıyor. Ülkeler o günün devletleridir (Ankara Hükûmeti, İstanbul\'daki Osmanlı hükûmeti, Sovyet Rusya, manda yönetimleri gibi). Bugünün teknolojisi, kurumları ve ülkeleri (NATO, AB, BM, internet, nükleer silah, füze, SİHA, helikopter) yoktur ve ağza alınmaz; haberler telgrafla, yolculuk trenle ve gemiyle olur. Para tutarları oyunun bugünkü dolar ölçeğindedir. Gerçek kişilerin adını kullanma, hiçbir milleti aşağılama.';
const SEHIR = { 'Oslo': 'Kristiania', 'Sankt Petersburg': 'Petrograd', 'Volgograd': 'Tsaritsin', 'Yekaterinburg': 'Yekaterinburg', 'Bişkek': 'Pişpek', 'Duşanbe': 'Duşanbe', 'Jakarta': 'Batavya', 'Cakarta': 'Batavya', 'Ho Chi Minh': 'Saygon', 'Astana': 'Akmolinsk', 'Harare': 'Salisbury', 'Kinşasa': 'Leopoldville', 'Maputo': 'Lourenço Marques', 'Zagreb': 'Zagreb' };
const EGE = new Set(['İzmir', 'Manisa', 'Aydın', 'Balıkesir', 'Bursa', 'Edirne', 'Kırklareli', 'Tekirdağ']), NIT = { TUR: 1.46, GRC: .83, RUS: .62, POL: 1.02, DEU: 1.2, CHN: .75, GBR: 1.1, FRA: 1.05, ARM: .9 };
const savas = (o, a, b, g, ka, kb, kal) => o.savaslar.push({ id: o.no++, A: [a], B: [b], g, kayipA: ka, kayipB: kb, teklif: 0, kal, ic: '', saldirgan: a, kurban: b, buyuk: 1, bas: { [a]: o.C[a].ordu, [b]: o.C[b].ordu } });
/** süren savaşlar: Yunan ordusu Ege'de ve Trakya'da, Kızıl Ordu Vistül kapısında */
export function bas20(o) {
  const i = k => o.ix.get(k), h = o.h, T = i('TUR'), G = i('GRC'), P = i('POL'), R = i('RUS'), A = o.ek.sehAd ||= {}, v = o.C[P].baskent, vx = h.merkez[2 * v]; h.meta.sehirler.forEach((s, j) => { const y = SEHIR[s.ad0 ?? s[0]]; if (y) A[j] = y; }); for (const k in NIT) o.C[i(k)].teknik *= NIT[k];
  for (let p = 0; p < h.n; p++) { const il = h.meta.iller[h.meta.il[p]]; if (o.sahip[p] === T && EGE.has(il)) { o.hakim[p] = G; o.isgal[p] = G; } else if (o.sahip[p] === P && h.merkez[2 * p] > vx + 9) { o.hakim[p] = R; o.isgal[p] = R; } }
  savas(o, G, T, -450, 6, 9, 765); savas(o, R, P, -540, 70, 45, 225); o.C[T].istikrar = 66; o.C[P].istikrar = 68; o.C[R].istikrar = 48; o.C[i('CYN')].istikrar = 34; o.C[i('DEU')].istikrar = 46; o.C[G].istikrar = 58;
}
/** orduların büyük kısmı cephede başlar */
export function yerles20(o) { const m = o.h.merkez, koy = (c, f, n, pay) => { const S = o.h.meta.sehirler.filter(s => f(s[5])).sort((a, b) => b[3] - a[3]), l = S.length ? o.dagit(S, Math.min(n, S.length)) : [], B = o.birlikleri(o.ix.get(c), 'kara'); if (l.length) B.slice(0, Math.round(B.length * pay)).forEach((b, i) => { const p = l[i % l.length]; b.p = p; b.x = m[2 * p] + (i % 3 - 1) * 1.5; b.y = m[2 * p + 1] + (i / 3 | 0); }); }, G = o.ix.get('GRC'), R = o.ix.get('RUS'), il = p => o.h.meta.iller[o.h.meta.il[p]]; koy('GRC', p => o.isgal[p] === G, 6, .8); koy('RUS', p => o.isgal[p] === R, 5, .45); koy('TUR', p => o.sahip[p] === o.ix.get('TUR') && /^(Eskişehir|Kütahya|Afyon|Ankara|Uşak|Denizli|Erzurum)/.test(il(p)), 6, .9); }
const SIFIR = Date.UTC(1920, 7, 10), gn = t => { const [g, a, y] = t.split('.').map(Number); return Math.round((Date.UTC(y, a - 1, g) - SIFIR) / 864e5); };
const G = Object.fromEntries(Object.entries({ bas: '11.8.1920', vistul: '16.8.1920', inonu: '10.1.1921', sakarya: '23.8.1921', taarruz: '26.8.1922', kars: '24.9.1920', gumru: '3.12.1920', erivan: '5.12.1920', tiflis: '25.2.1921', moskova: '16.3.1921', riga: '18.3.1921', antalya: '5.7.1921', urga: '11.7.1921', kilikya: '20.10.1921', dublin: '6.12.1921', kahire: '28.2.1922', bogaz: '11.10.1922', bogaz2: '15.3.1923', birlik: '30.12.1922', ruhr: '11.1.1923', cumhuriyet: '29.10.1923', hicaz: '24.9.1924' }).map(([k, v]) => [gn(v), k]));
/** bir ülkenin belli illerdeki toprakları */
export const ilden = (o, c, r, hep) => { const l = []; for (let p = 0; p < o.h.n; p++) if (o.sahip[p] === c && (hep || o.hakim[p] === c) && r.test(o.h.meta.iller[o.h.meta.il[p]])) l.push(p); return l; };
export const KILIKYA = /^(Adana|Mersin|Osmaniye|Kilis)$/, ANTALYA = /^(Antalya|Muğla)$/, KARS = /^(Kars|Iğdır)$/, ARDAHAN = /^(Ardahan|Artvin)$/;
/** İstanbul hükûmeti görevi bırakır, şehir Ankara'ya geçer */
export function istanbul20(o) { const T = o.ix.get('TUR'), C = o.ix.get('CYN'), l = ilden(o, C, /./, 1); if (!l.length) return 0; o.ilhak(l, T); o.iliskiEkle(T, o.ix.get('GBR'), 14); o.yaz('İşgal askerleri İstanbul\'dan ayrıldı. Galata Köprüsü\'nde yürüyecek yer yok, herkes ağlıyor ya da gülüyor.', 'zafer', [T, C]); return 1; }
export const egeBiz = o => { const T = o.ix.get('TUR'); for (let p = 0; p < o.h.n; p++) if (/^(İzmir|Edirne)$/.test(o.h.meta.iller[o.h.meta.il[p]]) && o.hakim[p] !== T) return false; return true; };
/** yazılı akış: her adım ancak ülkeler oradaysa ve oyuncu olmayan bir saldırgan varsa olur */
export function gun20(o) {
  const k = G[o.gun]; if (!k) return; const i = k => o.ix.get(k), [T, Y, R, P, E, GE, F, B, I, S, C, D] = ['TUR', 'GRC', 'RUS', 'POL', 'ARM', 'GEO', 'FRA', 'GBR', 'ITA', 'SYR', 'CYN', 'DEU'].map(i), sv = (a, b) => o.savas(a, b), var_ = a => o.var(a) && o.C[a].usta < 0, serbest = a => a !== o.ben && !o.C[a].oyuncu && var_(a), ac = (a, b, s) => serbest(a) && o.var(b) && !sv(a, b) && !o.muttefik(a, b) && o.savasAc(a, b, s), serbestBirak = (a, ad, m, kim) => { if (!o.var(a) || o.C[a].usta < 0 || o.C[a].usta === o.ben) return; const u = o.C[a].usta; o.C[a].usta = -1; if (ad) o.C[a].ad = ad; o.iliskiler.set(o.ik(a, u), 5); o.surum++; o.ozetle(); o.yaz(m, 'kriz', kim); o.bildir('toprak', o.hepsi(a)); };
  const guclen = (c, k, t) => { for (const b of o.birlikleri(c, 'kara')) b.asker *= k; o.C[c].ordu *= k; if (t) o.C[c].teknik = Math.min(1.7, o.C[c].teknik * t); };
  const AKIS = {
    bas() { o.yaz('Sevr\'de bir antlaşma imzalandı. İstanbul kabul etti, Ankara "yok hükmündedir" diye telgraf çekti.', 'kriz', [C, T, GE]); },
    vistul() { if (!sv(R, P)) return; if (P !== o.ben) guclen(P, 1.25, 1.12); if (R !== o.ben) guclen(R, .8); o.yaz('Varşova önünde Polonya ordusu yandan dolandı. Kızıl Ordu ikmal kollarını arıyor.', 'savas', [R, P]); },
    inonu() { if (serbest(T) && sv(T, Y)) guclen(T, 1.2, 1.04); },
    sakarya() { if (serbest(T) && sv(T, Y)) { guclen(T, 1.6, 1.08); guclen(Y, .85); o.yaz('Ankara her evden çorap, çarık ve çamaşır istedi. Cepheye giden yol kağnı doldu.', 'kriz', [T, Y]); } },
    taarruz() { if (serbest(T) && sv(T, Y)) { guclen(T, 1.45, 1.1); guclen(Y, .78); o.yaz('Afyon\'da gün doğmadan toplar konuştu. Ankara ordusu bütün cephede ileri çıktı.', 'savas', [T, Y]); } },
    kars() { ac(T, E, 'doğu sınırı görüşmeleri kilitlenince'); },
    gumru() { const s = sv(T, E); if (s && T !== o.ben && E !== o.ben) o.baris(s, T, E, ilden(o, E, KARS, 1), 0); },
    erivan() { if (serbest(R) && var_(E) && E !== o.ben && !o.savasta(E).length) { o.C[E].usta = R; o.C[E].ad = 'Sovyet Ermenistanı'; o.surum++; o.ozetle(); o.yaz('Erivan\'da yönetim değişti, yeni hükûmet Moskova\'ya bağlandı.', 'kriz', [R, E]); } },
    tiflis() { if (serbest(T) && var_(GE) && !sv(T, GE) && GE !== o.ben) { const l = ilden(o, GE, ARDAHAN); if (l.length) { o.ilhak(l, T); o.yaz('Ardahan ve Artvin, anlaşmayla Ankara\'ya geçti.', 'baris', [T, GE]); } } if (serbest(R) && var_(GE) && GE !== o.ben && !o.savasta(GE).length) { o.C[GE].usta = R; o.C[GE].ad = 'Sovyet Gürcistanı'; o.surum++; o.ozetle(); o.yaz('Kızıl Ordu Tiflis\'e girdi, şehir şimdi Moskova\'ya bağlı.', 'kriz', [R, GE]); } },
    moskova() { if (serbest(T) && var_(R) && !sv(T, R)) { o.iliskiler.set(o.ik(T, R), Math.max(52, o.iliski(T, R))); if (R !== o.ben) { o.C[T].para += 7; o.C[T].kota += Math.min(20, o.C[T].rezerv); } o.yaz('Ankara ile Moskova dostluk antlaşması imzaladı. Karadeniz\'den sandık sandık tüfek geliyor.', 'baris', [T, R]); } },
    riga() { const s = sv(R, P); if (s && R !== o.ben && P !== o.ben && s.A.length + s.B.length === 2) o.baris(s, R, P, [], 0); },
    antalya() { if (serbest(I) && o.var(T) && !sv(I, T)) { const l = ilden(o, I, ANTALYA); if (l.length) { o.ilhak(l, T); o.iliskiEkle(I, T, 24); o.yaz('İtalyan birlikleri Antalya\'dan ayrıldı. Liman esnafı geride kalan makarnayı paylaşamadı.', 'baris', [I, T]); } } },
    urga() { const M = i('MNG'); if (o.C[M].usta === i('CHN') && serbest(R)) { o.C[M].usta = -1; o.C[M].ad = 'Moğolistan'; o.iliskiler.set(o.ik(M, R), 60); o.surum++; o.ozetle(); o.yaz('Moğolistan bağımsızlığını ilan etti, arkasında Moskova duruyor.', 'kriz', [M, R, i('CHN')]); } },
    kilikya() { if (serbest(T) && serbest(F) && !sv(T, F)) { const l = ilden(o, S, KILIKYA); if (l.length) { o.ilhak(l, T); o.iliskiler.set(o.ik(T, F), Math.max(12, o.iliski(T, F))); o.yaz('Fransa Çukurova\'dan çekildi, Ankara ile anlaşma imzaladı.', 'baris', [T, F]); } } },
    dublin() { serbestBirak(i('IRL'), 'Özgür İrlanda Devleti', 'Londra ile Dublin anlaştı, İrlanda kendi hükûmetini kurdu.', [i('IRL'), B]); },
    kahire() { serbestBirak(i('EGY'), 'Mısır Krallığı', 'Mısır bağımsızlığını ilan etti. Londra kanalın anahtarını yine de cebinde tutuyor.', [i('EGY'), B]); },
    bogaz() { if (serbest(T) && !o.savasta(T).length && egeBiz(o) && B !== o.ben) istanbul20(o); },
    bogaz2() { AKIS.bogaz(); },
    birlik() { if (var_(R) && R !== o.ben) { o.C[R].ad = 'Sovyetler Birliği'; o.surum++; o.yaz('Moskova\'da yeni bir birlik ilan edildi: Sovyetler Birliği.', 'kriz', [R]); o.bildir('toprak', []); } },
    ruhr() { if (serbest(F) && var_(D) && !sv(F, D)) { o.iliskiEkle(F, D, -14); o.C[D].istikrar = Math.max(12, o.C[D].istikrar - 14); o.yaz('Fransız askerleri borç için Ruhr madenlerine girdi. Almanya\'da bir ekmek bir bavul para.', 'kriz', [F, D]); } },
    cumhuriyet() { if (serbest(T) && !o.var(C)) { o.C[T].ad = 'Türkiye'; o.C[T].istikrar = Math.min(100, o.C[T].istikrar + 10); o.surum++; o.yaz('Ankara\'da cumhuriyet ilan edildi. Geceyi top sesleri değil, havai fişekler böldü.', 'zafer', [T]); o.bildir('toprak', []); } },
    hicaz() { ac(i('SAU'), i('KOS'), 'hac yolu anlaşmazlığı büyüyünce'); }
  }; AKIS[k]();
}
