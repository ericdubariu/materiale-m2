// Scene Fiziologie LP 3 (Modulul 2): explorarea analizatorului auditiv (hipoacuziile, acumetria fonetică,
// probele cu diapazoane Schwabach, Rinne, Weber, audiometria tonală și audiogramele caracteristice).
import { bg, HOME, C, OUT, INK, panel, txt, pill, timer, dot, ell, arr, line, polyAt, chart, dashed, ptxt, st, on, act, dimA, loopT, clamp, lerp, ease, lbl } from './zk.js';

/* ================= piese desenate ================= */
const AIR = C.yellow, BONE = C.green;
// urechea în secțiune, de la stânga la dreapta: pavilion → conduct → timpan → casa medie cu oscioarele → cohleea → nervul VIII → creier
// hi: 'tr' (aparatul de transmisie) | 'pe' (aparatul de percepție) | 'both' | null
function ear(g, o = {}) {
  const cy = o.cy ?? 430, hi = o.hi || null;
  const zT = hi === 'tr' || hi === 'both', zP = hi === 'pe' || hi === 'both';
  if (hi) {
    panel(g, 40, cy - 250, 495, 430, { fill: zT ? 'rgba(0,183,255,.16)' : 'rgba(255,255,255,.03)', stroke: zT ? C.blue : C.panelS, lw: zT ? 5 : 2 });
    panel(g, 545, cy - 250, 420, 430, { fill: zP ? 'rgba(255,79,163,.14)' : 'rgba(255,255,255,.03)', stroke: zP ? C.pink : C.panelS, lw: zP ? 5 : 2 });
    txt(g, 'aparatul de transmisie', 288, cy - 215, 22, zT ? C.blueL : C.dim);
    txt(g, 'aparatul de percepție', 755, cy - 215, 22, zP ? C.pink : C.dim);
  }
  // pavilionul (EN: auricle; LA: auricula)
  g.save(); g.beginPath(); g.moveTo(150, cy - 120); g.bezierCurveTo(40, cy - 150, 40, cy + 150, 150, cy + 120); g.bezierCurveTo(110, cy + 60, 110, cy - 60, 150, cy - 120); g.fillStyle = C.skin; g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); g.restore();
  // conductul auditiv extern
  g.save(); g.fillStyle = C.skin; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.roundRect(140, cy - 32, 245, 64, 20); g.fill(); g.stroke(); g.restore();
  // timpanul
  ell(g, 392, cy, 12, 62, C.pink, { ow: 4 });
  // casa medie + lanțul osicular (ciocan, nicovală, scăriță)
  panel(g, 404, cy - 90, 120, 180, { fill: 'rgba(255,255,255,.08)', stroke: OUT, lw: 4, r: 18 });
  line(g, [[404, cy - 10], [440, cy - 40]], 12, C.bone); dot(g, 446, cy - 46, 15, C.bone, { ow: 4 });
  line(g, [[458, cy - 46], [482, cy - 20]], 11, C.bone);
  line(g, [[482, cy - 20], [515, cy - 20]], 9, C.bone); line(g, [[515, cy - 40], [515, cy]], 8, C.bone);
  // cohleea (spirală) + nervul VIII + creierul
  g.save(); g.translate(615, cy - 10); g.beginPath(); for (let a = 0; a < Math.PI * 7; a += 0.08) { const r = 70 - a * 2.9; const x = r * Math.cos(a), y = r * Math.sin(a); a === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.strokeStyle = OUT; g.lineWidth = 18; g.stroke(); g.strokeStyle = C.pink; g.lineWidth = 11; g.stroke(); g.restore();
  line(g, [[680, cy + 10], [790, cy + 40]], 16, C.nerveA);
  ell(g, 870, cy + 40, 80, 64, C.pink, { ow: 5 });
  g.save(); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 4; [[-40, -10], [0, -25], [35, 5], [-15, 25]].forEach(([dx, dy]) => { g.beginPath(); g.arc(870 + dx, cy + 40 + dy, 18, 0.3, 2.6); g.stroke(); }); g.restore();
  if (o.labels !== false) {
    txt(g, 'pavilionul', 95, cy + 160, 18, C.cream, { w: 700 });
    txt(g, 'conductul auditiv\nextern', 262, cy + 70, 17, C.cream, { w: 700 });
    txt(g, 'timpanul', 380, cy - 105, 17, C.cream, { w: 700 });
    txt(g, 'lanțul osicular\n(casa medie)', 465, cy + 125, 17, C.cream, { w: 700 });
    txt(g, 'urechea internă\n(cohleea)', 615, cy + 110, 17, C.cream, { w: 700 });
    txt(g, 'nervul auditiv (VIII)', 740, cy - 20, 17, C.cream, { w: 700 });
    txt(g, 'căile auditive\ncentrale', 870, cy + 135, 17, C.cream, { w: 700 });
  }
  return { cy, coch: [615, cy - 10] };
}
// diapazonul: piciorul în (x, y), brațele în sus (rot = unghiul)
function fork(g, x, y, s = 1, rot = 0, vib = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.lineCap = 'round';
  const w = Math.sin(vib * 60) * 4 * (vib > 0 ? 1 : 0);
  [[OUT, 16], ['#FFFFFF', 9]].forEach(([c, lw]) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -60); g.moveTo(-22 - w, -150); g.lineTo(-22, -80); g.quadraticCurveTo(-22, -60, 0, -60); g.quadraticCurveTo(22, -60, 22, -80); g.lineTo(22 + w, -150); g.stroke(); });
  g.restore();
  if (vib > 0) { g.save(); g.strokeStyle = 'rgba(255,214,0,.7)'; g.lineWidth = 3; for (let k = 1; k <= 2; k++) { g.beginPath(); g.arc(x, y - 105 * s, 40 * s + k * 14, -0.6 + rot, 0.6 + rot); g.stroke(); g.beginPath(); g.arc(x, y - 105 * s, 40 * s + k * 14, Math.PI - 0.6 + rot, Math.PI + 0.6 + rot); g.stroke(); } g.restore(); }
}
// capul din profil (privește spre dreapta): urechea în (x+?)
function profile(g, x, y, r = 170) {
  ell(g, x, y, r, r * 1.1, C.skin, { ow: 6 });
  // nasul și ochiul spre dreapta
  g.save(); g.beginPath(); g.moveTo(x + r * 0.96, y - 10); g.lineTo(x + r * 1.15, y + 40); g.lineTo(x + r * 0.92, y + 52); g.fillStyle = C.skin; g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke(); g.restore();
  dot(g, x + r * 0.62, y - r * 0.18, 9, INK, { ow: 0 });
  // urechea (pavilionul) și mastoida (în spatele și sub ureche)
  ell(g, x - r * 0.12, y + 8, 34, 56, C.skinS, { ow: 5 });
  ell(g, x - r * 0.12, y + 10, 12, 22, C.skinS, { ow: 3 });
  return { ear: [x - r * 0.12, y + 8], mast: [x - r * 0.42, y + 58] };
}
// audiograma: frecvențele 0,125…8 kHz pe orizontală, pierderea de auz −20…120 dB în jos
const FQ = ['0.125', '0.25', '0.5', '1', '2', '4', '8'];
function audiogram(g, x, y, w, h, o = {}) {
  panel(g, x, y, w, h, { fill: C.paper, stroke: OUT, lw: 5, r: 14 });
  const px = (i) => x + 50 + i * (w - 80) / 6, py = (db) => y + 40 + (db + 20) * (h - 60) / 140;
  g.save(); g.strokeStyle = C.grid; g.lineWidth = 1.5;
  FQ.forEach((_, i) => { g.beginPath(); g.moveTo(px(i), y + 40); g.lineTo(px(i), y + h - 20); g.stroke(); });
  for (let d = -20; d <= 120; d += 10) { g.beginPath(); g.moveTo(x + 50, py(d)); g.lineTo(x + w - 30, py(d)); g.stroke(); }
  g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 50, py(0)); g.lineTo(x + w - 30, py(0)); g.stroke(); g.restore();
  const fs = o.fs || 14;
  FQ.forEach((f, i) => ptxt(g, f, px(i), y + 22, fs));
  [0, 40, 80, 120].forEach((d) => ptxt(g, String(d), x + 26, py(d), fs));
  if (o.title) ptxt(g, o.title, x + w / 2, y + h + 26, o.tfs || 20, C.cream);
  const n = o.n ?? 7;
  if (o.bone) { const P = o.bone.slice(0, n).map((d, i) => [px(i), py(d)]); g.save(); g.setLineDash([9, 7]); g.strokeStyle = BONE; g.lineWidth = 4; g.beginPath(); P.forEach(([a, b2], k) => (k ? g.lineTo(a, b2) : g.moveTo(a, b2))); g.stroke(); g.restore(); P.forEach(([a, b2]) => { g.save(); g.strokeStyle = BONE; g.lineWidth = 3.5; g.beginPath(); g.moveTo(a + 4, b2 - 10); g.lineTo(a + 10, b2 - 10); g.lineTo(a + 10, b2 + 10); g.lineTo(a + 4, b2 + 10); g.stroke(); g.restore(); }); }
  if (o.air) { const P = o.air.slice(0, n).map((d, i) => [px(i), py(d)]); g.save(); g.strokeStyle = AIR; g.lineWidth = 4; g.beginPath(); P.forEach(([a, b2], k) => (k ? g.lineTo(a, b2) : g.moveTo(a, b2))); g.stroke(); g.restore(); P.forEach(([a, b2]) => { g.save(); g.fillStyle = '#000000'; g.strokeStyle = AIR; g.lineWidth = 3.5; g.beginPath(); g.arc(a, b2, 8, 0, 7); g.fill(); g.stroke(); g.restore(); }); }
  return { px, py };
}
// valorile citite din Figura 76 a îndreptarului (aproximativ)
export const AUD = {
  normal: { air: [0, 0, 5, 5, 0, 5, 0], bone: [0, 5, 0, 0, 5, 0, 0] },
  tr: { air: [50, 50, 45, 50, 50, 55, 50], bone: [5, 0, 0, 0, 5, 0, 0] },
  pe: { air: [50, 48, 45, 48, 50, 55, 50], bone: [55, 50, 48, 50, 55, 50, 50] },
  mix: { air: [90, 85, 85, 90, 95, 95, 90], bone: [48, 48, 47, 43, 55, 48, 48] },
};

