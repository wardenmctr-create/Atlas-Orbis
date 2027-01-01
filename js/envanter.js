// Envanter ve kayıp raporu: iki ülkenin silahları yan yana, savaşan tarafların kayıpları altta.
import { BIRIM } from './kuvvet.js';
const yak = v => { if (v < 10) return v; const b = 10 ** (Math.floor(Math.log10(v)) - 1); return Math.round(v / b) * b; };
export function rakipler(o) {
  const B = o.ben, l = [...new Set([...o.dusmanlar(B), ...[...o.komsuUlkeler(B).keys()].map(x => o.efendi(x)), ...o.C.filter(c => c.parca && c.usta < 0).sort((a, b) => b.ordu - a.ordu).slice(0, 12).map(c => c.i)])].filter(i => i !== B && o.var(i) && o.C[i].usta < 0);
  return l;
}
export function envanterYaz(o, r, { es, bin, sayi, bayrak, aracResim }) {
  const B = o.ben, L = rakipler(o); if (!L.includes(r)) r = L[0] ?? -1; const a = o.C[B], b = o.C[r], ta = o.toplam(B), tb = b ? o.toplam(r) : {}, net = !b || o.ar(B, 'uydu') || o.muttefik(B, r), y = v => net ? v : yak(v);
  const sat = (ad, x, z, f, im = '') => { const m = Math.max(x, z) || 1; return `<div class="evK"><span class="evS"><b>${f(x)}</b><u style="width:${100 * x / m}%"></u></span><em>${im}${ad}</em><span class="evD"><b>${f(z)}</b><u style="width:${100 * z / m}%"></u></span></div>`; };
  const sec = `<label class="evL">Karşılaştır<select data-env>${L.map(i => `<option value="${i}"${i === r ? ' selected' : ''}>${es(o.C[i].ad)}${o.savas(B, i) ? ' (savaştasın)' : ''}</option>`).join('')}</select></label>`;
  const tablo = b ? `<div class="evB">${bayrak(B)}<b>${es(a.ad)}</b><b>${es(b.ad)}</b>${bayrak(r)}</div>${sat('Asker', a.ordu, y(b.ordu), bin)}${Object.keys(BIRIM).filter(k => ta[k] || tb[k]).map(k => sat(BIRIM[k].ad, ta[k], y(tb[k]), v => sayi(v), aracResim(k, 30))).join('')}${sat('İnsan gücü', a.rezerv, y(b.rezerv), bin)}${net ? '' : `<p class="not">Onların sayıları istihbarat tahminidir.${o.cag ? '' : ' Keşif uyduları araştırması kesin sayıyı gösterir.'}</p>`}` : '<p>Karşılaştıracak ülke yok.</p>';
  const W = o.savaslar.filter(s => o.taraf(B, s)), D = o.savaslar.filter(s => !o.taraf(B, s)).sort((x, z) => z.kayipA + z.kayipB - x.kayipA - x.kayipB).slice(0, 4);
  const yan = (s, t) => { const kv = {}; for (const i of s[t]) for (const k in o.C[i].kyp?.kv || {}) kv[k] = (kv[k] || 0) + o.C[i].kyp.kv[k]; return `<div><div class="evF">${s[t].slice(0, 6).map(i => bayrak(i)).join('')}</div><b class="evO">${bin(s['kayip' + t])}</b><small>asker kaybı</small>${Object.keys(BIRIM).filter(k => kv[k] >= 1).map(k => `<div class="evV">${aracResim(k, 24)}<b>${sayi(kv[k])}</b> ${BIRIM[k].kisa}</div>`).join('') || '<small>Araç kaybı yok</small>'}</div>`; };
  const rapor = s => `<div class="kayit evR"><b>${es(o.C[s.A[0]].ad)} ve ${es(o.C[s.B[0]].ad)}</b> <span class="not">${o.gun - s.g}. gün</span><div class="evI">${yan(s, 'A')}${yan(s, 'B')}</div></div>`;
  return sec + tablo + `<h3>Kayıp raporu</h3>${W.length ? W.map(rapor).join('') : '<p class="not">Savaşta değilsin.</p>'}${D.length ? `<h3>Dünyadaki savaşlar</h3>${D.map(rapor).join('')}` : ''}`;
}
