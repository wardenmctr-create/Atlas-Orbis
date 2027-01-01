// Yazı yardımcıları ve Claude bağlantısı
export const sade = s => s.toLocaleLowerCase('tr').replace(/['’`]/g, ' ').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9., ]/g, ' ').replace(/\s+/g, ' ').trim();
export const TAKMA = { USA: ['abd', 'amerika', 'amerikali', 'amerikan'], GBR: ['ingiltere', 'britanya', 'ingiliz'], ARE: ['bae'], KOR: ['guney kore'], PRK: ['kuzey kore'], ZAF: ['guney afrika'], CZE: ['cekya'], NLD: ['hollanda'], SAU: ['suudi', 'suudi arabistan'], BIH: ['bosna'], CYN: ['kktc', 'kuzey kibris'], CYP: ['guney kibris', 'kibris', 'rum kesimi'], MKD: ['makedonya'], CHN: ['cin', 'cinli'], TWN: ['tayvan'], BLR: ['belarus'], COD: ['kongo'], GRC: ['yunan', 'yunanli'], RUS: ['rus'], DEU: ['alman'], FRA: ['fransiz'], BGR: ['bulgar'], ARM: ['ermeni'], GEO: ['gurcu'], SRB: ['sirp'], JPN: ['japon'], ESP: ['ispanyol'], SYR: ['suriyeli'], IRN: ['iranli'], IRQ: ['iraq', 'irakli'], ISR: ['israilli'], TUR: ['turk'] };
// sayfa Claude içinde açıksa oyuncunun kendi hesabı kullanılır; geç gelen yanıt sonraki emirde yakalanır
let ornek = null, soz; const ornekAl = (sure = 8000) => { if (ornek || !globalThis.claude?.use) return Promise.resolve(ornek); soz ??= globalThis.claude.use('sample').then(s => { ornek = s; if (!s) soz = null; return s; }, () => { soz = null; return null; }); return Promise.race([soz, new Promise(r => setTimeout(r, sure, null))]); };
const HATA = { not_granted: 'Claude izni verilmedi. İzin verirsen serbest emirler çalışır.', rate_limited: 'Claude kullanım sınırına takıldın, biraz sonra dene.', sampling_disabled: 'Bu hesapta Claude kullanımı kapalı.', session_expired: 'Claude oturumun kapanmış, yeniden giriş yap.' };
export const anahtar = { al() { try { return localStorage.getItem('ao-anahtar') || ''; } catch { return ''; } }, yaz(v) { try { v ? localStorage.setItem('ao-anahtar', v) : localStorage.removeItem('ao-anahtar'); } catch {} } };
export const zekaVar = async () => !!(await ornekAl()) || !!anahtar.al();
/** metindeki JSON'u bulur; yarıda kesilmişse son tam parçaya kadar kurtarır */
export function ayikla(t) {
  const a = t.indexOf('{'); if (a < 0) return null; const b = t.lastIndexOf('}'); try { return JSON.parse(t.slice(a, b + 1)); } catch {}
  let yig = [], dize = 0, son = null; for (let i = a; i < t.length; i++) { const h = t[i]; if (dize) { if (h === '\\') i++; else if (h === '"') dize = 0; continue; } if (h === '"') dize = 1; else if (h === '{') yig.push('}'); else if (h === '[') yig.push(']'); else if (h === '}' || h === ']') { yig.pop(); son = [i, [...yig]]; if (!yig.length) break; } }
  if (son) try { return JSON.parse(t.slice(a, son[0] + 1) + son[1].reverse().join('')); } catch {} return null;
}
/** senaryonun çağı; Claude'a giden her isteğin başına eklenir */
export const cag = { not: '', yil: 0 };
export const takma = c => c.tak ? [...c.tak, ...(TAKMA[c.k] || [])] : TAKMA[c.k] || [];
/** son hatanın kodu Ayarlar'da görünür, sorun böyle bulunur */
export const sonHata = { m: '' };
const KALICI = new Set(['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed', 'rate_limited', 'session_expired', 'cancelled']);
async function sayfadan(s, metin) {
  let e1; for (const ek of [{}, { modelTier: 'default' }]) { // ilk deneme platformun kendi seçtiği modelle; olmazsa bir kez daha, sonra oyuncuya bırakılır
    try { const r = await s(metin, { cache: false, ...ek }), t = typeof r === 'string' ? r : r?.text || ''; if (t.trim()) { sonHata.m = ''; return t; } e1 = { code: 'empty_completion' }; } catch (e) { if (e?.text && ayikla(e.text)) { sonHata.m = ''; return e.text; } e1 = e; if (KALICI.has(e?.code)) break; } }
  sonHata.m = `${e1?.code || 'bilinmiyor'}: ${String(e1?.message || '').slice(0, 220)}`; throw new Error(HATA[e1?.code] || `Claude'a ulaşılamadı (${e1?.code || 'bilinmeyen hata'}).`);
}
/** bağlantıyı dener, sonucu olduğu gibi söyler */
export async function dene() { const t = performance.now(); try { const s = await ornekAl(25000); if (s) await sayfadan(s, 'Yalnızca "hazırım" yaz.'); else if (!anahtar.al()) return globalThis.claude ? 'Claude bu sayfaya yanıt vermiyor. Sayfayı yenileyip yeniden dene.' : 'Claude bağlı değil.'; else await claudeSor('cevap alanına hazırım yaz.', { type: 'object', additionalProperties: false, required: ['cevap'], properties: { cevap: { type: 'string' } } }); return `Çalışıyor, ${((performance.now() - t) / 1000).toFixed(1)} saniyede cevap geldi.`; } catch (e) { return e.message + (sonHata.m ? ` Ayrıntı: ${sonHata.m}` : ''); } }
/** Claude'a sorar, şemaya uyan nesne döner; hiçbir bağlantı yoksa null. JSON yerine düz yazı gelirse { duz } */
export async function claudeSor(metin, sema, derin = 1) {
  if (cag.not) metin = cag.not + '\n\n' + metin;
  const s = await ornekAl(25000); if (s) { const t = await sayfadan(s, metin + '\nYalnızca şu şemaya uyan JSON döndür, başka hiçbir şey yazma: ' + JSON.stringify(sema)), r = ayikla(t); if (r && typeof r === 'object') return r; sonHata.m = 'bozuk cevap: ' + t.slice(0, 200); return { duz: t.trim() }; }
  const k = anahtar.al(); if (!k) return null;
  const { default: Anthropic } = await import('https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.22.0/+esm'); const c = new Anthropic({ apiKey: k, dangerouslyAllowBrowser: true }); // anahtar oyuncunun kendisinindir ve yalnız bu cihazda durur
  let r; try { r = await c.beta.messages.create({ model: 'claude-opus-5-6', max_tokens: 16000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default', output_config: { effort: derin ? 'medium' : 'low', format: { type: 'json_schema', schema: sema } }, messages: [{ role: 'user', content: metin }] }); }
  catch (e) { if (e instanceof Anthropic.AuthenticationError) throw new Error('API anahtarı geçersiz.'); if (e instanceof Anthropic.RateLimitError) throw new Error('Kullanım sınırına takıldın, biraz sonra dene.'); if (e instanceof Anthropic.APIConnectionError) throw new Error('İnternet bağlantısı yok.'); throw new Error('Yapay zekâ yanıt vermedi.'); }
  if (r.stop_reason !== 'end_turn') throw new Error('Yapay zekâ yanıt vermedi.'); return JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join(''));
}