/* ================= coperta ================= */
export function cover3() {
  return {
    home: HOME, anchors: [],
    draw(g, t) {
      bg(g);
      const P = profile(g, 330, 330, 160);
      fork(g, P.mast[0] - 10, P.mast[1] + 10, 1, -0.35, 1);
      audiogram(g, 520, 560, 440, 320, { ...AUD.tr, fs: 13 });
      txt(g, 'hipoacuzie de transmisie', 740, 905, 20, C.hi);
    },
  };
}

/* ================= tipurile de hipoacuzie (unde e leziunea) ================= */
export function earTypes() {
  return {
    home: HOME,
    anchors: [[80, 120], [262, 360], [615, 330], [920, 120]],
    draw(g, t, b) {
      bg(g);
      const hi = b.i < 0 ? 'both' : b.i === 1 ? 'tr' : b.i === 2 ? 'pe' : b.i === 3 ? 'both' : null;
      ear(g, { hi, cy: 420 });
      if (b.i === 0) { pill(g, 300, 760, 360, 70, C.blueL, 'cantitativ: cât auzi', { size: 22 }); pill(g, 700, 760, 360, 70, C.hi, 'calitativ: unde e leziunea', { size: 22 }); }
      if (b.i === 1) txt(g, 'obstacol: conduct, timpan, lanț osicular, casa medie', 500, 760, 23, C.blueL);
      if (b.i === 2) txt(g, 'urechea internă, nervul auditiv sau căile centrale', 500, 760, 23, C.pink);
      if (b.i === 3) txt(g, 'leziuni în ambele aparate', 500, 760, 25, C.hi);
    },
  };
}

