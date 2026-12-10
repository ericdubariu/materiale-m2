// Scene Fiziologie LP 1 (Modulul 2): reflexele (arcul reflex, mono/polisinaptic, legile lui Pflüger, reflexele osteotendinoase și
// cutanate, Babinski, calea piramidală), reflexograma achileană (traseul, semitimpul de relaxare, tiroida) și timpul de reacție.
import { bg, HOME, cam, C, OUT, panel, txt, pill, dot, ell, arr, ring, line, polyAt, polyCut, comet, chart, trace, dashed, ptxt, xmark, head, timer, st, on, act, dimA, T, loopT, clamp, lerp, ease, lbl, wrap } from './zk.js';

/* ================= piese desenate ================= */
// secțiune transversală prin măduvă: dorsal (posterior) în sus; întoarce punctele utile
export function cord(g, cx, cy, s = 1, o = {}) {
  ell(g, cx, cy, 175 * s, 130 * s, C.white, { ow: 5 });
  const R = [[0, -24], [26, -30], [48, -88], [64, -104], [80, -94], [58, -26], [76, 0], [104, 44], [116, 88], [84, 108], [40, 84], [18, 30], [0, 26]];
  const P = [...R.map(([x, y]) => [cx + x * s, cy + y * s]), ...R.slice().reverse().map(([x, y]) => [cx - x * s, cy + y * s])];
  g.save(); g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  g.fillStyle = o.grey || C.grey; g.fill(); g.strokeStyle = OUT; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke(); g.restore();
  dot(g, cx, cy, 6 * s, '#5a4a7a', { ow: 2 });
  return { dh: [cx + 64 * s, cy - 100 * s], vh: [cx + 92 * s, cy + 88 * s], dhL: [cx - 64 * s, cy - 100 * s], vhL: [cx - 92 * s, cy + 88 * s] };
}
// mușchi fusiform cu tendoane; sc = scurtare (0 = relaxat, 1 = contractat)
export function muscle(g, a, b, w, sc = 0, o = {}) {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const len = L * (0.62 - 0.1 * sc), th = w * (1 + 0.35 * sc);
  line(g, [a, b], 9, C.tendon);
  ell(g, mx, my, len / 2, th / 2, o.col || C.muscle, { rot: ang, ow: 5 });
  g.save(); g.translate(mx, my); g.rotate(ang); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3;
  for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(-len * 0.38, k * th * 0.12); g.lineTo(len * 0.38, k * th * 0.12); g.stroke(); }
  g.restore();
  if (o.glow) ring(g, mx, my, len / 2 + 14, th / 2 + 14, o.glow, ang);
}
// fus neuromuscular (mic, în interiorul mușchiului)
function spindleMark(g, x, y, ang, p = 0) { g.save(); g.translate(x, y); g.rotate(ang); ell(g, 0, 0, 38 + 10 * p, 11, C.nerveA, { ow: 3 }); g.strokeStyle = OUT; g.lineWidth = 2.5; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(-26, k * 4); g.lineTo(26, k * 4); g.stroke(); } g.restore(); }
// neuron mic (corp + axon pornind din el)
function soma(g, x, y, r, col, a = 1) { dot(g, x, y, r, col, { ow: 4, alpha: a }); dot(g, x, y, r * 0.38, '#3a2a55', { ow: 0, alpha: a }); }
// ciocan de reflexe
function hammer(g, x, y, ang) { g.save(); g.translate(x, y); g.rotate(ang); line(g, [[0, 0], [0, -150]], 11, '#c9ced8'); g.save(); g.translate(0, 0); pill(g, 0, 0, 74, 36, '#ff8a5c', null, { r: 16, ow: 5 }); g.restore(); g.restore(); }

// om așezat, din profil (privește spre dreapta); kick = extensia gambei 0…1. Întoarce punctele utile.
export function seated(g, x, y, kick = 0, o = {}) {
  const hip = [x, y], sh = [x - 6, y - 200], kn = [x + 175, y + 6];
  const an = -kick * 0.75, len = 185;
  const ank = [kn[0] + Math.sin(-an) * len * 1, kn[1] + Math.cos(an) * len];
  const toe = [ank[0] + 62 * Math.cos(an), ank[1] + 62 * Math.sin(an) + 8];
  // scaun
  line(g, [[x - 70, y + 40], [x + 120, y + 40]], 14, '#8a6b4f'); line(g, [[x - 60, y + 40], [x - 60, y + 230]], 10, '#8a6b4f'); line(g, [[x + 110, y + 40], [x + 110, y + 230]], 10, '#8a6b4f'); line(g, [[x - 70, y + 40], [x - 70, y - 170]], 12, '#8a6b4f');
  // corp
  line(g, [sh, hip], 64, o.shirt || '#5b7fd6');
  line(g, [hip, kn], 56, o.pants || '#3c4f86');
  line(g, [kn, ank], 40, C.skin);
  line(g, [ank, toe], 24, C.skin);
  // brațul (pe genunchi)
  line(g, [[sh[0] + 6, sh[1] + 30], [x + 60, y - 70], [x + 120, y - 20]], 22, C.skin);
  head(g, sh[0] + 14, sh[1] - 62, 46);
  return { hip, kn, ank, toe, tendon: [kn[0] + 22 * Math.cos(an) + 6, kn[1] + 34], thighMid: [(hip[0] + kn[0]) / 2, y - 6] };
}

// om în picioare, din față (stilizat)
export function standing(g, x, y, o = {}) {
  head(g, x, y - 330, 42, { face: false });
  line(g, [[x, y - 280], [x, y - 60]], 96, o.shirt || '#5b7fd6');
  line(g, [[x - 26, y - 50], [x - 34, y + 190]], 40, o.pants || '#3c4f86');
  line(g, [[x + 26, y - 50], [x + 34, y + 190]], 40, o.pants || '#3c4f86');
  line(g, [[x - 34, y + 190], [x - 34, y + 330]], 32, C.skin); line(g, [[x + 34, y + 190], [x + 34, y + 330]], 32, C.skin);
  line(g, [[x - 34, y + 330], [x - 64, y + 342]], 22, C.skin); line(g, [[x + 34, y + 330], [x + 64, y + 342]], 22, C.skin);
  // brațe: stângul (al nostru) flectat cu palma în sus, dreptul întins
  line(g, [[x - 56, y - 250], [x - 98, y - 120], [x - 30, y - 70]], 28, C.skin);
  line(g, [[x + 56, y - 250], [x + 96, y - 120], [x + 104, y - 10]], 28, C.skin);
  return { elbowL: [x - 98, y - 120], elbowR: [x + 96, y - 120], kneeL: [x - 34, y + 190], kneeR: [x + 34, y + 190], heelL: [x - 34, y + 330], heelR: [x + 34, y + 330] };
}

