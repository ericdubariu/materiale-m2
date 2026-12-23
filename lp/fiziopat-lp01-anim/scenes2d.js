// Scenele Fiziopatologie LP 1 (miastenia gravis, distrofia musculară Duchenne). Desene în cod (Canvas 2D), pe negru, contur alb.
// Fiecare scenă întoarce { home, anchors, draw(g, t, b) } (tools/GHID_motor_nivele.md). Fundalul negru îl pune motorul.
// Culori ținute la fel în tot deck-ul: nerv = galben · mușchi = roz · acetilcolina și receptorul ei = verde · anticorpi = violet ·
// Ca²⁺ = portocaliu · canale de Na⁺ și distrofina = albastru. Sângele rămâne roșu (convenție).
import { cul } from '../../comun/tema.js';

const HOME = { x: 500, y: 467, z: 1 };
const P = {
  bg: '#000000', ink: '#FFFFFF', dim: '#8A8A8A', skin: '#FFC9A3', blood: '#FF3B30',
  get nerv() { return cul('galben'); }, get musc() { return cul('roz'); }, get ach() { return cul('verde'); },
  get ab() { return cul('violet'); }, get ca() { return cul('portocaliu'); }, get na() { return cul('albastru'); },
};
const colOf = (c) => (!c ? P.ink : c === 'alb' ? P.ink : c[0] === '#' ? c : cul(c));
const PAL = ['albastru', 'verde', 'galben', 'violet', 'roz', 'portocaliu'];

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const RED = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU = Math.PI * 2;
const shown = (b, k) => b.i < 0 || b.i >= k;
const act = (b, k) => b.i < 0 || b.i === k;
const al = (b, k, lo = 0.4) => (act(b, k) ? 1 : lo);
const prog = (b, k, f = 0.7) => (b.i < 0 || b.i > k ? 1 : b.i < k ? 0 : RED ? 1 : ease(clamp(b.bt / (b.bd * f))));
const loop = (t, sp = 0.3, ph = 0) => (RED ? 0.5 : (((t * sp + ph) % 1) + 1) % 1);

function txt(g, s, x, y, size = 22, col = P.ink, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a);
  g.font = `${o.w || 700} ${size}px Inter, system-ui, sans-serif`; g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; g.fillStyle = col;
  String(s).split('\n').forEach((ln, k, A) => g.fillText(ln, x, y + (k - (A.length - 1) / 2) * size * 1.22)); g.restore();
}
function path(g, pts, w, col, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a); g.strokeStyle = col; g.lineWidth = w; g.lineCap = o.cap || 'round'; g.lineJoin = 'round';
  if (o.dash) g.setLineDash(o.dash); g.beginPath(); pts.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (o.close) g.closePath(); if (o.fill) { g.fillStyle = o.fill; g.fill(); } g.stroke(); g.restore();
}
function arrow(g, x0, y0, x1, y1, col = P.ink, w = 5, a = 1) {
  if (a <= 0.01) return; const an = Math.atan2(y1 - y0, x1 - x0), h = w * 2.8;
  g.save(); g.globalAlpha *= clamp(a); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - Math.cos(an) * h * 0.8, y1 - Math.sin(an) * h * 0.8); g.stroke();
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - Math.cos(an - 0.45) * h, y1 - Math.sin(an - 0.45) * h); g.lineTo(x1 - Math.cos(an + 0.45) * h, y1 - Math.sin(an + 0.45) * h); g.closePath(); g.fill(); g.restore();
}
function box(g, x, y, w, h, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a); g.beginPath(); g.roundRect(x, y, w, h, o.r ?? 16);
  if (o.fill) { g.fillStyle = o.fill; g.fill(); } if ((o.lw ?? 4) > 0) { g.strokeStyle = o.stroke || P.ink; g.lineWidth = o.lw ?? 4; if (o.dash) g.setLineDash(o.dash); g.stroke(); } g.restore();
}
function disc(g, x, y, r, fill, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a); g.beginPath(); g.ellipse(x, y, Math.max(0.5, r), Math.max(0.5, o.ry ?? r), o.rot || 0, 0, TAU);
  if (fill) { g.fillStyle = fill; g.fill(); } if ((o.lw ?? 3) > 0) { g.strokeStyle = o.stroke || P.ink; g.lineWidth = o.lw ?? 3; if (o.dash) g.setLineDash(o.dash); g.stroke(); } g.restore();
}
function pill(g, x, y, s, col, o = {}) {
  const size = o.size || 20, lines = String(s).split('\n');
  g.save(); g.font = `700 ${size}px Inter, system-ui, sans-serif`; const w = Math.max(o.min || 0, Math.max(...lines.map((l) => g.measureText(l).width)) + 30); g.restore();
  const h = size * 1.22 * lines.length + 16;
  box(g, x - w / 2, y - h / 2, w, h, { fill: o.fill || P.bg, stroke: col, lw: 3.5, r: 13, a: o.a }); txt(g, s, x, y + 1, size, o.tc || col, { a: o.a });
}
function ring(g, x, y, rx, ry, a = 1, col = P.ink) { if (a > 0.01) disc(g, x, y, rx, null, { ry, stroke: col, lw: 5, dash: [14, 10], a }); }
// puncte care curg pe un traseu (ioni, molecule)
function flow(g, pts, t, col, n = 4, a = 1, r = 8, sp = 0.3) {
  if (a <= 0.01) return; let L = 0; const seg = [];
  for (let k = 1; k < pts.length; k++) { const d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); seg.push(d); L += d; }
  for (let c = 0; c < n; c++) { let u = loop(t, sp, c / n) * L, k = 0; while (k < seg.length - 1 && u > seg[k]) { u -= seg[k]; k++; } const f = seg[k] ? u / seg[k] : 0; disc(g, pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f, r, col, { lw: 2, a }); }
}
// anticorp (Y): baza brațelor atinge ținta în (x, y); coada pleacă în direcția rot (0 = în sus)
function anti(g, x, y, s = 1, rot = 0, a = 1, spread = 13) {
  g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= clamp(a); g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [w, c] of [[9 * s, P.ink], [5.5 * s, P.ab]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-spread * s, -4 * s); g.lineTo(0, -22 * s); g.lineTo(spread * s, -4 * s); g.moveTo(0, -22 * s); g.lineTo(0, -46 * s); g.stroke(); }
  g.restore();
}
// receptorul de acetilcolină: canal în membrană (verde)
function rec(g, x, y, s = 1, o = {}) { box(g, x - 10 * s, y - 16 * s, 20 * s, 32 * s, { fill: o.gray ? P.dim : P.ach, lw: 2.5 * Math.max(0.7, s), r: 6 * s, a: o.a }); if (!o.shut) path(g, [[x, y - 9 * s], [x, y + 9 * s]], 3 * s, P.bg, { a: o.a }); }

/* ================= joncțiunea neuromusculară (desenul comun al materiei) ================= */
// cx, y = vârful axonului; s = scara. Întoarce pozițiile crestelor, ale pliurilor, ale canalelor de Ca²⁺ și linia membranei.
function jn(g, cx, y, s, o = {}) {
  const a = o.a ?? 1, hw = 270 * s, fold = o.fold ?? 1, nF = 4;
  const yb = y + 178 * s, ym = y + 240 * s, per = (2 * hw) / (nF + 1), cw = per * 0.62, fw = per - cw, D = (100 * fold + 10) * s, bot = ym + 215 * s;
  g.save(); g.globalAlpha *= a;
  // mușchiul, cu pliurile postsinaptice
  const pts = [[cx - hw - 34 * s, ym]]; const crest = [], foldx = [];
  for (let k = 0; k <= nF; k++) { const x0 = cx - hw + k * per; crest.push(x0 + cw / 2); pts.push([x0 + cw, ym]); if (k < nF) { pts.push([x0 + cw + 4 * s, ym + D], [x0 + per - 4 * s, ym + D], [x0 + per, ym]); foldx.push(x0 + cw + fw / 2); } }
  pts.push([cx + hw + 34 * s, ym]);
  g.beginPath(); pts.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.lineTo(cx + hw + 34 * s, bot); g.lineTo(cx - hw - 34 * s, bot); g.closePath(); g.fillStyle = P.musc; g.fill();
  path(g, pts, 7 * s, o.lysed ? P.dim : P.ink, o.lysed ? { dash: [10 * s, 9 * s] } : {});
  for (let k = 0; k < 7; k++) path(g, [[cx - hw + k * (2 * hw / 6), ym + D + 44 * s], [cx - hw + k * (2 * hw / 6), bot - 14 * s]], 3 * s, P.bg, { a: 0.35 }); // striații
  // canalele de Na⁺ din adâncul pliurilor
  if (o.na !== false) foldx.forEach((x) => { for (const dx of [-1, 1]) box(g, x + dx * (fw / 2 - 1 * s) - 5 * s, ym + D * 0.62, 10 * s, 18 * s, { fill: P.na, lw: 2 * Math.max(0.7, s), r: 4 * s, a: o.naA ?? 1 }); });
  // axonul și butonul terminal
  path(g, [[cx, y], [cx, y + 70 * s]], 52 * s, P.ink, { cap: 'butt' }); path(g, [[cx, y - 2], [cx, y + 70 * s]], 52 * s - 9, P.nerv, { cap: 'butt' });
  box(g, cx - hw * 0.88, y + 52 * s, hw * 1.76, yb - (y + 52 * s), { fill: P.nerv, lw: 5 * Math.max(0.7, s), r: 60 * s });
  path(g, [[cx - 22 * s, y + 52 * s], [cx + 22 * s, y + 52 * s]], 8 * s, P.nerv, { cap: 'butt' });
  // canalele de Ca²⁺ presinaptice
  const cach = [-0.62, 0.62].map((f) => cx + f * hw);
  if (o.cach !== false) cach.forEach((x) => box(g, x - 8 * s, yb - 13 * s, 16 * s, 24 * s, { fill: P.ca, lw: 2.5 * Math.max(0.7, s), r: 5 * s }));
  // veziculele cu acetilcolină
  const ves = [[-0.42, 0.42], [-0.14, 0.3], [0.14, 0.42], [0.42, 0.3], [-0.28, 0.72], [0, 0.66], [0.28, 0.72]].map(([fx, fy]) => [cx + fx * hw, y + 52 * s + fy * (yb - y - 52 * s)]);
  if (o.ves !== false) ves.forEach(([vx, vy]) => { disc(g, vx, vy, 17 * s, P.bg, { lw: 3 * Math.max(0.7, s) }); for (const [dx, dy] of [[-5, -4], [5, -3], [0, 6]]) disc(g, vx + dx * s, vy + dy * s, 3.4 * s, P.ach, { lw: 0 }); });
  // receptorii pe creste
  const nR = o.nR ?? 3, R = [];
  crest.forEach((x, k) => { const n = Array.isArray(nR) ? nR[k] : nR; for (let j = 0; j < n; j++) R.push([x + (j - (n - 1) / 2) * 27 * s, ym, k]); });
  R.forEach(([x, yy], k) => rec(g, x, yy, s, { gray: o.gray, a: o.recA ? o.recA(k) : 1 }));
  if (o.ab) R.forEach(([x, yy], k) => { if (o.ab === true || o.ab(k)) anti(g, x, yy - 16 * s, s * 0.9, 0, o.abA ?? 1, 9); });
  g.restore();
  return { crest, foldx, cach, ves, R, yb, ym, D, bot, hw, s, cx, y };
}
const achDots = (g, J, n, a = 1, seed = 1) => { for (let k = 0; k < n; k++) { const u = (Math.sin(k * 12.9898 * seed) * 43758.5453) % 1, v = (Math.sin(k * 78.233 * seed) * 12543.1) % 1; disc(g, J.cx + (Math.abs(u) * 2 - 1) * J.hw * 0.86, J.yb + 12 * J.s + Math.abs(v) * (J.ym - J.yb - 46 * J.s), 5.5 * J.s, P.ach, { lw: 1.5, a }); } };

