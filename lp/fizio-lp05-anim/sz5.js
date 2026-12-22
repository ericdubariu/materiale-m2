// Scenele Fiziologie LP 5: electroencefalografia. Desene în cod (Canvas 2D), pe negru, contur alb, culori pure.
// Fiecare scenă întoarce { home, anchors, draw(g, t, b) } (tools/GHID_motor_nivele.md). Fundalul negru îl pune motorul.
export const W = 1000, H = 934;
export const HOME = { x: 500, y: 467, z: 1 };
import { cul } from '../../comun/tema.js';
// culorile vin din tema comună (comun/tema.css); aici sunt doar numele lor
export const P = {
  bg: '#000000', ink: '#FFFFFF', dim: '#8A8A8A', line: '#FFFFFF',
  get blue() { return cul('albastru'); }, get green() { return cul('verde'); }, get yellow() { return cul('galben'); },
  get orange() { return cul('portocaliu'); }, get violet() { return cul('violet'); }, get pink() { return cul('roz'); },
  pos: '#FF3B30', get neg() { return cul('albastru'); }, // convenția din figurile LP-ului: + roșu, − albastru
  skin: '#FFC9A3', bone: '#FFFFFF', get csf() { return cul('albastru'); }, get cortex() { return cul('roz'); },
};
// ritmurile au aceeași culoare în tot deck-ul
export const RC = { get beta() { return P.blue; }, get alpha() { return P.green; }, get alpha1() { return P.green; }, get theta() { return P.yellow; }, get delta() { return P.violet; }, get gamma() { return P.pink; }, get path() { return P.orange; }, flat: '#FFFFFF' };
const colOf = (c) => (!c ? null : c === 'alb' ? P.ink : c[0] === '#' ? c : cul(c));

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const RED = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU = Math.PI * 2;
const shown = (b, k) => b.i < 0 || b.i >= k;
const act = (b, k) => b.i < 0 || b.i === k;
const al = (b, k, lo = 0.5) => (act(b, k) ? 1 : lo);
const prog = (b, k, f = 0.7) => (b.i < 0 || b.i > k ? 1 : b.i < k ? 0 : RED ? 1 : ease(clamp(b.bt / (b.bd * f))));

function bg() { /* fundalul îl pune motorul comun */ }
function txt(g, s, x, y, size = 24, col = P.ink, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a);
  g.font = `${o.w || 700} ${size}px Inter, system-ui, sans-serif`; g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; g.fillStyle = col;
  String(s).split('\n').forEach((ln, k, A) => g.fillText(ln, x, y + (k - (A.length - 1) / 2) * size * 1.2)); g.restore();
}
function path(g, pts, w, col, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
  if (o.dash) g.setLineDash(o.dash); g.beginPath(); pts.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); g.restore();
}
function arrow(g, x0, y0, x1, y1, col = P.ink, w = 6, a = 1) {
  if (a <= 0.01) return; const an = Math.atan2(y1 - y0, x1 - x0), h = w * 2.6;
  g.save(); g.globalAlpha *= clamp(a); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - Math.cos(an) * h * 0.8, y1 - Math.sin(an) * h * 0.8); g.stroke();
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - Math.cos(an - 0.45) * h, y1 - Math.sin(an - 0.45) * h); g.lineTo(x1 - Math.cos(an + 0.45) * h, y1 - Math.sin(an + 0.45) * h); g.closePath(); g.fill(); g.restore();
}
function box(g, x, y, w, h, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a); g.beginPath(); g.roundRect(x, y, w, h, o.r ?? 18);
  if (o.fill) { g.fillStyle = o.fill; g.fill(); } g.strokeStyle = o.stroke || P.ink; g.lineWidth = o.lw || 4; if (o.dash) g.setLineDash(o.dash); g.stroke(); g.restore();
}
function disc(g, x, y, r, fill, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a); g.beginPath(); g.arc(x, y, Math.max(0.5, r), 0, TAU);
  if (fill) { g.fillStyle = fill; g.fill(); } if ((o.lw ?? 4) > 0) { g.strokeStyle = o.stroke || P.ink; g.lineWidth = o.lw ?? 4; g.stroke(); } g.restore();
}
function sign(g, x, y, s, a = 1) { disc(g, x, y, 17, s === '+' ? P.pos : P.neg, { lw: 3, a }); txt(g, s === '+' ? '+' : '−', x, y + 1, 26, P.ink, { a, w: 800 }); }
function pill(g, x, y, s, col, o = {}) {
  g.save(); g.font = `700 ${o.size || 20}px Inter, system-ui, sans-serif`; const w = Math.max(o.min || 0, g.measureText(String(s).split('\n').sort((a, b) => b.length - a.length)[0]).width + 34); g.restore();
  const h = (o.size || 20) * 1.25 * String(s).split('\n').length + 18;
  box(g, x - w / 2, y - h / 2, w, h, { fill: P.bg, stroke: col, lw: 4, r: 14, a: o.a }); txt(g, s, x, y + 1, o.size || 20, col, { a: o.a });
}

