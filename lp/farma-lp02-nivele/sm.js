// Kit comun Farmacologie M2 (sistemul nervos): coperta, panouri generice (board), coloane de neurotransmițători,
// sinapsa animată (ciclul de viață, amfetamina, cocaina), potențialele postsinaptice, rețeta.
// Aceeași copie în toate deck-urile Farma M2. Coordonatele: scena 1000 × 934 (coloana îngustă: 600 × 897).
import { potrivit, W, H, HOME, C, OUT, INK, culo, clamp, lerp, ease, REDUCED, bg, panel, P, loopT, txt, pill, dot, ell, arr, cross, check, receptor, channel, icon, paint, blob, bb, STINS } from './fk.js';

export const M = {
  get nt() { return culo('roz'); }, get amph() { return culo('portocaliu'); }, get coca() { return culo('portocaliu'); }, get ado() { return culo('violet'); }, get caf() { return culo('portocaliu'); },
  na: '#FFFFFF', get cl() { return culo('verde'); }, get ca() { return culo('albastru'); }, mg: '#FFFFFF',
  // celulele: umplere discretă (aproape negru, opacă), contur alb; textul de pe ele e alb
  pre: '#2A2400', preS: '#2A2400', post: '#2A0D1B', postS: '#2A0D1B', ves: '#000000', glia: '#002613', gliaS: '#002613',
  get acc() { return culo('portocaliu'); },
};
const fr = (x) => x - Math.floor(x);
const R = (i) => fr(Math.sin(i * 12.9898 + 4.1) * 43758.5453);
const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

/* =================================================== COPERTA: 4 panouri, fiecare cu o iconiță și 2 rânduri */
export function cover({ spec }) {
  const it = spec.sceneOpts.items; const Rr = [[40, 50], [520, 50], [40, 490], [520, 490]];
  return {
    home: HOME, anchors: Rr.map(([x, y]) => [x + 30, y + 30]),
    draw(g, t, b) {
      bg(g);
      it.forEach((o, i) => {
        const [x, y] = Rr[i]; const act = b.i === i || (b.i < 0 && Math.floor(t / 2.4) % 4 === i);
        panel(g, x, y, 440, 400, { fill: act ? 'rgba(255,214,0,.13)' : 'rgba(255,255,255,.06)', stroke: act ? C.hi : 'rgba(255,255,255,.45)', lw: act ? 5 : 3 });
        if (o.draw) o.draw(g, x + 220, y + 165, t); else if (o.ico) icon(g, o.ico, x + 220, y + 165, 1.5, o.io || {});
        txt(g, o.t, x + 220, y + 315, 26, C.hi, { maxW: 400 });
        if (o.s) txt(g, o.s, x + 220, y + 358, 20, C.cream, { w: 700, maxW: 400 });
      });
    },
  };
}

/* =================================================== BOARD: panouri cu titlu + rânduri; punctul aprinde grupul lui
   sceneOpts: { title?, cols?, narrow?, items: [{ h, l: [rânduri], c: culoarea titlului, x?, y?, w?, h2?, ico?, x2?: tăiat, ok?: bifat }],
                groups?: [[indicii item-urilor pe punct]], arrows?: [[i, j]] } */