/* ================= coperta ================= */
export function cover1() {
  const curve = [];
  return {
    home: HOME, anchors: [],
    draw(g, t) {
      bg(g);
      const k = Math.max(0, Math.sin(loopT(t, 3) * Math.PI * 2 - 1)) * 0.9;
      const P = seated(g, 260, 330, k);
      hammer(g, P.tendon[0] + 36, P.tendon[1] + 6, 1.15 - k * 0.3);
      chart(g, 520, 120, 440, 330);
      const base = 400, pts = [[540, base]];
      for (let u = 0; u <= 1; u += 0.02) { const xx = 560 + u * 380; const yy = base - 230 * Math.pow(Math.sin(Math.min(1, u * 2.2) * Math.PI / 2), 1.2) * (u < 0.45 ? 1 : Math.max(0, 1 - (u - 0.45) * 1.9)); pts.push([xx, yy]); }
      trace(g, pts, 1);
      ptxt(g, 'reflexograma achileană', 740, 150, 21, '#22304d');
      txt(g, 'reflexe · semitimpul de relaxare · timpul de reacție', 500, 860, 24, C.hi);
    },
  };
}

/* ================= arcul reflex (animat) ================= */
export function arc() {
  const rec = [190, 760], gang = [520, 190], dh = [640, 236], vh = [668, 386], mus = [[150, 520], [430, 640]];
  const aff = [rec, [300, 690], [420, 470], [470, 260], gang, [590, 210], dh];
  const inter = [dh, [690, 300], vh];
  const eff = [vh, [560, 430], [430, 520], [330, 580]];
  return {
    home: HOME,
    anchors: [[rec[0] - 50, rec[1] + 40], [380, 600], [700, 300], [520, 470], [250, 520], [450, 800]],
    labels: [lbl([150, 860], 'receptor (piele, fus, organ)'), lbl([290, 420], 'cale aferentă'), lbl([800, 150], 'centrul reflex (SNC)'), lbl([610, 520], 'cale eferentă'), lbl([200, 460], 'efector (mușchi, glandă)')],
    draw(g, t, b) {
      bg(g);
      cord(g, 700, 300, 1);
      line(g, aff, 9, C.nerveA, { alpha: dimA(b, 1, 0.6) }); ell(g, gang[0], gang[1], 34, 24, C.nerveA, { ow: 4 });
      line(g, inter, 7, C.inter);
      line(g, eff, 9, C.nerveE, { alpha: dimA(b, 3, 0.6) });
      soma(g, vh[0], vh[1], 18, C.nerveE); soma(g, gang[0], gang[1], 13, C.nerveA);
      const lesion = b.i === 5;
      const pr = b.i < 0 ? loopT(t, 5) * 5 : b.i === 5 ? Math.min(1.4, b.bt / 1.6) : b.i + Math.min(1, b.bt / 2);
      // receptorul: piele cu terminația
      pill(g, rec[0], rec[1] + 20, 200, 46, C.skin, null, { r: 20 });
      dot(g, rec[0], rec[1], 14, C.nerveA, { ow: 4 });
      if (pr < 1.2 && pr > 0) { const s = (t * 3) % 1; dot(g, rec[0] - 60, rec[1] - 40 + s * 10, 9, C.key, { ow: 2 }); arr(g, rec[0] - 70, rec[1] - 70, rec[0] - 20, rec[1] - 14, C.key, 6); }
      if (pr > 1 && pr < 2) comet(g, aff, pr - 1);
      if (lesion) { comet(g, aff, Math.min(0.42, pr * 0.42)); xmark(g, 445, 365, 26, 1); }
      if (!lesion && pr >= 2 && pr < 3) { comet(g, inter, pr - 2, C.hi, 10); ring(g, 700, 300, 120, 100, 0.8); }
      if (!lesion && pr >= 3 && pr < 4) comet(g, eff, pr - 3);
      const sc = lesion ? 0 : clamp((pr - 3.85) * 3) * (pr < 5.6 ? 1 : 1);
      muscle(g, mus[0], mus[1], 90, sc, { glow: !lesion && pr >= 4 && pr < 5.3 ? 0.9 : 0 });
      if (lesion) txt(g, 'arc întrerupt → răspuns abolit', 500, 880, 25, C.bad);
    },
  };
}

/* ================= mono vs polisinaptic (animat) ================= */
export function monoPoly() {
  const L = 250, R = 750;
  const mk = (cx, poly) => {
    const gang = [cx - 120, 250], dh = [cx - 50, 300], vh = [cx + 40, 420];
    const aff = [[cx - 200, 760], [cx - 170, 500], gang, dh];
    const mid = poly ? [dh, [cx - 20, 340], [cx + 20, 360], vh] : [dh, [cx - 10, 360], vh];
    const eff = [vh, [cx + 120, 520], [cx + 150, 700]];
    return { gang, dh, vh, aff, mid, eff };
  };
  const A = mk(L, false), B = mk(R, true);
  const one = (g, t, X, cx, poly, run, ms, lit, strong = false) => {
    panel(g, cx - 235, 60, 470, 860, { stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3 });
    txt(g, poly ? 'polisinaptic' : 'monosinaptic', cx, 110, 28, lit ? C.hi : C.blueL);
    ell(g, cx - 10, 360, 120, 110, C.white, { ow: 4 });
    line(g, X.aff, 8, C.nerveA); line(g, X.mid, 6, poly ? C.inter : C.nerveA); line(g, X.eff, 8, C.nerveE);
    ell(g, X.gang[0], X.gang[1], 26, 18, C.nerveA, { ow: 4 });
    if (poly) { soma(g, cx - 20, 340, 12, C.inter); soma(g, cx + 20, 360, 12, C.inter); }
    soma(g, X.vh[0], X.vh[1], 16, C.nerveE);
    const tot = poly ? 3.4 : 1.6, u = clamp(run / tot);
    const P = [...X.aff, ...X.mid.slice(1), ...X.eff.slice(1)];
    if (run > 0 && u < 1) comet(g, P, u);
    if (strong && poly) { line(g, [X.vh, [cx - 40, 560], [cx - 90, 700]], 7, C.nerveE); muscle(g, [cx - 60, 690], [cx - 150, 830], 50, u >= 1 ? 1 : 0, { glow: u >= 1 ? 0.8 : 0 }); }
    muscle(g, [cx + 100, 700], [cx + 190, 860], strong && !poly ? 74 : 54, u >= 1 ? 1 : 0, { glow: u >= 1 && (strong || run < tot + 1.5) ? 0.8 : 0 });
    timer(g, cx - 90, 840, ms * clamp(run / tot), { w: 190, h: 64, size: 30, label: 'timp reflex' });
  };
  return {
    home: HOME,
    anchors: [[L - 200, 110], [R - 200, 110], [500, 60]],
    draw(g, t, b) {
      bg(g);
      const runA = b.i < 0 ? (t % 6) : b.i === 0 ? b.bt : b.i === 2 ? b.bt : 99;
      const runB = b.i < 0 ? (t % 6) : b.i === 1 ? b.bt : b.i === 2 ? b.bt : 99;
      one(g, t, A, L, false, runA, 1, act(b, 0) || b.i === 2, b.i === 2);
      one(g, t, B, R, true, runB, 10, act(b, 1) || b.i === 2, b.i === 2);
      if (b.i === 2) { txt(g, 'stimul mai puternic:\ncontracție mai puternică', L, 185, 21, C.hi); txt(g, 'stimul mai puternic:\nmai mulți mușchi (iradiere)', R, 185, 21, C.hi); }
    },
  };
}

