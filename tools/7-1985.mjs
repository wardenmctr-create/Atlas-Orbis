// 1985 haritası: node 7-1985.mjs -> veri/1985.json. Her parça bugünkü ülkesine ve iline bakılarak Mart 1985'teki devletine verilir. Doğu Almanya KOS, Güney Yemen SDS kodunu kullanır.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
globalThis.Path2D = class { moveTo() {} lineTo() {} closePath() {} };
const KOK = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), { Harita } = await import(KOK + '/js/harita.js'), HJ = JSON.parse(fs.readFileSync(KOK + '/veri/harita.json')), h = new Harita(JSON.parse(JSON.stringify(HJ)), fs.readFileSync(KOK + '/veri/yaylar.txt', 'latin1'));
const TUM = {}; for (const s of 'RUS UKR BLR KAZ UZB TKM KGZ TJK GEO ARM AZE MDA EST LVA LTU|SRB HRV SVN BIH MKD KOS MNE|CZE SVK|ETH ERI|SDN SDS|ISR PSX|IDN TLS'.split('|')) { const [a, ...l] = s.split(' '); for (const k of l) TUM[k] = a; }
const IL = [['DEU', /^Saksonya$|Türingiya|Saksonya-Anhalt|Brandenburg|Berlin|Mecklenburg/, 'KOS'], ['YEM', /Hadramut|Şabva|Abyan|Mahra|Lahic|Aden/, 'SDS']];
const ulke = HJ.ulkeler.map(u => u.k), sonuc = []; for (let p = 0; p < h.n; p++) { const m = ulke[h.ulke[p]], il = HJ.iller[HJ.il[p]], r = IL.find(([k, q]) => k === m && q.test(il)); sonuc[p] = r ? r[2] : TUM[m] || m; }
const rl = []; let s0 = sonuc[0], k = 0; for (const c of sonuc) if (c === s0) k++; else { rl.push(s0, k); s0 = c; k = 1; } rl.push(s0, k); const sozluk = [...new Set(sonuc)];
fs.writeFileSync(KOK + '/veri/1985.json', JSON.stringify({ yil: 1985, kod: sozluk, sahip: rl.map((q, i) => i % 2 ? q : sozluk.indexOf(q)) })); console.log('ülke', sozluk.length, 'boy', fs.statSync(KOK + '/veri/1985.json').size);
