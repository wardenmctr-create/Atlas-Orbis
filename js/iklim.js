// İklim, arazi ve mevsim: her ülkenin ve her ilin bir huyu vardır. Birlik kurulduğu ülkenin ve ilin huyunu alır, alışık olduğu yerde güçlü, yabancı olduğu yerde zayıf savaşır.
import { ARAZI } from './arazi.js'; import { enlem, BIRIM, SINIF } from './kuvvet.js'; import { EN } from './harita.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, der = y => enlem(y) * 180 / Math.PI;
/** ad, alışık olmayanın en çok kaybı, tersi, açıklama */
export const ALIS = {
  soguk: ['Soğuk', .4, 'sicak', 'Donan motor, karda yürüyüş, buzda siper'], sicak: ['Sıcak', .3, 'soguk', 'Susuzluk, güneş, kavrulan zırh'], dag: ['Dağ', .36, 'ova', 'Dar geçit, yokuş, sis'], orman: ['Orman', .18, 'col', 'Pusu ve kısa görüş'], cengel: ['Cengel', .36, 'col', 'Nem, sıtma, yolsuzluk'],
  col: ['Çöl', .3, 'cengel', 'Kum, serap, uzak kuyular'], bozkir: ['Bozkır', .1, 'cengel', 'Açık arazi, uzun menzil'], batak: ['Bataklık', .4, 'col', 'Saplanan tank, bitmeyen sivrisinek'], ova: ['Ova', .04, 'dag', 'Zırhlının sevdiği yer'], sehir: ['Şehir', .2, '', 'Sokak sokak, kat kat savaş']
};
const AR = ['ova', 'orman', 'cengel', 'dag', 'col', 'bozkir', 'batak', 'buz'], KUR = .46, UST = .5, ESIK = .35;
export const alisAd = k => ALIS[k][0].toLocaleLowerCase('tr');
export const iklim = {
  ilKod(p) { const h = this.h; return ARAZI.charCodeAt(h.meta.il[h.kok[p]]) - 97; },
  /** −1 yaz ortası, +1 kış ortası; güney yarımkürede ters */
  mevsimK(y) { const g = this.tarih().getTime() / 864e5 % 365.25, k = Math.cos((g - 15) / 365.25 * 2 * Math.PI); return der(y) < 0 ? -k : k; },
  mevsimAd(y) { const a = this.tarih().getUTCMonth(), i = Math.floor((a + 1) % 12 / 3); return ['Kış', 'İlkbahar', 'Yaz', 'Sonbahar'][der(y) < 0 ? (i + 2) % 4 : i]; },
  /** bir yerin o günkü huyları: [[huy, ağırlık]] */
  yerHuy(p, yilOrt) {
    const h = this.h, k = this.ilKod(p), kl = k >> 3, a = AR[k & 7], y = h.merkez[2 * p + 1], al = Math.abs(der(y)), S = yilOrt ? 0 : this.mevsimK(y), kis = cl((S - .1) / .7, 0, 1), yaz = cl((-S - .1) / .7, 0, 1), r = [];
    let so = kl === 1 ? .45 + .55 * kis : kl ? 0 : .7 * kis * cl((al - 33) / 14, 0, 1); if (a === 'buz') so += .3; let si = kl === 2 ? .6 + .4 * (al < 15 ? .6 : yaz) : kl || al > 44 ? 0 : .45 * yaz; if (yilOrt && kl) { so = kl === 1 ? 1 : so; si = kl === 2 ? 1 : si; }
    if (so > .12) r.push(['soguk', Math.min(1.2, so)]); if (si > .12) r.push(['sicak', si]); if (a !== 'buz') r.push([a, 1]); if (h.nufus[p] / (h.alan[p] + 1) > 2600) r.push(['sehir', .8]); return r;
  },
  /** ülkenin kendi huyları, halkının yaşadığı topraktan çıkar */
  ulkeHuy(c) {
    if (!this.UH || this.UHs !== this.surum) { this.UHs = this.surum; this.UH = new Map(); } const M = this.UH; let r = M.get(c); if (r) return r; const h = this.h, K = [0, 0, 0], A = new Float64Array(8); let T = 0;
    for (let p = 0; p < h.n; p++) if (this.sahip[p] === c) { const k = this.ilKod(p), w = h.nufus[p] + h.alan[p] * 30; K[k >> 3] += w; A[k & 7] += w; T += w; } r = []; if (!T) return r; if (K[1] > T * .45) r.push('soguk'); if (K[2] > T * .5) r.push('sicak');
    const s = [0, 1, 2, 3, 4, 5, 6].sort((a, b) => A[b] - A[a]); if (A[s[0]] > T * .22) r.push(AR[s[0]]); if (r.length < 3 && A[s[1]] > T * .27) r.push(AR[s[1]]); M.set(c, r); return r;
  },
  /** birliğin alışkanlıkları: {huy: 0..1}; ülkesinden ve kurulduğu ilden gelir */
  alis(b) {
    if (b.al) return b.al; if (b.kp === undefined) b.kp = b.p; const r = {}, ek = (k, v) => { r[k] = +Math.min(1, (r[k] || 0) + v).toFixed(2); }; for (const k of this.ulkeHuy(b.c)) ek(k, KUR); if (b.kp >= 0) for (const [k, w] of this.yerHuy(b.kp, 1)) ek(k, k === 'sehir' ? .3 : KUR * Math.min(1, w)); return r;
  },
  /** o huyda doğmuş birlik sonuna kadar gelişir, sonradan alışan yarıda kalır */
  alisUst(b, k) { if (this.ulkeHuy(b.c).includes(k)) return 1; if (b.kp >= 0) for (const [q] of this.yerHuy(b.kp, 1)) if (q === k) return 1; return UST; },
  /** birliğin bir yerdeki savaş çarpanı */
  alisKat(b, p, H = this.yerHuy(p)) { const A = this.alis(b); let f = 1; for (const [k, w] of H) { const v = A[k] || 0, Z = ALIS[k]; if (v >= ESIK) f *= 1 + (v - ESIK) * .35 * w; else { f *= 1 - (ESIK - v) / ESIK * Z[1] * w; if (Z[2] && (A[Z[2]] || 0) > ESIK) f *= 1 - .12 * w * A[Z[2]]; } } return cl(f, this.sahip[p] === b.c && this.kokeni(p) === b.c ? .95 : .55, 1.35); },
  alisParca(yer) { const k = yer[0] + ',' + yer[1], M = this.YPK ||= new Map(); let p = M.get(k); if (p === undefined) { if (M.size > 400) M.clear(); M.set(k, p = this.h.bul(yer[0], yer[1])); } return p; },
  /** [birlik, ağırlık] listesinin o yerdeki ortalama çarpanı */
  alisEtki(l, yer) { if (!yer || !l.length) return 1; const p = this.alisParca(yer); if (p < 0) return 1; const H = this.yerHuy(p); let t = 0, w = 0; for (const [b, a] of l) { const g = (b.asker + .01) * a; t += this.alisKat(b, p, H) * g; w += g; } return w ? t / w : 1; },
  /** yolu ve ilerlemeyi yavaşlatan mevsim olayı */
  mevsimYol(p) { const h = this.h; if (!(p >= 0)) return null; const k = this.ilKod(p), a = AR[k & 7], x = h.merkez[2 * p] / EN * 360 - 180, e = der(h.merkez[2 * p + 1]), ay = this.tarih().getUTCMonth(); if (e > 46 && e < 63 && x > 22 && x < 95 && (a === 'ova' || a === 'orman' || a === 'batak') && (ay === 2 || ay === 3 || ay === 9)) return ['Çamur mevsimi', .65]; if (e > 5 && e < 27 && x > 68 && x < 122 && ay > 4 && ay < 9 && a !== 'col') return ['Muson yağmurları', .7]; if (k >> 3 === 2 && a === 'col' && (e > 0 ? ay > 4 && ay < 8 : ay < 2 || ay > 10)) return ['Çöl yazı', .85]; return null; },
  yolKat(p) { return this.mevsimYol(p)?.[1] ?? 1; },
  /** birliğin gücü: asker, araç, silah, komutan, tecrübe ve ülkenin tekniği birlikte */
  birlikGuc(b) {
    const v = b.kv, C = this.C[b.c], g = { komando: 7, tank: .4, topcu: .22, heli: 1.4, hss: 4, fuze: 1, ucak: 3, siha: 1.3, iha: .2, gemi: 25, denizalti: 28, cikarma: 5, ucakgemi: 190 }; let t = (b.asker || 0) * 8; for (const k in v) t += v[k] * (g[k] || 0);
    if (b.s === 'kara' && b.p >= 0) t *= this.alisKat(b, b.p); if (b.c === this.ben && b.s === 'kara') t *= this.genEtki([b], 2); return Math.max(1, Math.round(t * C.teknik * (1 + Math.min(.15, (b.zaf || 0) * .02)) * (.7 + C.istikrar / 330)));
  },
  /** tâlim: bulunduğu yere alışır. Savaşta ve yolda yapılamaz */
  talim(id) { const b = this.bir(id); if (!b || b.s !== 'kara') return [false, 'Tâlimi yalnız kara birlikleri yapar.']; if (b.tal) { delete b.tal; return [true, `${b.ad} tâlimi bitirdi.`]; } if (b.em || b.yol?.length) return [false, `${b.ad} şu an meşgul, yerinde durunca tâlime başlar.`]; const H = this.yerHuy(b.p), A = this.alis(b), e = H.filter(([k]) => (A[k] || 0) < this.alisUst(b, k) - .005); if (!e.length) return [false, `${b.ad} buraya zaten alışkın, öğrenecek bir şey kalmamış.`]; b.tal = this.gun || 1; return [true, `${b.ad} tâlime başladı: ${e.map(([k]) => alisAd(k)).join(', ')}.`]; },
  /** kendine ait olmayan halkın arasında, direniş varken beklemek de tâlim kadar öğretir ama can yakar */
  asayiste(b) { const s = this.sahip[b.p]; if (s === undefined || b.p < 0) return 0; if (this.efendi(s) !== this.efendi(b.c)) return this.savas(b.c, s) ? 1 : 0; const k = this.kokeni(b.p); return s === b.c && k !== b.c && (this.ek.dir?.[this.efendi(b.c) + ',' + k] ?? 0) > 45 ? 1 : 0; },
  iklimGunu() {
    if (this.gun % 5) return; for (const b of this.birlikler) {
      if (b.s !== 'kara' || b.p < 0) continue; if (b.tal && (b.em || b.yol?.length)) delete b.tal; const sv = b.em && b.vardi, as = !b.em && !b.yol && this.asayiste(b); if (b.em && !sv || b.yol?.length) continue;
      const hz = b.tal || as ? .06 : sv ? .02 : .005; if (!sv && !b.tal && !as && !b.al && b.p === b.kp) continue; let A = null, n = 0; const M = this.alis(b);
      for (const [k, w] of this.yerHuy(b.p)) { const u = b.tal || as || sv ? this.alisUst(b, k) : ESIK, v = M[k] || 0; if (v >= u) continue; n++; (A ||= { ...M })[k] = +Math.min(u, v + hz * Math.min(1, w)).toFixed(3); } if (A) b.al = A;
      if (as && !b.tal && b.asker > .5) { const o = b.asker * .0012; b.asker -= o; const C = this.C[b.c]; C.ordu = Math.max(0, C.ordu - o); } if (b.tal && !n) { delete b.tal; if (b.c === this.ben) this.yaz(`${b.ad} tâlimi bitirdi, bulunduğu yere alıştı.`, 'zafer', [b.c]); }
    }
  }
};
