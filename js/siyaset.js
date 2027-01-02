// İç siyaset: ordu, tüccar, halk ve aydınların gönlü, istekleri ve dört yılda bir güven oylaması. Yalnız oyuncunun ülkesinde işler.
import { OLAYLAR } from './olaylar.js'; import { para, ekli } from './beyin.js'; import { REJIM } from './rejim.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, r0 = Math.round;
/** ad, oydaki payı, 1815'teki adı, memnunken, küskünken */
export const GRUP = {
  asker: ['Ordu', .2, 'Ordu', 'Yedek asker daha hızlı toplanır', 'Kışlalarda huzursuzluk istikrarı yer'],
  tuccar: ['Tüccarlar', .25, 'Tüccar ve toprak sahipleri', 'Gelirin her ay %10 fazla', 'Sermaye kaçar, gelirin %12 düşer'],
  halk: ['İşçi ve köylüler', .4, 'Köylü ve esnaf', 'İstikrar her ay artar', 'Grevler istikrarı her ay düşürür'],
  aydin: ['Aydınlar', .15, 'Aydın ve din adamları', 'Araştırmalar hızlanır', 'Öğretmen ve hekimler ülkeyi terk eder, araştırma yavaşlar']
};
export const grupAd = (o, k) => GRUP[k][o.cag === 1815 ? 2 : 0];
const B = o => o.C[o.ben], fab = (o, t) => o.bitmis(o.ben, t).length, bitAr = o => Object.values(B(o).ar || {}).filter(v => v === 1).length, tic = o => o.ticaretleri(o.ben).length;
/** her istek: metin, tuttu mu; b: istek anındaki ölçüler */
const ISTEK = {
  buyut: ['asker', o => B(o).para > B(o).gsyh * .004, o => ({ h: B(o).ordu * 1.1 }), (o, b) => `Orduyu ${r0(b.h)} bin kişiye çıkar`, (o, b) => B(o).ordu >= b.h],
  kale: ['asker', o => !o.yapilar(o.ben).some(y => y.t === 'kale'), () => ({}), () => 'Bir kale yapımına başla', o => o.yapilar(o.ben).some(y => y.t === 'kale')],
  zam: ['asker', o => B(o).para > B(o).gsyh * .003, o => ({ g: o.gun }), () => 'Askerin maaşına zam yap', (o, b) => (o.ek.siy.v.asker ?? -1) >= b.g],
  vergiT: ['tuccar', o => B(o).vergi > 22, o => ({ h: Math.max(18, r0(B(o).vergi) - 5) }), (o, b) => `Vergiyi %${b.h} ya da altına indir`, (o, b) => B(o).vergi <= b.h],
  ticaret: ['tuccar', o => tic(o) < 9, o => ({ h: tic(o) + 1 }), (o, b) => `Ticaret anlaşması sayını ${b.h} yap`, (o, b) => tic(o) >= b.h],
  fabrika: ['tuccar', o => o.yapilar(o.ben).filter(y => y.t === 'fabrika').length < 4, o => ({ h: o.yapilar(o.ben).filter(y => y.t === 'fabrika').length + 1 }), () => 'Yeni bir fabrika yapımına başla', (o, b) => o.yapilar(o.ben).filter(y => y.t === 'fabrika').length >= b.h],
  vergiH: ['halk', o => B(o).vergi > 24, o => ({ h: Math.max(20, r0(B(o).vergi) - 4) }), (o, b) => `Vergiyi %${b.h} ya da altına indir`, (o, b) => B(o).vergi <= b.h],
  savas: ['halk', o => o.savasta(o.ben).some(s => o.gun - s.g > 120), o => ({ n: o.savasta(o.ben).length }), () => 'Savaşlardan birini bitir, oğulları eve dönsün', (o, b) => o.savasta(o.ben).length < b.n],
  yardim: ['halk', o => B(o).para > B(o).gsyh * .003, o => ({ g: o.gun }), () => 'Halka yardım dağıt', (o, b) => (o.ek.siy.v.halk ?? -1) >= b.g],
  okul: ['aydin', o => o.yapilar(o.ben).filter(y => y.t === 'universite').length < 2, o => ({ h: o.yapilar(o.ben).filter(y => y.t === 'universite').length + 1 }), o => o.cag === 1815 ? 'Yeni bir akademi yapımına başla' : 'Yeni bir üniversite yapımına başla', (o, b) => o.yapilar(o.ben).filter(y => y.t === 'universite').length >= b.h],
  bilim: ['aydin', () => true, o => ({ h: bitAr(o) + 1 }), () => 'Bir araştırmayı tamamla', (o, b) => bitAr(o) >= b.h],
  baris: ['aydin', o => o.C.some(x => x.parca && x.usta < 0 && x.i !== o.ben && o.iliski(o.ben, x.i) < -25 && o.iliski(o.ben, x.i) > -80 && !o.savas(o.ben, x.i)), o => { const x = o.C.filter(x => x.parca && x.usta < 0 && x.i !== o.ben && o.iliski(o.ben, x.i) > -80 && !o.savas(o.ben, x.i)).sort((a, b) => o.iliski(o.ben, a.i) - o.iliski(o.ben, b.i))[0]; return { u: x.i, h: r0(o.iliski(o.ben, x.i)) + 15 }; }, (o, b) => `${ekli(o.C[b.u].ad, 'le')} aranı düzelt (ilişki ${b.h} olsun)`, (o, b) => !o.var(b.u) || o.iliski(o.ben, b.u) >= b.h]
};
/** bir grubun gönlünü neyin yükseltip neyin düşürdüğü */
export function gonulHedef(o, k) {
  const c = B(o), l = [], ek = (n, v) => { if (Math.abs(v) >= 1) l.push([n, r0(v)]); }, S = o.savasta(c.i), uz = Math.max(0, ...S.map(s => o.gun - s.g)), du = S.length ? S.reduce((t, s) => t + o.durum(c.i, s), 0) / S.length : 0, vg = c.vergi;
  if (k === 'asker') { ek('Ordunun büyüklüğü', cl((c.ordu / (c.ordu0 || c.ordu || 1) - 1) * 40, -20, 14)); ek(du > 0 ? 'Cephede üstünlük' : 'Cephedeki durum', cl(du * .3, -22, 16)); ek('Kaleler', Math.min(8, fab(o, 'kale') * 3)); ek('Ordunun teknolojisi', cl((c.teknik - 1) * 20, -8, 10)); if (c.silah) ek('Zorunlu silahsızlanma', -25); ek('Boş kasa', c.para < 0 ? -16 : 0); }
  if (k === 'tuccar') { ek('Kapalı çarşı ve sınırlar', (c.sal?.t === 2 ? -10 : 0) + (c.kap ? -5 : 0)); ek('Buhran', -r0(o.bunDerin(c.i) * 14)); ek('Vergi oranı', (24 - vg) * 1.5); ek('Ticaret anlaşmaları', Math.min(14, tic(o) * 2)); ek('Fabrikalar', Math.min(12, fab(o, 'fabrika') * 3)); ek('Uzayan savaş', -Math.min(14, uz / 30)); ek('Sana konan ambargolar', -Math.min(20, (c.amb || 0) * 60)); ek('Boş kasa', c.para < 0 ? -14 : 0); }
  if (k === 'halk') { ek('Karantina', c.sal?.t === 2 ? -9 : 0); ek('Salgında kayıplar', c.sal ? -Math.min(14, c.sal.h * 260) : 0); ek('İşsizlik', -r0(o.bunDerin(c.i) * 14)); if (c.kyk?.tahil) ek('Ekmek kıtlığı', -Math.min(25, (1 - c.kyk.tahil) * 90)); ek('Vergi oranı', (25 - vg) * 1.6); ek('Ülkenin huzuru', (c.istikrar - 62) * .4); ek('Uzayan savaş', -Math.min(22, uz / 22)); ek('Sefer birliği sayısı', -Math.min(10, Math.max(0, S.length - 1) * 5)); ek('Kazanılan cephe', du > 15 ? 5 : 0); }
  if (k === 'aydin') { ek('Üniversiteler', Math.min(16, fab(o, 'universite') * 6)); ek('Biten araştırmalar', Math.min(14, bitAr(o) * 1.5)); ek(c.arS ? 'Süren araştırma' : 'Boş laboratuvarlar', c.arS ? 5 : -6); ek('Açtığın savaşlar', -S.filter(s => s.saldirgan === c.i).length * 12); ek('Dünyadaki kötü ünün', -Math.min(14, o.C.filter(x => x.parca && x.usta < 0 && o.iliski(c.i, x.i) < -40).length * 1.2)); }
  const rj = o.rejimi(c.i); ek(o.rejimAd(c.i), REJIM[rj][4][k] || 0);
  return { v: cl(l.reduce((s, x) => s + x[1], 52), 0, 100), neden: l.sort((a, b) => a[1] - b[1]) };
}
/** gönül alma: bedel (GSYH'nin binde kaçı), düğme, sonuç */
export const GONUL = { asker: [1.6, 'Maaşlara zam', 'Kışlalarda o akşam pilavın yanında et vardı.'], tuccar: [1.4, 'Teşvik ver', 'Çarşıda kepenkler erken açıldı.'], halk: [1.8, 'Yardım dağıt', 'Kömür ve un arabaları mahallelere girdi.'], aydin: [1, 'Burs dağıt', 'Kütüphaneler gece de açık kalacak.'] };
export const oyTahmin = o => Object.keys(GRUP).reduce((t, k) => t + GRUP[k][1] * (o.ek.siy?.g[k] ?? 52), 0);
const ver = (o, k, n) => { const g = o.ek.siy.g; g[k] = cl(g[k] + n, 0, 100); };
/** iç kararlar: ad, ne olur, bekleme günü, GSYH'nin binde kaçı gelir, yedek askere katsayı, istikrar, grupların gönlü, büyüme, haber */
export const KARAR = {
  bedelli: ['Bedelli askerlik', 'Para gelir, yedek asker %18 azalır', 400, 4, .82, 0, { halk: 3, asker: -6 }, 0, 'Bedelli kuyruğu sabah altıda başladı. Komutanlar kışlada boş ranza sayıyor.'],
  uzat: ['Askerliği uzat', 'Yedek asker %15 artar, halk kızar', 300, 0, 1.15, -2, { halk: -9, aydin: -4, asker: 4 }, 0, 'Askerlik süresi uzadı. Tezkere bekleyenler takvimi duvardan indirdi.'],
  kisalt: ['Askerliği kısalt', 'Halk sevinir, yedek asker %15 azalır', 300, 0, .85, 1, { halk: 8, asker: -5 }, 0, 'Askerlik kısaldı. Otogarlar davul zurna sesinden geçilmiyor.'],
  devlet: ['Devletleştir', 'Kasaya para girer, tüccarlar küser, büyüme yavaşlar', 720, 6, 1, -1, { tuccar: -16, halk: 4 }, -.0008, 'Büyük işletmeler devlete geçti. Tabelalar değişti, müdürler de.'],
  ozel: ['Özelleştir', 'Kasaya para girer, tüccarlar sevinir, işçiler kızar', 720, 7, 1, -1, { tuccar: 9, halk: -10 }, .0002, 'Devlet işletmeleri satıldı. İşçiler fabrika kapısında toplandı.'],
  secim: ['Erken seçim', 'Güven oylaması 45 gün sonra yapılır', 500, -.5, 1, 0, {}, 0, 'Erken seçim kararı çıktı. Meydanlara kürsü kuruluyor.']
};
export const siyaset = {
  kararEngel(k) { const q = KARAR[k], y = this.ek.siy, c = B(this); if (!q || !y) return 'Zamanı başlatınca olur.'; const g = (y.kr?.[k] ?? -9999) + q[2] - this.gun; if (g > 0) return `${g} gün beklemelisin.`; if (k === 'secim') { if (!this.sandik()) return 'Bu yönetim biçiminde sandık yok.'; if (y.oy - this.gun < 120) return 'Oylamaya zaten az kaldı.'; } if (k === 'uzat' && (y.kr?.kisalt ?? -9999) + 300 > this.gun || k === 'kisalt' && (y.kr?.uzat ?? -9999) + 300 > this.gun) return 'Süre daha yeni değişti.'; if (k === 'ozel' && (y.kr?.devlet ?? -9999) + 720 > this.gun || k === 'devlet' && (y.kr?.ozel ?? -9999) + 720 > this.gun) return 'İşletmeler daha yeni el değiştirdi.'; return q[3] < 0 && c.para < -q[3] * c.gsyh / 1000 ? `${para(-q[3] * c.gsyh / 1000)} gerekiyor.` : ''; },
  gonulVer(k, n) { if (this.ek.siy?.g && k in this.ek.siy.g) ver(this, k, n); },
  icKarar(k) { const e = this.kararEngel(k); if (e) return [false, e]; const q = KARAR[k], y = this.ek.siy, c = B(this), u = q[3] * c.gsyh / 1000; c.para += u; c.rezerv *= q[4]; c.istikrar = cl(c.istikrar + q[5], 3, 100); for (const g in q[6]) ver(this, g, q[6][g]); c.buyume += q[7]; (y.kr ||= {})[k] = this.gun; if (k === 'secim') y.oy = this.gun + 45; this.yaz(q[8], 'olay', [this.ben]); return [true, `${q[8]}${u > 0 ? ` Kasaya ${para(u)} girdi.` : ''}`]; },
  siyKur() { const g = {}; this.ek.siy = { g, v: {}, son: {}, oy: this.gun + 730 }; for (const k in GRUP) g[k] = gonulHedef(this, k).v * .5 + 27; },
  gonulBedel(k) { return B(this).gsyh * GONUL[k][0] / 1000; },
  gonulAl(k) { const y = this.ek.siy, c = B(this); if (!y || !GONUL[k]) return [false, 'Henüz olmaz.']; const kl = (y.v[k] ?? -999) + 120 - this.gun; if (kl > 0) return [false, `${grupAd(this, k)} daha yeni sevindi, ${kl} gün bekle.`]; const b = this.gonulBedel(k); if (c.para < b) return [false, `${para(b)} gerekiyor.`]; c.para -= b; y.v[k] = this.gun; ver(this, k, 13); return [true, GONUL[k][2]]; },
  istekRet() { const y = this.ek.siy, q = y?.i; if (!q) return [false, 'Bekleyen istek yok.']; const k = ISTEK[q.t][0]; ver(this, k, -7); delete y.i; y.ig = this.gun; return [true, `${grupAd(this, k)} cevabını aldı, kapıyı biraz sert kapattılar.`]; },
  istekYazi() { const q = this.ek.siy?.i; return q ? { k: ISTEK[q.t][0], m: ISTEK[q.t][3](this, q.b), gun: Math.max(0, q.son - this.gun) } : null; },
  /** güven oylaması sonucunda ödül ya da bedel */
  yetki(t) { const c = B(this); this.ek.siy.ytk = { t, son: this.gun + 1095 }; if (t === 'ordu') c.ordu *= 1.05; },
  siyasetGunu() {
    if (this.ben < 0 || !this.var(this.ben) || this.ek.surgun || this.ek.iki) return; if (!this.ek.siy) this.siyKur(); const y = this.ek.siy, c = B(this), q = y.i;
    if (q && this.gun % 3 === 0) { const [k, , , m, ol] = ISTEK[q.t]; if (ol(this, q.b)) { ver(this, k, 17); c.istikrar = Math.min(100, c.istikrar + 2); this.puan += 25; delete y.i; y.ig = this.gun; this.yaz(`${grupAd(this, k)} istediğini aldı: ${m(this, q.b)}.`, 'zafer', [this.ben]); } else if (this.gun >= q.son) { ver(this, k, -15); c.istikrar -= 2; delete y.i; y.ig = this.gun; this.yaz(`${grupAd(this, k)} istediğini alamadı: ${m(this, q.b)}. ${['Bunu oylamada hatırlatacaklar.', 'Kapıyı sert kapattılar.', 'Dilekçelerini geri istediler.', 'Artık selamı da yarım veriyorlar.'][this.gun % 4]}`, 'kriz', [this.ben]); } }
    if (this.gun % 10 === 0) for (const k in GRUP) y.g[k] = cl(y.g[k] + (gonulHedef(this, k).v - y.g[k]) * .09, 0, 100);
    if (this.gun % 30 === 0) {
      const g = y.g, t = y.ytk && y.ytk.son > this.gun ? y.ytk.t : ''; c.rezerv += c.nufus / 1e6 * (g.asker > 70 ? .03 : 0); if (g.asker < 25) c.istikrar -= 1; c.para += Math.max(0, c.gelir || 0) * ((g.tuccar > 70 ? .1 : g.tuccar < 25 ? -.12 : 0) + (t === 'para' ? .08 : 0)); if (g.halk > 70 && c.istikrar < 92) c.istikrar += .8; if (g.halk < 25) { c.istikrar -= 1.3; } if (t === 'huzur' && c.istikrar < 90) c.istikrar += .7; if (t === 'ordu') c.rezerv += c.nufus / 1e6 * .03;
      if (c.arS && (g.aydin > 70 || g.aydin < 25)) { const d = g.aydin > 70 ? -3 : 3; c.arS[2] = Math.max(this.gun + 1, c.arS[2] + d); }
      for (const k in GRUP) { const kot = g[k] < 25; if (kot && !y.son[k]) { y.son[k] = 1; this.yaz(`${grupAd(this, k)} sana sırtını döndü. ${GRUP[k][4]}.`, 'kriz', [this.ben]); } else if (!kot && g[k] > 36) delete y.son[k]; }
      if (!y.i && this.gun > 50 && this.gun - (y.ig ?? -40) > 90 && this.sans() < .55) { const l = Object.entries(ISTEK).filter(([id, x]) => id !== y.sonI && x[1](this)), ag = l.map(([, x]) => 110 - g[x[0]]); let z = ag.reduce((a, b) => a + b, 0) * this.sans(), i = 0; while (i < l.length - 1 && (z -= ag[i]) > 0) i++; if (l[i]) { const [id, x] = l[i]; y.i = { t: id, b: x[2](this), son: this.gun + 210 }; y.sonI = id; this.yaz(`${grupAd(this, x[0])} senden bir şey istiyor: ${x[3](this, y.i.b)}.`, 'olay', [this.ben]); } }
    }
    if (!this.sandik()) { if (this.gun >= y.oy) y.oy = this.gun + 1461; return; }
    if (this.gun === y.oy - 90) this.yaz(`Üç ay sonra güven oylaması var. Şu anki tahmin %${r0(oyTahmin(this))}.`, 'olay', [this.ben]);
    if (this.gun >= y.oy) { const v = cl(oyTahmin(this) + (this.sans() - .5) * 8, 3, 97); y.oy = this.gun + 1461; y.sonOy = [this.gun, r0(v)]; this.siraya(v >= 50 ? 'oyKazan' : 'oyKaybet', { v: r0(v), k: Object.keys(GRUP).sort((a, b) => y.g[a] - y.g[b])[0] }); this.yaz(`Güven oylaması: %${r0(v)} evet. ${v >= 50 ? 'Yönetim yerinde kaldı.' : 'Meclis güvenini çekti.'}`, v >= 50 ? 'zafer' : 'kriz', [this.ben]); }
  }
};
Object.assign(OLAYLAR, {
  oyKazan: { b: 'Oylamayı kazandın', k: () => null, a: 0, y: (o, c) => `Sandıktan %${c.v} güven çıktı. ${c.v > 65 ? 'Meydanlar dolu, elin güçlü.' : 'Kıl payı sayılır ama kazanmak kazanmaktır.'} Önümüzdeki üç yıl için hangi yetkiyi istiyorsun?`, s: [
    ['Ekonomi yetkisi', 'Üç yıl boyunca gelirin %8 fazla', o => { o.yetki('para'); return 'Meclis ekonomi yetkisini verdi.'; }],
    ['Ordu yetkisi', 'Ordun hemen %5 büyür, yedek asker üç yıl hızlı toplanır', o => { o.yetki('ordu'); return 'Meclis ordu yetkisini verdi.'; }],
    ['Toplum yetkisi', 'Üç yıl boyunca istikrar her ay artar', o => { o.yetki('huzur'); return 'Meclis toplum yetkisini verdi.'; }]] },
  oyKaybet: { b: 'Oylamayı kaybettin', k: () => null, a: 0, y: (o, c) => `Yalnız %${c.v} güven çıktı. En kızgın olan: ${grupAd(o, c.k)}. Koltuk sallanıyor, bir karar vermen gerek.`, s: [
    ['Ortak hükümet kur', 'En küskün grup yönetime girer ve sevinir, ama kasadan pay alır', (o, c) => { ver(o, c.k, 32); const A = B(o); A.para -= A.gsyh * .003; A.istikrar -= 3; return `${grupAd(o, c.k)} artık hükümette. İlk toplantı dört saat sürdü.`; }],
    ['Bir yıl sonra yeniden oylat', 'İstikrar 6 düşer, gönülleri toplamak için bir yılın olur', o => { B(o).istikrar -= 6; o.ek.siy.oy = o.gun + 365; return 'Bir yıl sonra sandık yeniden kurulacak.'; }],
    ['Meclisi dağıt', 'Kimseye hesap vermezsin: istikrar 14 düşer, bütün gruplar küser, ordu sevinir', o => { B(o).istikrar -= 14; for (const k in GRUP) ver(o, k, k === 'asker' ? 15 : -14); return 'Meclisin kapısına kilit asıldı.'; }]] }
});
