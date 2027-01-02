// Ültimatom: oyuncu ister, karşı taraf gücüne bakıp boyun eğer ya da reddeder. Reddedilen tehdit iki ay içinde savaşa dönmezse blöf sayılır.
import { ekli, para, unutma } from './beyin.js'; import { riskHesabi, nukleer } from './risk.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, GUN = 60;
export const ULT = { para: ['Para iste', .8], toprak: ['Toprak iste', .38], boz: ['İttifaktan çıksın', .6], ambargo: ['Ambargoyu kaldırsın', .9] };
export const ultimatom = {
  /** sınırdaki ilini bulur: [parçalar] */
  ultYer(u, p0 = -1) {
    const B = this.ben, h = this.h, il = h.meta.il, U = this.C[u], S = new Map(); if (p0 >= 0) { if (this.sahip[p0] !== u) return []; S.set(il[p0], 1); } else for (const a of this.K.s.get(B) || []) { const l = h.L[a], r = h.R[a]; if (r < 0) continue; const p = this.sahip[l] === u ? l : this.sahip[r] === u ? r : -1; if (p >= 0 && p < h.N0) S.set(il[p], (S.get(il[p]) || 0) + 1); }
    if (!S.size) return []; const P = new Map(); for (let p = 0; p < h.N0; p++) if (this.sahip[p] === u && S.has(il[p])) (P.get(il[p]) || P.set(il[p], []).get(il[p])).push(p); const e = l => this.degeri(l), L = [...P.values()].filter(l => !l.includes(U.baskent) && e(l) < U.gsyh * .25 && l.length < U.parca * .5).sort((a, b) => e(a) - e(b)); return L[L.length >> 1] || [];
  },
  ultPara(u) { const U = this.C[u]; return Math.max(.01, Math.min(U.gsyh * .008, Math.max(U.para * .6, U.gsyh * .003), this.C[this.ben].gsyh * .02)); },
  ultOlmaz(u, t, p = -1) {
    const B = this.ben, U = this.C[u]; if (!ULT[t] || u === B || !this.var(u)) return 'Böyle bir istek olmaz.'; if (this.savas(B, u)) return `${ekli(U.ad, 'le')} zaten savaştasın, isteğini barış masasında söyle.`; if (this.muttefik(B, u)) return `${U.ad} müttefikin. Önce ittifakı bozman gerekir.`; if (this.C[B].usta >= 0) return 'Bağlı bir ülke ültimatom veremez.'; const b = this.kalan('b', B, u); if (b) return `Aranızda ${b} gün daha geçerli bir saldırmazlık var.`; const g = this.kalan('ult', B, u); if (g) return `${U.ad} son ültimatomunu daha yeni yanıtladı. ${g} gün bekle.`;
    if (t === 'toprak' && !this.ultYer(u, p).length) return p >= 0 ? 'Orası istenebilecek bir yer değil: ya başkent çevresi ya da onların değil.' : 'Sınırınızda istenecek uygun bir il yok.'; if (t === 'boz' && !this.ultDost(u).length) return 'Kimseyle ittifakları yok.'; if (t === 'ambargo' && !this.ambargo.has(u * 4096 + B)) return 'Sana ambargo uygulamıyorlar.'; return '';
  },
  ultDost(u) { return this.C.filter(c => c.parca && c.usta < 0 && c.i !== u && c.i !== this.ben && this.muttefik(u, c.i)).sort((a, b) => b.ordu * b.teknik - a.ordu * a.teknik); },
  /** kabul ihtimali: 0..1 */
  ultSans(u, t) { const B = this.ben, r = riskHesabi(this, B, u); if (nukleer(this.C[u]) && !nukleer(this.C[B])) return .02; return cl(Math.pow(cl((r.sans - .68) / .32, 0, 1), 2) * ULT[t][1] * (.45 + this.sozGuv() / 110) * (this.C[u].istikrar < 40 ? 1.15 : 1) * (this.savasta(u).length ? 1.25 : 1) * (this.savasta(B).length ? .6 : 1), .02, .93); },
  ultVer(u, t, p = -1) {
    const e = this.ultOlmaz(u, t, p); if (e) return [false, e]; const B = this.ben, U = this.C[u], C = this.C[B], sans = this.ultSans(u, t); this.bekle.set(`ult${B},${u}`, this.gun + 240); const ps = t === 'toprak' ? this.ultYer(u, p) : [], yer = ps.length ? this.yerAdi(ps) : '', n = t === 'para' ? this.ultPara(u) : 0, dost = t === 'boz' ? this.ultDost(u)[0] : null, ne = { para: `${para(n)} ödemesini`, toprak: `${yer} bölgesini bırakmasını`, boz: dost && `${ekli(dost.ad, 'le')} ittifakını bitirmesini`, ambargo: 'ambargoyu kaldırmasını' }[t];
    for (const c of this.C) if (c.parca && c.usta < 0 && c.i !== B && c.i !== u) this.iliskiEkle(B, c.i, this.iliski(u, c.i) > 30 ? -5 : -1.5); this.yaz(`${C.ad}, ${ekli(U.ad, 'den')} ${ne} istedi: "Cevabınızı bekliyoruz, çok da beklemeyiz."`, 'kriz', [B, u]);
    if (this.sans() < sans) {
      this.iliskiEkle(B, u, -18); U.istikrar = cl(U.istikrar - 8, 3, 100); this.ek.guv = cl(this.sozGuv() + 2, 0, 100); if (t === 'para') { U.para -= n; C.para += n; } else if (t === 'toprak') { this.ilhak(ps, B); this.butce(U); this.butce(C); } else if (t === 'boz') this.ittifakBoz(u, dost.i, 1); else this.ambargoDegis(u, B);
      unutma(this, u, `Oyuncunun ültimatomuna boyun eğdik: ${ne} istedi, verdik. Bu hakareti unutmadık.`); this.yaz(`${U.ad} ültimatomu kabul etti. Meclisleri oylamayı kapalı oturumda yaptı.`, 'zafer', [B, u]); this.basar('ultimatom'); return [true, { para: `${U.ad} ${para(n)} ödedi.`, toprak: `${yer} tek mermi atılmadan senin oldu.`, boz: `${U.ad}, ${ekli(dost?.ad || '', 'le')} ittifakını bitirdi.`, ambargo: `${U.ad} ambargoyu kaldırdı.` }[t]];
    }
    this.iliskiEkle(B, u, -25); (this.ek.ult ||= []).push({ u, g: this.gun, b: this.gun + GUN }); unutma(this, u, `Oyuncu bize ültimatom verdi, ${ne} istedi. Reddettik, savaşa hazırlanıyoruz.`); if (U.para > U.gsyh * .002) this.topla(u, U.ordu * .12 + .5); this.yaz(`${U.ad} ültimatomu reddetti ve yedekleri çağırdı.`, 'kriz', [B, u]); return [false, `${U.ad} reddetti ve asker topluyor. ${GUN} gün içinde savaş açmazsan bütün dünya blöf yaptığını anlar.`];
  },
  ultGunu() { const L = this.ek.ult; if (!L?.length || this.ben < 0) return; for (const q of [...L]) { const s = this.savas(this.ben, q.u); if (!s && this.var(q.u) && this.gun < q.b) continue; this.ek.ult = this.ek.ult.filter(x => x !== q); if (s || !this.var(q.u)) continue; this.ek.guv = cl(this.sozGuv() - 15, 0, 100); unutma(this, q.u, 'Oyuncunun ültimatomu blöf çıktı. Tehditlerini ciddiye almayız.'); this.yaz(`${ekli(this.C[q.u].ad, 'e')} verdiğin ültimatomun süresi doldu, ordu yerinden kıpırdamadı. Güvenilirliğin %${this.sozGuv()} oldu.`, 'kriz', [this.ben, q.u]); } }
};
/** soru penceresinin içi ve düğmeleri */
export function ultSor(o, u, soru, yap, sonuc) {
  const L = Object.keys(ULT).filter(t => !o.ultOlmaz(u, t)), U = o.C[u]; if (!L.length) return sonuc([false, o.ultOlmaz(u, 'para') || 'İstenecek bir şey yok.']); const y = o.ultYer(u), ad = { para: () => `${para(o.ultPara(u))} ödesin`, toprak: () => `${o.yerAdi(y)} bölgesini bıraksın`, boz: () => `${ekli(o.ultDost(u)[0].ad, 'le')} ittifakını bitirsin`, ambargo: () => 'Ambargoyu kaldırsın' };
  soru(`<h2>${ekli(U.ad, 'e')} ültimatom</h2><p>Kabul ederse savaşmadan alırsın. Reddederse iki ay içinde savaş açman beklenir, yoksa blöfün görülür ve güvenilirliğin 15 puan düşer.</p>`, [...L.map(t => [`${ad[t]()} (kabul şansı %${Math.round(o.ultSans(u, t) * 100)})`, () => sonuc(yap('ultVer', u, t))]), ['Vazgeç', null]]);
}
