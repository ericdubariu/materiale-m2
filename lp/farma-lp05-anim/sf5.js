// Scenele Farmacologie LP 5: analgezice opioide, miorelaxante. Desene în cod (Canvas 2D), pe negru, contur alb, culori pure.
// Fiecare scenă întoarce { home, anchors, draw(g, t, b) } (tools/GHID_motor_nivele.md). Fundalul negru îl pune motorul.
// Scenele generale (ospe, cards, lant) și ajutoarele de desen sunt cele din lp/farma-lp04-anim/sf4.js, neschimbate.
// Scene de mecanism, noi: durere (calea durerii și locurile unde lucrează opioidul), opiSin (sinapsa cu receptori opioizi),
// lc (neuronul adrenergic din locus coeruleus: acut, cronic, oprire), placa (placa motorie: non-depolarizante și depolarizante).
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

/* =================================================== CULORILE LP 5: aceeași structură, aceeași culoare în tot deck-ul */
const C5 = {
  get dur() { return cul('galben'); },      // calea durerii și mediatorul ei; acetilcolina
  get desc() { return cul('albastru'); },   // calea descendentă; ionii de Ca2+ și Na+; noradrenalina
  get endo() { return cul('violet'); },     // neuronii cu opioide endogene; AMPc
  get gaba() { return cul('verde'); },      // interneuronul GABA-ergic
  get med() { return cul('portocaliu'); },  // medicamentul (opioidul, curarizantul)
  get k() { return cul('roz'); },           // ionii de K+
};
const seg = (pts, u) => { const n = pts.length - 1; const s = clamp(u) * n; const i = Math.min(n - 1, Math.floor(s)); return [lerp(pts[i][0], pts[i + 1][0], s - i), lerp(pts[i][1], pts[i + 1][1], s - i)]; };

