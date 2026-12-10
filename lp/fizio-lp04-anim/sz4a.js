// Scene Fiziologie LP 4 (Modulul 2), partea 1: unitatea motorie, electromiografia (EMG),
// boala neuronului motor vs miopatia (Figura 36), înregistrările BIOPAC.
import { bg, HOME, C, OUT, panel, txt, pill, timer, dot, ell, arr, line, chart, trace, dashed, ptxt, act, dimA, loopT, clamp, lerp, ease, comet } from './zk.js';
import { srand, rnd } from './kit2d.js';

export const INK = '#1d3b8f', RED = '#a8231a', GRN = '#12714a', UA = '#e8a46a', UB = '#f28aa8', SCR = '#7dffb0';
// progresul animației pentru punctul k (1 = gata; la slide-ul static = 1)
export const prog = (b, k, f = 0.85) => (b.i < 0 || b.i > k ? 1 : b.i < k ? 0 : clamp(b.bt / (b.bd * f)));

/* ================= piese comune ================= */
// potențial de unitate motorie (PUM): n = numărul de faze
const mupShape = (u, n) => (Math.abs(u) >= 1 ? 0 : Math.sin(Math.PI * u * n) * (1 - u * u) ** 2);
// traseu EMG generat determinist: kind = tipul traseului, h = amplitudinea maximă (px)
export function emgPts(kind, x0, x1, y, h, seed = 1) {
  srand(seed);
  const K = {
    rest: { n: 0, a: [0, 0], w: 8, ph: 1, nz: 1.2 },
    simple: { n: 6, a: [0.28, 0.4], w: 9, ph: 1, nz: 1.2, even: true },
    inter: { n: 20, a: [0.45, 0.62], w: 8, ph: 1, nz: 1.5 },
    full: { n: 150, a: [0.3, 1], w: 6, ph: 1, nz: 2 },
    piper: { per: 14, a: [0.85, 1], w: 7, ph: 1, nz: 1.5 },
    fib: { n: 5, a: [0.35, 0.45], w: 3.5, ph: 1, nz: 1, even: true },
    fib1: { list: [[0.7, 0.4, 3.5]], ph: 1, nz: 1 },
    giant: { list: [[0.15, 0.3, 8], [0.48, 1, 13], [0.82, 0.3, 8]], ph: 1, nz: 1.2 },
    reduced: { n: 3, a: [0.85, 1], w: 13, ph: 1.5, nz: 1.2, even: true },
    polyph: { n: 5, a: [0.22, 0.32], w: 12, ph: 3, nz: 1.2, even: true },
    myoFull: { n: 170, a: [0.2, 0.42], w: 4, ph: 2, nz: 1.4 },
  }[kind];
  const M = [];
  if (K.list) K.list.forEach(([u, a, w]) => M.push([x0 + u * (x1 - x0), a * h, w, K.ph]));
  else if (K.per) for (let x = x0 + 8; x < x1 - 4; x += K.per) M.push([x, (K.a[0] + rnd() * (K.a[1] - K.a[0])) * h, K.w, K.ph]);
  else for (let k = 0; k < K.n; k++) { const u = K.even ? (k + 0.5) / K.n + (rnd() - 0.5) * 0.06 : 0.02 + rnd() * 0.96; M.push([x0 + u * (x1 - x0), (K.a[0] + rnd() * (K.a[1] - K.a[0])) * h * (rnd() < 0.5 ? 1 : -1), K.w * (0.8 + rnd() * 0.4), K.ph]); }
  const P = [];
  for (let x = x0; x <= x1; x += 1.5) { let v = (rnd() - 0.5) * K.nz * 2; M.forEach(([c, a, w, n]) => { v += a * mupShape((x - c) / w, n); }); P.push([x, y - clamp(v, -h * 1.05, h * 1.05)]); }
  return P;
}
// salve de activitate (contracții) și curba integrată (înfășurătoarea)
const envAt = (x, bursts) => bursts.reduce((e, [c, w, a]) => { const u = (x - c) / w; return Math.abs(u) < 1 ? e + a * (1 - u * u) ** 1.5 : e; }, 0.03);
export function burstPts(x0, x1, y, h, bursts, seed = 5) { srand(seed); const P = []; for (let x = x0; x <= x1; x += 1.2) P.push([x, y + (rnd() * 2 - 1) * envAt(x, bursts) * h]); return P; }
export function envPts(x0, x1, y, h, bursts) { const P = []; for (let x = x0; x <= x1; x += 3) P.push([x, y - envAt(x, bursts) * h]); return P; }
// ecran de aparat (fundal închis)
export function screen(g, x, y, w, h) {
  panel(g, x, y, w, h, { fill: '#0d1524', stroke: OUT, lw: 5, r: 16 });
  g.save(); g.strokeStyle = 'rgba(125,255,176,.10)'; g.lineWidth = 1; for (let xx = x + 30; xx < x + w; xx += 30) { g.beginPath(); g.moveTo(xx, y + 6); g.lineTo(xx, y + h - 6); g.stroke(); } g.restore();
}
// secțiune transversală prin măduva spinării (substanța cenușie în fluture; coarnele anterioare în jos)
export function cordXS(g, x, y, s = 1) {
  ell(g, x, y, 120 * s, 88 * s, '#f3ecdf', { ow: 5 });
  const gm = '#dccbe9';
  ell(g, x - 42 * s, y - 38 * s, 14 * s, 40 * s, gm, { ow: 3, rot: -0.55 });
  ell(g, x + 42 * s, y - 38 * s, 14 * s, 40 * s, gm, { ow: 3, rot: 0.55 });
  ell(g, x - 46 * s, y + 28 * s, 34 * s, 30 * s, gm, { ow: 3 });
  ell(g, x + 46 * s, y + 28 * s, 34 * s, 30 * s, gm, { ow: 3 });
  ell(g, x, y + 2 * s, 46 * s, 11 * s, gm, { ow: 0 });
  dot(g, x, y + 2 * s, 4 * s, '#fff', { ow: 2 });
}
export function neuron(g, x, y, col, r = 11, a = 1) {
  g.save(); g.globalAlpha *= clamp(a);
  [0.3, 2.2, 4.1].forEach((q) => line(g, [[x, y], [x + Math.cos(q) * r * 1.9, y + Math.sin(q) * r * 1.9]], 4, col));
  dot(g, x, y, r, col, { ow: 3 });
  g.restore();
}
// fibră musculară striată (orizontală)
export function fiber(g, x0, x1, y, h, col, o = {}) {
  g.save(); if (o.alpha !== undefined) g.globalAlpha *= clamp(o.alpha);
  g.fillStyle = col; g.strokeStyle = OUT; g.lineWidth = 3.5; g.beginPath(); g.roundRect(x0, y - h / 2, x1 - x0, h, h / 2); g.fill(); g.stroke();
  if (o.stri !== false && h > 14) { g.strokeStyle = 'rgba(42,21,52,.18)'; g.lineWidth = 1.5; for (let x = x0 + 10; x < x1 - 6; x += 9) { g.beginPath(); g.moveTo(x, y - h / 2 + 3); g.lineTo(x, y + h / 2 - 3); g.stroke(); } }
  if (o.glow) { g.shadowColor = C.hi; g.shadowBlur = 18 * o.glow; g.strokeStyle = C.hi; g.lineWidth = 3; g.beginPath(); g.roundRect(x0, y - h / 2, x1 - x0, h, h / 2); g.stroke(); }
  g.restore();
}
function dumbbell(g, x, y, s = 1) { line(g, [[x - 26 * s, y], [x + 26 * s, y]], 9 * s, '#9aa6bf'); [-1, 1].forEach((d) => pill(g, x + d * 30 * s, y, 18 * s, 46 * s, '#5d6b86', null, { r: 5, ow: 4 })); }
function speaker(g, x, y, a = 1) {
  g.save(); g.globalAlpha *= clamp(a);
  g.fillStyle = '#c9d3e6'; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 30, y - 16); g.lineTo(x - 12, y - 16); g.lineTo(x + 12, y - 38); g.lineTo(x + 12, y + 38); g.lineTo(x - 12, y + 16); g.lineTo(x - 30, y + 16); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = C.hi; g.lineWidth = 4; [24, 40].forEach((r) => { g.beginPath(); g.arc(x + 16, y, r, -0.7, 0.7); g.stroke(); });
  g.restore();
}

