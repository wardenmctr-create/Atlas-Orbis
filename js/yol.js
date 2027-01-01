// Ülkenin yolu: oyuncunun seçtiği uzun hedef. Her yolun dört basamağı, her basamağın gerçek bir ödülü var.
const cl = (v, a, b) => v < a ? a : v > b ? b : v, tr = (v, k = 0) => v.toLocaleString('tr', { maximumFractionDigits: k });
const C = o => o.C[o.ben], dost = o => o.C.filter(x => x.parca && x.usta < 0 && x.i !== o.ben && o.muttefik(o.ben, x.i)).length, seven = (o, e) => o.C.filter(x => x.parca && x.usta < 0 && x.i !== o.ben && o.iliski(o.ben, x.i) >= e).length;
const zafer = o => (o.ek.savaslar || []).filter(s => s.sonuc === 'zafer' && (s.bit ?? s.g ?? 1e9) >= o.ek.yol.g).length, yap = (o, t) => o.bitmis(o.ben, t).length, sira = (o, f) => 1 + o.C.filter(x => x.parca && x.usta < 0 && x.i !== o.ben && f(x) > f(C(o))).length, guc = x => x.ordu * x.teknik;
const ar = o => Object.values(C(o).ar || {}).filter(v => v === 1).length, sira1 = (o, k, n) => Math.max(1, Math.min(n, o.ek.yol.b[k] - 1)), oran = (v, b, e) => e <= b ? 1 : (v - b) / (e - b), siraY = (o, k, f, n) => oran(-sira(o, f), -o.ek.yol.b[k] - .001, -sira1(o, k, n));
const para = (o, v) => { C(o).para += C(o).gsyh * v / 1000; }, ist = (o, v) => { C(o).istikrar = cl(C(o).istikrar + v, 3, 100); }, tek = (o, v) => { C(o).teknik = Math.min(1.7, C(o).teknik + v); }, asker = (o, v) => { C(o).ordu *= 1 + v; o.uyarla(); }, buy = (o, v) => { C(o).buyume += v; };
/** ad, sözü, unvan, basamaklar: [metin, ilerleme 0..1, ödül metni, ödül] */
export const YOL = {
  fatih: ['Fatih', 'Harita küçük geliyor, kalem bende.', 'Fatih ülke', [
    [() => 'Bir savaş kazan', o => zafer(o), 'Ordun %6 büyür', o => asker(o, .06)],
    [() => 'Topraklarını %8 büyüt', o => oran(C(o).alan, o.ek.yol.b.alan, o.ek.yol.b.alan * 1.08), 'Hazineye para gelir', o => para(o, 8)],
    [o => `Kendine bağlı ülke sayını ${o.ek.yol.b.bagli + 1} yap`, o => oran(o.bagli(o.ben).length, o.ek.yol.b.bagli, o.ek.yol.b.bagli + 1), 'Dünyanın korkusu azalır', o => { o.ek.teh = Math.max(0, (o.ek.teh || 0) - .35); }],
    [o => o.ek.yol.b.ordu === 1 ? 'Dünyanın en güçlü ordusu sende kalsın' : `Ordu gücünde dünyada ${sira1(o, 'ordu', 10)}. sıraya çık`, o => siraY(o, 'ordu', guc, 10), 'Ordun daha modern olur', o => tek(o, .06)]]],
  tuccar: ['Tüccar', 'Top sesi değil, kasa sesi.', 'Tüccar ülke', [
    [o => `Ticaret anlaşması sayını ${o.ek.yol.b.tic + 2} yap`, o => oran(o.ticaretleri(o.ben).length, o.ek.yol.b.tic, o.ek.yol.b.tic + 2), 'Hazineye para gelir', o => para(o, 5)],
    [() => 'İki fabrika kur', o => yap(o, 'fabrika') / 2, 'Ekonomi daha hızlı büyür', o => buy(o, .0006)],
    [() => 'Ekonomini %15 büyüt', o => oran(C(o).gsyh, o.ek.yol.b.gsyh, o.ek.yol.b.gsyh * 1.15), 'İstikrar 8 artar', o => ist(o, 8)],
    [o => o.ek.yol.b.eko === 1 ? 'Dünyanın en büyük ekonomisi sende kalsın' : `Ekonomide dünyada ${sira1(o, 'eko', 10)}. sıraya çık`, o => siraY(o, 'eko', x => x.gsyh, 10), 'Büyük bir para gelir', o => para(o, 20)]]],
  elci: ['Elçi', 'Masada kazanılan savaşın gazisi olmaz.', 'Sözü dinlenen ülke', [
    [o => `Müttefik sayını ${o.ek.yol.b.dost + 1} yap`, o => oran(dost(o), o.ek.yol.b.dost, o.ek.yol.b.dost + 1), 'İstikrar 5 artar', o => ist(o, 5)],
    [o => `Seni seven ülke sayısını ${o.ek.yol.b.seven + 3} yap (ilişki 50 üstü)`, o => oran(seven(o, 50), o.ek.yol.b.seven, o.ek.yol.b.seven + 3), 'Hazineye para gelir', o => para(o, 6)],
    [() => 'Bir yıl hiç savaşma', o => (o.gun - o.ek.yol.bar) / 365, 'Bütün dünya seni biraz daha sever', o => { for (const x of o.C) if (x.parca && x.usta < 0 && x.i !== o.ben) o.iliskiEkle(o.ben, x.i, 5); }],
    [o => `Müttefik sayını ${o.ek.yol.b.dost + 4} yap`, o => oran(dost(o), o.ek.yol.b.dost, o.ek.yol.b.dost + 4), 'Ekonomi daha hızlı büyür', o => buy(o, .0008)]]],
  bilgin: ['Bilgin', 'Önce kitap, sonra füze.', 'Bilgin ülke', [
    [() => 'Bir üniversite kur', o => yap(o, 'universite'), 'Hazineye para gelir', o => para(o, 4)],
    [o => `Araştırma sayını ${o.ek.yol.b.ar + 2} yap`, o => oran(ar(o), o.ek.yol.b.ar, o.ek.yol.b.ar + 2), 'Ordun daha modern olur', o => tek(o, .03)],
    [() => 'İki büyük proje bitir', o => (Object.values(o.ek.girS || {}).reduce((a, b) => a + b, 0) - o.ek.yol.b.gir) / 2, 'İstikrar 6 artar', o => ist(o, 6)],
    [o => `Araştırma sayını ${o.ek.yol.b.ar + 5} yap`, o => oran(ar(o), o.ek.yol.b.ar, o.ek.yol.b.ar + 5), 'Ekonomi ve ordu birlikte ilerler', o => { tek(o, .04); buy(o, .0006); }]]],
  kalkan: ['Kalkan', 'Gelen gelir. Giremeyen gider.', 'Kale ülke', [
    [() => 'Bir kale kur', o => yap(o, 'kale'), 'Ordun %4 büyür', o => asker(o, .04)],
    [() => 'İstikrarı %76 yap (vergiyi düşürmek yardım eder)', o => C(o).istikrar / 76, 'Hazineye para gelir', o => para(o, 6)],
    [() => 'İki kale ve bir ikmal deposu bulundur', o => (Math.min(2, yap(o, 'kale')) + Math.min(1, yap(o, 'depo'))) / 3, 'Ordun daha modern olur', o => tek(o, .03)],
    [() => 'Üç yıl boyunca toprak kaybetme', o => (o.gun - o.ek.yol.kay) / 1095, 'Ordun %10 büyür, istikrar artar', o => { asker(o, .1); ist(o, 8); }]]]
};
/** basamağın ilerlemesi, 0..1 */
export const yolYuzde = o => { const y = o.ek.yol; return y ? cl(YOL[y.t][3][y.a][1](o) || 0, 0, 1) : 0; };
export const yol = {
  yolSec(t) { if (!YOL[t] || this.ben < 0) return [false, 'Böyle bir yol yok.']; const c = C(this); this.ek.yol = { t, a: 0, g: this.gun, bar: this.gun, kay: this.gun, al: c.alan, b: { alan: c.alan, gsyh: c.gsyh, bagli: this.bagli(c.i).length, tic: this.ticaretleri(c.i).length, dost: dost(this), seven: seven(this, 50), ar: ar(this), gir: Object.values(this.ek.girS || {}).reduce((a, b) => a + b, 0), ordu: sira(this, guc), eko: sira(this, x => x.gsyh) } }; return [true, `${YOL[t][0]} yolundasın: "${YOL[t][1]}"`]; },
  yolGunu() {
    const y = this.ek.yol; if (!y || this.ben < 0 || !this.var(this.ben) || this.ek.surgun) return; if (this.savasta(this.ben).length) y.bar = this.gun; if (C(this).alan < y.al * .995) y.kay = this.gun; y.al = C(this).alan; if (this.gun % 5 || yolYuzde(this) < 1) return;
    const Y = YOL[y.t], [m, , od, f] = Y[3][y.a], ad = m(this); f(this); this.puan += 60 * (y.a + 1); this.yaz(`${Y[0]} yolu, ${y.a + 1}. basamak tamam: ${ad}. ${od}.`, 'zafer', [this.ben]);
    if (++y.a >= Y[3].length) { (this.ek.yolB ||= []).push(y.t); delete this.ek.yol; this.puan += 300; this.basar('yol'); this.yaz(`${C(this).ad} artık "${Y[2]}" diye anılıyor. Bir yolun sonuna vardın, başkasını seçebilirsin.`, 'zafer', [this.ben]); }
  }
};
