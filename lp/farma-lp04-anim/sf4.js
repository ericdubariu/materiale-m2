// Scenele Farmacologie LP 4: antidepresive, anxiolitice, sedato-hipnotice. Desene în cod (Canvas 2D), pe negru, contur alb, culori pure.
// Fiecare scenă întoarce { home, anchors, draw(g, t, b) } (tools/GHID_motor_nivele.md). Fundalul negru îl pune motorul.
// Scene generale, bune și pentru alte LP-uri de Farmacologie: ospe (forma fișei), cards (panouri), lant (cauză → urmare).
// Scene de mecanism: sinapsa (recaptarea monoaminelor), gabaA (receptorul GABA-A și situsurile lui), doza (curbele doză–efect), metab (căile benzodiazepinelor).
import { cul } from '../../comun/tema.js';

export const W = 1000, H = 934;
const HOME = { x: 500, y: 467, z: 1 };
const INK = '#FFFFFF', DIM = '#8A8A8A', BG = '#000000';
const TAU = Math.PI * 2;
// aceeași structură are aceeași culoare în tot deck-ul
export const C = {
  get s5ht() { return cul('galben'); },      // serotonina și tot ce ține de ea (SERT, receptorul 5-HT)
  get na() { return cul('albastru'); },      // noradrenalina (NET, receptorul adrenergic)
  get da() { return cul('roz'); },           // dopamina
  get med() { return cul('portocaliu'); },   // medicamentul (blocantul, benzodiazepina)
  get gaba() { return cul('verde'); },       // GABA
  get cl() { return cul('violet'); },        // ionii de clor
  get barb() { return cul('roz'); },         // barbituricul
};
const col = (c) => (!c || c === 'alb' ? INK : c === 'gri' ? DIM : c[0] === '#' ? c : cul(c));

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const lerp = (a, b, u) => a + (b - a) * u;
const RED = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const act = (b, k) => b.i < 0 || b.i === k;
const reached = (b, k) => b.i < 0 || b.i >= k;
const prog = (b, k, f = 0.25) => (b.i < 0 || b.i > k ? 1 : b.i < k ? 0 : RED ? 1 : ease(clamp(b.bt / (b.bd * f))));
const F = (size, w = 700) => `${w} ${size}px Inter, system-ui, sans-serif`;

function wrap(g, s, maxW) {
  const out = [];
  String(s).split('\n').forEach((par) => {
    let ln = '';
    par.split(' ').forEach((w) => { const t = ln ? ln + ' ' + w : w; if (ln && g.measureText(t).width > maxW) { out.push(ln); ln = w; } else ln = t; });
    out.push(ln);
  });
  return out;
}
// text centrat pe (x, y); cu maxW se rupe pe rânduri
function txt(g, s, x, y, size = 24, c = INK, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a);
  g.font = F(size, o.w); g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; g.fillStyle = c;
  const L = o.maxW ? wrap(g, s, o.maxW) : String(s).split('\n'); const lh = size * (o.lh || 1.24);
  L.forEach((ln, k) => g.fillText(ln, x, y + (k - (L.length - 1) / 2) * lh)); g.restore();
  return L.length * lh;
}
// cea mai mare mărime (≤ size) la care textul încape în maxW × maxH
function fitSize(g, s, maxW, maxH, size, w = 700, min = 15) {
  let sz = size;
  for (; sz > min; sz -= 1) { g.font = F(sz, w); const L = wrap(g, s, maxW); if (L.length * sz * 1.24 <= maxH && L.every((l) => g.measureText(l).width <= maxW + 1)) break; }
  return sz;
}
function fit(g, s, x, y, maxW, maxH, size, c, o = {}) { g.save(); const sz = fitSize(g, s, maxW, maxH, size, o.w, o.min); g.restore(); return txt(g, s, x, y, sz, c, { ...o, maxW }); }
function box(g, x, y, w, h, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a); g.beginPath(); g.roundRect(x, y, w, h, o.r ?? 18);
  if (o.fill) { g.fillStyle = o.fill; g.fill(); } if ((o.lw ?? 4) > 0) { g.strokeStyle = o.stroke || INK; g.lineWidth = o.lw ?? 4; if (o.dash) g.setLineDash(o.dash); g.stroke(); } g.restore();
}
function disc(g, x, y, r, fill, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a); g.beginPath(); g.arc(x, y, Math.max(0.5, r), 0, TAU);
  if (fill) { g.fillStyle = fill; g.fill(); } if ((o.lw ?? 4) > 0) { g.strokeStyle = o.stroke || INK; g.lineWidth = o.lw ?? 4; g.stroke(); } g.restore();
}
function line(g, pts, w = 5, c = INK, o = {}) {
  g.save(); if (o.a !== undefined) g.globalAlpha *= clamp(o.a); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
  if (o.dash) g.setLineDash(o.dash); g.beginPath(); pts.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); g.restore();
}
function arrow(g, x0, y0, x1, y1, c = INK, w = 6, a = 1) {
  if (a <= 0.01) return; const an = Math.atan2(y1 - y0, x1 - x0), h = w * 2.6;
  g.save(); g.globalAlpha *= clamp(a); g.strokeStyle = c; g.fillStyle = c; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - Math.cos(an) * h * 0.8, y1 - Math.sin(an) * h * 0.8); g.stroke();
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - Math.cos(an - 0.45) * h, y1 - Math.sin(an - 0.45) * h); g.lineTo(x1 - Math.cos(an + 0.45) * h, y1 - Math.sin(an + 0.45) * h); g.closePath(); g.fill(); g.restore();
}
// linie care se termină cu o bară: „blochează”
function tbar(g, x0, y0, x1, y1, c = INK, w = 6, a = 1) {
  if (a <= 0.01) return; const an = Math.atan2(y1 - y0, x1 - x0), n = 16;
  g.save(); g.globalAlpha *= clamp(a); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.moveTo(x1 - Math.sin(an) * n, y1 + Math.cos(an) * n); g.lineTo(x1 + Math.sin(an) * n, y1 - Math.cos(an) * n); g.stroke(); g.restore();
}
function cross(g, x, y, r, c = INK, w = 7, a = 1) { line(g, [[x - r, y - r], [x + r, y + r]], w, c, { a }); line(g, [[x + r, y - r], [x - r, y + r]], w, c, { a }); }
function pill(g, x, y, s, c, o = {}) {
  const size = o.size || 22; g.save(); g.font = F(size); const L = String(s).split('\n'); const w = Math.max(o.min || 0, Math.max(...L.map((l) => g.measureText(l).width)) + 34); g.restore();
  const h = size * 1.24 * L.length + 18;
  box(g, x - w / 2, y - h / 2, w, h, { fill: o.on ? c : BG, stroke: c, lw: 4, r: 14, a: o.a }); txt(g, s, x, y + 1, size, o.on ? BG : c, { a: o.a });
  return w;
}

