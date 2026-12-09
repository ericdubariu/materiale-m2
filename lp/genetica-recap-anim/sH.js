// Scene noi pentru Genetică LP 6 (Arborele genealogic, ereditatea monogenică, ABO și Rh): copertă, legenda simbolurilor,
// arbori genealogici desenați din date (exemplele tipice AD / AR / XD / XR și exercițiul cu hemofilia), pătratul Punnett,
// tabelul de segregare, sinteza antigenelor ABO (locusul H + locusul I, Bombay).
import { bg, HOME, C, OUT, panel, txt, pill, dot, ell, arr, ring, st, on, clamp, lerp, ease } from './gk.js';

const wrap = (s, max) => { if (s.length <= max) return s; const m = s.length / 2; let best = -1; for (let i = 0; i < s.length; i++) if (s[i] === ' ' && (best < 0 || Math.abs(i - m) < Math.abs(best - m))) best = i; return best < 0 ? s : s.slice(0, best) + '\n' + s.slice(best + 1); };
function spread(A) { const seen = {}; return A.map(([x, y]) => { const k = x + ',' + y; const n = seen[k] = (seen[k] || 0) + 1; return [x, y + (n - 1) * 62]; }); }
const AFF = '#ff7c90', CAR = '#ffe36e';

/* ---------- simbolurile (pătrat, cerc, romb, sarcină, avort) ---------- */
// p: { s: 'm'|'f'|'u'|'p'|'ab', aff, car (punct), het (jumătate), dec, pro, adop }
function sym(g, x, y, r, p, a = 1) {
  g.save(); g.globalAlpha *= clamp(a);
  const fill = p.aff ? AFF : '#f1fff5';
  const path = new Path2D();
  if (p.s === 'm') path.rect(x - r, y - r, 2 * r, 2 * r);
  else if (p.s === 'f') path.arc(x, y, r, 0, Math.PI * 2);
  else if (p.s === 'ab') { path.moveTo(x, y - r * 0.8); path.lineTo(x + r * 0.8, y + r * 0.6); path.lineTo(x - r * 0.8, y + r * 0.6); path.closePath(); }
  else { path.moveTo(x, y - r * 1.15); path.lineTo(x + r * 1.15, y); path.lineTo(x, y + r * 1.15); path.lineTo(x - r * 1.15, y); path.closePath(); }
  g.fillStyle = p.s === 'ab' ? '#9fb7a8' : fill; g.fill(path);
  if (p.het) { g.save(); g.clip(path); g.fillStyle = AFF; g.fillRect(x, y - r * 1.3, r * 1.3, r * 2.6); g.restore(); }
  g.strokeStyle = OUT; g.lineWidth = 5; g.stroke(path);
  if (p.s === 'p') txt(g, 'P', x, y, r * 0.9, OUT, { stroke: false });
  if (p.car) dot(g, x, y, r * 0.3, OUT, { ow: 0 });
  if (p.dec) { g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.moveTo(x - r * 1.3, y + r * 1.3); g.lineTo(x + r * 1.3, y - r * 1.3); g.stroke(); }
  if (p.adop) { g.strokeStyle = C.cream; g.lineWidth = 4; g.beginPath(); g.moveTo(x - r * 1.5, y - r * 1.4); g.lineTo(x - r * 1.5, y + r * 1.4); g.moveTo(x + r * 1.5, y - r * 1.4); g.lineTo(x + r * 1.5, y + r * 1.4); g.stroke(); }
  if (p.pro) arr(g, x - r * 2.6, y + r * 2.2, x - r * 1.25, y + r * 1.0, C.hi, 6);
  g.restore();
}
const line = (g, pts, col = '#eafff1', w = 4, dbl = false) => { g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.stroke(); if (dbl) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1] + 9); for (const p of pts.slice(1)) g.lineTo(p[0], p[1] + 9); g.stroke(); } g.restore(); };

