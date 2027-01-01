// 1815 haritası: node 6-1815.mjs -> veri/1815.json. Her parça, bugünkü ülkesine ve iline bakılarak Mart 1815'teki devletine verilir; sınırlar bu yüzden bugünkü il sınırlarına yaslanır ve yaklaşıktır.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
globalThis.Path2D = class { moveTo() {} lineTo() {} closePath() {} };
const KOK = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), { Harita } = await import(KOK + '/js/harita.js'), HJ = JSON.parse(fs.readFileSync(KOK + '/veri/harita.json')), h = new Harita(JSON.parse(JSON.stringify(HJ)), fs.readFileSync(KOK + '/veri/yaylar.txt', 'latin1'));
// bütün ülke: hedef kod : bugünkü kodlar
const TUM = {}; for (const s of `TUR TUR CYP CYN ESB WSB SYR IRQ ISR PSX JOR LBN KWT MKD KOS ALB BGR GRC BIH|EGY EGY BRT|DZA DZA|TUN TUN|LBY LBY|SAU SAU|ARE ARE QAT BHR|OMN OMN|YEM YEM|RUS RUS MDA GEO AZE BLR UKR LTU LVA EST ALD|FIN FIN|POL POL|AUT AUT CZE SVK HUN SVN HRV LIE|NLD NLD BEL LUX|ESP ESP AND|PRT PRT|FRA FRA|ITA MCO|VAT SMR VAT|GBR GBR IRL IMN JEY GGY MLT GIB|CHE CHE|DNK DNK FRO|SWE SWE|NOR NOR|IRN IRN ARM|AFG AFG|IND IND BGD|LKA LKA MDV|NPL NPL|BTN BTN|MMR MMR|THA THA LAO|KHM KHM|VNM VNM|MYS MYS SGP|BRN BRN|IDN IDN|CHN CHN MNG TWN HKG PGA|PRT MAC TLS|KOR KOR PRK|JPN JPN|KAZ KAZ|UZB UZB TJK|TKM TKM|KGZ KGZ|PHL PHL|USA USA|CAN CAN|GRL GRL|ISL ISL|MEX MEX|GTM GTM HND SLV NIC CRI|CUB CUB PRI|DOM DOM|HTI HTI|JAM JAM BHS BLZ GUY TTO BRB ATG DMA GRD KNA LCA VCT AIA MSR TCA VGB CYM BMU|COL COL PAN ECU|VEN VEN|PER PER BOL|CHL CHL|ARG ARG FLK|URY URY|PRY PRY|BRA BRA|SUR SUR|MAR MAR|SEN SEN|GIN GIN LBR|SLE SLE|GMB GMB|GNB GNB|MRT MRT|MLI MLI|BFA BFA|GHA GHA CIV|BEN BEN TGO|NGA NGA NER|CMR CMR|TCD TCD CAF|SDN SDN SDS|ETH ETH ERI DJI|SOM SOM SOL|KEN KEN|UGA UGA|RWA RWA BDI|TZA TZA|COD COD ZMB MWI|COG COG GAB|AGO AGO|MOZ MOZ|ZWE ZWE|BWA BWA|NAM NAM|ZAF ZAF|SWZ SWZ LSO|MDG MDG|AUS AUS|NZL NZL`.split('|')) { const [a, ...l] = s.split(' '); for (const k of l) TUM[k] = a; }
// bir ülkenin illeri: bugünkü kod, il kalıbı, hedef kod; ilk uyan geçerlidir
const IL = [
  ['TUR', /Kars|Ardahan|Iğdır/, 'TUR'],
  ['SRB', /Banat|Bačka|Srem/, 'AUT'], ['SRB', /Raska|Zlatibor|Pčinja|Jablanica|Nišava|Pirot|Toplica/, 'TUR'], ['SRB', /./, 'SRB'], ['MNE', /./, 'MNE'],
  ['ROU', /Satu Mare|Maramureș|Sălaj|Cluj|Mureș|Bistrița|Bihor|Arad|Timiș|Caraș|Alba|Hunedoara|Sibiu|Harghita|Brașov|Covasna|Suceava/, 'AUT'], ['ROU', /Köstence|Tulcea/, 'TUR'], ['ROU', /./, 'ROU'],
  ['AZE', /Nahçıvan|Babek|Culfa|Ordubad|Şahbuz|Şerur|Kengerli|Sederek/, 'IRN'],
  ['UKR', /Zakarpatya|Lviv|Frankivsk|Çernovtsi|Ternopil/, 'AUT'],
  ['POL', /Silezya|Opole|Lubusz|Pomeranya|Varmiya|Büyük Polonya/, 'DEU'], ['POL', /Küçük Polonya|Alt Karpatya/, 'AUT'],
  ['RUS', /Kaliningrad/, 'DEU'], ['RUS', /Amur|Yahudi|Habarovsk|Primorski|Sahalin/, 'CHN'],
  ['DEU', /Bavyera/, 'LIE'], ['DEU', /Württemberg/, 'MCO'], ['DEU', /^Saksonya$/, 'AND'], ['DEU', /Aşağı Saksonya|Bremen|Hamburg/, 'IMN'], ['DEU', /Hessen|Türingiya|Mecklenburg/, 'LUX'], ['DEU', /Schleswig/, 'DNK'], ['DEU', /./, 'DEU'],
  ['ITA', /Varese|Como|Monza|Milano|Lecco|Trent|Belluno|Udine|Pordenone|Gorizia|Trieste|Treviso|Vicenza|Venezia|Padova|Brescia|Sondrio|Bergamo|Verona|Mantova|Cremona|Lodi|Rovigo|Pavia/, 'AUT'],
  ['ITA', /Bologna|Ferrara|Forli|Ravenna|Rimini|Pesaro|Ancona|Macerata|Fermo|Ascoli|Perugia|Terni|Rieti|Roma|Viterbo|Latina|Frosinone/, 'VAT'],
  ['ITA', /Parma|Piacenza|Modena|Reggio Emilia|Massa|Lucca|Pistoia|Firenze|Prato|Livorno|Pisa|Arezzo|Siena|Grosseto/, 'SMR'],
  ['ITA', /Aosta|Torino|Ligurya|Asti|Alessandria|Vercelli|Biella|Novara|Verbano|Cuneo|Savona|İmperia|Spezia|Cagliari|Carbonia|Campidano|Sassari|Olbia|Nuoro|Ogliastra|Oristano/, 'ITA'], ['ITA', /./, 'MLT'],
  ['FRA', /^(Savoie|Haute-Savoie|Alpes-Maritimes)$/, 'ITA'], ['FRA', /Mayotte/, 'COM'],
  ['SAU', /Mekke|Medine|Tebük/, 'TUR'],
  ['IND', /Maharaştra|Madhya|Gucerat|Racasthan|Chhattisgarh/, 'MDV'], ['IND', /Pencap|handigarh|Ladakh|Himaçhal/, 'PAK'], ['IND', /Keşmir/, 'AFG'], ['IND', /Uttarakhand/, 'NPL'], ['IND', /Goa|Dadra/, 'PRT'], ['IND', /Assam|Manipur|Nagaland|Arunaçhal|Mizoram/, 'MMR'],
  ['PAK', /Belucistan|Sind|Sınır|kabile|Kashmir|Keşmir/, 'AFG'], ['PAK', /./, 'PAK'],
  ['UZB', /Fergana|Namangan|Andican|Taşkent/, 'KGZ'], ['UZB', /Karakalpak|Harezm/, 'TKM'], ['TJK', /Kocand/, 'KGZ'],
  ['MYS', /Sabah|Saravak|Labuan/, 'BRN'],
  ['USA', /Alaska/, 'RUS'], ['USA', /Hawaii/, 'UMI'], ['USA', /Vaşington|Oregon|Idaho/, 'CAN'], ['USA', /Teksas|New Mexico|Arizona|Kaliforniya|Nevada|Utah/, 'MEX'], ['USA', /Florida/, 'CUB'],
  ['NLD', /Bonaire|Eustatius|Saba/, 'CUW'], ['TZA', /Zanzibar|Pemba/, 'OMN'],
  ['SDN', /Darfur/, 'SDS'], ['ZAF', /Batı Kap|Kuzey Kap|Doğu Kap/, 'ZAF'], ['ZAF', /./, 'SWZ'],
];
const ulke = HJ.ulkeler.map(u => u.k), kul = new Set(), sonuc = []; for (let p = 0; p < h.n; p++) { const m = ulke[h.ulke[p]], il = HJ.iller[HJ.il[p]]; const r = IL.find(([k, q]) => k === m && q.test(il)); if (r) kul.add(r); sonuc[p] = r ? r[2] : TUM[m] || m; }
for (const r of IL) if (!kul.has(r)) console.log('KULLANILMAYAN KURAL', r[0], String(r[1]));
const rl = []; let s0 = sonuc[0], k = 0; for (const c of sonuc) if (c === s0) k++; else { rl.push(s0, k); s0 = c; k = 1; } rl.push(s0, k); const sozluk = [...new Set(sonuc)], say = {}; for (const c of sonuc) say[c] = (say[c] || 0) + 1;
for (const c of sozluk) if (!ulke.includes(c)) throw Error('bilinmeyen kod ' + c);
fs.writeFileSync(KOK + '/veri/1815.json', JSON.stringify({ yil: 1815, kod: sozluk, sahip: rl.map((q, i) => i % 2 ? q : sozluk.indexOf(q)) })); console.log('ülke', sozluk.length, 'boy', fs.statSync(KOK + '/veri/1815.json').size, JSON.stringify(say));