// mic grafic: potențialul de placă față de prag
function pptGraph(g, x, y, w, h, level, a = 1, o = {}) {
  if (a <= 0.01) return; g.save(); g.globalAlpha *= a;
  path(g, [[x, y], [x, y + h], [x + w, y + h]], 3, P.ink);
  const yp = y + h * 0.62; path(g, [[x, yp], [x + w, yp]], 3, P.ink, { dash: [9, 7] }); txt(g, 'prag', x + w + 8, yp, 18, P.ink, { al: 'left', w: 600 });
  const top = y + h * (1 - level); const pts = []; for (let k = 0; k <= 30; k++) { const u = k / 30; pts.push([x + 14 + u * (w - 28), y + h - (y + h - top) * Math.exp(-Math.pow((u - 0.4) / 0.2, 2))]); }
  path(g, pts, 5, o.col || P.ach);
  if (o.lab) txt(g, o.lab, x + w * 0.4, top - 18, 18, o.col || P.ach);
  g.restore();
}

/* ---------- 1. joncțiunea: definiția / stația (static) ---------- */
function jnm({ spec }) {
  const o = spec.sceneOpts || {}, m = o.mode || 'def';
  if (m === 'trans') return trans();
  if (m === 'vs') return vsScene();
  if (m === 'dd') return ddScene();
  if (m === 'crize') return crizeScene();
  const st = m === 'statie';
  return {
    home: HOME, anchors: st ? [] : [[70, 300], [392, 330], [860, 610], [612, 330], null],
    draw(g, t, b) {
      const J = jn(g, 500, st ? 110 : 120, st ? 1.3 : 1.12, { ab: (k) => k % 3 !== 1, abA: st ? 1 : al(b, 1, 0.75) });
      achDots(g, J, 16, 1, 3);
      if (st) return;
      txt(g, 'terminația axonului motor', 760, 150, 20); txt(g, 'fanta\nsinaptică', 100, (J.yb + J.ym) / 2 - 6, 19, P.ink, { w: 600 }); arrow(g, 150, (J.yb + J.ym) / 2 - 6, 196, (J.yb + J.ym) / 2 - 6, P.ink, 3);
      txt(g, 'membrana postsinaptică\n(placa motorie)', 500, J.bot + 44, 21, P.musc);
      pill(g, 270, 780, 'receptorul de acetilcolină (AChR)', P.ach, { size: 19, a: al(b, 1, 0.6) }); pill(g, 740, 780, 'autoanticorp', P.ab, { size: 19, a: Math.max(al(b, 1, 0.6), al(b, 3, 0.6)) });
      txt(g, 'slăbiciune fluctuantă a musculaturii striate', 500, 860, 20, P.ink, { a: al(b, 2, 0.45) });
    },
  };
}

/* ---------- 2. transmiterea neuromusculară normală (animat) ---------- */
function trans() {
  return {
    home: HOME, anchors: [[400, 110], [178, 322], [900, 560], [50, 470], [575, 740]],
    draw(g, t, b) {
      const J = jn(g, 500, 88, 1.12, { ves: false });
      const s = J.s, p0 = prog(b, 0, 0.5), p1 = prog(b, 1, 0.6), p2 = prog(b, 2, 0.6), p3 = prog(b, 3, 0.6);
      // 0: potențialul de acțiune coboară pe axon, Ca²⁺ intră în buton
      if (act(b, 0) && b.i === 0) { const u = loop(t, 0.45); ring(g, 500, 88 + u * 150 * s, 38 * s, 12 * s, 1 - u * 0.4, P.ink); }
      if (shown(b, 0)) J.cach.forEach((x, k) => { const d = k ? 1 : -1; flow(g, [[x + d * 70 * s, J.yb + 34 * s], [x + d * 10 * s, J.yb + 4 * s], [x - d * 30 * s, J.yb - 50 * s]], t, P.ca, 3, al(b, 0, 0.5), 7 * s, 0.5); });
      if (shown(b, 0)) txt(g, 'Ca²⁺', J.cach[1] + 118 * s, J.yb + 2 * s, 21, P.ca, { a: al(b, 0, 0.5) });
      // 1: veziculele se golesc în fantă; ACh ajunge la receptori
      J.ves.forEach(([vx, vy], k) => {
        const low = k < 4, ty = low && shown(b, 1) ? vy + (J.yb - 16 * s - vy) * (b.i === 1 ? p1 : 1) : vy;
        disc(g, vx, ty, 16 * s, P.bg, { lw: 3 }); if (!(low && shown(b, 1) && (b.i !== 1 || p1 > 0.9))) for (const [dx, dy] of [[-5, -4], [5, -3], [0, 6]]) disc(g, vx + dx * s, ty + dy * s, 3.2 * s, P.ach, { lw: 0 });
      });
      if (shown(b, 1)) { const a = b.i === 1 ? p1 : b.i === 3 ? 1 - p3 : b.i > 3 ? 0.15 : 0.9; achDots(g, J, 22, a, 5); J.crest.forEach((x) => flow(g, [[x, J.yb + 10 * s], [x, J.ym - 20 * s]], t, P.ach, 2, b.i === 1 ? 1 : 0, 6 * s, 0.7)); }
      // 2: Na⁺ intră prin receptor, potențialul de placă, potențialul de acțiune muscular
      if (shown(b, 2)) { J.crest.forEach((x, k) => flow(g, [[x, J.ym - 26 * s], [x, J.ym + 18 * s], [x + (k % 2 ? 14 : -14) * s, J.ym + 70 * s]], t, P.na, 2, al(b, 2, 0.35), 7 * s, 0.6)); txt(g, 'Na⁺', J.cx + J.hw - 6 * s, J.ym + 60 * s, 21, P.bg, { a: al(b, 2, 0.7) }); }
      if (act(b, 2) && b.i === 2) { const u = loop(t, 0.5); for (const d of [-1, 1]) arrow(g, 500 + d * 60, J.bot - 40 * s, 500 + d * (60 + 250 * u), J.bot - 40 * s, P.ink, 5, 1 - u * 0.5); }
      // 3: acetilcolinesteraza
      if (shown(b, 3)) { pill(g, 96, 410, 'AChE', P.ink, { size: 19, a: al(b, 3, 0.5) }); arrow(g, 120, 384, 180, J.ym - 26 * s, P.ink, 4, al(b, 3, 0.5)); arrow(g, 176, J.yb + 16 * s, 214, J.yb - 40 * s, P.ink, 4, al(b, 3, 0.5)); txt(g, 'colina', 130, J.yb - 20 * s, 18, P.ink, { a: al(b, 3, 0.5), w: 600 }); }
      // graficul potențialului de placă + factorul de siguranță
      const ga = Math.max(shown(b, 2) ? al(b, 2, 0.5) : 0, shown(b, 4) ? 1 : 0); const gx = 640, gy = 760, gw = 220, gh = 150;
      pptGraph(g, gx, gy, gw, gh, 0.98, ga, { lab: 'PPT ≈ 70 mV' });
      if (shown(b, 4)) { const yp = gy + gh * 0.62, a = al(b, 4, 0.5); path(g, [[gx - 26, gy + 8], [gx - 26, yp]], 4, P.ink, { a }); path(g, [[gx - 34, gy + 8], [gx - 18, gy + 8]], 4, P.ink, { a }); path(g, [[gx - 34, yp], [gx - 18, yp]], 4, P.ink, { a }); txt(g, 'factorul de\nsiguranță', gx - 44, (gy + yp) / 2 + 4, 19, P.ink, { al: 'right', a }); }
      txt(g, 'terminația axonului motor', 750, 118, 19, P.ink, { w: 600 }); txt(g, 'fibra musculară', 300, J.bot + 30, 19, P.musc);
    },
  };
}

/* ---------- 3. joncțiunea normală vs miastenia gravis (static, tabel) ---------- */
function vsScene() {
  const L = 255, R = 745, y = 150, s = 0.74;
  const hi = [[[L, y + 150 * s, 150, 60], [R, y + 150 * s, 150, 60]], [[L, y + 240 * s, 215, 36], [R, y + 240 * s, 215, 36]], [[L, y + 300 * s, 215, 70], [R, y + 262 * s, 215, 44]], [[L, 690, 130, 100], [R, 690, 130, 100]], [[L, 690, 130, 100], [R, 690, 130, 100]], [[L, 866, 200, 52], [R, 866, 200, 52]], [[R, y + 208 * s, 200, 34]]];
  return {
    home: HOME, anchors: [],
    draw(g, t, b) {
      txt(g, 'Joncțiune normală', L, 112, 24); txt(g, 'Miastenia gravis', R, 112, 24, P.ab);
      const A = jn(g, L, y, s); achDots(g, A, 12, 1, 2);
      const B = jn(g, R, y, s, { fold: 0.22, nR: [1, 1, 0, 1, 1], ab: true, naA: 0.45 }); achDots(g, B, 12, 1, 2);
      path(g, [[500, 95], [500, 915]], 2, P.dim, { dash: [8, 10] });
      pptGraph(g, L - 100, 630, 170, 130, 0.98, 1, { lab: 'PPT' }); pptGraph(g, R - 100, 630, 170, 130, 0.47, 1, { lab: 'PPT', col: P.ab });
      // stimulare repetitivă la 3 Hz
      [[L, [1, 1, 1, 1, 1]], [R, [1, 0.84, 0.72, 0.66, 0.64]]].forEach(([cx, amp], q) => amp.forEach((am, k) => { const x = cx - 80 + k * 40; path(g, [[x, 888], [x, 888 - 50 * am]], 9, q ? P.ab : P.ach, { cap: 'butt' }); }));
      txt(g, '3 Hz: constant', L, 912, 18, P.ink, { w: 600 }); txt(g, '3 Hz: decrement > 10%', R, 912, 18, P.ink, { w: 600 });
      if (b.i >= 0 && hi[b.i]) hi[b.i].forEach(([x, yy, rx, ry]) => ring(g, x, yy, rx, ry, 1, P.ink));
    },
  };
}