/* ================= calea aeriană și calea osoasă ================= */
export function paths() {
  const AP = [[30, 430], [160, 430], [385, 430], [446, 384], [515, 410], [560, 420], [600, 420]];
  const BP = [[470, 140], [520, 240], [585, 345], [610, 400]];
  return {
    home: HOME,
    anchors: [[60, 520], [420, 70], [920, 820]],
    draw(g, t, b) {
      bg(g);
      // osul craniului (banda de deasupra)
      g.save(); g.strokeStyle = OUT; g.lineWidth = 46; g.lineCap = 'round'; g.beginPath(); g.moveTo(360, 150); g.quadraticCurveTo(560, 110, 660, 330); g.stroke(); g.strokeStyle = C.bone; g.lineWidth = 36; g.stroke(); g.restore();
      txt(g, 'osul craniului (temporal)', 330, 105, 19, C.bone, { w: 700 });
      ear(g, { cy: 430 });
      const uA = b.i < 0 ? loopT(t, 3) : b.i === 0 ? loopT(t, 2.6) : 0;
      const uB = b.i < 0 ? loopT(t + 1.3, 3) : b.i === 1 ? loopT(t, 2.2) : 0;
      const showA = b.i < 0 || b.i === 0 || b.i === 2, showB = b.i < 0 || b.i === 1 || b.i === 2;
      if (showA) { line(g, AP, 5, AIR, { noOut: true, alpha: 0.55 }); if (b.i !== 2) { const p = polyAt(AP, uA); dot(g, p[0], p[1], 14, AIR, { ow: 3 }); } txt(g, 'calea aeriană', 260, 300, 24, AIR); }
      if (showB) { fork(g, 470, 140, 0.55, 0, 1); line(g, BP, 5, BONE, { noOut: true, alpha: 0.6 }); if (b.i !== 2) { const p = polyAt(BP, uB); dot(g, p[0], p[1], 14, BONE, { ow: 3 }); } txt(g, 'calea osoasă', 700, 250, 24, BONE); }
      if (b.i === 2) {
        pill(g, 300, 800, 400, 78, AIR, 'căști pe pavilion = aerian', { size: 22 });
        pill(g, 720, 800, 400, 78, BONE, 'emițător pe mastoidă = osos', { size: 22 });
      }
    },
  };
}

