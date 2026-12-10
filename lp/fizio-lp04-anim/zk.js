// Kit Fiziologie (Modulul 2): fundal albastru-noapte, contur gros, text cu contur, trasee desenate „live”, corp schematic.
import { OUT, clamp, lerp, ease, paint, glowRing, arrow, REDUCED } from './kit2d.js';
export { OUT, clamp, lerp, ease, REDUCED };

export const W = 1000, H = 934;
export const cam = (x, y, z) => ({ x, y, z });
export const HOME = cam(500, 467, 1);
export const lbl = (at, html, o = {}) => ({ at, html, ...o });

export const C = {
  cream: '#f2f6ff', dim: '#8796b8', hi: '#ffe36e', key: '#ff6b5e', ok: '#7fe0a0', bad: '#ff7c90',
  blue: '#5b9bff', blueL: '#9ec0ff', blueD: '#2f63c9', teal: '#5fd4c8',
  skin: '#f3c9a5', skinS: '#d79d74', muscle: '#e0646f', muscleS: '#a83a48', tendon: '#f4ead2',
  bone: '#efe6cf', nerveA: '#ffd166', nerveE: '#7fd6ff', cord: '#e9dff7', grey: '#b9a7d8', white: '#f6f1ff',
  inter: '#c792ff', paper: '#f7f3e8', ink: '#22304d', grid: 'rgba(120,150,210,.18)',
  panel: 'rgba(200,220,255,.06)', panelS: 'rgba(190,210,255,.18)',
};

export function bg(g) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#16213d'); gr.addColorStop(1, '#090e1c'); g.fillStyle = gr; g.fillRect(-3000, -3000, 7000, 7000); }
export function panel(g, x, y, w, h, o = {}) { g.save(); if (o.alpha !== undefined) g.globalAlpha *= clamp(o.alpha); g.fillStyle = o.fill || C.panel; g.strokeStyle = o.stroke || C.panelS; g.lineWidth = o.lw || 3; g.beginPath(); g.roundRect(x, y, w, h, o.r ?? 26); g.fill(); g.stroke(); g.restore(); }

// progresul etapei k: înainte = 0, pe punct = animat, după = 1; pe intro (i<0) totul e gata
export function st(b, k, f = 0.65) { if (b.i < 0) return 1; if (b.i > k) return 1; if (b.i < k) return 0; return ease(clamp(b.bt / (b.bd * f))); }
export const on = (b, k) => b.i === k;
export const act = (b, k) => b.i < 0 || b.i === k;
export const dimA = (b, k, lo = 0.35) => (act(b, k) ? 1 : lo);
export const loopT = (t, p) => (REDUCED ? 0.999 : (t % p) / p);
// timp local al punctului k, în secunde (0 dacă punctul n-a început; foarte mare dacă a trecut)
export const T = (b, k) => (b.i < 0 || b.i > k ? 99 : b.i < k ? 0 : b.bt);

