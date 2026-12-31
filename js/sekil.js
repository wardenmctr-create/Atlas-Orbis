// Şekil araçları: sürüklenen ya da dokunulan noktalardan çokgen/çizgi üretir (harita koordinatında).
export const SEKILLER = [
  ['kalem', 'Serbest kalem', '<path d="M4 17c3-9 6-9 7-4s4 5 9-7"/>'], ['cizgi', 'Düz cetvel', '<path d="M4 20L20 4"/>'], ['coklu', 'Çoklu çizgi', '<path d="M3 19l5-9 6 4 6-10"/>'], ['bezier', 'Bézier eğrisi', '<path d="M4 20c12 0 2-15 16-16"/>'],
  ['dortgen', 'Dikdörtgen', '<path d="M4 5h16v14H4z"/>'], ['yuvarlak', 'Yuvarlatılmış dörtgen', '<rect x="4" y="5" width="16" height="14" rx="5"/>'], ['daire', 'Daire', '<circle cx="12" cy="12" r="8.5"/>'], ['elips', 'Elips', '<ellipse cx="12" cy="12" rx="9.5" ry="6"/>'], ['cokgen', 'Düzenli çokgen', '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/>']];
export const DOKUNMALI = { coklu: 1, bezier: 1 }, ACIK = { cizgi: 1, coklu: 1, bezier: 1 };
export function uret(tur, N, a = {}) {
  if (N.length < 2) return [];
  let [p, q] = [N[0], N[N.length - 1]];
  if (tur === 'kalem') { const o = [N[0]]; for (const n of N) { const s = o[o.length - 1]; if (Math.hypot(n[0] - s[0], n[1] - s[1]) > (a.adim || .05)) o.push(n); } return o; }
  if (tur === 'coklu') return N;
  if (tur === 'cizgi') { if (a.otur) { const dx = q[0] - p[0], dy = q[1] - p[1]; if (Math.abs(dy) < Math.abs(dx) * .2) q = [q[0], p[1]]; else if (Math.abs(dx) < Math.abs(dy) * .2) q = [p[0], q[1]]; } return [p, q]; }
  if (tur === 'bezier') { if (N.length < 3) return N; const o = [N[0]]; for (let i = 0; i < N.length - 1; i++) { const A = N[i - 1] || N[i], B = N[i], C = N[i + 1], D = N[i + 2] || C, c1 = [B[0] + (C[0] - A[0]) / 6, B[1] + (C[1] - A[1]) / 6], c2 = [C[0] - (D[0] - B[0]) / 6, C[1] - (D[1] - B[1]) / 6]; for (let k = 1; k <= 16; k++) { const t = k / 16, u = 1 - t; o.push([0, 1].map(e => u * u * u * B[e] + 3 * u * u * t * c1[e] + 3 * u * t * t * c2[e] + t * t * t * C[e])); } } return o; }
  const x0 = Math.min(p[0], q[0]), x1 = Math.max(p[0], q[0]), y0 = Math.min(p[1], q[1]), y1 = Math.max(p[1], q[1]), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(q[0] - p[0], q[1] - p[1]);
  if (tur === 'dortgen') return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  if (tur === 'daire') return Array.from({ length: 72 }, (_, i) => [p[0] + R * Math.cos(i * Math.PI / 36), p[1] + R * Math.sin(i * Math.PI / 36)]);
  if (tur === 'elips') return Array.from({ length: 72 }, (_, i) => [cx + (x1 - x0) / 2 * Math.cos(i * Math.PI / 36), cy + (y1 - y0) / 2 * Math.sin(i * Math.PI / 36)]);
  if (tur === 'cokgen') { const n = a.kose || 6, b = Math.atan2(q[1] - p[1], q[0] - p[0]); return Array.from({ length: n }, (_, i) => [p[0] + R * Math.cos(b + i * 2 * Math.PI / n), p[1] + R * Math.sin(b + i * 2 * Math.PI / n)]); }
  if (tur === 'yuvarlak') { const r = Math.min(x1 - x0, y1 - y0) * (a.radyus ?? 30) / 100, o = []; for (const [sx, sy, b] of [[x1 - r, y1 - r, 0], [x0 + r, y1 - r, 1], [x0 + r, y0 + r, 2], [x1 - r, y0 + r, 3]]) for (let i = 0; i <= 8; i++) { const t = (b + i / 8) * Math.PI / 2; o.push([sx + r * Math.cos(t), sy + r * Math.sin(t)]); } return o; }
  return [];
}
/** açık çizgiyi, dokunulan yandaki geniş alana kapat */
export function kapat(c, ucuncu) {
  const U = 500, a = c[0], b = c[c.length - 1], yon = (p, q) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1; return [(p[0] - q[0]) / d, (p[1] - q[1]) / d]; }, d0 = yon(a, c[1]), d1 = yon(b, c[c.length - 2]), A = [a[0] + d0[0] * U, a[1] + d0[1] * U], B = [b[0] + d1[0] * U, b[1] + d1[1] * U];
  let en = 1e9, s = 1; for (let i = 1; i < c.length; i++) { const [px, py] = c[i - 1], [qx, qy] = c[i], L = (qx - px) ** 2 + (qy - py) ** 2 || 1, t = Math.max(0, Math.min(1, ((ucuncu[0] - px) * (qx - px) + (ucuncu[1] - py) * (qy - py)) / L)), d = Math.hypot(ucuncu[0] - px - t * (qx - px), ucuncu[1] - py - t * (qy - py)); if (d < en) { en = d; s = Math.sign((qx - px) * (ucuncu[1] - py) - (qy - py) * (ucuncu[0] - px)) || 1; } }
  const n = yon(b, a), N = [-n[1] * s * U, n[0] * s * U]; return [A, ...c, B, [B[0] + N[0], B[1] + N[1]], [A[0] + N[0], A[1] + N[1]]];
}
export const icinde = (S, x, y) => { let k = false; for (let i = 0, j = S.length - 1; i < S.length; j = i++) if (S[i][1] > y !== S[j][1] > y && x < (S[j][0] - S[i][0]) * (y - S[i][1]) / (S[j][1] - S[i][1]) + S[i][0]) k = !k; return k; };