/* ================= acumetria fonetică ================= */
export function acumetrie() {
  return {
    home: HOME,
    anchors: [[80, 140], [965, 330], [500, 640], [500, 820]],
    draw(g, t, b) {
      bg(g);
      panel(g, 40, 90, 920, 560, { fill: 'rgba(255,255,255,.05)', stroke: C.panelS, lw: 3 });
      txt(g, 'cameră ferită de zgomote', 500, 125, 20, C.dim);
      // riglă 6 m
      const x6 = 140, x0 = 760, mx = (m) => x0 - (x0 - x6) * m / 6;
      line(g, [[x6, 560], [x0, 560]], 6, C.cream, { noOut: true });
      for (let m = 0; m <= 6; m++) { line(g, [[mx(m), 548], [mx(m), 572]], 4, C.cream, { noOut: true }); txt(g, `${m} m`, mx(m), 600, 18, C.cream, { w: 700 }); }
      // pacientul (dreapta) cu o ureche astupată; examinatorul lateral, se apropie câte 1 m
      const d = b.i === 2 ? 6 - Math.min(2, Math.floor(b.bt / 2)) : b.i === 3 ? 0.2 : 6;
      const ex = mx(d);
      // pacient
      dot(g, x0 + 90, 330, 60, C.skin, { ow: 5 }); txt(g, 'pacientul', x0 + 90, 240, 19, C.cream, { w: 700 });
      dot(g, x0 + 150, 330, 18, C.dim, { ow: 3, alpha: dimA(b, 1, 0.6) }); // urechea obturată (sus)
      dot(g, x0 + 30, 330, 14, C.skinS, { ow: 3 }); // urechea examinată (jos)
      if (act(b, 1)) txt(g, 'urechea cealaltă\nobturată', x0 + 110, 420, 18, C.hi, { w: 700 });
      // examinatorul, lateral (nu în fața pacientului: fără labiolectură)
      dot(g, ex, 470, 46, C.violet, { ow: 5 }); txt(g, 'examinatorul', ex, 535, 18, C.cream, { w: 700 });
      const loud = b.i === 3;
      const bubble = loud ? 'voce de conversație' : 'cuvinte șoptite';
      const k = loopT(t, 1.6);
      g.save(); g.globalAlpha *= 1 - k; g.strokeStyle = loud ? C.pink : C.hi; g.lineWidth = 4; g.beginPath(); g.arc(ex, 470, 60 + k * 90, -0.9, -0.1); g.stroke(); g.restore();
      txt(g, bubble, Math.min(ex, 600) - 60, 380, 20, loud ? C.pink : C.hi);
      if (act(b, 0)) pill(g, 500, 740, 600, 74, C.hi, 'normal: auzi șoapta de la 6 m', { size: 24, alpha: dimA(b, 0, 0.4) });
      if (b.i === 2) pill(g, 500, 740, 600, 74, C.blueL, 'n-a auzit → repeți cu 1 m mai aproape', { size: 23 });
      if (b.i === 3) pill(g, 500, 740, 640, 74, C.pink, 'auzită doar sub 25 cm → hipoacuzie gravă', { size: 23 });
    },
  };
}

/* ================= Schwabach ================= */
export function schwabach() {
  return {
    home: HOME,
    anchors: [[90, 120], [90, 600], [90, 710], [90, 820]],
    draw(g, t, b) {
      bg(g);
      const P = profile(g, 300, 300, 150);
      const vib = b.i < 0 || b.i === 0 || b.i === 1 ? 1 : 0;
      fork(g, P.mast[0], P.mast[1] + 4, 0.9, -0.3, vib);
      txt(g, 'mastoida\n(antero-superior)', P.mast[0] - 40, P.mast[1] + 120, 17, C.cream, { w: 700 });
      txt(g, '128 Hz', 150, 120, 22, C.hi);
      const sec = b.i === 1 ? Math.min(20, b.bt * 5) : 20;
      timer(g, 760, 260, sec * 1000, { label: 'calea osoasă', fmt: (ms) => (ms / 1000).toFixed(0) + ' s' });
      // barele: normal 20 s, transmisie mai lung, percepție mai scurt
      const bars = [['normal', 20, C.cream, 1], ['transmisie', 28, C.blueL, 2], ['percepție', 12, C.pink, 3]];
      bars.forEach(([n, s, col, k], j) => {
        const y = 600 + j * 110, a = b.i < 0 || b.i >= k || (k === 1 && b.i === 1) ? 1 : 0.25;
        txt(g, n, 180, y, 21, col, { alpha: a, align: 'center' });
        panel(g, 270, y - 26, 600, 52, { fill: 'rgba(255,255,255,.05)', stroke: C.panelS, lw: 2, r: 12, alpha: a });
        panel(g, 270, y - 26, 600 * s / 30, 52, { fill: col, stroke: OUT, lw: 3, r: 12, alpha: a });
        txt(g, k === 1 ? '20 s' : k === 2 ? 'prelungit' : 'scurtat', 270 + 600 * s / 30 + 70, y, 20, col, { alpha: a });
      });
      dashed(g, 270 + 400, 560, 270 + 400, 880, C.hi, 3);
    },
  };
}