/* ================= copertă ================= */
export function cover4() {
  const E = emgPts('full', 110, 890, 200, 80, 3);
  const TW = []; for (let ms = 0; ms <= 400; ms += 2) TW.push([110 + ms / 400 * 780, 860 - 75 * myo(ms, [20, 180, 205, 230, 255, 280, 305, 330])]);
  return {
    home: HOME, anchors: [],
    draw(g) {
      bg(g);
      chart(g, 70, 90, 860, 230); trace(g, E, 1, INK, 2.5); ptxt(g, 'EMG: traseul interferențial', 500, 296, 18);
      // antebrațul cu stimularea nervului ulnar
      g.save(); g.beginPath(); g.moveTo(90, 430); g.lineTo(700, 450); g.lineTo(700, 540); g.lineTo(90, 560); g.closePath(); g.fillStyle = C.skin; g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); g.restore();
      ell(g, 760, 495, 72, 52, C.skin, { ow: 6 });
      line(g, [[90, 525], [740, 512]], 7, C.nerveA);
      comet(g, [[130, 524], [690, 513]], 0.62);
      pill(g, 150, 440, 80, 30, '#ff8a7a', null, { r: 10, ow: 4 }); pill(g, 640, 452, 80, 30, '#c9d3e6', null, { r: 10, ow: 4 });
      txt(g, 'stimulare', 150, 400, 19); txt(g, 'înregistrare', 640, 412, 19); txt(g, 'nervul ulnar', 420, 590, 19, C.nerveA);
      chart(g, 70, 650, 860, 250); trace(g, TW, 1, INK, 4); ptxt(g, 'preparatul neuromuscular: de la secusă la tetanos', 500, 680, 18);
    },
  };
}

/* ================= A · unitatea motorie ================= */
export function motorUnit() {
  const FY = [430, 466, 502, 538, 574, 610, 646], X0 = 150, X1 = 870;
  const own = ['A', 'B', 'A', 'A', 'B', 'A', 'B'], EPX = [300, 640, 345, 390, 690, 435, 740];
  const nA = [437, 178], nB = [463, 194];
  return {
    home: HOME,
    anchors: [[372, 160], [70, 750], [70, 850], [905, 410]],
    draw(g, t, b) {
      bg(g);
      cordXS(g, 500, 150, 1.1);
      txt(g, 'măduva spinării\n(cornul anterior)', 760, 120, 19, C.dim);
      txt(g, 'α-motoneuroni', 250, 178, 19, C.cream);
      const aA = b.i === 0 ? 1 : 1, aB = b.i === 0 ? 0.4 : 1;
      FY.forEach((y, j) => fiber(g, X0, X1, y, 26, own[j] === 'A' ? UA : UB, { alpha: own[j] === 'A' ? aA : aB, glow: b.i === 0 && own[j] === 'A' ? 1 : 0 }));
      FY.forEach((y, j) => {
        const A = own[j] === 'A', br = A ? [330, 330] : [690, 330], n = A ? nA : nB;
        g.save(); g.globalAlpha *= A ? aA : aB;
        line(g, [n, br, [EPX[j], y - 13]], b.i === 0 && A ? 6 : 4, A ? UA : UB);
        dot(g, EPX[j], y - 13, 6, A ? UA : UB, { ow: 2 });
        g.restore();
      });
      neuron(g, nA[0], nA[1], UA, 10, aA); neuron(g, nB[0], nB[1], UB, 10, aB);
      if (b.i === 0) txt(g, 'unitatea motorie = 1 α-motoneuron\n+ toate fibrele inervate de el', 500, 370, 21, C.hi);
      pill(g, 520, 750, 820, 64, C.blueL, '250 milioane fibre ÷ 420 000 motoneuroni ≈ 600 fibre / UM', { size: 22, alpha: dimA(b, 1), glow: b.i === 1 ? 1 : 0 });
      pill(g, 300, 850, 440, 64, '#ffd6a8', 'mușchi mari: până la 2000 fibre / UM', { size: 20, alpha: dimA(b, 2), glow: b.i === 2 ? 1 : 0 });
      pill(g, 750, 850, 420, 64, '#c8f2d8', 'mușchii oculari: ~10 fibre / UM', { size: 20, alpha: dimA(b, 2), glow: b.i === 2 ? 1 : 0 });
      if (b.i === 3 || b.i < 0) { panel(g, 280, 405, 480, 266, { fill: 'rgba(255,227,110,.06)', stroke: C.hi, lw: 4, r: 20 }); txt(g, 'fibrele a două UM se amestecă', 520, 690, 19, C.hi); }
    },
  };
}