/* ---------- semnalul EEG desenat (formă schematică, cu frecvența și amplitudinea din LP) ---------- */
const gs = (t, c, w) => Math.exp(-((t - c) * (t - c)) / (2 * w * w));
const wig = (t, s) => 3 * Math.sin(TAU * 17.3 * t + s) + 2 * Math.sin(TAU * 29.1 * t + 2 * s);
export function sig(kind, t) { // t în secunde → µV
  switch (kind) {
    case 'beta': return 3.5 * Math.sin(TAU * 20 * t) + 1.5 * Math.sin(TAU * 27 * t + 1);
    case 'alpha': return 46 * (0.3 + 0.7 * Math.pow(Math.abs(Math.sin(Math.PI * (t + 0.35) / 1.7)), 1.3)) * Math.sin(TAU * 10 * t);
    case 'alpha1': return 40 * Math.sin(TAU * 10 * t); // alfa regulat, pentru numărat
    case 'theta': return 24 * Math.sin(TAU * 6 * t) + 5 * Math.sin(TAU * 13 * t + 1);
    case 'delta': return 80 * Math.sin(TAU * 2 * t) + 10 * Math.sin(TAU * 5 * t + 0.6);
    case 'gamma': return 7 * Math.sin(TAU * 40 * t);
    case 'awake': case 'rem': return 5 * Math.sin(TAU * 19 * t) + 4 * Math.sin(TAU * 31 * t + 1) + 3 * Math.sin(TAU * 9 * t + 2);
    case 'n3': return sig('delta', t);
    case 'n1': return 20 * Math.sin(TAU * 5.5 * t) + 4 * Math.sin(TAU * 12 * t);
    case 'n2': return 16 * Math.sin(TAU * 5 * t) + 30 * gs(t, 1.25, 0.28) * Math.sin(TAU * 13 * t) + 95 * gs(t, 2.62, 0.07) - 110 * gs(t, 2.82, 0.1);
    case 'f2': return 40 * Math.sin(TAU * 2 * t);
    case 'f4': return 40 * Math.sin(TAU * 4 * t);
    case 'f16': return 40 * Math.sin(TAU * 16 * t);
    case 'fsum': return sig('f2', t) + sig('f4', t) + sig('f16', t);
    case 'sw4': return t < 1.2 || t > 3.24 ? 9 * Math.sin(TAU * 10 * t) + wig(t, 6) : sig('sw', t - 1.2);
    case 'flat': return 0;
    case 'spike': return wig(t, 1) * 2 + 120 * (gs(t, 0.9, 0.012) + gs(t, 1.9, 0.012) + gs(t, 2.55, 0.012));
    case 'sharp': return wig(t, 2) * 2 + 105 * (gs(t, 0.8, 0.045) + gs(t, 2.1, 0.045));
    case 'sw': { const u = ((t % 0.34) + 0.34) % 0.34; return 125 * gs(u, 0.05, 0.012) - 70 * gs(u, 0.2, 0.06); } // complex vârf-undă, repetat
    case 'sw1': return wig(t, 3) * 2 + 120 * gs(t, 1.4, 0.014) - 75 * gs(t, 1.58, 0.07);
    case 'poly': return wig(t, 4) * 2 + 60 * gs(t, 1.5, 0.22) * Math.sin(TAU * 22 * t);
    case 'polysw': return wig(t, 5) * 2 + 60 * gs(t, 1.3, 0.16) * Math.sin(TAU * 22 * t) - 85 * gs(t, 1.85, 0.12);
    default: return 0;
  }
}
// o bandă de traseu: fn(t) → µV; x0..x0+w = t0..t0+secs; h = înălțimea pentru ±uv
function strip(g, fn, x0, y0, w, secs, uv, hh, col, o = {}) {
  const n = Math.round(w / 0.6), u = o.u ?? 1; g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a);
  g.strokeStyle = col; g.lineWidth = o.lw || 3.5; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
  for (let k = 0; k <= n * u; k++) { const t = (o.t0 || 0) + (k / n) * secs, y = y0 - clamp(fn(t) / uv, -1.15, 1.15) * hh; k ? g.lineTo(x0 + (k / n) * w, y) : g.moveTo(x0 + (k / n) * w, y); }
  g.stroke(); g.restore();
}
function bars(g, x, y, pxs, pxuv, a = 1) { // etalonul: 1 s și 50 µV, ca în figura din LP
  path(g, [[x, y], [x + pxs, y]], 4, P.ink, { a }); path(g, [[x, y - 6], [x, y + 6]], 4, P.ink, { a }); path(g, [[x + pxs, y - 6], [x + pxs, y + 6]], 4, P.ink, { a });
  txt(g, '1 s', x + pxs / 2, y + 20, 17, P.ink, { a });
  const bx = x + pxs + 60; path(g, [[bx, y], [bx, y - 50 * pxuv]], 4, P.ink, { a }); path(g, [[bx - 6, y], [bx + 6, y]], 4, P.ink, { a }); path(g, [[bx - 6, y - 50 * pxuv], [bx + 6, y - 50 * pxuv]], 4, P.ink, { a });
  txt(g, '50 µV', bx + 12, y - 25 * pxuv, 17, P.ink, { a, al: 'left' });
}

/* ---------- 1. benzi de traseu (ritmuri, somn, tipare patologice, stații) ---------- */
// sceneOpts: { rows: [{ k, lab, sub, col, uv }], secs, uv, map: [[rânduri pentru punctul 0], …], count: { row, n }, bars }
export function rows({ spec }) {
  const o = spec.sceneOpts || {}, R = o.rows || [], secs = o.secs || 3, n = R.length;
  const top = 70, bot = o.bars === false ? 880 : 820, rh = (bot - top) / n, x0 = o.x0 || 250, w = 930 - x0;
  const map = o.map || R.map((_, k) => [k]);
  const yc = (k) => top + rh * (k + 0.5), hh = Math.min(rh * 0.36, 78);
  return {
    home: HOME,
    anchors: o.anch || map.map((m) => [x0 - 214, yc(m[0]) - Math.min(rh * 0.3, 40)]),
    draw(g, t, b) {
      bg(g);
      R.forEach((r, k) => {
        const m = map[b.i], on = b.i < 0 || !m || m.includes(k), a = on ? 1 : 0.5, uv = r.uv || o.uv || 110, col = colOf(r.col) || RC[r.k] || P.ink;
        box(g, x0 - 16, yc(k) - rh * 0.44, w + 32, rh * 0.88, { stroke: on ? P.ink : P.dim, lw: 3, a: on ? 1 : 0.7 });
        if (r.lab) txt(g, r.lab, x0 - 40, yc(k) - (r.sub ? 13 : 0), r.size || 24, col, { al: 'right', a });
        if (r.sub) txt(g, r.sub, x0 - 40, yc(k) + 17, 16, P.ink, { al: 'right', a, w: 500 });
        strip(g, (tt) => sig(r.k, tt), x0, yc(k), w, secs, uv, hh, col, { a, t0: r.t0 || 0 });
        (r.tags || []).forEach(([tt, s, dy]) => { const X = x0 + (tt / secs) * w; txt(g, s, X, yc(k) + (dy || -hh - 14), 16, P.ink, { a }); });
      });
      if (o.count) { // numărarea ciclurilor într-o secundă
        const k = o.count.row, a = prog(b, o.count.at ?? 0), pxs = w / secs, xa = x0 + (o.count.from || 0.5) * pxs;
        path(g, [[xa, yc(k) - hh - 34], [xa, yc(k) + hh + 14]], 3, P.ink, { dash: [8, 7], a }); path(g, [[xa + pxs, yc(k) - hh - 34], [xa + pxs, yc(k) + hh + 14]], 3, P.ink, { dash: [8, 7], a });
        txt(g, '1 secundă', xa + pxs / 2, yc(k) - hh - 46, 18, P.ink, { a });
        for (let c = 0; c < o.count.n; c++) if (a * o.count.n > c) txt(g, String(c + 1), xa + (c + 0.25) * (pxs / o.count.n), yc(k) - hh - 14, 17, P.yellow);
      }
      if (o.bars !== false) bars(g, x0, 878, w / secs, hh / (o.uv || 110));
    },
  };
}