/* ================= Rinne ================= */
export function rinne() {
  return {
    home: HOME,
    anchors: [[90, 120], [230, 560], [230, 690], [230, 820]],
    draw(g, t, b) {
      bg(g);
      const P = profile(g, 330, 270, 140);
      // întâi pe mastoidă, apoi în fața pavilionului
      const ph = b.i < 0 ? 1 : b.i === 0 ? clamp((b.bt - 1.5) / 1.5) : 1;
      const fx = lerp(P.mast[0], P.ear[0], ease(ph)), fy = lerp(P.mast[1] + 4, P.ear[1] + 76, ease(ph));
      fork(g, fx, fy, lerp(0.8, 0.72, ph), lerp(-0.3, 0, ph), 1);
      if (ph >= 1) txt(g, 'în fața pavilionului', P.ear[0], 455, 21, AIR);
      if (b.i === 0) txt(g, ph < 0.5 ? '1. pe mastoidă (osos)' : '2. în fața pavilionului (aerian)', 680, 120, 22, C.hi);
      // trei perechi de bare (osos / aerian), scala 0–40 s
      const S = (s) => 360 * s / 40;
      const rows = [['normal: Rinne pozitiv', 20, 35, C.ok, 1], ['transmisie: Rinne negativ', 24, 12, C.blueL, 2], ['percepție: pozitiv patologic', 10, 18, C.pink, 3]];
      rows.forEach(([n, os, ae, col, k], j) => {
        const y = 520 + j * 130, a = b.i < 0 || b.i === k || (k === 1 && b.i <= 1) ? 1 : 0.25;
        txt(g, n, 620, y - 10, 21, col, { alpha: a });
        panel(g, 440, y + 14, S(os), 30, { fill: BONE, stroke: OUT, lw: 3, r: 8, alpha: a });
        panel(g, 440, y + 50, S(ae), 30, { fill: AIR, stroke: OUT, lw: 3, r: 8, alpha: a });
        txt(g, 'os', 415, y + 29, 16, BONE, { alpha: a }); txt(g, 'aer', 412, y + 65, 16, AIR, { alpha: a });
      });
      if (act(b, 1)) txt(g, 'aerian 30–40 s = dublul osos (~20 s)', 620, 905, 21, C.ok);
    },
  };
}

/* ================= Weber ================= */
export function weber() {
  return {
    home: HOME,
    anchors: [[90, 120], [100, 760], [500, 760], [900, 760]],
    draw(g, t, b) {
      bg(g);
      const cx = 500, cy = 400;
      ell(g, cx, cy, 210, 240, C.skin, { ow: 6 });
      ell(g, cx - 220, cy + 10, 30, 60, C.skinS, { ow: 5 }); ell(g, cx + 220, cy + 10, 30, 60, C.skinS, { ow: 5 });
      dot(g, cx - 70, cy - 30, 10, INK, { ow: 0 }); dot(g, cx + 70, cy - 30, 10, INK, { ow: 0 });
      fork(g, cx, cy - 238, 0.9, 0, 1);
      txt(g, 'vertex', cx + 90, cy - 250, 19, C.cream, { w: 700 });
      // starea: 0 indiferent; 1 transmisie unilaterală (urechea stângă bolnavă) → lateralizat stânga; 2 percepție (stânga bolnavă) → dreapta
      const m = b.i <= 1 ? 0 : b.i === 2 ? 1 : 2;
      const sick = m === 0 ? null : 'L';
      if (sick) { xmk(g, cx - 220, cy + 10, m === 1 ? C.blueL : C.pink); txt(g, m === 1 ? 'transmisie\n(partea bolnavă)' : 'percepție\n(partea bolnavă)', cx - 330, cy + 150, 18, m === 1 ? C.blueL : C.pink, { w: 700 }); }
      const k = loopT(t, 1.4);
      const wave = (x, dir, big) => { for (let j = 0; j < (big ? 3 : 1); j++) { const kk = (k + j / 3) % 1; g.save(); g.globalAlpha *= (1 - kk) * (big ? 1 : 0.6); g.strokeStyle = C.hi; g.lineWidth = big ? 6 : 3; g.beginPath(); g.arc(x, cy + 10, 50 + kk * 90, dir > 0 ? -0.6 : Math.PI - 0.6, dir > 0 ? 0.6 : Math.PI + 0.6); g.stroke(); g.restore(); } };
      if (m === 0) { wave(cx - 230, -1, true); wave(cx + 230, 1, true); }
      if (m === 1) {
        // partea bolnavă: vibrațiile nu se exteriorizează, rămân înăuntru → auzit mai tare aici; partea sănătoasă: ies normal
        for (let j = 0; j < 3; j++) { const kk = (k + j / 3) % 1; g.save(); g.globalAlpha *= 1 - kk; g.strokeStyle = C.hi; g.lineWidth = 6; g.beginPath(); g.arc(cx - 220, cy + 10, 20 + kk * 70, -1.2, 1.2); g.stroke(); g.restore(); }
        wave(cx + 230, 1, false);
        txt(g, 'auzit mai\ntare aici', cx - 330, cy - 110, 21, C.hi);
      }
      if (m === 2) { wave(cx + 230, 1, true); txt(g, 'auzit\ndoar aici', cx + 330, cy - 110, 21, C.hi); }
      const res = ['Weber indiferent: egal în ambele urechi', 'Weber lateralizat la partea bolnavă', 'Weber lateralizat la partea sănătoasă'][m];
      pill(g, 500, 860, 720, 70, m === 0 ? C.ok : m === 1 ? C.blueL : C.pink, res, { size: 23 });
    },
  };
}
function xmk(g, x, y, col) { g.save(); g.strokeStyle = OUT; g.lineWidth = 12; g.lineCap = 'round'; const P = () => { g.beginPath(); g.moveTo(x - 24, y - 24); g.lineTo(x + 24, y + 24); g.moveTo(x + 24, y - 24); g.lineTo(x - 24, y + 24); }; P(); g.stroke(); g.strokeStyle = col; g.lineWidth = 7; P(); g.stroke(); g.restore(); }