/* =================================================== FORMA FIȘEI DE LA STAȚIE (după baremele Modulului 1) */
export function ospe({ spec }) {
  const o = spec.sceneOpts || {}; const TEME = o.teme || [];
  const SUB = [['Subiectul 1', '2 p', []], ['Subiectul 2', '5 p', ['a · tipul substanței · 1 p', 'b · efectul · 1 p', 'c · mecanismul · 4 × 0,5 p', 'd · o indicație sau o consecință · 1 p']], ['Subiectul 3', '2 p', []]];
  return {
    home: HOME, anchors: [[52, 108], [74, 393], [552, 108], [552, 432]],
    draw(g, t, b) {
      const acc = cul('acc');
      // fișa
      box(g, 40, 96, 470, 610, { lw: act(b, 0) || act(b, 1) ? 6 : 4 });
      txt(g, 'Fișa de la stație', 275, 140, 28, INK);
      let y = 204;
      SUB.forEach(([n, p, sp], j) => {
        const on = act(b, 0) || (b.i === 1 && j === 1);
        txt(g, n, 80, y, 26, on ? acc : INK, { al: 'left', a: on ? 1 : 0.45 }); txt(g, p, 470, y, 26, on ? acc : INK, { al: 'right', a: on ? 1 : 0.45 });
        y += 50;
        sp.forEach((s) => { txt(g, s, 104, y, 21, INK, { al: 'left', w: 600, a: act(b, 1) ? 1 : 0.4 }); y += 42; });
        y += 26;
      });
      line(g, [[70, 610], [480, 610]], 3, INK, { a: 0.5 });
      txt(g, '9 p + 1 din oficiu', 275, 656, 26, INK);
      // regula +50%
      box(g, 540, 96, 420, 300, { lw: act(b, 2) ? 6 : 4, a: act(b, 2) ? 1 : 0.45 });
      txt(g, 'cerute 4 → se iau primele 6', 750, 142, 24, INK, { a: act(b, 2) ? 1 : 0.45 });
      for (let k = 0; k < 8; k++) {
        const x = 606 + (k % 4) * 96, yy = 226 + Math.floor(k / 4) * 96; const c = k < 4 ? cul('verde') : k < 6 ? cul('galben') : INK; const a = (act(b, 2) ? 1 : 0.45) * (k < 6 ? 1 : 0.5);
        box(g, x - 34, yy - 30, 68, 60, { fill: k < 6 ? c : null, stroke: INK, lw: 4, r: 14, a }); txt(g, String(k + 1), x, yy + 1, 26, k < 6 ? BG : INK, { a, w: 800 });
        if (k >= 6) cross(g, x, yy, 18, INK, 5, a);
      }
      // ce acoperă LP-ul
      box(g, 540, 420, 420, 286, { lw: act(b, 3) ? 6 : 4, stroke: acc, a: act(b, 3) ? 1 : 0.45 });
      txt(g, o.acopera || 'LP-ul acoperă', 750, 464, 24, acc, { a: act(b, 3) ? 1 : 0.45 });
      TEME.forEach((s, k) => fit(g, s, 750, 536 + k * 96, 380, 84, 22, INK, { w: 600, a: act(b, 3) ? 1 : 0.45 }));
      // cele 7 minute
      box(g, 40, 730, 920, 170, { lw: 4 });
      for (let m = 0; m < 7; m++) { box(g, 76 + m * 122, 756, 114, 56, { fill: m ? acc : null, stroke: INK, lw: 4, r: 12 }); txt(g, m ? String(m) : 'citit', 133 + m * 122, 785, 22, m ? BG : INK, { w: 800 }); }
      txt(g, '7 minute · fără întrebări către examinator · contează ce spui cu voce tare', 500, 858, 21, INK, { w: 600 });
    },
  };
}