/* ---------- 4. unde e leziunea: miastenia, Lambert-Eaton, botulismul (static, tabel) ---------- */
function ddScene() {
  const X = [175, 500, 825], y = 190, s = 0.5;
  return {
    home: HOME, anchors: [],
    draw(g, t, b) {
      const T = [['Miastenia gravis', 'postsinaptic', 'anticorpi anti-AChR'], ['Lambert-Eaton', 'presinaptic', 'anticorpi anti-canale\nde Ca²⁺'], ['Botulism', 'presinaptic', 'toxina clivează\nproteinele SNARE']];
      X.forEach((cx, k) => {
        txt(g, T[k][0], cx, 110, 23, P.ink);
        const J = jn(g, cx, y, s, k === 0 ? { ab: true, nR: 2 } : { nR: 2 });
        if (k === 0) achDots(g, J, 9, 1, 4);
        if (k === 1) { J.cach.forEach((x) => anti(g, x, J.yb + 12 * s, 0.62, Math.PI, 1, 9)); achDots(g, J, 2, 1, 4); }
        if (k === 2) J.ves.slice(4).forEach(([vx, vy]) => { path(g, [[vx - 9, vy + 12], [vx + 9, vy + 30]], 5, P.ink); path(g, [[vx + 9, vy + 12], [vx - 9, vy + 30]], 5, P.ink); });
        const yy = k === 0 ? J.ym : J.yb; ring(g, cx, yy, 150, 30, 1, P.ink);
        pill(g, cx, 560, T[k][1], k === 0 ? P.musc : P.nerv, { size: 21 }); txt(g, T[k][2], cx, 640, 19, P.ink, { w: 600 });
      });
      // efectul efortului (rândul „Efortul”) și EMG
      const E = [[1, 0.8, 0.66, 0.6], [0.35, 0.6, 0.85, 1], [0.3, 0.45, 0.6, 0.72]], C = [P.ab, P.ca, P.ink];
      X.forEach((cx, k) => { E[k].forEach((am, j) => path(g, [[cx - 54 + j * 36, 850], [cx - 54 + j * 36, 850 - 80 * am]], 12, C[k], { cap: 'butt', a: b.i < 0 || b.i >= 2 ? 1 : 0.4 })); txt(g, ['decrement', 'increment', 'increment'][k], cx, 880, 19, P.ink, { w: 600, a: b.i < 0 || b.i >= 2 ? 1 : 0.4 }); });
      txt(g, 'răspunsul la stimulare repetată', 500, 730, 19, P.ink, { w: 600, a: b.i < 0 || b.i >= 2 ? 1 : 0.4 });
    },
  };
}

/* ---------- 5. criza miastenică vs criza colinergică (static, tabel) ---------- */
function crizeScene() {
  const L = 255, R = 745, y = 160, s = 0.74;
  return {
    home: HOME, anchors: [],
    draw(g) {
      txt(g, 'Criza miastenică', L, 118, 24, P.ab); txt(g, 'Criza colinergică', R, 118, 24, P.ach);
      const A = jn(g, L, y, s, { fold: 0.22, nR: [1, 0, 1, 0, 1], ab: true, naA: 0.45 }); achDots(g, A, 10, 1, 2);
      const B = jn(g, R, y, s, { fold: 0.22, nR: [1, 1, 0, 1, 1], gray: true, naA: 0.45 }); achDots(g, B, 60, 1, 7);
      path(g, [[500, 95], [500, 905]], 2, P.dim, { dash: [8, 10] });
      pill(g, L, 620, 'prea puțini receptori\nfuncționali', P.ab, { size: 20 }); pill(g, R, 620, 'prea multă acetilcolină:\nreceptori desensibilizați', P.ach, { size: 20 });
      txt(g, 'fără semne muscarinice', L, 730, 20, P.ink); txt(g, 'fasciculații +\nsemne muscarinice', R, 740, 20, P.ink);
      pill(g, L, 840, 'plasmafereză sau IgIV', P.ink, { size: 18 }); pill(g, R, 840, 'atropină', P.ink, { size: 18 });
    },
  };
}

/* ---------- 6. organizarea plăcii motorii: agrină → LRP4 → MuSK → rapsină → gruparea AChR (static) ---------- */
function placa() {
  const ym = 470, RX = [400, 462, 524, 586, 648];
  return {
    home: HOME, anchors: [[430, 205], [440, 610], [524, 388], [905, 690], [322, 292], [628, 216]],
    draw(g, t, b) {
      // mușchiul cu o creastă lată și două pliuri
      const pts = [[40, ym], [130, ym], [138, 780], [232, 780], [240, ym], [760, ym], [768, 780], [862, 780], [870, ym], [960, ym]];
      g.beginPath(); pts.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.lineTo(960, 900); g.lineTo(40, 900); g.closePath(); g.fillStyle = P.musc; g.fill(); path(g, pts, 8, P.ink);
      // terminația nervoasă
      box(g, 150, -40, 700, 150, { fill: P.nerv, lw: 6, r: 70 }); txt(g, 'terminația neuronului motor', 500, 60, 21, P.bg);
      // agrina
      const a0 = al(b, 0, 0.5), a1 = al(b, 1, 0.5), a2 = al(b, 2, 0.5);
      for (const [x, y] of [[300, 180], [318, 300], [300, 392]]) { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); box(g, -11, -11, 22, 22, { fill: P.nerv, lw: 3, r: 4, a: a0 }); g.restore(); }
      arrow(g, 300, 120, 300, 160, P.nerv, 5, a0); txt(g, 'agrină', 372, 180, 21, P.nerv, { a: a0 });
      // LRP4 și MuSK în membrană
      box(g, 284, ym - 56, 30, 112, { fill: P.ca, lw: 3, r: 8, a: Math.max(a0, al(b, 4, 0.5)) }); txt(g, 'LRP4', 214, ym - 44, 20, P.ca, { a: a0 });
      box(g, 326, ym - 34, 34, 104, { fill: P.na, lw: 3, r: 8, a: Math.max(a1, al(b, 4, 0.5)) }); txt(g, 'MuSK', 343, ym + 100, 20, P.bg, { a: Math.max(a1, 0.7) });
      // rapsina, sub receptori
      const sp = b.i >= 4 ? 1 : 0; // la anti-MuSK / anti-LRP4 gruparea se destramă
      RX.forEach((x, k) => { const dx = sp ? (k - 2) * 38 : 0, lost = sp && k % 2 === 1; disc(g, x + dx, ym + 40, 17, P.ink, { ry: 11, lw: 0, a: lost ? 0.2 : Math.max(a1, a2) }); rec(g, x + dx, ym, 1.5, { a: lost ? 0.25 : 1 }); });
      arrow(g, 362, ym + 44, 388, ym + 42, P.ink, 4, a1); txt(g, 'rapsină', 524, ym + 84, 20, P.bg, { a: Math.max(a1, a2, 0.7) });
      txt(g, 'AChR grupați la creasta pliului', 560, ym - 54, 21, P.ach, { a: Math.max(a2, 0.5) });
      // canalele de Na⁺ din adâncul pliurilor
      for (const x of [138, 232, 768, 862]) for (const y of [640, 710]) box(g, x - 9, y, 18, 34, { fill: P.na, lw: 3, r: 5, a: al(b, 3, 0.6) });
      txt(g, 'canale de Na⁺\nvoltaj-dependente', 815, 840, 19, P.bg, { a: al(b, 3, 0.75) });
      // anticorpii anti-LRP4 și anti-MuSK
      if (shown(b, 4)) { anti(g, 299, ym - 56, 1.15, -0.5, 1, 9); anti(g, 343, ym - 34, 1.15, 0.45, 1, 9); txt(g, 'anti-LRP4', 180, 368, 19, P.ab); txt(g, 'anti-MuSK', 450, 352, 19, P.ab); }
      if (shown(b, 5)) pill(g, 770, 216, 'anti-MuSK = IgG4:\nfără complement', P.ab, { size: 19, a: al(b, 5, 0.6) });
    },
  };
}

