// 1815'in araçları ve şapkaları koddan çizilir: sahra topu, yelkenli, asker şakosu ve sarık. Görsel dosyası gerekmez.
const sek = (c, r, f) => { c.fillStyle = r; c.beginPath(); f(c); c.fill(); };
/** x,y orta nokta, b boy, sag: sağa mı bakıyor */
export function topArabasi(c, x, y, b, sag) {
  c.save(); c.translate(x, y); c.scale(sag ? b / 100 : -b / 100, b / 100); c.lineJoin = c.lineCap = 'round';
  c.strokeStyle = '#4A2F1A'; c.lineWidth = 8; c.beginPath(); c.moveTo(-4, 8); c.lineTo(-44, 29); c.stroke(); c.strokeStyle = '#7A5230'; c.lineWidth = 4; c.stroke();
  c.save(); c.rotate(-.2); sek(c, '#3A2A12', c => { c.roundRect(-25, -15, 76, 18, 6); }); sek(c, '#B98A3A', c => { c.roundRect(-23, -13, 72, 13, 5); }); sek(c, '#E2BE6C', c => { c.roundRect(-19, -12, 62, 4, 2); }); sek(c, '#3A2A12', c => { c.roundRect(44, -17, 8, 21, 3); }); sek(c, '#8C6526', c => { c.arc(-27, -6, 5, 0, 7); }); c.restore();
  c.strokeStyle = '#2A1B0E'; c.lineWidth = 9; c.beginPath(); c.arc(2, 12, 19, 0, 7); c.stroke(); c.strokeStyle = '#8A5E36'; c.lineWidth = 5; c.stroke(); c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + .3; c.moveTo(2 - Math.cos(a) * 17, 12 - Math.sin(a) * 17); c.lineTo(2 + Math.cos(a) * 17, 12 + Math.sin(a) * 17); } c.stroke(); sek(c, '#2A1B0E', c => { c.arc(2, 12, 4.5, 0, 7); });
  c.restore();
}
export function yelkenli(c, x, y, b, sag) {
  c.save(); c.translate(x, y); c.scale(sag ? b / 100 : -b / 100, b / 100); c.lineJoin = c.lineCap = 'round';
  c.strokeStyle = '#3A2414'; c.lineWidth = 3; c.beginPath(); for (const [u, t] of [[-22, -30], [3, -40], [25, -27]]) { c.moveTo(u, 18); c.lineTo(u, t); } c.moveTo(34, 12); c.lineTo(49, 2); c.stroke();
  for (const [u, t, g, h] of [[-22, -26, 9, 15], [-22, -8, 11, 17], [3, -36, 10, 18], [3, -14, 13, 22], [25, -23, 8, 14], [25, -6, 10, 15]]) { c.fillStyle = '#FBF5E4'; c.strokeStyle = '#8D8468'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(u - g + 2, t); c.lineTo(u + g - 2, t); c.quadraticCurveTo(u + g + 6, t + h * .5, u + g, t + h); c.lineTo(u - g, t + h); c.quadraticCurveTo(u - g + 6, t + h * .5, u - g + 2, t); c.fill(); c.stroke(); }
  sek(c, '#3A2414', c => { c.moveTo(-41, 9); c.lineTo(-33, 13); c.lineTo(36, 13); c.lineTo(41, 10); c.quadraticCurveTo(36, 31, 25, 32); c.lineTo(-29, 32); c.quadraticCurveTo(-39, 28, -41, 9); }); sek(c, '#E8D9AE', c => { c.rect(-35, 18, 69, 5); }); sek(c, '#1D1209', c => { for (let i = 0; i < 7; i++) c.rect(-31 + i * 9, 19, 4, 3.5); });
  c.restore();
}
const SARIK = new Set('TUR EGY LBY TUN DZA MAR SAU ARE OMN YEM IRN AFG PAK MDV UZB TKM KGZ SDN SDS NGA TCD SOM MYS BRN IDN'.split(' ')), BOS = new Set('KEN TZA BWA NAM NZL PNG SWZ COG CMR CHN JPN KOR VNM THA MMR KHM COD ZWE UMI KAZ GHA BEN BFA MLI UGA RWA GIN MDG ETH NPL BTN'.split(' '));
/** topun tepesindeki şapka; b: topun çizim boyu */
export function sapka(c, k, x, y, b) {
  if (BOS.has(k)) return; c.save(); c.translate(x, y - b * .36); c.scale(b / 100, b / 100); c.rotate(-.07); c.lineJoin = 'round';
  if (SARIK.has(k)) { c.fillStyle = '#F7F1E1'; c.strokeStyle = '#8A7F64'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, 0, 33, 13, 0, 0, 7); c.fill(); c.stroke(); sek(c, '#B4322A', c => { c.ellipse(0, -11, 15, 10, 0, Math.PI, 0); }); c.beginPath(); c.moveTo(-28, -3); c.quadraticCurveTo(-4, 9, 27, -5); c.moveTo(-18, -9); c.quadraticCurveTo(6, 2, 32, 1); c.stroke(); }
  else { sek(c, '#14181C', c => { c.moveTo(-21, 6); c.lineTo(-25, -30); c.quadraticCurveTo(0, -38, 25, -30); c.lineTo(21, 6); c.quadraticCurveTo(0, 13, -21, 6); }); sek(c, '#3B444B', c => { c.ellipse(0, -31, 25, 5, 0, 0, 7); }); c.strokeStyle = '#E4C25E'; c.lineWidth = 3; c.beginPath(); c.moveTo(-21, -22); c.quadraticCurveTo(0, -6, 21, -22); c.stroke(); sek(c, '#E4C25E', c => { c.arc(0, -8, 5, 0, 7); }); sek(c, '#0A0D10', c => { c.ellipse(0, 8, 24, 5, 0, 0, Math.PI); }); sek(c, '#C8372A', c => { c.ellipse(0, -44, 4.5, 10, 0, 0, 7); }); }
  c.restore();
}
const res = {};
/** arayüzdeki küçük görsel */
export function eskiResim(ad, b) { const k = ad === 'gemi' || ad === 'cikarma' ? 'gemi' : 'topcu'; if (!res[k]) { const t = document.createElement('canvas'); t.width = t.height = 120; (k === 'gemi' ? yelkenli : topArabasi)(t.getContext('2d'), 60, 60, 110, true); res[k] = t.toDataURL(); } return `<img alt="" width="${b}" height="${b}" src="${res[k]}">`; }