/* =================================================== PANOURI: un panou pe punct (clase, indicații, cazuri, capcane) */
// sceneOpts: { cards: [{ t, l, c, k }], cols, top, W, H } · k = punctul la care se aprinde (implicit: ordinea); k: -1 = mereu aprins
export function cards({ spec }) {
  const o = spec.sceneOpts || {}; const SW = o.W || W, SH = o.H || H; const cs = o.cards || []; const cols = o.cols || 2;
  const mx = 36, top = o.top ? 176 : 96, bot = 36, gap = 22;
  const rows = Math.ceil(cs.length / cols); const cw = (SW - 2 * mx - (cols - 1) * gap) / cols; const ch = Math.min(o.hmax || 999, (SH - top - bot - (rows - 1) * gap) / rows);
  const y0 = top + Math.max(0, (SH - top - bot - rows * ch - (rows - 1) * gap) / 2);
  const R = cs.map((c, j) => ({ ...c, k: c.k ?? j, x: mx + (j % cols) * (cw + gap), y: y0 + Math.floor(j / cols) * (ch + gap), w: cw, h: ch }));
  const np = Math.max(0, ...R.map((r) => r.k + 1));
  return {
    W: SW, H: SH, home: { x: SW / 2, y: SH / 2, z: 1 },
    anchors: Array.from({ length: np }, (_, p) => { const r = R.find((q) => q.k === p); return r ? [r.x + 8, r.y + 8] : null; }),
    draw(g, t, b) {
      if (o.top) fit(g, o.top, SW / 2, 124, SW - 110, 76, 30, col(o.topc));
      R.forEach((r) => {
        const on = b.i < 0 || r.k === b.i || r.k < 0; const a = on ? 1 : 0.36; const c = col(r.c);
        box(g, r.x, r.y, r.w, r.h, { stroke: c, lw: b.i >= 0 && r.k === b.i ? 7 : 4, a });
        const pad = 26; const body = Array.isArray(r.l) ? r.l.join('\n') : (r.l || '');
        g.save(); const ts = r.t ? fitSize(g, r.t, r.w - 2 * pad - 18, r.h * (body ? 0.34 : 0.8), o.ts || 38, 800, 18) : 0; g.font = F(ts, 800); const th = r.t ? wrap(g, r.t, r.w - 2 * pad - 18).length * ts * 1.24 : 0; g.restore();
        if (!body) { if (r.t) txt(g, r.t, r.x + r.w / 2, r.y + r.h / 2, ts, c, { a, w: 800, maxW: r.w - 2 * pad - 18 }); return; }
        const bh = r.h - 2 * pad - th - (r.t ? 14 : 0);
        g.save(); const bs = fitSize(g, body, r.w - 2 * pad, bh, o.bs || 30, 600, 14); g.font = F(bs, 600); const bH = wrap(g, body, r.w - 2 * pad).length * bs * 1.24; g.restore();
        const tot = th + (r.t ? 14 : 0) + bH; const ty = r.y + (r.h - tot) / 2;
        if (r.t) txt(g, r.t, r.x + r.w / 2, ty + th / 2, ts, c, { a, w: 800, maxW: r.w - 2 * pad - 18 });
        txt(g, body, r.x + r.w / 2, ty + th + (r.t ? 14 : 0) + bH / 2, bs, INK, { a, w: 600, maxW: r.w - 2 * pad });
      });
    },
  };
}