/* ---------- arborele genealogic din date ---------- */
// T = { gens: n, P: { id: [gen, x(0–1), {s, aff, car, het, dec, pro, adop}, eticheta?] }, cpl: [[a, b, consang]], kids: [[indexCuplu, [ids], gemeni: [[a, b, 'mz'|'dz']]]] }
function tree(g, T, X, Y, W, H, o = {}) {
  const a = o.a ?? 1, r = o.r || 22, gy = (gen) => Y + 40 + (gen - 1) * ((H - 80) / Math.max(1, T.gens - 1));
  const pos = {}; for (const [id, [gen, fx]] of Object.entries(T.P)) pos[id] = [X + 40 + fx * (W - 80), gy(gen)];
  g.save(); g.globalAlpha *= clamp(a);
  T.cpl.forEach(([p1, p2, cons]) => line(g, [[pos[p1][0] + r, pos[p1][1]], [pos[p2][0] - r, pos[p2][1]]], '#eafff1', 4, !!cons));
  (T.kids || []).forEach(([ci, ids, tw = []]) => {
    const [p1, p2] = T.cpl[ci]; const mx = (pos[p1][0] + pos[p2][0]) / 2, my = pos[p1][1];
    const cy = pos[ids[0]][1] - r - 26;
    const twinOf = {}; tw.forEach(([u, v, k]) => { twinOf[u] = [u, v, k]; twinOf[v] = [u, v, k]; });
    const tops = []; const done = new Set();
    ids.forEach((id) => { if (done.has(id)) return; if (twinOf[id]) { const [u, v, k] = twinOf[id]; const tx = (pos[u][0] + pos[v][0]) / 2; tops.push(tx); line(g, [[tx, cy], [pos[u][0], pos[u][1] - r]]); line(g, [[tx, cy], [pos[v][0], pos[v][1] - r]]); if (k === 'mz') { const yy = (cy + pos[u][1] - r) / 2; line(g, [[(tx + pos[u][0]) / 2, yy], [(tx + pos[v][0]) / 2, yy]]); } done.add(u); done.add(v); } else { tops.push(pos[id][0]); line(g, [[pos[id][0], cy], [pos[id][0], pos[id][1] - r]]); done.add(id); } });
    line(g, [[Math.min(...tops), cy], [Math.max(...tops), cy]]); line(g, [[mx, my], [mx, cy]]);
  });
  for (const [id, [gen, fx, p, lab]] of Object.entries(T.P)) { sym(g, pos[id][0], pos[id][1], r, p); if (o.nums !== false) txt(g, lab || id.replace(/^[A-Z]+/, ''), pos[id][0], pos[id][1] + r + 18, 14, C.dim, { w: 700 }); }
  if (o.roman !== false) for (let k = 1; k <= T.gens; k++) txt(g, ['I', 'II', 'III', 'IV', 'V'][k - 1], X + 14, gy(k), 18, C.hi);
  g.restore();
  return pos;
}

