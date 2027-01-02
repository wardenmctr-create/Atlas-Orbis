// Geçiş izni: barıştaki bir ülkenin toprağından ordu geçirmek ve oradan düşmana saldırmak. İşgal altındaki toprak da geçilebilir sayılır.
import { OLAYLAR } from './olaylar.js'; import { ekli, para } from './beyin.js';
const SURE = 365, cl = (v, a, b) => v < a ? a : v > b ? b : v;
Object.assign(OLAYLAR, {
  gecitIste: { b: 'Ordusu kapında, izin istiyor', k: () => null, a: 0, y: (o, c) => `${o.C[c.u].ad}, ${ekli(o.C[c.d].ad, 'e')} karşı savaşta ve askerini senin toprağından geçirmek istiyor. Yol parası olarak ${para(c.p)} öneriyor.`, s: [
    ['İzin ver', 'Parayı alırsın, düşmanı sana kırılır', (o, c) => { o.C[o.ben].para += c.p; o.C[c.u].para -= c.p; o.izinYaz(c.u, o.ben); return 'Kamyonlar gece geçti, kasaba sabaha kadar uyumadı.'; }],
    ['Yolu kapalı tut', 'İsteyen biraz kırılır, tarafsız kalırsın', (o, c) => { o.iliskiEkle(o.ben, c.u, -6); return 'Sınır kapısındaki çay ocağı açık, yol kapalı.'; }]] }
});
export const gecit = {
  izinli(c, k) { const d = this.ek.izn?.[this.efendi(c) + ',' + this.efendi(k)]; return d > this.gun || this.usVar(this.efendi(c), this.efendi(k)); },
  /** c ülkesinin ordusu k'nin elindeki toprakta yürüyebilir mi, oradan saldırabilir mi? */
  gecer(c, k) { return this.dost(c, k) || this.muttefik(c, k) || this.izinli(c, k); },
  izinYaz(c, u) { (this.ek.izn ||= {})[c + ',' + u] = this.gun + SURE; const D = [...this.dusmanlar(c)].map(x => this.efendi(x)).filter((x, i, l) => l.indexOf(x) === i && x !== u); for (const d of D) if (this.var(d)) this.iliskiEkle(u, d, -18); this.yaz(`${this.C[u].ad}, ${ekli(this.C[c].ad, 'in')} ordusuna yol verdi.`, 'iliski', [c, u]); },
  /** izin ihtimali ve gerekçeleri (0..1) */
  izinSans(c, u) {
    const U = this.C[u], A = this.C[c], n = [], r = this.iliski(c, u); let s = .22 + r * .009; if (r < -15) n.push('aranız soğuk'); const D = new Set([...this.dusmanlar(c)].map(x => this.efendi(x)));
    for (const d of D) { if (this.muttefik(u, d)) { s -= .9; n.push(`${this.C[d].ad} onların müttefiki`); } else { const q = this.iliski(u, d); s -= q * .006; if (q < -25) n.push(`${ekli(this.C[d].ad, 'le')} onların da arası bozuk`); else if (q > 35) n.push(`${ekli(this.C[d].ad, 'le')} araları iyi`); } }
    const g = A.ordu * A.teknik / (U.ordu * U.teknik + 1); if (g > 4) { s += .14; n.push('ordundan çekiniyorlar'); } if (U.usta === c) s = 1; return { s: cl(s, 0, .97), n };
  },
  izinIste(c, u, ode = 0) {
    u = this.efendi(u); const U = this.C[u], A = this.C[c]; if (!this.var(u) || u === c) return [false, 'Önce bir ülke seç.']; if (this.savas(c, u)) return [false, `${ekli(U.ad, 'le')} savaştasın, kapıyı çalmak için biraz geç.`]; if (this.muttefik(c, u)) return [false, `${U.ad} müttefikin, yolları zaten açık.`]; if (this.izinli(c, u)) return [true, `İznin var, ${this.ek.izn[c + ',' + u] - this.gun} gün daha geçerli.`];
    const k = this.kalan('gc', c, u); if (k) return [false, `${U.ad} daha yeni hayır dedi, ${k} gün sonra yine sor.`]; const p = ode ? this.izinBedel(u) : 0; if (p > A.para) return [false, `Yol parası ${para(p)}, hazinen yetmiyor.`]; const { s, n } = this.izinSans(c, u);
    if (this.sans() < s + (ode ? .25 : 0)) { A.para -= p; U.para += p; this.izinYaz(c, u); return [true, `${U.ad} bir yıllığına yolu açtı${p ? `, karşılığında ${para(p)} aldı` : ''}. Birliklerini topraklarına sokabilir, oradan düşmana saldırabilirsin.`]; }
    this.bekle.set(`gc${c},${u}`, this.gun + 75); this.iliskiEkle(c, u, -3); return [false, `${U.ad} ordunu toprağından geçirmek istemedi${n.length ? `: ${n.slice(0, 2).join(', ')}` : ''}.`];
  },
  izinBedel(u) { return Math.max(.02, Math.min(this.C[u].gsyh * .002, 3)); },
  gecitGunu() {
    if (this.gun % 10) return; const E = this.ek.izn; if (E) for (const k in E) { const [c, u] = k.split(',').map(Number); if (E[k] <= this.gun || !this.var(c) || !this.var(u) || this.savas(c, u)) { delete E[k]; if (c === this.ben && this.var(u)) this.yaz(`${ekli(this.C[u].ad, 'in')} verdiği geçiş izni sona erdi, oradaki birliklerin geri dönüyor.`, 'iliski', [c, u]); } }
    const B = this.ben; if (B < 0 || this.gun % 30 || !this.var(B) || this.savasta(B).length || this.gun - (this.ek.gcG ?? -999) < 720 || this.sans() > .25) return; const N = new Set([...this.komsuUlkeler(B).keys()].map(x => this.efendi(x)));
    for (const u of N) { if (u === B || this.iliski(u, B) < 20 || this.muttefik(u, B) || this.izinli(u, B)) continue; const d = [...this.dusmanlar(u)].map(x => this.efendi(x)).find(x => N.has(x) && x !== B && !this.muttefik(x, B) && !this.komsuUlkeler(u).has(x)); if (d === undefined) continue; this.ek.gcG = this.gun; return this.siraya('gecitIste', { u, d, p: this.izinBedel(B) }, 4); }
  }
};