/* ---------- 2. traseul deck-ului / liste de opriri ---------- */
// sceneOpts: { stops: [[titlu, sub]], title }
export function stops({ spec }) {
  const o = spec.sceneOpts || {}, S = o.stops || [], n = S.length, y = (k) => 150 + k * (680 / Math.max(1, n - 1 || 1));
  const Y = (k) => (n === 1 ? 467 : y(k));
  return {
    home: HOME, anchors: S.map((_, k) => [150, Y(k) - 46]),
    draw(g, t, b) {
      bg(g); if (o.title) txt(g, o.title, 500, 60, 24, P.ink);
      path(g, [[210, Y(0)], [210, Y(n - 1)]], 6, P.ink);
      S.forEach((s, k) => {
        const a = al(b, k), col = [P.blue, P.green, P.yellow, P.violet, P.pink, P.orange][k % 6];
        disc(g, 210, Y(k), 26, act(b, k) ? col : P.bg, { stroke: col, lw: 6, a }); txt(g, String(k + 1), 210, Y(k) + 1, 24, act(b, k) ? P.bg : col, { a, w: 800 });
        txt(g, s[0], 270, Y(k) - (s[1] ? 15 : 0), 28, col, { al: 'left', a }); if (s[1]) txt(g, s[1], 270, Y(k) + 20, 19, P.ink, { al: 'left', a, w: 500 });
      });
    },
  };
}

/* ---------- neuronul piramidal (desen comun materiei) ---------- */
// vârful dendritei apicale sus, soma (triunghi) jos, axonul în jos
function pyr(g, x, y, s = 1, o = {}) {
  const col = o.col || P.yellow, a = o.a ?? 1; g.save(); g.globalAlpha *= a;
  const top = y - 300 * s, soma = y, ax = y + 150 * s;
  path(g, [[x, soma + 40 * s], [x, ax]], 7 * s, col); // axonul
  path(g, [[x, soma - 30 * s], [x, top]], 16 * s, P.ink); path(g, [[x, soma - 30 * s], [x, top]], 9 * s, col); // dendrita apicală
  [[-1, 0.86], [1, 0.72], [-1, 0.55], [1, 0.4]].forEach(([d, f]) => { const yy = soma - 300 * s * f; path(g, [[x, yy], [x + d * 58 * s, yy - 40 * s]], 11 * s, P.ink); path(g, [[x, yy], [x + d * 58 * s, yy - 40 * s]], 6 * s, col); });
  [[-1], [1]].forEach(([d]) => { path(g, [[x + d * 38 * s, soma + 34 * s], [x + d * 96 * s, soma + 62 * s]], 11 * s, P.ink); path(g, [[x + d * 38 * s, soma + 34 * s], [x + d * 96 * s, soma + 62 * s]], 6 * s, col); }); // dendritele bazale
  g.beginPath(); g.moveTo(x, soma - 52 * s); g.lineTo(x + 50 * s, soma + 44 * s); g.lineTo(x - 50 * s, soma + 44 * s); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 5 * s; g.lineJoin = 'round'; g.stroke();
  disc(g, x, soma + 8 * s, 15 * s, P.bg, { lw: 3 * s }); // nucleul
  g.restore();
}
function synapse(g, x, y, dir, col, a = 1) { // buton sinaptic care vine din lateral
  path(g, [[x + dir * 120, y - 30], [x + dir * 34, y]], 6, col, { a }); disc(g, x + dir * 26, y, 13, col, { lw: 3, a });
}
function flow(g, pts, t, col, n = 5, a = 1) { // sarcini care curg pe un traseu închis sau deschis
  if (a <= 0.01) return; let L = 0; const seg = []; for (let k = 1; k < pts.length; k++) { const d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); seg.push(d); L += d; }
  for (let c = 0; c < n; c++) { let u = (((RED ? 0.5 : t * 0.22) + c / n) % 1) * L, k = 0; while (k < seg.length - 1 && u > seg[k]) { u -= seg[k]; k++; } const f = seg[k] ? u / seg[k] : 0; disc(g, pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f, 9, col, { lw: 2.5, a }); }
}