export function board({ spec }) {
  const o = spec.sceneOpts; const T = o.items; const WW = o.narrow ? 600 : W, HH = o.narrow ? 897 : H;
  const cols = o.cols || 2; const top = o.title ? 160 : 72; const rows = Math.ceil(T.length / cols);
  const GX = 18, GY = 18; const w0 = (WW - 40 - GX * (cols - 1)) / cols; const h0 = (HH - top - 20 - GY * (rows - 1)) / rows;
  const box = T.map((it, k) => (it.x != null ? [it.x, it.y, it.w, it.h2] : [20 + (k % cols) * (w0 + GX), top + Math.floor(k / cols) * (h0 + GY), w0, h0]));
  const groups = o.groups || T.map((_, k) => [k]);
  const still = !!o.still;
  return {
    W: WW, H: HH, home: { x: WW / 2, y: HH / 2, z: 1 },
    anchors: groups.map((gr) => { const [x, y] = box[gr[0]]; return [x + 24, y + 24]; }),
    draw(g, t, b) {
      bg(g, WW, HH);
      if (o.title) txt(g, o.title, WW / 2, 130, 26, C.cream, { maxW: WW - 40 });
      const act = b.i >= 0 && !still ? groups[b.i] || [] : [];
      (o.arrows || []).forEach(([i, j]) => { const A = box[i], B = box[j]; const ax = A[0] + A[2] / 2, ay = A[1] + A[3], bx = B[0] + B[2] / 2, by = B[1]; if (Math.abs(ay - by) < 30 || by < ay) arr(g, A[0] + A[2], A[1] + A[3] / 2, B[0], B[1] + B[3] / 2, C.cream, 6, 0.8); else arr(g, ax, ay + 4, bx, by - 4, C.cream, 6, 0.8); });
      T.forEach((it, k) => {
        const [x, y, w, h] = box[k]; const on = act.includes(k); const a = b.i < 0 || still || on || !act.length ? 1 : 0.5;
        panel(g, x, y, w, h, { fill: on ? 'rgba(255,214,0,.15)' : 'rgba(255,255,255,.06)', stroke: on ? C.hi : 'rgba(255,255,255,.45)', lw: on ? 5 : 3, alpha: a });
        const off = a < 1;
        let yy = y + 36;   // antetul lasă loc badge-ului din colțul din stânga
        if (it.h) { const hw = Math.min(w - 58, it.hw || w - 58); pill(g, x + w / 2 + 18, yy, hw, 46, it.c || M.acc, it.h, { size: it.hs || 21, off, col: it.hc }); yy += 46; }
        if (it.ico) { icon(g, it.ico, x + w / 2, yy + 40, it.is || 0.8, { alpha: a, ...(it.io || {}) }); yy += 92; }
        const L = it.l || []; const h1 = y + h - 14 - yy; const fs = potrivit(g, L, it.fs || (L.length > 5 ? 18 : 20), w - 34, h1); const lh = fs * 1.38;
        yy += Math.max(0, Math.min(46, (h1 - L.reduce((q, ln) => q + String(ln).split('\n').length * lh + 4, 0)) / 2));
        L.forEach((ln) => { const n = String(ln).split('\n').length; txt(g, ln, x + w / 2, yy + (n * lh) / 2 - 2, fs, it.lc || C.cream, { w: 700, alpha: off ? 0.68 : 1, maxW: w - 22 }); yy += n * lh + 4; });
        if (it.x2) cross(g, x + w - 34, y + 34, 16, C.key, a);
        if (it.ok) check(g, x + w - 34, y + 34, 15, C.gs, a);
      });
    },
  };
}

/* =================================================== COLOANE DE NEUROTRANSMIȚĂTORI
   sceneOpts.cols: [{ n, c, syn: [precursor, enzimă, produs, (enzimă, produs…)], ves, rec: [..], end: [..] }]
   groups: pe punct, coloanele aprinse. Fiecare coloană: lanțul de sinteză sus → transportorul vezicular → receptorii → încetarea. */