/* ================= matricea probelor: proba × normal / transmisie / percepție ================= */
export function matrix() {
  const H = ['', 'normal', 'transmisie', 'percepție'];
  const R = [
    ['Schwabach', '20 s', 'prelungit', 'scurtat'],
    ['Rinne', 'pozitiv\n(aer = 2 × os)', 'negativ\n(aer ↓, os ↑ / =)', 'pozitiv patologic\n(ambele scurtate)'],
    ['Weber', 'indiferent', 'lateralizat\nla partea bolnavă', 'lateralizat\nla partea sănătoasă'],
    ['audiograma', 'ambele ~0 dB', 'aer ↓, os normal\n(distanță între curbe)', 'aer și os ↓\n(curbe suprapuse)'],
  ];
  const cw = [190, 220, 260, 260], x0 = 40, y0 = 80, rh = 190;
  const xs = cw.map((_, i) => x0 + cw.slice(0, i).reduce((a, c) => a + c, 0));
  return {
    home: HOME,
    anchors: R.map((_, r) => [62, y0 + 70 + r * rh + 26]),
    draw(g, t, b) {
      bg(g);
      H.forEach((h, c) => { if (h) txt(g, h, xs[c] + cw[c] / 2, y0 + 20, 24, c === 2 ? C.blueL : c === 3 ? C.pink : C.ok); });
      R.forEach((row, r) => {
        const y = y0 + 60 + r * rh, lit = b.i === r, a = b.i < 0 || lit ? 1 : 0.4;
        panel(g, x0, y, 930, rh - 14, { fill: lit ? 'rgba(255,214,0,.12)' : C.panel, stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 2, alpha: a, r: 18 });
        row.forEach((cell, c) => txt(g, cell, xs[c] + cw[c] / 2 + (c === 0 ? 20 : 0), y + (rh - 14) / 2, c === 0 ? 24 : 20, c === 0 ? C.hi : C.cream, { w: c === 0 ? 800 : 700, alpha: a }));
      });
    },
  };
}

/* ================= audiometrul ================= */
export function audiometer() {
  const B = [['generator\nde sunete', 120], ['amplificator', 300], ['reglaj\nintensitate (dB)', 490], ['reglaj\nfrecvență (Hz)', 690], ['emițător', 870]];
  return {
    home: HOME,
    anchors: [[60, 150], [500, 470], [500, 790]],
    draw(g, t, b) {
      bg(g);
      B.forEach(([n, x], k) => { panel(g, x - 85, 210, 170, 130, { fill: act(b, 0) ? 'rgba(0,183,255,.18)' : C.panel, stroke: act(b, 0) ? C.blueL : C.panelS, lw: 4, r: 18 }); txt(g, n, x, 275, 19, C.cream, { w: 800 }); if (k < 4) arr(g, x + 88, 275, x + 108, 275, C.blueL, 5); });
      // căști (aerian) și vibrator pe mastoidă (osos)
      const a1 = dimA(b, 1, 0.35);
      g.save(); g.globalAlpha *= a1;
      g.strokeStyle = OUT; g.lineWidth = 16; g.beginPath(); g.arc(300, 560, 110, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); g.strokeStyle = C.dev; g.lineWidth = 10; g.stroke();
      ell(g, 195, 590, 36, 56, C.dev, { ow: 5 }); ell(g, 405, 590, 36, 56, C.dev, { ow: 5 });
      txt(g, 'căști pe pavilion:\ncalea aeriană', 300, 700, 20, AIR);
      ell(g, 700, 580, 80, 90, C.skin, { ow: 5 }); panel(g, 590, 600, 56, 40, { fill: C.dev, stroke: OUT, lw: 4, r: 8 });
      txt(g, 'emițător pe mastoidă:\ncalea osoasă', 700, 700, 20, BONE);
      g.restore();
      const a2 = dimA(b, 2, 0.35);
      pill(g, 500, 830, 820, 80, C.hi, '125 Hz – 8 kHz, în pași de octavă · rezultatul în dB', { size: 23, alpha: a2 });
      arr(g, 870, 345, 760, 500, C.blueL, 5, a1); arr(g, 870, 345, 420, 500, C.blueL, 5, a1);
    },
  };
}