/* =================================================== CALEA DURERII și cele două locuri unde lucrează opioidul (după figura din LP, p. 3) */
// Pașii: 0 calea ascendentă (trei neuroni) · 1 calea descendentă și neuronii cu opioide endogene · 2 opioidul: în măduvă și în trunchiul cerebral
export function durere() {
  const UP = [[[838, 800], [590, 800]], [[500, 776], [500, 386]], [[500, 336], [500, 176]]];
  return {
    home: HOME, anchors: [[512, 590], [752, 596], [604, 742]],
    draw(g, t, b) {
      const i = b.i; const a0 = act(b, 0) || i === 2 ? 1 : 0.4, a1 = act(b, 1) || i === 2 ? 1 : 0.4; const op = i < 0 ? 1 : i === 2 ? prog(b, 2) : 0;
      [['scoarța cerebrală', 150], ['talamus', 350], ['trunchiul cerebral', 566], ['măduva spinării', 760]].forEach(([s, y]) => txt(g, s, 36, y, 22, INK, { al: 'left', w: 600, a: 0.9 }));
      [250, 450, 680].forEach((y) => line(g, [[30, y], [970, y]], 2, INK, { dash: [8, 12], a: 0.35 }));
      // calea ascendentă: neuronul senzitiv primar → neuronul secundar → neuronul terțiar
      const cd = C5.dur;
      line(g, UP[0], 6, cd, { a: a0 }); line(g, [[604, 800], [582, 782]], 6, cd, { a: a0 }); line(g, [[604, 800], [582, 818]], 6, cd, { a: a0 }); disc(g, 860, 800, 22, cd, { a: a0 });
      line(g, UP[1], 6, cd, { a: a0 }); line(g, [[500, 404], [482, 386]], 6, cd, { a: a0 }); line(g, [[500, 404], [518, 386]], 6, cd, { a: a0 }); disc(g, 500, 800, 24, cd, { a: a0 });
      line(g, UP[2], 6, cd, { a: a0 }); line(g, [[500, 176], [440, 140]], 6, cd, { a: a0 }); line(g, [[500, 176], [560, 140]], 6, cd, { a: a0 }); disc(g, 500, 360, 24, cd, { a: a0 });
      txt(g, 'neuron senzitiv primar', 800, 852, 21, cd, { a: a0 }); txt(g, 'neuron\nsecundar', 408, 830, 21, cd, { a: a0 }); txt(g, 'neuroni terțiari', 396, 300, 21, cd, { a: a0 });
      // semnalul dureros urcă; cu opioid, dincolo de prima sinapsă ajunge mult mai slab
      for (let k = 0; k < 3; k++) {
        const u = (t * 0.22 + k / 3) % 1; const s = Math.min(2, Math.floor(u * 3)); const p = seg(UP[s], u * 3 - s);
        const weak = s > 0 ? op : 0; disc(g, p[0], p[1], 11 - 5 * weak, INK, { lw: 0, a: a0 * (1 - 0.7 * weak) });
      }
      // calea descendentă și neuronii cu opioide endogene
      const cb = C5.desc, ce = C5.endo, cg = C5.gaba;
      line(g, [[740, 566], [740, 694]], 6, cb, { a: a1 }); line(g, [[740, 694], [726, 706]], 6, cb, { a: a1 }); line(g, [[740, 694], [752, 708]], 6, cb, { a: a1 }); disc(g, 740, 546, 21, cb, { a: a1 }); txt(g, 'calea\ndescendentă', 800, 626, 21, cb, { a: a1, al: 'left' });
      disc(g, 728, 724, 17, ce, { a: a1 }); tbar(g, 712, 734, 612, 786, ce, 6, a1); txt(g, 'interneuron cu\nopioide endogene', 764, 716, 20, ce, { a: a1, al: 'left' });
      disc(g, 880, 506, 17, cg, { a: a1 }); tbar(g, 862, 514, 772, 540, cg, 6, a1); txt(g, 'interneuron\nGABA-ergic', 906, 566, 20, cg, { a: a1 });
      line(g, [[880, 190], [880, 470]], 6, ce, { a: a1 }); line(g, [[862, 474], [898, 474]], 6, ce, { a: a1 }); disc(g, 880, 172, 17, ce, { a: a1 }); txt(g, 'neuron cu\nopioide endogene', 806, 104, 20, ce, { a: a1 });
      // opioidul
      if (op > 0) {
        const pu = 0.6 + 0.4 * Math.sin(t * 4);
        disc(g, 578, 800, 40, null, { stroke: C5.med, lw: 6, a: op * pu }); disc(g, 880, 492, 40, null, { stroke: C5.med, lw: 6, a: op * pu });
        txt(g, 'opioid: analgezie spinală', 650, 902, 22, C5.med, { a: op }); line(g, [[590, 884], [582, 846]], 3, C5.med, { a: op * 0.8 });
        txt(g, 'opioid: analgezie supraspinală', 690, 410, 22, C5.med, { a: op }); line(g, [[838, 424], [862, 458]], 3, C5.med, { a: op * 0.8 });
      }
    },
  };
}