export function ntcols({ spec }) {
  const o = spec.sceneOpts; const Cs = o.cols; const n = Cs.length; const GX = 16; const w = (W - 40 - GX * (n - 1)) / n;
  const X = Cs.map((_, k) => 20 + k * (w + GX)); const groups = o.groups || Cs.map((_, k) => [k]);
  return {
    home: HOME, anchors: groups.map((gr) => [X[gr[0]] + 26, 70]),
    draw(g, t, b) {
      bg(g);
      const act = b.i >= 0 && !o.still ? groups[b.i] || [] : [];
      Cs.forEach((c, k) => {
        const x = X[k], cx = x + w / 2; const on = act.includes(k); const a = b.i < 0 || o.still || on || !act.length ? 1 : 0.45;
        panel(g, x, 52, w, H - 60, { fill: on ? 'rgba(255,214,0,.13)' : 'rgba(255,255,255,.05)', stroke: on ? C.hi : 'rgba(255,255,255,.45)', lw: on ? 5 : 3, alpha: a });
        pill(g, cx + 14, 94, w - 48, 54, c.c, c.n, { size: n > 3 ? 19 : 23, off: a < 1, col: c.tc || OUT });
        // lanțul de sinteză: nod, enzimă (pe săgeată), nod...
        const S = c.syn; let y = 156; const fs = n > 3 ? 17 : 19;
        for (let j = 0; j < S.length; j++) {
          if (j % 2 === 0) { pill(g, cx, y, w - 34, 40, j === S.length - 1 ? c.c : '#efe3cf', S[j], { size: fs, alpha: a, r: 14 }); y += 34; }
          else { arr(g, cx - (w - 34) / 2 + 22, y - 6, cx - (w - 34) / 2 + 22, y + 34, C.cream, 5, a); txt(g, S[j], cx + 14, y + 14, fs - 1, C.hi, { alpha: a, maxW: w - 70, w: 700 }); y += 50; }
        }
        y += 10;
        // vezicula cu transportorul
        if (c.ves) { ell(g, cx - (w > 200 ? 60 : 40), y + 34, 30, 30, M.ves, { ow: 4, alpha: a }); for (let q = 0; q < 5; q++) dot(g, cx - (w > 200 ? 60 : 40) + Math.cos(q * 1.3) * 14, y + 34 + Math.sin(q * 1.3) * 14, 6, c.c, { alpha: a, ow: 2 }); txt(g, c.ves, cx + (w > 200 ? 30 : 22), y + 34, fs, C.cream, { alpha: a, maxW: w - (w > 200 ? 120 : 90), w: 700 }); y += 84; }
        // receptorii
        txt(g, 'receptori', cx, y + 4, 17, C.dim, { alpha: a, w: 700 }); y += 30;
        (c.rec || []).forEach((r) => { pill(g, cx, y + 14, w - 34, 38, C.rec, r, { size: fs - 1, alpha: a, r: 12 }); y += 46; });
        y += 8;
        txt(g, 'încetarea', cx, y + 4, 17, C.dim, { alpha: a, w: 700 }); y += 30;
        (c.end || []).forEach((r) => { pill(g, cx, y + 14, w - 34, 38, C.enz, r, { size: fs - 1, alpha: a, r: 12 }); y += 46; });
      });
    },
  };
}

/* =================================================== SINAPSA ANIMATĂ
   mode: 'life' (6 puncte: criterii, sinteză, stocare, eliberare, receptori, încetare a/b/c)
         'amph' (4 puncte: intră prin DAT, blochează VMAT-2, inhibă MAO, inversează transportorul)
         'coca' (3 puncte: blochează DAT/SERT/NET, acumulare + receptori, blochează canalul de Na⁺)
   sceneOpts.still = true: desen fix cu starea finală (pentru recapitulare). */
export const VES = [[330, 300], [450, 245], [575, 300], [690, 250], [420, 372]];
export const RECX = [330, 450, 570, 690];
const DAT = [235, 405]; const ENZ = [815, 505]; const MAO = [690, 140]; const SYN = [305, 150];
export const CLEFT = Array.from({ length: 16 }, (_, i) => [300 + R(i) * 420, 452 + R(i + 40) * 82]);
export const CYTO = Array.from({ length: 10 }, (_, i) => [260 + R(i + 7) * 470, 175 + R(i + 19) * 150]);