/* ================= A · de la impulsul nervos la semnalul EMG ================= */
export function nmjSignal() {
  const FY = [270, 330, 390, 450, 510], X0 = 300, X1 = 950, um = [1, 2, 1, 2, 1];
  const path = (j) => (um[j] === 1 ? [[150, 700], [150, FY[j] - 30], [330, FY[j] - 30], [330, FY[j] - 17]] : [[220, 700], [220, FY[j] - 30], [380, FY[j] - 30], [380, FY[j] - 17]]);
  const S1 = emgPts('simple', 330, 930, 810, 60, 7), S2 = emgPts('inter', 330, 930, 810, 70, 8);
  // o activare: u 0–0,3 impulsul pe axon, 0,3–0,45 ACh, 0,45–0,8 depolarizarea pe fibră
  function fire(g, u, which, lit) {
    FY.forEach((y, j) => {
      if (um[j] !== which) return;
      const P = path(j), ep = P[3][0];
      if (u > 0 && u < 0.3) comet(g, P, u / 0.3);
      if (u >= 0.3 && u < 0.5) for (let m = 0; m < 5; m++) dot(g, ep - 10 + m * 5, y - 12 + ((u - 0.3) / 0.2) * 9, 3, C.nerveE, { ow: 0 });
      const p = lit ? 1 : clamp((u - 0.45) / 0.35);
      if (p > 0) { g.save(); g.globalAlpha *= 0.55; g.fillStyle = C.hi; g.beginPath(); g.roundRect(ep - p * (ep - X0), y - 13, p * (X1 - X0), 26, 13); g.fill(); g.restore(); }
    });
  }
  return {
    home: HOME,
    anchors: [[420, 236], [470, 112], [330, 660], [300, 745]],
    draw(g, t, b) {
      bg(g);
      g.save(); g.fillStyle = C.skin; g.fillRect(40, 120, 920, 45); g.fillStyle = '#f6e3a8'; g.fillRect(40, 165, 920, 50); g.strokeStyle = OUT; g.lineWidth = 4; g.strokeRect(40, 120, 920, 95); g.restore();
      txt(g, 'pielea', 90, 142, 17, OUT, { stroke: false });
      FY.forEach((y, j) => fiber(g, X0, X1, y, 26, um[j] === 1 ? UA : UB, { alpha: b.i === 2 && um[j] === 2 ? 0.4 : 1 }));
      FY.forEach((y, j) => { line(g, path(j), 5, um[j] === 1 ? UA : UB, { alpha: b.i === 2 && um[j] === 2 ? 0.4 : 1 }); dot(g, path(j)[3][0], y - 15, 6, um[j] === 1 ? UA : UB, { ow: 2 }); });
      txt(g, 'UM 1', 150, 725, 18, UA); txt(g, 'UM 2', 220, 725, 18, UB);
      // electrozii
      ell(g, 520, 112, 36, 12, '#c9d3e6', { ow: 4 }); ell(g, 640, 112, 36, 12, '#c9d3e6', { ow: 4 });
      txt(g, 'electrozi de suprafață', 580, 72, 18);
      line(g, [[850, 60], [850, 420]], 6, '#c9d3e6'); pill(g, 850, 50, 40, 34, '#5d6b86', null, { r: 8, ow: 4 });
      txt(g, 'ac (profunzime)', 850, 18, 18);
      screen(g, 300, 720, 660, 180);
      const u = b.i < 0 ? 1 : clamp(b.bt / (b.bd * 0.9));
      if (b.i === 0) { fire(g, u, 1, false); if (u > 0.3) txt(g, 'ACh → receptori nicotinici', 660, 236, 18, C.nerveE); if (u > 0.8) txt(g, 'depolarizare → contracție', 640, 565, 20, C.hi); }
      if (b.i === 1) {
        const lt = loopT(t, 2.2); fire(g, lt, 1, false);
        if (lt > 0.45) { g.save(); g.strokeStyle = 'rgba(255,227,110,.6)'; g.lineWidth = 3; g.setLineDash([8, 8]); [60, 120, 180].forEach((r) => { g.beginPath(); g.arc(640, 390, r + (lt - 0.45) * 120, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); }); g.restore(); }
        trace(g, S1, u, SCR, 2.5); txt(g, 'câmpul electric al depolarizării, cules de electrozi', 630, 745, 17, C.cream);
      }
      if (b.i === 2 || b.i < 0) { fire(g, 1, 1, true); FY.forEach((y, j) => { if (um[j] === 1) fiber(g, X0, X1, y, 26, 'rgba(0,0,0,0)', { glow: 1, stri: false }); }); if (b.i === 2) pill(g, 620, 660, 600, 56, C.hi, 'toate fibrele UM se contractă deodată', { size: 21 }); trace(g, S1, 1, SCR, 2.5); }
      if (b.i === 3) { fire(g, loopT(t, 2.2), 1, false); fire(g, loopT(t + 1.1, 2.2), 2, false); trace(g, S2, u, SCR, 2.5); txt(g, 'suma tuturor UM active = semnalul mioelectric', 630, 745, 17, C.cream); }
    },
  };
}

/* ================= A · recrutarea spațială și temporală ================= */
export function recruit() {
  const X0 = 190, X1 = 830, RY = (k) => 140 + k * 90;
  const spikes = (rate) => [0, 1, 2, 3, 4, 5].map((k) => { const S = []; let ph = 0.6; for (let x = X0; x <= X1; x++) { const r = rate(k, (x - X0) / (X1 - X0)); if (r <= 0) { ph = 0.6; continue; } ph += r; if (ph >= 1) { ph -= 1; S.push(x); } } return S; });
  const thr = (k) => 0.04 + k * 0.15;
  const SP = spikes((k, u) => (u > thr(k) ? 1 / 44 : 0)), TM = spikes((k, u) => (1 / 44) * (1 + 1.7 * u));
  const fSpace = (u) => [0, 1, 2, 3, 4, 5].reduce((s, k) => s + (u > thr(k) ? k + 1 : 0), 0) / 21 * 0.7, fTime = (u) => 0.7 + 0.28 * u;
  return {
    home: HOME,
    anchors: [[60, 95], [40, 230], [895, 95], [60, 700]],
    draw(g, t, b) {
      bg(g);
      const mode = b.i === 2 || b.i < 0 || b.i === 3 ? 'time' : 'space';
      const u = b.i === 0 || b.i === 2 ? clamp(b.bt / (b.bd * 0.85)) : 1, xh = X0 + u * (X1 - X0);
      txt(g, mode === 'space' ? 'recrutare spațială: tot mai multe UM' : 'recrutare temporală: aceleași UM, mai des', 510, 70, 22, C.hi);
      [0, 1, 2, 3, 4, 5].forEach((k) => {
        const y = RY(k), col = k < 2 ? C.teal : k < 4 ? C.blueL : C.key, S = (mode === 'space' ? SP : TM)[k];
        neuron(g, 100, y, col, 9 + k * 3, b.i === 1 && k > 1 ? 0.4 : 1);
        g.save(); g.strokeStyle = 'rgba(190,210,255,.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(X0, y); g.lineTo(X1, y); g.stroke(); g.restore();
        g.save(); g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round'; S.forEach((x) => { if (x > xh) return; g.beginPath(); g.moveTo(x, y - 24); g.lineTo(x, y + 24); g.stroke(); }); g.restore();
      });
      txt(g, 'UM mică', 100, RY(0) - 38, 16, C.teal); txt(g, 'UM mare', 100, RY(5) + 46, 16, C.key);
      if (u < 1) dashed(g, xh, 105, xh, 620, C.hi, 3);
      // forța
      const F = mode === 'space' ? fSpace(u) : fTime(u);
      panel(g, 875, 130, 50, 480, { fill: 'rgba(255,255,255,.06)', stroke: OUT, lw: 4, r: 12 });
      g.save(); g.fillStyle = C.hi; g.beginPath(); g.roundRect(880, 605 - 470 * F, 40, 470 * F, 10); g.fill(); g.restore();
      txt(g, 'forța', 900, 640, 18, C.hi);
      if (b.i === 1) { panel(g, 40, 110, 820, 220, { fill: 'rgba(95,212,200,.08)', stroke: C.teal, lw: 4, r: 18 }); txt(g, 'prag aproape de repaus → recrutate primele\n(scris, pian: forță mică, control fin)', 510, 360, 19, C.teal); }
      // inset: sumația secuselor
      const a3 = b.i === 3 ? 1 : 0.35;
      g.save(); g.globalAlpha *= a3;
      chart(g, 70, 690, 860, 210);
      const u3 = b.i === 3 ? clamp(b.bt / (b.bd * 0.8)) : 1;
      const one = [], two = []; for (let ms = 0; ms <= 260; ms += 2) { one.push([110 + ms * 3, 875 - 90 * tw(ms - 10)]); two.push([110 + ms * 3, 875 - 90 * myo(ms, [10, 60])]); }
      trace(g, one, 1, '#8aa0c8', 3); trace(g, two, u3, INK, 5);
      [10, 60].forEach((s) => line(g, [[110 + s * 3, 893], [110 + s * 3, 873]], 4, RED, { noOut: true }));
      ptxt(g, 'al doilea stimul vine înainte de relaxare → sumație', 560, 712, 18);
      g.restore();
    },
  };
}