/* =================================================== LANȚ: cauză → urmare, un rând pe punct */
// sceneOpts: { top: { t, c }, tbar, rows: [{ a, b, c, k }], lw }
export function lant({ spec }) {
  const o = spec.sceneOpts || {}; const R = (o.rows || []).map((r, j) => ({ ...r, k: r.k ?? j })); const n = R.length;
  const top = o.top ? 232 : 110; const rh = (H - top - 44) / n; const bh = Math.min(rh - 24, 170);
  const LX = o.top ? 84 : 44, LW = o.lw || 300, RX = LX + LW + 84, RW = W - RX - 40;
  const yc = (j) => top + j * rh + rh / 2;
  const np = Math.max(0, ...R.map((r) => r.k + 1));
  return {
    home: HOME,
    anchors: Array.from({ length: np }, (_, p) => { const j = R.findIndex((q) => q.k === p); return j < 0 ? null : [LX + 8, yc(j) - bh / 2 + 8]; }),
    draw(g, t, b) {
      if (o.top) {
        const c = col(o.top.c);
        box(g, LX - 60, 100, LW + 60, 84, { stroke: c, fill: c, lw: 4 }); fit(g, o.top.t, LX - 60 + (LW + 60) / 2, 143, LW + 10, 70, 28, BG, { w: 800 });
        line(g, [[LX - 46, 184], [LX - 46, yc(n - 1)]], 6, c);
        R.forEach((r, j) => { const a = act(b, r.k) ? 1 : 0.36; (o.tbar ? tbar : arrow)(g, LX - 46, yc(j), LX - (o.tbar ? 14 : 6), yc(j), c, 6, a); });
      }
      R.forEach((r, j) => {
        const a = act(b, r.k) ? 1 : 0.36; const c = col(r.c); const y = yc(j) - bh / 2;
        box(g, LX, y, LW, bh, { stroke: c, lw: b.i >= 0 && b.i === r.k ? 7 : 4, a }); fit(g, r.a, LX + LW / 2, yc(j), LW - 36, bh - 26, 26, c, { a, w: 800 });
        arrow(g, LX + LW + 14, yc(j), RX - 14, yc(j), INK, 6, a);
        box(g, RX, y, RW, bh, { stroke: INK, lw: 3, a }); fit(g, r.b, RX + RW / 2, yc(j), RW - 40, bh - 26, 25, INK, { a, w: 600 });
      });
    },
  };
}

/* =================================================== SINAPSA: recaptarea monoaminelor și cine o blochează */
// Doi butoni presinaptici: stânga serotoninergic (galben), dreapta noradrenergic (albastru).
// Pașii: 0 eliberarea · 1 recaptarea (SERT, NET) + MAO · 2 SERT blocat (ISRS) · 3 SERT și NET blocate (ISRN, triciclice) · 4 MAO inhibată (IMAO)
export function sinapsa() {
  const T = [{ cx: 262, c: () => C.s5ht, name: 'neuron serotoninergic', tr: 'SERT', rec: 'receptor 5-HT' }, { cx: 738, c: () => C.na, name: 'neuron noradrenergic', tr: 'NET', rec: 'receptor adrenergic' }];
  const N = 12;
  const PS = T.map(() => Array.from({ length: N }, (_, k) => ({ ph: k / N, dx: (((k * 37) % 100) - 50) * 2.1, dy: ((k * 53) % 70) - 35 })));
  const along = (pts, u) => { const n = pts.length - 1; const s = clamp(u) * n; const i = Math.min(n - 1, Math.floor(s)); const f = ease(s - i); return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; };
  function bulb(g, cx) {
    g.save(); g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath();
    g.moveTo(cx - 55, 96); g.bezierCurveTo(cx - 55, 190, cx - 190, 200, cx - 190, 320); g.lineTo(cx - 190, 430); g.quadraticCurveTo(cx - 190, 470, cx - 150, 470);
    g.lineTo(cx + 150, 470); g.quadraticCurveTo(cx + 190, 470, cx + 190, 430); g.lineTo(cx + 190, 320); g.bezierCurveTo(cx + 190, 200, cx + 55, 190, cx + 55, 96); g.stroke(); g.restore();
  }
  return {
    home: HOME,
    anchors: [[T[0].cx + 150, 440], [T[0].cx - 172, 522], [T[0].cx - 26, 527], [T[1].cx - 26, 527], [T[1].cx - 95, 236]],
    draw(g, t, b) {
      const i = b.i;
      T.forEach((tm, j) => {
        const cx = tm.cx, c = tm.c();
        const blocked = (i === 2 && j === 0) || i === 3; const mao = i === 4; const state = i === 0 ? 0 : blocked ? 2 : 1;
        bulb(g, cx);
        txt(g, tm.name, cx, 68, 22, INK);
        // veziculele
        [[cx + 86, 372, 46], [cx + 10, 292, 38]].forEach(([x, y, r]) => { disc(g, x, y, r, null, { lw: 4 }); for (let k = 0; k < 5; k++) disc(g, x + Math.cos(k * 1.26 + j) * r * 0.48, y + Math.sin(k * 1.26 + j) * r * 0.48, 7, c, { lw: 0 }); });
        // MAO
        box(g, cx - 150, 262, 110, 50, { r: 25, lw: 4, stroke: INK }); txt(g, 'MAO', cx - 95, 288, 21, INK);
        if (mao) { cross(g, cx - 95, 288, 30, C.med, 8, prog(b, 4)); txt(g, 'IMAO', cx - 95, 338, 22, C.med, { a: prog(b, 4) }); }
        // transportorul de recaptare
        box(g, cx - 124, 436, 24, 72, { fill: c, r: 10, lw: 4 }); box(g, cx - 92, 436, 24, 72, { fill: c, r: 10, lw: 4 });
        txt(g, tm.tr, cx - 26, 452, 21, c);
        // membrana postsinaptică și receptorul
        line(g, [[cx - 215, 652], [cx + 215, 652]], 6, INK);
        box(g, cx + 6, 634, 76, 62, { fill: c, r: 12, lw: 4 }); disc(g, cx + 44, 634, 17, BG, { lw: 4 });
        txt(g, tm.rec, cx + 44, 738, 20, INK);
        if (blocked) { const p = 0.55 + 0.45 * Math.sin(t * 4); disc(g, cx + 44, 660, 56, null, { stroke: c, lw: 5, a: p * prog(b, i) }); }
        // mediatorul
        const V = [cx + 86, 372], Rl = [cx + 86, 486];
        PS[j].forEach((p, k) => {
          const u = (t * 0.13 + p.ph) % 1; let pos, a = 1;
          const Cp = [cx + 44 + p.dx * 0.7, 566 + p.dy], Cr = [cx + 44 + p.dx * 0.25, 612];
          if (state === 0) { pos = along([V, Rl, Cp, [Cp[0] + p.dx * 0.3, 600 + p.dy * 0.2]], u / 0.8); a = u > 0.8 ? 1 - (u - 0.8) / 0.2 : 1; }
          else if (state === 2) { pos = u < 0.25 ? along([V, Rl, Cp], u / 0.25) : [Cp[0] + Math.sin(t * 1.7 + k) * 9, Cp[1] + Math.cos(t * 1.3 + k * 2) * 7]; a = u > 0.95 ? (1 - u) / 0.05 : 1; }
          else {
            const back = mao ? [[cx - 108, 400], [cx - 20, 380], V] : [[cx - 108, 400], [cx - 95, 300]];
            pos = along([V, Rl, Cp, Cr, [cx - 108, 520], ...back], u); a = !mao && u > 0.92 ? (1 - u) / 0.08 : 1;
          }
          disc(g, pos[0], pos[1], 9, c, { lw: 2, stroke: BG, a });
        });
        // medicamentul care blochează transportorul
        if (blocked) { const p = prog(b, i); box(g, cx - 138, 514 - (1 - p) * 0, 84, 26, { fill: C.med, r: 10, lw: 4, a: p }); }
      });
      if (i === 2) txt(g, 'ISRS', T[0].cx - 96, 574, 24, C.med, { a: prog(b, 2) });
      if (i === 3) { txt(g, 'ISRN · triciclice', T[0].cx - 96, 584, 22, C.med, { a: prog(b, 3) }); txt(g, 'ISRN · triciclice', T[1].cx - 96, 584, 22, C.med, { a: prog(b, 3) }); }
      txt(g, 'fanta sinaptică', 500, 540, 20, INK, { w: 600 });
      txt(g, 'neuronul postsinaptic', 500, 800, 22, INK);
      // legenda
      disc(g, 330, 870, 9, C.s5ht, { lw: 0 }); txt(g, 'serotonina', 350, 871, 20, INK, { al: 'left', w: 600 });
      disc(g, 560, 870, 9, C.na, { lw: 0 }); txt(g, 'noradrenalina', 580, 871, 20, INK, { al: 'left', w: 600 });
    },
  };
}

