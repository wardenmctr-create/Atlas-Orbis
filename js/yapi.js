// Yapılar: haritada duran kale, fabrika, tersane, hava üssü, depo ve üniversite. Toprak kimin elindeyse yapı onundur.
import { km } from './kuvvet.js'; import { para } from './beyin.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v;
/** ad, GSYH'nin binde kaçı, kaç gün, ne işe yarar, 1815'teki adı, ilk yıl */
export const YAPI = {
  kale: ['Kale', 2.2, 240, 'Çevresindeki 150 km içinde savunman %35 güçlenir', 'Tabya'],
  fabrika: ['Fabrika', 4, 300, 'Her ay para kazandırır, üç buçuk yılda kendini çıkarır', 'Dokuma fabrikası'],
  tersane: ['Tersane', 2.5, 270, 'Gemiler %30 daha ucuz ve hızlı yapılır. Kıyı ister', 'Tersane'],
  havaussu: ['Hava üssü', 2, 200, '500 km içinde hava gücün artar, uçaklar hızlı gelir', '', 1910],
  depo: ['İkmal deposu', 1.2, 120, '400 km içinde ordunun ikmali aksamaz', 'Erzak ambarı'],
  universite: ['Üniversite', 2.4, 330, 'Araştırmalar kısalır, istikrar biraz artar', 'Akademi']
};
export const yapiAd = (t, cag) => cag === 1815 && YAPI[t][4] || YAPI[t][0];
export const yapi = {
  yapilar(c = -1) { const L = this.ek.yapi || []; if (this.yapN !== this.h.n) { this.yapN = this.h.n; for (const y of L) { const p = this.h.bul(y.x, y.y); if (p >= 0) y.p = p; } } return c < 0 ? L : L.filter(y => this.hakim[y.p] === c); },
  bitmis(c, t) { return this.yapilar(c).filter(y => y.t === t && y.bit <= this.gun); },
  yapiBedel(c, t) { return this.C[c].gsyh * YAPI[t][1] / 1000 * (1 + .18 * this.yapilar(c).length); },
  yapiOlur(c, t, p) {
    const q = YAPI[t], C = this.C[c]; if (!q) return 'Böyle bir yapı yok.'; if (q[5] && this.cag && this.tarih(this.gun).getUTCFullYear() < q[5]) return 'Bu daha icat edilmedi.'; if (this.sahip[p] !== c || this.hakim[p] !== c) return 'Burası senin elinde değil.'; if (t === 'tersane' && !this.h.kiyi[p]) return 'Kıyısı yok.';
    if (this.yapilar().some(y => y.p === p && y.t === t)) return 'Burada zaten var.'; if (this.yapilar().filter(y => y.p === p).length >= 2) return 'Burada yer kalmadı.'; const b = this.yapiBedel(c, t); return C.para < b ? `${para(b)} gerekiyor.` : '';
  },
  yapiKur(c, t, p) { const n = this.yapiOlur(c, t, p); if (n) return [false, n]; const b = this.yapiBedel(c, t), m = this.h.merkez, s = this.h.meta.sehirler.filter(q => q[5] === p).sort((a, b) => b[3] - a[3])[0], x = s ? this.h.lonx(s[1]) : m[2 * p], y = s ? this.h.laty(s[2]) : m[2 * p + 1]; this.C[c].para -= b; (this.ek.yapi ||= []).push({ id: this.no++, t, p, x, y, bas: this.gun, bit: this.gun + YAPI[t][2], g: t === 'fabrika' ? b / 42 : 0, k: c }); this.bildir('birlik', null); return [true, `${this.yerYakin(x, y)}: ${yapiAd(t, this.cag).toLocaleLowerCase('tr')} ${YAPI[t][2]} günde bitecek.`]; },
  yapiGelir(c) { let g = 0; for (const y of this.ek.yapi || []) if (y.g && y.bit <= this.gun && this.hakim[y.p] === c) g += y.g; return g; },
  yapiYakin(c, t, yer, d) { if (!yer) return 0; let n = 0; for (const y of this.ek.yapi || []) if (y.t === t && y.bit <= this.gun && this.efendi(this.hakim[y.p]) === c && km(y.x, y.y, yer[0], yer[1]) < d) n++; return n; },
  kaleEtki(e, yer) { return this.ek.yapi?.length && this.yapiYakin(this.efendi(e), 'kale', yer, 150) ? 1.35 : 1; },
  yapiGunu() {
    const L = this.ek.yapi; if (this.gun % 30 === 0) { for (const c of this.C) { const g = L?.length ? this.yapiGelir(c.i) : 0; if (g) c.para += g; } for (const y of L || []) if (y.t === 'universite' && y.bit <= this.gun) { const c = this.C[this.hakim[y.p]]; if (c.istikrar < 80) c.istikrar += .15; } this.yapiAkil(); }
    if (!L?.length) return; this.yapilar(); for (const y of [...L]) {
      const h = this.hakim[y.p]; if (y.bit === this.gun && h === this.ben) this.yaz(`${this.yerYakin(y.x, y.y)}: ${yapiAd(y.t, this.cag).toLocaleLowerCase('tr')} bitti.`, 'zafer', [h]);
      if (this.efendi(h) !== this.efendi(y.k)) { const eski = y.k; y.k = h; const yik = y.bit > this.gun || this.sans() < .4; if (yik) L.splice(L.indexOf(y), 1); if (eski === this.ben || h === this.ben) this.yaz(`${this.yerYakin(y.x, y.y)} ${eski === this.ben ? 'düştü' : 'alındı'}, oradaki ${yapiAd(y.t, this.cag).toLocaleLowerCase('tr')} ${yik ? 'yıkıldı' : eski === this.ben ? 'düşmana kaldı' : 'artık senin'}.`, 'cephe', [eski, h]); }
    }
  },
  /** yapay zekâ: ihtiyaca göre kurar; düşmana yakın şehre kale, orduya depo, hazineye fabrika. Dünyada en çok 160 yapı */
  yapiAkil() {
    if ((this.ek.yapi?.length || 0) > 160) return; const sa = {}; for (const y of this.yapilar()) { const q = sa[this.hakim[y.p]] ||= { n: 0 }; q.n++; q[y.t] = (q[y.t] || 0) + 1; }
    for (const C of this.C) {
      if (!C.parca || C.i === this.ben || C.oyuncu || C.usta >= 0 || C.nufus < 3e6 || this.sans() > .035) continue; const q = sa[C.i] || { n: 0 }, en = Math.min(9, 2 + Math.round(Math.sqrt(C.nufus / 1e7))); if (q.n >= en) continue; const S = this.sehirler(C.i).slice(0, 10); if (!S.length) continue; const sv = this.savasta(C.i).length, N = [...new Set([...this.komsuUlkeler(C.i).keys()].map(x => this.efendi(x)))].filter(x => x !== C.i), D = N.map(x => [x, this.savas(C.i, x) ? -200 : this.iliski(C.i, x)]).sort((a, b) => a[1] - b[1])[0];
      const ihtiyac = { fabrika: 2.4 - (q.fabrika || 0) * .6, universite: 1.2 - (q.universite || 0), tersane: C.donanma > 0 && !q.tersane ? 1.3 : 0, havaussu: q.havaussu || this.cag && this.tarih().getUTCFullYear() < 1910 ? 0 : 1.5, kale: D && D[1] < -20 ? 3.2 - (q.kale || 0) * 1.2 : q.kale ? 0 : .5, depo: sv && !q.depo ? 2 : 0 }; if (sv) ihtiyac.fabrika *= .3; let t = '', m = 0; for (const k in ihtiyac) { const v = ihtiyac[k] * (.4 + this.sans()); if (v > m) { m = v; t = k; } } if (!t || C.para < this.yapiBedel(C.i, t) * 2) continue;
      let L = t === 'tersane' ? S.filter(x => this.h.kiyi[x[5]]) : S, s; if ((t === 'kale' || t === 'depo') && D && this.C[D[0]].baskent >= 0) { const h = this.h.merkez, b = this.C[D[0]].baskent, u = x => km(this.h.lonx(x[1]), this.h.laty(x[2]), h[2 * b], h[2 * b + 1]); L = [...L].sort((x, y) => u(x) - u(y)); s = L[q.kale && L[1] ? 1 : 0]; } else s = L[this.sans() * L.length | 0]; if (s) this.yapiKur(C.i, t, s[5]);
    }
  }
};
