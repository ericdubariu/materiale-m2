// Fundalul INTERFEȚEI (pagina principală, cifrele, albumul): negru cu stele. Multe pâlpâie încet, fiecare în ritmul ei; unele stau fixe.
// În materiale (deck-uri) fundalul rămâne negru pur: fișierul ăsta nu se încarcă acolo.
const c = document.createElement('canvas');
c.setAttribute('aria-hidden', 'true');
c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;background:#000';
document.body.prepend(c);
const g = c.getContext('2d');
const linistit = matchMedia('(prefers-reduced-motion: reduce)').matches;
let S = [], W = 0, H = 0, dpr = 1;
const rnd = (k, n) => { const x = Math.sin(k * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };
function asaza() {
  dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
  c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
  const n = Math.round(Math.min(260, Math.max(70, (W * H) / 7000)));
  // [x, y, raza, viteza (0 = fixă), faza, strălucirea maximă]
  S = Array.from({ length: n }, (_, k) => [rnd(k, 1) * W, rnd(k, 2) * H, 0.5 + rnd(k, 3) ** 3 * 1.7, rnd(k, 4) < 0.3 ? 0 : 0.2 + rnd(k, 5) * 0.75, rnd(k, 6) * 6.283, 0.45 + rnd(k, 7) * 0.55]);
  deseneaza(performance.now());
}
function deseneaza(t) {
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#fff';
  const s = t / 1000;
  for (const [x, y, r, w, f, m] of S) {
    g.globalAlpha = w ? m * (0.12 + 0.88 * (0.5 + 0.5 * Math.sin(s * w + f)) ** 2) : m * 0.6; // se aprinde, se stinge ușor, se aprinde iar
    g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
  }
}
let ultim = 0;
function bucla(t) { requestAnimationFrame(bucla); if (document.hidden || document.body.classList.contains('viewing') || t - ultim < 60) return; ultim = t; deseneaza(t); }
addEventListener('resize', asaza);
asaza();
if (!linistit) requestAnimationFrame(bucla);
