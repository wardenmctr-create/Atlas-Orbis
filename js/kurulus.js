// Kendi ülkeni kur: ad, renk, tasarlanan bayrak ve başlangıç yeri. Aynı bayrak ekranı oyun içinde de açılır.
import { DESEN, SIMGE, bayrakZ, coz, kodla, karisik } from './bayrakci.js'; import { denemeTopu } from './simge.js'; import { yerler, ulkeBul } from './emir.js'; import { sade } from './komut.js';
const $ = i => document.getElementById(i);
const tuval = (k, w, h) => { const c = document.createElement('canvas'), q = 2; c.width = w * q; c.height = h * q; c.style.width = w + 'px'; c.style.height = h + 'px'; bayrakZ(c.getContext('2d'), k, 0, 0, w * q, h * q); return c; };
export const bosBayrak = () => coz(karisik());
/** bayrak ekranının içi; durum b nesnesinde tutulur */
export const bayrakIc = () => `<div id="byO"></div><div class="bys" id="byD" aria-label="Desen"></div><div class="bys" id="byS" aria-label="Simge"></div><div class="byr">${['1. renk', '2. renk', '3. renk', 'Simge'].map((a, i) => `<label>${a}<input type="color" data-r="${i}"></label>`).join('')}</div><button type="button" id="byK">Karıştır</button>`;
export function bayrakCanli(b, kirpik = () => 0) {
  const ciz = tam => {
    const k = kodla(b); $('byO').innerHTML = denemeTopu(k, kirpik(), 92); $('byO').append(tuval(k, 108, 72));
    if (tam !== 'top') for (const [id, L, f] of [['byD', DESEN, x => ({ ...b, d: x })], ['byS', SIMGE, x => ({ ...b, s: x, d: 'duz', r: [b.sr === b.r[0] ? '#888888' : b.r[0], b.r[1], b.r[2]] })]]) { const e = $(id), y = e.scrollLeft; e.replaceChildren(...Object.entries(L).map(([x, ad]) => { const q = document.createElement('button'); q.type = 'button'; q.setAttribute('aria-label', ad); q.title = ad; q.className = (id === 'byD' ? b.d : b.s) === x ? 'acik' : ''; q.append(tuval(kodla(f(x)), 45, 30)); q.onclick = () => { b[id === 'byD' ? 'd' : 's'] = x; ciz(); }; return q; })); e.scrollLeft = y; }
    for (const i of document.querySelectorAll('.byr input')) { const v = +i.dataset.r === 3 ? b.sr : b.r[i.dataset.r]; if (i.value !== v) i.value = v; }
  };
  let t = 0; for (const i of document.querySelectorAll('.byr input')) i.oninput = () => { if (+i.dataset.r === 3) b.sr = i.value; else b.r[i.dataset.r] = i.value; clearTimeout(t); t = setTimeout(ciz, 60); };
  $('byK').onclick = () => { Object.assign(b, bosBayrak()); ciz(); }; ciz(); return ciz;
}
/** yazılan yerden başlangıç toprağı: p merkez, l parçalar, u şimdiki sahibi */
export function yerSecimi(o, metin, boy) {
  const m = sade(metin || ''), ul = ulkeBul(o, m, 1)[0], yr = yerler(o, m).find(y => y.p !== undefined), p = yr ? yr.p : ul !== undefined ? o.C[ul].baskent : -1; if (!(p >= 0)) return null; const u = o.sahip[p], U = o.C[u], M = o.h.merkez, hep = o.hepsi(u).filter(q => o.sahip[q] === u); if (boy === 'ulke') return { p, u, l: hep, tum: 1 };
  const [al, nf, oran] = boy === 'sehir' ? [22e3, 4e6, .3] : [13e4, 14e6, .4], S = new Set([p]), K = [p]; let a = o.h.alan[p], n = o.h.nufus[p]; const uz = q => Math.hypot(M[2 * q] - M[2 * p], M[2 * q + 1] - M[2 * p + 1]);
  while (S.size < hep.length) { let en = null, e = 1e9; for (const x of K) o.h.komsular(x, q => { if (!S.has(q) && o.sahip[q] === u && uz(q) < e) { e = uz(q); en = q; } }); if (en === null || S.size >= 4 && (a + o.h.alan[en] > al || n + o.h.nufus[en] > Math.max(nf, 0) || n + o.h.nufus[en] > U.nufus * oran)) break; S.add(en); K.push(en); a += o.h.alan[en]; n += o.h.nufus[en]; if (K.length > 400) break; }
  return S.size > hep.length * .8 ? { p, u, l: hep, tum: 1 } : { p, u, l: [...S] };
}
/** ülkeyi kurar, sırasını döndürür. Oyun başlamadan çağrılır. */
export function kurulus(o, { ad, renk, bayrak, kirpik, yer }) {
  let c; const { p, u, l, tum } = yer, U = o.C[u]; if (tum) { c = U; Object.assign(c, { ad, renk, bayrak, kirpik }); c.usta = -1; c.ozel = 1; o.surum++; return c.i; }
  const S = new Set(l), h = o.h; c = o.yeniUlke(ad, l, u, renk, 1); if (!c) return -1; Object.assign(c, { bayrak, kirpik, usta: -1, ozel: 1, istikrar: 66, baskent: p }); for (const q of l) o.asil[q] = c.i;
  if (S.has(U.baskent)) U.baskent = o.hepsi(u).filter(q => o.sahip[q] === u).reduce((a, q) => h.nufus[q] > h.nufus[a] ? q : a); c.ordu = Math.max(14, c.nufus / 1e6 * 6); c.rezerv = Math.max(20, c.nufus / 1e3 * .014); c.para = Math.max(1.2, c.gsyh * .05);
  for (const b of o.birlikler) if (b.c === u && S.has(b.p)) { b.p = U.baskent; b.x = h.merkez[2 * b.p]; b.y = h.merkez[2 * b.p + 1]; } o.birlikler = o.birlikler.filter(b => b.c !== c.i); o.BL = null; o.birlikKurIlk(c); o.donanmaOlc(c); o.iliskiler.set(o.ik(c.i, u), 15); o.taban.set(o.ik(c.i, u), -10); for (const [a, b] of [[c.i, u], [u, c.i]]) o.bekle.set(`b${a},${b}`, o.gun + 730); o.tanBasla(c.i, u); o.butce(c); o.butce(U); o.ozetle(); o.uyarla(); o.dirL = null; o.kirli = 1; return c.i;
}
const BOY = { sehir: 'Bir şehir ve çevresi', bolge: 'Bir bölge', ulke: 'Ülkenin tamamı' };
export function kurulusKur({ oyun, es, soru, haber, nuf, bitti, hazirla }) {
  const D = { ad: '', renk: '#2E8C86', yer: '', boy: 'sehir', kirpik: 0, b: null };
  function pencere(ulke) {
    D.b ||= bosBayrak(); if (!D.yer && ulke) D.yer = ulke; let yr = null;
    soru(`<h2>Kendi ülkeni kur</h2><label class="gz2">Adı<input id="krA" maxlength="28" value="${es(D.ad)}" placeholder="Kuzey Ege Birliği" autocomplete="off"></label><div class="gzs"><label class="gz2">Nerede?<input id="krY" value="${es(D.yer)}" placeholder="İzmir" autocomplete="off"></label><label class="gz2">Büyüklük<select id="krB">${Object.entries(BOY).map(([k, a]) => `<option value="${k}"${D.boy === k ? ' selected' : ''}>${a}</option>`).join('')}</select></label></div><p class="not" id="krN" role="status"></p><h3>Bayrağın</h3>${bayrakIc()}<div class="gzs"><label class="gz2">Haritadaki rengi<input id="krR" type="color" value="${D.renk}"></label><label class="gz2">Kirpik<select id="krK"><option value="0">Yok</option><option value="1"${D.kirpik ? ' selected' : ''}>Var</option></select></label></div>`, [['Kur', () => {
      al(); if (!D.ad) { $('krA').focus(); $('krN').textContent = 'Önce ülkene bir ad ver.'; $('krN').scrollIntoView({ block: 'center' }); return 1; } hazirla(); const o = oyun(), y = yerSecimi(o, D.yer, D.boy); if (!y) { bak(); $('krY').focus(); return 1; } const i = kurulus(o, { ad: D.ad, renk: D.renk, bayrak: kodla(D.b), kirpik: D.kirpik, yer: y }); if (i < 0) { haber('Burada ülke kurulamadı, başka yer dene.', 'kriz'); return 1; } bitti(i);
    }, 'ana'], ['Vazgeç', al, '']]);
    function al() { D.ad = $('krA').value.trim(); D.yer = $('krY').value.trim(); D.boy = $('krB').value; D.renk = $('krR').value; D.kirpik = +$('krK').value; }
    function bak() { const o = oyun(); yr = yerSecimi(o, $('krY').value, $('krB').value); $('krN').textContent = yr ? `${yr.tum ? o.C[yr.u].ad : o.yerAdi([yr.p]) + ' çevresi'}: ${nuf(yr.l.reduce((t, p) => t + o.h.nufus[p], 0))} kişi. ${yr.tum ? `${o.C[yr.u].ad} artık senin adınla anılır.` : `${o.C[yr.u].ad} toprağından ayrılır, iki yıl birbirinize saldıramazsınız.`}` : $('krY').value.trim() ? 'Bu adla bir yer bulunamadı.' : 'Bir şehir, il ya da ülke adı yaz.'; }
    let t = 0; $('krY').oninput = () => { clearTimeout(t); t = setTimeout(bak, 250); }; $('krB').onchange = bak; const ciz = bayrakCanli(D.b, () => +$('krK').value); $('krK').onchange = () => ciz('top'); bak();
  }
  /** oyun içinde ad ve bayrak değiştirme */
  function degistir(c) { const b = coz(c.bayrak) || bosBayrak(); soru(`<h2>Ad ve bayrak</h2><label class="gz2">Adı<input id="krA" maxlength="28" value="${es(c.ad)}"></label>${bayrakIc()}`, [['Değiştir', () => { const ad = $('krA').value.trim(), o = oyun(); if (ad && ad !== c.ad) o.adDegis(c.i, ad); c.bayrak = kodla(b); o.surum++; o.bildir('toprak', []); haber('Yeni bayrak göndere çekildi.'); }, 'ana'], ['Vazgeç', null, '']]); bayrakCanli(b, () => c.kirpik); }
  return { pencere, degistir };
}