/* ================= pragul auditiv în funcție de frecvență ================= */
export function threshold() {
  return {
    home: HOME,
    anchors: [[110, 160], [560, 180], [300, 690], [900, 880]],
    draw(g, t, b) {
      bg(g);
      const x0 = 120, x1 = 900;
      chart(g, 70, 90, 880, 680);
      const lx = (f) => x0 + (Math.log10(f) - Math.log10(20)) / (Math.log10(20000) - Math.log10(20)) * (x1 - x0);
      // pragul (Figura 75): foarte sus spre 20 Hz și 20 kHz, minim (jos) la 1–5 kHz; sus = intensitate mai mare (W/cm²)
      const yf = (f) => { const dl = Math.log10(f / 20), dr = Math.log10(20000 / f); return 640 - 470 * Math.exp(-dl / 0.22) - 470 * Math.exp(-dr / 0.07) - 25 * Math.max(0, 3.3 - Math.log10(f)); };
      g.save(); g.fillStyle = 'rgba(255,79,163,.16)'; g.fillRect(70, 90, lx(20) - 70, 680); g.fillRect(lx(20000), 90, 950 - lx(20000), 680); g.restore();
      const P = []; for (let f = 20; f <= 20000; f *= 1.05) P.push([lx(f), Math.max(110, yf(f))]);
      g.save(); g.beginPath(); P.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.lineTo(lx(20000), 770); g.lineTo(lx(20), 770); g.closePath(); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(); g.restore();
      g.save(); g.strokeStyle = C.ink; g.lineWidth = 6; g.beginPath(); P.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.restore();
      dashed(g, lx(20), 100, lx(20), 760, C.orange, 3); dashed(g, lx(20000), 100, lx(20000), 760, C.orange, 3);
      ptxt(g, 'intensitatea (W/cm²) ↑', 230, 120, 17);
      ptxt(g, 'sub curbă: nu auzi', 500, 720, 18);
      [20, 100, 1000, 5000, 20000].forEach((f) => ptxt(g, f >= 1000 ? `${f / 1000} kHz` : `${f} Hz`, lx(f), 745, 17));
      ptxt(g, '20 Hz', lx(20) + 36, 300, 16, C.orange); ptxt(g, '20 kHz', lx(20000) - 40, 300, 16, C.orange);
      g.save(); g.globalAlpha *= dimA(b, 1, 0.5); g.fillStyle = 'rgba(0,230,118,.3)'; g.fillRect(lx(1000), 100, lx(5000) - lx(1000), 660); g.restore();
      ptxt(g, 'sensibilitate\nmaximă\n1–5 kHz', (lx(1000) + lx(5000)) / 2, 420, 18, C.green);
      if (act(b, 2)) { dot(g, lx(1024), yf(1024), 11, C.pink, { ow: 3 }); ptxt(g, '1024 Hz: 10⁻¹⁶ W/cm²', lx(1024) - 40, yf(1024) - 40, 18, C.orange); }
      if (act(b, 3)) pill(g, 500, 850, 640, 74, C.hi, 'I (dB) = 20 lg (I / I₀) · prag normal = 0 dB', { size: 22 });
    },
  };
}

