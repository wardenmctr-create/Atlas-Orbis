// Dünya krizleri: şehirden şehre yayılan salgın ve zincirleme ekonomik buhran. Aynı anda yalnız biri sürer.
import { OLAYLAR } from './olaylar.js'; import { ekli, para } from './beyin.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, B = o => o.C[o.ben], ist = (c, n) => { c.istikrar = cl(c.istikrar + n, 0, 100); }, kd = k => { let h = 7; for (const x of k) h = h * 31 + x.charCodeAt(0) | 0; return (h >>> 0) % 100 / 100; };
export const TEDBIR = [['Serbest', 'Hayat sürer, hastalık da'], ['Maske ve mesafe', 'Yayılmayı yavaşlatır, ekonomi az etkilenir'], ['Karantina', 'Yayılmayı durdurur, çarşı kapanır, halk bunalır']];
const YAY = [1, .7, .4], ZARAR = [0, .0012, .0055], ek = o => o.ek.dkz ||= { son: 0 };
export const kisi = n => n >= 1e6 ? `${(n / 1e6).toLocaleString('tr', { maximumFractionDigits: 1 })} milyon` : n >= 1e4 ? `${Math.round(n / 1e3)} bin` : Math.round(n).toLocaleString('tr');
// aynı cümle arka arkaya iki krizde çıkmasın: kaçıncı kriz olduğuna göre sıradaki seçilir
const sec = (o, l) => l[((o.ek.dkz?.es?.length || 0)) % l.length];
export const kriz = {
  krz() { return this.ek.dkz?.a; },
  /** dönemin bilinen salgınları kendi gününde, diğerleri rastgele başlar */
  krzBasla(t, i, ad) {
    const E = ek(this), L = this.C.filter(c => c.parca && c.usta < 0); if (E.a || !L.length) return null;
    if (t === 'salgin') {
      if (i === undefined) { const top = L.reduce((s, c) => s + c.nufus, 0); let r = this.sans() * top; i = (L.find(c => (r -= c.nufus) < 0) || L[0]).i; } const s = this.sehirler(i), yer = s[Math.min(s.length - 1, this.sans() * (this.eskiCag ? 1 : 4) | 0)]?.[0] || this.C[i].ad, tur = ['humması', 'öksürüğü', 'gribi', 'ateşi'][this.sans() * 4 | 0]; for (const c of this.C) delete c.sal;
      E.a = { t, g: this.gun, i, ad: ad || `${yer} ${tur}`, asi: {}, bul: [], dal: 0 }; this.C[i].sal = { h: 2e-4, b: 0, t: 0, o: 0 }; this.yaz(sec(this, [`${ekli(yer, 'de')} doktorlar adını koyamadığı bir hastalıkla uğraşıyor. Hastaneler dolmaya başladı.`, `${ekli(yer, 'de')} bir mahalle kapatıldı. Hekimler hastalığın daha önce görülmediğini söylüyor.`, `${ekli(yer, 'den')} dönen bir gemide mürettebatın yarısı ateşler içinde bulundu.`, `${ekli(yer, 'de')} eczanelerin önünde kuyruk uzuyor. Kimse neyin yayıldığını bilmiyor.`]), 'kriz', [i]);
    } else {
      if (i === undefined) { const l = [...L].sort((a, b) => b.gsyh - a.gsyh).slice(0, 5); i = l[this.sans() * this.sans() * l.length | 0].i; } for (const c of this.C) delete c.bun;
      const neden = ['büyük bir bankanın kepenk indirmesiyle', 'balon gibi şişen arsa fiyatlarının çökmesiyle', 'demiryolu hisselerinin bir günde erimesiyle', 'hasat borçlarının ödenmemesiyle'][(this.sans() * 4 | 0)]; const yan = this.komsuUlkeler(i);
      for (const c of L) c.bun = { g: this.gun + (c.i === i ? 0 : yan.has(c.i) ? 20 + this.sans() * 20 : 40 + this.sans() * 70) | 0, e: +(.55 + this.sans() * .45).toFixed(2), m: 0 }; this.C[i].bun.e = 1; E.a = { t, g: this.gun, i, ad: ad || `${this.tarih().getUTCFullYear()} buhranı` }; this.yaz(sec(this, [`${this.C[i].ad} borsası ${neden} bir günde değerinin üçte birini kaybetti. Komşu borsalar nefesini tuttu.`, `${ekli(this.C[i].ad, 'de')} tasarruf sahipleri bankalara koştu. Panik ${neden} başladı.`, `${ekli(this.C[i].ad, 'de')} işler ${neden} durdu. Alacaklılar komşu ülkelerin de kapısını çalıyor.`]), 'kriz', [i]);
    } this.C[i].istikrar -= 3; return E.a;
  },
  asiVar() { return !this.cag || this.cag >= 1938; },
  /** ülkenin salgın hızı; savaşta ve sınır açıkken artar */
  salEtki(c) { const s = this.C[c].sal; return s ? 1 - Math.min(.25, s.h * 1.5) : 1; },
  bunDerin(c) { const q = this.C[c].bun; if (!q || this.krz()?.t !== 'buhran') return 0; const t = this.gun - q.g; return t <= 0 ? 0 : cl(t < 90 ? t / 90 : t < 300 ? 1 : 1 - (t - 300) / 330, 0, 1) * q.e * (1 - q.m); },
  krizGunu() {
    const E = ek(this), a = E.a; if (!a) { if (this.gun % 10 !== 3) return; const d = this.tarih(), yil = d.getUTCFullYear(), ay = d.getUTCMonth(), ix = k => { const i = this.ix.get(k); return i !== undefined && this.var(i) ? i : undefined; }; if (this.cag === 1914 && yil === 1918 && ay === 2 && !E.t) { E.t = 1; this.krzBasla('salgin', ix('USA'), 'Büyük grip'); return; } if (this.cag === 1815 && yil === 1817 && ay === 7 && !E.t) { E.t = 1; this.krzBasla('salgin', ix('IND') ?? ix('GBR'), 'Kolera'); return; }
      if (!E.son) E.son = this.gun + 420 + this.sans() * 480 | 0; if (this.cag === 1914 && yil < 1919) return; if (this.gun >= E.son) { const t = E.gec === 'salgin' ? 'buhran' : E.gec === 'buhran' ? 'salgin' : this.sans() < .5 ? 'salgin' : 'buhran'; this.krzBasla(t); } return; }
    if (this.gun % 5 !== 3) return; if (a.t === 'salgin') this.salginAdim(a); else this.buhranAdim(a);
  },
  krzBitir(m) { const E = ek(this), a = E.a; E.gec = a.t; E.son = this.gun + 800 + this.sans() * 700 | 0; E.a = null; for (const c of this.C) { delete c.krz; delete c.bun; delete c.sal; } this.yaz(m, 'baris', []); if (this.ben >= 0) (E.es ||= []).push({ ad: a.ad, t: a.t, g: a.g, s: this.gun, o: a.olu || 0 }); },
  salginAdim(a) {
    const L = this.C.filter(c => c.parca), N = L.reduce((s, c) => s + c.nufus, 0) || 1; let H = 0, D = 0; for (const c of L) if (c.sal) H += c.sal.h * c.nufus; H /= N; const yay = [];
    const olum = (this.eskiCag ? this.cag === 1938 ? .009 : .016 : .005);
    for (const c of L) {
      let s = c.sal, gir = H * .004; for (const [k] of this.komsuUlkeler(c.i)) if (k >= 0 && this.C[k]?.sal) gir += this.C[k].sal.h * .006; if (this.savasta(c.i).length) gir *= 1.6; if (c.kap) gir *= .08; if (!s) { if (gir < 4e-6 || this.sans() > gir * 9000) continue; s = c.sal = { h: 1e-4, b: 0, t: 0, o: 0 }; yay.push(c); }
      if (c.i !== this.ben && !c.oyuncu) { const in_ = kd(c.k); s.t = s.h > .012 + in_ * .03 ? 2 : s.h > .002 + in_ * .01 ? 1 : s.h < .001 ? 0 : Math.min(s.t, 1); }
      const R = .55 * (.85 + kd(c.k + 'y') * .3) * YAY[s.t], yeni = Math.min(R * s.h * Math.max(0, 1 - s.b - s.h) + gir * .5 * (1 - s.b), .2), cik = s.h * .25; s.h = +Math.max(0, s.h + yeni - cik).toFixed(7); s.b = +cl(s.b + cik - s.b * .003 + (s.a ? .025 * (1 - s.b) : 0), 0, .97).toFixed(5);
      const ol = cik * olum * (s.hs ? .55 : 1) * (1 + Math.min(1, s.h * 8)); s.o = Math.round(s.o + ol * c.nufus); D += ol * c.nufus; if (ol > 1e-8) { s.om = (s.om || 0) + ol; } c.krz = +(ZARAR[s.t] + s.h * .05 + (c.kap ? .0015 : 0)).toFixed(5); ist(c, -s.h * 5 - (s.t === 2 ? .16 : 0));
    }
    a.olu = Math.round((a.olu || 0) + D); a.h = H; a.zir = Math.max(a.zir || 0, H);
    if (this.gun % 30 === 0) { const M = this.h.nufus; for (let p = 0; p < this.h.n; p++) { const q = this.C[this.hakim[p]].sal?.om; if (q) M[p] *= 1 - q; } for (const c of L) if (c.sal) delete c.sal.om; }
    const bn = this.ben, W = a.hab ||= {}; if (yay.some(c => c.i === bn) && this.var(bn)) { this.yaz(`${a.ad} ülkene girdi. İlk hastalar ${ekli(this.sehirler(bn)[0]?.[0] || this.C[bn].ad, 'de')}.`, 'kriz', [bn]); this.siraya('salIlk', {}); }
    const sy = L.filter(c => c.sal).length; for (const [k, n, m] of [['a', 12, sec(this, [`${a.ad} ${sy} ülkeye yayıldı. Limanlarda gemiler bekletiliyor.`, `${a.ad} sınır tanımıyor, hastalık görülen ülke sayısı ${sy} oldu.`, `${a.ad} için ${sy} ülke alarma geçti. Yolcular kapılardan geri çevriliyor.`])], ['b', L.length * .5 | 0, sec(this, [`${a.ad} artık dünyanın yarısında. Maske bulan şanslı.`, `Haritada hastalıksız ülke azalıyor, ${a.ad} yarıyı geçti.`, `${a.ad} yüzünden dünyanın yarısında okullar tatil.`])]]) if (sy >= n && !W[k]) { W[k] = 1; this.yaz(m, 'kriz', [a.i]); }
    if (this.asiVar()) this.asiAdim(a, L);
    const t = this.gun - a.g; if (a.zir && a.zir > H * 1.5 && !W.z && H > .0005) { W.z = 1; this.yaz(`${a.ad} ilk kez geriliyor. Dünyada can kaybı ${kisi(a.olu)}.`, 'baris', []); }
    if (t > 150 && H < 6e-5 || t > 480 && H < (a.zir || 0) * .2 || t > 900) { const k = L.filter(c => c.sal && c.nufus > 5e6).sort((x, y) => x.sal.o / x.nufus - y.sal.o / y.nufus), S = B(this); if (this.ben >= 0 && S.parca && k.length > 8 && k.slice(0, k.length * .2 | 0).includes(S)) { this.basar('hekim'); ist(S, 6); } this.krzBitir(`${a.ad} sona erdi. ${Math.round(t / 30)} ay sürdü, ${kisi(a.olu)} can aldı.${k[0] ? ` En az kayıp veren ülkelerden biri ${k[0].ad}.` : ''}`); }
  },
  asiAdim(a, L) {
    const R = [...L].filter(c => c.usta < 0).sort((x, y) => y.gsyh - x.gsyh).slice(0, 8), t = this.gun - a.g; for (const c of R) if (t > 60 && !a.bul.includes(c.i)) { a.asi[c.i] = +((a.asi[c.i] || 0) + (c.i === this.ben ? .004 : (.006 + kd(c.k) * .007) * (.7 + this.sans() * .6))).toFixed(4); }
    for (const i in a.asi) if (a.asi[i] >= 1 && !a.bul.includes(+i)) { const c = this.C[i]; a.bul.push(+i); if (c.sal) c.sal.a = 1; else c.sal = { h: 0, b: 0, t: 0, o: 0, a: 1 }; if (a.bul.length < 3) this.yaz(a.bul.length === 1 ? `Aşı yarışını ${c.ad} kazandı. ${a.ad} için ilk aşı hazır.` : `İkinci aşı ${ekli(c.ad, 'den')} geldi.`, 'baris', [+i]); if (+i === this.ben) this.siraya('asiBul', {}); a.bg ??= this.gun; }
    if (!a.bul.length) return; for (const c of L) { if (c.i === this.ben || c.oyuncu || c.sal?.a || !c.sal) continue; const v = a.bul.filter(i => i !== this.ben || a.pay === 'sat' || a.pay === 'bedava').find(i => !this.savas(i, c.i) && (this.muttefik(i, c.i) || this.iliski(i, c.i) > -30)); if (v === undefined) continue; const ge = this.gun - a.bg; if (this.sans() < (this.muttefik(v, c.i) ? .1 : ge < 40 ? .01 : .05)) { c.sal.a = 1; if (v === this.ben) { if (a.pay === 'sat') { const p = c.gsyh * .0008; c.para -= p; this.C[v].para += p; a.kaz = (a.kaz || 0) + p; } else this.iliskiEkle(v, c.i, 12); } } }
  },
  buhranAdim(a) {
    const bn = this.ben, W = a.hab ||= {}, t = this.gun - a.g; for (const c of this.C) { if (!c.parca || !c.bun) continue; const d = this.bunDerin(c.i); if (c.i !== bn && !c.oyuncu && d > .4 && !c.bun.p && c.para > c.gsyh * .012 && this.sans() < .03) { c.bun.p = 1; c.para -= c.gsyh * .008; c.bun.m += .35; } c.krz = +(d * .0095).toFixed(5); ist(c, -d * .22); }
    const S = bn >= 0 && B(this); if (S?.parca && S.bun && !W.i && this.bunDerin(bn) > .15) { W.i = 1; this.yaz(sec(this, [`Buhran sana da ulaştı. ${ekli(this.sehirler(bn)[0]?.[0] || S.ad, 'de')} bankaların önünde kuyruk var.`, `Buhran kapıdan içeri girdi. ${ekli(this.sehirler(bn)[0]?.[0] || S.ad, 'de')} dükkânlar veresiyeyi kesti.`, `Dışarıdaki çöküş seni de buldu. ${ekli(this.sehirler(bn)[0]?.[0] || S.ad, 'de')} iki fabrika aynı gün kapandı.`]), 'kriz', [bn]); this.siraya('bunIlk', {}); }
    if (t > 100 && !W.b) { W.b = 1; const k = this.C.filter(c => c.parca && c.bun).sort((x, y) => this.bunDerin(y.i) * y.gsyh - this.bunDerin(x.i) * x.gsyh)[0]; if (k) this.yaz(sec(this, [`İşsizlik her yerde. En ağır darbeyi yiyenlerden ${ekli(k.ad, 'de')} fabrikaların yarısı sessiz.`, `${ekli(k.ad, 'de')} çorba kuyrukları sokağı döndü. Buhran derinleşiyor.`, `Limanlarda boş gemiler yatıyor. ${k.ad} en çok zorlananlar arasında.`]), 'kriz', [k.i]); } if (t > 380 && !W.c) { W.c = 1; this.yaz(sec(this, ['Uzun aradan sonra ilk kez fabrikalar işçi arıyor. Buhranın en kötüsü geride kaldı.', 'Siparişler yavaş yavaş dönüyor. Tüccarlar en kötüsünün geçtiğini düşünüyor.', 'Bankaların önündeki kuyruklar dağıldı. Buhran gevşiyor.']), 'baris', []); }
    if (t > 740) this.krzBitir(`${a.ad} resmen bitti. Ekonomiler yeniden büyüyor.`);
  },
  // --- oyuncunun hamleleri
  tedbirAl(t) { const a = this.krz(), c = B(this); if (a?.t !== 'salgin') return [false, 'Şu an bir salgın yok.']; if (!c.sal) return [false, 'Hastalık henüz ülkende yok. Sınırı kapatabilirsin.']; t = cl(t | 0, 0, 2); if (c.sal.t === t) return [false, 'Zaten bu kural geçerli.']; c.sal.t = t; return [true, ['Yasaklar kalktı, sokaklar doldu.', 'Maske ve mesafe kuralı başladı.', 'Karantina başladı. Sokaklar boş, fırınlar açık.'][t]]; },
  sinirKapa(v) { const a = this.krz(), c = B(this); if (a?.t !== 'salgin' && !c.kap) return [false, 'Sınırı kapatmak için bir salgın yok.']; v = v === undefined ? !c.kap : !!v; if (!!c.kap === v) return [false, v ? 'Sınırlar zaten kapalı.' : 'Sınırlar zaten açık.']; if (v) c.kap = 1; else delete c.kap; return [true, v ? 'Giriş kapıları kapandı. Hastalık daha yavaş girer, ticaret biraz düşer.' : 'Sınırlar açıldı.']; },
  asiBedel() { return Math.max(.02, B(this).gsyh * .0015); },
  asiYatir() { const a = this.krz(), c = B(this); if (a?.t !== 'salgin') return [false, 'Şu an bir salgın yok.']; const b = this.asiBedel(); if (!this.asiVar()) { if (c.sal?.hs) return [false, 'Hastaneler zaten seferber.']; if (!c.sal) return [false, 'Hastalık henüz ülkende yok.']; if (c.para < b * 2) return [false, `${para(b * 2)} gerekiyor.`]; c.para -= b * 2; c.sal.hs = 1; ist(c, 2); return [true, 'Okullar hastaneye çevrildi, hekimler yola çıktı. Can kaybı azalacak.']; }
    if (a.bul.includes(this.ben)) return [false, 'Aşıyı zaten buldun.']; if (a.yg > this.gun) return [false, `Laboratuvarlar son parayı kullanıyor, ${a.yg - this.gun} gün bekle.`]; if (c.para < b) return [false, `${para(b)} gerekiyor.`]; c.para -= b; a.yg = this.gun + 25; a.asi[this.ben] = +Math.min(1, (a.asi[this.ben] || 0) + .1 + Math.min(.06, this.bitmis(this.ben, 'universite').length * .02)).toFixed(4); return [true, `Aşı çalışması %${Math.round(a.asi[this.ben] * 100)} tamam.`]; },
  asiAl() { const a = this.krz(), c = B(this); if (a?.t !== 'salgin' || !a.bul.length) return [false, 'Henüz aşı bulan yok.']; if (c.sal?.a) return [false, 'Aşın zaten var.']; const v = a.bul.filter(i => !this.savas(i, this.ben)).sort((x, y) => this.iliski(y, this.ben) - this.iliski(x, this.ben))[0]; if (v === undefined || this.iliski(v, this.ben) < -30 && !this.muttefik(v, this.ben)) return [false, v === undefined ? 'Aşısı olanlarla savaştasın.' : `${this.C[v].ad} sana satmıyor. Önce aranızı düzelt.`]; const b = c.gsyh * .0015 * (this.muttefik(v, this.ben) ? .4 : 1); if (c.para < b) return [false, `${para(b)} gerekiyor.`]; c.para -= b; this.C[v].para += b; c.sal ||= { h: 0, b: 0, t: 0, o: 0 }; c.sal.a = 1; return [true, `${this.C[v].ad} ilk sevkiyatı yolladı. Aşılama başladı.`]; },
  bunHamle(k) { const a = this.krz(), c = B(this), q = c.bun; if (a?.t !== 'buhran' || !q) return [false, 'Şu an bir buhran yok.']; if (q[k]) return [false, 'Bunu zaten yaptın.'];
    if (k === 'p') { const b = c.gsyh * .008; if (c.para < b) return [false, `${para(b)} gerekiyor.`]; c.para -= b; q.p = 1; q.m += .4; ist(c, 3); return [true, 'Bankalar ayakta kaldı, fabrikalara sipariş gitti. Buhran seni daha az vuracak.']; }
    if (k === 'd') { q.d = 1; q.m += .2; for (const u of this.ticaretleri(this.ben)) this.iliskiEkle(this.ben, u, -9); return [true, 'Gümrük kapılarına yüksek vergi kondu. Yerli üretici rahatladı, ortakların kızdı.']; }
    if (k === 'i') { const b = c.gsyh * .003; if (c.para < b) return [false, `${para(b)} gerekiyor.`]; c.para -= b; q.i = 1; q.m += .12; ist(c, 6); return [true, 'Yol ve baraj işleri başladı, işsizler maaş almaya başladı.']; } return [false, 'Böyle bir hamle yok.']; }
};
const sal = (o, t, k) => { o.tedbirAl(t); if (k) o.sinirKapa(1); };
Object.assign(OLAYLAR, {
  salIlk: { b: 'Hastalık ülkene girdi', k: () => null, a: 0, y: o => `${o.krz()?.ad || 'Salgın'} için doktorlar üç ayrı rapor getirdi. Kararını sonradan Ekonomi, Salgın sekmesinden değiştirebilirsin.`, s: [
    ['Karantina ve kapalı sınır', 'En az can kaybı, en çok ekonomi kaybı', o => { sal(o, 2, 1); return 'Sokaklar boşaldı. Balkonlardan akşam alkışı yükseliyor.'; }],
    ['Maske ve mesafe', 'İkisinin ortası', o => { sal(o, 1); return 'Herkes herkese iki adım uzaktan bakıyor.'; }],
    ['Hayat devam etsin', 'Ekonomi korunur, hastalık hızla yayılır', o => { sal(o, 0); return 'Düğünler ertelenmedi. Hastaneler buna sevinmedi.'; }]] },
  asiBul: { b: 'Aşıyı sen buldun', k: () => null, a: 0, y: () => 'Dünya kapında sırada. Ne yapacaksın?', s: [
    ['Bedava dağıt', 'Alan her ülkeyle aran belirgin ısınır', o => { const a = o.krz(); if (a) a.pay = 'bedava'; o.ek.teh = (o.ek.teh || 0) * .7; return 'İlk uçaklar kalktı. Adın yabancı okullarda anılıyor.'; }],
    ['Sat', 'Her alıcı para öder', o => { const a = o.krz(); if (a) a.pay = 'sat'; return 'Sipariş defteri bir günde doldu.'; }],
    ['Kendine sakla', 'Yalnız halkın aşılanır, dünya kızar', o => { const a = o.krz(); if (a) a.pay = 'sakla'; ist(B(o), 4); for (const c of o.C) if (c.parca && c.usta < 0 && c.i !== o.ben) o.iliskiEkle(o.ben, c.i, -5); return 'Aşı depoları asker koruyor.'; }]] },
  bunIlk: { b: 'Bankaların önünde kuyruk var', k: () => null, a: 0, y: o => `Buhran iki yıl sürebilir. Diğer adımlar Ekonomi, Buhran sekmesinde durur.`, s: [
    ['Kurtarma paketi', 'Gelirin yüzde birine yakını gider, darbe belirgin hafifler', o => o.bunHamle('p')[1]],
    ['Gümrük duvarı', 'Bedava, ticaret ortakların kızar', o => o.bunHamle('d')[1]],
    ['Bekle, geçer', 'Paran kalır, buhran tam vurur', () => 'Maliye bakanı pencereden dışarı bakıp sustu.']] }
});