/* =================================================== SINAPSA CU RECEPTORI OPIOIZI (după figura din LP, p. 4) */
// Pașii: 0 fără opioid (intră Ca2+, se eliberează mediatorul) · 1 receptorul opioid presinaptic: AMPc scade, Ca2+ nu mai intră
//        2 receptorul opioid postsinaptic: AMPc scade, iese K+ · 3 transmisia redusă
export function opiSin() {
  const N = 10; const PS = Array.from({ length: N }, (_, k) => ({ ph: k / N, dx: ((k * 37) % 100) - 50 }));
  return {
    home: HOME, anchors: [[226, 300], [668, 398], [668, 566], [150, 866]],
    draw(g, t, b) {
      const i = b.i; const pre = i < 0 || i >= 1, post = i < 0 || i >= 2; const pp = i === 1 ? prog(b, 1) : pre ? 1 : 0, pq = i === 2 ? prog(b, 2) : post ? 1 : 0;
      // terminația presinaptică
      g.save(); g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath();
      g.moveTo(345, 70); g.bezierCurveTo(345, 170, 210, 180, 210, 300); g.lineTo(210, 430); g.quadraticCurveTo(210, 470, 250, 470);
      g.lineTo(550, 470); g.quadraticCurveTo(590, 470, 590, 430); g.lineTo(590, 300); g.bezierCurveTo(590, 180, 455, 170, 455, 70); g.stroke(); g.restore();
      txt(g, 'terminația presinaptică', 400, 216, 21, INK, { w: 600 });
      [[300, 384, 44], [404, 318, 36]].forEach(([x, y, r], j) => { disc(g, x, y, r, null, { lw: 4 }); for (let k = 0; k < 5; k++) disc(g, x + Math.cos(k * 1.26 + j) * r * 0.48, y + Math.sin(k * 1.26 + j) * r * 0.48, 7, C5.dur, { lw: 0 }); });
      // canalul de Ca2+ din peretele terminației
      box(g, 572, 300, 36, 14, { fill: C5.desc, r: 6, lw: 3 }); box(g, 572, 336, 36, 14, { fill: C5.desc, r: 6, lw: 3 }); txt(g, 'Ca2+', 740, 290, 22, C5.desc);
      for (let k = 0; k < 4; k++) { const u = (t * 0.3 + k / 4) % 1; const x = lerp(760, 470, u); const stop = pp > 0.5 && x < 640; if (!stop) disc(g, x, 325 + Math.sin(k * 2 + u * 6) * 3, 8, C5.desc, { lw: 0, a: u < 0.1 ? u / 0.1 : u > 0.85 ? (1 - u) / 0.15 : 1 }); }
      if (pp > 0) tbar(g, 690, 325, 622, 325, C5.med, 6, pp);
      // receptorul opioid presinaptic
      box(g, 572, 392, 36, 52, { fill: BG, r: 10, lw: 4, stroke: pre ? C5.med : INK }); txt(g, 'receptor\nopioid', 790, 424, 20, INK, { w: 600 });
      if (pp > 0) { disc(g, lerp(720, 630, pp), 418, 15, C5.med, { lw: 3 }); txt(g, 'AMPc scade', 480, 430, 21, C5.endo, { a: pp }); }
      // membrana postsinaptică
      line(g, [[50, 640], [118, 640]], 6, INK); line(g, [[182, 640], [950, 640]], 6, INK);
      box(g, 268, 622, 70, 60, { fill: C5.dur, r: 12, lw: 4 }); disc(g, 303, 622, 16, BG, { lw: 4 }); txt(g, 'receptorul mediatorului', 330, 716, 20, INK, { w: 600 });
      // canalul de K+
      box(g, 122, 606, 16, 68, { fill: C5.k, r: 6, lw: 3 }); box(g, 162, 606, 16, 68, { fill: C5.k, r: 6, lw: 3 }); txt(g, 'K+', 90, 760, 22, C5.k);
      if (pq > 0) { for (let k = 0; k < 4; k++) { const u = (t * 0.32 + k / 4) % 1; disc(g, 150 + Math.sin(k * 2 + u * 5) * 3, lerp(790, 520, u), 8, C5.k, { lw: 0, a: pq * (u < 0.1 ? u / 0.1 : u > 0.85 ? (1 - u) / 0.15 : 1) }); } arrow(g, 96, 730, 96, 560, C5.k, 5, pq); }
      // receptorul opioid postsinaptic
      box(g, 606, 614, 52, 60, { fill: BG, r: 10, lw: 4, stroke: post ? C5.med : INK }); txt(g, 'receptor opioid', 800, 600, 20, INK, { w: 600 });
      if (pq > 0) { disc(g, 632, lerp(520, 596, pq), 15, C5.med, { lw: 3 }); txt(g, 'AMPc scade', 632, 720, 21, C5.endo, { a: pq }); }
      if (pre) txt(g, 'opioid', 760, 372, 22, C5.med, { a: Math.max(pp, pre ? 1 : 0) });
      // mediatorul: mult fără opioid, puțin cu opioid
      const many = pre ? 3 : N;
      PS.slice(0, many).forEach((p, k) => { const u = (t * 0.2 + p.ph) % 1; const pos = seg([[300, 430], [300, 500], [303 + p.dx * 1.6, 560], [303 + p.dx * 0.3, 606]], u); disc(g, pos[0], pos[1], 9, C5.dur, { lw: 2, stroke: BG, a: u > 0.9 ? (1 - u) / 0.1 : 1 }); });
      txt(g, 'neuronul postsinaptic', 520, 800, 22, INK);
      const fin = i < 0 || i === 3; box(g, 140, 852, 720, 60, { stroke: fin ? C5.med : INK, lw: fin ? 6 : 3, a: fin || i === 0 ? 1 : 0.4 });
      txt(g, pre ? 'cu opioid: transmisia semnalului e redusă' : 'fără opioid: transmisia continuă', 500, 883, 23, fin ? C5.med : INK, { a: fin || i === 0 ? 1 : 0.4 });
    },
  };
}