/* ================= A · ce UM lucrează: mers, alergare, oboseală, atleți ================= */
export function effort() {
  const X0 = 200, X1 = 840, RY = (k) => 150 + k * 80;
  const mk = (rate, hgt) => [0, 1, 2, 3, 4, 5].map((k) => { const S = []; let ph = 0.5; for (let x = X0; x <= X1; x++) { const u = (x - X0) / (X1 - X0), r = rate(k, u, x); if (r <= 0) { ph = 0.5; continue; } ph += r; if (ph >= 1) { ph -= 1; S.push([x, hgt ? hgt(k, u) : 1]); } } return S; });
  const SC = [
    mk((k) => (k < 3 ? 1 / 40 : 0)),
    mk((k, u) => (k < 3 ? 1 / 30 : u > 0.12 + (k - 3) * 0.15 ? 1 / 30 : 0)),
    mk((k, u) => (k < 3 ? 1 / 34 : u > 0.3 + (k - 3) * 0.2 ? 1 / 34 : 0), (k, u) => (k < 3 ? 1 - 0.6 * u : 1)),
    mk((k, u, x) => (x < 515 ? ((x - X0) % 34 === 0 ? 1.01 : 0) : Math.floor((x - 530) / 52) % 3 === k % 3 && x > 530 ? 1 / 22 : 0)),
  ];
  const lbl = ['mers: efort mic', 'alergare: efort mare', 'mușchi obosit: aceeași forță', 'sprint (sincron) · maraton (asincron)'];
  return {
    home: HOME,
    anchors: [[60, 150], [60, 390], [60, 700], [520, 690]],
    draw(g, t, b) {
      bg(g);
      const s = b.i < 0 ? 3 : b.i, u = b.i < 0 ? 1 : clamp(b.bt / (b.bd * 0.85)), xh = X0 + u * (X1 - X0);
      txt(g, lbl[s], 520, 80, 24, C.hi);
      [0, 1, 2, 3, 4, 5].forEach((k) => {
        const y = RY(k), col = k < 3 ? C.teal : C.key;
        neuron(g, 110, y, col, k < 3 ? 10 : 17);
        g.save(); g.strokeStyle = 'rgba(190,210,255,.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(X0, y); g.lineTo(X1, y); g.stroke(); g.restore();
        g.save(); g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round'; SC[s][k].forEach(([x, h]) => { if (x > xh) return; g.globalAlpha = 0.35 + 0.65 * h; g.beginPath(); g.moveTo(x, y - 26 * h); g.lineTo(x, y + 26 * h); g.stroke(); }); g.restore();
      });
      txt(g, 'UM mici,\nlente', 110, RY(0) - 52, 16, C.teal); txt(g, 'UM mari,\nrapide', 110, RY(5) + 58, 16, C.key);
      if (s === 3) { dashed(g, 522, 110, 522, 600, C.cream, 3); txt(g, 'toate deodată', 360, 620, 19, C.cream); txt(g, 'pe rând: unele se odihnesc', 690, 620, 19, C.cream); }
      if (s === 2) { txt(g, 'UM mici obosesc → se adaugă UM mari', 520, 640, 20, C.cream); }
      pill(g, 520, 790, 820, 70, s === 0 ? C.teal : s === 1 ? C.key : s === 2 ? C.hi : C.blueL,
        ['UM lente, cu prag mic: folosite preferențial', 'se recrutează și UM mari, rapide', 'pentru aceeași forță: mai multe UM active', 'forță explozivă vs efort susținut'][s], { size: 22 });
    },
  };
}

