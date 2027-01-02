// Komşuyla gerilimin farklı yüzleri: her kriz başka bir sebepten çıkar, karşı tarafın isteği ve geri adımı da değişir. Kriz yönetmeni (dunya.js) seçer.
import { OLAYLAR, mil, buy, ist, par, ilk } from './olaylar.js'; import { ekli } from './beyin.js';
const ad = (o, u) => o.C[u].ad, yok = () => null, H = (b, y, s) => ({ a: 0, k: yok, b, y, s });
const savas = (o, c, t) => { ist(o, 5); ilk(o, c.u, -15); if (o.sans() < .25 + .25 * Math.min(1.5, c.g) && !o.savas(o.ben, c.u)) { o.savasAc(c.u, o.ben, t); return `${ad(o, c.u)} savaş ilan etti.`; } return 'Süre doldu, kimse gelmedi. Blöfmüş.'; };
/** birlik yığan ya da direnen oyuncu ikinci perdede daha güçlü görünür */
const diren = o => { if (o.ek.krz) o.ek.krz.d = 1; };
Object.assign(OLAYLAR, {
  krBalik: H('Ağlar birbirine dolandı', (o, c) => `${ad(o, c.u)} balıkçıları senin sularında balık kovalıyor. Sahil güvenliğin üç tekneyi çevirdi, ikisi balık, biri kürek fırlattı.`, [
    ['Tekneleri bırak', 'İlişki artar, balıkçıların kızar', (o, c) => { ilk(o, c.u, 13); ist(o, -3); return 'Tekneler döndü. Seninkiler limanda boş ağ salladı.'; }],
    ['Tekneleri alıkoy', 'Hazineye para girer, ilişki sert düşer', (o, c) => { par(o, .5); ilk(o, c.u, -18); diren(o); return 'Tekneler limana çekildi, balıklar açık artırmayla satıldı.'; }],
    ['Ortak av günü öner', 'Yarı yarıya', (o, c) => { const t = o.sans() < .55; ilk(o, c.u, t ? 20 : -6); return t ? 'Pazartesi seninkiler, salı onlar. Balıklar çarşambayı bekliyor.' : 'Takvim üstünde anlaşılamadı, herkes cuma istiyor.'; }]]),
  krSu: H('Nehir sustu', (o, c) => `Sabah köylüler nehir yatağında yürüyerek karşıya geçti. ${ad(o, c.u)} yukarıda yeni bir baraj dolduruyor, "iki ay sabredin" diyorlar.`, [
    ['Suyu para ile iste', 'Para gider, tarlalar kurtulur', (o, c) => { const u = mil(o, .8); o.C[o.ben].para -= u; o.C[c.u].para += u; ilk(o, c.u, 8); buy(o, .3); return 'Kapaklar yarıya açıldı. Su faturası hayatında ilk kez nehre kesildi.'; }],
    ['Kuyu aç, minnet etme', 'Pahalı ama kalıcı', o => { par(o, -1.8); buy(o, .8); ist(o, 2); return 'Bin iki yüz kuyu açıldı. Birinden eski bir çizme çıktı.'; }],
    ['Barajı açın, yoksa biz açarız', 'İstikrar artar, ilişki sert düşer', (o, c) => { ist(o, 5); ilk(o, c.u, -20); diren(o); return `Nota kısa tutuldu. ${ekli(ad(o, c.u), 'de')} baraja nöbetçi konuldu.`; }]]),
  krKacak: H('Sınırda gece trafiği', (o, c) => `Her gece ${ad(o, c.u)} tarafından katırlar geliyor: çay, tütün, saat. Gümrükçüler yakaladı, katırlar yolu ezbere bildiği için ertesi gece yine geldi.`, [
    ['Sınırı sıkı tut', 'Para gider, istikrar artar', (o, c) => { par(o, -.6); ist(o, 3); ilk(o, c.u, -8); diren(o); return 'Karakollar çoğaldı. Katırlar şimdi gündüz geliyor.'; }],
    ['Kaçağı vergiye bağla', 'Hazineye para girer, ilişki düşer', (o, c) => { par(o, 1.2); ilk(o, c.u, -10); return 'Kaçakçılara numara verildi, sırayla beyan ediyorlar.'; }],
    ['Serbest pazar kur', 'Ekonomi büyür, ilişki artar', (o, c) => { buy(o, .7); ilk(o, c.u, 12); ist(o, -2); return 'Pazar kuruldu. Eski kaçakçılardan biri dernek başkanı oldu.'; }]]),
  krOkul: H('Sınırın iki yanında aynı düğün', (o, c) => `Sınır köyleri akraba. ${ad(o, c.u)} düğüne gelen gelin alayını pasaport diye durdurdu, damat senin tarafında kaldı. İki köy de köprüde bekliyor.`, [
    ['Köprüyü bir günlüğüne aç', 'Halk sever, ilişki artar', (o, c) => { ist(o, 4); ilk(o, c.u, 9); return 'Düğün köprünün tam ortasında yapıldı. Takılar iki para biriminde.'; }],
    ['Damadı askerle geçir', 'İstikrar artar, ilişki sert düşer', (o, c) => { ist(o, 5); ilk(o, c.u, -19); diren(o); return 'Damat bir manga eşliğinde karşıya geçti. Halayın başını çavuş çekti.'; }],
    ['Kurala uy, bekle', 'İstikrar düşer', (o, c) => { ist(o, -4); ilk(o, c.u, 4); return 'Evrak üç haftada tamamlandı. Pasta beklemedi.'; }]]),
  krHarf: H('Dağın adı ne olacak?', (o, c) => `Sınırdaki dağa sen bir ad diyorsun, ${ad(o, c.u)} başka bir ad. Bu hafta iki taraf da zirveye kendi tabelasını dikti, dağcılar iki kere çıkmış sayılıyor.`, [
    ['İki adı da yaz', 'İlişki artar, istikrar biraz düşer', (o, c) => { ilk(o, c.u, 14); ist(o, -2); return 'Tabela o kadar uzadı ki rüzgârda ıslık çalıyor.'; }],
    ['Zirveye bayrak ve karakol', 'İstikrar artar, ilişki sert düşer', (o, c) => { par(o, -.4); ist(o, 5); ilk(o, c.u, -18); diren(o); return 'Karakol kuruldu. Nöbetçiler manzaradan memnun, soğuktan değil.'; }],
    ['Dağa sor', 'Yarı yarıya', (o, c) => { const t = o.sans() < .5; ist(o, t ? 5 : -3); ilk(o, c.u, t ? 6 : -6); return t ? 'Yankı senin dediğini söyledi. Karşı taraf yankıyı da bastırdı ama geç kaldı.' : 'Dağdan çığ geldi, iki tabela da gitti.'; }]]),
  dayatG: H('Gümrüğünü açmanı istiyorlar', (o, c) => `${ad(o, c.u)} mallarının senin kapından vergisiz geçmesini istiyor. Ordusu seninkinin ${c.g.toLocaleString('tr')} katı gücünde, cümlenin altını iki kere çizmişler.`, [
    ['Kapıyı aç', 'Ekonomi biraz zarar görür, ilişki artar', (o, c) => { buy(o, -1); o.C[c.u].buyume += .0003; ilk(o, c.u, 20); ist(o, -3); return 'Kapı açıldı. Çarşıda artık onların çorabı daha ucuz.'; }],
    ['Karşılıklı olsun', 'Yarı yarıya', (o, c) => { if (o.sans() < .5) { buy(o, .8); ilk(o, c.u, 12); return 'Kabul ettiler. Kamyonlar artık iki yöne de dolu gidiyor.'.replace('Kamyonlar', o.eskiCag ? 'Arabalar' : 'Kamyonlar'); } ilk(o, c.u, -9); return '"Karşılıklı" kelimesini sözlükte bulamadılar.'; }],
    ['Kapı kapalı', 'Savaş çıkabilir, istikrar artar', (o, c) => savas(o, c, 'gümrük kapısı yüzünden')]]),
  dayatO: H('Ordunu küçültmeni istiyorlar', (o, c) => `${ad(o, c.u)} sınırdaki kalabalığından rahatsız: "Ya askerini azalt ya da biz sayalım." Onların ordusu seninkinin ${c.g.toLocaleString('tr')} katı gücünde.`, [
    ['Bir kısmını terhis et', 'Ordun yüzde 6 küçülür, ilişki artar', (o, c) => { const A = o.C[o.ben], d = A.ordu * .06; A.ordu -= d; A.rezerv += d; for (const b of o.birlikleri(o.ben, 'kara')) b.asker *= .94; ilk(o, c.u, 22); return 'Terhis olanlar evine döndü. Anneler memnun, generaller değil.'; }],
    ['Askeri ormana sakla', 'Yarı yarıya', (o, c) => { if (o.sans() < .55) { ilk(o, c.u, 14); ist(o, 2); return 'Sayım heyeti boş kışla gördü. Ormandaki ağaçlardan biri hapşırdı ama geçiştirildi.'; } ilk(o, c.u, -20); return 'Heyet mantar toplamaya ormana girdi.'; }],
    ['Gelsinler saysınlar', 'Savaş çıkabilir, istikrar artar', (o, c) => savas(o, c, 'sınırdaki asker sayısı yüzünden')]]),
  firsatH: H('Kapıda bir barış hediyesi', (o, c) => `${ad(o, c.u)} gerilimi uzatmak istemiyor. Elçi bir at, iki halı ve "ne olur unutalım" yazan bir kartla geldi.`, [
    ['Hediyeyi kabul et', 'İlişki çok artar', (o, c) => { ilk(o, c.u, 24); return 'At ahıra, halı makama serildi. Kart çerçevelendi.'; }],
    ['Yerine ticaret iste', 'Ekonomi büyür, ilişki biraz artar', (o, c) => { buy(o, 1); ilk(o, c.u, 6); return 'Gümrük indirimi koparıldı. At geri gitti, halı kaldı.'; }],
    ['Hediyeyi müzede sergile', 'İstikrar artar, ilişki düşer', (o, c) => { ist(o, 5); ilk(o, c.u, -14); return 'Altındaki yazı: "Korkunca gönderdiler." At sergiden memnun.'; }]])
});
export const KRIZ = ['sinir', 'krBalik', 'krSu', 'krKacak', 'krOkul', 'krHarf'], DAYAT3 = ['dayatma', 'dayatG', 'dayatO'], FIRSAT2 = ['firsat', 'firsatH'];
/** listede en uzun süredir kullanılmayan, koşulu tutan tür */
export const sirada = (o, L, u) => { const S = o.ek.krT ||= {}, l = L.filter(t => t !== 'krBalik' || (o.C[o.ben].kiyi && o.C[u].kiyi)); let k = l[0], e = 1e9; for (const t of l) { const g = (S[t] ?? -500 - o.sans() * 400); if (g < e) { e = g; k = t; } } S[k] = o.gun; return k; };
