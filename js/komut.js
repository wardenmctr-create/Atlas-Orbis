// Yazılı emirler: önce internetsiz çözümleyici, anlamazsa (açıksa) yapay zekâ. Yapay zekâ yalnız aşağıdaki sınırlı etkileri uygulayabilir.
import { BIRIM, km } from './kuvvet.js';
export const sade = s => s.toLocaleLowerCase('tr').replace(/['’`]/g, ' ').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9., ]/g, ' ').replace(/\s+/g, ' ').trim();
export const TAKMA = { USA: ['abd', 'amerika'], GBR: ['ingiltere', 'britanya'], ARE: ['bae'], KOR: ['guney kore'], PRK: ['kuzey kore'], ZAF: ['guney afrika'], CZE: ['cekya'], NLD: ['hollanda'], SAU: ['suudi'], BIH: ['bosna'], CYN: ['kktc', 'kuzey kibris'], CYP: ['guney kibris', 'kibris'], MKD: ['makedonya'], CHN: ['cin'] };
export function ulkeBul(o, m) { const s = ' ' + m, b = []; for (const c of o.C) { if (!c.parca || c.i === o.ben) continue; for (const a of [sade(c.ad), ...(TAKMA[c.k] || [])]) { const j = s.indexOf(' ' + a); if (a.length > 2 && j >= 0 && s.slice(j + 1 + a.length).split(' ')[0].length < 8) b.push([a.length, c.i, j]); } } b.sort((x, y) => y[0] - x[0]); const r = [], kap = []; for (const [l, i, j] of b) if (!kap.some(([p, q]) => j < q && j + l > p)) { kap.push([j, j + l]); r.push([j, i]); } return r.sort((x, y) => x[0] - y[0]).map(x => x[1]); }
/** 'Şam'a saldır' gibi emirler için düşman ya da yabancı şehir */
function sehirBul(o, m) { let e = null; for (const s of o.h.meta.sehirler) { const a = sade(s[0]); if (a.length < 3 || o.efendi(o.sahip[s[5]]) === o.ben) continue; const j = (' ' + m).indexOf(' ' + a); if (j >= 0 && (' ' + m).slice(j + 1 + a.length).split(' ')[0].length < 5 && (!e || a.length > e.u || (a.length === e.u && s[3] > e.n))) e = { p: s[5], ad: s[0], n: s[3], u: a.length }; } return e; }
/** döner: {m: mesaj} | {ac: panel} | null (anlaşılmadı) */
export function yerel(o, yazi) {
  const m = sade(yazi), b = o.ben, u = ulkeBul(o, m), sayi = parseFloat((m.match(/\d+([.,]\d+)?/) || [])[0]?.replace(',', '.')), ad = i => o.C[i].ad;
  if (/^gazete/.test(m)) return { gazete: 1 }; if (/birles/.test(m) && u.length === 1 && m.length < 60 && o.efendi(u[0]) !== b) return { m: o.birlikGorus(b, o.efendi(u[0]))[1] };
  if (/gizli|provokas|suikast|darbe|konusma|ikna|tehdit|sebep|cunku|ama |eger/.test(m)) return null; // nüanslı emir: yapay zekâya bırak
  if (/\b(baris|ateskes)/.test(m) && !/savas ilan/.test(m)) return { ac: 'baris', m: 'Barış masası açıldı.' };
  const yer = /savas ilan/.test(m) ? null : /saldir|taarruz|isgal|al\b|ele gecir/.test(m) ? sehirBul(o, m) : null; if (yer && !u.length) return { hedef: yer };
  if (u.length === 1 && [sade(o.C[u[0]].ad), ...(TAKMA[o.C[u[0]].k] || [])].includes(m)) return { ulke: u[0] };
  if (u.length) { const i = o.efendi(u[0]); if (/ittifak/.test(m)) { if (/boz|bitir|cik/.test(m)) { o.ittifakBoz(b, i); return { m: `${ad(i)} ile ittifak bitti.` }; } return { m: o.teklifIttifak(b, i)[1] }; } if (/ambargo/.test(m)) { const var_ = o.ambargo.has(b * 4096 + i), kal = /kaldir|bitir/.test(m); if (var_ !== kal) return { m: kal ? 'Zaten ambargo uygulamıyorsun.' : 'Zaten ambargo uyguluyorsun.' }; o.ambargoDegis(b, i); return { m: kal ? 'Ambargo kalktı.' : 'Ambargo başladı.' }; }
    if (/savas|saldir|isgal/.test(m)) { if (o.savas(b, i)) return { m: `${ad(i)} ile zaten savaştasın. Hedefi haritada seçip Taarruz'a bas.` }; return { savas: i }; } if (/iliski|dostluk|elci|heyet|yardim/.test(m)) return { m: o.iyiles(b, i)[1] }; if (/goster|git|nerede|bak/.test(m)) return { git: i }; }
  const TR = [['ucakgemi', /ucak gemi/], ['denizalti', /denizalti/], ['cikarma', /cikarma gemi/], ['gemi', /gemi|firkateyn|korvet/], ['siha', /\bsiha/], ['iha', /\biha/], ['heli', /helikopter/], ['hss', /hava savunma/], ['ucak', /\bucak|\bjet/], ['tank', /\btank/], ['topcu', /\btopcu|obus/], ['komando', /komando/]].find(x => x[1].test(m));
  if (TR && !u.length && /uret|yap|kur|insa|\bal\b|satin|ekle/.test(m)) { const s = BIRIM[TR[0]].s, n = Math.max(1, Math.round(sayi || 1)), sh = o.sehirler(b).filter(q => o.hakim[q[5]] === b && (s !== 'deniz' || o.h.kiyi[q[5]])); if (!sh.length) return { m: 'Bunu kuracak uygun şehrin yok.' }; const q = sh.find(q => sade(q[0]).length > 2 && (' ' + m).includes(' ' + sade(q[0]))) || sh.find(q => q[5] === o.C[b].baskent) || sh[0], mz = o.h.merkez, x = mz[2 * q[5]], y = mz[2 * q[5] + 1], v = o.birlikleri(b, s).filter(w => !w.em && !w.yol && km(w.x, w.y, x, y) < 200)[0], r = o.birlikSiparis(b, q[5], s, v || s !== 'kara' ? 0 : 1, { [TR[0]]: n }, '', v ? v.id : 0); return { m: r[0] ? `${q[0]}: ${n} ${BIRIM[TR[0]].kisa} ${r[1].bit - r[1].bas} günde hazır${v ? `, ${v.ad} birliğine katılacak` : ''}.` : r[1] }; }
  if (/asker|ordu|seferber/.test(m) && /topla|al|kur|artir|egit|seferber/.test(m)) { const n = o.topla(b, sayi ? (sayi >= 1000 && !/bin/.test(m) ? sayi / 1000 : sayi) : 20); return { m: n ? `${n.toFixed(0)} bin asker eğitime alındı.` : 'Asker toplanamadı: para ya da insan gücü yetersiz.' }; }
  if (/vergi/.test(m) && sayi) { o.C[b].vergi = Math.max(5, Math.min(60, sayi)); return { m: `Vergi oranı %${o.C[b].vergi}.` }; }
  if (/yatirim|fabrika|sanayi|altyapi/.test(m)) { const p = sayi || o.C[b].para * .3; return { m: o.yatirim(b, p) ? `Sanayiye ${p.toFixed(1)} milyar $ yatırıldı.` : 'Hazinede yeterli para yok.' }; }
  return null;
}
const TUR = ['iliski', 'istikrar', 'para', 'ekonomi', 'ordu', 'savas', 'ittifak', 'ittifak_boz', 'ambargo', 'birlesme'];
const SEMA = { type: 'object', additionalProperties: false, required: ['anlatim', 'etkiler'], properties: { anlatim: { type: 'string' }, etkiler: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['tur', 'ulke', 'hedef', 'deger'], properties: { tur: { type: 'string', enum: TUR }, ulke: { type: 'string' }, hedef: { type: 'string' }, deger: { type: 'number' } } } } } };
function istem(o, yazi) {
  const B = o.C[o.ben], il = o.C.filter(c => c.parca && c.usta < 0 && c.i !== o.ben).map(c => [c, Math.abs(o.iliski(o.ben, c.i)) + (o.savas(o.ben, c.i) ? 200 : 0) + c.gsyh / 300]).sort((a, b) => b[1] - a[1]).slice(0, 45).map(([c]) => `${c.k} ${c.ad}: ilişki ${Math.round(o.iliski(o.ben, c.i))}, ordu ${Math.round(c.ordu)} bin${o.savas(o.ben, c.i) ? ', SAVAŞTA' : o.muttefik(o.ben, c.i) ? ', müttefik' : ''}`).join('\n');
  return `Kurgusal bir alternatif tarih strateji oyununun hakemisin. Oyuncu bir ülkeyi yönetiyor ve serbest bir emir yazdı. Emrin gerçekçi sonucunu belirle: güçlü ve makul hamleler işe yarar, abartılı istekler kısmen ya da tamamen başarısız olur, diğer ülkeler tepki verir. Gerçek kişilerin adını kullanma.

Tarih: ${o.tarih().toISOString().slice(0, 10)}
Oyuncu: ${B.k} ${B.ad}, ordu ${Math.round(B.ordu)} bin, hazine ${B.para.toFixed(1)} milyar $, GSYH ${Math.round(B.gsyh)} milyar $, istikrar ${Math.round(B.istikrar)}/100
Ülkeler:
${il}
Son olaylar:
${o.gunluk.slice(-10).map(g => '- ' + g.metin).join('\n')}

Oyuncunun emri: ${JSON.stringify(yazi.slice(0, 600))}

Üslup: Makul emirde ciddi haber dili kullan. Emir saçma, imkânsız ya da çok abartılıysa (bugünkü teknolojiyle olmayacak silahlar gibi) iş başarısız olur ve haberi sokak ağzıyla, dalga geçerek yaz; hafif argo serbest. Alay konusu yönetimin kararı olsun, bir halk, din ya da köken olmasın. Örnek: "Amerika antimadde bombasına 50 milyar doları gömdü. Bilim insanları 'aga bu bugünkü teknolojiyle olmaz' deyip dağıldı, ortada bomba yok fatura var. Komşular günlerdir bununla dalga geçiyor." Örneği aynen kopyalama, her seferinde yeni bir espri bul.
Emirde harcanacak miktar yazıyorsa oyuncunun ülkesine o kadar eksi "para" etkisi ver ve miktarı haberde söyle; hazine yetmiyorsa hazinedeki kadarı gider, bunu da haberde söyle. Miktar yoksa makul bir bedeli sen seç.
"anlatim": Türkçe, en fazla 3 cümle, ne olduğu. "etkiler": en fazla 6 etki, ülkeler 3 harfli kodla. Türler: iliski (ulke ile hedef arası, -40..40), istikrar (-15..15), para (milyar $, + ya da -), ekonomi (GSYH yüzdesi, -3..3), ordu (yüzde, -15..15), savas (ulke hedefe savaş açar, yalnız emir bunu açıkça doğuruyorsa), ittifak, ittifak_boz, ambargo, birlesme (oyuncu ülkeyi kendisine katılmaya ikna etmeye çalışıyorsa: ulke ikna edilen, deger 0..15 ne kadar ikna edici olduğu; birleşme hemen olmaz, destek birikir ve referandum yapılır, haberde birleşti deme). Kullanılmayan alan için hedef "" ve deger 0. Toprak değişimi verme.`;
}
export function etkiUygula(o, r) {
  const f = (v, a) => Math.max(-a, Math.min(a, +v || 0)); let n = 0; if (typeof r?.anlatim !== 'string' || !Array.isArray(r.etkiler)) throw new Error('Yanıt anlaşılamadı.');
  for (const e of r.etkiler.slice(0, 6)) { const i = o.ix.get(e.ulke), j = o.ix.get(e.hedef), C = o.C[i]; if (!C || !C.parca) continue; const iki = j !== undefined && o.C[j].parca && o.efendi(i) !== o.efendi(j), ben = [i, j].some(x => x !== undefined && o.efendi(x) === o.ben); n++;
    if (e.tur === 'iliski' && iki) o.iliskiEkle(i, j, f(e.deger, 40)); else if (e.tur === 'istikrar') C.istikrar = Math.max(5, Math.min(100, C.istikrar + f(e.deger, 15))); else if (e.tur === 'para') { const v = +e.deger || 0; C.para += v < 0 && i === o.ben ? -Math.min(-v, Math.max(0, C.para)) : f(v, C.gsyh * .01); } /* oyuncu kendi hazinesini batırabilir, eksiye düşmez */ else if (e.tur === 'ekonomi') C.buyume += f(e.deger, 3) / 300; else if (e.tur === 'ordu') C.ordu *= 1 + f(e.deger, 15) / 100; else if (e.tur === 'savas' && iki && ben) o.savasAc(i, j); else if (e.tur === 'ittifak' && iki && o.iliski(i, j) > 25 && !o.savas(i, j)) o.ittifakKur(i, j); else if (e.tur === 'ittifak_boz' && iki) o.ittifakBoz(o.efendi(i), o.efendi(j)); else if (e.tur === 'ambargo' && iki && !o.ambargo.has(i * 4096 + j)) o.ambargoDegis(i, j); else if (e.tur === 'birlesme' && o.efendi(i) === i && i !== o.ben) o.birlikEkle(o.ben, i, Math.max(0, f(e.deger, 15)), 20); else n--; }
  o.yaz(r.anlatim.slice(0, 600), 'zeka', [o.ben]); return n;
}
// sayfa Claude içinde açıksa oyuncunun kendi hesabı kullanılır; geç gelen yanıt sonraki emirde yakalanır
let ornek = null, soz; const ornekAl = () => { if (ornek || !globalThis.claude?.use) return Promise.resolve(ornek); soz ??= globalThis.claude.use('sample').then(s => { ornek = s; if (!s) soz = null; return s; }, () => { soz = null; return null; }); return Promise.race([soz, new Promise(r => setTimeout(r, 8000, null))]); };
const HATA = { not_granted: 'Claude izni verilmedi. İzin verirsen serbest emirler çalışır.', rate_limited: 'Claude kullanım sınırına takıldın, biraz sonra dene.' };
export const anahtar = { al() { try { return localStorage.getItem('ao-anahtar') || ''; } catch { return ''; } }, yaz(v) { try { v ? localStorage.setItem('ao-anahtar', v) : localStorage.removeItem('ao-anahtar'); } catch {} } };
export const zekaVar = async () => !!(await ornekAl()) || !!anahtar.al();
/** Claude'a sorar, şemaya uyan nesne döner; hiçbir bağlantı yoksa null */
export async function claudeSor(metin, sema) {
  const s = await ornekAl(); if (s) { try { return await s.json(metin + '\nYalnızca şu şemaya uyan JSON döndür: ' + JSON.stringify(sema), { cache: false }); } catch (e) { throw new Error(HATA[e?.code] || 'Claude yanıt vermedi, bir daha dene.'); } }
  const k = anahtar.al(); if (!k) return null;
  const { default: Anthropic } = await import('https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.22.0/+esm'); const c = new Anthropic({ apiKey: k, dangerouslyAllowBrowser: true }); // anahtar oyuncunun kendisinindir ve yalnız bu cihazda durur
  let r; try { r = await c.beta.messages.create({ model: 'claude-opus-5-6', max_tokens: 16000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default', output_config: { effort: 'low', format: { type: 'json_schema', schema: sema } }, messages: [{ role: 'user', content: metin }] }); }
  catch (e) { if (e instanceof Anthropic.AuthenticationError) throw new Error('API anahtarı geçersiz.'); if (e instanceof Anthropic.RateLimitError) throw new Error('Kullanım sınırına takıldın, biraz sonra dene.'); if (e instanceof Anthropic.APIConnectionError) throw new Error('İnternet bağlantısı yok.'); throw new Error('Yapay zekâ yanıt vermedi.'); }
  if (r.stop_reason !== 'end_turn') throw new Error('Yapay zekâ yanıt vermedi.'); return JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join(''));
}
export async function zeka(o, yazi) {
  const r = await claudeSor(istem(o, yazi), SEMA); if (!r) throw new Error(globalThis.claude ? 'Bu emri anlayamadım, Claude bağlantısı da kurulamadı. Biraz sonra yeniden dene.' : 'Bu emri anlayamadım. Serbest emirler için Ayarlar bölümünden yapay zekâyı aç.');
  return etkiUygula(o, r);
}