/* ================= A · tipurile de contracție ================= */
function armFig(g, sx, sy, ang, bl = 1) {
  const ex = sx, ey = sy + 170, hx = ex + 150 * Math.cos(ang), hy = ey - 150 * Math.sin(ang);
  line(g, [[sx, sy], [ex, ey]], 44, C.skin); line(g, [[ex, ey], [hx, hy]], 36, C.skin);
  ell(g, sx + 24, sy + 88, 17 / Math.sqrt(bl), 50 * bl, C.muscle, { ow: 4 });
  dot(g, hx, hy, 24, C.skin, { ow: 5 });
  return { ex, ey, hx, hy };
}
export function contractions() {
  const P = [[40, 50], [510, 50], [40, 490], [510, 490]];
  const D = [
    ['izometrică', 'lungimea și unghiul\nnu se modifică', 'strângerea pumnului', 0.3, 1],
    ['izotonică', 'rezistență constantă,\nlungimea se modifică', 'ridicarea unei greutăți', 0.8, 1],
    ['concentrică', 'mușchiul se\nscurtează activ', 'ridicarea greutății', 1.15, 0.78],
    ['excentrică', 'mușchiul se\nalungește activ', 'coborârea greutății', 0.15, 1.18],
  ];
  return {
    home: HOME,
    anchors: P.map(([x, y]) => [x + 28, y + 30]),
    draw(g, t, b) {
      bg(g);
      D.forEach((d, k) => {
        const [px, py] = P[k], lit = b.i === k, a = b.i < 0 || lit ? 1 : 0.45;
        panel(g, px, py, 450, 400, { fill: lit ? 'rgba(255,227,110,.1)' : C.panel, stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3, alpha: a });
        g.save(); g.globalAlpha *= a;
        txt(g, d[0], px + 225, py + 36, 27, C.blueL);
        const A = armFig(g, px + 100, py + 90, d[3], d[4]);
        if (k > 0) dumbbell(g, A.hx, A.hy + 4, 0.9);
        if (k === 0) { g.save(); g.strokeStyle = C.hi; g.lineWidth = 4; g.setLineDash([7, 6]); g.beginPath(); g.arc(A.ex, A.ey, 60, -d[3], 0); g.stroke(); g.restore(); [0, 1, 2].forEach((q) => line(g, [[A.hx + 30, A.hy - 20 + q * 18], [A.hx + 48, A.hy - 24 + q * 18]], 4, C.hi, { noOut: true })); }
        if (k === 1) { arr(g, px + 168, py + 120, px + 168, py + 60, C.hi, 6); arr(g, px + 168, py + 160, px + 168, py + 230, C.hi, 6); }
        if (k === 2) arr(g, A.hx + 50, A.hy + 50, A.hx + 50, A.hy - 40, C.ok, 7);
        if (k === 3) arr(g, A.hx + 50, A.hy - 50, A.hx + 50, A.hy + 40, C.key, 7);
        txt(g, d[1], px + 335, py + 175, 19, C.cream);
        txt(g, d[2], px + 225, py + 365, 19, C.hi);
        g.restore();
      });
    },
  };
}

/* ================= A · electromiograful ================= */
export function emgDevice() {
  const T1 = emgPts('inter', 735, 925, 205, 40, 4);
  return {
    home: HOME,
    anchors: [[70, 105], [560, 150], [735, 95], [735, 420], [90, 600]],
    draw(g, t, b) {
      bg(g);
      const A = (k) => (b.i < 0 || b.i === k ? 1 : 0.4);
      // 1 electrozii: piele + mușchi
      g.save(); g.globalAlpha *= A(0);
      g.fillStyle = C.skin; g.fillRect(60, 200, 420, 40); g.fillStyle = C.muscle; g.fillRect(60, 240, 420, 170); g.strokeStyle = OUT; g.lineWidth = 4; g.strokeRect(60, 200, 420, 210); g.restore();
      g.save(); g.globalAlpha *= A(0);
      ell(g, 130, 192, 34, 11, '#c9d3e6', { ow: 4 }); ell(g, 300, 192, 34, 11, '#c9d3e6', { ow: 4 });
      arr(g, 150, 160, 280, 160, C.hi, 4); arr(g, 280, 160, 150, 160, C.hi, 4); txt(g, '4–5 cm', 215, 135, 19, C.hi);
      line(g, [[410, 140], [410, 330]], 5, '#c9d3e6'); pill(g, 410, 132, 34, 28, '#5d6b86', null, { r: 7, ow: 4 });
      txt(g, 'de suprafață (Ag/AgCl)', 215, 440, 18); txt(g, 'de profunzime (ac)', 410, 470, 18);
      g.restore();
      // fire spre amplificator
      line(g, [[130, 180], [130, 110], [540, 110], [540, 230]], 3, '#9aa6bf', { noOut: true, alpha: 0.8 });
      line(g, [[300, 180], [300, 125], [525, 125], [525, 240]], 3, '#9aa6bf', { noOut: true, alpha: 0.8 });
      // 2 amplificatorul
      g.save(); g.globalAlpha *= A(1); g.fillStyle = C.blueL; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.moveTo(510, 220); g.lineTo(510, 320); g.lineTo(600, 270); g.closePath(); g.fill(); g.stroke(); g.restore();
      txt(g, 'amplificare\n(semnale de ~100 µV)', 560, 370, 18, C.cream, { alpha: A(1) });
      line(g, [[600, 270], [690, 270], [690, 205], [720, 205]], 3, '#9aa6bf', { noOut: true }); line(g, [[690, 270], [690, 430], [760, 430]], 3, '#9aa6bf', { noOut: true });
      // 3 afișarea
      g.save(); g.globalAlpha *= A(2); screen(g, 720, 130, 220, 150); trace(g, T1, 1, SCR, 2.5); g.restore();
      txt(g, 'afișare: monitor, hârtie', 830, 305, 18, C.cream, { alpha: A(2) });
      // 4 difuzorul
      speaker(g, 800, 430, A(3)); txt(g, 'difuzor: semnalul\nca sunet', 820, 505, 18, C.cream, { alpha: A(3) });
      // 5 stimularea
      g.save(); g.globalAlpha *= A(4);
      pill(g, 250, 640, 300, 120, '#ffd6a8', null, { r: 18 });
      g.fillStyle = C.hi; g.strokeStyle = OUT; g.lineWidth = 4; g.beginPath(); g.moveTo(250, 595); g.lineTo(222, 645); g.lineTo(248, 645); g.lineTo(236, 688); g.lineTo(282, 628); g.lineTo(256, 628); g.lineTo(272, 595); g.closePath(); g.fill(); g.stroke();
      line(g, [[250, 580], [250, 430]], 3, '#ffd6a8', { noOut: true, dash: [8, 6] });
      txt(g, 'stimulare: 100–200 ms, 60–100 V', 640, 620, 20, C.cream); txt(g, '→ parametrii UM, excitabilitatea\nși conductibilitatea nervoasă', 640, 690, 18, C.dim);
      g.restore();
      pill(g, 500, 850, 860, 66, C.blueL, 'electrozi → amplificare → afișare + difuzor; stimularea separat', { size: 21 });
    },
  };
}