/* ---------- 3. sink și source: circuitul local de curent (animat) ---------- */
export function loop() {
  const x = 430, y = 600, dy = y - 215; // sinapsa excitatorie pe dendrita apicală
  const inP = [[640, dy - 30], [470, dy - 4]], insideP = [[x, dy + 10], [x, y + 10]], outP = [[x + 44, y + 30], [640, y + 60]], retP = [[660, y + 40], [720, y - 150], [660, dy - 10]];
  return {
    home: HOME, anchors: [[560, dy - 78], [x - 90, (dy + y) / 2], [560, y + 108], [880, y - 250]],
    draw(g, t, b) {
      bg(g); pyr(g, x, y, 1.15); synapse(g, x - 4, dy, -1, P.green);
      txt(g, 'sinapsă\nexcitatorie', 190, dy - 52, 19, P.green);
      txt(g, 'extracelular', 850, 70, 19, P.ink, { w: 500 }); txt(g, 'intracelular', x, 895, 19, P.ink, { w: 500 });
      if (shown(b, 0)) { arrow(g, inP[0][0], inP[0][1], inP[1][0], inP[1][1], P.pos, 7, al(b, 0)); flow(g, inP, t, P.pos, 3, al(b, 0)); pill(g, 690, dy - 62, 'sink activ', P.neg, { a: al(b, 0), size: 22 }); }
      if (shown(b, 1)) { arrow(g, insideP[0][0] - 30, insideP[0][1] + 30, insideP[1][0] - 30, insideP[1][1] - 70, P.pos, 6, al(b, 1)); flow(g, insideP, t, P.pos, 4, al(b, 1)); }
      if (shown(b, 2)) { arrow(g, outP[0][0], outP[0][1], outP[1][0], outP[1][1], P.pos, 7, al(b, 2)); flow(g, outP, t, P.pos, 3, al(b, 2)); pill(g, 700, y + 104, 'source pasiv', P.pos, { a: al(b, 2), size: 22 }); }
      if (shown(b, 3)) { const a = al(b, 3); path(g, retP, 5, P.ink, { dash: [12, 9], a }); arrow(g, 700, dy + 60, 664, dy - 6, P.ink, 5, a); flow(g, retP, t, P.ink, 4, a); txt(g, 'curent\nde retur', 815, y - 160, 20, P.ink, { a }); sign(g, 560, dy + 34, '-', a); sign(g, 560, y - 10, '+', a); }
    },
  };
}

/* ---------- 4. dipolul neuronal: excitație pe dendrită vs inhibiție pe somă (static) ---------- */
// sceneOpts.mode: 'both' (implicit) sau 'station' (un neuron cu sinapsă excitatorie + electrozii A, B, C, fără etichete)
export function dipole({ spec }) {
  const o = spec.sceneOpts || {}, st = o.mode === 'station';
  if (st) return { home: HOME, anchors: [], draw(g) {
    bg(g); pyr(g, 420, 600, 1.15); synapse(g, 416, 385, -1, P.green); txt(g, 'sinapsă\nexcitatorie', 180, 332, 19, P.green);
    [['A', 640, 330], ['B', 640, 640], ['C', 800, 485]].forEach(([n, x, y]) => { disc(g, x, y, 22, P.bg, { lw: 5 }); txt(g, n, x, y + 1, 24, P.ink, { w: 800 }); });
    path(g, [[640, 352], [640, 618]], 3, P.dim, { dash: [8, 8] }); path(g, [[662, 485], [778, 485]], 3, P.dim, { dash: [8, 8] });
    txt(g, 'electrozi de înregistrare', 720, 250, 19, P.ink, { w: 500 });
  } };
  const one = (g, x, kind, b) => {
    const y = 600, dy = 400; pyr(g, x, y, 0.95, { a: 1 });
    if (kind === 'exc') { synapse(g, x - 4, dy, -1, P.green, al(b, 0)); if (shown(b, 0)) { pill(g, x + 132, dy - 4, 'sink activ', P.neg, { a: al(b, 0), size: 18 }); pill(g, x + 140, y + 4, 'source pasiv', P.pos, { a: al(b, 0), size: 18 }); } txt(g, 'excitație\npe dendrită', x, 110, 22, P.green); }
    else { synapse(g, x + 6, y + 6, 1, P.orange, al(b, 1)); if (shown(b, 1)) { pill(g, x - 140, y + 4, 'source activ', P.pos, { a: al(b, 1), size: 18 }); pill(g, x - 132, dy - 4, 'sink pasiv', P.neg, { a: al(b, 1), size: 18 }); } txt(g, 'inhibiție\npe somă', x, 110, 22, P.orange); }
    if (shown(b, 2)) { const a = al(b, 2), sx = kind === 'exc' ? x - 86 : x + 86; sign(g, sx, dy, '-', a); sign(g, sx, y, '+', a); }
  };
  return {
    home: HOME, anchors: [[110, 190], [900, 190], [500, 300], [548, 500]],
    draw(g, t, b) {
      bg(g); one(g, 250, 'exc', b); one(g, 750, 'inh', b);
      if (shown(b, 3)) { const a = al(b, 3); sign(g, 500, 400, '-', a); sign(g, 500, 600, '+', a); arrow(g, 500, 428, 500, 572, P.ink, 7, a); txt(g, 'vectorul\ndipolului', 500, 690, 19, P.ink, { a }); }
      txt(g, 'în mod tipic: negativ la dendrite, pozitiv la somă', 500, 868, 20, P.ink, { w: 500 });
    },
  };
}