/* =================================================== RECEPTORUL GABA-A: canalul de Cl− și situsurile lui */
// sceneOpts.mode: 'baza' (0 GABA se leagă · 1 canalul se deschide, intră Cl− · 2 hiperpolarizare · 3 benzodiazepina potențează)
//                 'alosteric' (0 barbituricul · 1 benzodiazepina și analogii · 2 flumazenilul îi ia locul · 3 ceilalți efectori)
export function gabaA({ spec }) {
  const o = spec.sceneOpts || {}; const mode = o.mode || 'baza';
  const SG = [398, 312], SB = [602, 312], SR = [304, 470];   // unde se așază GABA, benzodiazepina (sau flumazenilul), barbituricul
  const IO = Array.from({ length: 12 }, (_, k) => ({ x: 446 + ((k * 47) % 110), y: 120 + ((k * 31) % 120) }));
  const cup = (g, x, y, c, an = 0) => { g.save(); g.translate(x, y); g.rotate(an); g.strokeStyle = c; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 26, 0.15, Math.PI - 0.15); g.stroke(); g.restore(); };
  const mol = (g, from, to, p, c, name, lx = 0, ly = -42, a = 1) => {
    const x = lerp(from[0], to[0], p), y = lerp(from[1], to[1], p);
    disc(g, x, y, 20, c, { lw: 4, a }); if (name) txt(g, name, x + lx, y + ly, 22, c, { a });
  };
  const A = { baza: [[330, 270], [690, 664], [214, 846], [730, 270]], alosteric: [[150, 388], [730, 270], [776, 270], [48, 698]] }[mode];
  return {
    home: HOME, anchors: A,
    draw(g, t, b) {
      const i = b.i;
      let pG = 1, open = 1, rate = 1, pB = 0, pR = 0, pF = 0, hyp = 0;
      if (mode === 'baza') {
        pG = i === 0 ? prog(b, 0) : 1; open = i < 0 ? 1 : i === 0 ? 0 : i === 1 ? prog(b, 1, 0.12) : 1; rate = i === 0 ? 0 : 1;
        hyp = i === 2 ? prog(b, 2) : i > 2 ? 1 : 0; pB = i === 3 ? prog(b, 3) : 0; if (i === 3) rate = 1 + pB * 1.4;
      } else {
        pR = i === 0 ? prog(b, 0) : 0; pB = i === 1 ? prog(b, 1) : i === 2 ? 1 : 0; pF = i === 2 ? prog(b, 2) : 0;
        rate = i === 0 ? 1 + pR * 1.4 : i === 1 ? 1 + pB * 1.4 : i === 2 ? 2.4 - pF * 1.4 : 1;
      }
      // membrana
      [420, 520].forEach((y) => { line(g, [[30, y], [330, y]], 6, INK); line(g, [[670, y], [970, y]], 6, INK); });
      for (let x = 50; x < 330; x += 40) { line(g, [[x, 432], [x, 508]], 3, INK, { a: 0.35 }); line(g, [[1000 - x, 432], [1000 - x, 508]], 3, INK, { a: 0.35 }); }
      txt(g, 'exteriorul neuronului', 170, 120, 21, INK, { w: 600 }); txt(g, 'interiorul neuronului', 170, 890, 21, INK, { w: 600 });
      // cele două jumătăți ale receptorului și canalul dintre ele
      box(g, 330, 318, 136, 300, { r: 50, lw: 6, fill: BG }); box(g, 534, 318, 136, 300, { r: 50, lw: 6, fill: BG });
      txt(g, 'GABA-A', 398, 570, 24, INK);
      if (open < 1) line(g, [[466, 470], [534, 470]], 9, INK, { a: 1 - open });
      txt(g, open > 0.5 ? 'canalul de Cl−: deschis' : 'canalul de Cl−: închis', 716, 664, 21, INK, { w: 600, al: 'left' });
      // situsurile
      cup(g, SG[0], SG[1] + 4, C.gaba); cup(g, SB[0], SB[1] + 4, C.med); cup(g, SR[0] + 24, SR[1], C.barb, Math.PI / 2);
      txt(g, 'situsul benzodiazepinic', 838, 330, 20, C.med); line(g, [[716, 330], [690, 330]], 3, C.med, { a: 0.7 });
      txt(g, 'situsul\nbarbituric', 150, 580, 20, C.barb); line(g, [[200, 556], [300, 492]], 3, C.barb, { a: 0.7 });
      // ionii de Cl−: afară așteaptă deasupra canalului, prin canal curg spre interior
      IO.forEach((p, k) => disc(g, p.x + Math.sin(t * 0.9 + k) * 5, p.y + Math.cos(t * 0.7 + k * 2) * 5, 8, C.cl, { lw: 0 }));
      txt(g, 'Cl−', 606, 150, 24, C.cl);
      const nflow = Math.round(5 * rate);
      for (let k = 0; k < nflow && rate > 0.05; k++) {
        const u = (t * 0.34 + k / nflow) % 1; const y = lerp(250, 800, u); const x = 500 + Math.sin(k * 2.4 + u * 5) * (u > 0.72 ? 60 * (u - 0.72) / 0.28 + 10 : 10);
        disc(g, x, y, 9, C.cl, { lw: 0, a: (u < 0.06 ? u / 0.06 : u > 0.9 ? (1 - u) / 0.1 : 1) * clamp(open * 1.2) });
      }
      if (rate > 1.2) txt(g, 'mai mult Cl−', 330, 680, 22, C.cl, { a: clamp((rate - 1.2) / 0.8) });
      // GABA
      mol(g, [230, 150], SG, pG, C.gaba, 'GABA');
      // hiperpolarizarea
      if (hyp > 0) { for (let k = 0; k < 6; k++) txt(g, '−', 368 + k * 52, 748 + (k % 2) * 34, 40, C.cl, { a: hyp, w: 800 }); txt(g, 'hiperpolarizare → potențial postsinaptic inhibitor', 500, 846, 22, INK, { a: hyp }); }
      // efectorii alosterici
      if (pR > 0) mol(g, [80, 300], SR, pR, C.barb, 'barbituric', -70, -82, clamp(pR * 3));
      if (pB > 0 && pF === 0) mol(g, [850, 160], SB, pB, C.med, 'benzodiazepină', 0, -42, clamp(pB * 3));
      if (pF > 0) { mol(g, SB, [800, 200], pF, C.med, 'benzodiazepină'); mol(g, [900, 560], SB, pF, INK, pF > 0.9 ? 'flumazenil' : ''); }
      if (mode === 'alosteric' && i === 1) txt(g, 'zolpidem, zopiclonă:\nacelași situs', 838, 384, 20, C.med, { a: prog(b, 1) });
      if (mode === 'alosteric' && i === 3) {
        box(g, 40, 690, 250, 110, { stroke: C.gaba, lw: 4 }); txt(g, 'potențează:\nneurosteroizii', 165, 745, 21, INK);
        box(g, 710, 700, 250, 136, { stroke: INK, lw: 4 }); txt(g, 'închid canalul:\nagoniștii inverși,\npicrotoxina', 835, 768, 21, INK);
      }
    },
  };
}