/* ================= A · tehnica de examinare ================= */
export function emgTech() {
  return {
    home: HOME,
    anchors: [[660, 120], [150, 250], [700, 390], [70, 800]],
    draw(g, t, b) {
      bg(g);
      const A = (k) => (b.i < 0 || b.i === k ? 1 : 0.4);
      // cușca Faraday
      g.save(); g.globalAlpha *= A(0); g.strokeStyle = 'rgba(190,210,255,.45)'; g.lineWidth = 2; for (let x = 80; x <= 600; x += 26) { g.beginPath(); g.moveTo(x, 120); g.lineTo(x, 700); g.stroke(); } for (let y = 120; y <= 700; y += 26) { g.beginPath(); g.moveTo(80, y); g.lineTo(600, y); g.stroke(); } g.strokeStyle = C.blueL; g.lineWidth = 5; g.strokeRect(80, 120, 520, 580); g.restore();
      txt(g, 'cameră Faraday: fără zgomot electromagnetic', 340, 92, 18, C.blueL, { alpha: A(0) });
      // termometrul
      g.save(); g.globalAlpha *= A(0); pill(g, 760, 210, 34, 170, '#f2f6ff', null, { r: 17 }); dot(g, 760, 300, 24, C.key, { ow: 4 }); line(g, [[760, 290], [760, 180]], 12, C.key, { noOut: true }); g.restore();
      txt(g, '21–24 °C', 860, 190, 26, C.hi, { alpha: A(0) }); txt(g, 'mai rece →\nfrisoane', 860, 260, 18, C.cream, { alpha: A(0) });
      // pacientul așezat, relaxat
      g.save(); g.globalAlpha *= A(1);
      pill(g, 330, 560, 230, 30, '#8a6f55', null, { r: 8 }); line(g, [[230, 560], [230, 690]], 10, '#8a6f55'); line(g, [[430, 560], [430, 690]], 10, '#8a6f55'); line(g, [[440, 560], [440, 380]], 12, '#8a6f55');
      line(g, [[380, 400], [380, 540]], 70, '#7fa6e0'); dot(g, 380, 335, 46, C.skin, { ow: 5 });
      line(g, [[380, 545], [250, 545], [250, 680]], 30, '#4b5f8a');
      line(g, [[370, 420], [330, 500], [230, 500]], 24, C.skin);
      ell(g, 290, 496, 16, 9, '#c9d3e6', { ow: 3 }); ell(g, 255, 498, 16, 9, '#c9d3e6', { ow: 3 });
      g.restore();
      txt(g, 'șezând sau culcat, relaxat;\ni s-a explicat proba', 340, 760, 19, C.cream, { alpha: A(1) });
      // aparatul: difuzorul + ecranul
      g.save(); g.globalAlpha *= A(2); screen(g, 680, 360, 260, 150); g.restore();
      trace(g, emgPts(b.i === 3 ? 'full' : 'rest', 695, 925, 435, 45, 6), 1, SCR, 2.5);
      speaker(g, 760, 580, A(2)); txt(g, 'ascultă + privește', 820, 655, 18, C.cream, { alpha: A(2) });
      line(g, [[255, 490], [255, 440], [690, 440]], 3, '#9aa6bf', { noOut: true, alpha: 0.7 });
      // planul: repaus → gradat → maxim cu opoziție
      ['repaus', 'contracție gradată', 'maximă, cu opoziție'].forEach((s, k) => { pill(g, 220 + k * 290, 860, 250, 64, k === 0 ? C.blueL : k === 1 ? C.hi : C.key, s, { size: 20, alpha: A(k === 0 ? 2 : 3) }); if (k < 2) arr(g, 348 + k * 290, 860, 392 + k * 290, 860, C.cream, 5, A(3)); });
    },
  };
}

/* ================= A · cele patru trasee EMG (Figura 35) ================= */
export function traces() {
  const RY = [150, 355, 560, 765], X0 = 250, X1 = 935;
  const KIND = ['simple', 'inter', 'full', 'piper'], AMP = [26, 42, 66, 72];
  const PTS = KIND.map((k, i) => emgPts(k, X0 + 10, X1 - 10, RY[i] + 14, AMP[i], 11 + i));
  const NAME = ['traseul simplu', 'traseul intermediar (simplu accelerat)', 'traseul interferențial', 'ritmul Piper'];
  const VAL = ['200–400 µV · 3–4 ms · 4–10 c/s', '500–600 µV · 15–25 c/s', '1000–1200 µV (până la 2000) · fără linie izoelectrică', 'descărcări sincrone · 45–60 c/s'];
  const FORCE = ['ușoară', 'medie', 'maximă', 'maximă +\ncontrapresiune'];
  return {
    home: HOME,
    anchors: RY.map((y) => [40, y - 70]),
    draw(g, t, b) {
      bg(g);
      RY.forEach((y, k) => {
        const lit = b.i === k, a = b.i < 0 || b.i >= k ? 1 : 0.3;
        g.save(); g.globalAlpha *= a;
        chart(g, X0 - 20, y - 88, X1 - X0 + 40, 180);
        ptxt(g, NAME[k] + ' · ' + VAL[k], (X0 + X1) / 2, y - 66, 16, lit ? RED : '#22304d');
        g.restore();
        const u = b.i === k ? clamp(b.bt / (b.bd * 0.8)) : b.i < 0 || b.i > k ? 1 : 0;
        if (u > 0) trace(g, PTS[k], u, INK, 2.2);
        // pumnul: forța contracției
        g.save(); g.globalAlpha *= a;
        const s = [0.25, 0.5, 0.85, 1][k];
        dot(g, 120, y - 10, 34, C.skin, { ow: 5 });
        g.save(); g.fillStyle = C.hi; g.beginPath(); g.roundRect(80, y + 36, 80 * s, 14, 7); g.fill(); g.strokeStyle = OUT; g.lineWidth = 3; g.strokeRect(80, y + 36, 80, 14); g.restore();
        txt(g, FORCE[k], 120, y + (k === 3 ? 78 : 70), 16, lit ? C.hi : C.cream);
        g.restore();
      });
    },
  };
}

