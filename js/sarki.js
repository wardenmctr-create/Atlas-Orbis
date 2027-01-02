// Atlas Şarkı Yarışması: tek yıllarda, mayısta. Şarkını kendin kurarsın, jüriler 5, 3, 2 ve 1 gül dağıtır. Durum: o.ek.srk = { y, ev, T: katılanlar, moda, S: {ülke: [tür, sahne, ad]}, oy, P, bit }
import { OLAYLAR } from './olaylar.js'; import { ekli } from './beyin.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, ist = (c, n) => { c.istikrar = cl(c.istikrar + n, 3, 100); }, sr = o => o.ek.srk, GUL = [5, 3, 2, 1];
export const TURS = [['Ağıt', 'Salonu ağlatır'], ['Oyun havası', 'Salonu kaldırır'], ['Türkü', 'Dede de sever, torun da'], ['Gürültü', 'Gençler bayılır, avize sallanır'], ['Komik', 'Ya çok tutar ya hiç']];
export const SAHNE = [['Tek ışık', 'Yalnız ses'], ['Ateş ve duman', 'İtfaiye hazır'], ['Dev kostüm', 'Kapıdan zor girer'], ['Keçi', 'Canlı bir keçi'], ['Kırk davul', 'Komşu ülke de duyar']];
const UYUM = [[18, 2, 4, -6, -4], [2, 8, 10, 8, 14], [14, -2, 6, 10, 8], [-4, 18, 8, 2, 10], [-2, 4, 14, 18, 2]];
const MODA = ['ağlamak', 'dans etmek', 'köyünü hatırlamak', 'kulağını tıkamak', 'gülmek'];
const AD = [['Gar Lokantası', 'Yarım Kalan Çorba', 'Mendilim Sende', 'Son Vapur', 'Pencerede Yağmur', 'Mektup Geri Geldi'], ['Düğün Var', 'Üç Adım Sağa', 'Topuk Kırıldı', 'Halaybaşı', 'Terle Gel', 'Masalar Kenara'], ['Dere Boyu', 'Ninemin Sandığı', 'Çoban Yıldızı', 'Karlı Geçit', 'Kaval', 'Harman Yeri'], ['Gök Gürledi', 'Cam Çerçeve', 'Komşu Uyandı', 'Yangın Var', 'Tavan Uçtu', 'Demir Kapı'], ['Çorabım Tek', 'Kedi Müdür Oldu', 'Kaşık Nerede', 'Turşu Suyu', 'Merdivende Kaldık', 'Patates Beni Anlar']];
const YORUM = [v => `Ve ${ekli(v, 'den')} selamlar, burada hava güzel, hemen söylüyorum.`, v => `${v} jürisi üç saat tartıştı, ikisi küs.`, v => `${v} bağlantısı bir koptu bir geldi.`, v => `${v} sunucusu önce kendi şarkısını söylemek istedi.`, v => `${v} gülleri vazosuyla yolladı.`, v => `${v} jürisi kimseyi şaşırtmadı.`, v => `${v} sonucu okurken güldü, sebebini söylemedi.`, v => `${v} jürisinde bir kişi uyuyormuş, oyu geçerli sayıldı.`];
const KOPYA = (L, a) => L[a % L.length];
export const sarki = {
  sarkiKur(ev) {
    const B = this.ben, d = this.tarih(), y = d.getUTCFullYear(), son = (this.ek.srkS || []).at(-1)?.[1]; const uy = c => c.parca && c.usta < 0 && c.nufus > 3e5 && c.i !== B, L = this.C.filter(uy).map(c => [c.i, this.sans() * 50 + Math.log10(c.gsyh + 1) * 9 + (this.iliski(B, c.i) + 100) * .08 + (this.komsuUlkeler(B).has(c.i) ? 22 : 0) - this.savasta(c.i).length * 15]).sort((a, b) => b[1] - a[1]).slice(0, 11).map(x => x[0]); if (L.length < 6) return false;
    if (ev === undefined) ev = son !== undefined && (son === B || this.C[son].parca && this.C[son].usta < 0) ? son : L[this.sans() * L.length | 0]; if (ev !== B && !L.includes(ev)) L[L.length - 1] = ev;
    const moda = this.sans() * 5 | 0, S = {}, kul = new Set(); for (const c of L) { const t = this.sans() < .4 ? moda : this.sans() * 5 | 0, s1 = this.sans() * 5 | 0, s2 = this.sans() * 5 | 0; let a = this.sans() * 6 | 0, n = 0; while (kul.has(KOPYA(AD[t], a)) && n++ < 6) a++; kul.add(KOPYA(AD[t], a)); S[c] = [t, UYUM[t][s1] > UYUM[t][s2] ? s1 : s2, KOPYA(AD[t], a)]; } this.ek.srk = { y, ev, T: L, moda, S, g: this.gun + 34 }; this.yaz(`${y} Atlas Şarkı Yarışması ${ekli(this.C[ev].ad, 'de')} yapılacak. Salonun avizesi şimdiden sigortalandı.`, 'iliski', [ev]); return true;
  },
  /** oyuncunun şarkısı. lobi: jürilere gizlice hediye */
  sarkiYolla(tur, sahne, ad, lobi) {
    const k = sr(this), B = this.ben, C = this.C[B]; if (!k || k.bit) return [false, 'Şu an başvuru alan bir yarışma yok.']; if (k.S[B]) return [false, 'Şarkın zaten yolda.']; if (!TURS[tur] || !SAHNE[sahne]) return [false, 'Türü ve sahneyi seç.'];
    const u = C.gsyh * .0002 * (lobi ? 3 : 1); if (C.para < u) return [false, 'Sahne parası bile yok.']; C.para -= u; k.S[B] = [tur, sahne, String(ad || KOPYA(AD[tur], this.gun)).replace(/[<>&"]/g, '').slice(0, 28)]; if (!k.T.includes(B)) k.T.push(B); (k.lobi ||= {})[B] = lobi ? 1 : 0;
    this.yaz(`${C.ad}, Atlas Şarkı Yarışması'na "${k.S[B][2]}" ile katılıyor.`, 'iliski', [B]); return [true, `"${k.S[B][2]}" yola çıktı. Gece ${Math.max(1, k.g - this.gun)} gün sonra.`];
  },
  sarkiEvSahibi() { const k = sr(this), C = this.C[this.ben], u = C.gsyh * .0012; if (this.ek.surgun) return [false, 'Sürgünde salon bulmak zor.']; if (k && !k.bit) return [false, `Bu yılki yarışma zaten ${ekli(this.C[k.ev].ad, 'de')}.`]; const b = this.kalan('srk', this.ben, 0); if (b) return [false, `Seyirci daha dinleniyor, ${b} gün sonra yapılabilir.`]; if (C.para < u) return [false, 'Salonu kiralayacak para yok.']; if (!this.sarkiKur(this.ben)) return [false, 'Katılacak ülke bulunamadı.']; C.para -= u; return [true, 'Davetiyeler gitti. Şarkı Yarışması bu yıl sende!']; },
  /** bütün oylar. kime: oyuncunun jürisinin beş gülü */
  sarkiGece(kime = -1) {
    const k = sr(this), B = this.ben; if (!k || k.bit) return [false, 'Yarışma çoktan bitti.']; k.T = k.T.filter(c => this.C[c].parca && k.S[c]); const T = k.T, P = {}, KL = {}; for (const c of T) { const [t, s] = k.S[c]; P[c] = 0; KL[c] = 40 + UYUM[t][s] * .7 + (t === k.moda ? 9 : 0) + this.sans() * 32 + (t === 4 ? this.sans() * 24 - 12 : 0); }
    const lb = k.lobi?.[B] && k.S[B], yak = lb && this.sans() < .3; for (const c in k.lobi || {}) if (k.lobi[c] && KL[c] !== undefined) KL[c] += +c === B && yak ? -25 : 8; const J = [...T]; if (!J.includes(B) && !this.ek.surgun) J.push(B); for (let i = J.length - 1; i > 0; i--) { const j = this.sans() * (i + 1) | 0;[J[i], J[j]] = [J[j], J[i]]; }
    k.oy = J.map(v => { const N = this.komsuUlkeler(v), L = T.filter(c => c !== v).map(c => [c, KL[c] + this.iliski(v, c) * .12 + (N.has(c) ? 7 : 0) + this.sans() * 46 - (this.savas(v, c) ? 60 : 0) + (v === B && c === kime ? 999 : 0)]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]); L.forEach((c, i) => { P[c] += GUL[i]; }); return [v, L]; });
    k.P = Object.entries(P).map(([c, p]) => [+c, p]).sort((a, b) => b[1] - a[1] || KL[b[0]] - KL[a[0]]); k.bit = 1; k.yak = yak ? 1 : 0; const w = k.P[0][0], W = this.C[w], sira = k.P.findIndex(x => x[0] === B); this.bekle.set(`srk${B},0`, this.gun + 300); this.ek.srkS = [...(this.ek.srkS || []), [k.y, w, k.S[w][2]]].slice(-12);
    ist(W, 4); W.para += W.gsyh * .0015; const E = this.C[k.ev]; E.para += E.gsyh * .001; if (k.ev === B) ist(E, 2); for (const [v, L] of k.oy) if (v !== L[0]) this.iliskiEkle(v, L[0], v === B || L[0] === B ? 6 : 3);
    this.yaz(`${k.y} Atlas Şarkı Yarışması'nı ${W.ad} kazandı: "${k.S[w][2]}", ${k.P[0][1]} gül. ${k.P.at(-1)[1] ? `Son sıradaki ${this.C[k.P.at(-1)[0]].ad} "katılmak önemliydi" dedi.` : `${this.C[k.P.at(-1)[0]].ad} tek gül alamadı, jüriyi ülkeye almama kararı aldı.`}`, w === B ? 'zafer' : 'iliski', [w, k.ev]);
    if (yak) { this.yaz(`${ekli(this.C[B].ad, 'in')} jürilere hediye yolladığı ortaya çıktı. Hediyeler geri gelmedi.`, 'kriz', [B]); for (const c of T) if (c !== B) this.iliskiEkle(B, c, -4); }
    if (w === B) { this.basar('sarki'); for (const c of this.C) if (c.parca && c.i !== B && this.sans() < .3) this.iliskiEkle(B, c.i, 3); } else if (sira === k.P.length - 1) ist(this.C[B], -1); else if (sira > 0 && sira < 3) ist(this.C[B], 2);
    return [true, sira < 0 ? `${W.ad} kazandı.` : w === B ? `Birinci oldun! ${k.P[0][1]} gül.` : `${sira + 1}. oldun, ${k.P[sira][1]} gül. Birinci ${W.ad}.`];
  },
  sarkiGunu() {
    const B = this.ben; if (B < 0 || this.ek.surgun || !this.C[B].parca) return; const k = sr(this), d = this.tarih(), y = d.getUTCFullYear(); if (d.getUTCMonth() === 3 && d.getUTCDate() === 18 && y % 2 && (k?.y === y ? !k.bit : this.sarkiKur())) this.siraya('sarkiCagri', { y }, 1);
    if (!k || k.bit) return; if (this.gun === k.g) this.siraya('sarkiGece', { y: k.y }, 0); else if (this.gun > k.g + 12) this.sarkiGece();
  }
};
Object.assign(OLAYLAR, {
  sarkiCagri: { a: 0, k: () => null, b: 'Şarkı Yarışması', y: (o, c) => { const k = sr(o); return k?.y === c.y && !k.bit ? `${ekli(o.C[k.ev].ad, 'de')} sahne kuruluyor, ${k.T.length} ülke hazır. Kulisten gelen habere göre jüriler bu yıl ${MODA[k.moda]} istiyor. Katılacak mısın?` : 'Başvuru süresi geçmiş.'; }, s: [
    ['Şarkını kur', 'Türünü, sahnesini, adını sen seçersin', o => { o.bildir('sarki', 'kur'); return 'Stüdyonun ışığı yandı.'; }],
    ['Radyodan birini yolla', 'Şarkıyı danışmanlar seçer', o => { const k = sr(o); return k && !k.bit ? o.sarkiYolla(o.sans() * 5 | 0, o.sans() * 5 | 0, '')[1] : 'Başvuru süresi geçmiş.'; }],
    ['Bu yıl izleriz', 'Yine de oy verirsin', () => 'Ülke çekirdek almaya gitti.']] },
  sarkiGece: { a: 0, k: () => null, b: 'Şarkı gecesi', y: o => { const k = sr(o); return k && !k.bit ? `Salon dolu, ${k.S[o.ben] ? `"${k.S[o.ben][2]}" az önce bitti` : 'bütün şarkılar bitti'}. Sıra güllerde: her jüri 5, 3, 2 ve 1 gül verecek.` : k?.P ? 'Güller dağıtılmış, gecenin tekrarı yayında.' : 'Salonun ışıkları sönmüş, sandalyeler toplanıyor.'; }, s: [
    ['Canlı izle', 'Beş gülü kime vereceğini sen söylersin', o => { o.bildir('sarki', 'gece'); return 'Koltuğa oturdun. Jüri başkanın telefonda bekliyor.'; }],
    ['Sabah öğrenirim', 'Oyu jüri kendi verir', o => o.sarkiGece()[1]]] }
});

/** türüne göre o an bestelenen kısa parça */
function ezgi(c, tur, sahne, ad) {
  if (!c || c.state !== 'running') return 0; let r = 7; for (const h of ad + sahne) r = (r * 31 + h.charCodeAt(0)) % 2147483647; const q = () => (r = r * 16807 % 2147483647) / 2147483647, D = [[0, 2, 3, 5, 7, 8, 11], [0, 1, 4, 5, 7, 8, 10], [0, 2, 3, 5, 7, 9, 10], [0, 3, 5, 6, 7, 10, 12], [0, 2, 4, 5, 7, 9, 11]][tur], v = [.5, .2, .34, .17, .24][tur], K = [50, 57, 55, 45, 60][tur], W = ['sine', 'triangle', 'triangle', 'sawtooth', 'square'][tur], t0 = c.currentTime + .06, N = Math.round(7 / v), cum = [];
  const ses = (m, t, s, g, w) => { const o = c.createOscillator(), a = c.createGain(), f = c.createBiquadFilter(); o.type = w; o.frequency.value = 440 * 2 ** ((m - 69) / 12); f.type = 'lowpass'; f.frequency.value = 2200; a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(g, t + .015); a.gain.exponentialRampToValueAtTime(.0001, t + s); o.connect(f).connect(a).connect(c.destination); o.start(t); o.stop(t + s + .05); };
  const vur = (t, hz, g) => { const o = c.createOscillator(), a = c.createGain(); o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * .5, t + .14); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0001, t + .2); o.connect(a).connect(c.destination); o.start(t); o.stop(t + .25); }; let d = 4;
  for (let i = 0; i < N; i++) { const t = t0 + i * v, b = i % 8; if (i < 8) { d = cl(d + [-2, -1, 1, 1, 2][q() * 5 | 0], 0, 11); cum.push(q() < .82 || !i ? d : -1); } const n = cum[b]; if (n >= 0) { const e = (i >> 3) % 4 === 3 && b > 5 ? 0 : n; ses(K + 12 + D[e % 7] + 12 * (e / 7 | 0), t, v * 1.7, tur === 3 || tur === 4 ? .035 : .07, W); } if (!(i % 4)) ses(K + D[[0, 3, 4, 0][(i >> 3) % 4]] - 12, t, v * 3.6, .07, 'triangle'); if (sahne === 4 ? !(i % 2) || q() < .4 : tur === 1 || tur === 3 ? [0, 3, 4, 6].includes(b) : tur === 2 && !(i % 4)) vur(t, b ? 140 : 95, .16); }
  if (sahne === 3) for (let i = 0; i < 5; i++) ses(62 + (i % 2) * 2, t0 + N * v * .55 + i * .07, .09, .06, 'sawtooth'); return N * v;
}

