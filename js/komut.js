// Yazı yardımcıları ve Claude bağlantısı
export const sade = s => s.toLocaleLowerCase('tr').replace(/['’`]/g, ' ').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9., ]/g, ' ').replace(/\s+/g, ' ').trim();
export const TAKMA = { USA: ['abd', 'amerika', 'amerikali', 'amerikan'], GBR: ['ingiltere', 'britanya', 'ingiliz'], ARE: ['bae'], KOR: ['guney kore'], PRK: ['kuzey kore'], ZAF: ['guney afrika'], CZE: ['cekya'], NLD: ['hollanda'], SAU: ['suudi', 'suudi arabistan'], BIH: ['bosna'], CYN: ['kktc', 'kuzey kibris'], CYP: ['guney kibris', 'kibris', 'rum kesimi'], MKD: ['makedonya'], CHN: ['cin', 'cinli'], TWN: ['tayvan'], BLR: ['belarus'], COD: ['kongo'], GRC: ['yunan', 'yunanli'], RUS: ['rus'], DEU: ['alman'], FRA: ['fransiz'], BGR: ['bulgar'], ARM: ['ermeni'], GEO: ['gurcu'], SRB: ['sirp'], JPN: ['japon'], ESP: ['ispanyol'], SYR: ['suriyeli'], IRN: ['iranli'], IRQ: ['iraq', 'irakli'], ISR: ['israilli'], TUR: ['turk'] };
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
