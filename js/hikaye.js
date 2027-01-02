// İki bölümlü olaylar: bugünkü seçim aylar sonra geri döner. İkinci bölüm o.siraya ile bekletilir; bu yüzden ikinci bölümlerin ağırlığı 0'dır.
import { OLAYLAR, NESELI, buy, ist, par, ilk } from './olaylar.js'; import { ekli } from './beyin.js';
const ad = (o, u) => o.C[u].ad, tek = (o, n) => { const c = o.C[o.ben]; c.teknik = Math.min(1.7, c.teknik + n); }, yok = () => null, son = (o, id, c, g) => o.siraya(id, c, g + (o.sans() * 60 | 0));
const komsu = (o, f = () => true) => { const l = [...new Set([...o.komsuUlkeler(o.ben).keys()].map(k => o.efendi(k)))].filter(k => k !== o.ben && o.var(k) && o.C[k].nufus > 5e4 && !o.savas(o.ben, k) && f(k)); return l.length ? l[o.sans() * l.length | 0] : null; };
const sehir = o => { const l = o.sehirler(o.ben); return l.length > 2 ? l[2 + (o.sans() * Math.min(8, l.length - 2) | 0)][0] : l[0]?.[0] || ''; }, vr = (o, u) => u !== undefined && o.var(u);
const H = {
  mucit: { a: 2, k: o => { const s = sehir(o); return s ? { s, u: komsu(o) ?? undefined } : null; }, b: 'Kapıda bir mucit var', y: (o, c) => `${c.s} şehrinden gelen genç bir mucit, çalıştığını kimsenin görmediği bir makineyle bakanlığın önünde üç gündür bekliyor. Atölye parası istiyor.`, s: [
    ['Atölye aç', 'Para gider, bir yıla kalmaz ne olduğu belli olur', (o, c) => { par(o, -2.2); son(o, o.sans() < .62 ? 'mucitO' : 'mucitY', c, 260); return 'Atölyenin kapısı açıldı. İlk istediği şey iki yüz metre hortum oldu.'; }],
    ['Orduya al', 'Askerî teknik biraz artar, mucit mutsuz olur', o => { tek(o, .015); ist(o, -1); return 'Mucide üniforma dikildi. Makinesi de selam vermeyi öğrendi.'; }],
    ['Kapıyı kapat', 'Bedava. Başkası açabilir', (o, c) => { if (vr(o, c.u) && o.sans() < .6) son(o, 'mucitK', c, 240); return 'Mucit makinesini el arabasına yükleyip gitti.'; }]] },
  mucitO: { a: 0, k: yok, b: 'Makine çalıştı', y: (o, c) => `${c.s} atölyesindeki makine ilk denemede çalıştı, ikinci denemede bir daha durmadı. Yabancı şirketler kapıda.`, s: [
    ['Patenti sat', 'Hazineye bol para girer', o => { par(o, 9); return 'Patent satıldı. Mucit ilk kez takım elbise giydi, etiketi üstünde kaldı.'; }],
    ['Fabrikasını kur', 'Ekonomi yıllarca büyür', o => { par(o, -1.5); buy(o, 2.6); return 'Fabrika kuruldu. Kapısında "üç gün bekledim" yazıyor.'; }],
    ['Gizli tut', 'Askerî teknik artar', o => { tek(o, .045); return 'Makine bir hangara taşındı. Hangarın haritadaki adı "turşu deposu".'; }]] },
  mucitY: { a: 0, k: yok, b: 'Atölyeden duman çıkıyor', y: (o, c) => `${c.s} atölyesi sabaha karşı havaya uçtu. Mucit sağlam, kaşları değil. "Bir daha deneyeyim" diyor.`, s: [
    ['Bir daha dene', 'Yine para gider, bu sefer daha umutlu', (o, c) => { par(o, -1.4); son(o, o.sans() < .8 ? 'mucitO' : 'mucitY', c, 200); return 'İkinci atölye şehrin biraz daha dışına kuruldu.'; }],
    ['Yeter bu kadar', 'İstikrar biraz düşer', o => { ist(o, -2); return 'Atölye kapandı. Mucit şimdi havai fişek satıyor, işleri çok iyi.'; }]] },
  mucitK: { a: 0, k: (o, c) => vr(o, c?.u) ? c : null, b: 'O mucit şimdi komşuda', y: (o, c) => `Kapıdan çevirdiğin mucidi ${ad(o, c.u)} almış. Makine çalışıyor, üstüne kendi bayraklarını boyamışlar.`, s: [
    ['Planları satın al', 'Pahalı, teknik artar', (o, c) => { par(o, -4); tek(o, .025); ilk(o, c.u, 5); return 'Planlar geldi. Altına mucit küçük bir not yazmış: "Hâlâ bekliyorum."'; }],
    ['Geri çağır', 'Yarı yarıya', (o, c) => { if (o.sans() < .5) { buy(o, 1.4); ilk(o, c.u, -10); return 'Mucit döndü. Kapıda bu sefer bakan bekledi.'; } ist(o, -3); return 'Mektup açılmadan geri geldi, üstünde çay lekesi var.'; }],
    ['Hiç olmamış say', 'İstikrar düşer', (o, c) => { o.C[c.u].teknik += .02; ist(o, -3); return 'Konu kapandı. Gazeteler kapatmadı.'; }]] },
  define: { a: 2, k: o => { const u = komsu(o), s = sehir(o); return u === null || !s ? null : { u, s }; }, b: 'Tarladan altın çıktı', y: (o, c) => `${c.s} yakınında bir çiftçi patates yerine iki sandık eski altın söktü. Komşular şimdiden kürek satın alıyor.`, s: [
    ['Müzeye koy', 'Turist gelir, istikrar artar', (o, c) => { ist(o, 3); buy(o, .6); son(o, 'defineD', c, 150); return 'Altınlar camın arkasında. Çiftçi bedava giriş kartı aldı, her gün geliyor.'; }],
    ['Erit, hazineye kat', 'Hemen para girer', (o, c) => { par(o, 5); ist(o, -2); son(o, 'defineD', { ...c, e: 1 }, 150); return 'Altınlar eritildi. Tarihçiler üç gün yas tuttu.'; }],
    ['Çiftçide kalsın', 'Halk sever', o => { ist(o, 5); return 'Çiftçi köye okul yaptırdı, kendine de çok büyük bir ahır yaptırdı.'; }]] },
  defineD: { a: 0, k: yok, b: 'Altının sahibi çıktı', y: (o, c) => vr(o, c.u) ? `${ad(o, c.u)} sandıkların kendi krallarına ait olduğunu söylüyor. ${c.e ? 'Erittiğini henüz bilmiyorlar.' : 'Elçi müzede sandığın önünden ayrılmıyor.'}` : 'Uzaktan bir müze altınları istiyor, elinde eski bir fatura var.', s: [
    ['Yarısını ver', 'İlişki çok artar', (o, c) => { if (c.e) par(o, -2.5); if (vr(o, c.u)) ilk(o, c.u, 22); return c.e ? 'Eritilen altının parası yollandı. Açıklama kısmına "taşıma zararı" yazıldı.' : 'Bir sandık yola çıktı. İki ülke ilk kez aynı sergiyi açıyor.'; }],
    ['Belge iste', 'İlişki düşer, altın sende kalır', (o, c) => { if (vr(o, c.u)) ilk(o, c.u, -14); ist(o, 3); return 'Belge geldi, kralın imzası tükenmez kalemle atılmış.'; }],
    ['Sahtesini yolla', 'Tutarsa bedava dostluk', (o, c) => { if (o.sans() < .5) { if (vr(o, c.u)) ilk(o, c.u, 18); return 'Sahte sandık törenle karşılandı. Kimse bakmadı, herkes alkışladı.'; } if (vr(o, c.u)) ilk(o, c.u, -26); return 'Sandıktaki altınların boyası yağmurda aktı. Elçi ıslak ve öfkeli.'; }]] },
  siginan: { a: 2, k: o => { const u = komsu(o, k => o.C[k].istikrar < 72 && !o.muttefik(o.ben, k)); return u === null ? null : { u }; }, b: 'Gece yarısı bir misafir', y: (o, c) => `${ad(o, c.u)} muhalefetinin lideri bir valizle sınırdan geçti ve senden sığınma istiyor. Valizde yalnız kitap ve bir çalar saat var.`, s: [
    ['Kabul et', 'İlişki düşer. Bir gün ülkesine dönebilir', (o, c) => { ilk(o, c.u, -14); son(o, o.sans() < .5 ? 'siginanD' : 'siginanS', c, 280); return 'Misafire bahçeli bir ev verildi. Çalar saat her sabah altıda bütün mahalleyi kaldırıyor.'; }],
    ['Geri ver', 'İlişki artar, halkın bir kısmı kızar', (o, c) => { ilk(o, c.u, 16); ist(o, -5); return 'Misafir sınırda teslim edildi. Kitaplarını sana bıraktı.'; }],
    ['Sessizce yolcu et', 'Hiçbir şey olmamış gibi', o => { par(o, -.3); return 'Misafir gece treniyle uzak bir ülkeye gitti. Resmî kayıtlarda o gece yağmur yağdı.'; }]] },
  siginanD: { a: 0, k: yok, b: 'Misafir ülkesine döndü', y: (o, c) => vr(o, c.u) ? `Evinde ağırladığın muhalif, ${ekli(ad(o, c.u), 'de')} seçimi kazanıp yönetime geçti. İlk mektubu sana yazdı.` : 'Evinde ağırladığın muhalifin artık döneceği bir ülke yok. Yine de teşekkür etmek istiyor.', s: [
    ['Ticaret konuş', 'Ekonomi büyür, ilişki artar', (o, c) => { if (vr(o, c.u)) ilk(o, c.u, 34); buy(o, 1.4); return 'Gümrük kapısında artık senin malın için ayrı sıra var.'; }],
    ['Dostluk yeter', 'İlişki çok artar', (o, c) => { if (vr(o, c.u)) ilk(o, c.u, 55); ist(o, 2); return 'Sana bir çalar saat hediye geldi. Altıya kurulu.'; }]] },
  siginanS: { a: 0, k: yok, b: 'Misafir rahat durmuyor', y: (o, c) => vr(o, c.u) ? `Ağırladığın muhalif bahçede adam topluyor. ${ad(o, c.u)} haritada evin yerini işaretlemiş.` : 'Ağırladığın muhalif bahçede adam topluyor, ama kime karşı olduğunu kendi de bilmiyor.', s: [
    ['Evden çıkarma yasağı', 'İlişki biraz düzelir', (o, c) => { if (vr(o, c.u)) ilk(o, c.u, 10); ist(o, -1); return 'Misafir artık yalnız bahçedeki domateslere nutuk atıyor.'; }],
    ['Para ver', 'Komşunun istikrarı düşer, ilişki sert düşer', (o, c) => { par(o, -1.5); if (vr(o, c.u)) { o.C[c.u].istikrar = Math.max(5, o.C[c.u].istikrar - 14); ilk(o, c.u, -24); } return 'Zarf bahçe duvarından atıldı. Ertesi hafta komşu başkentte yürüyüş vardı.'; }]] },
  koyulke: { a: 2, k: o => { const s = sehir(o); return s ? { s } : null; }, b: 'Bir köy bağımsızlık ilan etti', y: (o, c) => `${c.s} yakınında 312 kişilik bir köy, çukuru kapatılmayan yol yüzünden bağımsızlığını ilan etti. Bayraklarında bir çukur var.`, s: [
    ['Yolu yap', 'Ucuz, olay kapanır', o => { par(o, -.3); ist(o, 3); return 'Yol yapıldı. Köy aynı akşam yeniden vatan toprağı oldu, bayrak müzeye kaldırıldı.'; }],
    ['Resmen tanı', 'Halk güler. Sonu belli değil', (o, c) => { ist(o, 4); son(o, 'koyulkeT', c, 200); return 'Tören yapıldı. Büyükelçi olarak köyün eski muhtarı atandı, yine aynı evde oturuyor.'; }],
    ['Jandarma yolla', 'İstikrar düşer', o => { ist(o, -4); return 'Jandarma geldi, araba çukura düştü. Köylüler çekip çıkardı.'; }]] },
  koyulkeT: { a: 0, k: yok, b: 'Köy devleti büyüyor', y: (o, c) => `${c.s} yakınındaki köy devleti pasaport ve pul bastı, yabancılar sıraya girdi. Şimdi senden kongrede koltuk istiyorlar.`, s: [
    ['Turizme ortak ol', 'Ekonomi büyür', o => { par(o, 2); buy(o, .8); return 'Kapıda damga vuran muhtar günde dört yüz pasaport basıyor.'; }],
    ['Koltuk ver', 'Halk bayılır, ciddiler kızar', o => { ist(o, o.sans() < .6 ? 6 : -3); return 'Köy temsilcisi ilk konuşmasında yalnız çukurdan söz etti. Ayakta alkışlandı.'; }],
    ['Şaka bitti', 'İstikrar biraz düşer', o => { ist(o, -2); par(o, .5); return 'Köy geri bağlandı. Pullar şimdi beş kat fiyatla satılıyor.'; }]] },
  gazeteci: { a: 2, k: o => o.C[o.ben].istikrar < 88 ? {} : null, b: 'Yarınki manşet', y: () => 'Bir gazeteci, bakanlardan birinin yazlığını devlet parasıyla yaptırdığını buldu. Yazı yarın çıkacak, seni bugün aradı.', s: [
    ['Bakanı görevden al', 'Halk güvenir, hükümet sarsılır', o => { ist(o, 5); buy(o, -.3); son(o, 'gazeteciD', {}, 220); return 'Bakan istifa etti. Yazlık çocuk kampı oldu.'; }],
    ['Yazıyı durdur', 'Bugün sessizlik. Yarın belli olmaz', o => { ist(o, 1); son(o, o.sans() < .65 ? 'gazeteciP' : 'gazeteciD', { s: 1 }, 160); return 'Gazete yarın boş bir sütunla çıktı. Herkes o sütunu konuşuyor.'; }],
    ['Haberim yoktu de', 'Yarı yarıya', o => { const t = o.sans() < .5; ist(o, t ? 2 : -6); return t ? 'Halk inandı. Yüz ifaden gerçekten şaşkındı.' : 'Yazlığın açılışında kurdele kesen fotoğrafın bulundu.'; }]] },
  gazeteciP: { a: 0, k: yok, b: 'Susturulan yazı çıktı', y: () => 'Durdurduğun yazı yabancı bir gazetede, üç sayfa ve fotoğraflı çıktı. Başlıkta bakan değil sen varsın.', s: [
    ['Özür dile', 'İstikrar biraz düşer', o => { ist(o, -4); return 'Özür kısa sürdü. Bakan uzun uzun teşekkür etti, bu da hiç iyi olmadı.'; }],
    ['Gazeteyi yasakla', 'İstikrar çok düşer, dünya kızar', o => { ist(o, -8); for (const c of o.C) if (c.parca && c.i !== o.ben && c.usta < 0 && o.sans() < .2) ilk(o, c.i, -4); return 'Yasak geldi. Yazıyı okumayan kalmadı.'; }]] },
  gazeteciD: { a: 0, k: yok, b: 'O gazeteci ödül aldı', y: (o, c) => c.s ? 'Yazısını durdurduğun gazeteci başka bir haberle dünya ödülü aldı. Kürsüde senin adını anmadı, ama uzun bir sessizlik yaptı.' : 'Yazlık haberini yapan gazeteci dünya ödülü aldı. Konuşmasında "ülkemde bunu yazabildim" dedi.', s: [
    ['Kutla', 'İstikrar artar', o => { ist(o, 3); for (const c of o.C) if (c.parca && c.i !== o.ben && c.usta < 0 && o.sans() < .15) ilk(o, c.i, 3); return 'Kutlama mektubu yollandı. Gazeteci imla hatasını düzeltip geri gönderdi.'; }],
    ['Basın sözcüsü yap', 'Yarı yarıya', o => { const t = o.sans() < .5; ist(o, t ? 6 : -2); return t ? 'Kabul etti. Artık toplantılarda soruları da kendi soruyor.' : 'Teklifi manşetten geri çevirdi.'; }]] },
  papagan: { a: 2, k: o => { const u = komsu(o) ?? o.C.find(c => c.parca && c.usta < 0 && c.i !== o.ben && c.gsyh > 500 && !o.savas(o.ben, c.i))?.i; return u === undefined ? null : { u }; }, b: 'Elçinin papağanı kaçtı', y: (o, c) => `${ad(o, c.u)} elçisinin papağanı açık pencereden senin bakanlığa girdi. Kuş altı yıldır gizli toplantılarda oturuyormuş ve susmuyor.`, s: [
    ['Hemen geri ver', 'İlişki artar', (o, c) => { ilk(o, c.u, 12); return 'Papağan kafesiyle teslim edildi. Giderken bir şey söyledi, kimse duymamış gibi yaptı.'; }],
    ['Bir hafta misafir et', 'Sır öğrenebilirsin', (o, c) => { if (o.sans() < .65) { o.C[c.u].istikrar = Math.max(5, o.C[c.u].istikrar - 4); tek(o, .012); son(o, 'papaganG', c, 90); return 'Papağan iki gizli plan, bir nişan haberi ve çok sayıda küfür anlattı.'; } ilk(o, c.u, -15); return 'Papağan yalnız "elçi uyuyor" dedi. Elçi bunu gazeteden okudu.'; }],
    ['Kendi papağanını yolla', 'Şaka tutarsa herkes güler', (o, c) => { const t = o.sans() < .6; ilk(o, c.u, t ? 15 : -8); ist(o, 2); return t ? 'İki papağan nişanlandı. Tercüman gerekiyor.' : 'Yollanan kuş ilk gün "kapıyı dinle" dedi.'; }]] },
  papaganG: { a: 0, k: yok, b: 'Papağan konuşmaya devam ediyor', y: (o, c) => vr(o, c.u) ? `Geri verdiğin papağan şimdi ${ekli(ad(o, c.u), 'de')} senin bakanlığın sırlarını anlatıyor. Kahve cezvesinin yerini bile biliyor.` : 'Papağanın elçiliği kapandı. Kuş yine kapında, valizi yok.', s: [
    ['Kadrolu yap', 'Para gider, istikrar artar', o => { par(o, -.4); ist(o, 3); return 'Papağana maaş bağlandı. Sendikaya ilk üye olan da o.'; }],
    ['Toplantıları fısıltıyla yap', 'Ekonomi biraz yavaşlar', o => { buy(o, -.3); tek(o, .006); return 'Bakanlar artık fısıldıyor. Yarısı neye oy verdiğini bilmiyor.'; }]] },
  mars: { a: 1, k: o => ({}), b: 'Marş çok uzun', y: () => 'Halk senin marşının uzunluğundan dertli. Son törende bando oturdu, iki kişi uyudu. Yeni marş için yarışma isteniyor.', s: [
    ['Yarışma aç', 'Sonucu halk seçer', o => { par(o, -.3); son(o, o.sans() < .5 ? 'marsG' : 'marsT', {}, 120); return 'On dört bin beste geldi. On üç bini aynı melodi.'; }],
    ['İlk kıtası yeter', 'İstikrar biraz artar', o => { ist(o, 2); return 'Marş kısaldı. Törenler artık öğle yemeğine yetişiyor.'; }],
    ['Marşa dokunulmaz', 'Yarı yarıya', o => { const t = o.sans() < .5; ist(o, t ? 4 : -3); return t ? 'Meydan marşı baştan sona ezbere okudu.' : 'Bir sonraki törende herkes yanında sandalye getirdi.'; }]] },
  marsG: { a: 0, k: yok, b: 'Yeni marş dillerde', y: () => 'Kazanan marş düğünlerde bile çalıyor. Yabancı bandolar da notalarını istemeye başladı.', s: [
    ['Dünyaya yolla', 'Ülkelerle ilişkin ısınır', o => { for (const c of o.C) if (c.parca && c.i !== o.ben && c.usta < 0 && !o.savas(o.ben, c.i) && o.sans() < .3) ilk(o, c.i, 4); ist(o, 2); return 'Üç ülke marşı kendi marşı sandı, ayağa kalktı.'; }],
    ['Kışlaya gönder', 'Ordu moral bulur', o => { ist(o, 3); tek(o, .01); return 'Askerler marşla yürüyor. Nakaratta adımlar karışıyor ama hoş.'; }]] },
  marsT: { a: 0, k: yok, b: 'Kazanan marş bir reklam müziği çıktı', y: () => 'Halkın seçtiği marşın, eski bir sabun reklamından alındığı anlaşıldı. Sabun firması törenlere gelmek istiyor.', s: [
    ['Firmayla anlaş', 'Para gelir, gururlar kırılır', o => { par(o, 3); ist(o, -3); return 'Bayrak töreninden sonra herkese sabun dağıtılıyor.'; }],
    ['Eskisine dön', 'İstikrar düşmez', o => { ist(o, 1); return 'Eski marş geri geldi. Kimse uzunluğundan söz etmedi.'; }]] }
};
for (const id in H) { OLAYLAR[id] = H[id]; if (H[id].a) NESELI.add(id); }
export const HIKAYE = Object.keys(H).filter(k => H[k].a);