/* ================= B · Figura 36: normal, denervat, miopatie ================= */
// sceneOpts.mode: 'struct' (punctele pe structură) | 'trace' (punctele pe trasee)
export function fig36({ spec }) {
  const mode = (spec.sceneOpts || {}).mode || 'struct';
  const CX = [175, 500, 825], FY = [318, 350, 382, 414, 446, 478];
  const ROW = [640, 750, 862], RL = ['repaus', 'contracție ușoară', 'contracție maximă'];
  const KIND = [['rest', 'simple', 'full'], ['fib', 'giant', 'reduced'], ['fib1', 'polyph', 'myoFull']];
  const AMP = [[30, 26, 20], [30, 34, 36], [30, 22, 18]];
  const TAG = [['', '', ''], ['fibrilații', 'unde gigante', 'interferențial redus'], ['fibrilație', 'mici unități polifazice', 'interferențial prezent']];
  const PTS = CX.map((cx, c) => ROW.map((y, r) => emgPts(KIND[c][r], cx - 135, cx + 135, y, AMP[c][r], 21 + c * 3 + r)));
  // fibra j: cine o inervează și cum arată
  const own = [['A', 'B', 'A', 'B', 'A', 'B'], ['x', 'B', 'B', 'B', 'x', 'B'], ['A', 'B', 'A', 'B', 'A', 'B']];
  const thin = [[], [0, 4], [1, 2, 5]];
  const TITLE = ['A · normal', 'B · denervat', 'C · miopatie'];
  return {
    home: HOME,
    anchors: mode === 'struct' ? CX.map((cx) => [cx - 128, 74]) : ROW.map((y) => [28, y - 40]),
    draw(g, t, b) {
      bg(g);
      const sA = (c) => (mode !== 'struct' ? 0.5 : b.i < 0 || b.i === c ? 1 : 0.4);
      CX.forEach((cx, c) => {
        const lit = mode === 'struct' && b.i === c;
        panel(g, cx - 155, 48, 310, 512, { fill: lit ? 'rgba(255,227,110,.08)' : C.panel, stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3, alpha: sA(c) });
        g.save(); g.globalAlpha *= sA(c);
        txt(g, TITLE[c], cx + 14, 76, 21, C.blueL);
        cordXS(g, cx, 172, 0.62);
        const nA = [cx - 32, 190], nB = [cx - 14, 200];
        FY.forEach((y, j) => {
          const o = own[c][j], th = thin[c].includes(j);
          fiber(g, cx - 130, cx + 130, y, th ? 14 : 24, th ? '#f4ece0' : o === 'A' ? UA : o === 'B' ? UB : '#f4ece0');
        });
        // axonii: A (maro) și B (roz); la B, axonul A e mort (punctat) și B a reinervat o fibră
        const epx = (j) => cx - 80 + j * 30;
        FY.forEach((y, j) => {
          const o = own[c][j];
          if (o === 'A') line(g, [nA, [cx - 60, 285], [epx(j), y - 12]], 4, UA);
          if (o === 'B') line(g, [nB, [cx + 40, 285], [epx(j), y - 12]], 4, c === 1 && j === 2 ? '#ff4d7a' : UB);
        });
        if (c === 1) { line(g, [nA, [cx - 60, 285], [epx(0), FY[0] - 12]], 4, UA, { dash: [7, 7], alpha: 0.7 }); line(g, [[cx - 60, 285], [epx(4), FY[4] - 12]], 4, UA, { dash: [7, 7], alpha: 0.7 }); }
        neuron(g, nA[0], nA[1], c === 1 ? '#7a6a5a' : UA, 8, c === 1 ? 0.6 : 1); neuron(g, nB[0], nB[1], UB, 8);
        if (c === 1) xmarkS(g, nA[0], nA[1]);
        // electrodul de profunzime
        dot(g, cx, 528, 16, '#f2f6ff', { ow: 3 }); line(g, [[cx, 536], [cx, 516]], 3, OUT, { noOut: true });
        g.restore();
      });
      if (mode === 'struct' && b.i === 1) txt(g, 'fibrele rămase fără nerv se atrofiază;\nneuronul vecin reinervează unele → UM mai mare', 500, 600, 19, C.hi);
      if (mode === 'struct' && b.i === 2) txt(g, 'mai puține fibre în fiecare UM', 825, 600, 19, C.hi);
      // traseele (3 rânduri × 3 coloane)
      ROW.forEach((y, r) => {
        const lit = mode === 'trace' && b.i === r, a = mode === 'struct' ? 0.35 : b.i < 0 || lit ? 1 : 0.35;
        g.save(); g.globalAlpha *= a;
        txt(g, RL[r], 500, y - 46, 17, lit ? C.hi : C.dim);
        CX.forEach((cx, c) => { panel(g, cx - 145, y - 34, 290, 74, { fill: 'rgba(247,243,232,.95)', stroke: OUT, lw: 3, r: 10 }); trace(g, PTS[c][r], 1, INK, 2); if (TAG[c][r]) ptxt(g, TAG[c][r], cx + 50, y - 22, 13, RED); });
        g.restore();
      });
    },
  };
}
function xmarkS(g, x, y) { g.save(); g.strokeStyle = C.key; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 12, y - 12); g.lineTo(x + 12, y + 12); g.moveTo(x + 12, y - 12); g.lineTo(x - 12, y + 12); g.stroke(); g.restore(); }

/* ================= C · BIOPAC Lesson 1: bicepsul ================= */
export function biopac1() {
  const BU = [[580, 22, 0.25], [660, 22, 0.45], [740, 22, 0.7], [820, 24, 1]];
  const RAW = burstPts(520, 930, 250, 85, BU, 9), INT = envPts(520, 930, 520, 140, BU);
  return {
    home: HOME,
    anchors: [[60, 120], [500, 110], [500, 410], [60, 700]],
    draw(g, t, b) {
      bg(g);
      const A = (k) => (b.i < 0 || b.i === k ? 1 : 0.45);
      // brațul cu electrozii pe biceps + masa pe antebraț
      g.save(); g.globalAlpha *= A(0);
      line(g, [[60, 220], [330, 220]], 80, C.skin); line(g, [[330, 220], [430, 360]], 64, C.skin); dot(g, 445, 385, 34, C.skin, { ow: 5 });
      ell(g, 195, 192, 95, 26, C.muscle, { ow: 4 });
      ell(g, 140, 190, 16, 10, '#f2f6ff', { ow: 3 }); ell(g, 250, 190, 16, 10, '#ff8a7a', { ow: 3 }); ell(g, 395, 320, 16, 10, '#5d6b86', { ow: 3 });
      line(g, [[140, 180], [140, 120], [480, 120]], 3, '#9aa6bf', { noOut: true }); line(g, [[250, 180], [250, 130], [480, 130]], 3, '#9aa6bf', { noOut: true }); line(g, [[395, 310], [395, 140], [480, 140]], 3, '#9aa6bf', { noOut: true });
      txt(g, 'electrozi pe biceps\n+ electrodul de masă', 220, 290, 18, C.cream);
      pill(g, 230, 470, 300, 70, '#c9d3e6', 'MP30 + cablul SS2L', { size: 19 });
      txt(g, 'șezând, mâna sprijinită;\nnu privește monitorul,\nfără metal pe mână', 230, 580, 18, C.dim);
      g.restore();
      // ecranul: EMG brut + curba integrată
      screen(g, 500, 90, 450, 470);
      txt(g, 'EMG brut (Record 1A, 30 s)', 725, 125, 17, C.cream); txt(g, 'curba integrată (Compute 1B)', 725, 375, 17, C.cream, { alpha: A(2) });
      const u1 = b.i === 1 ? clamp(b.bt / (b.bd * 0.85)) : b.i < 1 && b.i >= 0 ? 0 : 1, u2 = b.i === 2 ? clamp(b.bt / (b.bd * 0.7)) : b.i < 2 && b.i >= 0 ? 0 : 1;
      if (u1 > 0) trace(g, RAW, u1, SCR, 1.6);
      if (u2 > 0) { trace(g, INT, u2, C.hi, 3); }
      if (b.i === 1) timer(g, 860, 620, Math.min(30, u1 * 30) * 1000, { fmt: (ms) => (ms / 1000).toFixed(0) + ' s', label: '4 strângeri, tot mai tare' });
      if (b.i === 2) { g.save(); g.fillStyle = 'rgba(255,227,110,.25)'; g.beginPath(); INT.filter(([x]) => x > 795 && x < 845).forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.lineTo(845, 520); g.lineTo(795, 520); g.closePath(); g.fill(); g.restore(); txt(g, 'min · max · p-p · aria', 725, 610, 20, C.hi); }
      // 1C greutățile + 1D difuzorul
      g.save(); g.globalAlpha *= A(3);
      [0.7, 0.9, 1.1].forEach((s, k) => dumbbell(g, 140 + k * 130, 790, s));
      txt(g, '1C: greutăți tot mai mari, flexie până la 90°\nlucrul mecanic L = m·g·h', 330, 870, 18, C.cream);
      speaker(g, 760, 800, 1); txt(g, '1D: asculți EMG-ul', 830, 880, 18, C.cream);
      g.restore();
    },
  };
}