/* =================================================== LOCUS COERULEUS: acut, cronic, oprire (după figura din LP, p. 5) */
// Pașii: 0 receptorii μ pe neuronii adrenergici · 1 expunerea acută · 2 expunerea cronică · 3 oprirea bruscă
export function lc() {
  const P = [{ cx: 180, t: 'expunere acută', m: 1, lev: 0.22, na: 2, s: 'noradrenalină\nsub normal' }, { cx: 500, t: 'expunere cronică', m: 1, lev: 0.55, na: 5, s: 'noradrenalină\nnormală' }, { cx: 820, t: 'oprire bruscă', m: 0, lev: 0.95, na: 12, s: 'noradrenalină\npeste normal' }];
  return {
    home: HOME, anchors: [[58, 178], [44, 72], [364, 72], [684, 72]],
    draw(g, t, b) {
      const i = b.i;
      P.forEach((p, j) => {
        const on = i < 0 || i === j + 1; const a = on ? 1 : i === 0 ? 0.6 : 0.34; const cx = p.cx;
        txt(g, p.t, cx, 92, 25, INK, { a, w: 800 });
        // morfina și receptorul μ
        if (p.m) for (let k = 0; k < 5; k++) disc(g, cx - 40 + k * 20, 140 + ((k * 7) % 3) * 12 + Math.sin(t * 1.5 + k) * 3, 8, C5.med, { lw: 0, a });
        else txt(g, 'fără morfină', cx, 150, 20, INK, { a, w: 600 });
        box(g, cx - 130, 214, 260, 330, { lw: on && i > 0 ? 6 : 4, a, r: 26 });
        box(g, cx - 28, 190, 56, 50, { fill: BG, stroke: i === 0 ? C5.med : INK, lw: i === 0 ? 7 : 4, r: 12, a: i === 0 ? 1 : a }); txt(g, 'μ', cx, 215, 26, i === 0 ? C5.med : INK, { a: i === 0 ? 1 : a });
        // adenilat-ciclaza: inhibată cât timp morfina stă pe receptor
        txt(g, 'AC', cx, 306, 26, INK, { a });
        if (p.m) tbar(g, cx, 246, cx, 282, C5.med, 6, a);
        arrow(g, cx, 328, cx, 372, INK, 5, a);
        // nivelul de AMPc
        const lv = on && i > 0 ? lerp(0.55, p.lev, prog(b, i, 0.3)) : p.lev;
        box(g, cx - 36, 388, 72, 130, { lw: 4, a, r: 8 }); box(g, cx - 32, 514 - 122 * lv, 64, 122 * lv, { fill: C5.endo, lw: 0, r: 4, a });
        line(g, [[cx - 52, 514 - 122 * 0.55], [cx + 52, 514 - 122 * 0.55]], 3, INK, { dash: [6, 6], a });
        txt(g, 'AMPc', cx - 86, 430, 20, C5.endo, { a }); txt(g, 'normal', cx + 90, 446, 17, INK, { a, w: 600 });
        if (j >= 1) txt(g, 'adaptare', cx + 84, 494, 16, INK, { a, w: 600 });
        // noradrenalina eliberată
        for (let k = 0; k < p.na; k++) { const u = (t * 0.25 + k / p.na) % 1; disc(g, cx + Math.sin(k * 2.3) * 70 * u, lerp(556, 690, u), 8, C5.desc, { lw: 0, a: a * (u > 0.85 ? (1 - u) / 0.15 : 1) }); }
        txt(g, p.s, cx, 742, 21, C5.desc, { a });
      });
      const a3 = i < 0 || i === 3 ? 1 : 0.34; box(g, 690, 786, 260, 60, { stroke: C5.med, lw: i === 3 ? 6 : 4, a: a3 }); txt(g, 'sindrom de abstinență', 820, 817, 21, INK, { a: a3 });
      const a1 = i < 0 || i === 1 ? 1 : 0.34; box(g, 50, 786, 260, 60, { lw: 4, a: a1 }); txt(g, 'efectele morfinei', 180, 817, 21, INK, { a: a1 });
      txt(g, 'neuron adrenergic din locus coeruleus', 500, 896, 21, INK, { w: 600 });
    },
  };
}