// exemplele tipice, desenate după caracteristicile din caiet
const M = (s, o = {}) => ({ s, ...o });
export const TREES = {
  AD: { gens: 3, P: { a1: [1, 0.3, M('m', { aff: 1 })], a2: [1, 0.55, M('f')], b1: [2, 0.12, M('m', { aff: 1 })], b2: [2, 0.32, M('f')], b3: [2, 0.52, M('f', { aff: 1 })], b4: [2, 0.72, M('m')], b5: [2, 0.92, M('m')], c1: [3, 0.62, M('m', { aff: 1 })], c2: [3, 0.85, M('f')] }, cpl: [['a1', 'a2'], ['b3', 'b5']], kids: [[0, ['b1', 'b2', 'b3', 'b4']], [1, ['c1', 'c2']]] },
  AR: { gens: 3, P: { a1: [1, 0.3, M('m')], a2: [1, 0.55, M('f')], b1: [2, 0.12, M('m')], b2: [2, 0.32, M('f', { aff: 1 })], b3: [2, 0.52, M('m')], b4: [2, 0.72, M('f')], b5: [2, 0.92, M('m')], c1: [3, 0.7, M('m')], c2: [3, 0.92, M('f')] }, cpl: [['a1', 'a2'], ['b4', 'b5']], kids: [[0, ['b1', 'b2', 'b3', 'b4']], [1, ['c1', 'c2']]] },
  XD: { gens: 3, P: { a1: [1, 0.3, M('m', { aff: 1 })], a2: [1, 0.55, M('f')], b1: [2, 0.12, M('f', { aff: 1 })], b2: [2, 0.32, M('m')], b3: [2, 0.52, M('f', { aff: 1 })], b4: [2, 0.72, M('m')], b5: [2, 0.92, M('m')], c1: [3, 0.55, M('m', { aff: 1 })], c2: [3, 0.72, M('f')], c3: [3, 0.9, M('f', { aff: 1 })] }, cpl: [['a1', 'a2'], ['b3', 'b5']], kids: [[0, ['b1', 'b2', 'b3', 'b4']], [1, ['c1', 'c2', 'c3']]] },
  XR: { gens: 3, P: { a1: [1, 0.3, M('m')], a2: [1, 0.55, M('f', { car: 1 })], b1: [2, 0.12, M('m', { aff: 1 })], b2: [2, 0.32, M('f')], b3: [2, 0.52, M('f', { car: 1 })], b4: [2, 0.72, M('m')], b5: [2, 0.92, M('m')], c1: [3, 0.62, M('m', { aff: 1 })], c2: [3, 0.85, M('f')] }, cpl: [['a1', 'a2'], ['b3', 'b5']], kids: [[0, ['b1', 'b2', 'b3', 'b4']], [1, ['c1', 'c2']]] },
  // caietul pag. 62, exercițiul 3 (hemofilie): purtătoarele deduse au punct
  HEM: { gens: 4, P: { i1: [1, 0.4, M('f'), '1'], i2: [1, 0.6, M('m', { aff: 1 }), '2'], ii5: [2, 0.06, M('m'), '5'], ii1: [2, 0.22, M('f', { car: 1 }), '1'], ii2: [2, 0.45, M('m', { aff: 1 }), '2'], ii3: [2, 0.66, M('f', { car: 1 }), '3'], ii4: [2, 0.84, M('f', { car: 1 }), '4'], iii1: [3, 0.06, M('m', { dec: 1 }), '1'], iii2: [3, 0.24, M('m', { aff: 1 }), '2'], iii3: [3, 0.42, M('f'), '3'], iv1: [4, 0.24, M('m'), '1'], iv2: [4, 0.42, M('p', { pro: 1 }), '2'] }, cpl: [['i1', 'i2'], ['ii5', 'ii1'], ['iii2', 'iii3']], kids: [[0, ['ii1', 'ii2', 'ii3', 'ii4'], [['ii3', 'ii4', 'mz']]], [1, ['iii1', 'iii2']], [2, ['iv1', 'iv2']]] },
};

// sceneOpts: { tree: 'HEM', map: [[ids]…], notes: [text…] }
export function pedigree({ spec }) {
  const o = spec.sceneOpts || {}; const T = TREES[o.tree] || TREES.AD; const map = o.map || [];
  const X = 30, Y = 70, W = 940, H = o.notes ? 600 : 760;
  const pos0 = {}; for (const [id, [gen, fx]] of Object.entries(T.P)) pos0[id] = [X + 40 + fx * (W - 80), Y + 40 + (gen - 1) * ((H - 80) / Math.max(1, T.gens - 1))];
  const anchors = spread(map.map((ids) => { const p = pos0[ids[0]]; return p ? [p[0] - 70, p[1] - 30] : [40, 700]; }));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      if (o.title) txt(g, o.title, 500, 40, 21, C.hi);
      const pos = tree(g, T, X, Y, W, H, { r: 26 });
      if (b.i >= 0) (map[b.i] || []).forEach((id) => { if (pos[id]) ring(g, pos[id][0], pos[id][1], 46, 46, st(b, b.i)); });
      if (o.notes) { panel(g, 30, 700, 940, 210); o.notes.forEach((s, k) => txt(g, s, 500, 740 + k * 44, 19, k === b.i ? C.hi : C.cream, { w: 700 })); }
    },
  };
}