/* ---------- 7. cele trei atacuri ale anticorpilor anti-AChR (animat) ---------- */
function atac() {
  const ym = 520;
  return {
    home: HOME, anchors: [[62, 150], [366, 150], [686, 150], [130, 760]],
    draw(g, t, b) {
      const p1 = prog(b, 1, 0.6), p2 = prog(b, 2, 0.6);
      // membrana postsinaptică (o creastă lată), mușchiul dedesubt
      g.fillStyle = P.musc; g.fillRect(40, ym, 920, 150);
      const lys = shown(b, 2) ? p2 : 0;
      path(g, [[40, ym], [650, ym]], 8, P.ink); path(g, [[650, ym], [960, ym]], 8, P.ink, lys > 0.3 ? { dash: [16, 14] } : {});
      // pit de endocitoză în zona 2
      const sink = shown(b, 1) ? p1 : 0;
      if (sink > 0.02) { disc(g, 500, ym + 4 + 74 * sink, 62, P.musc, { lw: 0 }); g.save(); g.beginPath(); g.arc(500, ym + 4 + 74 * sink, 62, 0, TAU); g.strokeStyle = P.ink; g.lineWidth = 6; g.stroke(); g.restore(); if (sink < 0.85) { g.fillStyle = P.bg; g.fillRect(452, ym - 40, 96, 36 + 4); } }
      for (const x of [340, 660]) path(g, [[x, 110], [x, 690]], 2, P.dim, { dash: [8, 10] });
      const T = [['Blocare', 200], ['Modulare antigenică', 510], ['Complement', 820]];
      T.forEach(([s, x], k) => txt(g, s, x, 150, 22, P.ink, { a: shown(b, k) ? al(b, k, 0.55) : 0.35 }));
      // zona 1: anticorpul ocupă situsul; ACh nu se mai poate lega
      for (const x of [150, 230]) { rec(g, x, ym, 1.7, { shut: shown(b, 0) }); if (shown(b, 0)) anti(g, x, ym - 27, 1.5, 0, al(b, 0, 0.7), 9); }
      if (shown(b, 0)) [150, 230, 190].forEach((x, k) => { const u = b.i === 0 ? loop(t, 0.5, k / 3) : 0.5; const yy = 250 + Math.sin(u * Math.PI) * 130; disc(g, x + (k === 2 ? 0 : (k ? 26 : -26)), yy, 9, P.ach, { lw: 2, a: al(b, 0, 0.5) }); });
      if (shown(b, 0)) txt(g, 'ACh nu se poate lega', 190, 215, 18, P.ach, { a: al(b, 0, 0.5), w: 600 });
      // zona 2: legare încrucișată → endocitoză
      const sy = ym + 78 * sink;
      for (const x of [468, 532]) rec(g, x, sy, 1.7, { a: 1 - sink * 0.35 });
      if (shown(b, 1)) { anti(g, 500, sy - 27, 1.5, 0, al(b, 1, 0.75), 21); txt(g, 'endocitoză →\ndegradare', 500, 440 - 0, 18, P.ink, { a: al(b, 1, 0.5) * sink, w: 600 }); }
      // zona 3: complement → MAC → liza membranei
      rec(g, 730, ym, 1.7, { a: 1 - lys * 0.6 }); rec(g, 900, ym, 1.7, { a: 1 - lys * 0.85 });
      if (shown(b, 2)) {
        anti(g, 730, ym - 27, 1.5, 0, al(b, 2, 0.75), 9);
        [[760, 430], [786, 462], [808, 492]].forEach(([x, y], k) => disc(g, x, y, 12, P.ca, { lw: 2.5, a: clamp(p2 * 4 - k) * al(b, 2, 0.6) }));
        txt(g, 'complement', 840, 420, 18, P.ca, { a: al(b, 2, 0.6), al: 'left', w: 600 });
        disc(g, 826, ym, 24 * clamp(p2 * 2 - 0.6), P.bg, { lw: 6, a: clamp(p2 * 2 - 0.6) }); txt(g, 'MAC', 826, ym + 54, 20, P.ink, { a: clamp(p2 * 2 - 0.6) * al(b, 2, 0.6) });
        if (b.i === 2 || b.i < 0) flow(g, [[826, ym + 20], [826, ym - 90], [870, ym - 150]], t, P.musc, 3, lys, 6, 0.4);
      }
      for (const x of [690, 950]) box(g, x - 8, ym + 70, 16, 30, { fill: P.na, lw: 2.5, r: 4, a: 1 - lys * 0.8 });
      txt(g, 'membrana postsinaptică', 190, ym + 190, 19, P.musc);
      // rezultatul
      if (shown(b, 3)) { const a = al(b, 3, 0.5); pptGraph(g, 330, 745, 150, 150, 0.98, a, { lab: 'normal' }); pptGraph(g, 620, 745, 150, 150, 0.46, a, { lab: 'miastenie', col: P.ab }); txt(g, 'PPT', 245, 815, 22, P.ink, { a }); }
    },
  };
}

/* ---------- 8. timusul în patogeneză (static) ---------- */
function timus() {
  return {
    home: HOME, anchors: [[470, 118], [180, 262], [470, 262], [930, 300], [500, 440], null],
    draw(g, t, b) {
      // timusul: doi lobi
      for (const [x, r] of [[330, -0.12], [600, 0.12]]) disc(g, x, 370, 215, null, { ry: 270, rot: r, lw: 7 });
      txt(g, 'timus', 140, 110, 24);
      // selecția negativă
      disc(g, 420, 150, 24, P.na, { a: al(b, 0, 0.45) }); txt(g, 'LT', 420, 151, 17, P.bg, { a: al(b, 0, 0.45) }); path(g, [[396, 126], [444, 174]], 5, P.ink, { a: al(b, 0, 0.45) }); path(g, [[444, 126], [396, 174]], 5, P.ink, { a: al(b, 0, 0.45) });
      txt(g, 'selecția\nnegativă', 300, 180, 18, P.ink, { a: al(b, 0, 0.45), w: 600 });
      // celula mioidă cu AChR
      const a1 = al(b, 1, 0.5); disc(g, 250, 310, 62, P.musc, { ry: 34, a: a1 }); for (const dx of [-36, 0, 36]) rec(g, 250 + dx, 277, 0.9, { a: a1 });
      txt(g, 'celulă mioidă\n(exprimă AChR)', 250, 385, 18, P.musc, { a: a1 });
      // centrul germinativ: LT helper → LB → plasmocit
      const a2 = Math.max(al(b, 2, 0.5), al(b, 4, 0.5));
      disc(g, 590, 400, 165, null, { ry: 150, lw: 4, dash: [12, 9], a: al(b, 2, 0.5) }); txt(g, 'centru germinativ', 590, 284, 18, P.ink, { a: al(b, 2, 0.5), w: 600 });
      disc(g, 510, 340, 36, P.na, { a: a2 }); txt(g, 'LT h', 510, 341, 19, P.bg, { a: a2 });
      disc(g, 660, 340, 36, P.ca, { a: a2 }); txt(g, 'LB', 660, 341, 19, P.bg, { a: a2 });
      disc(g, 590, 470, 46, P.nerv, { ry: 34, a: a2 }); txt(g, 'plasmocit', 590, 471, 16, P.bg, { a: a2 });
      arrow(g, 310, 318, 470, 336, P.ink, 4, a1); arrow(g, 550, 340, 620, 340, P.ink, 5, a2); arrow(g, 648, 376, 618, 440, P.ink, 5, a2);
      // anticorpii pleacă spre placa motorie
      const a4 = al(b, 4, 0.5); [[540, 590, 0.3], [600, 620, -0.2], [655, 590, 0.5], [575, 690, 0], [640, 700, -0.4]].forEach(([x, y, r]) => anti(g, x, y, 1.3, r + Math.PI, a4, 11));
      arrow(g, 600, 730, 600, 810, P.ab, 6, a4); pill(g, 600, 860, 'anticorpi IgG1 și IgG3 anti-AChR → placa motorie', P.ab, { size: 19, a: a4 });
      // timomul: limfocitele T autoreactive ies în periferie
      const a3 = al(b, 3, 0.4); [[800, 300], [850, 330], [905, 352]].forEach(([x, y]) => { disc(g, x, y, 20, P.na, { a: a3 }); }); arrow(g, 760, 286, 940, 372, P.ink, 4, a3);
      txt(g, 'timom:\nLT autoreactive\najung în periferie', 900, 470, 18, P.ink, { a: a3, w: 600 });
    },
  };
}

/* ---------- 9. de ce slăbiciunea e fluctuantă: potențialul de placă scade sub prag (animat) + decrementul la 3 Hz ---------- */
function prag({ spec }) {
  const o = spec.sceneOpts || {};
  if (o.mode === 'decrement') return {
    home: HOME, anchors: [null, [90, 560], null, null, null, null],
    draw(g) {
      const row = (y, amp, col, lab) => {
        txt(g, lab, 500, y - 150, 23, col); path(g, [[110, y], [890, y]], 3, P.ink);
        amp.forEach((a, k) => { const x = 180 + k * 128; path(g, [[x - 34, y], [x - 12, y], [x, y - 110 * a], [x + 14, y + 44 * a], [x + 30, y], [x + 60, y]], 6, col); });
      };
      txt(g, 'Stimulare nervoasă repetitivă la 3 Hz', 500, 120, 24);
      row(350, [1, 1, 1, 1, 1, 1], P.ach, 'normal: răspuns constant');
      row(680, [1, 0.86, 0.75, 0.7, 0.7, 0.72], P.ab, 'miastenia gravis: răspunsul scade');
      path(g, [[180, 564], [820, 564]], 3, P.ink, { dash: [8, 7] }); path(g, [[564, 566], [564, 600]], 4, P.ink); arrow(g, 660, 600, 580, 584, P.ink, 4);
      pill(g, 770, 612, 'decrement > 10%', P.ink, { size: 22 });
      txt(g, 'potențialul muscular evocat', 500, 820, 19, P.ink, { w: 600 });
    },
  };
  const N = [100, 96, 92, 89, 87, 86, 85, 85], M = [52, 46, 41, 37, 33, 30, 28, 27], PR = 35, x0 = 150, y0 = 660, hh = 440, gw = 80;
  const Y = (v) => y0 - (v / 100) * hh;
  return {
    home: HOME, anchors: [[x0 + 45, Y(22)], [420, 122], [x0 + 6 * gw + 45, y0 - 30], [x0 + 2 * gw - 62, Y(52) - 44], [905, 250], [150, 800]],
    draw(g, t, b) {
      path(g, [[x0 - 30, 150], [x0 - 30, y0], [930, y0]], 4, P.ink); txt(g, 'amplitudinea PPT', x0 - 26, 122, 19, P.ink, { al: 'left', w: 600 }); txt(g, 'impulsuri repetate →', 300, y0 + 62, 19, P.ink, { w: 600 });
      path(g, [[x0 - 30, Y(PR)], [930, Y(PR)]], 4, P.ink, { dash: [12, 9] }); txt(g, 'prag', 934, Y(PR) - 18, 20, P.ink, { al: 'right' });
      const p1 = prog(b, 1, 0.8), nshow = b.i < 0 || b.i > 1 ? 8 : b.i === 1 ? 1 + Math.floor(p1 * 7.01) : 1;
      for (let k = 0; k < 8; k++) {
        if (k >= nshow) break; const x = x0 + k * gw;
        box(g, x, Y(N[k]), 26, y0 - Y(N[k]), { fill: P.ach, lw: 2.5, r: 3 });
        const blocked = M[k] < PR && shown(b, 2);
        box(g, x + 32, Y(M[k]), 26, y0 - Y(M[k]), blocked ? { stroke: P.ab, lw: 3.5, r: 3, dash: [7, 6] } : { fill: P.ab, lw: 2.5, r: 3 });
        if (blocked) { path(g, [[x + 36, y0 + 16], [x + 54, y0 + 34]], 5, P.ink, { a: al(b, 2, 0.6) }); path(g, [[x + 54, y0 + 16], [x + 36, y0 + 34]], 5, P.ink, { a: al(b, 2, 0.6) }); }
      }
      if (shown(b, 2)) txt(g, 'bloc de transmitere', x0 + 5.5 * gw + 45, y0 + 62, 19, P.ink, { a: al(b, 2, 0.5), w: 600 });
      box(g, 600, 112, 22, 22, { fill: P.ach, lw: 2.5, r: 4 }); txt(g, 'normal', 632, 124, 19, P.ink, { al: 'left', w: 600 }); box(g, 730, 112, 22, 22, { fill: P.ab, lw: 2.5, r: 4 }); txt(g, 'miastenie', 762, 124, 19, P.ink, { al: 'left', w: 600 });
      if (shown(b, 3)) { const a = al(b, 3, 0.5), xa = x0 + 45, xb = x0 + 3 * gw + 45; path(g, [[xa, Y(52) - 8], [xb + 30, Y(52) - 8]], 3, P.ink, { dash: [7, 6], a }); path(g, [[xb + 22, Y(52) - 8], [xb + 22, Y(37) - 4]], 4, P.ink, { a }); pill(g, x0 + 2 * gw + 45, Y(52) - 44, 'decrement > 10%', P.ink, { size: 19, a: Math.max(a, 0.85) }); }
      if (shown(b, 4)) { const a = al(b, 4, 0.5), x = 836; path(g, [[805, 150], [805, y0]], 2, P.dim, { dash: [6, 8] }); box(g, x, Y(52), 26, y0 - Y(52), { fill: P.ab, lw: 2.5, r: 3, a }); box(g, x + 44, Y(66), 26, y0 - Y(66), { stroke: P.ab, lw: 3.5, r: 3, a }); txt(g, 'după\nrepaus', x + 13, y0 + 62, 18, P.ink, { a, w: 600 }); txt(g, '+ inhibitor\nde AChE', x + 40, Y(66) - 36, 18, P.ink, { a, w: 600 }); }
      if (shown(b, 5)) pill(g, 520, 840, 'mușchii oculari: factor de siguranță mai mic\n→ ptoză și diplopie precoce', P.ink, { size: 19, a: al(b, 5, 0.6) });
    },
  };
}