/* =================================================== PLACA MOTORIE: curarizantele (după figurile din LP, p. 9–10) */
// sceneOpts.mode: 'nondep' (0 normal: acetilcolina deschide canalul · 1 blocantul ocupă receptorul · 2 la fel, indicațiile · 3 neostigmina)
//                 'dep' (0 faza I · 1 faza II · 2 la fel, când se folosește · 3 pseudocolinesteraza îl degradează)
export function placa({ spec }) {
  const o = spec.sceneOpts || {}; const mode = o.mode || 'nondep';
  const ST = mode === 'dep'
    ? [{ lig: 'sux', open: 1, m: 'fasc', lab: 'faza I: depolarizare prelungită' }, { lig: 'sux', open: 0, m: 'relax', lab: 'faza II: repolarizare și desensibilizare' }, { lig: 'sux', open: 0, m: 'relax', lab: 'efect în sub 1 minut · durează sub 10 minute' }, { lig: 'none', open: 0, m: 'relax', lab: 'în plasmă: degradat de pseudocolinesterază' }]
    : [{ lig: 'ach', open: 1, m: 'contr', lab: 'depolarizare → contracție' }, { lig: 'bloc', open: 0, m: 'relax', lab: 'canalul rămâne închis → relaxare' }, { lig: 'bloc', open: 0, m: 'relax', lab: 'intravenos · revenire în 40–90 de minute' }, { lig: 'ach', open: 1, m: 'contr', inh: 1, lab: 'mai multă acetilcolină scoate blocantul' }];
  const RX = [300, 500, 700];
  return {
    home: HOME, anchors: [[212, 500], [412, 500], [62, 742], [760, 420]],
    draw(g, t, b) {
      const i = b.i; const s = ST[i < 0 ? 0 : Math.min(i, ST.length - 1)]; const p = i < 0 ? 1 : prog(b, i);
      // terminația nervoasă
      g.save(); g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath();
      g.moveTo(445, 60); g.bezierCurveTo(445, 150, 260, 150, 260, 270); g.lineTo(260, 350); g.quadraticCurveTo(260, 390, 300, 390);
      g.lineTo(700, 390); g.quadraticCurveTo(740, 390, 740, 350); g.lineTo(740, 270); g.bezierCurveTo(740, 150, 555, 150, 555, 60); g.stroke(); g.restore();
      txt(g, 'terminația nervului motor', 500, 200, 21, INK, { w: 600 });
      [[380, 304], [500, 288], [620, 304]].forEach(([x, y], j) => { disc(g, x, y, 38, null, { lw: 4 }); for (let k = 0; k < 5; k++) disc(g, x + Math.cos(k * 1.26 + j) * 18, y + Math.sin(k * 1.26 + j) * 18, 7, C5.dur, { lw: 0 }); });
      txt(g, 'acetilcolină', 150, 300, 21, C5.dur);
      // acetilcolina din fantă
      const nA = s.inh ? 12 : mode === 'dep' ? 0 : 5;
      for (let k = 0; k < nA; k++) { const u = (t * 0.2 + k / nA) % 1; const x = 300 + ((k * 137) % 400); disc(g, x + Math.sin(k + u * 6) * 8, lerp(400, 540, u), 8, C5.dur, { lw: 0, a: u > 0.85 ? (1 - u) / 0.15 : u < 0.1 ? u / 0.1 : 1 }); }
      // colinesteraza din fantă (doar la non-depolarizante)
      if (mode !== 'dep') { box(g, 780, 440, 190, 56, { lw: 4, r: 14, a: s.inh ? 1 : 0.6 }); txt(g, 'colinesteraza', 875, 469, 20, INK, { a: s.inh ? 1 : 0.6, w: 600 }); if (s.inh) { txt(g, 'neostigmină', 880, 398, 21, C5.med, { a: p }); tbar(g, 880, 414, 880, 432, C5.med, 6, p); } }
      else { const on = s.lig === 'none'; box(g, 766, 430, 212, 70, { lw: on ? 6 : 4, r: 14, a: on ? 1 : 0.5, stroke: on ? C5.med : INK }); txt(g, 'pseudocolinesteraza\n(în plasmă)', 872, 465, 18, INK, { a: on ? 1 : 0.5, w: 600 }); }
      // membrana fibrei musculare și receptorii nicotinici
      line(g, [[40, 610], [252, 610]], 6, INK); line(g, [[348, 610], [452, 610]], 6, INK); line(g, [[548, 610], [652, 610]], 6, INK); line(g, [[748, 610], [960, 610]], 6, INK);
      RX.forEach((x, j) => {
        box(g, x - 46, 574, 36, 76, { fill: BG, r: 12, lw: 5 }); box(g, x + 10, 574, 36, 76, { fill: BG, r: 12, lw: 5 });
        if (!s.open) line(g, [[x - 10, 612], [x + 10, 612]], 8, INK);
        else for (let k = 0; k < 2; k++) { const u = (t * 0.5 + k / 2 + j * 0.2) % 1; disc(g, x, lerp(540, 662, u), 7, C5.desc, { lw: 0, a: u < 0.1 ? u / 0.1 : u > 0.85 ? (1 - u) / 0.15 : 1 }); }
        // ce stă pe situsul de legare
        if (s.lig === 'ach') disc(g, x - 28, 562, 11, C5.dur, { lw: 3 });
        if (s.lig === 'bloc') box(g, x - 44, 548, 32, 26, { fill: C5.med, r: 7, lw: 3, a: p });
        if (s.inh) box(g, x - 44 - 60 * p, 548 - 80 * p, 32, 26, { fill: C5.med, r: 7, lw: 3, a: 1 - p });
        if (s.lig === 'sux') { disc(g, x - 36, 560, 10, C5.med, { lw: 3 }); disc(g, x - 20, 560, 10, C5.med, { lw: 3 }); }
        if (mode === 'dep' && s.lig === 'none') { disc(g, x - 36 + 40 * p, 560 - 110 * p, 10, C5.med, { lw: 3, a: 1 - p }); disc(g, x - 20 + 40 * p, 560 - 110 * p, 10, C5.med, { lw: 3, a: 1 - p }); }
      });
      txt(g, 'receptori nicotinici', 150, 668, 20, INK, { w: 600 }); if (s.open) txt(g, 'Na+', 800, 668, 22, C5.desc);
      txt(g, mode === 'dep' ? 'suxametoniu' : 'blocant non-depolarizant', 850, 560, 20, C5.med, { a: s.lig === 'ach' && !s.inh ? 0 : s.inh || s.lig === 'none' ? 1 - p : 1 });
      // fibra musculară
      const jit = s.m === 'fasc' ? Math.sin(t * 14) * 8 : 0; const w = (s.m === 'relax' ? 720 : 520) + jit, h = s.m === 'relax' ? 70 : 104;
      box(g, 500 - w / 2, 772 - h / 2, w, h, { lw: 5, r: 30, stroke: cul('roz') }); for (let k = 1; k < 12; k++) line(g, [[500 - w / 2 + (w / 12) * k, 772 - h / 2 + 10], [500 - w / 2 + (w / 12) * k, 772 + h / 2 - 10]], 3, cul('roz'), { a: 0.6 });
      txt(g, s.m === 'relax' ? 'mușchi relaxat' : s.m === 'fasc' ? 'contracții trecătoare' : 'mușchi contractat', 500, 696, 21, INK, { w: 600 });
      box(g, 110, 846, 780, 60, { stroke: C5.med, lw: 4 }); txt(g, s.lab, 500, 877, 23, INK);
    },
  };
}

export const SCENES = { ospe, cards, lant, durere, opiSin, lc, placa };