/* ---------- 5. polaritatea după poziția electrodului + sumarea vectorială (static) ---------- */
export function elec() {
  const cx = 500, cy = 330;
  const E = [[250, 150, 'negativ', P.neg], [750, 150, 'pozitiv', P.pos], [500, 110, 'nul', P.ink]];
  return {
    home: HOME, anchors: [[170, 120], [830, 120], [560, 70], [500, 600]],
    draw(g, t, b) {
      bg(g);
      [3, 2, 1].forEach((r) => { g.save(); g.globalAlpha = 0.16; disc(g, cx - 110, cy, r * 62, P.neg, { lw: 0 }); disc(g, cx + 110, cy, r * 62, P.pos, { lw: 0 }); g.restore(); });
      path(g, [[cx, 90], [cx, 540]], 3, P.ink, { dash: [9, 8] }); sign(g, cx - 110, cy, '-'); sign(g, cx + 110, cy, '+'); arrow(g, cx - 84, cy, cx + 84, cy, P.ink, 6);
      E.forEach(([x, y, s, col], k) => { const a = al(b, k); if (!shown(b, k)) return; disc(g, x, y, 20, P.bg, { lw: 5, a }); path(g, [[x, y + 20], [x, y + 62]], 4, P.ink, { a }); pill(g, x, y - 52, s, col, { a, size: 21 }); });
      if (shown(b, 3)) { const a = al(b, 3), y = 720;
        box(g, 60, 610, 410, 250, { a, lw: 3 }); box(g, 530, 610, 410, 250, { a, lw: 3 });
        [150, 220, 290].forEach((x) => arrow(g, x, y + 60, x, y - 50, P.yellow, 7, a)); arrow(g, 390, y + 90, 390, y - 80, P.ink, 11, a); txt(g, 'paraleli, sincroni:\nse însumează', 265, 835, 18, P.ink, { a });
        arrow(g, 640, y, 720, y, P.yellow, 7, a); arrow(g, 830, y, 750, y, P.yellow, 7, a); arrow(g, 735, y - 80, 735, y - 15, P.yellow, 7, a); arrow(g, 735, y + 80, 735, y + 15, P.yellow, 7, a); txt(g, 'orientări opuse:\nse compensează', 735, 835, 18, P.ink, { a });
      }
    },
  };
}

/* ---------- 6. de la scoarță la electrod: straturile capului și neuronii piramidali paraleli (static) ---------- */
// sceneOpts.mode: 'what' | 'why'
export function scalp({ spec }) {
  const why = (spec.sceneOpts || {}).mode === 'why';
  const L = [['scalp', 190, P.skin], ['craniu', 250, P.bone], ['LCR', 300, P.csf]];
  return {
    home: HOME, anchors: why ? [[150, 470], [500, 400], [860, 640], [580, 250]] : [[500, 95], [150, 250], [500, 560], [860, 720]],
    draw(g, t, b) {
      bg(g);
      L.forEach(([n, y, col]) => { g.save(); g.fillStyle = col; g.globalAlpha = 0.9; g.fillRect(40, y, 920, 44); g.restore(); path(g, [[40, y], [960, y]], 3, P.ink); txt(g, n, 70, y + 23, 18, P.bg, { al: 'left', w: 800 }); });
      path(g, [[40, 344], [960, 344]], 4, P.ink); txt(g, 'scoarța cerebrală', 70, 372, 18, P.cortex, { al: 'left' });
      box(g, 440, 130, 120, 58, { fill: P.bg, lw: 5, r: 12 }); path(g, [[500, 130], [500, 60]], 5, P.ink); txt(g, 'electrod', 500, 160, 18, P.ink);
      [200, 320, 440, 560, 680, 800].forEach((x, k) => pyr(g, x, 690, 0.62, { a: !why || act(b, 0) || act(b, 1) ? 1 : 0.4 }));
      if (why) {
        if (shown(b, 1)) [200, 320, 440, 560, 680, 800].forEach((x) => arrow(g, x + 34, 520, x + 34, 660, P.ink, 5, al(b, 1)));
        if (shown(b, 2)) { [[120, 800, 0.6], [900, 790, 2.2], [500, 850, 4]].forEach(([x, y, r]) => { const a = al(b, 2); disc(g, x, y, 15, P.violet, { lw: 3, a }); for (let d = 0; d < 5; d++) path(g, [[x, y], [x + Math.cos(r + d * 1.26) * 44, y + Math.sin(r + d * 1.26) * 44]], 5, P.violet, { a }); }); txt(g, 'celule fără orientare:\nnu contribuie', 720, 880, 17, P.ink, { a: al(b, 2), w: 500 }); }
        if (shown(b, 3)) { arrow(g, 500, 330, 500, 200, P.yellow, 10, al(b, 3)); txt(g, 'conducție de volum', 660, 100, 19, P.ink, { a: al(b, 3) }); }
      } else {
        if (shown(b, 2)) { box(g, 150, 400, 700, 190, { stroke: P.yellow, lw: 4, dash: [12, 9], a: al(b, 2) }); txt(g, 'activitatea postsinaptică\na neuronilor piramidali', 420, 878, 20, P.yellow, { a: al(b, 2) }); }
        if (shown(b, 3)) { g.save(); g.globalAlpha = al(b, 3); g.setLineDash([10, 8]); g.strokeStyle = P.ink; g.lineWidth = 4; g.beginPath(); g.ellipse(800, 640, 62, 150, 0, 0, TAU); g.stroke(); g.restore(); txt(g, 'nu un singur neuron', 800, 820, 18, P.ink, { a: al(b, 3), w: 500 }); }
      }
    },
  };
}

/* ---------- 7. potențialul de membrană: PPSE, PPSI, potențial de acțiune (static) ---------- */
export function vm() {
  const x0 = 110, w = 800, yb = 620, X = (u) => x0 + u * w;
  const f = (u) => 46 * gs(u, 0.16, 0.035) - 40 * gs(u, 0.42, 0.04) + 400 * gs(u, 0.74, 0.014) - 46 * gs(u, 0.79, 0.03);
  return {
    home: HOME, anchors: [[X(0.16), 520], [X(0.42), 720], [X(0.74), 170], [X(0.92), 470]],
    draw(g, t, b) {
      bg(g); path(g, [[x0, 140], [x0, 780], [x0 + w + 30, 780]], 4, P.ink); txt(g, 'potențial\nde membrană', 70, 100, 18, P.ink, { al: 'left', w: 500 }); txt(g, 'timp', 900, 812, 18, P.ink, { w: 500 });
      path(g, [[x0, 530], [x0 + w, 530]], 3, P.ink, { dash: [10, 9] }); txt(g, 'pragul de excitare', X(0.5), 506, 17, P.ink, { w: 500 });
      const pts = []; for (let k = 0; k <= 400; k++) pts.push([X(k / 400), yb - f(k / 400)]); path(g, pts, 5, P.ink);
      [[0.16, 46, P.green, 'PPSE', -1], [0.42, -40, P.orange, 'PPSI', 1], [0.74, 400, P.blue, 'potențial\nde acțiune', -1]].forEach(([u, hgt, col, s, d], k) => {
        if (!shown(b, k)) return; const a = al(b, k), seg = pts.filter((p) => Math.abs(p[0] - X(u)) < (k === 2 ? 58 : 70)); path(g, seg, 7, col, { a });
        txt(g, s, X(u) + (k === 2 ? 96 : 0), yb - hgt + d * (k === 2 ? -160 : 36) + (k === 2 ? 0 : 0), 21, col, { a });
      });
    },
  };
}

