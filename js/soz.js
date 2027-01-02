// Söz defteri: oyuncunun verdiği sözler, günü gelince tutuldu mu diye bakılır. Güvenilirlik bütün dünyanın bakışını etkiler.
import { ekli, para, unutma } from './beyin.js'; import { sade } from './komut.js'; import { ulkeBul } from './emir.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v;
/** tür: [gün, ilişki, metin(o, söz)] */
export const SOZ = {
  dokunma: [365, 7, () => 'Bir yıl ona savaş açmayacaksın', () => 'bir yıl size savaş açmayacak'], savas: [150, 15, (o, q) => `${ekli(o.C[q.u].ad, 'e')} karşı savaşa gireceksin`, (o, q) => `${ekli(o.C[q.u].ad, 'e')} karşı savaşa girecek`],
  para: [90, 9, (o, q) => `${para(q.n)} göndereceksin`, (o, q) => `size ${para(q.n)} gönderecek`], boz: [60, 11, (o, q) => `${ekli(o.C[q.u].ad, 'le')} ittifakını bitireceksin`, (o, q) => `${ekli(o.C[q.u].ad, 'le')} ittifakını bitirecek`]
};
/** sohbette geçen cümleden söz çıkarır; şartlı cümle söz sayılmaz */
export function sozAnla(o, i, yazi) {
  const m = sade(yazi); if (/\?/.test(yazi) || /\b(eger|sartiyla|karsiliginda|belki)\b|\w+(rsan|rsen|rsaniz|rseniz)\b/.test(m)) return null; const U = ulkeBul(o, m).filter(x => x !== i && x !== o.ben), u = U[0];
  if (/\b(ittifak\w*|muttefik\w*)\b.*\b(bozacag|bitirecegi|birakacag|keseceg|cikacag)\w*/.test(m) && u >= 0) return { t: 'boz', u };
  if (/\b(savas ac(acag|ariz|arim)|savasa gir(eceg|eriz|erim)|saldir(acag|iriz|irim))\w*/.test(m) && u >= 0) return { t: 'savas', u };
  if (/\b(saldirma(yacag\w*|m|yiz)|dokunma(yacag\w*|m|yiz)|savas acma(yacag\w*|m|yiz))\b/.test(m) && !(u >= 0)) return { t: 'dokunma' };
  const n = m.match(/(\d+(?:[.,]\d+)?) ?(milyar|milyon)/); if (n && /\b(gonder|yolla|ver|ode)\w*(eceg|acag|eriz|erim|ariz|arim|rim|riz)\w*/.test(m)) return { t: 'para', n: parseFloat(n[1].replace(',', '.')) * (n[2] === 'milyon' ? .001 : 1) };
  return null;
}
export const soz = {
  sozGuv() { return Math.round(this.ek.guv ?? 60); }, sozler(i = -1) { return (this.ek.soz || []).filter(q => i < 0 || q.i === i); },
  sozNe(q, ai) { return SOZ[q.t][ai ? 3 : 2](this, q); },
  /** söz verilemezse nedeni */
  sozOlmaz(i, t, u, n) { const B = this.ben, L = this.sozler(i); if (!SOZ[t] || !this.var(i) || i === B) return 'Bu söz verilemez.'; if (this.savas(B, i)) return 'Savaşırken sözünü kimse dinlemez.'; if (this.sozGuv() < 15) return 'Sözün artık bir şey ifade etmiyor. Önce güvenini toparla.'; if (L.some(q => q.t === t && (q.u ?? -1) === (u ?? -1))) return 'Bu sözü zaten verdin.'; if (L.length > 2) return 'Ona verdiğin üç söz duruyor. Önce onları tut.'; if (t === 'savas' && (!this.var(u) || this.savas(B, u) || this.muttefik(i, u))) return 'Bu söz ona bir şey kazandırmıyor.'; if (t === 'boz' && !this.muttefik(B, u)) return 'Zaten müttefik değilsiniz.'; if (t === 'para' && !(n > 0 && n <= this.C[B].gsyh * .02)) return 'Bu kadar parayı ödeyebileceğine inanmadılar.'; return ''; },
  sozVer(i, t, u, n) {
    const e = this.sozOlmaz(i, t, u, n); if (e) return [false, e]; const q = { id: this.no++, i, t, g: this.gun, b: this.gun + SOZ[t][0] }; if (u >= 0) q.u = u; if (n) q.n = n; (this.ek.soz ||= []).push(q); const d = SOZ[t][1] * (.4 + this.sozGuv() / 100) * (t === 'para' ? Math.min(1.6, .5 + n / (this.C[i].gsyh * .002 + .01)) : 1); this.iliskiEkle(this.ben, i, d); unutma(this, i, `Oyuncu bize söz verdi: ${this.sozNe(q, 1)}. Son gün ${this.tarih(q.b).toLocaleDateString('tr', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}.`);
    return [true, `${this.C[i].ad} sözünü deftere yazdı: ${this.sozNe(q)}. Süren ${SOZ[t][0]} gün.`, q];
  },
  /** saldırmazlık: iki yıl, ateşkesle aynı kurala bağlıdır (bozan bütün dünyayı karşısına alır) */
  saldirmaz(c, u) {
    const U = this.C[u], r = this.iliski(c, u); if (this.savas(c, u)) return [false, `${ekli(U.ad, 'le')} savaştasın. Önce barış gerek.`]; if (this.muttefik(c, u)) return [false, `${U.ad} zaten müttefikin.`]; const k = this.kalan('b', c, u); if (k > 60) return [false, `${ekli(U.ad, 'le')} ${k} gün daha birbirinize saldıramazsınız.`]; const g = this.kalan('sm', c, u); if (g) return [false, `${U.ad} masadan yeni kalktı, ${g} gün sonra yine sor.`];
    if (this.ek.ult?.some(q => q.u === u)) return [false, `Ültimatomun hâlâ masada. ${U.ad} "önce tehdidi geri çekin" dedi.`];
    const ist = -35 + (U.ordu * U.teknik > this.C[c].ordu * this.C[c].teknik * 1.5 ? 20 : 0) + (60 - this.sozGuv()) / 2; if (r < ist) { this.bekle.set(`sm${c},${u}`, this.gun + 90); return [false, `${U.ad} imzalamadı. İlişki en az ${Math.ceil(ist)} olmalı (şimdi ${Math.round(r)}).`]; }
    this.bekle.set(`b${c},${u}`, this.gun + 730); this.bekle.set(`b${u},${c}`, this.gun + 730); this.iliskiEkle(c, u, 6); this.yaz(`${this.C[c].ad} ile ${U.ad} saldırmazlık anlaşması imzaladı. İki yıl kimse sınırı geçmeyecek.`, 'iliski', [c, u]); return [true, `${ekli(U.ad, 'le')} iki yıllık saldırmazlık anlaşması imzalandı. Bozan, bütün dünyayı karşısına alır.`];
  },
  /** iki ülkenin arasını açma; yakalanırsan ikisi de bilir */
  araBoz(c, a, b) {
    const A = this.C[a], U = this.C[b], C = this.C[c], g = this.kalan('ab', c, a), u = C.gsyh * .0006; if (a === b || a === c || b === c) return [false, 'İki ayrı ülke adı yaz.']; if (g) return [false, `Ajanlar izlerini siliyor, ${g} gün sonra yeniden dene.`]; if (C.para < u) return [false, `Bu iş ${para(u)} ister, hazinen yetmiyor.`]; C.para -= u; this.bekle.set(`ab${c},${a}`, this.gun + 75);
    if (this.sans() < .58 - (this.muttefik(a, b) ? .2 : 0)) { this.iliskiEkle(a, b, -22); this.yaz(`${ekli(A.ad, 'in')} gizli yazışması ${ekli(U.ad, 'de')} gazetelere düştü. Kimin sızdırdığı bilinmiyor.`, 'kriz', [a, b]); return [true, `Sahte belge yerine ulaştı. ${A.ad} ile ${ekli(U.ad, 'in')} arası 22 puan bozuldu (şimdi ${Math.round(this.iliski(a, b))}).`]; }
    this.iliskiEkle(c, a, -14); this.iliskiEkle(c, b, -14); return [false, `Belgedeki mühür ters çıktı. ${A.ad} ve ${U.ad} senin işin olduğunu anladı, ikisiyle de aran bozuldu.`];
  },
  sozOde(id) { const q = this.sozler().find(x => x.id === +id), B = this.C[this.ben]; if (!q || q.t !== 'para') return [false, 'Böyle bir borç yok.']; if (B.para < q.n) return [false, `Hazinede ${para(q.n)} yok.`]; B.para -= q.n; this.C[q.i].para += q.n; return [true, this.sozTut(q)]; },
  sozSil(q) { this.ek.soz = this.ek.soz.filter(x => x !== q); },
  sozTut(q) { this.sozSil(q); this.ek.guv = cl((this.ek.guv ?? 60) + 7, 0, 100); this.iliskiEkle(this.ben, q.i, 13); unutma(this, q.i, `Oyuncu sözünü tuttu: ${this.sozNe(q, 1)} demişti.`); this.ek.sozT = (this.ek.sozT || 0) + 1; if (this.ek.sozT >= 5) this.basar('soz'); return `Sözünü tuttun. ${ekli(this.C[q.i].ad, 'in')} sana bakışı değişti, güvenilirliğin %${this.sozGuv()}.`; },
  sozBoz(q) { this.sozSil(q); const B = this.ben, ne = this.sozNe(q); this.ek.guv = cl((this.ek.guv ?? 60) - 18, 0, 100); this.iliskiEkle(B, q.i, -30); for (const c of this.C) if (c.parca && c.usta < 0 && c.i !== B && c.i !== q.i) this.iliskiEkle(B, c.i, -3); unutma(this, q.i, `Oyuncu sözünü tutmadı: ${this.sozNe(q, 1)} demişti. Artık sözüne kolay inanmayız.`); this.yaz(`${this.C[q.i].ad} söz defterini basına gösterdi. Tutulmayan satır: "${ne}". Güvenilirliğin %${this.sozGuv()}.`, 'kriz', [B, q.i]); },
  sozGunu() {
    const B = this.ben; if (B < 0 || !this.ek.soz?.length && this.ek.guv === undefined) return;
    for (const q of [...this.sozler()]) { if (!this.var(q.i)) { this.sozSil(q); continue; } const s = this.savas(B, q.i); if (s) { if (s.saldirgan === B && s.g >= q.g) this.sozBoz(q); else this.sozSil(q); continue; } if (q.u >= 0 && !this.var(q.u)) { this.sozSil(q); continue; } if (q.t === 'savas' && this.savas(B, q.u) || q.t === 'boz' && !this.muttefik(B, q.u) || q.t === 'dokunma' && this.gun >= q.b) { this.yaz(this.sozTut(q), 'iliski', [B, q.i]); continue; } if (this.gun >= q.b) this.sozBoz(q); }
    if (this.gun % 30 === 11 && this.ek.guv !== undefined) { const f = (this.ek.guv - 60) / 45; if (Math.abs(f) > .15) for (const c of this.C) if (c.parca && c.usta < 0 && c.i !== B && !this.savas(B, c.i) && this.sans() < .5 && Math.abs(this.iliski(B, c.i)) < 70) this.iliskiEkle(B, c.i, f); this.ek.guv += this.ek.guv < 60 ? .4 : 0; }
  }
};