/* ================= cum se înregistrează audiograma ================= */
export function audioProc() {
  const order = [3, 4, 5, 6, 2, 1, 0];
  const thr = [10, 5, 5, 10, 5, 10, 15];
  return {
    home: HOME,
    anchors: [[60, 300], [940, 160], [80, 800]],
    draw(g, t, b) {
      bg(g);
      const A = audiogram(g, 60, 130, 880, 640, { fs: 17 });
      ptxt(g, 'frecvența (kHz)', 500, 110, 18, C.cream);
      // punctul 1: la 1 kHz intensitatea urcă de la 0 în trepte de 5 dB până aude
      if (b.i === 0) {
        const steps = Math.min(thr[3] / 5, Math.floor(b.bt * 1.5));
        for (let s = 0; s <= steps; s++) { const d = s * 5; dot(g, A.px(3), A.py(d), 7, s === steps ? C.pink : C.dim, { ow: 2 }); }
        txt(g, '0 dB → 5 → 10 … până aude', 640, 840, 22, C.hi);
      }
      // punctul 2: ordinea frecvențelor
      const n = b.i === 1 ? Math.min(7, 1 + Math.floor(b.bt * 1.3)) : b.i < 0 || b.i >= 2 ? 7 : 0;
      for (let k = 0; k < n; k++) { const i = order[k]; dot(g, A.px(i), A.py(thr[i]), 9, '#FFFFFF', { ow: 3 }); txt(g, String(k + 1), A.px(i), A.py(thr[i]) - 26, 17, C.hi); }
      if (b.i === 1) txt(g, 'întâi 1 kHz, apoi 2, 4, 8 kHz, apoi 0,5; 0,25; 0,125 kHz', 500, 840, 21, C.hi);
      if (b.i < 0 || b.i === 2) { audiogram(g, 60, 130, 880, 640, { fs: 17, air: thr, bone: thr }); txt(g, 'unești punctele: aerian (o—o), osos ([- - -])', 500, 840, 21, C.hi); }
    },
  };
}

/* ================= audiogramele caracteristice (Figura 76) ================= */
export function audioTypes() {
  const Q = [['Audiogramă normală', 'normal', 60, 80], ['Hipoacuzie de transmisie', 'tr', 520, 80], ['Hipoacuzie de percepție', 'pe', 60, 490], ['Hipoacuzie mixtă', 'mix', 520, 490]];
  return {
    home: HOME,
    anchors: [[80, 100], [540, 100], [80, 510], [540, 510]],
    draw(g, t, b) {
      bg(g);
      Q.forEach(([n, k, x, y], j) => {
        const a = b.i < 0 || b.i === j ? 1 : 0.35;
        g.save(); g.globalAlpha *= a;
        audiogram(g, x, y, 420, 330, { ...AUD[k], title: n, fs: 12, tfs: 19 });
        g.restore();
        if (b.i === j) panel(g, x - 8, y - 8, 436, 386, { fill: 'rgba(0,0,0,0)', stroke: C.hi, lw: 5, r: 18 });
      });
      txt(g, 'o—o calea aeriană    [- - -] calea osoasă', 500, 905, 19, C.cream, { w: 700 });
    },
  };
}

/* ================= figurile stațiilor (fără etichete care dau răspunsul) ================= */
// fișa unui pacient: tabel de rezultate. sceneOpts { title, head: [..], rows: [[proba, dreapta, stânga | null = celula se întinde pe ambele]] }
export function stTable({ spec }) {
  const o = spec.sceneOpts || {}, head = o.head || [], rows = o.rows || [];
  const x0 = 60, y0 = 250, cw = [230, 325, 325], rh = 150;
  const xs = cw.map((_, i) => x0 + cw.slice(0, i).reduce((a, c) => a + c, 0));
  return {
    home: HOME,
    anchors: [],
    draw(g) {
      bg(g);
      if (o.title) txt(g, o.title, 500, 130, 30, C.hi);
      head.forEach((h, c) => { if (h) txt(g, h, xs[c] + cw[c] / 2, y0 - 40, 24, C.blueL); });
      rows.forEach((row, r) => {
        const y = y0 + r * rh;
        panel(g, x0, y, 880, rh - 16, { fill: C.panel, stroke: C.panelS, lw: 3, r: 18 });
        txt(g, row[0], xs[0] + cw[0] / 2, y + (rh - 16) / 2, 27, C.hi, { w: 800 });
        if (row[2] === null) txt(g, row[1], xs[1] + cw[1], y + (rh - 16) / 2, 27, C.cream, { w: 700 });
        else { txt(g, row[1], xs[1] + cw[1] / 2, y + (rh - 16) / 2, 27, C.cream, { w: 700 }); txt(g, row[2], xs[2] + cw[2] / 2, y + (rh - 16) / 2, 27, C.cream, { w: 700 }); }
      });
    },
  };
}
// o singură audiogramă mare, fără titlul tipului și fără legendă. sceneOpts { k: cheie din AUD | air, bone, label }
export function stAudio({ spec }) {
  const o = spec.sceneOpts || {}, d = o.k ? AUD[o.k] : { air: o.air, bone: o.bone };
  return {
    home: HOME,
    anchors: [],
    draw(g) {
      bg(g);
      if (o.label) txt(g, o.label, 500, 90, 26, C.hi);
      audiogram(g, 110, 190, 800, 600, { ...d, fs: 20 });
      txt(g, 'frecvența (kHz)', 510, 160, 20, C.cream, { w: 700 });
      txt(g, 'pierdere de auz (dB)', 510, 830, 20, C.cream, { w: 700 });
    },
  };
}