/* =================================================== DOZA ȘI EFECTUL: benzodiazepine vs barbiturice; treptele deprimării SNC */
// sceneOpts.mode: 'curbe' (0 barbituricele · 1 benzodiazepinele · 2, 3, 4 = diferențele din lista LP-ului) · 'trepte' (0 fereastra terapeutică · 1 dincolo de ea · 2 condiția)
export function doza({ spec }) {
  const o = spec.sceneOpts || {}; const mode = o.mode || 'curbe';
  if (mode === 'trepte') {
    const S = ['treaz', 'anxiolitic', 'sedativ', 'hipnotic', 'inconștient', 'anestezie', 'comă', 'deces'];
    const X = (k) => 150 + k * 100, Y = (k) => 190 + k * 78;
    return {
      home: HOME, anchors: [[196, 232], [496, 548], [568, 158]],
      draw(g, t, b) {
        // axele
        arrow(g, 90, 130, 90, 850, INK, 5); arrow(g, 90, 850, 950, 850, INK, 5);
        g.save(); g.translate(52, 490); g.rotate(-Math.PI / 2); txt(g, 'deprimarea SNC', 0, 0, 22, INK); g.restore();
        txt(g, 'doza', 900, 884, 22, INK);
        // fereastra terapeutică
        const aw = act(b, 0) ? 1 : 0.4; box(g, X(1) - 62, Y(1) - 44, 420, 250, { stroke: cul('galben'), lw: act(b, 0) && b.i === 0 ? 7 : 4, a: aw, r: 22 });
        txt(g, 'fereastra\nterapeutică', X(1) - 44, Y(3) - 6, 22, cul('galben'), { a: aw, al: 'left' });
        S.forEach((s, k) => {
          const inW = k >= 1 && k <= 3; const a = k === 0 ? 1 : inW ? (act(b, 0) ? 1 : 0.4) : (act(b, 1) ? 1 : 0.4);
          if (k) line(g, [[X(k - 1), Y(k - 1)], [X(k), Y(k)]], 5, INK, { a: Math.min(a, 0.9), dash: [3, 10] });
          const c = k === 0 ? INK : inW ? cul('galben') : k < 6 ? cul('portocaliu') : cul('roz');
          disc(g, X(k), Y(k), 13, c, { lw: 4, a }); txt(g, s, X(k) + 26, Y(k), 28, c, { al: 'left', a });
        });
        if (b.i === 2 || b.i < 0) { const a = b.i < 0 ? 1 : prog(b, 2); box(g, 560, 150, 400, 96, { stroke: C.med, lw: 4, a }); txt(g, 'dacă benzodiazepina e\nsingurul medicament implicat', 760, 198, 21, INK, { a }); }
      },
    };
  }
  const OX = 150, OY = 820, XE = 940, YT = 130;
  const B = [['sedare · anxioliză', 820, 690], ['hipnoză', 690, 560], ['anestezie', 560, 430], ['deprimare medulară', 430, 300], ['comă', 300, 170]];
  const barb = (u) => [lerp(OX, 860, u), lerp(OY, 190, u)];
  const bzd = (u) => { const x = lerp(OX, 900, u); const lin = lerp(OY, 190, (x - OX) / (860 - OX)); const y = 426 + (OY - 426) * Math.exp(-3.4 * u); return [x, Math.max(y, Math.min(lin, OY))]; };
  const curve = (g, f, p, c, dash) => { const pts = []; for (let k = 0; k <= 60 * p; k++) pts.push(f(k / 60)); if (pts.length > 1) line(g, pts, 8, c, { dash }); };
  return {
    home: HOME, anchors: [[892, 178], [934, 432], [160, 884], [404, 884], [612, 884]],
    draw(g, t, b) {
      arrow(g, OX, OY, OX, YT - 30, INK, 5); arrow(g, OX, OY, XE + 20, OY, INK, 5);
      g.save(); g.translate(40, 480); g.rotate(-Math.PI / 2); txt(g, 'efecte asupra SNC', 0, 0, 22, INK); g.restore();
      txt(g, 'doza crește', 820, 790, 21, INK, { w: 600 });
      B.forEach(([s, y0, y1]) => { line(g, [[OX, y1], [XE, y1]], 2, INK, { dash: [10, 10], a: 0.45 }); txt(g, s, OX + (y0 === OY ? 130 : 18), (y0 + y1) / 2, 21, INK, { al: 'left', w: 600, a: 0.9 }); });
      const pb = reached(b, 0) ? prog(b, 0, 0.3) : 0, pz = reached(b, 1) ? prog(b, 1, 0.3) : 0;
      curve(g, barb, pb, C.barb); curve(g, bzd, pz, C.med);
      if (pb > 0.95) txt(g, 'barbiturice', 740, 196, 24, C.barb);
      if (pz > 0.95) txt(g, 'benzodiazepine', 800, 494, 24, C.med);
      (o.pills || []).forEach((s, k) => { const on = b.i < 0 || b.i === k + 2; pill(g, [250, 500, 770][k], 884, s, INK, { size: 20, a: on ? 1 : 0.4, on: b.i === k + 2 }); });
    },
  };
}