/* ================= legile lui Pflüger (animat) ================= */
export function pfluger() {
  // broasca spinală atârnată, privită din spate: corp, 2 membre posterioare (coapsă + gambă + laba), 2 anterioare
  const body = [500, 330];
  const legs = {
    RL: [[560, 440], [640, 560], [610, 700], [660, 800]], LL: [[440, 440], [360, 560], [390, 700], [340, 800]],
    RA: [[570, 300], [660, 340], [690, 420]], LA: [[430, 300], [340, 340], [310, 420]],
  };
  const groups = [
    [['RL', 3]],
    [['RL', 1], ['RL', 2], ['RL', 3]],
    [['RL', 1], ['RL', 2], ['RL', 3], ['LL', 1], ['LL', 2], ['LL', 3]],
    [['RL', 1], ['RL', 2], ['RL', 3], ['LL', 1], ['LL', 2], ['LL', 3], ['RA', 1], ['RA', 2]],
    'all',
  ];
  const lvl = ['slab', 'mai puternic', 'și mai puternic', 'foarte puternic', 'extrem de puternic'];
  return {
    home: HOME,
    anchors: [[700, 820], [700, 610], [300, 610], [720, 360], [500, 190]],
    draw(g, t, b) {
      bg(g);
      line(g, [[500, 60], [500, 150]], 4, '#c9ced8');
      const k = b.i < 0 ? Math.floor(loopT(t, 10) * 5) : b.i;
      const G = groups[k];
      const isLit = (n, s) => G === 'all' || G.some(([a, c]) => a === n && c === s);
      for (const n of ['RA', 'LA']) { const P = legs[n]; for (let s = 1; s < P.length; s++) line(g, [P[s - 1], P[s]], 30, isLit(n, s) ? C.muscle : '#7fbf7a'); }
      ell(g, body[0], body[1], 110, 150, G === 'all' ? C.muscle : '#7fbf7a', { ow: 5 });
      // capul (prins de maxilar în cârlig), cu ochii broaștei
      ell(g, 500, 196, 78, 48, G === 'all' ? C.muscle : '#7fbf7a', { ow: 5 });
      for (const ex of [460, 540]) { dot(g, ex, 160, 17, '#7fbf7a', { ow: 4 }); dot(g, ex, 158, 7, OUT, { ow: 0 }); }
      for (const n of ['RL', 'LL']) { const P = legs[n]; for (let s = 1; s < P.length; s++) line(g, [P[s - 1], P[s]], s === 3 ? 26 : 38, isLit(n, s) ? C.muscle : '#7fbf7a'); }
      // stimulul: picătura / pensa pe laba dreaptă
      const pul = 0.6 + 0.4 * Math.sin(t * 6);
      dot(g, 676, 830, 14 + k * 3, C.key, { ow: 3, alpha: pul });
      // bara de intensitate
      panel(g, 860, 120, 70, 700, { r: 18 });
      const hgt = 140 * (k + 1);
      g.save(); g.fillStyle = C.key; g.beginPath(); g.roundRect(872, 808 - hgt, 46, hgt, 12); g.fill(); g.restore();
      txt(g, 'intensitate', 895, 860, 18, C.cream, { w: 700 });
      txt(g, lvl[k], 250, 120, 26, C.hi);
    },
  };
}

/* ================= reflexul miotatic la genunchi (animat) ================= */
export function stretch() {
  return {
    home: HOME,
    anchors: [[470, 610], [420, 330], [790, 300], [610, 830]],
    labels: [lbl([830, 120], 'măduva L2–L4'), lbl([300, 250], 'cvadriceps'), lbl([480, 545], 'tendon rotulian')],
    draw(g, t, b) {
      bg(g);
      const cyc = b.i < 0 ? loopT(t, 6) * 4 : b.i + clamp(b.bt / 3);
      const kick = clamp((cyc - 3.1) * 2.5) * (b.i < 0 ? clamp((4 - cyc) * 4) : 1);
      const P = seated(g, 170, 430, kick, { pants: '#2b3a66' });
      // cvadricepsul peste coapsă
      muscle(g, [P.hip[0] + 10, P.hip[1] - 36], [P.kn[0] - 4, P.kn[1] - 30], 46, kick, { glow: cyc > 3 && cyc < 4 ? 0.8 : 0 });
      spindleMark(g, P.thighMid[0] + 10, P.thighMid[1] - 33, 0.02, cyc > 0 && cyc < 1 ? Math.sin(cyc * Math.PI) : 0);
      // ciocanul
      const hit = cyc < 0.35 ? 1 - cyc / 0.35 : 0;
      hammer(g, P.tendon[0] + 44, P.tendon[1] + 10, 1.25 - 0.5 * (1 - hit));
      // măduva și nervii
      cord(g, 800, 300, 0.75);
      const aff = [[P.thighMid[0] + 20, P.thighMid[1] - 40], [380, 300], [560, 220], [700, 200], [848, 225]];
      const eff = [[869, 366], [740, 420], [520, 380], [P.thighMid[0] + 60, P.thighMid[1] - 50]];
      line(g, aff, 8, C.nerveA); line(g, eff, 8, C.nerveE);
      ell(g, 700, 200, 26, 18, C.nerveA, { ow: 4 });
      line(g, [[848, 225], [869, 366]], 6, C.nerveA, { dash: [10, 8] });
      soma(g, 869, 366, 14, C.nerveE);
      if (cyc > 1 && cyc < 2) comet(g, aff, cyc - 1);
      if (cyc > 2 && cyc < 2.5) { comet(g, [[848, 225], [869, 366]], (cyc - 2) * 2); ring(g, 860, 300, 60, 80, 0.8); }
      if (cyc > 2.5 && cyc < 3.1) comet(g, eff, (cyc - 2.5) / 0.6);
      if (b.i === 2) txt(g, 'o singură sinapsă', 790, 470, 22, C.hi);
    },
  };
}

