// Eski haritalarda il il sınır düzeltmesi: node 9-duzelt.mjs. 1914'te Kars, Ardahan, Artvin, Iğdır Rusya'da; 1815'te Batum Osmanlı'da, Iğdır İran'da.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const KOK = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), HJ = JSON.parse(fs.readFileSync(KOK + '/veri/harita.json'));
const YAP = { 1914: [[/^(Kars|Ardahan|Artvin|Iğdır)$/, 'RUS']], 1815: [[/^Acara Özerk Cumhuriyeti$/, 'TUR'], [/^Iğdır$/, 'IRN']] };
for (const yil in YAP) {
  const yol = `${KOK}/veri/${yil}.json`, d = JSON.parse(fs.readFileSync(yol)), s = []; for (let i = 0; i < d.sahip.length; i += 2) for (let k = 0; k < d.sahip[i + 1]; k++) s.push(d.kod[d.sahip[i]]);
  let n = 0; for (let p = 0; p < s.length; p++) for (const [r, k] of YAP[yil]) if (r.test(HJ.iller[HJ.il[p]]) && s[p] !== k) { s[p] = k; n++; }
  for (const k of new Set(s)) if (!d.kod.includes(k)) d.kod.push(k); const rl = []; let a = s[0], t = 0; for (const c of s) if (c === a) t++; else { rl.push(d.kod.indexOf(a), t); a = c; t = 1; } rl.push(d.kod.indexOf(a), t); d.sahip = rl; fs.writeFileSync(yol, JSON.stringify(d)); console.log(yil, n, 'parça değişti');
}