export function terminal(g, glow) {
  const p = new Path2D();
  p.moveTo(445, -10); p.lineTo(445, 90); p.bezierCurveTo(445, 120, 180, 110, 170, 250); p.bezierCurveTo(162, 360, 200, 425, 300, 430);
  p.lineTo(700, 430); p.bezierCurveTo(800, 425, 838, 360, 830, 250); p.bezierCurveTo(820, 110, 555, 120, 555, 90); p.lineTo(555, -10); p.closePath();
  g.save(); if (glow) { g.shadowColor = C.hi; g.shadowBlur = 30 * glow; }
  paint(g, p, M.pre, M.preS, '#fff2c4', [170, 0, 660, 430], OUT, 6); g.restore();
}
export function postcell(g, glow) {
  const p = new Path2D(); p.moveTo(110, 934); p.lineTo(110, 600); p.bezierCurveTo(110, 575, 140, 568, 170, 568); p.lineTo(830, 568); p.bezierCurveTo(860, 568, 890, 575, 890, 600); p.lineTo(890, 934); p.closePath();
  g.save(); if (glow) { g.shadowColor = culo('roz'); g.shadowBlur = 36 * glow; }
  paint(g, p, M.post, M.postS, '#ffe0ea', [110, 568, 780, 366], OUT, 6); g.restore();
}
export function vesicle(g, x, y, fill, col, o = {}) {
  ell(g, x, y, 34, 34, M.ves, { ow: 4 });
  const n = Math.round(7 * fill); for (let q = 0; q < n; q++) dot(g, x + Math.cos(q * 0.9 + 0.3) * (q % 2 ? 17 : 9), y + Math.sin(q * 0.9 + 0.3) * (q % 2 ? 17 : 9), 7, col, { ow: 2 });
  if (o.vmat != null) { pill(g, x + 30, y - 22, 22, 22, '#9be15d', '', { r: 6, ow: 3 }); if (o.vmat > 0.01) cross(g, x + 30, y - 22, 12, C.key, o.vmat); }
}
export function transporter(g, x, y, col, lab, o = {}) {
  g.save(); g.translate(x, y); g.rotate(-0.55);
  for (const d of [-1, 1]) { const p = new Path2D(); p.roundRect(d < 0 ? -30 : 4, -34, 26, 68, 10); paint(g, p, col, null, '#ffffff', [-30, -34, 60, 68], OUT, 4); }
  g.restore();
  if (lab) txt(g, lab, x + 10, y - 78, 19, C.cream, { maxW: 250 });
  if (o.block > 0.01) cross(g, x + 4, y + 6, 18, C.key, o.block);
}
export function mito(g, x, y, lab, off) {
  ell(g, x, y, 62, 32, '#f0a07a', { ow: 4, rot: -0.2 });
  g.save(); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 3; g.beginPath(); for (let k = -3; k <= 3; k++) { g.moveTo(x + k * 15, y - 20); g.quadraticCurveTo(x + k * 15 + 8, y, x + k * 15, y + 20); } g.stroke(); g.restore();
  txt(g, lab, x, y + 52, 20, C.cream);
  if (off > 0.01) cross(g, x + 52, y - 26, 16, C.key, off);
}
function spark(g, x, y, a) { if (a <= 0.01) return; g.save(); g.globalAlpha = clamp(a); g.shadowColor = C.hi; g.shadowBlur = 24; dot(g, x, y, 16, C.hi, { ow: 3 }); g.restore(); }

export function synapse({ spec }) {
  const o = spec.sceneOpts || {}; const mode = o.mode || 'life'; const still = !!o.still;
  const NP = { life: 6, amph: 4, coca: 3 }[mode];
  const AN = {
    life: [[560, 150], [SYN[0] - 96, SYN[1] - 46], [VES[1][0] + 34, VES[1][1] - 44], [420, 430], [RECX[1], 615], DAT],
    amph: [[DAT[0] - 40, DAT[1] - 40], [VES[1][0] + 34, VES[1][1] - 30], [MAO[0] + 70, MAO[1] - 30], [DAT[0] + 40, DAT[1] + 50]],
    coca: [[DAT[0] - 40, DAT[1] - 40], [RECX[1], 615], [930, 120]],
  }[mode];
  const PH = {
    life: ['criteriile', 'sinteza', 'stocarea', 'eliberarea', 'acțiunea pe receptori', 'încetarea: a · b · c'],
    amph: ['1 · intră prin transportor', '2 · blochează VMAT-2', '3 · inhibă MAO', '4 · transportor inversat'],
    coca: ['blochează recaptarea', 'monoaminele se acumulează', 'blochează canalele de Na⁺'],
  }[mode];
  return {
    home: HOME, anchors: AN, phase: (i) => PH[i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, NP, 0.75);
      const cur = still ? NP : b.i;
      postcell(g, 0); terminal(g, mode === 'life' && cur === 0 ? 0.8 : 0);
      txt(g, 'terminația presinaptică', 840, 128, 20, C.cream, { w: 700 });
      txt(g, 'fanta sinaptică', 905, mode === 'life' ? 458 : 500, 18, C.dim, { w: 700 });
      txt(g, 'celula postsinaptică', 500, 900, 21, OUT, { stroke: false });
      RECX.forEach((x) => receptor(g, x, 612, C.rec, '', { s: 0.75 }));
      txt(g, 'receptori', 810, 640, 20, OUT, { stroke: false });
      if (mode === 'life') drawLife(g, t, S, cur, still);
      if (mode === 'amph') drawAmph(g, t, S, cur, still);
      if (mode === 'coca') drawCoca(g, t, S, cur, still);
    },
  };
}