/* ---------- 8. ochi închiși → deschiși → închiși: reacția ritmului alfa (animat) ---------- */
function eye(g, x, y, open, a = 1) {
  g.save(); g.globalAlpha *= a; g.strokeStyle = P.ink; g.lineWidth = 6; g.lineCap = 'round';
  if (open) { g.beginPath(); g.moveTo(x - 46, y); g.quadraticCurveTo(x, y - 40, x + 46, y); g.quadraticCurveTo(x, y + 40, x - 46, y); g.fillStyle = P.bg; g.fill(); g.stroke(); disc(g, x, y, 15, P.blue, { lw: 3 }); disc(g, x, y, 6, P.bg, { lw: 0 }); }
  else { g.beginPath(); g.moveTo(x - 46, y - 6); g.quadraticCurveTo(x, y + 30, x + 46, y - 6); g.stroke(); [-28, 0, 28].forEach((d) => { g.beginPath(); g.moveTo(x + d, y + 14 - Math.abs(d) * 0.25); g.lineTo(x + d * 1.25, y + 30 - Math.abs(d) * 0.25); g.stroke(); }); }
  g.restore();
}
export function eyes() {
  const x0 = 70, w = 860, yc = 520, seg = w / 3;
  return {
    home: HOME, anchors: [[x0 + seg * 0.5, 190], [x0 + seg * 1.5, 190], [x0 + seg * 2.5, 190]],
    draw(g, t, b) {
      bg(g); box(g, x0 - 14, 370, w + 28, 300, { lw: 3 });
      [0, 1, 2].forEach((k) => {
        if (!shown(b, k)) return; const open = k === 1, u = prog(b, k, 0.8), a = al(b, k, 0.45);
        eye(g, x0 + seg * (k + 0.5), 270, open, a); txt(g, open ? 'ochi deschiși' : 'ochi închiși', x0 + seg * (k + 0.5), 340, 20, P.ink, { a });
        strip(g, (tt) => sig(open ? 'beta' : 'alpha', tt), x0 + seg * k, yc, seg, 2, 110, 95, open ? RC.beta : RC.alpha, { u, a, t0: k * 2.1 });
        if (k) path(g, [[x0 + seg * k, 380], [x0 + seg * k, 660]], 3, P.ink, { dash: [8, 8] });
      });
      txt(g, 'ritm alfa', x0 + seg * 0.5, 720, 22, RC.alpha, { a: shown(b, 0) ? 1 : 0 }); txt(g, 'alfa dispare', x0 + seg * 1.5, 720, 22, RC.beta, { a: shown(b, 1) ? 1 : 0 }); txt(g, 'alfa revine', x0 + seg * 2.5, 720, 22, RC.alpha, { a: shown(b, 2) ? 1 : 0 });
      bars(g, 380, 840, seg / 2, 95 / 110);
    },
  };
}

/* ---------- 9. asincron vs sincron: de la unități modulare la traseu (animat) ---------- */
export function sync() {
  const U = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) U.push([200 + c * 100, 150 + r * 92, (r * 7 + c) * 2.399]);
  return {
    home: HOME, anchors: [[110, 150], [110, 242], [500, 800]],
    draw(g, t, b) {
      bg(g); const syn = b.i >= 1 || b.i < 0, T = RED ? 0.3 : t;
      U.forEach(([x, y, ph]) => { const v = syn ? 0.5 + 0.5 * Math.sin(TAU * 0.55 * T) : 0.5 + 0.5 * Math.sin(TAU * 1.9 * T + ph); disc(g, x, y, 30, P.bg, { lw: 4 }); g.save(); g.globalAlpha = 0.15 + 0.85 * v; disc(g, x, y, 22, syn ? RC.delta : RC.beta, { lw: 0 }); g.restore(); });
      txt(g, syn ? 'unitățile se activează deodată: sincron' : 'unitățile se activează pe rând: asincron', 500, 420, 22, syn ? RC.delta : RC.beta);
      box(g, 80, 470, 840, 250, { lw: 3 });
      strip(g, (tt) => sig(syn ? 'delta' : 'awake', tt + (RED ? 0 : T * 0.6)), 100, 595, 800, 3, 110, 95, syn ? RC.delta : RC.beta);
      txt(g, syn ? 'unde lente, amplitudine mare' : 'ritm rapid, amplitudine mică', 500, 750, 21, P.ink, { w: 500 });
      if (shown(b, 2)) { const a = al(b, 2); path(g, [[120, 850], [880, 850]], 6, P.ink, { a }); [[120, '30 Hz'], [500, '13 Hz'], [750, '4–5 Hz'], [880, '0']].forEach(([x, s]) => { path(g, [[x, 838], [x, 862]], 4, P.ink, { a }); txt(g, s, x, 885, 17, P.ink, { a }); }); g.save(); g.globalAlpha = a * 0.9; g.fillStyle = RC.delta; g.fillRect(750, 842, 130, 16); g.restore(); txt(g, 'conștiența se pierde', 815, 815, 18, RC.delta, { a }); }
    },
  };
}