/* ================= harta reflexelor osteotendinoase (static) ================= */
export function otMap() {
  return {
    home: HOME,
    anchors: [[300, 360], [710, 330], [430, 640], [560, 770], [190, 80]],
    labels: [lbl([210, 300], 'bicipital C5–C6 (plica cotului)', { beats: [0] }), lbl([800, 280], 'tricipital C6–C8 (deasupra olecranului, posterior)', { beats: [1] }), lbl([300, 690], 'rotulian L2–L4', { beats: [2] }), lbl([700, 830], 'achilean L5–S1 (tendonul lui Achile, posterior)', { beats: [3] })],
    draw(g, t, b) {
      bg(g);
      const P = standing(g, 500, 470);
      const pts = [[P.elbowL[0] + 20, P.elbowL[1] + 10], [P.elbowR[0] + 6, P.elbowR[1] - 40], [P.kneeL[0], P.kneeL[1] + 16], [P.heelR[0] + 4, P.heelR[1] - 26]];
      pts.forEach(([x, y], k) => { dot(g, x, y, 13, act(b, k) ? C.hi : '#ffe9a3', { ow: 4, alpha: dimA(b, k, 0.5) }); if (on(b, k)) ring(g, x, y, 36, 36, 0.9); });
      // notația
      const lit = act(b, 4);
      ['0', '+', '++'].forEach((s, k) => pill(g, 330 + k * 170, 80, 140, 60, lit ? C.hi : C.blueL, s, { size: 30, alpha: lit ? 1 : 0.5 }));
    },
  };
}

/* ================= reflexele cutanate abdominale (static) ================= */
export function abdo() {
  return {
    home: HOME,
    anchors: [[230, 180], [300, 470], [612, 720]],
    labels: [lbl([720, 300], 'superior Th7–8'), lbl([720, 470], 'mijlociu Th9–10'), lbl([720, 640], 'inferior Th11–12')],
    draw(g, t, b) {
      bg(g);
      g.save(); g.beginPath(); g.moveTo(330, 140); g.quadraticCurveTo(300, 470, 340, 800); g.lineTo(660, 800); g.quadraticCurveTo(700, 470, 670, 140); g.closePath(); g.fillStyle = C.skin; g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); g.restore();
      g.save(); g.strokeStyle = C.skinS; g.lineWidth = 5; g.beginPath(); g.moveTo(340, 230); g.quadraticCurveTo(500, 330, 660, 230); g.stroke(); g.beginPath(); g.moveTo(350, 700); g.lineTo(480, 790); g.moveTo(650, 700); g.lineTo(520, 790); g.stroke(); g.restore();
      dot(g, 500, 480, 10, C.skinS, { ow: 3 });
      const lines = [[[400, 290], [460, 330]], [[390, 470], [460, 470]], [[400, 660], [460, 700]]];
      const lineR = [[[600, 290], [540, 330]], [[610, 470], [540, 470]], [[600, 660], [540, 700]]];
      const p = b.i === 1 ? clamp(b.bt / 2) : b.i < 0 ? loopT(t, 3) : 1;
      lines.forEach((L, k) => { line(g, [L[0], [lerp(L[0][0], L[1][0], p), lerp(L[0][1], L[1][1], p)]], 6, C.key, { alpha: act(b, 1) || act(b, 0) ? 1 : 0.4 }); line(g, [lineR[k][0], [lerp(lineR[k][0][0], lineR[k][1][0], p), lerp(lineR[k][0][1], lineR[k][1][1], p)]], 6, C.key, { alpha: act(b, 1) || act(b, 0) ? 1 : 0.4 }); });
      if (act(b, 2)) { panel(g, 640, 730, 330, 130, { stroke: on(b, 2) ? C.bad : C.panelS, lw: on(b, 2) ? 5 : 3 }); txt(g, 'abolite: polinevrite,\nradiculite, poliomielită', 805, 795, 20, C.bad); }
      txt(g, 'decubit dorsal · semiflexie · ac', 500, 90, 22, C.hi, { alpha: dimA(b, 0, 0.45) });
    },
  };
}

