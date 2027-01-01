// Komutanlar: kadro, atama, madalya, emeklilik; ünlenen paşanın siyaseti, esir düşen komutan
import { OLAYLAR } from './olaylar.js'; import { ekli, para } from './beyin.js'; import { HUY } from './dunya.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, ist = (c, n) => { c.istikrar = cl(c.istikrar + n, 3, 100); };
export const komutan = {
  /** komutanın kaydı: m madalya, k küskün */
  gnK(b) { return (this.ek.gn ||= {})[b.gn ?? b.id] ||= { m: 0, k: 0 }; },
  kadro() { return this.birlikleri(this.ben, 'kara').map(b => ({ b, g: this.generali(b) })).sort((x, y) => y.g.z - x.g.z || y.b.asker - x.b.asker); },
  /** iki birliğin komutanı yer değiştirir; zaferleri kendileriyle gider */
  gnDegis(a, b) { const A = this.bir(a), B = this.bir(b); if (!A || !B || A === B || A.c !== this.ben || B.c !== this.ben || A.s !== 'kara' || B.s !== 'kara') return [false, 'Bu iki birlik arasında komutan değişmez.']; if (A.em || B.em) return [false, 'Taarruzun ortasında komutan değişmez. Önce durdur.']; const t = [A.gn ?? A.id, A.zaf || 0]; A.gn = B.gn ?? B.id; A.zaf = B.zaf || 0; [B.gn, B.zaf] = t; return [true, `${A.ad} artık ${this.generali(A).ad} emrinde, ${B.ad} ise ${this.generali(B).ad} emrinde.`]; },
  madalyaFiyat() { return this.C[this.ben].gsyh * .0001; },
  gnMadalya(id) { const b = this.bir(id), C = this.C[this.ben]; if (!b || b.c !== this.ben || b.s !== 'kara') return [false, 'Bu birlik yok.']; const g = this.generali(b), k = this.gnK(b), f = this.madalyaFiyat(); if (!g.z) return [false, `${g.ad} daha bir zafer kazanmadı. Madalya boşa takılmaz.`]; if (k.m >= g.z) return [false, `${g.ad} bu zaferler için madalyasını aldı.`]; if (C.para < f) return [false, `Tören için ${para(f)} lazım.`]; C.para -= f; k.m++; k.k = 0; ist(C, 1); return [true, `${ekli(g.ad, 'in')} göğsüne ${k.m}. madalya takıldı. Birliği %${k.m * 2 > 10 ? 10 : k.m * 2} daha güçlü vuruyor.`]; },
  gnEmekli(id) { const b = this.bir(id), C = this.C[this.ben]; if (!b || b.c !== this.ben || b.s !== 'kara') return [false, 'Bu birlik yok.']; if (b.em) return [false, 'Taarruzun ortasında komutan değişmez. Önce durdur.']; const g = this.generali(b); delete (this.ek.gn || {})[b.gn ?? b.id]; b.gn = 'y' + this.no++; b.zaf = 0; if (g.z > 2) ist(C, -2 - Math.min(4, g.z)); return [true, `${g.ad} emekli oldu${g.z > 2 ? ', kışlada yüzler asık' : ', balkonunda domates yetiştirecek'}. Yerine ${this.generali(b).ad} geldi.`]; },
  /** madalyanın güce katkısı */
  gnGuc(b) { const k = this.ek.gn?.[b.gn ?? b.id]; return k ? 1 + Math.min(.1, k.m * .02) - (k.k ? .06 : 0) : 1; },
  /** birlik eridi: tanınmış komutan esir düşebilir */
  gnEsir(b) { if (b.c !== this.ben || b.s !== 'kara' || !(b.zaf > 1) || this.ek.esir || this.ek.surgun) return; const N = this.komsuUlkeler(this.ben), L = [...this.dusmanlar(this.ben)].filter(i => this.var(i)).sort((x, y) => N.has(y) - N.has(x) || this.C[y].ordu - this.C[x].ordu); if (!L.length) return; this.ek.esir = { u: L[0], a: this.generali(b).ad, n: b.gn ?? b.id, z: b.zaf }; this.siraya('gnEsir', {}, 5); },
  gnDondur() { const e = this.ek.esir; delete this.ek.esir; const b = e && this.birlikleri(this.ben, 'kara').filter(q => !q.em).sort((x, y) => (x.zaf || 0) - (y.zaf || 0) || y.asker - x.asker)[0]; if (!b) return ''; b.gn = e.n; b.zaf = e.z; return b.ad; },
  komutanGunu() {
    const B = this.ben; if (B < 0 || this.gun % 30 !== 19 || !this.var(B) || this.ek.surgun) return; const e = this.ek.esir; if (e && !this.var(e.u)) { const a = this.gnDondur(); if (a) this.yaz(`${e.a} esaretten döndü ve ${a} birliğinin başına geçti.`, 'zafer', [B]); }
    if (this.gun - (this.ek.gnG ?? -999) < 300) return; const t = this.kadro().find(q => q.g.z > 3 && !this.gnK(q.b).s); if (t && this.sans() < .35) { this.ek.gnG = this.gun; this.siraya('gnUnlu', { b: t.b.id, a: t.g.ad, n: t.b.gn ?? t.b.id }); }
  }
};
const uye = (o, c) => { const b = o.bir(c.b); return b && b.c === o.ben && (b.gn ?? b.id) === c.n ? b : null; }, fid = (o, c) => o.C[o.ben].gsyh * .0015 * Math.min(4, 1 + (o.ek.esir?.z || 1) / 2);
Object.assign(OLAYLAR, {
  gnUnlu: { b: 'Meydanlarda bir isim', k: () => null, a: 0, y: (o, c) => `Halk ${ekli(c.a, 'in')} posterlerini satıyor, bebeklere adı veriliyor. Dün biri senin yanından geçip onun imzasını istedi.`, s: [
    ['Yanına al', 'Savunma bakanı olur, istikrar artar; birliği onsuz kalır', (o, c) => { const b = uye(o, c); ist(o.C[o.ben], 7); if (b) { b.gn = 'y' + o.no++; b.zaf = 0; } o.C[o.ben].teknik = Math.min(1.5, o.C[o.ben].teknik + .01); return `${c.a} takım elbiseye zor sığdı ama alkış aldı.`; }],
    ['Uzak bir elçiliğe yolla', 'Tehlike biter, kışla küser', (o, c) => { const b = uye(o, c); ist(o.C[o.ben], -3); if (b) { b.gn = 'y' + o.no++; b.zaf = 0; } const u = o.C.filter(x => x.parca && x.usta < 0 && x.nufus > .3 && x.i !== o.ben && !o.savas(o.ben, x.i)).sort((x, y) => x.nufus - y.nufus)[o.sans() * 12 | 0]; if (u) o.iliskiEkle(o.ben, u.i, 12); return u ? `${c.a} artık ${u.ad} elçisi. İlk mektubunda yalnızca "Burada tank yok." yazıyordu.` : `${c.a} köyüne çekildi.`; }],
    ['Bırak cephede kalsın', 'En iyi komutanın sende kalır, ama gözü koltuğa kayabilir', (o, c) => { const b = uye(o, c); if (!b) return 'Hayat devam etti.'; if (o.C[o.ben].istikrar < 50 && o.sans() < .4) { ist(o.C[o.ben], -9); return `${c.a} bir akşam radyoda uzun uzun konuştu. Adını hiç anmadı ama herkes anladı.`; } o.gnK(b).s = 1; return `${c.a} posteri görünce utandı, "Ben askerim" deyip cepheye döndü.`; }]] },
  gnEsir: { b: 'Komutanın esir düştü', k: () => null, a: 0, y: o => { const e = o.ek.esir; return e ? `${e.a}, ${ekli(o.C[e.u].ad, 'in')} elinde. Fotoğrafta elinde bir tas çorba var, yüzü asık. Bırakmak için ${para(fid(o))} istiyorlar.` : 'Esir komutan evine dönmüş bile.'; }, s: [
    ['Fidyeyi öde', 'Hemen döner', o => { const e = o.ek.esir; if (!e) return 'Gerek kalmadı.'; const p = fid(o), A = o.C[o.ben]; if (A.para < p) return 'Kasada bu kadar para yok. Komutan bekliyor.'; A.para -= p; o.C[e.u].para += p; const a = o.gnDondur(); return a ? `${e.a} döndü ve ${a} birliğinin başına geçti.` : `${e.a} döndü, ama başına geçecek birlik yok.`; }],
    ['Komando yolla', 'Beşte iki ihtimalle kurtulur', o => { const e = o.ek.esir; if (!e) return 'Gerek kalmadı.'; if (o.sans() < .4) { const a = o.gnDondur(); ist(o.C[o.ben], 4); return `Gece yarısı helikopterle alındı. ${a ? `${a} birliğinin başında.` : ''}`; } delete o.ek.esir; ist(o.C[o.ben], -4); return `Baskın yanlış binaya yapıldı. ${e.a} savaş bitene kadar orada ve artık kimse yerini bilmiyor.`; }],
    ['Savaş bitince döner', 'Para gitmez, halk üzülür', o => { const e = o.ek.esir; if (!e) return 'Gerek kalmadı.'; delete o.ek.esir; ist(o.C[o.ben], -2); return `${e.a} için her akşam bir mum yakılıyor.`; }]] }
});
/** Ordu sayfasındaki kadro penceresi */
export function komutanKur({ oyun, es, bin, soru, yap }) {
  const O = () => oyun(), satir = ({ b, g }, x = '') => { const o = O(), k = o.ek.gn?.[b.gn ?? b.id], q = HUY[g.huy]; return `<div class="kmS"><b>${es(g.ad)}</b><p>${es(b.ad)}, ${bin(b.asker)} asker. ${g.z ? `${g.z} zafer` : 'Henüz zaferi yok'}${k?.m ? `, ${k.m} madalya` : ''}.</p><p class="not">${q[0]}: ${q[1]}.</p>${x}</div>`; };
  function ac(m = '') {
    const o = O(), L = o.kadro(), e = o.ek.esir; if (!L.length) return soru('<h2>Komutanlar</h2><p>Kara birliğin yok.</p>', [['Kapat', () => {}]]);
    soru(`<h2>Komutanlar</h2>${m ? `<p class="kmM" role="status">${es(m)}</p>` : ''}${e ? `<p>${es(e.a)} esir, ${es(ekli(o.C[e.u].ad, 'in'))} elinde.</p>` : ''}<div class="kmL">${L.slice(0, 30).map(q => satir(q, `<div class="secenek"><button type="button" data-km="degis" data-n="${q.b.id}">Yerini değiştir</button>${q.g.z > (o.ek.gn?.[q.b.gn ?? q.b.id]?.m || 0) ? `<button type="button" data-km="madalya" data-n="${q.b.id}">Madalya: ${para(o.madalyaFiyat())}</button>` : ''}<button type="button" data-km="emekli" data-n="${q.b.id}">Emekli et</button></div>`)).join('')}</div>`, [['Kapat', () => {}]]);
    bagla(t => ({ degis: n => sec(n), madalya: n => { ac(yap('gnMadalya', n)[1]); }, emekli: n => { ac(yap('gnEmekli', n)[1]); } })[t]);
  }
  function sec(n) { const o = O(), b = o.bir(n); if (!b) return ac(); soru(`<h2>${es(o.generali(b).ad)} kiminle yer değiştirsin?</h2><div class="kmL">${o.kadro().filter(q => q.b.id !== n).slice(0, 30).map(q => satir(q, `<button type="button" data-km="ile" data-n="${q.b.id}">Bununla değiştir</button>`)).join('') || '<p>Başka kara birliğin yok.</p>'}</div>`, [['Geri', () => { setTimeout(() => ac()); }]]); bagla(() => m => { ac(yap('gnDegis', n, m)[1]); }); }
  const bagla = f => { const d = document.getElementById('soru'); d.querySelectorAll('[data-km]').forEach(x => x.onclick = () => { d.close(); setTimeout(() => f(x.dataset.km)(+x.dataset.n), 30); }); };
  return { ac };
}