/* ================= C · BIOPAC Lesson 2: antagoniștii, brahioradialul ================= */
export function biopac2() {
  const BU = [[580, 20, 0.3], [660, 20, 0.5], [740, 20, 0.7], [820, 22, 1]], BT = BU.map(([c, w, a]) => [c, w, a * 0.9]);
  const CH = [burstPts(520, 930, 160, 55, BU, 12), burstPts(520, 930, 270, 55, BT, 13), envPts(520, 930, 400, 80, BU), envPts(520, 930, 500, 80, BT)];
  return {
    home: HOME,
    anchors: [[60, 110], [500, 95], [60, 640], [520, 640]],
    draw(g, t, b) {
      bg(g);
      const A = (k) => (b.i < 0 || b.i === k ? 1 : 0.45);
      g.save(); g.globalAlpha *= A(0);
      line(g, [[60, 300], [380, 300]], 96, C.skin); ell(g, 220, 266, 110, 24, C.muscle, { ow: 4 }); ell(g, 220, 336, 110, 22, '#c0505e', { ow: 4 });
      ell(g, 160, 262, 15, 9, '#f2f6ff', { ow: 3 }); ell(g, 270, 262, 15, 9, '#ff8a7a', { ow: 3 }); ell(g, 160, 340, 15, 9, '#f2f6ff', { ow: 3 }); ell(g, 270, 340, 15, 9, '#ff8a7a', { ow: 3 });
      txt(g, 'biceps', 220, 215, 19, C.cream); txt(g, 'triceps', 220, 395, 19, C.cream);
      txt(g, 'Lesson 2: două canale\n(mâna dominantă)', 220, 470, 18, C.dim);
      g.restore();
      screen(g, 500, 90, 450, 470);
      ['EMG biceps', 'EMG triceps', 'integrat biceps', 'integrat triceps'].forEach((s, k) => txt(g, s, 600, [118, 228, 340, 445][k], 15, C.cream, { alpha: A(1) }));
      CH.forEach((P, k) => trace(g, P, 1, k < 2 ? SCR : C.hi, k < 2 ? 1.5 : 3));
      // 2B: apeși în jos / ridici masa · brahioradialul
      g.save(); g.globalAlpha *= A(2);
      pill(g, 250, 700, 360, 26, '#8a6f55', null, { r: 6 }); arr(g, 170, 610, 170, 680, C.hi, 6); arr(g, 330, 790, 330, 722, C.ok, 6);
      txt(g, 'apeși în jos', 170, 590, 18, C.hi); txt(g, 'ridici masa\n(mâinile sub masă)', 330, 830, 17, C.ok);
      txt(g, '2B', 70, 700, 24, C.cream);
      g.restore();
      g.save(); g.globalAlpha *= A(3);
      line(g, [[560, 760], [900, 720]], 60, C.skin); ell(g, 690, 728, 90, 18, C.muscle, { ow: 4 }); ell(g, 650, 724, 13, 8, '#f2f6ff', { ow: 3 }); ell(g, 740, 718, 13, 8, '#ff8a7a', { ow: 3 });
      txt(g, 'brahioradialul: electrozii mutați de pe triceps', 735, 830, 18, C.cream);
      g.restore();
    },
  };
}

/* ================= C · BIOPAC 2C: oboseala (fatigabilitatea) ================= */
export function fatigue2C() {
  const X0 = 90, X1 = 920;
  const env = (x) => 0.3 + 0.55 * ((x - X0) / (X1 - X0)) ** 1.3;
  srand(31); const RAW = []; for (let x = X0; x <= X1; x += 1.2) RAW.push([x, 300 + (rnd() * 2 - 1) * env(x) * 110]);
  const INT = []; for (let x = X0; x <= X1; x += 4) INT.push([x, 650 - env(x) * 190]);
  const xF = X0 + 0.7 * (X1 - X0);
  return {
    home: HOME,
    anchors: [[60, 110], [60, 470], [xF - 70, 240]],
    draw(g, t, b) {
      bg(g);
      screen(g, 60, 150, 890, 560);
      txt(g, 'triceps · greutatea cea mai mare, brațul la orizontală · 30 s', 505, 110, 19, C.cream);
      const u = b.i === 0 ? clamp(b.bt / (b.bd * 0.9)) : b.i < 0 || b.i > 0 ? 1 : 0;
      trace(g, RAW, u, SCR, 1.4); trace(g, INT, u, C.hi, 3.5);
      txt(g, 'EMG', 100, 190, 16, C.cream); txt(g, 'integrat', 115, 450, 16, C.hi);
      if (b.i < 0 || b.i >= 1) { arr(g, 200, 560, 860, 420, C.key, 6, 0.9); txt(g, 'aceeași forță → tot mai multe UM recrutate', 520, 760, 21, C.hi); }
      if (b.i < 0 || b.i >= 2) { dashed(g, xF, 165, xF, 700, C.key, 4); pill(g, xF, 180, 90, 40, C.key, 'F9', { size: 20 }); txt(g, 'oboseala subiectivă: apeși F9', xF, 830, 20, C.cream); }
    },
  };
}

/* ================= secusa (folosită și în partea E) ================= */
export const LAT = 8, TC = 40, TR = 50;
export function tw(t) { if (t < LAT) return 0; t -= LAT; if (t < TC) return 0.5 - 0.5 * Math.cos(Math.PI * t / TC); t -= TC; if (t < TR) return 0.5 + 0.5 * Math.cos(Math.PI * t / TR); return 0; }
const SAT1 = 1 - Math.exp(-1 / 1.6);
// forța pentru o listă de stimuli (ms): secusele se adună, cu saturare (tetanosul ≈ 2 × secusa)
export function myo(t, stims) { const S = stims.reduce((s, t0) => s + (t >= t0 ? tw(t - t0) : 0), 0); return (1 - Math.exp(-S / 1.6)) / SAT1; }