/* ================= reflexul plantar și Babinski (animat) ================= */
export function plantar() {
  const foot = (g, x, y, mode, p, lit) => {
    // laba piciorului din profil (degetele spre dreapta)
    g.save(); g.beginPath(); g.moveTo(x - 160, y - 150); g.lineTo(x - 90, y - 150); g.lineTo(x - 80, y - 40); g.quadraticCurveTo(x + 40, y - 30, x + 120, y + 10); g.lineTo(x + 120, y + 50); g.lineTo(x - 170, y + 50); g.quadraticCurveTo(x - 190, y, x - 160, y - 150); g.closePath();
    g.fillStyle = C.skin; g.fill(); g.strokeStyle = lit ? C.hi : OUT; g.lineWidth = 6; g.stroke(); g.restore();
    // halucele
    const ang = mode === 'B' ? -0.9 * p : 0.55 * p;
    line(g, [[x + 120, y + 30], [x + 120 + 70 * Math.cos(ang), y + 30 + 70 * Math.sin(ang)]], 34, C.skin);
    // celelalte degete (în spate), în evantai la Babinski
    for (let k = 0; k < 3; k++) { const a2 = mode === 'B' ? (-0.2 + k * 0.35) * p : 0.6 * p; g.save(); g.globalAlpha = 0.85; line(g, [[x + 100, y + 40 - k * 4], [x + 100 + 52 * Math.cos(a2), y + 40 - k * 4 + 52 * Math.sin(a2)]], 18, '#e8b791'); g.restore(); }
    // stimularea: acul pe marginea externă a plantei, de la călcâi spre degete
    const s = clamp(p * 1.4);
    line(g, [[x - 160, y + 62], [lerp(x - 160, x + 90, s), y + 62]], 6, C.key);
    if (s < 1) dot(g, lerp(x - 160, x + 90, s), y + 62, 9, C.key, { ow: 3 });
  };
  return {
    home: HOME,
    anchors: [[160, 230], [160, 640], [800, 560], [190, 880]],
    draw(g, t, b) {
      bg(g);
      const pa = b.i < 0 ? loopT(t, 4) : b.i === 0 ? clamp(b.bt / 2.5) : 1;
      const pb = b.i < 0 ? loopT(t, 4) : b.i === 1 ? clamp(b.bt / 2.5) : b.i > 1 ? 1 : 0;
      txt(g, 'normal: flexia plantară a degetelor', 500, 80, 24, act(b, 0) ? C.ok : C.dim);
      foot(g, 520, 280, 'N', pa, on(b, 0));
      txt(g, 'semnul Babinski: extensia halucelui + evantai', 500, 500, 24, act(b, 1) ? C.bad : C.dim);
      foot(g, 520, 700, 'B', pb, on(b, 1));
      if (act(b, 2)) { pill(g, 800, 620, 280, 60, C.ok, 'fiziologic < 2 ani', { size: 21 }); }
      if (act(b, 3)) { pill(g, 500, 880, 520, 62, C.bad, 'după 2 ani: leziune piramidală', { size: 22 }); }
    },
  };
}

/* ================= calea piramidală și leziunea ei (static) ================= */
export function pyramid() {
  const path = [[330, 140], [410, 260], [455, 335], [492, 470], [588, 560], [588, 760]];
  return {
    home: HOME,
    anchors: [[430, 330], [612, 640], [612, 790]],
    labels: [lbl([330, 70], 'cortexul motor'), lbl([690, 480], 'decusația (bulb): trece pe partea opusă'), lbl([420, 760], 'motoneuronul (cornul anterior)')],
    draw(g, t, b) {
      bg(g);
      // creierul (secțiune frontală simplificată)
      ell(g, 420, 210, 260, 150, '#f1c7d6', { ow: 5 });
      g.save(); g.strokeStyle = '#c9879e'; g.lineWidth = 4; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(250 + k * 65, 140 + (k % 2) * 30, 34, 3.3, 6.0); g.stroke(); } g.restore();
      // trunchi + măduvă
      line(g, [[480, 330], [520, 480], [560, 520], [560, 880]], 70, '#efe2f7');
      dashed(g, 480, 330, 520, 480, '#9a86b8', 3); dashed(g, 520, 480, 560, 520, '#9a86b8', 3); dashed(g, 560, 520, 560, 880, '#9a86b8', 3);
      line(g, path, 10, C.nerveE);
      soma(g, 330, 140, 18, C.nerveE);
      soma(g, 588, 770, 16, C.nerveE);
      line(g, [[588, 770], [700, 820], [760, 820]], 9, C.nerveE);
      // leziunea
      { xmark(g, 420, 280, 30, 1); txt(g, 'AVC · scleroză multiplă', 220, 360, 22, C.bad); }
      // consecințele
      const ra = b.i < 0 || b.i >= 1;
      panel(g, 640, 640, 300, 120, { stroke: on(b, 1) ? C.hi : C.panelS, lw: on(b, 1) ? 5 : 3, alpha: ra ? 1 : 0.35 });
      txt(g, 'reflexe exagerate (++)', 790, 700, 22, C.hi, { alpha: ra ? 1 : 0.35 });
      const bb = b.i < 0 || b.i >= 2;
      panel(g, 640, 790, 300, 120, { stroke: on(b, 2) ? C.hi : C.panelS, lw: on(b, 2) ? 5 : 3, alpha: bb ? 1 : 0.35 });
      txt(g, 'semnul Babinski', 790, 850, 24, C.bad, { alpha: bb ? 1 : 0.35 });
      if (on(b, 1)) { const u = loopT(t, 2.5); comet(g, path, u); }
    },
  };
}

/* ================= reflexograful: poziția pacientului (static) ================= */
export function raSetup() {
  return {
    home: HOME,
    anchors: [[690, 330], [250, 160], [840, 690]],
    labels: [lbl([760, 860], 'fotocelula / zona de înregistrare'), lbl([170, 600], 'în genunchi pe scaun')],
    draw(g, t, b) {
      bg(g);
      // scaunul
      line(g, [[150, 520], [520, 520]], 16, '#8a6b4f'); line(g, [[170, 520], [170, 760]], 12, '#8a6b4f'); line(g, [[500, 520], [500, 760]], 12, '#8a6b4f'); line(g, [[150, 520], [150, 200]], 14, '#8a6b4f');
      // pacientul în genunchi, privit din lateral (fața spre stânga, la spătar)
      head(g, 300, 150, 44, { face: false });
      line(g, [[300, 200], [330, 430]], 70, '#5b7fd6');
      line(g, [[300, 260], [200, 300], [160, 270]], 22, C.skin); // mâinile pe spătar
      line(g, [[330, 440], [360, 500]], 56, '#3c4f86');
      line(g, [[350, 500], [560, 505]], 44, C.skin);  // gamba pe scaun
      line(g, [[560, 505], [600, 590]], 24, C.skin);  // laba atârnă liber
      // tendonul lui Achile + ciocanul
      const hitp = b.i < 0 || on(b, 2) ? Math.max(0, Math.sin(t * 2.4)) : 0;
      { const pv = [730, 310], a0 = Math.atan2(170, -175), a = a0 - 0.55 * (1 - hitp), Lh = 235, hx = pv[0] + Math.cos(a) * Lh, hy = pv[1] + Math.sin(a) * Lh; line(g, [pv, [hx, hy]], 10, '#c9ced8'); g.save(); g.translate(hx, hy); g.rotate(a + Math.PI / 2); pill(g, 0, 0, 64, 30, '#ff8a5c', null, { r: 12 }); g.restore(); dot(g, pv[0], pv[1], 16, C.skin, { ow: 4 }); }
      // reflexograful sub plante
      pill(g, 640, 740, 300, 90, '#2a3550', null, { r: 18 });
      g.save(); g.fillStyle = 'rgba(255,227,110,.35)'; g.beginPath(); g.moveTo(560, 700); g.lineTo(720, 700); g.lineTo(650, 600); g.lineTo(590, 600); g.closePath(); g.fill(); g.restore();
      txt(g, 'reflexograf', 640, 740, 22, C.cream);
      if (act(b, 1)) txt(g, 'trunchi drept · plantele relaxate', 300, 880, 22, C.hi);
    },
  };
}

