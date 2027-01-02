// Dünya gerginliği ve kutuplaşma: büyük savaşlar gerginliği yükseltir, iki blok kurulur, krizler çıkar; yumuşamazsa dünya savaşı patlar.
import { OLAYLAR } from './olaylar.js'; import { ekli, para, unutma } from './beyin.js';
const cl = (v, a, b) => v < a ? a : v > b ? b : v, ist = (c, n) => { c.istikrar = cl(c.istikrar + n, 3, 100); };
export const ASAMA = [[20, 'Sakin', 'Büyükler birbirine tebrik kartı yolluyor.'], [40, 'Gergin', 'Toplantılarda kimse kimseye su uzatmıyor.'], [65, 'Soğuk savaş', 'Dünya ikiye bölündü, herkes bir taraf seçiyor.'], [88, 'Uçurumun kenarı', 'Bir yanlış düğme yeter.'], [999, 'Son dakika', 'Siren provaları artık prova değil.']];
/** bloklar arası krizler: [başlık, metin(a, b), gerginlik] */
/** arabuluculuğun sonucu, krizle aynı sırada */
const ARA = ['Balon senin gözetiminde indirildi. Kameralardan birinin içinden tatil fotoğrafları çıktı.', 'İki donanma bir saat arayla yola çıkmaya razı oldu. Denizin altına trafik kuralı geldi.', 'Parçalar için ortak takip odası kuruldu. İki tarafın mühendisleri aynı çay ocağını paylaşıyor.', 'Satranç takımı iade edildi. Dostluk maçı yapıldı, kimse şaha dokunmak istemedi.', 'İki radarın arasına doğrudan hat çekildi. İlk mesaj kazların uçuş saatiydi.', 'Sandıklar senin limanında açıldı. Gerçekten buzdolabıymış, ama birinin içi başka doluydu.', 'Kaya ortak doğa koruma alanı oldu. Martı imza törenine gelmedi.', 'Bilim insanı senin ülkende bir üniversiteye yerleşti. Reçeli iki elçiliğe de yolladı.'];
const KRIZ = [
  ['Gökte yabancı bir balon', (a, b) => `${ekli(a, 'in')} üstünde ${b} yapımı dev bir balon süzülüyor. ${b} "hava durumu" diyor, balonun altında on iki kamera var.`, 8],
  ['İki denizaltı çarpıştı', (a, b) => `${ekli(a, 'in')} ve ${ekli(b, 'in')} denizaltıları karanlıkta tokuştu. İkisi de orada olmadığını söylüyor.`, 10],
  ['Bir uydu vuruldu', (a, b) => `${ekli(a, 'in')} uydusu parçalandı, ${b} sessiz. Parçalar herkesin yörüngesinde dolaşıyor.`, 13],
  ['Elçilikte dinleme cihazı', (a, b) => `${ekli(a, 'in')} elçiliğindeki satranç takımında mikrofon çıktı. Şahın içinden ${b} radyosu duyuluyor.`, 7],
  ['Yanlış alarm', (a, b) => `${ekli(b, 'in')} radarında yüz füze göründü. Kaz sürüsüymüş. ${a} da o sırada parmağını düğmeye koymuştu.`, 14],
  ['Limanda el konulan gemi', (a, b) => `${b}, ${a} bayraklı gemiyi limanda tutuyor. Gemide buzdolabı yazan sandıklar hiç soğuk değil.`, 9],
  ['Ada yarışı', (a, b) => `${a} ve ${b} aynı ıssız kayaya aynı gün bayrak dikti. Kayada yaşayan tek canlı bir martı ve o da rahatsız.`, 9],
  ['Kaçan bilim insanı', (a, b) => `${ekli(b, 'in')} füze mühendisi ${ekli(a, 'e')} sığındı. Bavulunda yalnızca çizimler ve bir kavanoz reçel var.`, 8]
];
const yan = (o, c) => o.ek.kut?.U?.[c], lid = o => o.ek.kut?.L;
export const kutup = {
  /** 1985: Doğu Almanya duvarı kendi isteğiyle açar */
  duvarAc() { return [true, OLAYLAR.th1985duvar.s[0][2](this, {})]; },
  kutG() { return Math.round(this.ek.kut?.g || 0); }, kutAsama() { const g = this.kutG(); return ASAMA.find(a => g < a[0]); },
  /** ülkenin bloğu: 0, 1 ya da -1 */
  kutYan(c) { return yan(this, this.efendi(c)) ?? -1; },
  kutUye(y) { const k = this.ek.kut; return k?.L ? Object.keys(k.U).map(Number).filter(c => k.U[c] === y && this.var(c) && this.C[c].usta < 0).sort((a, b) => (b === k.L[y]) - (a === k.L[y]) || this.C[b].gsyh - this.C[a].gsyh) : []; },
  kutEkle(n) { const k = this.ek.kut ||= { g: 20 }; k.g = cl(k.g + n, 0, 100); },
  kutYakin(c, y) { const L = lid(this), a = L[y], b = L[1 - y]; return this.iliski(c, a) - this.iliski(c, b) + (this.muttefik(c, a) ? 60 : 0) - (this.muttefik(c, b) ? 90 : 0) - (this.savas(c, a) ? 200 : 0) + (this.savas(c, b) ? 60 : 0); },
  kutKur() {
    const k = this.ek.kut, P = this.gucSirasi().filter(q => this.var(q.i) && this.C[q.i].usta < 0).slice(0, 8), a = P[0]?.i, r = P.slice(1, 6).filter(q => !this.muttefik(a, q.i)).sort((x, y) => y.p - this.iliski(a, y.i) * .25 - x.p + this.iliski(a, x.i) * .25)[0]; if (!r) return false; const b = r.i; k.L = [a, b]; k.U = { [a]: 0, [b]: 1 }; k.kg = this.gun; this.iliskiEkle(a, b, -35);
    this.yaz(`Dünya ikiye bölünüyor. Bir tarafta ${this.C[a].ad}, öbür tarafta ${this.C[b].ad}. Elçiler şimdiden kapı kapı dolaşıyor.`, 'kriz', [a, b]); for (let i = 0; i < 3; i++) { this.kutTopla(0); this.kutTopla(1); } return true;
  },
  kutDagit(m) { const k = this.ek.kut; if (!k?.L) return; const L = k.L; delete k.L; delete k.U; delete k.ds; if (m) this.yaz(m, 'baris', L.filter(c => this.var(c))); },
  /** blok bir üye daha çağırır */
  kutTopla(y) { const k = this.ek.kut; if (this.kutUye(y).length > 13) return; const a = k.L[y], c = this.C.filter(c => c.parca && c.usta < 0 && !c.oyuncu && c.i !== this.ben && k.U[c.i] === undefined && c.gsyh > 60).map(c => [c, this.kutYakin(c.i, y) + Math.log10(c.gsyh) * 8 + this.sans() * 25]).filter(q => q[1] > 48).sort((p, q) => q[1] - p[1])[0]?.[0]; if (!c) return; k.U[c.i] = y; this.iliskiEkle(c.i, a, 14); this.iliskiEkle(c.i, k.L[1 - y], -14); return c; },
  kutKatil(y) { const k = this.ek.kut, B = this.ben; if (!k?.L || this.C[B].usta >= 0) return [false, 'Şu an katılacak bir blok yok.']; if (k.ds) return [false, 'Savaş başladı, bundan sonra taraf cephede seçiliyor.']; if (k.L.includes(B)) return [false, 'Blokun başında zaten sen varsın.']; if (k.U[B] === y) return [false, 'Zaten bu bloktasın.']; if (this.iliski(B, k.L[y]) < -20) return [false, `${this.C[k.L[y]].ad} sana güvenmiyor. Önce aranı düzelt.`]; const es = k.U[B]; k.U[B] = y; for (const c of this.kutUye(y)) if (c !== B) this.iliskiEkle(B, c, 12); for (const c of this.kutUye(1 - y)) this.iliskiEkle(B, c, es === undefined ? -12 : -28); this.kutEkle(4); unutma(this, k.L[y], 'Oyuncu bizim blokumuza katıldı.'); return [true, `${ekli(this.C[k.L[y]].ad, 'in')} blokuna katıldın. Sana ayrılan sandalye pencere kenarında.`]; },
  kutCik() { const k = this.ek.kut, B = this.ben, y = k?.U?.[B]; if (y === undefined || k.L.includes(B)) return [false, 'Çıkabileceğin bir blok yok.']; if (k.ds) return [false, 'Savaş sürerken çıkılmaz. Önce barış iste.']; delete k.U[B]; this.iliskiEkle(B, k.L[y], -25); return [true, 'Bloktan çıktın. Artık iki taraf da sana aynı soğuklukta gülümsüyor.']; },
  kutPara() { return Math.max(.02, this.C[this.ben].gsyh * .0012); },
  kutYumusa() {
    const k = this.ek.kut, B = this.ben, A = this.C[B], f = this.kutPara(); if (!k || k.g < 20) return [false, 'Dünya zaten sakin. Boş konferansa kimse gelmez.']; if (k.ds) return [false, 'Toplar konuşurken konferans olmaz.']; if (this.gun - (k.yg ?? -999) < 300) return [false, `Son konferansın çayı daha soğumadı. ${300 - (this.gun - k.yg)} gün sonra dene.`]; if (A.para < f) return [false, `Konferans için ${para(f)} lazım.`]; A.para -= f; k.yg = this.gun;
    const L = k.L || this.gucSirasi().slice(0, 2).map(q => q.i), r = L.filter(c => c !== B).reduce((t, c) => t + this.iliski(B, c), 0) / L.length, s = cl(.5 + r / 160 + (yan(this, B) === undefined ? .15 : 0) + (A.istikrar - 50) / 300, .15, .92);
    if (this.sans() < s) { const n = 14 + Math.round(r > 0 ? r / 8 : 0); this.kutEkle(-n); if (k.L) this.iliskiEkle(...k.L, 18); ist(A, 3); this.ek.kutN = (this.ek.kutN || 0) + 1; if (this.ek.kutN >= 3) this.basar('yumusama'); this.yaz(`${ekli(this.sehirler(B)[0]?.[0] || A.ad, 'de')} toplanan konferans işe yaradı, büyükler füzelerini bir adım geri çekti.`, 'baris', [B, ...L]); return [true, `Dünya gerginliği ${n} puan düştü.`]; }
    this.kutEkle(3); return [false, 'Masanın şekli üzerine dört saat tartıştılar, sonra herkes evine gitti. Gerginlik biraz daha arttı.'];
  },
  /** büyük savaş: iki blok karşı karşıya */
  kutSavas() {
    const k = this.ek.kut; if (!k?.L || k.ds) return; const [a, b] = k.L; if (!this.var(a) || !this.var(b)) return this.kutDagit(); const X = a === this.ben ? 1 : b === this.ben ? 0 : this.sans() < .5 ? 0 : 1, s = this.savas(a, b) || this.savasAc(k.L[X], k.L[1 - X], 'dünyayı paylaşmak için'); if (!s) return; k.ds = s.id; k.dg = this.gun;
    for (const y of [0, 1]) this.safaKat(s, k.L[y], this.kutUye(y).filter(c => c !== k.L[y] && c !== this.ben && !this.C[c].oyuncu && !this.taraf(c, s) && this.sans() < .75).slice(0, 7).map(c => this.C[c])); const B = this.ben, t = k.U[B]; if (t !== undefined && !k.L.includes(B) && !this.taraf(B, s)) { this.iliskiEkle(B, k.L[t], -18); unutma(this, k.L[t], 'Dünya savaşı başladığında oyuncu yanımızda değildi.'); } this.yaz('Dünya savaşı başladı. Radyolar müziği kesti.', 'savas', [a, b]); this.ek.kutS = (this.ek.kutS || 0) + 1;
  },
  kutBitir() {
    const k = this.ek.kut, s = this.savaslar.find(x => x.id === k.ds), B = this.ben, bd = B >= 0 && s && this.taraf(B, s); const [a, b] = k.L; if (bd && this.savas(a, b) && this.var(a) && this.var(b)) return; if (s && !bd) { const ka = this.durum(a, s) >= 0 ? a : b; this.baris(s, ka, ka === a ? b : a, []); }
    for (const c of [a, b]) if (this.var(c)) { this.C[c].gsyh *= .93; ist(this.C[c], -8); } k.g = 18; this.kutDagit(`${this.C[a].ad} ile ${ekli(this.C[b].ad, 'in')} büyük savaşı bitti. Bloklar dağıldı, sanayi yorgun, kimse zafer konuşması yazamıyor.`);
  },
  kutupGunu() {
    const B = this.ben; if (this.eskiCag || this.gun % 30 !== 23 || B < 0) return; const k = this.ek.kut ||= { g: 20 };
    if (k.ds) { const s = this.savaslar.find(x => x.id === k.ds), v = k.L.every(c => this.var(c)); if (!s || !v || !this.savas(...k.L) || this.gun - k.dg > 540) this.kutBitir(); return; }
    const P = new Set(this.gucSirasi().slice(0, 20).map(q => q.i)); let d = k.L ? -.8 : -.25; for (const s of this.savaslar) { if (s.don > this.gun) continue; const n = [...s.A, ...s.B].filter(c => P.has(c)).length; d += n ? Math.min(2.4, .9 + n * .3) : .25; if (k.U && !s.kt && s.A.some(c => k.U[c] === 0) && s.B.some(c => k.U[c] === 1) || k.U && !s.kt && s.A.some(c => k.U[c] === 1) && s.B.some(c => k.U[c] === 0)) { s.kt = 1; d += 7; } } d += this.tehdit() * .012 + (k.L ? .55 : .5) + (this.sans() - .5) * 2.2; if (k.g > 70) d -= .35; if (k.g < 8) d += .6; this.kutEkle(d);
    if (k.L) { if (!k.L.every(c => this.var(c) && this.C[c].usta < 0) || this.muttefik(...k.L)) return this.kutDagit('Bloklardan biri başsız kaldı, öbürü de bahanesiz. Kutuplaşma bitti.'); if (k.g < 24) return this.kutDagit(`${this.C[k.L[0]].ad} ile ${this.C[k.L[1]].ad} el sıkıştı. Bloklar dağıldı, sınır kapılarında uzun kuyruklar var.`); for (const c in k.U) if (!this.var(+c) || this.C[c].usta >= 0) delete k.U[c];
      if (this.gun % 60 < 30) { this.kutTopla(0); this.kutTopla(1); } for (const c of k.L) if (c !== B && this.C[c].ordu < (this.C[c].ordu0 || 1) * 1.6) this.C[c].ordu *= 1.004;
      if (k.U[B] === undefined && this.C[B].usta < 0 && this.gun - (k.dv ?? -999) > 900 && this.gun - k.kg > 50) { const y = this.kutYakin(B, 0) >= this.kutYakin(B, 1) ? 0 : 1; if (this.iliski(B, k.L[y]) > -20) { k.dv = this.gun; this.siraya('kutDavet', { y }); return; } }
      if (k.g >= 97) { if (this.gun - (k.sg ?? -999) > 200) { k.sg = this.gun; const t = k.U[B]; if (t === undefined) { this.kutEkle(-4); this.siraya('kutSon', { t: -1 }); } else this.siraya('kutSon', { t }); k.sv = this.gun + 25; } }
      if (k.sv && this.gun >= k.sv) { delete k.sv; if (k.g > 80) this.kutSavas(); return; }
      if (this.gun - (k.kr ?? -999) > 240 && this.sans() < .22) { k.kr = this.gun; const z = (k.z = ((k.z ?? (this.sans() * KRIZ.length | 0)) + 3) % KRIZ.length), f = this.sans() < .5 ? 0 : 1; this.kutEkle(KRIZ[z][2]); this.iliskiEkle(...k.L, -6); this.siraya('kutKriz', { z, a: k.L[f], b: k.L[1 - f] }); }
    } else if (k.g >= 40 && this.gun > 500) this.kutKur();
  }
};
const ad = (o, c) => o.C[c]?.ad || '';
Object.assign(OLAYLAR, {
  kutDavet: { b: 'Bir blok seni istiyor', k: () => null, a: 0, y: (o, c) => lid(o) ? `${ad(o, lid(o)[c.y])} elçisi sana bir rozet uzattı. Takarsan ${ekli(ad(o, lid(o)[1 - c.y]), 'le')} aran soğur, takmazsan ikisi de seni izler.` : 'Elçi geldiğinde blok çoktan dağılmıştı.', s: [
    ['Rozeti tak', 'Bloka katılırsın, üyelerle aran ısınır', (o, c) => o.kutKatil(c.y)[1]], ['Tarafsız kal', 'İki tarafla da ticaret sürer, istikrar artar', (o, c) => { ist(o.C[o.ben], 3); return 'Rozeti çekmeceye koydun. Çekmecede öbür bloktan gelen rozet de vardı.'; }], ['Fiyat sor', 'Hazineye para girer, iki taraf da bunu unutmaz', (o, c) => { const L = lid(o); if (!L) return 'Elçi çoktan gitmiş.'; const p = o.C[o.ben].gsyh * .002; o.C[o.ben].para += p; for (const x of L) if (x !== o.ben) o.iliskiEkle(o.ben, x, -6); return `${para(p)} "kültürel destek" geldi. Rozeti yine takmadın.`; }]] },
  kutKriz: { b: 'Bloklar arası kriz', k: () => null, a: 0, y: (o, c) => `${KRIZ[c.z][0]}. ${KRIZ[c.z][1](ad(o, c.a), ad(o, c.b))} Dünya gerginliği %${o.kutG()}.`, s: [
    ['Ara bul', 'Gerginlik düşer, iki taraf da biraz bozulur', (o, c) => { o.kutEkle(-11); for (const x of [c.a, c.b]) if (x !== o.ben) o.iliskiEkle(o.ben, x, -3); return ARA[c.z] || ARA[0]; }], ['Birinci tarafı destekle', 'Onunla aran ısınır, gerginlik artar', (o, c) => { o.kutEkle(5); if (c.a !== o.ben) o.iliskiEkle(o.ben, c.a, 14); if (c.b !== o.ben) o.iliskiEkle(o.ben, c.b, -14); return [`${ad(o, c.a)} teşekkür etti. ${ad(o, c.b)} adını deftere yazdı.`, `${ad(o, c.a)} sana bir sandık hediye yolladı. ${ad(o, c.b)} o sandığın fotoğrafını çekti.`, `${ekli(ad(o, c.a), 'in')} gazeteleri seni övdü, ${ekli(ad(o, c.b), 'in')} gazeteleri de adını yanlış yazdı.`][o.gun % 3]; }], ['Uzaktan izle', 'Kendi işine bakarsın', o => ['Perdeyi araladın, baktın, kapattın.', 'Radyonun sesini açtın, sonra iyice kıstın.', 'Gazeteyi spor sayfasından okumaya başladın.', 'Herkes sana baktı, sen de arkana baktın.'][o.gun % 4]]] },
  kutSon: { b: 'Siren provası değil', k: () => null, a: 0, y: (o, c) => lid(o) ? `${ad(o, lid(o)[0])} ve ${ad(o, lid(o)[1])} orduları sınırda motor çalıştırdı. ${c.t < 0 ? 'Tarafsızsın, ama gökyüzü herkesin.' : 'Blokun senden cevap bekliyor.'} Saatler kaldı.` : 'Kriz son anda dağıldı.', s: [
    ['Kırmızı telefonu aç', 'Üçte iki ihtimalle savaş durur', o => { if (o.sans() < .66) { o.kutEkle(-35); ist(o.C[o.ben], 4); o.basar('kirmizi'); return 'İki lideri aynı hatta buluşturdun. Uzun bir sessizlikten sonra biri hapşırdı, öbürü "çok yaşa" dedi.'; } return 'Hat meşgul çaldı. Sonra hiç çalmadı.'; }],
    ['Sığınakları doldur', 'Para gider, savaş çıkarsa halk daha sakin kalır', o => { o.C[o.ben].para -= o.kutPara() * 2; ist(o.C[o.ben], 6); return 'Konserveler, battaniyeler ve çok fazla tavla takımı depolandı.'; }],
    ['Blokunla savaşa gir', 'Büyük savaş başlarsa ilk günden cephede olursun', (o, c) => { const k = o.ek.kut; if (c.t < 0 || !k?.L) return 'Blokun yok, kimse seni beklemiyor.'; o.kutSavas(); const s = o.savaslar.find(x => x.id === k.ds); if (s && !o.taraf(o.ben, s)) o.katil(o.ben, k.L[c.t], k.L[1 - c.t]); return 'Tarih kitapları bu cümleyi yazarken duraksayacak.'; }]] }
});
