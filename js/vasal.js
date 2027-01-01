// Bağlı ülkeler: sadakat, haraç, asker ve hediye. Sadakat biterse ayrılmak isterler; sahipleri çökerse yapay zekânın sömürgeleri de kopar.
import { OLAYLAR } from './olaylar.js'; import { ekli, para, bin } from './beyin.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, ben = o => o.C[o.ben], ist = (o, d) => { const c = ben(o); c.istikrar = cl(c.istikrar + d, 3, 100); };
/** haraç düzeyleri: gelirden alınan pay ve sadakate etkisi */
export const HARAC = [['Almıyoruz', 0, 18], ['Olağan', .15, 0], ['Ağır', .32, -26]];
Object.assign(OLAYLAR, {
  vasal: { a: 0, k: () => null, b: 'Ayrılmak istiyorlar', y: (o, c) => { const C = o.C[c.u], n = o.sadHedef(C).neden.filter(x => x[1] < 0).sort((a, b) => a[1] - b[1])[0]; return `${C.ad} heyeti kapında. ${n ? `Dertleri belli: ${n[0]}.` : 'Kendi yollarını çizmek istiyorlar.'} ${bin(C.ordu)} askerleri var ve onlar da heyetin arkasında duruyor.`; }, s: [
    ['Haracı kaldır', 'Gelirini kaybedersin, sadakat toparlanır', (o, c) => { const C = o.C[c.u]; C.hrc = 0; C.sad = Math.max(C.sad, 48); return `${C.ad} artık haraç ödemiyor, bayrağını da indirmedi.`; }],
    ['Bağımsızlık ver', 'Ülke ayrılır, dost kalır', (o, c) => { const C = o.C[c.u]; o.bagimsizKil(c.u); o.iliskiEkle(o.ben, c.u, 20); ist(o, -2); return `${C.ad} törenle ayrıldı.`; }],
    ['Reddet', 'Dörtte bir ihtimalle ayaklanırlar, yoksa konu yıllarca kapanır', (o, c) => { const C = o.C[c.u]; if (o.sans() < .25) { o.bagimsizKil(c.u); o.iliskiEkle(o.ben, c.u, -90); o.savasAc(c.u, o.ben, 'bağımsızlık için'); ist(o, -5); return `${C.ad} ayaklandı, savaş başladı.`; } C.sad = 44; ist(o, -1); return 'Heyet başı önde döndü. Şimdilik.'; }]] }
});
export const vasal = {
  sadak(c) { return c.sad ??= cl(this.sadHedef(c).v, 30, 85); },
  /** sadakatin gittiği yer ve nedenleri */
  sadHedef(c) {
    const U = this.C[c.usta], n = []; if (!U) return { v: 60, neden: n }; const e = (m, d) => { d = Math.round(d); if (d) n.push([m, d]); };
    const h = HARAC[c.hrc ?? 1]; if (h[2]) e(h[2] > 0 ? 'haraç ödemiyorlar' : 'haraç ağır geliyor', h[2]); const di = (U.istikrar - 60) * .45; e(di > 0 ? 'yönetimin düzenli' : 'yönetimin sallantıda', di);
    const g = c.gsyh / (U.gsyh + 1); if (g > .12) e('sana ihtiyaç duymayacak kadar büyükler', -Math.min(30, g * 45)); if (this.savasta(U.i).length) e('savaşın onları da yoruyor', -8); if ((c.askG ?? -999) > this.gun - 540) e('askerlerini aldın', -14); if ((c.hedG ?? -999) > this.gun - 540) e('hediyeni unutmadılar', 14); if (c.istikrar < 45) e('kendi içleri karışık', -8);
    return { v: cl(62 + n.reduce((s, x) => s + x[1], 0), 0, 100), neden: n };
  },
  haracYaz(i, k) { const c = this.C[i]; if (c.usta !== this.ben || !HARAC[k]) return [false, 'Bu ülke sana bağlı değil.']; this.sadak(c); c.hrc = +k; return [true, k == 0 ? `${c.ad} artık haraç ödemiyor, orada şenlik var.` : k == 2 ? `${c.ad} haracı ikiye katlandı. Yüzleri gülmüyor.` : `${c.ad} olağan haraca döndü.`]; },
  vasalAsker(i) {
    const c = this.C[i], A = this.C[this.ben]; if (c.usta !== this.ben) return [false, 'Bu ülke sana bağlı değil.']; const k = (c.askG ?? -999) + 360 - this.gun; if (k > 0) return [false, `Daha yeni asker verdiler, ${k} gün bekle.`]; if (this.sadak(c) < 35) return [false, `${c.ad} askerini vermiyor. Sadakatleri bunu kaldırmaz.`]; const n = c.ordu * .3; if (n < .05) return [false, `${ekli(c.ad, 'in')} verecek askeri yok.`];
    c.ordu -= n; A.ordu += n; c.askG = this.gun; c.sad = cl(c.sad - 9, 0, 100); this.uyarla(); this.yaz(`${c.ad}, ${ekli(A.ad, 'e')} ${bin(Math.max(1, Math.round(n)))} asker yolladı.`, 'birlik', [A.i, i]); return [true, n < 1 ? 'Küçük bir birlik orduna katıldı.' : `${bin(Math.round(n))} asker orduna katıldı.`];
  },
  hediyeBedel(i) { return Math.min(this.C[i].gsyh * .006, this.C[this.ben].gsyh * .003); },
  vasalHediye(i) {
    const c = this.C[i], A = this.C[this.ben], p = this.hediyeBedel(i), k = (c.hedG ?? -999) + 270 - this.gun; if (c.usta !== this.ben) return [false, 'Bu ülke sana bağlı değil.']; if (k > 0) return [false, `Son hediyenin kurdelesi duruyor, ${k} gün bekle.`]; if (A.para < p) return [false, `Bunun için ${para(p)} lazım.`];
    A.para -= p; c.para += p; c.sad = cl(this.sadak(c) + 10, 0, 100); c.hedG = this.gun; return [true, `${p < .001 ? 'Küçük bir hediye' : para(p)} yolladın, ${this.cag === 1815 ? 'çeşme ve köprü' : 'yol ve okul'} yapılıyor.`];
  },
  vasalGunu() {
    if (this.gun % 30) return; for (const c of this.C) {
      if (!c.parca || c.usta < 0) continue; const U = this.C[c.usta]; if (!U?.parca) continue;
      if (U.i === this.ben) { this.sadak(c); const h = this.sadHedef(c).v; c.sad = cl(c.sad + (h - c.sad) * .1, 0, 100); if (c.sad < 16 && !/^Y/.test(c.k) && c.nufus > 2e5 && this.gun - (this.ek.vasG ?? -999) > 1440 && this.gun - (c.sadG ?? -9999) > 2500 && this.sans() < .3 && !(this.ek.sira || []).some(x => x.id === 'vasal')) { this.ek.vasG = c.sadG = this.gun; this.siraya('vasal', { u: c.i }, 3); } }
      else if (U.istikrar < 32 && c.nufus > 1e6 && this.gun - (this.ek.kopG ?? -999) > 720 && this.sans() < .05) { this.ek.kopG = this.gun; this.bagimsizKil(c.i); this.iliskiEkle(U.i, c.i, -110); this.yaz(`${U.ad} içeride çalkalanırken ${c.ad} kendi bayrağını çekti.`, 'kriz', [U.i, c.i]); if (this.sans() < .6) this.savasAc(U.i, c.i, 'ayrılığı tanımadığı için'); }
    }
  }
};