/* =================================================== CĂILE METABOLICE ALE BENZODIAZEPINELOR */
// sceneOpts.groups: pentru fiecare punct, numele nodurilor aprinse; fără groups, punctul k aprinde nodul sceneOpts.byName[k]
export function metab({ spec }) {
  const o = spec.sceneOpts || {};
  const LX = 40, LW = 270, MX = 390, MW = 290, BH = 62;
  const ND = {
    'clordiazepoxid': [LX, 110, LW, 'med'], 'clorazepat': [LX, 196, LW, 'med'], 'diazepam': [LX, 282, LW, 'med'], 'temazepam': [LX, 410, LW, 'med'],
    'alprazolam': [LX, 540, LW, 'med'], 'lorazepam': [LX, 650, LW, 'med'], 'clonazepam': [LX, 770, LW, 'med'],
    'nordiazepam': [MX, 196, MW, 'met'], 'oxazepam': [MX, 410, MW, 'met'], 'alfa-hidroxialprazolam': [MX, 540, MW, 'met'], '7-amino-clonazepam': [MX, 770, MW, 'met'],
    'gluc': [770, 380, 190, 'out'],
  };
  const AR = [['clordiazepoxid', 'nordiazepam'], ['clorazepat', 'nordiazepam'], ['diazepam', 'nordiazepam'], ['nordiazepam', 'oxazepam'], ['temazepam', 'oxazepam'], ['oxazepam', 'gluc'],
    ['alprazolam', 'alfa-hidroxialprazolam'], ['alfa-hidroxialprazolam', 'gluc'], ['lorazepam', 'gluc'], ['clonazepam', '7-amino-clonazepam']];
  const GH = 330;
  const cen = (n) => { const [x, y, w] = ND[n]; return n === 'gluc' ? [x + w / 2, y + GH / 2] : [x + w / 2, y + BH / 2]; };
  const lit = (b, n) => { if (b.i < 0) return true; if (o.groups) return (o.groups[b.i] || []).includes(n); if (o.byName) return o.byName[b.i] === n; return true; };
  const CC = { get med() { return C.med; }, get met() { return cul('albastru'); }, get out() { return cul('verde'); } };
  const anchors = o.groups ? o.groups.map((G) => { const [x, y] = ND[G[0]]; return [x + 8, y + 6]; }) : (o.byName || []).map((n) => { const [x, y] = ND[n]; return [x + 8, y + 6]; });
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      txt(g, 'medicamentul', LX + LW / 2, 70, 21, C.med); txt(g, 'metabolitul', MX + MW / 2, 70, 21, CC.met); txt(g, 'eliminarea', 865, 70, 21, CC.out);
      AR.forEach(([f, to]) => {
        const a = lit(b, f) && lit(b, to) ? 1 : 0.3; const A = ND[f], Bn = ND[to];
        if (to === 'gluc') { const y = A[1] + BH / 2; const yy = clamp(y, Bn[1] + 30, Bn[1] + GH - 30); arrow(g, A[0] + A[2] + 10, y, Bn[0] - 10, yy, INK, 5, a); }
        else if (f === 'nordiazepam') arrow(g, A[0] + A[2] / 2, A[1] + BH + 8, Bn[0] + Bn[2] / 2, Bn[1] - 10, INK, 5, a);
        else arrow(g, A[0] + A[2] + 10, A[1] + BH / 2, Bn[0] - 10, Bn[1] + BH / 2 + (to === 'nordiazepam' ? (A[1] - Bn[1]) * 0.22 : 0), INK, 5, a);
      });
      Object.entries(ND).forEach(([n, [x, y, w, kind]]) => {
        const on = lit(b, n); const a = on ? 1 : 0.34; const c = CC[kind];
        if (n === 'gluc') { box(g, x, y, w, GH, { stroke: c, lw: on && b.i >= 0 ? 6 : 4, a }); txt(g, 'glucurono-\nconjugare', x + w / 2, y + GH / 2, 23, c, { a }); return; }
        box(g, x, y, w, BH, { stroke: c, lw: on && b.i >= 0 ? 6 : 4, a, r: 14 }); fit(g, n, x + w / 2, y + BH / 2 + 1, w - 24, BH - 10, 23, c, { a });
        if (n === 'nordiazepam' && (o.activ || []).includes(b.i)) txt(g, 'metabolit activ', x + w / 2, y - 26, 21, INK, { a: prog(b, b.i) });
      });
    },
  };
}

export const SCENES = { ospe, cards, lant, sinapsa, gabaA, doza, metab };
