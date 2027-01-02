// Tanınma: kendi ülkesini kuran oyuncuyu dünya bir günde kabul etmez. Elçilikler tek tek açılır, tanımayan ülke masaya da oturmaz.
import { OLAYLAR } from './olaylar.js'; import { ekli, para } from './beyin.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, cesit = (o, l) => { const t = o.ek.tan; t.n = (t.n ?? (o.sans() * 7 | 0)) + 1; return l[t.n % l.length]; };
Object.assign(OLAYLAR, {
  tanIddia: { b: 'Eski sahibin kapıda', k: () => null, a: 0, y: (o, c) => `${o.C[c.u].ad} dünyaya seslendi: "Orası hâlâ bizim toprağımız." Elçiler senin ne diyeceğini bekliyor.`, s: [
    ['Hesabı kapat', 'Yüklü bir para öde, seni tanısınlar', (o, c) => { const A = o.C[o.ben], n = Math.min(Math.max(.2, A.gsyh * .01), Math.max(0, A.para * .9)); A.para -= n; o.C[c.u].para += n; o.iliskiEkle(o.ben, c.u, 25); o.tani(c.u); return `${para(n)} el değiştirdi. Eski haritalar arşive kaldırıldı.`; }],
    ['Referanduma git', 'Halk mutluysa bütün dünya görür', (o, c) => { const A = o.C[o.ben]; if (o.sans() * 100 < A.istikrar + 12) { A.istikrar = Math.min(100, A.istikrar + 6); const L = o.tanBekle().filter(x => x !== c.u).sort((a, b) => o.iliski(o.ben, b) - o.iliski(o.ben, a)).slice(0, 8); for (const x of L) o.tani(x, 1); return `Sandıktan %${Math.round(62 + A.istikrar * .3)} evet çıktı. ${L.length} ülke aynı gün seni tanıdı.`; } A.istikrar = Math.max(5, A.istikrar - 10); return 'Katılım düşük, sonuç tartışmalı. Dünya omuz silkti.'; }],
    ['Cevap bile verme', 'Aranız iyice bozulur', (o, c) => { o.iliskiEkle(o.ben, c.u, -18); o.C[o.ben].istikrar = Math.min(100, o.C[o.ben].istikrar + 3); return 'Mektup açılmadan geri döndü. Halk bunu sevdi, karşı taraf sevmedi.'; }]] }
});
export const taninma = {
  tanBasla(c, u) { this.ek.tan = { c, u, L: [], g: this.gun }; },
  /** a ile b arasında tanınma eksik mi */
  tanimaz(a, b) { const t = this.ek.tan; if (!t || t.bit) return false; a = this.efendi(a); b = this.efendi(b); return a === t.c && b !== a && !t.L.includes(b) || b === t.c && b !== a && !t.L.includes(a); },
  tanBekle() { const t = this.ek.tan; return t ? this.C.filter(x => x.parca && x.usta < 0 && x.i !== t.c && !t.L.includes(x.i)).map(x => x.i) : []; },
  tanHedef() { return Math.ceil(this.C.filter(x => x.parca && x.usta < 0 && x.i !== this.ek.tan.c).length / 2); },
  /** tanımaya ne kadar yakın (0..1) ve sebebi */
  tanSans(x) {
    const t = this.ek.tan, n = [], r = this.iliski(t.c, x), N = [...this.komsuUlkeler(x).keys()].map(i => this.efendi(i)).filter((i, j, l) => i !== t.c && i !== x && l.indexOf(i) === j), k = N.length ? N.filter(i => t.L.includes(i)).length / N.length : 0; let s = .12 + r * .009 + k * .25 + Math.min(.3, t.L.length / Math.max(1, this.tanHedef()) * .3);
    if (r < 5) n.push('aranız daha çok yeni, önce ilişkiyi düzelt'); if (x === t.u) { s -= .55; n.push('orayı hâlâ kendi toprağı sayıyor'); } else if (this.var(t.u)) { if (this.savas(x, t.u)) s += .5; else if (this.muttefik(x, t.u)) { s -= .3; n.push(`${ekli(this.C[t.u].ad, 'i')} kırmak istemiyor`); } else s -= this.iliski(x, t.u) * .003; } if (k < .3 && N.length) n.push('komşuları da henüz adım atmadı'); return { s: cl(s, 0, .96), n };
  },
  tani(x, sessiz) { const t = this.ek.tan; if (!t || t.L.includes(x)) return; t.L.push(x); this.iliskiEkle(t.c, x, 6); const c = this.C[x], A = this.C[t.c]; if (!sessiz) this.yaz(cesit(this, [`${c.ad}, ${ekli(A.ad, 'i')} tanıdı. Elçilik için üç katlı bir bina bakıyorlar.`, `${ekli(c.ad, 'in')} haritalarında artık ${A.ad} da var.`, `${ekli(c.ad, 'den')} ilk elçi geldi. Bavulunda bayrağının küçük bir kopyası vardı.`, `${c.ad} meclisi ${ekli(A.ad, 'i')} tanıma kararını kabul etti.`]), 'baris', [t.c, x]); this.tanBak(); },
  tanBak() {
    const t = this.ek.tan, A = this.C[t.c]; if (t.bit) return; if (!t.on && t.L.length >= 10) { t.on = 1; A.istikrar = Math.min(100, A.istikrar + 5); this.yaz(`${ekli(A.ad, 'in')} başkentinde onuncu elçilik açıldı. Halk kendini daha güvende hissediyor.`, 'zafer', [t.c]); }
    if (t.L.length >= this.tanHedef()) { t.bit = this.gun; A.istikrar = Math.min(100, A.istikrar + 10); A.buyume += .002; this.yaz(this.cag && this.cag < 1946 ? `Büyük devletler ${ekli(A.ad, 'i')} resmen masaya aldı. Adın artık bütün atlaslarda yazıyor.` : `${A.ad} Birleşmiş Milletler'e kabul edildi. Bayrağın öteki bayrakların yanında dalgalanıyor.`, 'zafer', [t.c]); if (t.c === this.ben) this.basar('tanindi'); }
  },
  tanIste(x) {
    const t = this.ek.tan, c = this.C[x = this.efendi(x)]; if (!t || t.c !== this.ben || t.L.includes(x)) return [false, `${c.ad} seni zaten tanıyor.`]; if (this.savas(t.c, x)) return [false, 'Savaştığın ülke seni tanımaz.']; const k = this.kalan('tn', t.c, x); if (k) return [false, `${c.ad} düşünüyor. ${k} gün sonra yine sor.`];
    this.bekle.set(`tn${t.c},${x}`, this.gun + 60); const { s, n } = this.tanSans(x); if (this.sans() < s * 1.5) { this.tani(x); return [true, `${c.ad} seni tanıdı. Artık masaya eşit oturursunuz.`]; } this.iliskiEkle(t.c, x, -1); return [false, `${c.ad} şimdilik hayır dedi${n.length ? ': ' + n.slice(0, 2).join(', ') : ''}.`];
  },
  taninmaGunu() {
    const t = this.ek.tan; if (!t || t.c !== this.ben || !this.var(t.c)) return; if (!t.id && this.gun - t.g > 480 && this.var(t.u) && !t.L.includes(t.u) && !this.savas(t.c, t.u)) { t.id = 1; if (this.iliski(t.c, t.u) > 50) this.tani(t.u); else this.siraya('tanIddia', { u: t.u }); } if (t.bit || this.gun % 10 !== 4) return;
    let n = 0; for (const x of this.tanBekle()) { if (this.savas(t.c, x) || x === t.u) continue; const s = this.tanSans(x).s; if (this.sans() < Math.max(0, s - .12) * .09) { this.tani(x, n++ > 0); if (n > 2) break; } }
  }
};
export function tanYazi(o, { es, bayrak, btn }) {
  const t = o.ek.tan; if (!t || t.c !== o.ben || t.bit) return ''; const H = o.tanHedef(), L = o.tanBekle().filter(x => !o.savas(o.ben, x)).map(x => [x, o.tanSans(x).s]).sort((a, b) => b[1] - a[1]).slice(0, 4); return `<section class="rak"><b>Dünya seni tanısın</b><p>${t.L.length} ülke tanıdı, ${H} olunca ${o.cag && o.cag < 1946 ? 'büyük devletler seni masaya alır' : 'Birleşmiş Milletler\'e girersin'}. Tanımayan ülke seninle ticaret ve ittifak yapmaz.</p><progress max="${H}" value="${t.L.length}"></progress><p class="not">En yakın olanlar:</p>${L.map(([x]) => `<button class="satir" data-e="ulke" data-n="${x}">${bayrak(x)}<b>${es(o.C[x].ad)}</b><small>${o.kalan('tn', o.ben, x) ? 'düşünüyor' : 'ilişki ' + Math.round(o.iliski(o.ben, x))}</small></button>`).join('')}</section>`;
}
