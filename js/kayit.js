// Kayıt yuvaları: oyunlar sıkıştırılıp cihazın veritabanında saklanır. Yeni oyuna başlayınca eskisi silinmez, buraya kalkar; her yılbaşı da bir kopya alınır.
import { topResim } from './simge.js'; import { CAG0 } from './tarih.js';
const $ = i => document.getElementById(i), EN = 16;
let bag = null;
const ac = () => bag ||= new Promise((r, h) => { let q; try { q = indexedDB.open('atlas-orbis', 1); } catch (e) { return h(e); } q.onupgradeneeded = () => { q.result.createObjectStore('veri'); q.result.createObjectStore('ozet', { keyPath: 'id' }); }; q.onsuccess = () => r(q.result); q.onerror = () => h(q.error); q.onblocked = () => h(Error('kapalı')); }).catch(e => { bag = null; throw e; });
const is = (kip, f) => ac().then(d => new Promise((r, h) => { const t = d.transaction(['veri', 'ozet'], kip), s = f(t.objectStore('veri'), t.objectStore('ozet')); t.oncomplete = () => r(s?.result); t.onerror = t.onabort = () => h(t.error); }));
const cevir = async (b, T) => new Response(b.stream().pipeThrough(T)).arrayBuffer();
export const kayitlar = () => is('readonly', (v, o) => o.getAll()).then(l => l.sort((a, b) => b.z - a.z));
export const kayitSil = id => is('readwrite', (v, o) => { v.delete(id); o.delete(id); });
export async function kayitOku(id) { const b = await is('readonly', v => v.get(id)); if (!b) throw Error('yok'); return JSON.parse(new TextDecoder().decode(await cevir(new Blob([b]), new DecompressionStream('gzip')))); }
/** kaydı yuvaya koyar; aynı kimlikteki kaydın üzerine yazar, en eski kendiliğinden alınanları ayıklar */
export async function kayitKoy(k, { id, ad = '', oto = 0 }) {
  const c = k.C[k.ben], b = await cevir(new Blob([JSON.stringify(k)]), new CompressionStream('gzip')), t = CAG0[k.cag] || [2027, 0, 1], S = { id, ad, oto, ulke: c.ad, resim: topResim(c, 44), tarih: new Date(Date.UTC(t[0], t[1], t[2] + k.gun)).toLocaleDateString('tr', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), z: Date.now(), kb: Math.round(b.byteLength / 1024) };
  await is('readwrite', (v, o) => { v.put(b, id); o.put(S); }); const l = await kayitlar(), f = l.filter(x => x.oto); for (const x of f.slice(l.length > EN ? 2 : 6)) await kayitSil(x.id); return S;
}
const kimlik = k => k.ek?.kid || `${k.cag || 0}-${k.C[k.ben].k}-${k.gun}`;
/** süren oyunu kaldırır; başarısız olursa false döner */
export const arsivle = k => k?.surum === 1 && k.ben >= 0 ? kayitKoy(k, { id: 'oyun-' + kimlik(k), oto: 1, ad: 'Kaldığın yer' }).then(() => true, () => false) : Promise.resolve(true);
/** yılbaşı kopyası: her oyun için son iki yıl */
export const yilKopya = (k, yil) => kayitKoy(k, { id: `yil-${kimlik(k)}-${yil % 2}`, oto: 1, ad: `${yil} yılbaşı` }).catch(() => {});

export function kayitKur({ oyun, es, soru, haber, onay, dur, yukle, simdi }) {
  const satir = s => `<div class="kyt">${s.resim}<span><b>${es(s.ad || s.ulke)}</b><small>${es(s.ad ? s.ulke + ', ' : '')}${es(s.tarih)}<br>${new Date(s.z).toLocaleDateString('tr', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} kaydı</small></span><button type="button" data-ac="${es(s.id)}">Aç</button><button type="button" data-sil="${es(s.id)}" aria-label="${es(s.ad || s.ulke)} kaydını sil"><svg viewBox="0 0 24 24" class="c"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg></button></div>`;
  async function pencere() {
    dur?.(); const o = oyun(), ic = o?.ben >= 0; let l; try { l = await kayitlar(); } catch { return haber('Bu cihaz kayıt yuvalarına izin vermiyor. Dünyanı dosya olarak saklayabilirsin.', 'kriz'); }
    soru(`<h2>Kayıtlar</h2>${ic ? '<label class="gz2">Kayıt adı<input id="kyA" maxlength="40" placeholder="Savaştan önce"></label><button type="button" id="kyK" class="ana">Şu anı sakla</button>' : ''}<div id="kyL">${l.map(satir).join('') || '<p class="not">Henüz kayıt yok. Yeni oyuna başladığında eskisi kendiliğinden buraya kalkar.</p>'}</div>`, [['Kapat', null, '']]); const L = $('kyL');
    if (ic) $('kyK').onclick = async () => { const b = $('kyK'); b.disabled = true; try { await kayitKoy(simdi(), { id: 'el-' + Date.now().toString(36), ad: $('kyA').value.trim() }); L.innerHTML = (await kayitlar()).map(satir).join(''); $('kyA').value = ''; } catch { haber('Kaydedilemedi, cihazda yer kalmamış olabilir.', 'kriz'); } b.disabled = false; };
    L.onclick = async e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.sil) { if (!b.dataset.emin) { b.dataset.emin = 1; b.classList.add('ana'); b.textContent = 'Sil?'; return; } await kayitSil(b.dataset.sil).catch(() => {}); b.closest('.kyt').remove(); return; } b.disabled = true; try { const k = await kayitOku(b.dataset.ac); $('soru').close(); await yukle(k); } catch { haber('Kayıt açılamadı.', 'kriz'); b.disabled = false; } };
  }
  return { pencere };
}