export function bindGlow(g, lvl, t) { if (lvl <= 0.01) return; RECX.forEach((x, k) => { g.save(); g.globalAlpha = clamp(lvl) * (0.6 + 0.4 * Math.sin(t * 5 + k)); g.shadowColor = C.hi; g.shadowBlur = 30; g.strokeStyle = C.hi; g.lineWidth = 6; g.beginPath(); g.arc(x, 612, 46, 0, 7); g.stroke(); g.restore(); }); }

function drawLife(g, t, S, cur, still) {
  const s1 = S(1), s2 = S(2), s3 = S(3), s4 = S(4), s5 = S(5);
  // sinteza: enzima + precursorii care coboară pe axon
  pill(g, SYN[0], SYN[1], 120, 44, C.enz, 'enzimă', { size: 19 });
  txt(g, 'precursor', 560, 86, 19, C.cream, { w: 700 });
  if (cur === 1 && !still) for (let k = 0; k < 4; k++) { const u = fr(t * 0.5 + k / 4); dot(g, lerp(500, SYN[0], u), lerp(30, SYN[1], u), 8, '#f2c14e', { ow: 2 }); }
  // neurotransmițătorul în citoplasmă (după sinteză, înainte de stocare)
  CYTO.forEach((p, k) => { const a = s1 * (1 - s2); if (a > 0.02) dot(g, p[0], p[1], 8, M.nt, { alpha: a, ow: 2 }); if (cur === 2 && !still) { const v = VES[k % 4]; const q = mix(p, v, ease(s2)); dot(g, q[0], q[1], 8, M.nt, { alpha: 1 - s2 * 0.6, ow: 2 }); } });
  // veziculele
  VES.forEach((v, k) => { let [x, y] = v; if (k === 4) y = lerp(372, 410, s3); if (k === 4 && s3 > 0.6) return; vesicle(g, x, y, s2, M.nt); });
  txt(g, 'vezicule', 620, 375, 19, C.cream, { w: 700 });
  // potențialul de acțiune
  if (cur === 3 && !still) spark(g, 500, lerp(0, 120, fr(t * 0.8)), 1);
  // eliberarea în fantă și legarea de receptori
  const rel = s3 * (1 - s5);
  CLEFT.forEach((p, k) => {
    if (rel < 0.02 && !(cur === 5)) return;
    const src = [420, 420]; let q = mix(src, p, ease(s3));
    if (s4 > 0) q = mix(q, [RECX[k % 4] + ((k >> 2) % 2 ? 14 : -14), 565], ease(s4) * 0.9);
    if (cur === 5 || still) {
      const w = k % 3; const u = ease(s5);
      if (w === 0) q = mix(q, [DAT[0] + 10, DAT[1] - 40], u); else if (w === 1) q = mix(q, [k % 2 ? 1010 : -10, p[1]], u); else q = mix(q, ENZ, u);
      if (w === 2 && u > 0.9) { dot(g, ENZ[0] - 14, ENZ[1] + 30, 5, M.nt, { ow: 2 }); dot(g, ENZ[0] + 14, ENZ[1] + 30, 5, M.nt, { ow: 2 }); return; }
      if (still) return;
    }
    dot(g, q[0], q[1], 8, M.nt, { ow: 2 });
  });
  bindGlow(g, s4 * (1 - s5), t);
  // încetarea: transportorul, difuzia, enzima
  transporter(g, DAT[0], DAT[1], C.tran, 'transportor');
  pill(g, ENZ[0], ENZ[1], 104, 40, C.enz, 'enzimă', { size: 18 });
  if (cur === 5 || still) {
    txt(g, 'a · recaptare', DAT[0] - 40, DAT[1] + 52, 19, C.hi, { align: 'left' });
    txt(g, 'b · difuzie', 120, 520, 19, C.hi);
    arr(g, 260, 520, 140, 545, C.hi, 5, 0.9); arr(g, 740, 545, 880, 545, C.hi, 5, 0.9);
    txt(g, 'c · degradare', ENZ[0], ENZ[1] - 40, 19, C.hi);
  }
}