/* ================= reflexograma: traseul S–N–C–R–A (animat) ================= */
const RA = (() => {
  // traseu monofazic: S la x=140, N scurt, C urcă până la V, R coboară, A oscilații
  const P = [[90, 640], [140, 640], [146, 600], [152, 660], [160, 640], [215, 640]];
  for (let u = 0; u <= 1; u += 0.05) P.push([215 + u * 155, 640 - 380 * Math.sin(u * Math.PI / 2) ** 1.4]);
  for (let u = 0.05; u <= 1; u += 0.05) P.push([370 + u * 330, 260 + 380 * (1 - Math.cos(u * Math.PI)) / 2]);
  for (let k = 1; k <= 30; k++) { const x = 700 + k * 7; P.push([x, 640 + Math.sin(k * 1.3) * 26 * Math.exp(-k / 12)]); }
  P.push([930, 640]);
  return P;
})();
const raIdx = (x) => RA.findIndex((p) => p[0] >= x);
export function raTrace() {
  const seg = [[0, raIdx(146)], [raIdx(146), raIdx(215)], [raIdx(215), raIdx(370)], [raIdx(370), raIdx(700)], [raIdx(700), RA.length]];
  return {
    home: HOME,
    anchors: [[90, 560], [180, 590], [290, 420], [560, 420], [790, 720]],
    labels: [lbl([140, 740], 'S'), lbl([185, 690], 'N'), lbl([250, 330], 'C'), lbl([600, 330], 'R'), lbl([800, 600], 'A')],
    draw(g, t, b) {
      bg(g);
      chart(g, 60, 150, 880, 640);
      line(g, [[80, 640], [920, 640]], 2, '#8090b0', { noOut: true });
      let n;
      if (b.i < 0) n = Math.floor(RA.length * clamp(loopT(t, 6) * 1.2));
      else { const s = seg[Math.min(b.i, 4)]; n = Math.floor(lerp(s[0], s[1], clamp(b.bt / 2.2))); }
      trace(g, RA.slice(0, Math.max(2, n)), 1);
      const hl = (k) => (on(b, k) ? C.key : '#22304d');
      ptxt(g, 'percuție', 140, 680, 17, hl(0)); dashed(g, 140, 640, 140, 260, '#c0392b', 2, on(b, 0) ? 1 : 0.4);
      ptxt(g, 'monofazic (fotocelulă)', 600, 190, 20, '#22304d');
      txt(g, 'timp →', 860, 830, 20, C.cream, { w: 700 });
    },
  };
}

/* ================= semitimpul de relaxare: construcția geometrică (animat) ================= */
export function halfT() {
  const V = [370, 260], O = [370, 640], M = [370, 450];
  // Q = punctul de pe panta descendentă la înălțimea lui M
  let Q = RA[raIdx(371)];
  for (let i = raIdx(371); i < raIdx(700); i++) if (RA[i][1] >= 450) { Q = RA[i]; break; }
  const Pp = [Q[0], 640], S = [140, 640];
  return {
    home: HOME,
    anchors: [[330, 260], [330, 450], [Q[0] + 40, 440], [Q[0] + 40, 600], [140, 760], null],
    labels: [lbl([V[0], 225], 'V'), lbl([O[0] - 22, 670], 'O'), lbl([M[0] - 30, M[1]], 'M'), lbl([Q[0] + 30, Q[1] - 30], 'Q'), lbl([Pp[0], 670], 'P'), lbl([S[0], 670], 'S')],
    draw(g, t, b) {
      bg(g);
      chart(g, 60, 150, 880, 640);
      line(g, [[80, 640], [920, 640]], 2, '#8090b0', { noOut: true });
      trace(g, RA, 1, '#6d7fa8', 4);
      const s = (k) => (b.i < 0 ? clamp(loopT(t, 9) * 5 - k) : b.i > k ? 1 : b.i === k ? clamp(b.bt / 1.8) : 0);
      const red = '#c0392b';
      if (s(0) > 0) { dashed(g, V[0], V[1], V[0], lerp(V[1], O[1], s(0)), red, 4); dot(g, V[0], V[1], 9, C.key, { ow: 2 }); }
      if (s(1) > 0) dot(g, M[0], M[1], 9 * s(1), C.key, { ow: 2 });
      if (s(2) > 0) dashed(g, M[0], M[1], lerp(M[0], Q[0], s(2)), M[1], red, 4);
      if (s(2) >= 1) dot(g, Q[0], Q[1], 9, C.key, { ow: 2 });
      if (s(3) > 0) dashed(g, Q[0], Q[1], Q[0], lerp(Q[1], 640, s(3)), red, 4);
      if (s(4) > 0) { line(g, [S, [lerp(S[0], Pp[0], s(4)), 640]], 9, C.hi); txt(g, 'T = SP', (S[0] + Pp[0]) / 2, 720, 28, C.hi, { alpha: s(4) }); }
    },
  };
}

