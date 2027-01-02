// Sayı ve tarih yazımını hızlandırır: aynı biçim her seferinde yeniden kurulmaz, bir kez kurulup saklanır (çıktı aynıdır).
const S = new Map(), T = new Map(), eS = Number.prototype.toLocaleString, eT = Date.prototype.toLocaleDateString;
const al = (M, K, d, a) => { const k = a ? d + JSON.stringify(a) : d; let f = M.get(k); if (!f) M.set(k, f = new K(d, a)); return f; };
Number.prototype.toLocaleString = function (d, a) { return typeof d === 'string' ? al(S, Intl.NumberFormat, d, a).format(this) : eS.call(this, d, a); };
Date.prototype.toLocaleDateString = function (d, a) { return typeof d === 'string' && a && (a.day || a.month || a.year || a.weekday) && !isNaN(this) ? al(T, Intl.DateTimeFormat, d, a).format(this) : eT.call(this, d, a); };