// cele 4 tipuri de transmitere, câte un arbore mic
export function modes({ spec }) {
  const o = spec.sceneOpts || {}; const L = o.trees || ['AD', 'AR', 'XD', 'XR']; const map = o.map || [[0], [1], [2], [3]];
  const names = { AD: 'autozomal dominant', AR: 'autozomal recesiv', XD: 'dominant legat de X', XR: 'recesiv legat de X' };
  const pos = [[20, 62], [500, 62], [20, 490], [500, 490]];
  const anchors = spread(map.map((m) => [pos[m[0]][0] + 18, pos[m[0]][1] + 18]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      L.forEach((k, j) => {
        const [x, y] = pos[j], lit = b.i >= 0 && (map[b.i] || []).includes(j), a = b.i < 0 || lit ? 1 : 0.38;
        panel(g, x, y, 470, 412, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3 });
        txt(g, names[k], x + 235, y + 30, 20, lit ? C.hi : C.cream, { alpha: a });
        tree(g, TREES[k], x + 10, y + 50, 450, 340, { a, r: 15, nums: false });
      });
      txt(g, 'roșu = bolnav · punct = purtătoare', 500, 918, 17, C.dim);
    },
  };
}

/* ---------- legenda simbolurilor (static) ---------- */
const LEG = [
  [M('m'), 'bărbat sănătos'], [M('f'), 'femeie sănătoasă'], [M('u'), 'sex neprecizat'], [M('m', { aff: 1 }), 'afectat (bolnav)'],
  [M('f', { het: 1 }), 'heterozigot dedus'], [M('f', { car: 1 }), 'purtătoare legată de X'], [M('m', { dec: 1 }), 'decedat'], [M('ab'), 'avort spontan'],
  [M('p'), 'sarcină în curs'], [M('m', { pro: 1 }), 'proband (săgeată)'], [M('f', { adop: 1 }), 'adoptat'], ['twin', 'gemeni (cu bară: monozigoți)'],
  ['mar', 'linie de căsătorie'], ['cons', 'căsătorie consangvină'], ['sib', 'fratrie (linia copiilor)'], ['roman', 'I, II… generații · 1, 2… persoane'],
];
export function symbols({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [];
  const cw = 235, ch = 205, pos = LEG.map((_, k) => [20 + (k % 4) * (cw + 10), 62 + Math.floor(k / 4) * (ch + 8)]);
  const anchors = spread(map.map((m) => [pos[m[0]][0] + 12, pos[m[0]][1] + 12]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      LEG.forEach(([p, lab], k) => {
        const [x, y] = pos[k], lit = b.i >= 0 && (map[b.i] || []).includes(k), a = b.i < 0 || lit ? 1 : 0.4;
        panel(g, x, y, cw, ch, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3 });
        const cx = x + cw / 2, cy = y + 80;
        g.save(); g.globalAlpha *= a;
        if (typeof p === 'object') sym(g, cx + (p.pro ? 20 : 0), cy, 30, p);
        else if (p === 'twin') { line(g, [[cx, cy - 40], [cx - 45, cy + 20]]); line(g, [[cx, cy - 40], [cx + 45, cy + 20]]); line(g, [[cx - 22, cy - 10], [cx + 22, cy - 10]]); sym(g, cx - 50, cy + 42, 20, M('m')); sym(g, cx + 50, cy + 42, 20, M('m')); }
        else if (p === 'mar' || p === 'cons') { sym(g, cx - 65, cy, 24, M('m')); sym(g, cx + 65, cy, 24, M('f')); line(g, [[cx - 41, cy], [cx + 41, cy]], '#eafff1', 4, p === 'cons'); }
        else if (p === 'sib') { line(g, [[cx, cy - 50], [cx, cy - 25]]); line(g, [[cx - 60, cy - 25], [cx + 60, cy - 25]]); [-60, 0, 60].forEach((dx, j) => { line(g, [[cx + dx, cy - 25], [cx + dx, cy + 5]]); sym(g, cx + dx, cy + 25, 18, M(j === 1 ? 'f' : 'm')); }); }
        else { txt(g, 'II/3', cx, cy, 40, C.hi); }
        g.restore();
        txt(g, wrap(lab, 22), cx, y + ch - 40, 17, lit ? C.hi : C.cream, { alpha: a, w: 700 });
      });
    },
  };
}

