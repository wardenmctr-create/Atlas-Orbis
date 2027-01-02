// Atlas Kupası: iki yılda bir 16 ülkelik futbol turnuvası. Oyuncunun maçı penaltılarla oynanır, sonuç istikrarı ve ilişkileri etkiler.
import { OLAYLAR } from './olaylar.js'; import { ekli } from './beyin.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, ist = (c, n) => { c.istikrar = cl(c.istikrar + n, 3, 100); };
export const TUR = ['Son 16', 'Çeyrek final', 'Yarı final', 'Final'];
const ARA = 7, kup = o => o.ek.kup;
export const kupa = {
  kupaGuc(c) { let h = 7; for (const x of this.C[c].k + (kup(this)?.y || 0)) h = (h * 31 + x.charCodeAt(0)) >>> 0; return 40 + h % 40 + Math.min(20, Math.log10(1 + this.C[c].nufus) * 2.4); },
  kupaKur() {
    const L = this.C.filter(c => c.parca && c.usta < 0 && c.nufus > 1.5e6 && c.i !== this.ben && !this.savasta(c.i).length).map(c => [c.i, this.sans() * 60 + Math.log10(c.gsyh + 1) * 16]).sort((a, b) => b[1] - a[1]).slice(0, 15).map(x => x[0]), y = this.tarih().getUTCFullYear(); if (L.length < 15 || this.C[this.ben].usta >= 0) return; L.splice(this.sans() * 16 | 0, 0, this.ben); this.ek.kup = { y, T: L, t: 0, g: this.gun + ARA, ev: L[this.sans() * 16 | 0], son: [] };
    this.yaz(`${y} Atlas Kupası ${ekli(this.C[this.ek.kup.ev].ad, 'de')} başlıyor. On altı ülke, tek top, sayısız bahane.`, 'iliski', [this.ek.kup.ev]); this.kupaCagri();
  },
  kupaRakip() { const k = kup(this); if (!k || k.bit) return -1; const j = k.T.indexOf(this.ben); return j < 0 ? -1 : k.T[j ^ 1]; },
  kupaCagri() { const r = this.kupaRakip(); if (r >= 0) this.siraya('kupaMac', { r, t: kup(this).t, y: kup(this).y }, ARA - 1); },
  /** iki ülkenin maçı: [a, b, gol, gol] */
  kupaOyna(a, b) { const f = this.kupaGuc(a) - this.kupaGuc(b), g = n => { let s = 0; for (let i = 0; i < 5; i++) if (this.sans() < .25 + n / 260) s++; return s; }; let x = g(f), y = g(-f); if (x === y) this.sans() < .5 + f / 200 ? x++ : y++; return [a, b, x, y]; },
  /** oyuncunun oynadığı maçın sonucu */
  kupaSonuc(x, y) { const k = kup(this), r = this.kupaRakip(); if (!k || r < 0 || x === y) return [false, 'Oynanacak maç yok.']; k.ben = [this.ben, r, x, y]; if (x > y) { ist(this.C[this.ben], 1 + k.t); this.iliskiEkle(this.ben, r, k.t > 1 ? -4 : 2); } else { ist(this.C[this.ben], -1); this.iliskiEkle(this.ben, r, 5); } return [true, x > y ? k.t === 3 ? `Kupa senin! ${x}-${y}.` : `${ekli(this.C[r].ad, 'i')} ${x}-${y} geçtin.` : `${this.C[r].ad} ${y}-${x} kazandı. Hakem tartışması bir hafta sürer.`]; },
  /** istenince oynanan dostluk maçı */
  dostlukMaci(c, u) { const U = this.C[u]; if (c === u || !U?.parca) return [false, 'Kiminle oynayacağını anlayamadım.']; if (this.cag && this.cag < 1900) return [false, 'Futbolun kuralları daha yazılmadı. Top var ama herkes eliyle tutuyor.']; if (this.savas(c, u)) return [false, `${ekli(U.ad, 'le')} savaştasınız. Sahaya çıkan mayına basar.`]; if (this.iliski(c, u) < -60) return [false, `${U.ad} "sizinle aynı çimde durmayız" dedi.`]; const g = this.kalan('mac', c, 0); if (g) return [false, `Takım yorgun, ${g} gün sonra oynayabilir.`]; this.bekle.set(`mac${c},0`, this.gun + 60);
    const f = (this.kupaGuc(c) - this.kupaGuc(u)) / 260, at = n => { let s = 0; for (let i = 0; i < 5; i++) if (this.sans() < .27 + n) s++; return s; }, x = at(f), y = at(-f); ist(this.C[c], x > y ? 1 : x < y ? -.5 : 0); this.iliskiEkle(c, u, x > y + 2 ? -3 : 6); const s = this.sans() * 3 | 0, son = x > y + 2 ? `${U.ad} teknik direktörü otobüse binmeden istifa etti.` : x > y ? ['Galibiyet golünü kaleci attı, kendisi de şaşkın.', 'Seyirci üç tur attı, oyuncular bir.', 'Hakem formayı imzalattı.'][s] : x < y ? ['Spor yazarları çimi suçladı.', 'Teknik direktör "önemli olan dostluktu" dedi, kimse bakmadı.', 'Kaleci telefonunu kapattı.'][s] : ['Beraberlik iki başkentte de zafer diye anlatıldı.', 'Maç bitti, çay faslı daha uzun sürdü.', 'En iyi oyuncu sahaya giren kedi seçildi.'][s];
    this.yaz(`Dostluk maçı: ${this.C[c].ad} ${x}-${y} ${U.ad}. ${son}`, 'iliski', [c, u]); return [true, `Maç ${x}-${y} bitti. ${son}`]; },
  kupaGunu() {
    const B = this.ben; if (this.cag || B < 0 || this.ek.surgun) return; let k = kup(this); const d = this.tarih(); if (d.getUTCMonth() === 5 && d.getUTCDate() === 8 && d.getUTCFullYear() % 2 === 0 && k?.y !== d.getUTCFullYear()) return this.kupaKur();
    if (!k || k.bit || this.gun < k.g + (this.kupaRakip() >= 0 && !k.ben && !k.gec ? 50 : 0)) return; delete k.gec; for (const c of k.T) if (!this.var(c)) k.T[k.T.indexOf(c)] = k.ev; const N = [], M = []; for (let i = 0; i < k.T.length; i += 2) { const a = k.T[i], b = k.T[i + 1], m = k.ben && (a === B || b === B) ? k.ben : this.kupaOyna(a, b); M.push(m); N.push(m[2] > m[3] ? m[0] : m[1]); } const oy = k.ben, ic = k.T.includes(B); delete k.ben; k.son.push(M); k.T = N; k.t++; k.g = this.gun + ARA;
    if (ic && !oy) { const m = M.find(m => m[0] === B || m[1] === B), q = m[0] === B, x = q ? m[2] : m[3], y = q ? m[3] : m[2], r = q ? m[1] : m[0]; this.yaz(`Takımın sahaya sensiz çıktı: ${ekli(this.C[r].ad, 'e')} karşı ${x}-${y}.`, x > y ? 'zafer' : 'kriz', [B, r]); ist(this.C[B], x > y ? 1 : -1); }
    if (N.length === 1) { k.bit = 1; const w = N[0], [a, b, x, y] = M[0]; ist(this.C[w], 6); this.ek.kupS = [...(this.ek.kupS || []), [k.y, w]].slice(-12); this.yaz(`${k.y} Atlas Kupası ${ekli(this.C[w].ad, 'in')}! Finalde ${this.C[a].ad} ${x}-${y} ${this.C[b].ad}. Kupa dönüş yolunda iki kez düşürüldü.`, w === B ? 'zafer' : 'iliski', [a, b]); if (w === B) { this.basar('kupa'); for (const c of this.C) if (c.parca && c.i !== B && this.sans() < .3) this.iliskiEkle(B, c.i, 3); } return; }
    this.kupaCagri();
  }
};
Object.assign(OLAYLAR, { kupaMac: { b: 'Maç günü', k: () => null, a: 0, y: (o, c) => `Atlas Kupası, ${TUR[c.t].toLocaleLowerCase('tr')}: rakip ${o.C[c.r].ad}. Normal süre golsüz bitti, sıra penaltılarda. Takım sana bakıyor.`, s: [
  ['Topun başına geç', 'Penaltıları sen atar, sen kurtarırsın', (o, c) => { if (o.kupaRakip() !== c.r || kup(o)?.ben) return 'Stadın ışıkları çoktan sönmüş.'; o.bildir('kupa'); return 'Formanı giydin, tribün adını söylüyor.'; }],
  ['Takıma güven', 'Maçı onlar bitirir', o => { if (kup(o)) kup(o).gec = 1; return 'Kaptan başparmağını kaldırdı. Eli biraz titriyordu.'; }],
  ['Rakibin kalecisine baklava yolla', 'Rakip biraz ağırlaşır, yakalanırsan ayıp olur', (o, c) => { if (o.kupaRakip() !== c.r || kup(o)?.ben) return 'Maç çoktan bitmiş, baklavayı siz yediniz.'; if (o.sans() < .3) { o.iliskiEkle(o.ben, c.r, -15); return o.kupaSonuc(1, 3)[1] + ' Tepsi kameralara yakalandı.'; } return o.kupaSonuc(4, 2)[1] + ' Kaleci üç dilim yemiş.'; }]] } });

