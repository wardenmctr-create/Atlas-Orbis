// Dünya kongresi: iki yılda bir büyük güçler toplanır, tasarılar oylanır. Oyuncu oy verir, tasarı sunar, kararsızları ikna eder. Karar ona karşı da çıkabilir.
import { OLAYLAR } from './olaylar.js'; import { ekli, para } from './beyin.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, ARA = 730, SURE = 120;
export const TASARI = {
  ambargo: { ad: 'Ambargo', acik: 'Evet diyenler bir buçuk yıl ticareti keser', m: (o, m) => `${ekli(o.C[m.a].ad, 'e')} ortak ambargo`, hedef: 1 },
  silah: { ad: 'Silahsızlanma', acik: 'Ordusu üç yıl boyunca bugünün üçte ikisini geçemez', m: (o, m) => `${o.C[m.a].ad} ordusunu küçültsün`, hedef: 1 },
  ates: { ad: 'Savaşı durdur', acik: 'Taraflar savaştan önceki sınırlarına döner', m: (o, m) => `${ekli(o.C[m.a].ad, 'in')} ${ekli(o.C[m.b].ad, 'e')} açtığı savaş dursun` },
  yardim: { ad: 'Yardım fonu', acik: 'Evet diyenler para verir, ülke toparlanır', m: (o, m) => `${ekli(o.C[m.a].ad, 'e')} yardım fonu`, hedef: 1 },
  bagimsiz: { ad: 'Bağımsızlık', acik: 'Bağlı ülke kendi devletini kurar', m: (o, m) => `${o.C[m.a].ad} ${ekli(o.C[m.b].ad, 'den')} ayrılıp bağımsız olsun` },
  sergi: { ad: 'Dünya sergisi', acik: 'Ev sahibi para ve istikrar kazanır', m: (o, m) => `Dünya sergisi ${ekli(o.sehirler(m.a)[0]?.[0] || o.C[m.a].ad, 'de')} açılsın`, hedef: 1 },
  gumruk: { ad: 'Gümrük indirimi', acik: 'Evet diyenlerin hazinesine para girer, araları ısınır', m: () => 'Ortak gümrük indirimi' }
};
export const tasariAd = (o, m) => TASARI[m.t].m(o, m);
const kong = o => o.ek.kng, acikMi = o => kong(o)?.M?.length > 0;
export const kongre = {
  kngAdi() { return this.cag === 1815 ? 'Avrupa Uyumu toplantısı' : this.cag ? 'Milletler toplantısı' : 'Dünya kongresi'; },
  kngUyeler() { const l = this.C.filter(c => c.parca && c.usta < 0 && c.i !== this.ben), s = new Set(); for (const c of [...l].sort((a, b) => b.gsyh - a.gsyh).slice(0, 10)) s.add(c.i); for (const c of l.sort((a, b) => b.ordu * b.teknik - a.ordu * a.teknik)) if (s.size < 14) s.add(c.i); return [...s]; },
  /** bir üyenin eğilimi: { v: 1 evet, -1 hayır, 0 çekimser, p puan, n en ağır sebep } */
  kngOy(c, m) {
    const C = this.C[c], l = [], ek = (n, v) => v && l.push([n, v]), r = x => this.iliski(c, x);
    if (m.t === 'ambargo' || m.t === 'silah') { if (c === m.a) return { v: -1, p: -999, n: 'Tasarı ona karşı' }; ek(r(m.a) < 0 ? `${ekli(this.C[m.a].ad, 'le')} arası kötü` : `${ekli(this.C[m.a].ad, 'le')} arası iyi`, -r(m.a) * .9); ek('Hedef müttefiki', this.muttefik(c, m.a) ? -45 : 0); ek('Savaştalar', this.savas(c, m.a) ? 60 : 0); ek('Hedefin gücünden korkuyor', m.a === this.ben ? this.tehdit() * .35 : this.savasta(m.a).some(s => s.saldirgan === m.a) ? 16 : 0); ek('Başkasının işine karışmak istemiyor', -8); }
    if (m.t === 'ates') { const s = this.savaslar.find(x => x.id === m.s), t = s && this.taraf(c, s); if (t) { const d = this.durum(c, s); ek(d > 5 ? 'Savaşı kazanıyor' : 'Savaştan çıkmak istiyor', d > 5 ? -60 : 50); } else { ek('Kan dursun istiyor', 15); ek(`${ekli(this.C[m.b].ad, 'i')} koruyor`, cl((r(m.b) - r(m.a)) * .35, 0, 40)); ek(`${ekli(this.C[m.a].ad, 'in')} yanında`, cl((r(m.b) - r(m.a)) * .35, -45, 0)); } }
    if (m.t === 'yardim') { if (c === m.a) return { v: 1, p: 999, n: 'Yardım ona gidecek' }; ek(r(m.a) > 0 ? 'Hedefi seviyor' : 'Hedefi sevmiyor', r(m.a) * .5); ek('Kasası boş', C.para < 0 ? -30 : 0); ek('İyi görünmek istiyor', 9); }
    if (m.t === 'bagimsiz') { if (c === m.b) return { v: -1, p: -999, n: 'Toprak onun' }; ek(r(m.b) < 0 ? `${ekli(this.C[m.b].ad, 'le')} arası kötü` : `${ekli(this.C[m.b].ad, 'le')} arası iyi`, -r(m.b) * .6); const n = this.bagli(c).length; ek(n ? 'Sıra kendi bağlılarına gelir diye korkuyor' : 'Halkların özgürlüğünü savunuyor', n ? -25 : 14); ek('Sahibinin müttefiki', this.muttefik(c, m.b) ? -30 : 0); }
    if (m.t === 'sergi') { if (c === m.a) return { v: 1, p: 999, n: 'Sergi onda açılacak' }; ek(r(m.a) > 0 ? 'Ev sahibini seviyor' : 'Ev sahibini sevmiyor', r(m.a) * .6); ek('Ev sahibi savaşta, yol güvenli değil', this.savasta(m.a).length ? -25 : 0); ek('Sergiyi kendi istiyordu', (m.z?.[c] || 0) < -6 ? -12 : 0); }
    if (m.t === 'gumruk') { ek('Ticareti seviyor', 10 + this.ticaretleri(c).length * 2); ek('Savaş ekonomisinde', this.savasta(c).length ? -22 : 0); ek('Ekonomisini kapalı tutuyor', C.para < 0 ? -14 : 0); }
    if (m.kim !== c && m.kim >= 0) ek(r(m.kim) > 0 ? 'Tasarıyı vereni seviyor' : 'Tasarıyı vereni sevmiyor', r(m.kim) * .18); ek('Senin ricanı dinledi', m.ik?.[c] || 0); const p = l.reduce((s, x) => s + x[1], 0) + (m.z?.[c] || 0), v = p > 5 ? 1 : p < -5 ? -1 : 0, n = l.filter(x => v ? x[1] * v > 0 : 1).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0]; return { v, p, n: n ? n[0] : '' };
  },
  kngSay(m) { let e = 0, h = 0, b = 0; for (const c of kong(this).uye) { if (!this.var(c)) continue; const v = this.kngOy(c, m).v; v > 0 ? e++ : v < 0 ? h++ : b++; } if (m.be === 1) e++; else if (m.be === -1) h++; else b++; return { e, h, b }; },
  kngGecer(m) { if (m.t === 'ates') return this.savaslar.some(s => s.id === m.s); if (m.t === 'bagimsiz') return this.C[m.a]?.parca && this.C[m.a].usta === m.b; return m.t === 'gumruk' || this.var(m.a); },
  kngEkle(m) { m.z = {}; for (const c of kong(this).uye) m.z[c] = Math.round((this.sans() - .5) * 24); m.ik = {}; m.be = 0; kong(this).M.push(m); },
  kngAc() {
    const K = kong(this), U = K.uye = this.kngUyeler(), B = this.ben, al = []; K.M = []; K.onerdi = 0; const kim = f => U.filter(f).sort(() => 0)[this.sans() * Math.max(1, U.filter(f).length) | 0] ?? U[0];
    if (this.tehdit() > 42) al.push({ t: this.sans() < .5 ? 'silah' : 'ambargo', a: B, kim: [...U].sort((a, b) => this.iliski(B, a) - this.iliski(B, b))[0] });
    const W = this.savaslar.filter(s => this.var(s.saldirgan) && this.var(s.kurban) && this.gun - s.g > 60).sort((a, b) => b.kayipA + b.kayipB - a.kayipA - a.kayipB); if (W[0]) al.push({ t: 'ates', s: W[0].id, a: W[0].saldirgan, b: W[0].kurban, kim: kim(c => !this.taraf(c, W[0])) }); const sal = W.find(s => s.saldirgan !== B && !(W[0] === s)) || W.find(s => s.saldirgan !== B); if (sal && this.sans() < .6) al.push({ t: 'ambargo', a: sal.saldirgan, kim: kim(c => this.iliski(c, sal.saldirgan) < 0 && c !== sal.saldirgan) });
    const K2 = this.C.filter(c => c.parca && c.usta >= 0 && this.var(c.usta) && c.nufus > 15e4), k = K2[this.sans() * K2.length | 0]; if (k && this.sans() < (k.usta === B ? .15 : .35)) al.push({ t: 'bagimsiz', a: k.i, b: k.usta, kim: kim(c => c !== k.usta && !this.bagli(c).length) }); const F = this.C.filter(c => c.parca && c.usta < 0 && c.nufus > 5e6 && !U.includes(c.i) && c.i !== B).sort((a, b) => a.gsyh / a.nufus - b.gsyh / b.nufus).slice(0, 12), f = F[this.sans() * F.length | 0]; if (f) al.push({ t: 'yardim', a: f.i, kim: kim(() => 1) }); const sg = [...U, B].filter(c => !this.savasta(c).length)[this.sans() * U.length | 0]; if (sg !== undefined) al.push({ t: 'sergi', a: sg, kim: sg === B ? kim(c => this.iliski(c, B) > -10) : sg }); al.push({ t: 'gumruk', kim: kim(() => 1) }); const es = K.es ||= [], an = m => m.t + (m.t === 'gumruk' ? '' : m.a), al2 = al.filter(m => m.a === B && TASARI[m.t].hedef && m.t !== 'sergi' || !es.includes(an(m))); if (al2.length > 1) al.splice(0, al.length, ...al2);
    if (al[0].a !== B) al.sort((a, b) => (b.t === 'ates') - (a.t === 'ates')); const ilk = al.shift(); this.kngEkle(ilk); const l = al.filter(m => m.t !== ilk.t), i = l[this.sans() * l.length | 0]; if (i) this.kngEkle(i); es.push(...K.M.map(an)); while (es.length > 6) es.shift();
    this.yaz(`${this.kngAdi()} için dört ay kaldı. Gündem: ${K.M.map(m => tasariAd(this, m)).join('; ')}.`, 'olay', [B, ...K.M.flatMap(m => [m.a, m.b]).filter(x => x >= 0)]);
  },
  kngOner(t, a) {
    const K = kong(this), B = this.ben; if (!acikMi(this)) return [false, `Gündem ${this.tarih(Math.max(this.gun, (K?.g ?? 480) - SURE)).toLocaleDateString('tr', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} günü açılacak, tasarını o zaman ver.`]; if (K.onerdi) return [false, 'Bu toplantı için tasarını verdin.']; const m = { t, a, kim: B }; if (!TASARI[t]) return [false, 'Böyle bir tasarı yok.'];
    if (t === 'ates') { const s = this.savaslar.find(s => s.saldirgan === a || s.kurban === a); if (!s || !this.var(s.saldirgan) || !this.var(s.kurban)) return [false, 'Bu ülke savaşta değil.']; m.s = s.id; m.a = s.saldirgan; m.b = s.kurban; } else if (t === 'bagimsiz') { const k = this.bagli(a).sort((x, y) => y.nufus - x.nufus)[0]; if (!k) return [false, 'Bu ülkenin bağlısı yok.']; m.a = k.i; m.b = a; } else if (t !== 'gumruk' && (!this.var(a) || a === B && t !== 'sergi')) return [false, 'Önce bir ülke seç.'];
    if (K.M.some(x => x.t === m.t && x.a === m.a)) return [false, 'Bu tasarı zaten gündemde.']; this.kngEkle(m); m.be = 1; K.onerdi = 1; if (t === 'silah' || t === 'ambargo') this.iliskiEkle(B, m.a, -12); if (t === 'bagimsiz') this.iliskiEkle(B, m.b, -12); return [true, `Tasarın gündemde: ${tasariAd(this, m)}.`];
  },
  kngVer(i, v) { const m = kong(this)?.M?.[i]; if (!m) return [false, 'Tasarı yok.']; m.be = m.be === v ? 0 : v; return [true, '']; },
  kngBedel(c) { return Math.min(this.C[this.ben].gsyh * .0025, this.C[this.ben].gsyh * .0004 + this.C[c].gsyh * .0003); },
  /** kararsızı ya da karşı tarafı kendi oyuna çekmek için pazarlık */
  kngIkna(i, c) {
    const m = kong(this)?.M?.[i], A = this.C[this.ben]; if (!m || !m.be) return [false, 'Önce kendi oyunu seç.']; if (m.ik[c]) return [false, 'Onunla zaten konuştun.']; const b = this.kngBedel(c); if (A.para < b) return [false, `${para(b)} gerekiyor.`]; A.para -= b; this.C[c].para += b; const k = this.iliski(this.ben, c), g = cl(16 + k * .2, 5, 34) * (.8 + this.sans() * .4); m.ik[c] = m.be * Math.round(g); this.iliskiEkle(this.ben, c, 2); const v = this.kngOy(c, m).v;
    return [v === m.be, v === m.be ? `${this.C[c].ad} seninle aynı oyu verecek.` : v === 0 ? `${this.C[c].ad} yumuşadı ama hâlâ kararsız.` : `${this.C[c].ad} zarfı aldı, fikrini değiştirmedi.`];
  },
  kngUygula(m, evet) {
    const B = this.ben, A = this.C[m.a], kes = a => { for (const c of evet) if (c !== a && !this.ambargo.has(c * 4096 + a)) { this.ambargo.add(c * 4096 + a); this.yaptirim.push({ c, a, s: -1, son: this.gun + 540 }); this.iliskiEkle(a, c, -8); } };
    if (m.t === 'ambargo') return kes(m.a), 'Limanlar kapanıyor.'; if (m.t === 'yardim') { let t = 0; for (const c of evet) if (c !== m.a) { const u = this.C[c].gsyh * .0005; this.C[c].para -= u; t += u; this.iliskiEkle(c, m.a, 6); } A.para += t; A.istikrar = Math.min(100, A.istikrar + 8); return `Fonda ${para(t)} toplandı.`; }
    if (m.t === 'sergi') { A.para += A.gsyh * .002; A.istikrar = Math.min(100, A.istikrar + 6); for (const c of evet) if (c !== m.a) this.iliskiEkle(c, m.a, 4); return `${A.ad} kapıları açtı.`; }
    if (m.t === 'gumruk') { for (const c of evet) this.C[c].para += this.C[c].gsyh * .0012; for (const c of evet) if (c !== B && evet.includes(B)) this.iliskiEkle(B, c, 3); return 'Gemiler artık daha az bekliyor.'; }
    if (m.t === 'silah') { if (m.a === B) { this.siraya('kngSilah', { l: evet }); return 'Gözler sende.'; } if (this.sans() < .3) { kes(m.a); return `${A.ad} kararı tanımadı, evet diyenler ambargo koydu.`; } A.silah = { g: this.gun + 1095, t: Math.max(1, A.ordu * .66), a: -1 }; this.silahBak(A); return `${A.ad} birliklerini terhis ediyor.`; }
    if (m.t === 'bagimsiz') { if (m.b === B) { this.siraya('kngBag', { u: m.a, l: evet }); return 'Gözler sende.'; } if (this.sans() < .4) { for (const c of evet) this.iliskiEkle(c, m.b, -8); return `${this.C[m.b].ad} kararı tanımadı.`; } this.bagimsizKil(m.a); return `${A.ad} bayrağını göndere çekti.`; }
    const s = this.savaslar.find(x => x.id === m.s); if (!s) return ''; if (this.taraf(B, s)) { this.siraya('kngAtes', { s: s.id, l: evet }); return 'Gözler sende.'; } if (this.sans() < (this.cag ? .8 : .4)) { for (const c of evet) this.iliskiEkle(c, m.a, -10); return `${this.C[m.a].ad} "iç meselemiz" dedi, savaş sürüyor.`; } this.baris(s, m.a, m.b, []); return 'Silahlar sustu.';
  },
  kongreGunu() {
    if (this.ben < 0 || !this.var(this.ben) || this.ek.iki) return; const K = this.ek.kng ||= { no: 0, g: 480, M: [], uye: [], son: [] }; if (this.gun === K.g - SURE && !K.M.length) return this.kngAc(); if (this.gun < K.g) return; const no = ++K.no, r = [];
    for (const m of K.M) { if (!this.kngGecer(m)) continue; const ad = tasariAd(this, m), q = this.kngSay(m), gec = q.e > q.h, evet = [...K.uye.filter(c => this.var(c) && this.kngOy(c, m).v > 0), ...m.be === 1 ? [this.ben] : []], n = gec ? this.kngUygula(m, evet) : ''; r.push({ m: ad, e: q.e, h: q.h, b: q.b, gec, n, be: m.be }); if (gec && m.kim === this.ben) { this.puan += 80; this.basar('kongre'); } }
    if (r.length) this.yaz(`${this.kngAdi()} bitti. ${r.map(x => `${x.m}: ${x.e} evet, ${x.h} hayır, ${x.gec ? 'kabul. ' + x.n : 'ret.'}`).join(' ')}`.trim(), 'olay', [this.ben, ...K.M.flatMap(m => [m.a, m.b]).filter(x => x >= 0)]); K.son = r; K.song = this.gun; K.M = []; K.g = this.gun + ARA;
  }
};
const kiz = (o, l, n) => { for (const c of l) if (c !== o.ben) o.iliskiEkle(o.ben, c, n); };
Object.assign(OLAYLAR, {
  kngSilah: { b: 'Kongre ordunu küçültmeni istiyor', k: () => null, a: 0, y: (o, c) => `${c.l.length} ülke ordunun üçte birini terhis etmen için oy verdi. Reddetmek de bir cevap, ama duyulur.`, s: [
    ['Karara uy', 'Ordun üç yıl küçük kalır, dünya rahatlar', (o, c) => { const A = o.C[o.ben]; A.silah = { g: o.gun + 1095, t: Math.max(1, A.ordu * .66), a: -1 }; o.silahBak(A); o.ek.teh = (o.ek.teh || 0) * .3; kiz(o, c.l, 10); return 'Terhis başladı. Komşular perdeyi araladı.'; }],
    ['Kararı yırt', 'Evet diyenler ambargo koyar, seni daha büyük tehdit görürler', (o, c) => { for (const x of c.l) if (x !== o.ben && !o.ambargo.has(x * 4096 + o.ben)) { o.ambargo.add(x * 4096 + o.ben); o.yaptirim.push({ c: x, a: o.ben, s: -1, son: o.gun + 540 }); } kiz(o, c.l, -10); o.tehditEkle(.25); o.C[o.ben].istikrar = Math.min(100, o.C[o.ben].istikrar + 5); return 'Karar metni kürsüde ikiye bölündü.'; }]] },
  kngBag: { b: 'Kongre bir ülkeyi bırakmanı istiyor', k: () => null, a: 0, y: (o, c) => `${o.C[c.u].ad} bağımsız olsun diye ${c.l.length} ülke oy verdi.`, s: [
    ['Bırak gitsin', 'Ülke bağımsız olur, dünya seni alkışlar', (o, c) => { if (o.C[c.u].usta === o.ben) { o.bagimsizKil(c.u); o.iliskiEkle(o.ben, c.u, 30); } kiz(o, c.l, 12); o.ek.teh = (o.ek.teh || 0) * .6; return `${o.C[c.u].ad} ilk pulunu bastı, üstünde senin resmin var.`; }],
    ['Kararı tanıma', 'Ülke sende kalır ama sadakati düşer, araların bozulur', (o, c) => { o.sadak(o.C[c.u]); o.C[c.u].sad = Math.max(0, o.C[c.u].sad - 8); kiz(o, c.l, -4); return 'Karar çekmeceye kondu.'; }]] },
  kngAtes: { b: 'Kongre savaşını durdurmak istiyor', k: () => null, a: 0, y: (o, c) => `${c.l.length} ülke silahların susmasını istiyor. Kabul edersen herkes savaştan önceki sınırına döner.`, s: [
    ['Silahları sustur', 'Savaş biter, işgaller geri verilir', (o, c) => { const s = o.savaslar.find(x => x.id === c.s); if (!s) return 'Savaş çoktan bitmiş.'; o.baris(s, s.saldirgan, s.kurban, []); kiz(o, c.l, 10); return 'Son top atışı öğleden önce duyuldu.'; }],
    ['Savaşa devam', 'Evet diyenlerle aran bozulur', (o, c) => { kiz(o, c.l, -11); o.tehditEkle(.1); return 'Telgraf cevapsız kaldı.'; }]] }
});