/* ---------- 10. generic: listă de casete (clasificări, criterii, cazuri) ---------- */
// sceneOpts: { items: [[titlu, sub, etichetă]], title, map: [punctul la care se aprinde fiecare casetă], badges: false }
function cards({ spec }) {
  const o = spec.sceneOpts || {}, I = o.items || [], n = I.length, top = o.title ? 150 : 100, bot = 905, gap = 14;
  const h = Math.min(150, (bot - top - gap * (n - 1)) / n), tot = n * h + (n - 1) * gap, y0 = top + (bot - top - tot) / 2;
  const Y = (k) => y0 + k * (h + gap), tag = I.some((it) => it[2]), xl = tag ? 250 : 80;
  return {
    home: HOME, anchors: o.badges === false ? [] : I.map((_, k) => [xl - 4, Y(k) + 6]).slice(0, o.nb ?? n),
    draw(g, t, b) {
      if (o.title) txt(g, o.title, 500, 112, 24);
      I.forEach((it, k) => {
        const on = o.map ? b.i < 0 || o.map[k] === b.i || o.map[k] === undefined : act(b, k) || o.badges === false || b.i >= (o.nb ?? n), a = on ? 1 : 0.6, col = colOf(it[3] || PAL[k % PAL.length]);
        if (tag) { box(g, 60, Y(k) + h / 2 - 26, 170, 52, { fill: col, lw: 3, r: 12, a }); txt(g, it[2] || '', 145, Y(k) + h / 2 + 1, 21, P.bg, { a, w: 800 }); }
        box(g, xl, Y(k), 920 - xl, h, { stroke: col, lw: on ? 5 : 3, a });
        const big = Math.min(25, h * 0.3), small = Math.min(19, h * 0.22);
        txt(g, it[0], xl + 26, Y(k) + (it[1] ? h * 0.33 : h / 2), big, col, { al: 'left', a });
        if (it[1]) txt(g, it[1], xl + 26, Y(k) + h * 0.7, small, P.ink, { al: 'left', a, w: 500 });
      });
    },
  };
}

/* ---------- 11. generic: schemă cu casete și săgeți ---------- */
// sceneOpts: { nodes: [[x, y, w, h, text, culoare, punct]], edges: [[de la, la]] }
function schema({ spec }) {
  const o = spec.sceneOpts || {}, N = o.nodes || [], E = o.edges || [];
  const edge = (A, B) => { const ax = A[0] + A[2] / 2, ay = A[1] + A[3] / 2, bx = B[0] + B[2] / 2, by = B[1] + B[3] / 2; const cut = (R, fx, fy, tx, ty) => { const dx = tx - fx, dy = ty - fy; const sx = dx ? (R[2] / 2 + 5) / Math.abs(dx) : 1e9, sy = dy ? (R[3] / 2 + 5) / Math.abs(dy) : 1e9; const k = Math.min(sx, sy); return [fx + dx * k, fy + dy * k]; }; return [cut(A, ax, ay, bx, by), cut(B, bx, by, ax, ay)]; };
  const first = {}; N.forEach((n, k) => { if (first[n[6]] === undefined) first[n[6]] = k; });
  return {
    home: HOME, anchors: o.blank ? [] : Object.keys(first).sort((a, c) => a - c).map((q) => [N[first[q]][0] + 4, N[first[q]][1] + 4]),
    draw(g, t, b) {
      E.forEach(([i, j]) => { const A = N[i], B = N[j]; if (!(shown(b, A[6]) && shown(b, B[6]))) return; const [p, q] = edge(A, B); arrow(g, p[0], p[1], q[0], q[1], P.ink, 4, b.i < 0 || B[6] === b.i ? 1 : 0.45); });
      N.forEach((n) => { if (!shown(b, n[6])) return; const on = act(b, n[6]), col = colOf(n[5]); box(g, n[0], n[1], n[2], n[3], { fill: P.bg, stroke: col, lw: on ? 5 : 3, a: on ? 1 : 0.5, r: 14 }); if (!o.blank) txt(g, n[4], n[0] + n[2] / 2, n[1] + n[3] / 2 + 1, n[7] || 19, col === P.ink ? P.ink : col, { a: on ? 1 : 0.55 }); });
    },
  };
}

/* ---------- 12. tabloul clinic al miasteniei (static) ---------- */
function fata() {
  return {
    home: HOME, anchors: [[385, 190], [650, 270], [440, 500], [640, 470], [330, 770], [740, 100]].map(([x, y]) => [16 + x * 0.95, 46 + y * 0.95]),
    draw(g, t, b) {
      g.save(); g.translate(16, 46); g.scale(0.95, 0.95);
      // trunchiul, plămânii, diafragmul
      path(g, [[330, 540], [670, 540], [720, 905], [280, 905]], 6, P.ink, { close: true });
      for (const d of [-1, 1]) disc(g, 500 + d * 88, 690, 62, null, { ry: 110, lw: 4, a: al(b, 4, 0.5) });
      const dia = []; for (let k = 0; k <= 20; k++) { const u = k / 20; dia.push([310 + u * 380, 850 - Math.sin(u * Math.PI) * 44]); } path(g, dia, 12, P.ink, { a: al(b, 4, 0.5) }); path(g, dia, 7, P.musc, { a: al(b, 4, 0.5) });
      txt(g, 'diafragm', 500, 885, 19, P.musc, { a: al(b, 4, 0.5) });
      // gâtul, capul
      path(g, [[500, 400], [500, 540]], 96, P.ink, { cap: 'butt' }); path(g, [[500, 400], [500, 542]], 86, P.skin, { cap: 'butt' });
      disc(g, 500, 255, 158, P.skin, { ry: 182, lw: 6 });
      // ochii: ptoză bilaterală, asimetrică
      [[432, 0.62], [568, 0.4]].forEach(([x, lid]) => {
        disc(g, x, 232, 40, P.ink, { ry: 24, lw: 4, stroke: P.bg }); disc(g, x, 234, 15, P.na, { lw: 0 }); disc(g, x, 234, 7, P.bg, { lw: 0 });
        g.save(); g.beginPath(); g.ellipse(x, 232, 42, 26, 0, 0, TAU); g.clip(); g.fillStyle = P.skin; g.fillRect(x - 50, 200, 100, 52 * lid + 6); g.strokeStyle = P.bg; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 50, 206 + 52 * lid); g.lineTo(x + 50, 206 + 52 * lid); g.stroke(); g.restore();
      });
      path(g, [[396, 180], [466, 186]], 7, P.bg); path(g, [[534, 186], [604, 180]], 7, P.bg);
      path(g, [[490, 262], [482, 310], [508, 314]], 5, P.bg); // nasul
      path(g, [[446, 362], [554, 362]], 7, P.bg); // gura dreaptă: facies inexpresiv
      // mâna care susține bărbia
      path(g, [[760, 640], [590, 470]], 70, P.ink, { cap: 'butt' }); path(g, [[764, 644], [590, 470]], 60, P.skin, { cap: 'butt' });
      box(g, 506, 426, 120, 72, { fill: P.skin, lw: 5, r: 26 }); for (const dx of [28, 56, 84]) path(g, [[506 + dx, 430], [506 + dx, 458]], 3, P.bg);
      // laringele / înghițitul
      ring(g, 470, 492, 34, 26, al(b, 2, 0), P.ink);
      // forța pe parcursul zilei
      const gx = 760, gy = 90, a = al(b, 5, 0.5); path(g, [[gx, gy], [gx, gy + 120], [gx + 200, gy + 120]], 3, P.ink, { a });
      path(g, [[gx + 10, gy + 16], [gx + 60, gy + 34], [gx + 90, gy + 78], [gx + 120, gy + 44], [gx + 190, gy + 104]], 5, P.ab, { a });
      txt(g, 'forța', gx - 8, gy + 8, 18, P.ink, { al: 'right', a, w: 600 }); txt(g, 'dimineața', gx + 30, gy + 142, 18, P.ink, { a, w: 600 }); txt(g, 'seara', gx + 178, gy + 142, 18, P.ink, { a, w: 600 });
      txt(g, 'efort', gx + 80, gy + 102, 17, P.ink, { a, w: 600 }); txt(g, 'repaus', gx + 138, gy + 24, 17, P.ink, { a, w: 600 });
      g.restore();
    },
  };
}