/* ---------- pătratul Punnett (static) ---------- */
// sceneOpts: { mode: 'AD'|'AR'|'XD'|'XR', p1: [g1, g2] (mama / părintele 1), p2: [g1, g2], l1, l2, res, foot }
function isAff(mode, gt) {
  const big = (gt.match(/[A-Z](?!\w)/g) || []); // nefolosit
  if (mode === 'AD') return /A/.test(gt);
  if (mode === 'AR') return gt === 'aa';
  const xs = gt.match(/X[ᴬᵃ]/g) || [], male = /Y/.test(gt);
  if (mode === 'XD') return xs.some((x) => x === 'Xᴬ');
  if (mode === 'XR') return male ? xs[0] === 'Xᵃ' : xs.every((x) => x === 'Xᵃ');
  return false;
}
function isCar(mode, gt) { return (mode === 'AR' && gt === 'Aa') || (mode === 'XR' && !/Y/.test(gt) && /Xᴬ/.test(gt) && /Xᵃ/.test(gt)); }
const join = (a, b) => { const ord = (s) => (s === 'Y' ? 2 : /[A-Zᴬ]/.test(s.replace('X', '')) || s === 'A' ? 0 : 1); return [a, b].sort((u, v) => ord(u) - ord(v)).join(''); };
export function punnett({ spec }) {
  const o = spec.sceneOpts || {}; const p1 = o.p1 || ['A', 'a'], p2 = o.p2 || ['a', 'a'], mode = o.mode || 'AD';
  const x0 = 300, y0 = 230, cs = 220;
  return {
    home: HOME, anchors: [[60, 80], [x0 - 20, y0 - 20], [60, 760]],
    draw(g, t, b) {
      bg(g);
      pill(g, 500, 75, 640, 64, C.hi, `${o.l1 || 'părintele 1'} ${p1.join('')}  ×  ${o.l2 || 'părintele 2'} ${p2.join('')}`, { size: 24 });
      p1.forEach((gm, k) => { dot(g, x0 - 70, y0 + cs * (k + 0.5), 42, C.mat); txt(g, gm, x0 - 70, y0 + cs * (k + 0.5), 28, OUT, { stroke: false }); });
      p2.forEach((gm, k) => { dot(g, x0 + cs * (k + 0.5), y0 - 70, 42, C.pat); txt(g, gm, x0 + cs * (k + 0.5), y0 - 70, 28, OUT, { stroke: false }); });
      const show = b.i < 0 || b.i >= 1 ? (b.i === 1 ? st(b, 1) : 1) : 0;
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
        const gt = join(p1[r], p2[c]), af = isAff(mode, gt), ca = isCar(mode, gt);
        g.save(); g.globalAlpha *= 0.3 + 0.7 * show;
        g.fillStyle = af ? 'rgba(255,124,144,.55)' : ca ? 'rgba(255,227,110,.30)' : 'rgba(127,224,160,.22)'; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.roundRect(x0 + c * cs, y0 + r * cs, cs - 8, cs - 8, 18); g.fill(); g.stroke();
        g.restore();
        txt(g, gt, x0 + c * cs + cs / 2 - 4, y0 + r * cs + cs / 2 - 20, 34, C.cream, { alpha: show });
        txt(g, af ? 'bolnav' : ca ? 'purtător' : 'sănătos', x0 + c * cs + cs / 2 - 4, y0 + r * cs + cs / 2 + 30, 19, af ? AFF : ca ? CAR : C.ok, { alpha: show });
      }
      if (o.res) txt(g, o.res, 500, 760, 26, C.hi, { alpha: b.i < 0 || b.i >= 2 ? 1 : 0.25 });
      if (o.foot) txt(g, o.foot, 500, 860, 19, C.cream, { w: 700 });
    },
  };
}