/* ================= tiroida: semitimpul scurtat / alungit (animat) ================= */
export function thyro() {
  const curve = (sx) => { const P = [[90, 640], [140, 640], [215, 640]]; for (let u = 0; u <= 1; u += 0.05) P.push([215 + u * 155 * sx, 640 - 330 * Math.sin(u * Math.PI / 2) ** 1.4]); for (let u = 0.05; u <= 1; u += 0.05) P.push([215 + 155 * sx + u * 330 * sx, 310 + 330 * (1 - Math.cos(u * Math.PI)) / 2]); P.push([930, 640]); return P; };
  const N = curve(1), Hy = curve(0.7), Ho = curve(1.45);
  const tx = (sx) => 215 + 155 * sx + 330 * sx / 3; // aproximarea punctului P pentru afișare
  return {
    home: HOME,
    anchors: [[480, 300], [300, 300], [800, 300], [500, 120]],
    draw(g, t, b) {
      bg(g);
      chart(g, 60, 150, 880, 640);
      line(g, [[80, 640], [920, 640]], 2, '#8090b0', { noOut: true });
      const u = (k) => (b.i < 0 ? 1 : b.i === k ? clamp(b.bt / 2.5) : b.i > k ? 1 : 0);
      trace(g, N, b.i < 0 ? 1 : Math.max(u(0), b.i >= 1 ? 1 : 0), '#1d3b8f', 6);
      if (b.i < 0 || b.i >= 1) trace(g, Hy, u(1), '#c0392b', 6);
      if (b.i < 0 || b.i >= 2) trace(g, Ho, u(2), '#7a3fbf', 6);
      ptxt(g, 'normal', tx(1) + 40, 380, 22, '#1d3b8f');
      if (b.i < 0 || b.i >= 1) ptxt(g, 'hipertiroidie: scurtat', 330, 240, 22, '#c0392b');
      if (b.i < 0 || b.i >= 2) ptxt(g, 'hipotiroidie: alungit', 760, 240, 22, '#7a3fbf');
      if (act(b, 3)) txt(g, 'hormonii tiroidieni → durata contracției și a relaxării', 500, 905, 22, C.hi);
      if (act(b, 0)) { pill(g, 300, 838, 360, 56, C.blueL, '< 40 ani: 260–340 ms', { size: 20, alpha: on(b, 3) ? 0.3 : 1 }); pill(g, 700, 838, 360, 56, C.blueL, '> 40 ani: 280–360 ms', { size: 20, alpha: on(b, 3) ? 0.3 : 1 }); }
    },
  };
}

/* ================= timpul de reacție: suma etapelor (animat) ================= */
export function rtChain() {
  const eye = [170, 300], ctxS = [470, 170], ctxM = [600, 170], hand = [830, 700];
  const P1 = [eye, [300, 230], ctxS], P2 = [ctxM, [700, 330], [760, 520], hand];
  const parts = [80, 20, 60, 20, 20];
  return {
    home: HOME,
    anchors: [[110, 300], [300, 190], [530, 100], [740, 440], [860, 790]],
    draw(g, t, b) {
      bg(g);
      // stimulul (bec)
      const pr = b.i < 0 ? loopT(t, 7) * 5 : b.i + clamp(b.bt / 2.4);
      dot(g, 80, 160, 36, pr < 1.1 ? C.hi : '#6b6a52', { ow: 5 }); line(g, [[80, 196], [80, 230]], 14, '#9aa3b5');
      // ochiul
      ell(g, eye[0], eye[1], 52, 38, '#ffffff', { ow: 5 }); dot(g, eye[0] + 14, eye[1], 17, '#3b6fd6', { ow: 3 }); dot(g, eye[0] + 18, eye[1], 8, OUT, { ow: 0 });
      if (pr < 1) arr(g, 110, 190, 140, 260, C.hi, 6, 1);
      // creierul
      ell(g, 540, 190, 170, 110, '#f1c7d6', { ow: 5 });
      ell(g, ctxS[0], ctxS[1], 40, 28, act(b, 2) ? C.hi : '#e5a9c0', { ow: 3 }); ell(g, ctxM[0], ctxM[1], 40, 28, act(b, 2) ? C.hi : '#e5a9c0', { ow: 3 });
      line(g, P1, 8, C.nerveA); line(g, P2, 8, C.nerveE);
      line(g, [ctxS, ctxM], 6, C.inter, { dash: [10, 8] });
      // mâna pe buton
      pill(g, hand[0], hand[1] + 70, 170, 60, '#2a3550', null, { r: 16 });
      const press = clamp((pr - 4) * 3);
      dot(g, hand[0], hand[1] + 50, 26, press > 0.5 ? C.key : '#c04a4a', { ow: 4 });
      line(g, [[hand[0] + 90, hand[1] - 60], [hand[0] + 10, hand[1] + 20 + press * 8]], 34, C.skin);
      if (pr > 1 && pr < 2) comet(g, P1, pr - 1);
      if (pr > 2 && pr < 3) { comet(g, [ctxS, ctxM], pr - 2, C.hi, 9); ring(g, 535, 170, 120, 50, 0.8); }
      if (pr > 3 && pr < 4) comet(g, P2, pr - 3);
      // cronometrul însumează
      let ms = 0; parts.forEach((p, k) => { ms += p * clamp(pr - k); });
      timer(g, 300, 820, ms, { label: 'timpul de reacție (exemplu)', w: 240 });
      txt(g, 'percepție + aferent + latență corticală + motor + execuție', 560, 900, 19, C.cream, { w: 700 });
    },
  };
}

/* ================= metodele de măsurare (static, cu zoom pe o parte) ================= */
export function rtLab({ spec }) {
  const side = (spec.sceneOpts || {}).side || 'L';
  const anc = side === 'L' ? [[90, 200], [90, 360], [90, 520], [90, 680]] : [[540, 200], [540, 360], [540, 520], [540, 680]];
  return {
    home: HOME,
    anchors: anc,
    draw(g, t, b) {
      bg(g);
      const aL = side === 'L' ? 1 : 0.35, aR = side === 'R' ? 1 : 0.35;
      // cronomatul
      panel(g, 40, 60, 430, 830, { alpha: aL, stroke: side === 'L' ? C.hi : C.panelS, lw: side === 'L' ? 5 : 3 });
      txt(g, 'stimul vizual · cronomat', 255, 110, 24, C.hi, { alpha: aL });
      g.save(); g.globalAlpha = aL;
      pill(g, 255, 330, 300, 150, '#1a2333', null, { r: 20 });
      txt(g, '0 213', 255, 330, 64, '#ff5d5d', { stroke: false });
      pill(g, 170, 520, 120, 70, '#3a4660', 'start', { size: 20, col: '#fff' }); txt(g, '(examinator,\nbuton ascuns)', 170, 600, 15, C.cream, { w: 600 });
      dot(g, 340, 520, 36, '#d83c3c', { ow: 5 }); txt(g, 'stop\n(subiectul)', 340, 600, 15, C.cream, { w: 600 });
      txt(g, '10 × dominant\n10 × nedominant\n10 × cu muzică\nbărbați vs femei', 255, 760, 20, C.cream, { w: 700 });
      g.restore();
      // BIOPAC
      panel(g, 500, 60, 460, 830, { alpha: aR, stroke: side === 'R' ? C.hi : C.panelS, lw: side === 'R' ? 5 : 3 });
      txt(g, 'stimul auditiv · BIOPAC', 730, 110, 24, C.hi, { alpha: aR });
      g.save(); g.globalAlpha = aR;
      chart(g, 530, 170, 400, 300, { grid: 25 });
      const marks = [600, 720, 840];
      marks.forEach((m) => { dashed(g, m, 190, m, 450, '#c0392b', 2); });
      const P = [[540, 400]]; marks.forEach((m) => { P.push([m + 22, 400], [m + 26, 260], [m + 40, 260], [m + 44, 400]); }); P.push([920, 400]);
      trace(g, P, 1);
      line(g, [[600, 440], [622, 440]], 5, C.key, { noOut: true }); ptxt(g, 'ΔT', 611, 458, 17, '#c0392b');
      ptxt(g, 'marker = clacment · deflexiune = apăsare', 730, 205, 15, '#22304d');
      txt(g, '13A: intervale neregulate (2–5 s)\n13B: intervale regulate\nexersare: 13B de 3 ori\ncontrabalansare: ordinea inversată', 730, 700, 19, C.cream, { w: 700 });
      g.restore();
    },
  };
}