/* ---------- 13. gena DMD și regula cadrului de citire (static) ---------- */
function gena() {
  const cell = 26, cg = 9, x0 = 110;
  const codon = (g, x, y, n, col, a = 1, o = {}) => { for (let k = 0; k < n; k++) box(g, x + k * cell, y, cell - 3, 40, { fill: o.empty ? null : col, stroke: o.empty ? P.dim : P.ink, lw: 2.5, r: 5, a, dash: o.empty ? [5, 4] : null }); };
  return {
    home: HOME, anchors: [[250, 120], [326, 128], [326, 262], [380, 446], [60, 400]],
    draw(g, t, b) {
      // cromozomul X
      const a0 = al(b, 0, 0.55); g.save(); g.globalAlpha = a0; for (const r of [0.34, -0.34]) { g.save(); g.translate(170, 262); g.rotate(r); box(g, -22, -150, 44, 300, { fill: P.na, lw: 5, r: 22 }); g.restore(); } g.restore();
      box(g, 98, 152, 44, 20, { fill: P.ink, lw: 0, r: 4, a: a0 }); arrow(g, 40, 162, 90, 162, P.ink, 4, a0); txt(g, 'Xp21.2', 62, 128, 20, P.ink, { a: a0 });
      txt(g, 'X-linkat recesiv', 172, 446, 20, P.na, { a: al(b, 4, 0.5) });
      // gena: 79 de exoni
      const a1 = al(b, 1, 0.55); for (let k = 0; k < 30; k++) box(g, 340 + k * 20, 112, 15, 46, { fill: P.na, lw: 1.5, r: 3, a: a1 }); txt(g, 'gena DMD · ~2,4 Mb · 79 de exoni', 635, 186, 20, P.ink, { a: a1 });
      // tipurile de mutații
      const a2 = al(b, 2, 0.55); [['deleții', '60–70%', 420], ['duplicații', '~10%', 640], ['punctiforme', '~30%', 850]].forEach(([s, p, x], k) => {
        for (let j = 0; j < 5; j++) { const miss = k === 0 && (j === 2), dup = k === 1 && j === 3, pt = k === 2 && j === 2; box(g, x - 62 + j * 25, 256, 21, 34, { fill: miss ? null : dup ? P.ca : P.na, stroke: miss ? P.dim : P.ink, lw: 2, r: 4, a: a2, dash: miss ? [4, 4] : null }); if (pt) disc(g, x - 62 + j * 25 + 10.5, 273, 6, P.ca, { lw: 1.5, a: a2 }); }
        txt(g, s, x, 316, 19, P.ink, { a: a2 }); txt(g, p, x, 342, 19, P.ink, { a: a2, w: 500 });
      });
      // regula cadrului de citire
      const a3 = al(b, 3, 0.55); txt(g, 'Regula cadrului de citire', 560, 446, 23, P.ink, { a: a3 });
      const row = (y, lab) => txt(g, lab, x0, y - 22, 19, P.ink, { al: 'left', a: a3, w: 600 });
      row(520, 'normal: codonii se citesc câte trei'); for (let c = 0; c < 9; c++) codon(g, x0 + c * (3 * cell + cg), 520, 3, c % 2 ? P.ach : P.na, a3);
      row(660, 'lipsește un codon întreg: cadrul se păstrează'); for (let c = 0; c < 9; c++) codon(g, x0 + c * (3 * cell + cg), 660, 3, c % 2 ? P.ach : P.na, a3, { empty: c === 3 });
      pill(g, 700, 738, 'distrofină parțial funcțională · Becker', P.ach, { size: 19, a: a3 });
      row(820, 'lipsesc două baze: cadrul se decalează');
      for (let c = 0; c < 3; c++) codon(g, x0 + c * (3 * cell + cg), 820, 3, c % 2 ? P.ach : P.na, a3);
      codon(g, x0 + 3 * (3 * cell + cg), 820, 2, null, a3, { empty: true });
      for (let c = 0; c < 3; c++) codon(g, x0 + 3 * (3 * cell + cg) + 2 * cell + c * (3 * cell + cg), 820, 3, P.ca, a3);
      const xs = x0 + 3 * (3 * cell + cg) + 2 * cell + 3 * (3 * cell + cg) + 30; disc(g, xs, 840, 30, P.blood, { lw: 3, a: a3 }); txt(g, 'STOP', xs, 841, 15, P.ink, { a: a3, w: 800 });
      pill(g, 700, 898, 'distrofina lipsește · Duchenne', P.ca, { size: 19, a: a3 });
    },
  };
}

/* ---------- 14. distrofina și complexul DAPC (static): puncte, tabel, diagnostic diferențial, stație ---------- */
function dapc({ spec }) {
  const o = spec.sceneOpts || {}, m = o.mode || 'puncte', ym = 400;
  const spring = (g, x0, y0, x1, y1, col, a = 1, o2 = {}) => { const n = 11, pts = []; const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; for (let k = 0; k <= n; k++) { const u = k / n, w = k === 0 || k === n ? 0 : (k % 2 ? 1 : -1) * 22; pts.push([x0 + dx * u + nx * w, y0 + dy * u + ny * w]); } if (o2.dash) { path(g, pts, 6, P.dim, { dash: [9, 9], a }); return; } path(g, pts, 17, P.ink, { a }); path(g, pts, 10, col, { a }); };
  const anchors = { puncte: [[330, 540], [600, 240], [760, 376], null, [60, 420]], tabel: [], dd: [], statie: [] }[m];
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      const st = m === 'statie', A = (k) => (st ? 1 : m === 'tabel' ? (b.i < 0 || b.i === k ? 1 : 0.32) : 1);
      const gone = (m === 'puncte' && b.i === 4) || (m === 'dd' && b.i === 0), part = m === 'dd' && b.i === 1;
      // matricea extracelulară: laminina
      const aL = m === 'puncte' ? al(b, 1, 0.55) : A(1); path(g, [[500, 100], [500, 240]], 16, P.ink, { a: aL }); path(g, [[500, 100], [500, 240]], 9, P.ach, { a: aL }); path(g, [[400, 150], [600, 150]], 16, P.ink, { a: aL }); path(g, [[400, 150], [600, 150]], 9, P.ach, { a: aL });
      if (!st) txt(g, 'laminina\n(matricea extracelulară)', 250, 150, 20, P.ach, { a: aL });
      // sarcolema
      box(g, 40, ym - 22, 920, 44, { fill: P.musc, lw: 5, r: 6, dash: gone && m === 'puncte' ? [26, 14] : null });
      if (!st) { txt(g, 'sarcolema', 880, ym - 46, 19, P.musc); txt(g, 'extracelular', 110, ym - 60, 18, P.ink, { w: 500 }); txt(g, 'intracelular', 110, ym + 60, 18, P.ink, { w: 500 }); }
      // distroglicanii α (afară) și β (în membrană)
      const aD = A(1); disc(g, 500, 290, 66, P.ca, { ry: 50, lw: 5, a: aD }); box(g, 470, ym - 52, 60, 108, { fill: P.ca, lw: 5, r: 14, a: aD });
      if (!st) { txt(g, 'α', 500, 291, 26, P.bg, { a: aD }); txt(g, 'β', 500, ym + 1, 24, P.bg, { a: aD }); txt(g, 'distroglicani', 650, 290, 20, P.ca, { a: aD }); }
      // sarcoglicanii
      const aS = A(2); [296, 332, 368, 404].forEach((x) => box(g, x - 14, ym - 44, 28, 88, { fill: P.ab, lw: 4, r: 9, a: aS })); if (!st) txt(g, 'sarcoglicani', 350, ym - 72, 20, P.ab, { a: aS });
      // actina
      const aA = m === 'puncte' ? al(b, 1, 0.55) : A(0); for (let k = 0; k < 19; k++) disc(g, 90 + k * 34, 800 + (k % 2 ? 9 : -9), 19, P.musc, { lw: 3, a: aA }); if (!st) txt(g, 'actina', 800, 800, 22, P.musc, { a: aA });
      // distrofina: resortul dintre actină și β-distroglican
      const aF = m === 'puncte' ? Math.max(al(b, 0, 0.6), al(b, 2, 0.6)) : A(0);
      if (gone) spring(g, 500, ym + 62, 300, 772, P.na, 1, { dash: true }); else if (part) { spring(g, 500, ym + 62, 420, 610, P.na, 1); path(g, [[420, 610], [300, 772]], 5, P.dim, { dash: [8, 8] }); } else spring(g, 500, ym + 62, 300, 772, P.na, aF);
      if (!st) txt(g, gone ? 'distrofina lipsește' : part ? 'distrofină parțial\nfuncțională' : 'distrofina (427 kDa)', 250, 590, 21, P.na, { a: gone || part ? 1 : aF });
      // sintrofinele / distrobrevinele
      const aY = A(3); disc(g, 590, 520, 40, P.nerv, { ry: 28, lw: 4, a: aY }); disc(g, 650, 566, 36, P.nerv, { ry: 26, lw: 4, a: aY }); if (!st) txt(g, 'sintrofine /\ndistrobrevine', 790, 560, 19, P.nerv, { a: aY });
      if (m === 'dd') {
        // ce e în plus față de complex: motoneuronul, nucleul, celula imună
        const a3 = b.i < 0 || b.i === 3 ? 1 : 0.35, a4 = b.i < 0 || b.i === 4 ? 1 : 0.35, a5 = b.i < 0 || b.i === 5 ? 1 : 0.35;
        path(g, [[860, 190], [860, 340]], 12, P.ink, { a: a3 }); path(g, [[860, 190], [860, 340]], 7, P.nerv, { a: a3 }); disc(g, 860, 170, 34, P.nerv, { a: a3 }); txt(g, 'motoneuron', 730, 170, 19, P.nerv, { a: a3 });
        disc(g, 760, 690, 76, P.bg, { ry: 46, lw: 6, a: a4, stroke: P.ink }); txt(g, 'nucleu', 760, 691, 19, P.ink, { a: a4 });
        disc(g, 150, 270, 46, P.na, { a: a5 }); txt(g, 'celulă\nimună', 150, 271, 17, P.bg, { a: a5 }); arrow(g, 186, 306, 240, 366, P.ink, 5, a5);
        const R = [null, null, [350, ym, 96, 70], [860, 190, 70, 110], [760, 690, 100, 66], [170, 300, 96, 96]][b.i]; if (b.i >= 2 && R) ring(g, R[0], R[1], R[2], R[3], 1, P.ink);
      }
    },
  };
}

