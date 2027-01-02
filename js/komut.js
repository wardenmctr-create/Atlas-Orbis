// Yazı yardımcıları ve Claude bağlantısı
export const sade = s => s.toLocaleLowerCase('tr').replace(/['’`]/g, ' ').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9., ]/g, ' ').replace(/\s+/g, ' ').trim();
export const TAKMA = { USA: ['abd', 'amerika', 'amerikali', 'amerikan'], GBR: ['ingiltere', 'britanya', 'ingiliz'], ARE: ['bae'], KOR: ['guney kore'], PRK: ['kuzey kore'], ZAF: ['guney afrika'], CZE: ['cekya'], NLD: ['hollanda'], SAU: ['suudi', 'suudi arabistan'], BIH: ['bosna'], CYN: ['kktc', 'kuzey kibris'], CYP: ['guney kibris', 'kibris', 'rum kesimi'], MKD: ['makedonya'], CHN: ['cin', 'cinli'], TWN: ['tayvan'], BLR: ['belarus'], COD: ['kongo'], GRC: ['yunan', 'yunanli'], RUS: ['rus'], DEU: ['alman'], FRA: ['fransiz'], BGR: ['bulgar'], ARM: ['ermeni'], GEO: ['gurcu'], SRB: ['sirp'], JPN: ['japon'], ESP: ['ispanyol'], SYR: ['suriyeli'], IRN: ['iranli'], IRQ: ['iraq', 'irakli'], ISR: ['israilli'], TUR: ['turk'] };
// sayfa Claude içinde açıksa oyuncunun kendi hesabı kullanılır; geç gelen yanıt sonraki emirde yakalanır
let ornek = null, soz; const ornekAl = (sure = 8000) => { if (ornek || !globalThis.claude?.use) return Promise.resolve(ornek); soz ??= globalThis.claude.use('sample').then(s => { ornek = s; if (!s) soz = null; return s; }, () => { soz = null; return null; }); return Promise.race([soz, new Promise(r => setTimeout(r, sure, null))]); };
const HATA = { not_granted: 'Claude izni verilmedi. Sayfayı yenileyip izin verirsen çalışır.', rate_limited: 'Claude kullanım sınırın şu an dolu.', sampling_disabled: 'Bu hesapta Claude kullanımı kapalı.', session_expired: 'Claude oturumun kapanmış, yeniden giriş yap.', refused: 'Claude bu isteği geri çevirdi.', upstream_error: 'Claude tarafında geçici bir aksaklık var.', empty_completion: 'Claude boş cevap döndürdü.', anahtar: 'API anahtarı geçersiz.', internet: 'İnternet bağlantısı yok.' };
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
export const sonHata = { m: '', yazi: '', kod: '' };
const KALICI = new Set(['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed', 'session_expired', 'anahtar']);
let sus = 0; // sınır doluyken ya da izin yokken her mesajda yeniden sorup bekletmeyelim
const hata = (kod, ayr = '') => { sonHata.kod = kod; sonHata.yazi = HATA[kod] || `Claude'a ulaşılamadı (${kod}).`; sonHata.m = `${kod}${ayr ? ': ' + ayr : ''}`; sus = Date.now() + (KALICI.has(kod) ? 1800e3 : kod === 'rate_limited' ? 120e3 : 0); const e = new Error(sonHata.yazi); e.kod = kod; return e; }, iyi = t => { sonHata.m = sonHata.yazi = sonHata.kod = ''; sus = 0; return t; };
export const yenidenDene = () => { sus = 0; };
/** yarıda kesilen yazının tam biten kısmı */
const tamKisim = t => { t = (t || '').trim(); const n = Math.max(...['.', '!', '?', '…', '}'].map(x => t.lastIndexOf(x))); return n > 12 ? t.slice(0, n + 1) : ''; };
async function sayfadan(s, metin, akan) {
  let e1; for (const ek of [{}, { modelTier: 'default' }]) { // ilk deneme platformun seçtiği modelle; geçici aksaklıkta bir kez daha, sonra oyun kendi aklıyla sürer
    try { const r = await s(metin, { cache: false, ...(akan && { onText: q => akan(q.text) }), ...ek }), t = typeof r === 'string' ? r : r?.text || ''; if (t.trim()) return iyi(t); e1 = { code: 'empty_completion' }; }
    catch (e) { e1 = e || {}; if (e1.code !== 'refused') { const t = tamKisim(e1.text); if (t) { iyi(); return t; } } if (KALICI.has(e1.code) || ['rate_limited', 'cancelled', 'invalid_request', 'prompt_too_large'].includes(e1.code)) break; } }
  throw hata(e1?.code || 'bilinmiyor', String(e1?.message || '').slice(0, 220));
}
async function anahtarla(k, metin, sema, derin) {
  const { default: Anthropic } = await import('https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.22.0/+esm').catch(() => { throw hata('internet'); }); const c = new Anthropic({ apiKey: k, dangerouslyAllowBrowser: true }); // anahtar oyuncunun kendisinindir ve yalnız bu cihazda durur
  let r; try { r = await c.beta.messages.create({ model: 'claude-opus-5-6', max_tokens: 16000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default', output_config: { effort: derin ? 'medium' : 'low', ...(sema && { format: { type: 'json_schema', schema: sema } }) }, messages: [{ role: 'user', content: metin }] }); }
  catch (e) { throw hata(e instanceof Anthropic.AuthenticationError ? 'anahtar' : e instanceof Anthropic.RateLimitError ? 'rate_limited' : e instanceof Anthropic.APIConnectionError ? 'internet' : 'upstream_error', String(e?.message || '').slice(0, 220)); }
  if (r.stop_reason === 'refusal') throw hata('refused'); const t = r.content.filter(b => b.type === 'text').map(b => b.text).join(''), y = r.stop_reason === 'end_turn' ? t : tamKisim(t); if (!y.trim()) throw hata('empty_completion', r.stop_reason || ''); return iyi(y);
}
const sor = async (metin, sema, derin, akan) => { if (cag.not) metin = cag.not + '\n\n' + metin; const s = await ornekAl(25000); if (s) return sayfadan(s, sema ? metin + '\nYalnızca şu şemaya uyan JSON döndür, başka hiçbir şey yazma: ' + JSON.stringify(sema) : metin, akan); const k = anahtar.al(); return k ? anahtarla(k, metin, sema, derin) : null; };
/** bağlantıyı dener, sonucu olduğu gibi söyler */
export async function dene() { const t = performance.now(); sus = 0; try { const r = await sor('Yalnızca "hazırım" yaz.', null, 0); return r ? `Çalışıyor, ${((performance.now() - t) / 1000).toFixed(1)} saniyede cevap geldi.` : globalThis.claude ? 'Claude bu sayfaya yanıt vermiyor. Sayfayı yenileyip yeniden dene.' : 'Claude bağlı değil.'; } catch (e) { return `${e.message} Ayrıntı: ${sonHata.m}`; } }
/** Claude'a sorar, şemaya uyan nesne döner; hiçbir bağlantı yoksa null. JSON yerine düz yazı gelirse { duz } */
export async function claudeSor(metin, sema, derin = 1) { const t = await sor(metin, sema, derin); if (t === null) return null; const r = ayikla(t); if (r && typeof r === 'object') return r; sonHata.m = 'bozuk cevap: ' + t.slice(0, 200); return { duz: t.trim() }; }
/** oyuncuyu bekletmeyen sorular: Claude veremezse hata yerine null döner, çağıran oyunun kendi aklını kullanır */
export const claudeYokla = async (metin, sema, derin) => { if (Date.now() < sus) return null; try { return await claudeSor(metin, sema, derin); } catch { return null; } };
/** düz yazı ister; akan verilirse yazı geldikçe o ana kadarki bütün metinle çağrılır */
export const claudeMetin = async (metin, akan) => { if (Date.now() < sus) return null; try { return await sor(metin, null, 1, akan); } catch { return null; } };