/* ---------- tabelul de segregare din caiet (static) ---------- */
// sceneOpts: { head: [col…], rows: [[…]], map: [[rânduri]…], hi: index coloană cu procente }
export function segTab({ spec }) {
  const o = spec.sceneOpts || {}; const head = o.head || []; const rows = o.rows || []; const map = o.map || [];
  const n = head.length, w = 940 / n, y0 = 140, dy = Math.min(105, 720 / Math.max(1, rows.length));
  const anchors = spread(map.map((m) => [30, y0 + m[0] * dy + 10]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      if (o.title) txt(g, o.title, 500, 45, 22, C.hi);
      head.forEach((h, c) => pill(g, 30 + w * (c + 0.5), 95, w - 12, 56, C.mem, h, { size: 18 }));
      rows.forEach((row, r) => {
        const lit = b.i >= 0 && (map[b.i] || []).includes(r), a = b.i < 0 || lit ? 1 : 0.4, y = y0 + r * dy;
        panel(g, 30, y, 940, dy - 10, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3, fill: lit ? 'rgba(255,227,110,.08)' : undefined });
        row.forEach((s, c) => txt(g, wrap(String(s), 22), 30 + w * (c + 0.5), y + (dy - 10) / 2, String(s).length > 22 ? 17 : 21, c === o.hi ? C.hi : C.cream, { alpha: a, w: c === o.hi ? 800 : 700 }));
      });
      if (o.foot) txt(g, o.foot, 500, 912, 18, C.hi);
    },
  };
}