/* ---------- 15. etapa 1: sarcolema se rupe la contracție (animat) ---------- */
function fibra() {
  const cx = 500, cy = 560, GAP = [-170, 40, 230];
  return {
    home: HOME, anchors: [[110, 470], [890, 470], [445, 368], [150, 318], [690, 290]],
    draw(g, t, b) {
      const c = RED ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2.4), L = 370 * (1 - 0.1 * c), Hh = 118 * (1 + 0.09 * c), top = cy - Hh;
      // vasul de sânge (sus)
      box(g, 60, 100, 880, 84, { fill: P.blood, lw: 5, r: 42 }); txt(g, 'sânge', 150, 142, 21, P.ink);
      // fibra musculară
      box(g, cx - L, top, 2 * L, 2 * Hh, { fill: P.musc, lw: 0, r: 40 });
      for (let k = -8; k <= 8; k++) path(g, [[cx + k * (L / 9.2), top + 30], [cx + k * (L / 9.2), cy + Hh - 30]], 4, P.bg, { a: 0.3 });
      const noDys = shown(b, 1) && b.i !== 0, tear = shown(b, 2) && b.i !== 0 && b.i !== 1;
      box(g, cx - L, top, 2 * L, 2 * Hh, { lw: 9, r: 40 });
      // distrofina: resorturi sub membrană
      for (let k = -4; k <= 4; k++) { const x = cx + k * (L / 4.9); for (const sgn of [-1, 1]) { const y0 = cy + sgn * (Hh - 8), y1 = cy + sgn * (Hh - 52); const pts = [[x, y0], [x - 8, y0 - sgn * 11], [x + 8, y0 - sgn * 22], [x - 8, y0 - sgn * 33], [x, y1]]; if (noDys) path(g, pts, 3, P.bg, { dash: [5, 5], a: 0.55 }); else { path(g, pts, 9, P.ink); path(g, pts, 5, P.na); } } }
      txt(g, noDys ? 'fără distrofină' : 'distrofina', cx, cy, 24, P.bg);
      // microleziunile
      if (tear) GAP.forEach((dx) => { const x = cx + dx; g.fillStyle = P.bg; g.fillRect(x - 17, top - 8, 34, 16); path(g, [[x - 17, top], [x - 26, top - 14]], 5, P.ink); path(g, [[x + 17, top], [x + 26, top - 14]], 5, P.ink); });
      if (tear) txt(g, 'microleziuni', 445, top - 34, 19, P.ink, { a: al(b, 2, 0.55), w: 600 });
      // Ca²⁺ intră
      if (shown(b, 3) && tear) { const a = al(b, 3, 0.5); GAP.slice(0, 2).forEach((dx, k) => flow(g, [[cx + dx - 60, top - 150], [cx + dx, top - 10], [cx + dx + 10, top + 90]], t, P.ca, 4, a, 9, 0.35 + k * 0.05)); txt(g, 'Ca²⁺', 232, 318, 24, P.ca, { a }); }
      // CK iese în sânge
      if (shown(b, 4) && tear) { const a = al(b, 4, 0.5); flow(g, [[cx + 210, top + 70], [cx + 230, top - 10], [cx + 250, 190], [cx + 300, 144]], t, P.nerv, 4, a, 9, 0.3); pill(g, 770, 142, 'CK serică crescută', P.ink, { size: 20, a, fill: P.bg }); txt(g, 'CK', cx + 290, top - 110, 22, P.nerv, { a }); }
      txt(g, 'fibra musculară în contracție', cx, cy + Hh + 46, 19, P.musc);
    },
  };
}

/* ---------- 16. etapa 2 (calciul, animat) și etapa 3 (mitocondria, static) ---------- */
function interior({ spec }) {
  const o = spec.sceneOpts || {};
  const mito = (g, x, y, rx, ry, a = 1) => { disc(g, x, y, rx, P.ach, { ry, lw: 6, a }); g.save(); g.globalAlpha *= a; for (let k = -3; k <= 3; k++) { const xx = x + k * rx * 0.24; path(g, [[xx, y - ry * 0.55], [xx + rx * 0.08, y], [xx, y + ry * 0.55]], 5, P.bg, { a: 0.55 }); } g.restore(); };
  if (o.mode === 'mito') return {
    home: HOME, anchors: [[130, 250], [740, 190], [130, 530], [250, 850]],
    draw(g, t, b) {
      mito(g, 430, 320, 300, 150); txt(g, 'mitocondria', 430, 130, 22, P.ach);
      // A: Ca²⁺ în mitocondrie → fără ATP
      const a0 = al(b, 0, 0.5); for (let k = 0; k < 16; k++) disc(g, 220 + (k % 8) * 58, 280 + Math.floor(k / 8) * 80 + (k % 2) * 14, 10, P.ca, { lw: 2, a: a0 });
      pill(g, 300, 222, 'Ca²⁺ în exces', P.ca, { size: 19, a: a0, fill: P.bg }); pill(g, 560, 430, 'ATP', P.ink, { size: 22, a: a0 }); path(g, [[520, 405], [600, 455]], 6, P.ink, { a: a0 });
      // citocromul C → caspaze
      const a1 = al(b, 1, 0.5); if (shown(b, 1)) { flow(g, [[690, 300], [780, 290], [850, 330]], t, P.nerv, 3, a1, 9, 0.35); pill(g, 850, 250, 'citocrom C', P.nerv, { size: 19, a: a1 }); arrow(g, 850, 350, 850, 400, P.ink, 5, a1); pill(g, 850, 430, 'caspaze', P.ink, { size: 19, a: a1 }); arrow(g, 850, 460, 850, 510, P.ink, 5, a1); pill(g, 835, 556, 'moarte celulară\nprogramată', P.ink, { size: 18, a: a1 }); }
      // B: ROS
      const a2 = al(b, 2, 0.5); if (shown(b, 2)) { pill(g, 200, 530, 'ROS', P.ab, { size: 24, a: a2 }); [['lipidele\nmembranare', 130], ['proteinele\ncontractile', 340], ['ADN-ul\nmitocondrial', 550]].forEach(([s, x]) => { arrow(g, 200 + (x - 200) * 0.2, 566, x, 640, P.ab, 5, a2); pill(g, x, 690, s, P.ink, { size: 18, a: a2 }); }); }
      if (shown(b, 3)) pill(g, 470, 850, 'necroză · lactat seric crescut', P.ink, { size: 22, a: al(b, 3, 0.5), fill: P.bg });
    },
  };
  return {
    home: HOME, anchors: [[100, 540], [240, 232], [450, 640], [890, 330]],
    draw(g, t, b) {
      // fibra, cu sarcolema sus (două microfisuri)
      box(g, 70, 190, 860, 690, { fill: null, stroke: P.musc, lw: 10, r: 46 });
      const tear = shown(b, 1) && b.i !== 0; if (tear) for (const x of [330, 600]) { g.fillStyle = P.bg; g.fillRect(x - 22, 178, 44, 24); }
      txt(g, 'extracelular', 840, 150, 19, P.ink, { w: 500 }); for (let k = 0; k < 11; k++) disc(g, 180 + k * 52, 112 + (k % 3) * 22, 9, P.ca, { lw: 2 }); txt(g, 'Ca²⁺', 110, 134, 22, P.ca);
      // reticulul sarcoplasmatic + SERCA
      const a0 = al(b, 0, 0.6); box(g, 120, 560, 250, 230, { fill: null, stroke: P.na, lw: 8, r: 60, a: a0 }); box(g, 170, 610, 150, 130, { fill: null, stroke: P.na, lw: 6, r: 40, a: a0 });
      txt(g, 'reticul\nsarcoplasmatic', 245, 500, 19, P.na, { a: a0 }); pill(g, 392, 610, 'SERCA', P.ink, { size: 17, a: a0 });
      for (let k = 0; k < 6; k++) disc(g, 150 + (k % 3) * 95, 588 + Math.floor(k / 3) * 176, 9, P.ca, { lw: 2, a: a0 });
      // proteinele contractile
      const eat = shown(b, 2) && b.i !== 0 && b.i !== 1; for (let k = 0; k < 4; k++) path(g, [[480, 690 + k * 38], [800, 690 + k * 38]], 12, P.musc, eat ? { dash: [38, 22], cap: 'butt' } : { cap: 'butt' });
      txt(g, 'proteine contractile', 640, 852, 19, P.musc);
      if (act(b, 0) && b.i === 0) flow(g, [[340, 640], [480, 700], [640, 720], [480, 760], [370, 720]], t, P.ca, 4, 1, 9, 0.3);
      // mitocondria
      mito(g, 720, 400, 150, 76); txt(g, 'mitocondrie', 720, 300, 19, P.ach);
      // 1: Ca²⁺ intră prin microfisuri și se adună
      if (tear) { const a = al(b, 1, 0.55), p = prog(b, 1, 0.9); for (const x of [330, 600]) flow(g, [[x - 20, 120], [x, 196], [x + 14, 300]], t, P.ca, 4, a, 9, 0.4); const n = Math.round(p * 26); for (let k = 0; k < n; k++) disc(g, 150 + ((k * 137) % 400), 250 + ((k * 89) % 200), 9, P.ca, { lw: 2, a }); }
      // 2: enzimele activate
      if (eat) { const a = al(b, 2, 0.55); [[520, 660], [700, 742]].forEach(([x, y], k) => { const mth = 0.25 + (RED ? 0.2 : 0.2 * Math.abs(Math.sin(t * 5 + k))); g.save(); g.globalAlpha *= a; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 26, mth, TAU - mth); g.closePath(); g.fillStyle = P.nerv; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 3; g.stroke(); g.restore(); }); txt(g, 'enzime activate', 610, 610, 19, P.nerv, { a }); }
      // 3: Ca²⁺ în mitocondrie → colaps energetic
      if (shown(b, 3) && tear) { const a = al(b, 3, 0.55); flow(g, [[480, 330], [600, 380], [700, 400]], t, P.ca, 3, a, 9, 0.4); for (let k = 0; k < 6; k++) disc(g, 640 + k * 32, 400 + (k % 2 ? 16 : -16), 8, P.ca, { lw: 2, a }); pill(g, 760, 520, 'colaps energetic', P.ink, { size: 19, a, fill: P.bg }); }
    },
  };
}