/* ---------- 10. capul văzut de sus: sistemul 10–20 și montajul BIOPAC (static) ---------- */
// sceneOpts.mode: '1020' | 'biopac'
function headTop(g, cx, cy, r, a = 1) {
  g.save(); g.globalAlpha *= a; disc(g, cx - r - 8, cy, 22, P.skin, { lw: 4 }); disc(g, cx + r + 8, cy, 22, P.skin, { lw: 4 });
  g.beginPath(); g.moveTo(cx - 24, cy - r + 6); g.lineTo(cx, cy - r - 34); g.lineTo(cx + 24, cy - r + 6); g.closePath(); g.fillStyle = P.skin; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 4; g.stroke();
  disc(g, cx, cy, r, P.bg, { lw: 6 }); g.restore();
}
export function head({ spec }) {
  const mode = (spec.sceneOpts || {}).mode || '1020', cx = 430, cy = 480, r = 290;
  const Rw = [['Fp', -0.8, [-0.3, 0.3]], ['F', -0.4, [-0.72, -0.36, 0, 0.36, 0.72]], ['C', 0, [-0.8, -0.4, 0, 0.4, 0.8]], ['P', 0.4, [-0.72, -0.36, 0, 0.36, 0.72]], ['O', 0.8, [-0.3, 0.3]]];
  if (mode === 'biopac') return {
    home: HOME, anchors: [[cx + 80, cy - 160], [cx + 200, cy + 180], [680, 200], [680, 540]],
    draw(g, t, b) {
      bg(g); headTop(g, cx - 60, cy, 250);
      const e1 = [cx + 40, cy - 110], e2 = [cx + 60, cy + 40], gnd = [cx + 150, cy + 120];
      if (shown(b, 0)) { [e1, e2].forEach((e) => disc(g, e[0], e[1], 18, P.green, { lw: 4, a: al(b, 0) })); txt(g, '2 electrozi,\naceeași parte', cx - 110, cy - 40, 19, P.green, { a: al(b, 0) }); }
      if (shown(b, 1)) { disc(g, gnd[0], gnd[1], 18, P.ink, { lw: 4, a: al(b, 1) }); txt(g, 'împământare\n(mastoidă)', gnd[0] - 130, gnd[1] + 6, 18, P.ink, { a: al(b, 1) }); }
      if (shown(b, 2)) { const a = al(b, 2); [e1, e2, gnd].forEach((e) => path(g, [e, [720, 260]], 4, P.ink, { a })); box(g, 700, 215, 230, 90, { fill: P.bg, a }); txt(g, 'MP36/35 · CH 1\ncablul SS2L', 815, 260, 19, P.ink, { a }); }
      if (shown(b, 3)) { const a = al(b, 3); arrow(g, 815, 310, 815, 380, P.ink, 5, a); [['CH 40 · alfa', RC.alpha], ['CH 41 · beta', RC.beta], ['CH 42 · delta', RC.delta], ['CH 43 · teta', RC.theta]].forEach(([s, col], k) => { box(g, 700, 395 + k * 88, 230, 72, { fill: P.bg, stroke: col, a }); txt(g, s, 815, 431 + k * 88, 20, col, { a }); }); }
    },
  };
  return {
    home: HOME, anchors: [[cx, cy - 20], [cx + 120, cy - r + 40], [cx - r + 40, cy + 10], [840, 330]],
    draw(g, t, b) {
      bg(g); headTop(g, cx, cy, r); txt(g, 'nazion', cx, cy - r - 52, 18, P.ink, { w: 500 }); txt(g, 'inion', cx, cy + r + 26, 18, P.ink, { w: 500 });
      const a0 = al(b, 0), pt = (row, u) => [cx + u * r * Math.sqrt(Math.max(0, 1 - row * row)) * 1.02, cy + row * r];
      path(g, [[cx, cy - r], [cx, cy + r]], 3, P.ink, { a: 0.5 * a0, dash: [8, 8] }); path(g, [[cx - r, cy], [cx + r, cy]], 3, P.ink, { a: 0.5 * a0, dash: [8, 8] });
      Rw.forEach(([n, row, us]) => us.forEach((u) => { const p = pt(row, u); disc(g, p[0], p[1], 13, P.yellow, { lw: 3, a: a0 }); }));
      if (shown(b, 1)) { const a = al(b, 1); ['10%', '20%', '20%', '20%', '20%', '10%'].forEach((s, k) => txt(g, s, cx + 44, cy - r + [0.1, 0.4, 0.8, 1.2, 1.6, 1.9][k] * r, 16, P.ink, { a, w: 500 })); }
      if (shown(b, 2)) { const a = al(b, 2); Rw.forEach(([n, row]) => txt(g, n, cx - r * Math.sqrt(Math.max(0, 1 - row * row)) - (row ? 44 : 70), cy + row * r + (row ? 0 : 44), 22, P.yellow, { a })); [-0.8, 0.8].forEach((u) => txt(g, 'T', pt(0, u)[0], cy - 34, 22, P.yellow, { a })); }
      if (shown(b, 3)) { const a = al(b, 3), A = pt(-0.4, 0.36), B = pt(0, 0.4), Cc = pt(0.4, 0.36), ear = [cx + r + 8, cy];
        box(g, 770, 190, 200, 76, { fill: P.bg, stroke: P.blue, a }); txt(g, 'bipolar', 870, 228, 21, P.blue, { a }); path(g, [A, [770, 215]], 4, P.blue, { a }); path(g, [B, [770, 245]], 4, P.blue, { a });
        box(g, 770, 640, 200, 76, { fill: P.bg, stroke: P.pink, a }); txt(g, 'unipolar', 870, 678, 21, P.pink, { a }); path(g, [Cc, [770, 665]], 4, P.pink, { a }); path(g, [ear, [770, 695]], 4, P.pink, { a, dash: [9, 7] });
        txt(g, 'electrod\nindiferent', ear[0] + 70, ear[1] - 52, 16, P.ink, { a, w: 500 });
      }
    },
  };
}