export function txt(g, s, x, y, size = 24, col = C.cream, o = {}) {
  g.save(); g.font = `${o.w || 800} ${size}px Inter, "Segoe UI", sans-serif`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
  if (o.alpha !== undefined) g.globalAlpha *= clamp(o.alpha);
  const L = String(s).split('\n');
  L.forEach((ln, i) => { const yy = y + (i - (L.length - 1) / 2) * size * 1.2; if (o.stroke !== false) { g.lineJoin = 'round'; g.strokeStyle = o.sc || OUT; g.lineWidth = size * 0.28; g.strokeText(ln, x, yy); } g.fillStyle = col; g.fillText(ln, x, yy); });
  g.restore();
}
export function pill(g, x, y, w, h, fill, label, o = {}) {
  const p = new Path2D(); p.roundRect(x - w / 2, y - h / 2, w, h, o.r ?? 18);
  g.save(); if (o.alpha !== undefined) g.globalAlpha *= clamp(o.alpha);
  paint(g, p, fill, null, null, [x - w / 2, y - h / 2, w, h], OUT, o.ow ?? 5);
  if (o.glow) { g.shadowColor = C.hi; g.shadowBlur = 24 * o.glow; g.strokeStyle = C.hi; g.lineWidth = 4; g.stroke(p); g.shadowBlur = 0; }
  if (label) txt(g, label, x, y, o.size || 21, o.col || OUT, { stroke: false, w: o.w || 800 });
  g.restore();
}
export function dot(g, x, y, r, col, o = {}) { g.save(); if (o.alpha !== undefined) g.globalAlpha *= clamp(o.alpha); g.fillStyle = col; g.strokeStyle = OUT; g.lineWidth = o.ow ?? 3; g.beginPath(); g.arc(x, y, Math.max(0.5, r), 0, 7); g.fill(); if ((o.ow ?? 3) > 0) g.stroke(); g.restore(); }
export function ell(g, x, y, rx, ry, fill, o = {}) { rx = Math.max(0.5, rx); ry = Math.max(0.5, ry); g.save(); if (o.alpha !== undefined) g.globalAlpha *= clamp(o.alpha); g.beginPath(); g.ellipse(x, y, rx, ry, o.rot || 0, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (o.dash) g.setLineDash(o.dash); if ((o.ow ?? 5) > 0) { if (o.out !== false) { g.strokeStyle = OUT; g.lineWidth = (o.ow ?? 5) + 4; g.stroke(); } g.strokeStyle = o.stroke || OUT; g.lineWidth = o.ow ?? 5; g.stroke(); } g.restore(); }
export function arr(g, x0, y0, x1, y1, col = '#fff', w = 7, a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha *= clamp(a); arrow(g, x0, y0, x1, y1, col, w); g.restore(); }
export function ring(g, x, y, rx, ry, p, rot = 0) { glowRing(g, x, y, rx, ry, rot, p); }

// linie groasă cu contur
export function line(g, pts, w, col, o = {}) {
  if (pts.length < 2) return;
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; if (o.alpha !== undefined) g.globalAlpha *= clamp(o.alpha);
  const P = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); };
  if (o.dash) g.setLineDash(o.dash);
  if (!o.noOut) { g.strokeStyle = OUT; g.lineWidth = w + Math.max(4, w * 0.5); P(); g.stroke(); }
  g.strokeStyle = col; g.lineWidth = w; P(); g.stroke();
  g.restore();
}
// polilinie: punctul aflat la fracțiunea u din lungime + sub-polilinia până acolo
export function polyLen(P) { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; }
export function polyAt(P, u) {
  const L = polyLen(P) * clamp(u); let acc = 0;
  for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (acc + d >= L) { const f = d ? (L - acc) / d : 0; return [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]; } acc += d; }
  return P[P.length - 1];
}
export function polyCut(P, u) {
  const L = polyLen(P) * clamp(u); let acc = 0; const out = [P[0]];
  for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (acc + d >= L) { const f = d ? (L - acc) / d : 0; out.push([lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]); return out; } out.push(P[i]); acc += d; }
  return out;
}
// impuls nervos: o „cometă” galbenă care merge pe traseu
export function comet(g, P, u, col = C.hi, r = 11) {
  if (u <= 0 || u >= 1) return;
  for (let k = 6; k >= 0; k--) { const p = polyAt(P, u - k * 0.012); dot(g, p[0], p[1], r * (1 - k * 0.12), col, { alpha: 1 - k * 0.14, ow: k ? 0 : 3 }); }
}
// grafic: cadru cu axe, pe hârtie milimetrică
export function chart(g, x, y, w, h, o = {}) {
  g.save();
  panel(g, x, y, w, h, { fill: o.fill || 'rgba(247,243,232,.96)', stroke: OUT, lw: 5, r: 18 });
  g.beginPath(); g.roundRect(x, y, w, h, 18); g.clip();
  g.strokeStyle = 'rgba(80,110,170,.16)'; g.lineWidth = 1.5;
  const s = o.grid || 28; for (let xx = x + s; xx < x + w; xx += s) { g.beginPath(); g.moveTo(xx, y); g.lineTo(xx, y + h); g.stroke(); }
  for (let yy = y + s; yy < y + h; yy += s) { g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); }
  g.restore();
}
// traseu desenat pe hârtie (cerneală închisă), până la fracțiunea u
export function trace(g, P, u = 1, col = '#1d3b8f', w = 5) {
  const Q = polyCut(P, u); if (Q.length < 2) return;
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(Q[0][0], Q[0][1]); for (let i = 1; i < Q.length; i++) g.lineTo(Q[i][0], Q[i][1]); g.stroke();
  const e = Q[Q.length - 1]; if (u < 1) dot(g, e[0], e[1], 7, C.key, { ow: 2 });
  g.restore();
}
export function dashed(g, x0, y0, x1, y1, col = '#22304d', w = 3, a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha *= clamp(a); g.strokeStyle = col; g.lineWidth = w; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore(); }
// text pe hârtie (fără contur)
export function ptxt(g, s, x, y, size = 20, col = '#22304d', o = {}) { txt(g, s, x, y, size, col, { ...o, stroke: false }); }
// rupe un text lung pe două rânduri
export function wrap(s, max) { if (s.length <= max) return s; const m = s.length / 2; let best = -1; for (let i = 0; i < s.length; i++) if (s[i] === ' ' && (best < 0 || Math.abs(i - m) < Math.abs(best - m))) best = i; return best < 0 ? s : s.slice(0, best) + '\n' + s.slice(best + 1); }
export function xmark(g, x, y, r, a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha *= clamp(a); g.strokeStyle = OUT; g.lineWidth = 13; g.lineCap = 'round'; const P = () => { g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); }; P(); g.stroke(); g.strokeStyle = C.key; g.lineWidth = 8; P(); g.stroke(); g.restore(); }
export function mix(a, b, u) {
  const pa = [1, 3, 5].map((k) => parseInt(a.slice(k, k + 2), 16)), pb = [1, 3, 5].map((k) => parseInt(b.slice(k, k + 2), 16));
  return '#' + pa.map((v, k) => Math.round(lerp(v, pb[k], clamp(u))).toString(16).padStart(2, '0')).join('');
}
// segment de membru (os + mușchi) cu contur gros, de la a la b, grosime w
export function limb(g, a, b, w, col = C.skin) { line(g, [a, b], w, col); }
// cap simplu
export function head(g, x, y, r = 46, o = {}) { ell(g, x, y, r, r * 1.08, o.col || C.skin, { ow: 5 }); if (o.face !== false) { dot(g, x + r * 0.35, y - r * 0.1, 4.5, OUT, { ow: 0 }); g.save(); g.strokeStyle = OUT; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(x + r * 0.3, y + r * 0.28, r * 0.22, 0.2, 1.3); g.stroke(); g.restore(); } }
// cronometru digital
export function timer(g, x, y, ms, o = {}) {
  pill(g, x, y, o.w || 210, o.h || 72, '#101827', null, { r: 16, ow: 5 });
  txt(g, (o.fmt ? o.fmt(ms) : Math.round(ms) + ' ms'), x, y + 2, o.size || 34, o.col || '#7dffb0', { stroke: false, w: 800 });
  if (o.label) txt(g, o.label, x, y - (o.h || 72) / 2 - 20, 17, C.cream, { w: 700 });
}