/* ---------- 17. etapa 4: ciclul necroză – inflamație – regenerare (animat) ---------- */
function ciclu() {
  const cx = 440, cy = 430, R = 270, N = [['necroza\nfibrei', 'alb'], ['macrofage M1\n+ neutrofile', 'portocaliu'], ['macrofage M2\nIGF-1, TGF-β', 'verde'], ['celule stem\n(mioblaste)', 'galben'], ['fibre noi', 'roz']];
  const pos = (k) => { const an = -Math.PI / 2 + (k * TAU) / 5; return [cx + Math.cos(an) * R, cy + Math.sin(an) * R]; };
  const beat = [0, 1, 2, 3, 3];
  return {
    home: HOME, anchors: [[340, 160], [800, 290], [700, 700], [150, 700], [350, 340], [620, 800]],
    draw(g, t, b) {
      for (let k = 0; k < 5; k++) { const a0 = -Math.PI / 2 + (k * TAU) / 5 + 0.34, a1 = -Math.PI / 2 + ((k + 1) * TAU) / 5 - 0.34; const vis = shown(b, beat[(k + 1) % 5]) && shown(b, beat[k]) && (k < 4 || shown(b, 4)); g.save(); g.globalAlpha = vis ? 1 : 0.25; g.strokeStyle = P.ink; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, R, a0, a1); g.stroke(); g.restore(); const ex = cx + Math.cos(a1) * R, ey = cy + Math.sin(a1) * R; arrow(g, ex - Math.cos(a1 + Math.PI / 2) * 4, ey - Math.sin(a1 + Math.PI / 2) * 4, ex + Math.cos(a1 + Math.PI / 2) * 10, ey + Math.sin(a1 + Math.PI / 2) * 10, P.ink, 5, vis ? 1 : 0.25); }
      N.forEach(([s, c], k) => { const [x, y] = pos(k); pill(g, x, y, s, colOf(c), { size: 20, a: shown(b, beat[k]) ? (b.i < 0 || b.i === beat[k] || b.i >= 4 ? 1 : 0.5) : 0.25, fill: P.bg }); });
      txt(g, '0–72 h', pos(1)[0] + 6, pos(1)[1] - 58, 18, P.ink, { w: 600, a: shown(b, 1) ? 1 : 0.25 }); txt(g, 'zilele 3–7', pos(2)[0] + 16, pos(2)[1] + 58, 18, P.ink, { w: 600, a: shown(b, 2) ? 1 : 0.25 });
      // rezerva de celule stem, din mijloc: se golește cu fiecare tură
      const laps = b.i === 4 ? Math.floor((RED ? 2 : b.bt * 0.35)) : b.i > 4 || b.i < 0 ? 9 : 0, left = Math.max(2, 12 - laps * 2);
      for (let k = 0; k < 12; k++) disc(g, cx - 66 + (k % 4) * 44, cy - 34 + Math.floor(k / 4) * 44, 15, k < left ? P.nerv : null, { lw: 3, stroke: k < left ? P.ink : P.dim, dash: k < left ? null : [5, 5] });
      txt(g, 'rezerva de celule stem', cx, cy + 112, 18, P.ink, { w: 600 });
      if (b.i === 4 && !RED) { const an = -Math.PI / 2 + ((b.bt * 0.35) % 1) * TAU; disc(g, cx + Math.cos(an) * R, cy + Math.sin(an) * R, 16, P.ink, { lw: 0 }); }
      if (shown(b, 4)) txt(g, 'de sute de ori', cx, cy - 92, 19, P.ink, { a: al(b, 4, 0.5) });
      // TGF-β în exces → fibroză
      if (shown(b, 5)) { const a = al(b, 5, 0.5), [x, y] = pos(2); arrow(g, x + 60, y + 50, 760, 760, P.ink, 5, a); pill(g, 770, 810, 'TGF-β în exces →\nfibroblaste → fibroză', P.ink, { size: 19, a }); }
    },
  };
}

/* ---------- 18. etapa 5: fibrele sunt înlocuite cu colagen și grăsime (animat) ---------- */
function sectiune({ spec }) {
  const o = spec.sceneOpts || {}, st = o.mode === 'statie', cx = 500, cy = 470, F = [];
  for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) { if (Math.abs(q + r) > 2) continue; F.push([cx + (q + r / 2) * 112, cy + r * 97]); }
  const ORD = [4, 11, 16, 1, 8, 13, 6, 17, 2, 10, 14, 5];
  return {
    home: HOME, anchors: st ? [] : [[36, 150], [120, 800], [960, 150], [660, 800]],
    draw(g, t, b) {
      const p0 = st ? 1 : prog(b, 0, 0.7), p2 = st ? 1 : prog(b, 2, 0.85), p3 = st ? 1 : prog(b, 3, 0.6), Rr = 300 + 22 * p3;
      disc(g, cx, cy, Rr, null, { lw: 7 });
      // colagenul dintre fibre
      if (st || shown(b, 0)) { g.save(); g.beginPath(); g.arc(cx, cy, Rr - 6, 0, TAU); g.clip(); F.forEach(([x, y], k) => F.forEach(([x2, y2], j) => { if (j <= k) return; const d = Math.hypot(x2 - x, y2 - y); if (d < 120) { const mx = (x + x2) / 2, my = (y + y2) / 2, nx = -(y2 - y) / d, ny = (x2 - x) / d; path(g, [[mx - nx * 60, my - ny * 60], [mx + nx * 60, my + ny * 60]], 3 + 9 * p0, P.ink, { a: st ? 1 : al(b, 0, 0.7) }); } })); g.restore(); }
      const nFat = Math.round(p2 * ORD.length);
      F.forEach(([x, y], k) => { const fat = (st || shown(b, 2)) && ORD.indexOf(k) > -1 && ORD.indexOf(k) < nFat; disc(g, x, y, fat ? 46 : 50 - 6 * p0, fat ? P.nerv : P.musc, { lw: 4 }); if (fat) disc(g, x + 24, y - 22, 8, P.bg, { lw: 0, a: 0.5 }); });
      if (st) return;
      if (shown(b, 0)) { pill(g, 160, 150, 'colagen I și III', P.ink, { size: 20, a: al(b, 0, 0.5) }); txt(g, 'miofibroblaste', 160, 200, 18, P.ink, { a: al(b, 0, 0.5), w: 600 }); }
      if (shown(b, 1)) { const a = al(b, 1, 0.5); [[150, 850], [200, 880], [250, 850]].forEach(([x, y]) => disc(g, x, y, 15, P.ca, { a })); txt(g, 'FAPs', 200, 808, 20, P.ca, { a }); arrow(g, 290, 862, 380, 862, P.ink, 5, a); disc(g, 430, 862, 28, P.musc, { a, lw: 4 }); txt(g, 'normal:\nregenerare', 540, 862, 18, P.ink, { a, w: 600 }); }
      if (shown(b, 2)) { const a = al(b, 2, 0.5); pill(g, 860, 150, 'adipocite', P.nerv, { size: 20, a }); txt(g, 'FAPs →\nadipogeneză', 870, 208, 18, P.ink, { a, w: 600 }); }
      if (shown(b, 3)) pill(g, 800, 830, 'mușchi mai mare,\ndar mai slab', P.ink, { size: 20, a: al(b, 3, 0.5) });
    },
  };
}

/* ---------- 19. copilul cu distrofie Duchenne + semnul Gowers (static) ---------- */
function copil() {
  const limb = (g, pts, w, a = 1) => { path(g, pts, w + 9, P.ink, { a }); path(g, pts, w, P.skin, { a }); };
  const stick = (g, x, y, J, n) => { // J: cap, umăr, șold, genunchi, picior, mână
    path(g, [[x + 6, y + 258], [x + 214, y + 258]], 3, P.dim);
    const [hd, sh, hp, kn, ft, hn] = J.map(([px, py]) => [x + px, y + py]);
    path(g, [sh, hp, kn, ft], 9, P.ink); path(g, [sh, hn], 8, P.ink); disc(g, hd[0], hd[1], 19, P.skin, { lw: 4 });
    disc(g, x + 22, y + 26, 17, P.bg, { lw: 3 }); txt(g, String(n), x + 22, y + 27, 19, P.ink);
  };
  return {
    home: HOME, anchors: [[345, 850], [470, 95], [345, 420], [150, 760], [165, 500], [350, 300], [380, 130]],
    draw(g, t, b) {
      path(g, [[60, 880], [440, 880]], 4, P.dim);
      // brațul din spate, trunchiul cu lordoză, picioarele (mers pe vârfuri)
      limb(g, [[282, 262], [248, 370], [262, 470]], 26);
      const trunk = [[285, 248], [268, 320], [300, 410], [262, 500]]; limb(g, trunk, 78);
      limb(g, [[262, 500], [286, 650]], 44); limb(g, [[286, 650], [270, 800]], 34);
      disc(g, 248, 720, 36, P.musc, { ry: 66, lw: 5, a: 1 }); // gamba mărită
      limb(g, [[270, 800], [322, 862]], 24); // piciorul, cu călcâiul ridicat
      path(g, [[250, 812], [250, 872]], 3, P.ink, { dash: [5, 6], a: al(b, 0, 0.4) });
      disc(g, 300, 165, 60, P.skin, { lw: 6 }); disc(g, 322, 156, 6, P.bg, { lw: 0 }); path(g, [[318, 190], [340, 190]], 4, P.bg);
      // curbura lombară
      const lor = []; for (let k = 0; k <= 12; k++) { const u = k / 12; lor.push([222 + Math.sin(u * Math.PI) * 44, 330 + u * 170]); } path(g, lor, 5, P.ink, { dash: [9, 8], a: al(b, 2, 0.35) });
      txt(g, 'lordoză', 130, 400, 19, P.ink, { a: al(b, 2, 0.4), w: 600 }); txt(g, 'gambe mari,\ndar slabe', 108, 700, 19, P.musc, { a: al(b, 3, 0.5) }); txt(g, 'pe vârfuri', 150, 850, 19, P.ink, { a: al(b, 0, 0.4), w: 600 });
      // semnul Gowers în 4 timpi
      const aG = al(b, 1, 0.55); g.save(); g.globalAlpha = aG; txt(g, 'Semnul Gowers', 720, 96, 24);
      box(g, 480, 130, 480, 600, { lw: 3, r: 18, stroke: P.dim });
      stick(g, 490, 150, [[52, 168], [74, 182], [150, 122], [172, 196], [196, 256], [64, 256]], 1);
      stick(g, 730, 150, [[66, 128], [92, 140], [170, 118], [150, 190], [152, 256], [146, 186]], 2);
      stick(g, 490, 440, [[102, 44], [112, 72], [152, 122], [140, 188], [142, 256], [146, 152]], 3);
      stick(g, 730, 440, [[130, 28], [130, 58], [130, 124], [130, 190], [130, 256], [146, 128]], 4);
      arrow(g, 700, 280, 735, 280, P.ink, 5); arrow(g, 760, 420, 700, 455, P.ink, 5); arrow(g, 700, 570, 735, 570, P.ink, 5);
      txt(g, 'se sprijină cu mâinile pe podea, pe genunchi,\napoi pe coapse: „urcă pe el însuși”', 720, 790, 18, P.ink, { w: 600 }); g.restore();
    },
  };
}

export const SCENES = { jnm, placa, atac, timus, prag, cards, schema, fata, gena, dapc, fibra, interior, ciclu, sectiune, copil };