/* ---------- 11. hipnograma: organizarea ciclică a somnului (static) ---------- */
export function hypno() {
  const x0 = 170, w = 760, y0 = 190, sh = 130, X = (h) => x0 + (h / 7.5) * w, Y = (s) => y0 + s * sh; // 0 treaz, 1 N1, 2 N2, 3 N3
  const S = [[0, 0], [0.15, 1], [0.3, 2], [0.5, 3], [1.3, 2], [1.5, 'R', 0.15], [1.65, 2], [1.9, 3], [2.7, 2], [3.0, 'R', 0.25], [3.25, 2], [3.6, 3], [4.0, 2], [4.5, 'R', 0.4], [4.9, 2], [5.6, 1], [5.8, 'R', 0.55], [6.35, 2], [6.7, 1], [6.8, 'R', 0.5], [7.3, 0]];
  return {
    home: HOME, anchors: [[X(0.9), Y(3) + 46], [X(6.0), Y(1) - 70], [X(3.1), Y(1) - 70], [X(7.3), Y(0) - 46]],
    draw(g, t, b) {
      bg(g); ['treaz', 'N1', 'N2', 'N3'].forEach((s, k) => { txt(g, s, x0 - 30, Y(k), 22, k === 3 ? RC.delta : P.ink, { al: 'right' }); path(g, [[x0, Y(k)], [x0 + w, Y(k)]], 2, P.dim, { dash: [5, 9] }); });
      path(g, [[x0, Y(3) + 60], [x0 + w, Y(3) + 60]], 4, P.ink); for (let h = 1; h <= 7; h++) { path(g, [[X(h), Y(3) + 52], [X(h), Y(3) + 68]], 4, P.ink); txt(g, String(h), X(h), Y(3) + 90, 18, P.ink, { w: 500 }); } txt(g, 'timp (ore)', x0 + w / 2, Y(3) + 126, 18, P.ink, { w: 500 });
      const pts = []; let lvl = 0;
      S.forEach(([h, s]) => { const yy = s === 'R' ? Y(1) : Y(s); pts.push([X(h), Y(lvl)], [X(h), yy]); lvl = s === 'R' ? 1 : s; }); pts.push([X(7.5), Y(lvl)]);
      path(g, pts, 5, P.ink);
      S.filter((e) => e[1] === 'R').forEach(([h, , d]) => path(g, [[X(h), Y(1) - 12], [X(h + d), Y(1) - 12]], 14, P.pink, { a: al(b, 1, 0.5) }));
      if (shown(b, 0)) { box(g, X(0.4), Y(3) - 26, X(2.8) - X(0.4), 52, { stroke: RC.delta, lw: 4, dash: [10, 8], a: al(b, 0) }); txt(g, 'somn profund:\nprima parte a nopții', X(1.6), Y(3) + 190, 19, RC.delta, { a: al(b, 0) }); }
      if (shown(b, 1)) txt(g, 'REM: tot mai lung\nspre dimineață', X(5.9), Y(3) + 190, 19, P.pink, { a: al(b, 1) });
    },
  };
}

/* ---------- 12. debut focal vs generalizat (static) ---------- */
export function ilae() {
  const hd = (g, cx, cy, a) => { headTop(g, cx, cy, 150, a); path(g, [[cx, cy - 150], [cx, cy + 150]], 3, P.ink, { dash: [8, 8], a: a * 0.6 }); };
  return {
    home: HOME, anchors: [[250, 130], [750, 130], [535, 698], [275, 840]],
    draw(g, t, b) {
      bg(g);
      { const a = al(b, 0); hd(g, 250, 330, a); g.save(); g.globalAlpha = a; disc(g, 310, 290, 44, P.orange, { lw: 4 }); g.restore(); arrow(g, 300, 345, 270, 410, P.orange, 5, a * 0.9); arrow(g, 262, 300, 205, 300, P.orange, 5, a * 0.9); txt(g, 'debut focal', 250, 560, 24, P.orange, { a }); txt(g, 'o regiune dintr-o emisferă', 250, 596, 18, P.ink, { a, w: 500 }); }
      { const a = shown(b, 1) ? al(b, 1) : 0.25; hd(g, 750, 330, a); g.save(); g.globalAlpha = a * 0.85; g.beginPath(); g.arc(750, 330, 138, 0, TAU); g.fillStyle = P.orange; g.fill(); g.restore(); path(g, [[750, 180], [750, 480]], 3, P.bg, { dash: [8, 8], a }); txt(g, 'debut generalizat', 750, 560, 24, P.orange, { a }); txt(g, 'ambele emisfere, de la debut', 750, 596, 18, P.ink, { a, w: 500 }); }
      if (shown(b, 2)) { const a = al(b, 2); box(g, 560, 650, 380, 96, { a, lw: 3 }); txt(g, 'motorii · non-motorii (absențe)', 750, 698, 19, P.ink, { a }); arrow(g, 750, 612, 750, 646, P.ink, 4, a); }
      if (shown(b, 3)) { const a = al(b, 3); box(g, 300, 800, 400, 80, { a, lw: 3, dash: [10, 8] }); txt(g, 'debut necunoscut', 500, 840, 21, P.ink, { a }); }
    },
  };
}

/* ---------- 13. cele patru condiții de înregistrare din LP (static) ---------- */
export function conds() {
  const Cd = [[270, 250, 'relaxat,\nochi închiși', 'control', false], [730, 250, 'calcul mental,\nochi închiși', '20 s', false], [270, 610, 'după hiperventilație,\nochi închiși', '2 minute', false], [730, 610, 'relaxat,\nochi deschiși', '', true]];
  return {
    home: HOME, anchors: Cd.map(([x, y]) => [x - 170, y - 130]),
    draw(g, t, b) {
      bg(g);
      Cd.forEach(([x, y, s, sub, open], k) => { const a = al(b, k), col = [P.green, P.blue, P.orange, P.yellow][k]; box(g, x - 200, y - 150, 400, 300, { stroke: col, lw: 5, a }); eye(g, x, y - 76, open, a); txt(g, s, x, y + 16, 23, col, { a }); if (sub) txt(g, sub, x, y + 96, 20, P.ink, { a, w: 500 }); });
      txt(g, 'urmărești: nivelul ritmului alfa față de control', 500, 850, 21, P.ink, { w: 500 });
    },
  };
}

export const SCENES = { rows, stops, loop, dipole, elec, scalp, vm, eyes, sync, head, hypno, ilae, conds };