/* ================= linearul care cade (animat) ================= */
export function ruler() {
  return {
    home: HOME,
    anchors: [[250, 150], [250, 560], [470, 180], [470, 450]],
    draw(g, t, b) {
      bg(g);
      const fall = b.i < 0 ? clamp((loopT(t, 4) - 0.25) * 3) : b.i === 1 ? clamp(b.bt / 1.4) : b.i > 1 ? 1 : 0;
      const d = 15 * fall * fall; // cm parcurși (accelerat)
      const px = 22; // pixeli pe cm
      const y0 = 140 + d * px;
      // linearul
      g.save(); g.fillStyle = '#ffe9a3'; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.roundRect(220, y0 - 20, 70, 680, 8); g.fill(); g.stroke();
      g.fillStyle = OUT; g.font = '700 15px Inter'; g.textAlign = 'left';
      for (let c = 0; c <= 30; c++) { const yy = y0 + 640 - c * px; g.fillRect(220, yy, c % 5 ? 14 : 26, 2); if (c % 5 === 0) g.fillText(String(c), 252, yy + 5); }
      g.restore();
      // mâna celui care prinde (police + arătător la cifra 0)
      const yh = 140 + 640;
      line(g, [[120, yh - 20], [205, yh - 20]], 26, C.skin); line(g, [[120, yh + 20], [205, yh + 20]], 26, C.skin);
      if (fall >= 1) ring(g, 255, yh, 70, 40, 0.9);
      // mâna care ține sus
      line(g, [[380, 100], [300, 120 + (fall > 0 ? -30 : 0)]], 30, C.skin);
      // formula și calculul
      panel(g, 440, 150, 520, 230, { stroke: on(b, 2) ? C.hi : C.panelS, lw: on(b, 2) ? 5 : 3, alpha: act(b, 2) ? 1 : 0.45 });
      txt(g, 'd = ½ g t²   →   t = √(2d / g)', 700, 210, 27, C.hi, { alpha: act(b, 2) ? 1 : 0.45 });
      txt(g, 'd = 15 cm = 0,15 m\nt = √(0,30 / 9,81) ≈ 0,175 s = 175 ms', 700, 300, 21, C.cream, { w: 700, alpha: act(b, 2) ? 1 : 0.45 });
      // tabelul de referință
      const R = [['excelent', '< 7,5 cm', '< 124 ms'], ['peste medie', '7,5–15,9', '124–180'], ['medie', '15,9–20,4', '180–204'], ['sub medie', '20,4–28', '204–238'], ['slab', '> 28 cm', '> 238 ms']];
      panel(g, 440, 420, 520, 430, { stroke: on(b, 3) ? C.hi : C.panelS, lw: on(b, 3) ? 5 : 3, alpha: act(b, 3) ? 1 : 0.45 });
      txt(g, 'referință 16–19 ani', 700, 460, 22, C.hi, { alpha: act(b, 3) ? 1 : 0.45 });
      R.forEach((r, k) => { const y = 520 + k * 66, hit = k === 1; r.forEach((c, j) => txt(g, c, 520 + j * 170, y, 19, hit && act(b, 3) ? C.hi : C.cream, { w: 700, alpha: act(b, 3) ? 1 : 0.45 })); });
      txt(g, `${d.toFixed(1).replace('.', ',')} cm`, 120, 690, 24, C.hi);
    },
  };
}

/* ================= coperta-recapitulare: harta reflexelor ================= */
export function recapMap() {
  return {
    home: HOME, anchors: [],
    draw(g, t) {
      bg(g);
      const P = standing(g, 280, 470);
      const pts = [[P.elbowL[0] + 20, P.elbowL[1] + 10, 'bicipital C5–C6'], [P.elbowR[0] + 6, P.elbowR[1] - 40, 'tricipital C6–C8'], [P.kneeL[0], P.kneeL[1] + 16, 'rotulian L2–L4'], [P.heelR[0] + 4, P.heelR[1] - 26, 'achilean L5–S1']];
      pts.forEach(([x, y]) => dot(g, x, y, 12, C.hi, { ow: 4 }));
      const lab = [['bicipital', 'C5–C6'], ['tricipital', 'C6–C8'], ['rotulian', 'L2–L4'], ['achilean', 'L5–S1'], ['abdominale', 'Th7–8 · Th9–10 · Th11–12'], ['plantar', 'L5–S1 · Babinski > 2 ani = patologic']];
      lab.forEach(([a, c], k) => { pill(g, 720, 110 + k * 80, 470, 62, k < 4 ? C.blueL : k === 4 ? '#c7b6ff' : '#ffb3bd', null, { r: 18 }); txt(g, a, 510, 110 + k * 80, 20, OUT, { stroke: false, align: 'left' }); txt(g, c, 940, 110 + k * 80, 18, OUT, { stroke: false, align: 'right', w: 700 }); });
      panel(g, 490, 600, 470, 290, {});
      txt(g, 'mono: < 1–2 ms, nu iradiază\npoli: 8–12 ms, iradiază\nT (semitimp): 260–340 ms (< 40 ani)\n280–360 ms (> 40 ani)\nhiper ↓ · hipo ↑', 725, 745, 20, C.cream, { w: 700 });
    },
  };
}
