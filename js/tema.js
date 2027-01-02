// Açık, koyu ya da cihazın ayarına uyan görünüm. Arayüz renkleri css değişkenlerinden, harita renkleri buradan gelir.
const cihaz = matchMedia('(prefers-color-scheme:dark)'); let sec = 'acik', dinle = null; try { sec = localStorage.getItem('ao-tema') || 'acik'; } catch {}
export const TEMA = { acik: 'Açık', koyu: 'Koyu', oto: 'Cihaza göre' }, temaAl = () => sec, koyuMu = () => sec === 'koyu' || sec === 'oto' && cihaz.matches;
const uygula = () => { document.documentElement.classList.toggle('koyu', koyuMu()); dinle?.(); };
export const temaYap = v => { if (!TEMA[v]) return; sec = v; try { localStorage.setItem('ao-tema', v); } catch {} uygula(); }, temaDinle = f => { dinle = f; };
/** haritanın renkleri: gece örtüsü, deniz, yazı ve yazının çevresi */
export const hRenk = () => koyuMu() ? { ort: 'rgba(6,18,24,.45)', deniz: '#0B2830', yazi: '#F0F5F3', cevre: '#0A1A20D0' } : { ort: '', deniz: '#0F3A44', yazi: '#12282E', cevre: '' };
cihaz.addEventListener?.('change', () => sec === 'oto' && uygula()); uygula();