function drawAmph(g, t, S, cur, still) {
  const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3);
  // MAO pe mitocondrie, DAT pe membrana presinaptică
  mito(g, MAO[0], MAO[1], 'MAO', s2);
  // amfetamina intră prin transportor
  for (let k = 0; k < 4; k++) { const u = still ? 1 : clamp(s0 * 1.3 - k * 0.1); const p = mix([DAT[0] - 40 + k * 30, 500], [320 + k * 50, 345 - k * 25], ease(u)); dot(g, p[0], p[1], 11, M.amph, { ow: 3 }); }
  txt(g, 'AMPH', 160, 470, 21, M.amph);
  // veziculele golite (VMAT-2 blocat) → monoaminele trec în citoplasmă
  VES.slice(0, 4).forEach((v) => vesicle(g, v[0], v[1], 1 - 0.75 * s1, M.nt, { vmat: s1 }));
  txt(g, 'VMAT-2', VES[1][0] + 34, VES[1][1] - 62, 19, '#9be15d');
  const cyto = Math.round(10 * (0.25 * s1 + 0.45 * s1 * (0.4 + s2)));
  for (let k = 0; k < cyto; k++) { const p = CYTO[k % 10]; dot(g, p[0] + Math.sin(t * 2 + k) * (REDUCED ? 0 : 4), p[1], 8, M.nt, { ow: 2 }); }
  // transportorul inversat: monoaminele ies în fantă
  transporter(g, DAT[0], DAT[1], C.tran, 'DAT · NET · SERT');
  if (s3 > 0.01) { const n = 8; for (let k = 0; k < n; k++) { const u = still ? 1 : fr(t * 0.45 + k / n); const p = u < 0.5 ? mix([DAT[0] + 70, DAT[1] - 70], [DAT[0] + 10, DAT[1] + 10], u * 2) : mix([DAT[0] + 10, DAT[1] + 10], CLEFT[k], (u - 0.5) * 2); dot(g, p[0], p[1], 8, M.nt, { ow: 2, alpha: s3 }); } arr(g, DAT[0] + 30, DAT[1] - 20, DAT[0] - 10, DAT[1] + 30, C.hi, 6, s3); }
  CLEFT.forEach((p, k) => { if (k < 12 * s3) dot(g, p[0], p[1], 8, M.nt, { ow: 2 }); });
  bindGlow(g, s3, t);
}

function drawCoca(g, t, S, cur, still) {
  const s0 = S(0), s1 = S(1), s2 = S(2);
  VES.slice(0, 4).forEach((v) => vesicle(g, v[0], v[1], 0.8, M.nt));
  transporter(g, DAT[0], DAT[1], C.tran, 'DAT · NET · SERT', { block: s0 });
  // cocaina pe transportor
  if (s0 > 0.01) for (let k = 0; k < 3; k++) { const p = mix([DAT[0] - 120, DAT[1] + 120 + k * 20], [DAT[0] - 6 + k * 10, DAT[1] + 14], ease(s0)); g.save(); g.translate(p[0], p[1]); g.rotate(0.7); const q = new Path2D(); q.roundRect(-11, -11, 22, 22, 4); paint(g, q, M.coca, null, null, [-11, -11, 22, 22], OUT, 3); g.restore(); }
  txt(g, 'cocaina', 140, 560, 20, '#ffffff');
  // monoaminele se acumulează în fantă
  const nCl = Math.round(6 + 10 * s1); CLEFT.forEach((p, k) => { if (k < nCl) dot(g, p[0] + (REDUCED ? 0 : Math.sin(t * 2 + k) * 3), p[1], 8, M.nt, { ow: 2 }); });
  if (s0 > 0.4) { const u = still ? 0 : fr(t * 0.6); const p = mix(CLEFT[2], [DAT[0] + 20, DAT[1] + 20], u); dot(g, p[0], p[1], 8, M.nt, { ow: 2, alpha: 1 - u }); }
  bindGlow(g, s1, t);
  // canalul de Na⁺ pe axon (fereastra din dreapta sus)
  panel(g, 850, 150, 140, 250, { fill: 'rgba(255,255,255,.08)', stroke: cur === 2 ? C.hi : 'rgba(255,255,255,.45)', lw: cur === 2 ? 5 : 3 });
  txt(g, 'axon', 920, 180, 19, C.cream);
  g.save(); g.fillStyle = M.pre; g.fillRect(865, 255, 110, 30); g.restore();
  channel(g, 920, 270, 1 - s2 * 0.85, C.rec, { s: 0.55 });
  for (let k = 0; k < 3; k++) { const u = still ? 0 : fr(t * 0.7 + k / 3); const y = s2 > 0.5 ? 220 : lerp(215, 330, u); dot(g, 920 + (k - 1) * 22 * (s2 > 0.5 ? 1 : 0.2), y, 8, M.na, { ow: 2 }); }
  txt(g, 'Na⁺', 960, 215, 19, M.na);
  if (s2 > 0.01) cross(g, 920, 270, 20, C.key, s2);
  txt(g, 'anestezic\nlocal', 920, 365, 18, C.cream, { w: 700 });
}

