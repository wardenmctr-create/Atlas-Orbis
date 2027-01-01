// Ülkeler arası haberlerin sebebi: metin dünyanın o anki hâlinden seçilir, çoğunun küçük de olsa gerçek bir etkisi vardır.
const sec = (o, l) => l[o.sans() * l.length | 0];
/** a ile b arasında ne oldu: [haber, etki?]. Son kullanılan kalıplar bir süre beklemeye alınır */
export function sebepli(o, a, b, iyi) {
  const es = o.cag, at = es === 1815, A = a.ad, B = b.ad, L = [], e = (w, k, m, f) => L.push([w, k, m, f]), Da = o.dusmanlar(a.i), Db = o.dusmanlar(b.i), ad = i => o.C[i].ad, ortak = [...Da].filter(d => Db.has(d)), dost = [...Db].filter(d => o.iliski(a.i, d) > 30), komsu = [...o.komsuUlkeler(a.i).keys()].some(x => o.efendi(x) === b.i), sehir = c => { const l = o.sehirler(c.i); return l.length ? sec(o, l.slice(0, 8))[0] : ''; }, sa = sehir(a), sb = sehir(b), bitisik = o.komsuUlkeler(a.i).has(b.i), liman = b.kiyi ? sec(o, o.sehirler(b.i).slice(0, 14).filter(s => o.h.kiyi[s[5]])) : 0, sB = o.savaslar.find(s => s.saldirgan === b.i && !o.taraf(a.i, s)), kurban = sB && o.var(sB.kurban) ? sB.kurban : -1, hasim = o.C.find(c => c.i !== a.i && c.i !== b.i && c.usta < 0 && c.parca && o.iliski(a.i, c.i) < -45 && o.iliski(b.i, c.i) < -45), rakip = o.C.find(c => c.i !== a.i && c.i !== b.i && c.usta < 0 && c.parca && o.iliski(a.i, c.i) < -40 && o.iliski(b.i, c.i) > 40), deniz = a.kiyi && b.kiyi, zengin = a.para > a.gsyh * .012 && a.gsyh > b.gsyh * 1.5;
  if (iyi) {
    if (ortak.length) e(9, 'o1', `${A} ile ${B} genelkurmayları ${ad(ortak[0])} cephesi için aynı haritaya eğildi.`, () => { a.istikrar += 1; b.istikrar += 1; });
    if (Db.size && !ortak.length && !dost.length) { const d = ad([...Db][0]); e(6, 'o2', `${A}, ${d} ile savaşan ${B} ülkesine sahra hastanesi yolladı.`, () => b.istikrar += 2); if (zengin) e(6, 'o3', `${A}, savaştaki ${B} için bağış topladı, para ${sb || 'cepheye'} yolunda.`, () => { const u = Math.min(a.para * .1, b.gsyh * .002); a.para -= u; b.para += u; }); }
    if (hasim) e(4, 'o4', `${A} ile ${B}, ${hasim.ad} konusunda aynı fikirde olduklarını gizlemedi.`);
    if (zengin && b.para < 0) e(7, 'o5', `${B} borç batağında, ${A} düşük faizle kredi açtı.`, () => { const u = Math.min(a.para * .15, b.gsyh * .006); a.para -= u; b.para += u; });
    if (b.istikrar < 45) e(5, 'o6', `${B} karışık, ${A} hükümete açık destek verdi.`, () => b.istikrar += 2);
    if (bitisik) { e(3, 'o7', `${A} ile ${B} sınırda yeni bir kapı açtı, ilk gün kuyruk oldu.`, () => { a.buyume += .0001; b.buyume += .0001; }); e(2, 'o8', `${A} ile ${B} sınırdaki eski bir tarla kavgasını parsel parsel çözdü.`); if (sa && sb) e(3, 'o9', `${sa} ile ${sb} arasına ${at ? 'taş yol' : es ? 'demiryolu' : 'hızlı tren'} döşenecek, ${A} ile ${B} imzayı attı.`, () => { a.buyume += .0002; b.buyume += .0002; }); }
    if (deniz && liman && a.donanma > 6) e(3, 'o10', `${A} donanması ${liman[0]} açıklarına dostluk ziyaretine geldi, ${B} bando ile karşıladı.`);
    if (sa && sb) e(2, 'o11', at ? `${sa} ile ${sb} arasında düzenli posta arabası başladı, ilk sefer çamurda kaldı.` : es ? `${sa} ile ${sb} arasında doğrudan telgraf hattı açıldı, ilk mesaj "ses geliyor mu" oldu.` : `${sa} ile ${sb} kardeş şehir oldu, belediye başkanları plaket değiştirdi.`);
    if (!es) { e(2, 'o12', `${A}, ${B} vatandaşlarına vizeyi kaldırdı.`, () => b.istikrar += .5); e(2, 'o13', `${A} ile ${B} üniversiteleri öğrenci takas edecek.`); if (!Da.size && !Db.size && o.muttefik(a.i, b.i)) e(5, 'o14', `${A} ile ${B} ortak tatbikat yaptı, kazanan taraf açıklanmadı.`); }
    else { e(2, 'o15', `${A} elçisi ${B} sarayında üç saat ağırlandı, ikisi yemekte geçti.`); e(2, 'o16', `${A}, kötü geçen hasat için ${B} ülkesine buğday gemisi yolladı.`, () => b.istikrar += 1); }
    e(2, 'o17', `${A} ile ${B} gümrükte indirim yaptı, tüccarlar memnun.`, () => { a.buyume += .0001; b.buyume += .0001; });
  } else {
    if (kurban >= 0) { e(8, 'k1', `${A}, ${B} ülkesinden ${ad(kurban)} topraklarını terk etmesini istedi.`); if (o.sans() < .4) e(6, 'k2', `${A} meydanlarında ${B} karşıtı yürüyüş var, pankartlarda ${ad(kurban)} yazıyor.`, () => b.istikrar -= .5); }
    if (dost.length) e(8, 'k3', `${A}, ${ad(dost[0])} ile savaşan ${B} ülkesine açıkça cephe aldı.`);
    if (rakip) e(6, 'k4', `${B} ile ${rakip.ad} yakınlaşması ${A} hükümetini kızdırdı.`);
    if (o.ambargo.has(a.i * 4096 + b.i) || o.ambargo.has(b.i * 4096 + a.i)) e(6, 'k5', `Ambargoyu delen bir gemi yakalandı, ${A} ile ${B} birbirini suçluyor.`);
    if (komsu) { const S = sb || sa; e(4, 'k6', `${A} ile ${B} sınırında iki devriye birbirine ateş açtı, ölen yok.`); e(3, 'k7', `${A}, sınırdan geçen nehrin suyunu kesmekle suçlanıyor, ${B} tarlaları kuru.`, () => b.istikrar -= .5); if (a.ordu > b.ordu * 1.4) e(4, 'k8', `${A} ordusu ${B} sınırında tatbikat yaptı, ${S} halkı uykusuz.`, () => b.istikrar -= 1); e(2, 'k9', `${A}, ${B} sınır kapısını "tadilat" diye kapattı.`); }
    if (deniz) e(3, 'k10', `${A} sahil güvenliği bir ${B} balıkçı teknesine el koydu, balıklar da gözaltında.`);
    if (b.istikrar < 40) e(4, 'k11', `${A} basını ${B} için "düşmek üzere" diye yazdı.`, () => b.istikrar -= 1);
    if (b.gsyh > 300 && a.gsyh > 100) e(3, 'k12', `${A}, ${B} mallarına ek vergi koydu.`, () => { b.buyume -= .0001; });
    e(2, 'k13', `${A}, ${sb || B} merkezli bir casus ağını çökerttiğini açıkladı. ${B} "turist onlar" dedi.`);
    e(2, 'k14', `${A}, ${B} elçisini ${es ? 'huzura' : 'bakanlığa'} çağırdı ve kapıda bekletti.`);
    if (!es) e(2, 'k15', `${A} hava sahasını ${B} uçaklarına kapattı, yolcular üç ülke dolaşıyor.`, () => b.buyume -= .0001);
  }
  const S = o.ek.sbp ||= [], l = L.filter(x => !S.includes(x[1])), K = l.length ? l : L; let r = o.sans() * K.reduce((t, x) => t + x[0], 0), q = K[0]; for (const x of K) if ((r -= x[0]) <= 0) { q = x; break; } S.push(q[1]); if (S.length > 14) S.shift(); q[3]?.(); return q[2];
}