/* ---------- scene generice ---------- */
// harta deck-ului: sceneOpts { rows: [[titlu, interval]], hot: [rânduri galbene], groups: [[rânduri per punct]] }
// badge-uri pe același loc → le decalez pe orizontală
const spread = (A) => { const seen = {}; return A.map((a) => { if (!a) return a; const k = a.join(','); const n = seen[k] = (seen[k] || 0) + 1; return [a[0] + (n - 1) * 62, a[1]]; }); };
export function guide({ spec }) {
  const o = spec.sceneOpts || {}, rows = o.rows || [], groups = o.groups || [], hot = o.hot || [];
  const n = rows.length, dy = Math.min(150, 760 / Math.max(1, n)), y0 = 467 - (dy * (n - 1)) / 2;
  return {
    home: HOME,
    anchors: spread(groups.map((gr) => (gr.length ? [64, y0 + dy * gr[0]] : null))),
    draw(g, t, b) {
      bg(g);
      rows.forEach((r, k) => {
        const y = y0 + k * dy, lit = b.i >= 0 && groups[b.i] && groups[b.i].includes(k);
        pill(g, 570, y, 760, Math.min(100, dy - 24), hot.includes(k) ? C.hi : k === n - 1 ? '#a9bde6' : C.blueL, null, { glow: lit ? 1 : 0, r: 20 });
        txt(g, r[0], 215, y, 28, OUT, { stroke: false, align: 'left' });
        txt(g, r[1], 900, y, 24, OUT, { stroke: false, align: 'right', w: 700 });
      });
      if (o.foot) txt(g, o.foot, 520, 880, 19, C.hi);
    },
  };
}
// carduri: sceneOpts { cards: [[titlu, text, culoare?]], cols, map: [[indici carduri per punct]], head, foot }
export function cards({ spec }) {
  const o = spec.sceneOpts || {}, cs = o.cards || [], cols = o.cols || 2, map = o.map || cs.map((_, k) => [k]);
  const rowsN = Math.ceil(cs.length / cols), top = o.head ? 120 : 50, bot = o.foot ? 820 : 890;
  const ch = (bot - top) / rowsN, cw = 920 / cols;
  const pos = (k) => [40 + (k % cols) * cw + cw / 2, top + Math.floor(k / cols) * ch + ch / 2];
  return {
    home: HOME,
    anchors: spread(map.map((m) => { if (!m || !m.length) return null; const [x, y] = pos(m[0]); return [x - cw / 2 + 44, y - ch / 2 + 44]; })),
    draw(g, t, b) {
      bg(g);
      if (o.head) txt(g, o.head, 500, 62, 27, C.hi);
      cs.forEach((c, k) => {
        const [x, y] = pos(k), lit = b.i >= 0 && map[b.i] && map[b.i].includes(k), a = b.i < 0 || lit ? 1 : 0.45;
        panel(g, x - cw / 2 + 12, y - ch / 2 + 10, cw - 24, ch - 20, { fill: lit ? 'rgba(255,227,110,.13)' : C.panel, stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3, alpha: a });
        const nl = c[1].split('\n').length, fs = Math.min(30, ch * 0.5 / Math.max(2, nl), (cw - 60) / Math.max(...c[1].split('\n').map((l) => l.length)) * 1.85);
        txt(g, c[0], x, y - ch / 2 + 20 + Math.min(70, ch * 0.2), Math.min(40, ch * 0.17), c[2] || C.blueL, { alpha: a });
        txt(g, c[1], x, y + ch * 0.1, fs, C.cream, { w: 700, alpha: a });
      });
      if (o.foot) txt(g, o.foot, 500, 865, 20, C.hi);
    },
  };
}
// scheletul de răspuns OSPE: o scară de pași (boala → proba → ce iese → de ce)
// sceneOpts { title, steps: [[eticheta, text]], foot }
export function ladder({ spec }) {
  const o = spec.sceneOpts || {}, S = o.steps || [];
  const n = S.length, y0 = o.title ? 150 : 90, dy = Math.min(150, 720 / Math.max(1, n));
  return {
    home: HOME,
    anchors: S.map((_, k) => [86, y0 + k * dy]),
    draw(g, t, b) {
      bg(g);
      if (o.title) txt(g, o.title, 500, 70, 28, C.hi);
      S.forEach((s, k) => {
        const y = y0 + k * dy, lit = b.i === k, a = b.i < 0 || b.i >= k ? 1 : 0.35;
        if (k < n - 1) arr(g, 150, y + 30, 150, y + dy - 34, C.blueL, 6, a);
        pill(g, 150, y, 150, 56, lit ? C.hi : C.blue, null, { r: 16, alpha: a, glow: lit ? 1 : 0 });
        txt(g, s[0], 150, y, 20, OUT, { stroke: false, alpha: a });
        txt(g, s[1], 250, y, 21, C.cream, { align: 'left', w: 700, alpha: a });
      });
      if (o.foot) txt(g, o.foot, 500, 890, 19, C.hi);
    },
  };
}