export function sarkiKurul({ oyun, es, soru, yap, topResim, ses, bitti, baglam }) {
  const $ = i => document.getElementById(i);
  function kur() {
    const o = oyun(), k = sr(o); if (!k || k.bit || k.S[o.ben]) return; let t = k.moda, s = 0, elle = 0; const sec = (ad, L) => `<div class="srS" data-g="${ad}">${L.map(([a, b], i) => `<button type="button" data-i="${i}"><b>${a}</b><small>${b}</small></button>`).join('')}</div>`, para = o.C[o.ben].gsyh * .0002;
    soru(`<h2>Şarkını kur</h2><p class="not">Jüriler bu yıl ${MODA[k.moda]} istiyor. Sahne türe yakışırsa daha çok gül gelir.</p><h3>Tür</h3>${sec('t', TURS)}<h3>Sahne</h3>${sec('s', SAHNE)}<label for="srAd"><b>Şarkının adı</b></label><input id="srAd" maxlength="28" autocomplete="off"><button type="button" id="srD">Dinle</button><label class="srL"><input type="checkbox" id="srB"> Jürilere gizlice hediye yolla (üç kat masraf, yakalanabilirsin)</label>`, [['Yolla', () => { const r = yap('sarkiYolla', t, s, $('srAd').value.trim(), $('srB').checked ? 1 : 0); ses(r[0] ? 'zil' : 'kriz'); bitti(r); }, 'ana'], ['Vazgeç', () => {}, '']]);
    const ciz = () => { document.querySelectorAll('#soru .srS').forEach(g => [...g.children].forEach((b, i) => b.setAttribute('aria-pressed', i === (g.dataset.g === 't' ? t : s)))); if (!elle) $('srAd').value = AD[t][(k.y + s) % 6]; }; $('srAd').oninput = () => { elle = 1; };
    document.querySelectorAll('#soru .srS button').forEach(b => b.onclick = () => { b.parentElement.dataset.g === 't' ? t = +b.dataset.i : s = +b.dataset.i; ciz(); }); $('srD').onclick = () => { const q = ezgi(baglam(), t, s, $('srAd').value), b = $('srD'); if (!q) { b.textContent = 'Önce oyunun sesini aç'; return; } b.disabled = true; setTimeout(() => { b.disabled = false; }, q * 1000); }; ciz();
  }
  function gece() {
    const o = oyun(), k = sr(o), B = o.ben; if (!k) return; if (k.bit) return goster([true, '']); const A = k.T.filter(c => c !== B);
    soru(`<h2>Beş gül kime?</h2><p class="not">Seçtiğin ülke bunu unutmaz.</p><div class="srS srK">${A.map(c => `<button type="button" data-c="${c}">${topResim(o.C[c], 30)}<span><b>${es(o.C[c].ad)}</b><small>"${es(k.S[c][2])}", ${TURS[k.S[c][0]][0].toLocaleLowerCase('tr')}</small></span></button>`).join('')}</div>`, [['Jüri karar versin', () => { setTimeout(goster, 60, yap('sarkiGece', -1)); }, '']]);
    document.querySelectorAll('#soru .srK button').forEach(b => b.onclick = () => { const r = yap('sarkiGece', +b.dataset.c); goster(r); });
  }
  function goster(r) {
    const o = oyun(), k = sr(o), B = o.ben; if (!k?.oy) return; let n = 0, z = 0; const P = Object.fromEntries(k.T.map(c => [c, 0]));
    soru(`<h2>Güller sayılıyor</h2><p id="srM" role="status"></p><div id="srT"></div>`, [['Sonucu göster', () => { if (n < k.oy.length) { clearTimeout(z); while (n < k.oy.length) ekle(); tablo(); son(); return 1; } clearTimeout(z); bitti(); }, '']]);
    const ekle = () => { k.oy[n++][1].forEach((c, i) => { P[c] += GUL[i]; }); }, tablo = y => { if (!$('srT')) return; const S = Object.entries(P).map(([c, p]) => [+c, p]).sort((a, b) => b[1] - a[1] || k.P.findIndex(q => q[0] === a[0]) - k.P.findIndex(q => q[0] === b[0])); $('srT').innerHTML = S.map(([c, p], i) => { const e = y ? y[1].indexOf(c) : -1; return `<div class="srR${c === B ? ' ben' : ''}"><i>${i + 1}</i>${topResim(o.C[c], 24)}<span>${es(o.C[c].ad)}</span>${e >= 0 ? `<em>+${GUL[e]}</em>` : ''}<b>${p}</b></div>`; }).join(''); };
    const son = () => { const w = k.P[0][0]; $('srM').innerHTML = `<b>${es(o.C[w].ad)} kazandı!</b> "${es(k.S[w][2])}". ${k.S[B] && w !== B ? es(r[1].replace(/ Birinci .*/, '')) : w === B ? 'Gelecek yarışma sende, keçiye yer ayır.' : ''}${k.yak ? ' Hediyelerin de haberlere çıktı.' : ''}`; const b = document.querySelector('#soru .iki button[value]') || document.querySelector('#soru .iki button'); if (b) b.textContent = 'Kapat'; ses(w === B ? 'zafer' : 'zil'); ezgi(baglam(), k.S[w][0], k.S[w][1], k.S[w][2]); };
    const adim = () => { if (!$('srT')) return; if (n >= k.oy.length) return son(); const y = k.oy[n]; ekle(); tablo(y); $('srM').textContent = `${y[0] === B ? 'Senin jürin konuştu.' : KOPYA(YORUM, y[0] + k.y + n)(o.C[y[0]].ad)} Beş gül: ${o.C[y[1][0]].ad}.`; ses('zil'); z = setTimeout(adim, 2100); }; tablo(); z = setTimeout(adim, 600);
  }
  return { ac: v => v === 'gece' ? gece() : kur() };
}
export function sarkiYazi(o, { es, bayrak, btn }) {
  const k = sr(o), S = o.ek.srkS || []; if (!k && !S.length) return ''; const B = o.ben, kal = k ? Math.max(0, k.g - o.gun) : 0;
  return `<details class="dk"${k && !k.bit ? ' open' : ''}><summary>Atlas Şarkı Yarışması ${k?.y || ''}</summary>${k && !k.bit ? `<p>${ekli(o.C[k.ev].ad, 'de')}, ${kal ? `${kal} gün sonra` : 'bu gece'}. ${k.S[B] ? `Şarkın: "${es(k.S[B][2])}".` : `Jüriler bu yıl ${MODA[k.moda]} istiyor.`}</p>${k.S[B] ? kal ? '' : btn('sarkiAc', 'Geceyi izle', 'data-n="gece"', 'ana') : kal ? btn('sarkiAc', 'Şarkını kur', 'data-n="kur"', 'ana') : btn('sarkiAc', 'Geceyi izle', 'data-n="gece"', 'ana')}` : ''}${k?.P ? k.P.map(([c, p], i) => `<div class="srR${c === B ? ' ben' : ''}"><i>${i + 1}</i>${bayrak(c)}<span>${es(o.C[c].ad)}<small>"${es(k.S[c][2])}"</small></span><b>${p}</b></div>`).join('') : ''}${S.length ? `<p class="not">Eski birinciler: ${S.map(([y, c]) => `${y} ${es(o.C[c].ad)}`).join(', ')}.</p>` : ''}</details>`;
}