/* =================================================== POTENȚIALELE POSTSINAPTICE: excitator, inhibitor, modulator */
export function vm({ spec }) {
  const o = spec.sceneOpts || {};
  const PAN = [[30, 30, 455, 430], [515, 30, 455, 430], [30, 480, 455, 430], [515, 480, 455, 430]];
  const AN = PAN.map(([x, y]) => [x + 26, y + 26]);
  const curve = (k, u) => { // u 0..1 în timp; valoarea mV
    if (k === 0) return -70 + 18 * Math.exp(-((u - 0.35) ** 2) / 0.012) * (u > 0.2 ? 1 : 0);
    if (k === 1) return -70 - 12 * Math.exp(-((u - 0.35) ** 2) / 0.012) * (u > 0.2 ? 1 : 0);
    return -70;
  };
  return {
    home: HOME, anchors: AN, phase: (i) => ['excitator', 'inhibitor', 'modulator', 'receptorul decide'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = o.still ? () => 1 : P(b, t, 4, 0.8);
      const TT = [['excitator ↑', '#ff9a4a', 'Na⁺, Ca²⁺ intră', 'depolarizare'], ['inhibitor ↓', '#5aa8ff', 'Cl⁻ intră / K⁺ iese', 'hiperpolarizare'], ['modulator ↕', '#b8a4ec', 'mesageri secunzi', 'schimbă răspunsul următor'], ['receptorul decide', C.hi, 'același NT,', 'receptori diferiți']];
      PAN.forEach(([x, y, w, h], k) => {
        const on = b.i === k; const a = b.i < 0 || on ? 1 : 0.55;
        panel(g, x, y, w, h, { fill: on ? 'rgba(255,214,0,.13)' : 'rgba(255,255,255,.06)', stroke: on ? C.hi : 'rgba(255,255,255,.45)', lw: on ? 5 : 3, alpha: a });
        txt(g, TT[k][0], x + w / 2, y + 40, 26, TT[k][1], { alpha: a });
        txt(g, TT[k][2], x + w / 2, y + 82, 20, C.cream, { alpha: a, w: 700 });
        if (k < 2) {
          const gx = x + 50, gy = y + 120, gw = w - 90, gh = 230; const v2y = (v) => gy + gh - ((v + 90) / 40) * gh;
          g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(gx, v2y(-70)); g.lineTo(gx + gw, v2y(-70)); g.stroke(); g.setLineDash([]);
          g.strokeStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(gx, v2y(-55)); g.lineTo(gx + gw, v2y(-55)); g.stroke(); g.restore();
          txt(g, '−70 mV', gx + 40, v2y(-70) + 20, 17, C.dim, { alpha: a, w: 700 }); txt(g, 'prag', gx + gw - 30, v2y(-55) - 16, 17, C.dim, { alpha: a, w: 700 });
          const u1 = o.still ? 1 : S(k); g.save(); g.globalAlpha = a; g.lineJoin = 'round'; for (const [c, lw] of [[INK, 10], [TT[k][1], 6]]) { g.strokeStyle = culo(c); g.lineWidth = lw; g.beginPath(); for (let s = 0; s <= 60 * u1; s++) { const u = s / 60; const X = gx + u * gw, Y = v2y(curve(k, u)); if (s) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); } g.restore();
          txt(g, TT[k][3], x + w / 2, y + h - 34, 22, C.hi, { alpha: a });
        } else if (k === 2) {
          const cx = x + w / 2; const u = o.still ? 1 : S(2);
          receptor(g, cx - 120, y + 200, '#b8a4ec', '', { s: 0.7, alpha: a });
          ['proteina G', 'mesager secund', 'canale / eliberare'].forEach((s, j) => { pill(g, cx + 60, y + 150 + j * 70, 200, 46, j === 0 ? '#b8a4ec' : j === 1 ? C.camp : '#ffd9cf', s, { size: 18, alpha: a * (u * 3 - j > 0 ? 1 : 0.35) }); if (j < 2) arr(g, cx + 60, y + 174 + j * 70, cx + 60, y + 196 + j * 70, C.cream, 5, a); });
          txt(g, TT[k][3], x + w / 2, y + h - 34, 21, C.hi, { alpha: a, maxW: w - 30 });
        } else {
          const cx = x + w / 2; dot(g, cx, y + 160, 18, M.nt, { alpha: a }); txt(g, 'același NT', cx, y + 125, 18, C.cream, { alpha: a, w: 700 });
          arr(g, cx - 20, y + 180, cx - 120, y + 240, C.cream, 5, a); arr(g, cx + 20, y + 180, cx + 120, y + 240, C.cream, 5, a);
          pill(g, cx - 120, y + 280, 170, 70, '#ff9a4a', 'receptor A\nexcită', { size: 19, alpha: a }); pill(g, cx + 120, y + 280, 170, 70, '#5aa8ff', 'receptor B\ninhibă', { size: 19, alpha: a });
          txt(g, 'efectul îl dă receptorul', cx, y + h - 34, 21, C.hi, { alpha: a, maxW: w - 30 });
        }
      });
    },
  };
}

