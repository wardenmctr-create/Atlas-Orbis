// 1. adım: Atlas Studio il/eyalet poligonları + geoBoundaries ilçeleri -> iki GeoJSON katmanı
// kullanım: node 1-katmanlar.mjs <atlasVeriKlasörü> <geoBoundariesKlasörü> <çıktı> [ÜLKE,ÜLKE]
import fs from 'fs';
const [,, AT, GB, OUT, ONLY] = process.argv;
const only = ONLY ? new Set(ONLY.split(',')) : null;
function decode(buf) {
  const b = buf; let p = 8; // 'ATA1' + uint32 yay sayısı
  const v = () => { let r = 0, s = 1, c; do { c = b[p++]; r += (c & 127) * s; s *= 128; } while (c > 127); return r; };
  const z = n => n % 2 ? -(n + 1) / 2 : n / 2;
  return { v, z, get p() { return p; } };
}
const meta = JSON.parse(fs.readFileSync(AT + '/atlas2.regions.json'));
const raw = fs.readFileSync(AT + '/atlas2.arcs.bin.txt', 'latin1');
const bin = /^[A-Za-z0-9+/=\s]+$/.test(raw.slice(0, 5000)) ? Buffer.from(raw, 'base64') : fs.readFileSync(AT + '/atlas2.arcs.bin.txt');
const d = decode(bin), n = bin.readUInt32LE(4); let x = 0, y = 0; const arcs = [];
for (let a = 0; a < n; a++) { const c = d.v(), pts = []; for (let i = 0; i < c; i++) { x += d.z(d.v()); y += d.z(d.v()); pts.push([+(x / 1e4 - 180).toFixed(4), +(y / 1e4 - 90).toFixed(4)]); } arcs.push(pts); }
console.log('yay', n, 'örnek', arcs[0][0], 'beklenen', meta.arcOwners.length);
const ringPts = ring => { const o = []; for (const r of ring) { const a = r < 0 ? [...arcs[~r]].reverse() : arcs[r]; for (let i = o.length ? 1 : 0; i < a.length; i++) o.push(a[i]); } return o; };
const f1 = [];
meta.regions.forEach((r, i) => {
  if (only && !only.has(r.country) || r.country === 'ATA') return;
  // her halka ayrı parça; mapshaper halkaları (delikler dahil) kendisi düzenler
  f1.push({ type: 'Feature', properties: { r: i }, geometry: { type: 'Polygon', coordinates: r.rings.map(ringPts) } });
});
// Delikli/çok parçalı: yön ve kapsama ile MultiPolygon'a çevir
const area = c => { let s = 0; for (let i = 0; i < c.length - 1; i++) s += c[i][0] * c[i + 1][1] - c[i + 1][0] * c[i][1]; return s / 2; };
const inside = (p, c) => { let k = false; for (let i = 0, j = c.length - 1; i < c.length; j = i++) if ((c[i][1] > p[1]) !== (c[j][1] > p[1]) && p[0] < (c[j][0] - c[i][0]) * (p[1] - c[i][1]) / (c[j][1] - c[i][1]) + c[i][0]) k = !k; return k; };
for (const f of f1) {
  const rs = f.geometry.coordinates.filter(c => c.length > 3).sort((a, b) => Math.abs(area(b)) - Math.abs(area(a))), polys = [];
  for (const c of rs) { const host = polys.find(p => inside(c[0], p[0]) && inside(c[c.length >> 1], p[0])); host ? host.push(c) : polys.push([c]); }
  f.geometry = { type: 'MultiPolygon', coordinates: polys };
}
const w = (name, fs_) => { const h = fs.openSync(OUT + '/' + name, 'w'); fs.writeSync(h, '{"type":"FeatureCollection","features":['); fs_.forEach((f, i) => fs.writeSync(h, (i ? ',\n' : '') + JSON.stringify(f))); fs.writeSync(h, ']}'); fs.closeSync(h); };
w('atlas.json', f1);
const map = { XKX: 'KOS', PSE: 'PSX', SSD: 'SDS' }, names = [], h = fs.openSync(OUT + '/ilce.json', 'w');
fs.writeSync(h, '{"type":"FeatureCollection","features":[');
for (const file of fs.readdirSync(GB).sort()) {
  const iso = file.slice(0, 3), cc = map[iso] || iso; if (only && !only.has(cc)) continue;
  for (const f of JSON.parse(fs.readFileSync(GB + '/' + file)).features) {
    if (!f.geometry) continue;
    fs.writeSync(h, (names.length ? ',\n' : '') + JSON.stringify({ type: 'Feature', properties: { u: names.length }, geometry: f.geometry }));
    names.push([cc, f.properties.shapeName || '']);
  }
}
fs.writeSync(h, ']}'); fs.closeSync(h); fs.writeFileSync(OUT + '/ilce-ad.json', JSON.stringify(names));
console.log('bölge', f1.length, 'ilçe', names.length);