/* ---------- ABO: precursor → H → A / B (static) ---------- */
export function abo({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [[0], [1], [2], [3]];
  const anchors = [[40, 120], [690, 100], [40, 560], [880, 230]];
  return {
    home: HOME, anchors: spread(map.map((m) => anchors[m[0]] || [40, 40])),
    draw(g, t, b) {
      bg(g);
      const lit = (k) => b.i < 0 || (map[b.i] || []).includes(k);
      const box = (x, y, w, h, lab, col, k, sz = 21) => { pill(g, x, y, w, h, col, lab, { size: sz, alpha: lit(k) ? 1 : 0.35, glow: b.i >= 0 && lit(k) ? 1 : 0 }); };
      box(170, 150, 260, 74, 'precursor', '#9fb7a8', 0);
      arr(g, 310, 150, 420, 150, C.cream, 6, lit(1) ? 1 : 0.35); txt(g, 'gena H (19q)\nHH sau Hh', 365, 205, 17, C.hi, { alpha: lit(1) ? 1 : 0.35 });
      box(560, 150, 220, 74, 'antigen H', C.ok, 1);
      txt(g, 'hh → nu se face H\n→ fenotip Bombay (pare O)', 870, 285, 17, C.key, { alpha: lit(3) ? 1 : 0.35 });
      arr(g, 560, 195, 300, 360, C.cream, 6, lit(2) ? 1 : 0.35); arr(g, 560, 195, 560, 360, C.cream, 6, lit(2) ? 1 : 0.35); arr(g, 560, 195, 820, 360, C.cream, 6, lit(2) ? 1 : 0.35);
      txt(g, 'gena I (9q): alelele A1, A2, B, 0', 210, 300, 17, C.hi, { alpha: lit(2) ? 1 : 0.35 });
      box(300, 400, 170, 64, 'A1', C.key, 2); box(560, 400, 170, 64, 'A2', '#ff9fb0', 2); box(820, 400, 170, 64, 'B', C.pat, 2);
      panel(g, 30, 500, 940, 400, { alpha: lit(2) || lit(3) ? 1 : 0.4 });
      const R = [['O (I)', '00 (și orice genotip hh = Bombay)'], ['A (II)', 'A1A1, A1A2, A10 · A2A2, A20'], ['B (III)', 'BB, B0'], ['AB (IV)', 'A1B, A2B']];
      R.forEach(([f, gt], k) => { const y = 560 + k * 80; txt(g, f, 160, y, 24, C.hi, { alpha: lit(2) ? 1 : 0.4 }); txt(g, gt, 580, y, 21, C.cream, { alpha: lit(2) ? 1 : 0.4, w: 700 }); });
      txt(g, 'A1 > A2 · A și B codominante · A1, A2, B dominante față de 0', 500, 875, 19, C.hi, { alpha: lit(2) ? 1 : 0.4 });
    },
  };
}

/* ---------- coperta ---------- */
export function cover6() {
  return {
    home: HOME, anchors: [[40, 80], [520, 80], [40, 520], [520, 520]],
    draw(g, t, b) {
      bg(g);
      panel(g, 20, 62, 470, 430, { stroke: on(b, 0) ? C.hi : undefined, lw: on(b, 0) ? 5 : 3 }); txt(g, 'arborele genealogic', 255, 100, 21, C.hi);
      tree(g, TREES.XR, 30, 120, 450, 340, { r: 16, nums: false });
      panel(g, 510, 62, 470, 430, { stroke: on(b, 1) ? C.hi : undefined, lw: on(b, 1) ? 5 : 3 }); txt(g, 'Aa × aa', 745, 100, 24, C.hi);
      [['Aa', 1], ['aa', 0], ['Aa', 1], ['aa', 0]].forEach(([gt, af], k) => { const x = 640 + (k % 2) * 210, y = 200 + Math.floor(k / 2) * 150; g.save(); g.fillStyle = af ? 'rgba(255,124,144,.55)' : 'rgba(127,224,160,.22)'; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.roundRect(x - 90, y - 60, 180, 125, 16); g.fill(); g.stroke(); g.restore(); txt(g, gt, x, y, 30, C.cream); });
      txt(g, '50% bolnavi (AD)', 745, 460, 20, C.cream);
      panel(g, 20, 510, 470, 400, { stroke: on(b, 2) ? C.hi : undefined, lw: on(b, 2) ? 5 : 3 });
      ['AD', 'AR', 'XD', 'XR', 'Y'].forEach((s, k) => pill(g, 130 + (k % 3) * 125, 600 + Math.floor(k / 3) * 110, 110, 70, [C.key, C.pat, '#ff9fb0', C.hi, C.mem][k], s, { size: 26, col: k < 2 ? '#fff' : OUT }));
      txt(g, '5 tipuri de transmitere', 255, 860, 20, C.cream);
      panel(g, 510, 510, 470, 400, { stroke: on(b, 3) ? C.hi : undefined, lw: on(b, 3) ? 5 : 3 });
      [['O', '#f1fff5'], ['A', C.key], ['B', C.pat], ['AB', '#c98fd6']].forEach(([s, c], k) => { const x = 630 + (k % 2) * 230, y = 610 + Math.floor(k / 2) * 120; ell(g, x, y, 60, 44, c, {}); txt(g, s, x, y, 26, OUT, { stroke: false }); });
      pill(g, 745, 850, 260, 56, C.hi, 'Rh+ DD / Dd · Rh− dd', { size: 18 });
    },
  };
}
export function recap6() { const c = cover6(); return { home: HOME, anchors: [], draw: (g, t, b) => c.draw(g, t, { ...b, i: -1 }) }; }
