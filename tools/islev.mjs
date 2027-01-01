// Oyun sınıfında bulunmayan bir işlevi çağıran satırları bulur: node tools/islev.mjs
import fs from 'fs'; globalThis.Path2D = class { moveTo() {} lineTo() {} closePath() {} };
const K = new URL('../', import.meta.url), { Oyun } = await import(new URL('js/oyun.js', K)), { Harita } = await import(new URL('js/harita.js', K)), h = new Harita(JSON.parse(fs.readFileSync(new URL('veri/harita.json', K))), fs.readFileSync(new URL('veri/yaylar.txt', K), 'latin1')), o = new Oyun(h, false, null), y = [];
for (const f of fs.readdirSync(new URL('js/', K))) fs.readFileSync(new URL('js/' + f, K), 'utf8').split('\n').forEach((s, i) => { for (const m of s.matchAll(/(?<![\w$.\])])(?:o|O\(\))\.([A-Za-z_]\w*)\(/g)) if (!(m[1] in o) && !(m[1] in Map.prototype) && !(m[1] in Array.prototype)) y.push(`${f}:${i + 1} ${m[0]}`); for (const m of s.matchAll(/\b(?:yap|Y)\('(\w+)'/g)) if (!(m[1] in o)) y.push(`${f}:${i + 1} ${m[0]}`); });
console.log(y.length ? y.join('\n') : 'eksik işlev yok');
