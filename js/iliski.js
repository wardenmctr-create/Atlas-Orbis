// Yaşayan diplomasi: ilişkiler olaylarla sürekli değişir, kalıcı izler bırakır; ikna edilen ülke referandumla birleşebilir.
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), tr = (v, k = 0) => v.toLocaleString('tr', { maximumFractionDigits: k });
const IYI14 = ['{a} ile {b} yeni bir ticaret anlaşması imzaladı.', '{a} ile {b} arasında telgraf hattı açıldı.', '{a}, {b} ülkesine buğday gemisi yolladı.', '{a} ile {b} ortak demiryolu hattı döşüyor.', '{a} donanması {b} limanını dostça ziyaret etti.', '{a} ile {b} hanedanları arasında düğün hazırlığı var.', '{a} ile {b} eski bir sınır anlaşmazlığını çözdü.'];
const IYI = ['{a} ile {b} yeni bir ticaret anlaşması imzaladı.', '{a} ile {b} vize şartını kaldırdı.', '{a}, {b} ülkesine afet yardımı gönderdi.', '{a} ile {b} ortak enerji hattı kuruyor.', '{a} ile {b} ortak tatbikat yaptı.', '{a} ile {b} arasında üst düzey ziyaret yapıldı.', '{a} ile {b} üniversiteler arası değişim başlattı.', '{a}, {b} ile eski bir anlaşmazlığı çözdü.'];
const KOTU14 = ['{a}, {b} mallarına ek vergi koydu.', '{a} ile {b} arasında casusluk krizi çıktı.', '{a}, {b} elçisini saraya çağırdı.', '{a}, {b} gemilerine limanlarını kapattı.', '{a} gazeteleri {b} için ağır yazdı.'];
const KOTU = ['{a}, {b} mallarına ek vergi koydu.', '{a} ile {b} arasında casusluk krizi çıktı.', '{a}, {b} büyükelçisini bakanlığa çağırdı.', '{a}, {b} uçaklarına hava sahasını kapattı.', '{a}, {b} ülkesini iç işlerine karışmakla suçladı.'];
const KOMSU = ['{a} ile {b} sınırında gerginlik yaşandı.', '{a} ile {b} su paylaşımında anlaşamadı.', '{a} ile {b} balıkçılık yüzünden papaz oldu.', '{a}, {b} sınır kapılarını bir haftalığına kapattı.'];
export function iliskiGunu(o) {
  if (o.gun % 30 === 0) { o.egilim = new Map(o.iliskiler);
    for (const [k, v] of o.iliskiler) { const t = o.taban.get(k) ?? (o.ittifak.has(k) ? 55 : 0); if (o.taban.has(k) || Math.abs(v - t) > 6) o.taban.set(k, t + (v - t) * .08); } // uzun süren yakınlık ya da kin kalıcılaşır
    for (const s of o.savaslar) { for (const T of [s.A, s.B]) for (const a of T) for (const b of T) if (a < b) o.iliskiEkle(a, b, 2); const a = s.saldirgan, b = s.kurban; if (a !== undefined) for (const c of o.C) if (c.parca && c.usta < 0 && !o.taraf(c.i, s) && o.iliski(b, c.i) > 45) o.iliskiEkle(a, c.i, -2); } }
  if (o.gun % 2 === 0) olay(o); for (const c of o.C) if ((c.i === o.ben || c.oyuncu) && c.parca && c.usta < 0 && o.sans() < .055) olay(o, c); // oyuncunun çevresi daha hareketli
  for (const k of Object.keys(o.birlik)) { const [a, b] = k.split(',').map(Number), q = o.birlik[k]; if (!o.var(a) || !o.var(b)) { delete o.birlik[k]; continue; } if (q.ref && o.gun >= q.ref) referandum(o, a, b, q); else if (!q.ref && o.gun - q.t > 60 && o.gun % 30 === 0 && (q.p -= 3) <= 0) delete o.birlik[k]; }
}
/** Claude'un dünya gündemi: sırayla yaşanan, duruma özel gelişmeler */
function gundem(o) { const q = o.ek.gundem; while (q?.length) { const x = q.shift(); if (!o.var(x.a) || !o.var(x.b) || o.savas(x.a, x.b) || o.gun - x.g > 400) continue; o.iliskiEkle(x.a, x.b, x.d); o.yaz(x.m, 'iliski', [x.a, x.b]); return true; } return false; }
function olay(o, ana) { if (o.ek.gundem?.length && o.sans() < .22 && gundem(o)) return;
  const L = o.C.filter(c => c.parca && c.usta < 0), w = c => Math.sqrt(c.gsyh) + 2; let x = o.sans() * L.reduce((t, c) => t + w(c), 0), a = L[0]; if (ana) a = ana; else for (const c of L) if ((x -= w(c)) <= 0) { a = c; break; }
  const K = new Set([...o.komsuUlkeler(a.i).keys()].map(i => o.efendi(i))); for (const [k, v] of o.iliskiler) if (Math.abs(v) > 15) { const p = k / 4096 | 0, q = k % 4096; if (p === a.i) K.add(q); else if (q === a.i) K.add(p); }
  const l = [...K].filter(i => i !== a.i && o.var(i) && o.C[i].usta < 0 && !o.savas(a.i, i)); if (!l.length) return; const b = o.C[l[o.sans() * l.length | 0]], v = o.iliski(a.i, b.i), Da = o.dusmanlar(a.i), Db = o.dusmanlar(b.i);
  let e = v / 100 * .35 + (o.blokMu(a.i, b.i) ? .35 : 0) - (o.kitle - 1) * .12; for (const d of Da) if (Db.has(d)) e += .6; for (const d of Da) if (o.iliski(b.i, d) > 40) e -= .5; if (o.ambargo.has(a.i * 4096 + b.i) || o.ambargo.has(b.i * 4096 + a.i)) e -= .4;
  const iyi = e + (o.sans() - .5) * 2 > 0, M = iyi ? o.cag ? IYI14 : IYI : o.sans() < .4 && [...o.komsuUlkeler(a.i).keys()].some(x => o.efendi(x) === b.i) ? KOMSU  : o.cag ? KOTU14 : KOTU, d = (4 + o.sans() * 9) * (iyi ? 1 : o.blokMu(a.i, b.i) ? -.5 : -1); o.iliskiEkle(a.i, b.i, d);
  if (a.i === o.ben || b.i === o.ben || o.sans() < .4) { const [p, q] = !iyi && a.i === o.ben ? [b, a] : [a, b]; o.yaz(M[o.sans() * M.length | 0].replace('{a}', p.ad).replace('{b}', q.ad), 'iliski', [a.i, b.i]); } // kötü işi oyuncu yapmış gibi yazılmaz
  const y = o.iliski(a.i, b.i); if (o.muttefik(a.i, b.i)) { if (y < -15 && !o.blokMu(a.i, b.i) && a.i !== o.ben && b.i !== o.ben) o.ittifakBoz(a.i, b.i); } else if (y > 78 && a.i !== o.ben && b.i !== o.ben && o.sans() < .25) o.ittifakKur(a.i, b.i);
}
// ------------------------------------------------ birleşme
/** b, a'ya katılır mı: { p: destek 0-100, engel, kat: iknanın hızı, ref } */
export function birlikDurum(o, a, b) {
  const A = o.C[a], B = o.C[b], v = o.iliski(a, b), q = o.birlik[a + ',' + b], oran = B.gsyh / (A.gsyh || 1), yakin = Math.max(o.bag(a, b), o.bag(b, a));
  const engel = o.savasta(a).length || o.savasta(b).length ? 'Savaş bitmeden birleşme konuşulmaz.' : oran > .8 ? `${B.ad} senden küçük değil, sana katılmaya yanaşmaz.` : v < 70 ? `Önce ilişkiyi 70'e çıkar (şimdi ${Math.round(v)}).` : A.istikrar < 40 ? 'Kendi ülkende istikrar düşük, kimse sana katılmak istemez.' : '';
  return { p: q?.p || 0, ref: q?.ref || 0, engel, kat: cl(.35 + (v - 70) / 60 + yakin * .5, .3, 1.3) * cl(1.1 - oran * .8, .4, 1.05) * cl(A.istikrar / 70, .6, 1.1) * (A.vergi > 35 ? .8 : 1) * (o.muttefik(a, b) ? 1 : .6) };
}
/** destek ekler; tavan: sohbetle 30 günde kazanılabilecek en çok ham puan */
export function birlikEkle(o, a, b, d, tavan = 0) {
  const s = birlikDurum(o, a, b); if (s.ref || (d > 0 && s.engel)) return 0; const q = o.birlik[a + ',' + b] ||= { p: 0, t: o.gun, k: [o.gun, 0] };
  if (tavan && d > 0) { if (o.gun - q.k[0] >= 30) q.k = [o.gun, 0]; d = Math.min(d, tavan - q.k[1]); q.k[1] += d; } const n = d > 0 ? d * s.kat : d; q.p = cl(q.p + n, 0, 100); q.t = o.gun;
  if (q.p >= 100) { q.ref = o.gun + 30; o.yaz(`${o.C[b].ad}, ${o.C[a].ad} ile birleşmeyi 30 gün sonra referanduma götürüyor.`, 'birlik', [a, b]);
    const K = o.komsuUlkeler(b), kz = o.C.filter(c => c.parca && c.usta < 0 && c.i !== a && c.i !== b && (o.iliski(a, c.i) < -30 || (K.has(c.i) && (o.iliski(b, c.i) < -20 || o.iliski(a, c.i) < 0)))); for (const c of kz) o.iliskiEkle(a, c.i, -8); if (kz.length) o.yaz(`${o.adlar(kz)} birleşme planına tepki gösterdi.`, 'kriz', [a, b, ...kz.map(c => c.i)]); }
  return n;
}
export function birlikGorus(o, a, b) {
  const s = birlikDurum(o, a, b), A = o.C[a], B = o.C[b]; if (s.ref) return [false, `Referanduma ${s.ref - o.gun} gün var.`]; if (s.engel) return [false, s.engel]; const kl = o.kalan('u', a, b); if (kl) return [false, `Komisyon çalışıyor. ${kl} gün sonra yeniden görüşebilirsin.`];
  const u = Math.max(.3, A.gsyh * .0008); if (A.para < u) return [false, 'Hazinede yeterli para yok.']; A.para -= u; o.bekle.set(`u${a},${b}`, o.gun + 45); const n = birlikEkle(o, a, b, 10 + o.sans() * 8), p = Math.round(o.birlik[a + ',' + b].p);
  return [true, p >= 100 ? `${B.ad} ikna oldu, birleşme referanduma gidiyor.` : `${B.ad} halkında birleşme desteği ${tr(n)} puan arttı, şimdi %${p}.`];
}
function referandum(o, a, b, q) {
  const s = birlikDurum(o, a, b), A = o.C[a], B = o.C[b]; q.ref = 0; if (s.engel) { q.p = 60; o.yaz(`${B.ad} birleşme referandumunu erteledi.`, 'kriz', [a, b]); return; }
  const f = cl(.4 + (o.iliski(a, b) - 70) / 70 + (A.istikrar - 60) / 100 + Math.max(o.bag(a, b), o.bag(b, a)) * .25, .15, .95), x = o.sans(), evet = x < f ? 51 + (f - x) / f * 38 : 49 - (x - f) / (1 - f) * 22;
  if (x < f) { delete o.birlik[a + ',' + b]; birles(o, a, b, evet); } else { q.p = 50; o.iliskiEkle(a, b, -4); o.yaz(`${B.ad} referandumunda sandıktan hayır çıktı: evet oyu %${tr(evet)}. ${A.ad} ile birleşme suya düştü.`, 'kriz', [a, b]); }
}
export function birles(o, a, b, evet = 0) {
  const A = o.C[a], B = o.C[b], al = Math.round(B.alan), nf = B.nufus; o.emirler = o.emirler.filter(e => e.c !== b); const l = []; for (let p = 0; p < o.h.n; p++) if (o.sahip[p] === b) l.push(p);
  A.ordu += B.ordu * .85; A.para += Math.max(0, B.para); A.rezerv += B.rezerv; for (const b of o.birlikler) if (b.c === B.i) { b.c = a; o.birak(b); if (b.asker) b.asker *= .85; b.sok = 1; } o.BL = null; for (const q of o.siparis) if (q.c === b) q.c = a; B.ordu = B.para = B.rezerv = B.kota = B.donanma = 0; for (const c of o.C) if (c.usta === b) c.usta = a; for (const k of [...o.ambargo]) if (k % 4096 === b || (k / 4096 | 0) === b) o.ambargo.delete(k); for (const k of [...o.ittifak]) if (k % 4096 === b || (k / 4096 | 0) === b) o.ittifak.delete(k); o.yaptirim = o.yaptirim.filter(y => y.c !== b && y.a !== b); o.teklifler = o.teklifler.filter(t => t.kimden !== b);
  o.ek.yon[b] = a; if (a === o.ben) o.basar('birlik'); o.ilhak(l, a); for (const q of [...o.birlikler]) if (q.sok) { delete q.sok; const p = o.h.bul(q.x, q.y); if (q.s === 'deniz') { if (p < 0) o.cekil(q, 0); } else if (p >= 0 && o.dostYer(a, p)) q.p = p; else o.cekil(q, 0); } o.donanmaOlc(A); A.istikrar = Math.min(100, A.istikrar + 4); o.yaz(`${B.ad}, ${evet ? `%${tr(evet)} evet oyuyla ` : ''}${A.ad} ile birleşti. ${tr(al)} km² toprak ve ${tr(nf / 1e6, 1)} milyon insan katıldı.`, 'birlik', [a, b]);
}