/* =================================================== REȚETA (coloana îngustă sau lată)
   sceneOpts: { head: [rânduri], rx: [[„Rp/ …”, „Nr. …”, „D.S. …”], …], foot, groups: [[indici rânduri aprinse]] } */
export function rx({ spec }) {
  const o = spec.sceneOpts; const narrow = !!o.narrow; const WW = narrow ? 600 : W, HH = narrow ? 897 : H;
  const lines = []; o.head.forEach((s) => lines.push({ s, k: 'h' })); lines.push({ s: '', k: 'sp' });
  o.rx.forEach((blk, j) => { blk.forEach((s, q) => lines.push({ s, k: q === 0 ? 'rp' : 'd', blk: j })); lines.push({ s: '', k: 'sp' }); });
  const LH = 43; const y0 = 166;
  const hl = o.hl || [];
  return {
    W: WW, H: HH, home: { x: WW / 2, y: HH / 2, z: 1 }, anchors: (o.anchors || []).map((r) => [o.ax ?? 26, y0 + r * LH]),
    phase: (i) => (o.phases || [])[i] || '',
    draw(g, t, b) {
      bg(g, WW, HH);
      const pp = new Path2D(); pp.roundRect(30, 40, WW - 60, HH - 80, 14);
      g.save(); g.fillStyle = '#000000'; g.fill(pp); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(pp); g.restore();
      txt(g, o.title || 'Rețeta', WW / 2, 124, 24, '#7a3d10', { stroke: false });
      const act = b.i >= 0 ? hl[b.i] || [] : [];
      lines.forEach((L, r) => {
        const y = y0 + r * LH; if (L.k === 'sp') return;
        if (act.includes(r)) { g.save(); g.fillStyle = 'rgba(255,214,0,.24)'; g.beginPath(); g.roundRect(56, y - 20, WW - 104, 40, 8); g.fill(); g.restore(); }
        txt(g, L.s, L.k === 'd' ? 110 : 70, y, L.k === 'rp' ? 23 : 20, L.k === 'h' ? '#FFFFFF' : L.k === 'rp' ? 'galben' : '#FFFFFF', { stroke: false, align: 'left', w: L.k === 'rp' ? 800 : 700, maxW: WW - 150 });
      });
      if (o.foot) txt(g, o.foot, WW / 2, HH - 66, 19, '#7a3d10', { stroke: false, w: 700, maxW: WW - 100 });
    },
  };
}
