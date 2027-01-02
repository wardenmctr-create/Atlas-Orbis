// Atlas Orbis oda sunucusu (Cloudflare Workers + Durable Objects).
// Oyuncular WebSocket ile, oda sahibinin Claude'daki sayfası /mcp bağlayıcısı ile bağlanır. Emirleri sıraya koyar, jeton hesabını tutar.
import { DurableObject } from 'cloudflare:workers';
const J = (v, s = 200) => new Response(JSON.stringify(v), { status: s, headers: { 'content-type': 'application/json' } });
const KISI = 15, YAZI = 600, tam = (v, a, b, y) => Number.isFinite(+v) ? Math.max(a, Math.min(b, Math.round(+v))) : y;
export class Oda extends DurableObject {
  constructor(c, e) { super(c, e); this.bek = new Set(); this.hiz = new Map(); const q = this.q = (s, ...a) => c.storage.sql.exec(s, ...a).toArray();
    q('CREATE TABLE IF NOT EXISTS ayar(k TEXT PRIMARY KEY, v TEXT)'); q('CREATE TABLE IF NOT EXISTS akis(n INTEGER PRIMARY KEY AUTOINCREMENT, v TEXT)');
    q('CREATE TABLE IF NOT EXISTS oyuncu(ad TEXT PRIMARY KEY, gizli TEXT, jeton INTEGER, harcanan INTEGER DEFAULT 0, atildi INTEGER DEFAULT 0)'); q('CREATE TABLE IF NOT EXISTS istek(n INTEGER PRIMARY KEY AUTOINCREMENT, kim TEXT, z TEXT, tur TEXT, yazi TEXT, sohbet TEXT, durum INTEGER DEFAULT 0, UNIQUE(kim, z))'); }
  ayar(k, v) { if (v === undefined) return this.q('SELECT v FROM ayar WHERE k=?', k)[0]?.v; this.q('INSERT OR REPLACE INTO ayar VALUES(?,?)', k, String(v)); }
  uyan() { for (const f of [...this.bek]) f(); }
  yolla(ad, v) { const t = JSON.stringify(v); for (const w of ad === null ? this.ctx.getWebSockets() : this.ctx.getWebSockets(ad)) try { w.send(t); } catch {} }
  ekle(kim, v) { const { n } = this.q('INSERT INTO akis(v) VALUES(?) RETURNING n', JSON.stringify({ kim, ...v }))[0]; this.yolla(null, { n, kim, ...v }); this.uyan(); return n; }
  kisi(ad) { return this.q('SELECT * FROM oyuncu WHERE ad=?', ad)[0]; }
  // --- oda sahibi
  ac(jeton) { if (this.ayar('gizli')) return null; const g = crypto.randomUUID(); this.ayar('gizli', g); this.ayar('jeton', tam(jeton, 0, 999, 10)); return g; }
  async sahip(g, is, a) {
    if (!g || g !== this.ayar('gizli')) return { hata: 'yetki yok' };
    if (is === 'gonder') { let n = 0; for (const v of (a.liste || []).slice(0, 100)) { if (v.t === 'gun' && !this.ayar('basladi')) this.ayar('basladi', 1);
        if (v.t === 'sonuc') { const i = this.q('SELECT * FROM istek WHERE n=?', +v.istek)[0]; if (!i || i.durum) continue; this.q('UPDATE istek SET durum=? WHERE n=?', v.iade ? 2 : 1, i.n); if (v.iade) { this.q('UPDATE oyuncu SET jeton=jeton+1, harcanan=harcanan-1 WHERE ad=?', i.kim); this.yolla(i.kim, { t: 'jeton', jeton: this.kisi(i.kim).jeton, z: i.z, iade: 1 }); continue; } n = this.ekle('sahip', { ...v, kime: i.kim, z: i.z }); continue; }
        n = this.ekle('sahip', v); } return { n }; }
    if (is === 'al') { const bak = () => ({ l: this.q('SELECT n, v FROM akis WHERE n>? ORDER BY n LIMIT 500', +a.sonra || 0).map(x => ({ n: x.n, ...JSON.parse(x.v) })), istek: this.q('SELECT n, kim, tur, yazi, sohbet FROM istek WHERE durum=0 AND n>? ORDER BY n', +a.istekSonra || 0) }); let r = bak();
      if (!r.l.length && !r.istek.length && a.bekle > 0) { await new Promise(c => { let s; const f = () => { clearTimeout(s); this.bek.delete(f); c(); }; this.bek.add(f); s = setTimeout(f, Math.min(a.bekle, 20000)); }); r = bak(); } return r; }
    if (is === 'jeton') { const l = a.kim === '*' ? this.q('SELECT ad FROM oyuncu').map(x => x.ad) : [a.kim]; for (const ad of l) if (this.kisi(ad)) { this.q('UPDATE oyuncu SET jeton=MAX(0,MIN(999,jeton+?)) WHERE ad=?', tam(a.ekle, -999, 999, 0), ad); this.yolla(ad, { t: 'jeton', jeton: this.kisi(ad).jeton }); } return this.durum(); }
    if (is === 'at') { this.q('UPDATE oyuncu SET atildi=1 WHERE ad=?', a.kim); this.yolla(a.kim, { t: 'atildi' }); for (const w of this.ctx.getWebSockets(a.kim)) w.close(4001, 'Oda sahibi seni çıkardı'); return this.durum(); }
    return this.durum();
  }
  durum() { return { basladi: !!this.ayar('basladi'), oyuncular: this.q('SELECT ad, jeton, harcanan, atildi FROM oyuncu ORDER BY harcanan DESC, ad').map(x => ({ ...x, bagli: this.ctx.getWebSockets(x.ad).length > 0 })), hesap: this.q('SELECT kim, tur, yazi, durum FROM istek ORDER BY n DESC LIMIT 60') }; }
  // --- oyuncular
  async fetch(q) {
    if (!this.ayar('gizli')) return J({ hata: 'Böyle bir oda yok.' }, 404); const u = new URL(q.url), ad = (u.searchParams.get('ad') || '').trim().slice(0, 24), g = u.searchParams.get('gizli') || ''; if (!ad || ad === '*' || ad === 'sahip') return J({ hata: 'Bir ad yaz.' }, 400);
    let k = this.kisi(ad); if (k?.atildi) return J({ hata: 'Bu odadan çıkarıldın.' }, 403); if (k && k.gizli !== g) return J({ hata: 'Bu ad alınmış.' }, 409);
    if (!k) { if (this.q('SELECT COUNT(*) AS s FROM oyuncu WHERE atildi=0')[0].s >= KISI) return J({ hata: 'Oda dolu.' }, 403); this.q('INSERT INTO oyuncu(ad, gizli, jeton) VALUES(?,?,?)', ad, crypto.randomUUID(), this.ayar('basladi') ? 0 : +this.ayar('jeton')); k = this.kisi(ad); } // oyun başladıktan sonra girene jetonu oda sahibi verir: ad değiştirip yeni jeton alınamaz
    const [a, b] = Object.values(new WebSocketPair()); this.ctx.acceptWebSocket(b, [ad]); b.serializeAttachment(ad); b.send(JSON.stringify({ t: 'hos', gizli: k.gizli, jeton: k.jeton })); for (const x of this.q('SELECT n, v FROM akis WHERE n>? ORDER BY n', +u.searchParams.get('sonra') || 0)) b.send(JSON.stringify({ n: x.n, ...JSON.parse(x.v) })); return new Response(null, { status: 101, webSocket: a });
  }
  webSocketClose(w, k, r) { try { w.close(k, r); } catch {} }
  webSocketMessage(w, m) {
    const ad = w.deserializeAttachment(), ret = (sebep, z) => w.send(JSON.stringify({ t: 'ret', sebep, z })); if (typeof m !== 'string' || m.length > 20000) return ret('uzun'); const h = this.hiz.get(ad) || [0, 0], s = Date.now(); if (s - h[0] > 5000) { h[0] = s; h[1] = 0; } this.hiz.set(ad, h); if (++h[1] > 25) return ret('hizli');
    let v; try { v = JSON.parse(m); } catch { return; } if (this.kisi(ad)?.atildi) return;
    if (v.t === 'emir' && /^[a-zA-Z]{2,24}$/.test(v.m) && Array.isArray(v.a)) return void this.ekle(ad, { t: 'emir', m: v.m, a: v.a, z: v.z });
    if (v.t !== 'yapay' || !['serbest', 'sohbet'].includes(v.tur)) return; const yazi = String(v.yazi ?? '').trim(), z = String(v.z ?? '').slice(0, 40); if (!yazi || !z) return; if (yazi.length > YAZI) return ret('uzun', z);
    if (this.q('SELECT 1 FROM istek WHERE kim=? AND z=?', ad, z).length) return; // aynı mesaj yeniden geldi, ikinci kez jeton gitmez
    if (this.q('SELECT 1 FROM istek WHERE kim=? AND durum=0', ad).length) return ret('bekle', z); const k = this.kisi(ad); if (k.jeton < 1) return ret('jeton', z);
    this.q('UPDATE oyuncu SET jeton=jeton-1, harcanan=harcanan+1 WHERE ad=?', ad); this.q('INSERT INTO istek(kim, z, tur, yazi, sohbet) VALUES(?,?,?,?,?)', ad, z, v.tur, yazi, JSON.stringify(v.sohbet ?? null).slice(0, 8000)); w.send(JSON.stringify({ t: 'jeton', jeton: k.jeton - 1, z })); this.uyan(); // yazıyı yalnız oda sahibi görür
  }
}
const s = { type: 'string' }, i = { type: 'integer' }, A = (name, description, p = {}, r = []) => ({ name, description, inputSchema: { type: 'object', properties: name === 'oda_ac' ? p : { kod: s, gizli: s, ...p }, required: name === 'oda_ac' ? r : ['kod', 'gizli', ...r] } });
const ARAC = [A('oda_ac', 'Yeni oda açar. jeton: her oyuncunun başlangıç jetonu', { jeton: i }), A('oda_gonder', 'Günleri ve yapay zekâ sonuçlarını yollar', { liste: { type: 'array', items: { type: 'object' } } }, ['liste']), A('oda_al', 'Yeni emirleri ve bekleyen yapay zekâ isteklerini alır', { sonra: i, istekSonra: i, bekle: i }), A('oda_jeton', 'Oyuncuya (ya da * ile herkese) jeton ekler, eksi sayı alır', { kim: s, ekle: i }, ['kim', 'ekle']), A('oda_at', 'Oyuncuyu odadan çıkarır', { kim: s }, ['kim']), A('oda_durum', 'Oyuncular, jetonları ve kimin ne yazdığı')];
const AD = 'KURT KARTAL ASLAN PARS DOGAN SAHIN ATMACA BOZKIR'.split(' ');
export default { async fetch(q, env) {
  const u = new URL(q.url), oda = k => env.ODA.get(env.ODA.idFromName(k)), KOD = /^[A-Z]{3,8}-\d{5}$/;
  if (u.pathname.startsWith('/oda/')) { const k = u.pathname.slice(5).toUpperCase(); if (!KOD.test(k) || q.headers.get('upgrade') !== 'websocket') return J({ hata: 'Böyle bir oda yok.' }, 404); return oda(k).fetch(q); }
  if (u.pathname !== '/mcp') return new Response('Atlas Orbis', { status: u.pathname === '/' ? 200 : 404 }); if (q.method !== 'POST') return new Response(null, { status: 405 });
  let r; try { r = await q.json(); } catch { return J({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON' } }, 400); } if (r.id === undefined) return new Response(null, { status: 202 }); const ok = result => J({ jsonrpc: '2.0', id: r.id, result });
  if (r.method === 'initialize') return ok({ protocolVersion: r.params?.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'atlas-orbis-oda', version: '1' } }); if (r.method === 'ping') return ok({}); if (r.method === 'tools/list') return ok({ tools: ARAC });
  if (r.method === 'tools/call') { const { name, arguments: a = {} } = r.params || {}; let v; if (name === 'oda_ac') { for (let d = 0; d < 5 && !v; d++) { const [x, y] = crypto.getRandomValues(new Uint32Array(2)), kod = `${AD[x % AD.length]}-${10000 + y % 90000}`, gizli = await oda(kod).ac(a.jeton); if (gizli) v = { kod, gizli }; } } else if (ARAC.some(t => t.name === name) && KOD.test(a.kod)) v = await oda(a.kod).sahip(a.gizli, name.slice(4), a); else v = { hata: 'yetki yok' }; return ok({ content: [{ type: 'text', text: JSON.stringify(v) }] }); }
  return J({ jsonrpc: '2.0', id: r.id, error: { code: -32601, message: 'yok' } });
} };