/** penaltı penceresi */
export function penaltiKur({ oyun, es, soru, yap, topResim, ses, bitti }) {
  const YON = ['Sol', 'Orta', 'Sağ'];
  function ac() {
    const o = oyun(), r = o.kupaRakip(); if (r < 0 || o.ek.kup.ben) return; const k = o.ek.kup, B = o.ben, M = { a: [], b: [], sira: 0, kul: [0, 0, 0], kil: 0 }, al = o.C[r].k.charCodeAt(0) % 3;
    soru(`<h2>${TUR[k.t]}: penaltılar</h2><div class="pnS"><span>${topResim(o.C[B], 40)}<b id="pnA">0</b></span><span><b id="pnB">0</b>${topResim(o.C[r], 40)}</span></div><div class="pnN" id="pnN"></div><div class="pnK"><div class="pnF"></div><div class="pnT" id="pnT"></div><div class="pnG" id="pnG"></div><i id="pnO"></i></div><p id="pnM" role="status"></p><div class="iki pnD">${YON.map((y, i) => `<button type="button" data-y="${i}">${y}</button>`).join('')}</div>`, [['Pes et', () => { if (!M.son) yap('kupaSonuc', 0, 1); bitti(); }, '']]);
    const $ = i => document.getElementById(i), D = [...document.querySelectorAll('#soru .pnD button')]; D[0].parentElement.style.gridTemplateColumns = '1fr 1fr 1fr';
    const yer = (e, y, h = 0) => { e.style.transform = `translate(${(y - 1) * 92}px,${h}px)`; }, nok = () => { $('pnA').textContent = M.a.filter(Boolean).length; $('pnB').textContent = M.b.filter(Boolean).length; $('pnN').innerHTML = [M.a, M.b].map(l => `<span>${Array.from({ length: Math.max(5, l.length) }, (_, i) => `<i class="${l[i] === undefined ? '' : l[i] ? 'gol' : 'kac'}"></i>`).join('')}</span>`).join(''); };
    const kur = () => { nok(); const ben = M.sira % 2 === 0; $('pnG').innerHTML = topResim(o.C[ben ? r : B], 58); $('pnT').innerHTML = ''; yer($('pnG'), 1); $('pnO').className = ''; $('pnO').style.transform = ''; $('pnM').textContent = ben ? 'Sen atıyorsun. Nereye?' : `${o.C[r].ad} atacak. Nereye uçacaksın?`; D.forEach(b => b.disabled = false); M.kil = 0; };
    const bit = () => { const x = M.a.filter(Boolean).length, y = M.b.filter(Boolean).length, na = M.a.length, nb = M.b.length; if (na <= 5 && nb <= 5) { if (x + 5 - na < y || y + 5 - nb < x) return true; return na === 5 && nb === 5 && x !== y; } return na === nb && x !== y; };
    const at = y => {
      if (M.kil || M.son || !$('pnO')) return; M.kil = 1; D.forEach(b => b.disabled = true); const ben = M.sira % 2 === 0; let top, kal; if (ben) { top = y; const e = M.kul.indexOf(Math.max(...M.kul)); kal = M.sira > 3 && Math.random() < .4 ? e : Math.random() * 3 | 0; M.kul[y]++; } else { kal = y; top = Math.random() < .45 ? al : Math.random() * 3 | 0; }
      const gol = top !== kal && Math.random() > .05; $('pnO').className = 'uc'; yer($('pnO'), gol || top === kal ? top : top * 1.9 - .9, top === kal ? -96 : gol ? -112 : -165); yer($('pnG'), kal, kal === 1 ? 0 : 8); ses('zil');
      setTimeout(() => { if (!$('pnM')) return; (ben ? M.a : M.b).push(gol); nok(); $('pnM').textContent = gol ? ben ? 'Gol! Ağlar havalandı.' : 'Gol yedin. Kaleci kramponuna bakıyor.' : top === kal ? ben ? 'Kaleci çıkardı!' : 'Kurtardın!' : 'Top tribüne gitti, bir amca yakaladı.'; M.sira++; if (bit()) { const x = M.a.filter(Boolean).length, z = M.b.filter(Boolean).length; M.son = 1; document.querySelector('#soru .iki button[value]').textContent = 'Kapat'; $('pnM').textContent = yap('kupaSonuc', x, z)[1]; ses(x > z ? 'zafer' : 'kriz'); return; } setTimeout(() => $('pnM') && kur(), 950); }, 480);
    };
    D.forEach(b => b.onclick = () => at(+b.dataset.y)); kur();
  }
  return { ac };
}
export function kupaYazi(o, { es, bayrak, btn }) {
  const k = o.ek.kup, S = o.ek.kupS || []; if (!k && !S.length) return ''; const m = ([a, b, x, y]) => `<div class="kpM"><span class="${x > y ? 'on' : ''}">${bayrak(a)}${es(o.C[a].ad)}</span><b>${x}-${y}</b><span class="${y > x ? 'on' : ''}">${es(o.C[b].ad)}${bayrak(b)}</span></div>`, r = o.kupaRakip();
  return `<details class="dk"${k && !k.bit ? ' open' : ''}><summary>Atlas Kupası ${k.y}${k.bit ? '' : `, ${TUR[k.t].toLocaleLowerCase('tr')}`}</summary>${r >= 0 && !k.ben ? `<p>Sıradaki rakibin <b>${es(o.C[r].ad)}</b>. Takım seni bekliyor.</p>${btn('kupaAc', 'Penaltıları sen at', '', 'ana')}` : ''}${[...k.son].reverse().map((M, i) => `<h3>${TUR[k.son.length - 1 - i]}</h3>${M.map(m).join('')}`).join('')}${S.length ? `<p class="not">Eski şampiyonlar: ${S.map(([y, c]) => `${y} ${es(o.C[c].ad)}`).join(', ')}.</p>` : ''}</details>`;
}
