// Scene Fiziologie LP 2 (Modulul 2), partea 1: globul ocular, formarea imaginii, viciile de refracție, cataracta + figurile stațiilor lor.
// Convenția de culori a deck-ului: lumina = galben · corneea, cristalinul, lentilele = albastru · irisul = violet · retina = portocaliu-piersică · foveea = portocaliu · nervul optic = alb, pata oarbă = negru ·
// focarul greșit = roz · focarul pe retină, corectat = verde · obiectul și imaginea lui = alb.
import { HOME, C, OUT, INK, panel, txt, pill, timer, dot, ell, arr, ring, line, chart, trace, dashed, ptxt, st, on, act, dimA, T, clamp, lerp, ease, lbl } from './zk.js';

export const LUM = '#FFD600', RET = '#FF9A6B', IRIS = '#B14DFF', VIT = '#06222E';
const LENTILA = 'rgba(0,183,255,.62)', CORNEE = 'rgba(0,183,255,.35)';
const A06 = (b, k) => dimA(b, k, 0.6);
const seg = (g, p, q, col = LUM, w = 5) => line(g, [p, q], w, col, { noOut: true });

/* ================= globul ocular în secțiune (lumina vine din stânga) ================= */
export function eye(g, o = {}) {
  const cx = o.cx ?? 540, cy = o.cy ?? 480, R = o.R ?? 300, s = R / 300;
  ell(g, cx, cy, R, R, '#FFFFFF', { ow: 0 });                       // sclerotica
  ell(g, cx, cy, R - 16 * s, R - 16 * s, '#7A4B2E', { ow: 0 });      // coroida
  ell(g, cx, cy, R - 28 * s, R - 28 * s, RET, { ow: 0 });            // retina
  ell(g, cx, cy, R - 42 * s, R - 42 * s, VIT, { ow: 0 });            // vitrosul
  // deschiderea din față: corneea bombată + camera anterioară
  const ix = cx - 240 * s, ap = 168 * s;
  g.save(); g.beginPath(); g.moveTo(ix - 8 * s, cy - ap); g.quadraticCurveTo(cx - 440 * s, cy, ix - 8 * s, cy + ap); g.closePath(); g.fillStyle = '#000000'; g.fill(); g.fillStyle = o.camera || 'rgba(0,183,255,.20)'; g.fill();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 22 * s; g.beginPath(); g.moveTo(ix - 8 * s, cy - ap); g.quadraticCurveTo(cx - 440 * s, cy, ix - 8 * s, cy + ap); g.stroke();
  g.strokeStyle = '#00B7FF'; g.lineWidth = 13 * s; g.stroke(); g.restore();
  ell(g, cx - 262 * s, cy, 26 * s, 150 * s, '#000000', { ow: 0 });    // golul de la nivelul irisului
  const pu = (o.pupil ?? 52) * s;
  line(g, [[ix, cy - ap + 10 * s], [ix, cy - pu]], 15 * s, IRIS); line(g, [[ix, cy + pu], [ix, cy + ap - 10 * s]], 15 * s, IRIS);
  ell(g, ix + 46 * s, cy, 34 * s, 92 * s, '#00415C', { ow: 0 }); ell(g, ix + 46 * s, cy, 34 * s, 92 * s, LENTILA, { ow: 5 * s });
  // nervul optic (iese în spate, sub axul optic) + fovea
  const a = 0.42, nx = cx + Math.cos(a) * (R - 20 * s), ny = cy + Math.sin(a) * (R - 20 * s);
  line(g, [[nx, ny], [nx + 120 * s, ny + 54 * s]], 44 * s, '#FFFFFF'); dot(g, nx - 8 * s, ny - 4 * s, 19 * s, '#000000', { ow: 4 });
  const fx = cx + R - 40 * s; ell(g, fx, cy, 10 * s, 24 * s, C.orange, { ow: 3 * s });
  return { cx, cy, R, s, ix, lx: ix + 46 * s, fx, disc: [nx - 8 * s, ny - 4 * s] };
}

export function cover2() {
  return {
    home: HOME, anchors: [],
    draw(g) {
      const E = eye(g, { cx: 540, cy: 370, R: 215 });
      [-62, 0, 62].forEach((d) => { seg(g, [60, 370 + d], [E.lx, 370 + d]); seg(g, [E.lx, 370 + d], [E.fx, 370]); });
      dot(g, E.fx, 370, 11, C.green, { ow: 3 });
      chart(g, 90, 650, 820, 210);
      const Q = []; for (let x = 0; x <= 780; x += 3) { const p = (x / 98) % 4, k = Math.floor(p); Q.push([110 + x, 755 - [0, 62, 0, -62][k]]); }
      trace(g, Q, 1, C.ink, 5);
    },
  };
}

export function eyeFoto() {
  return {
    home: HOME,
    anchors: [[186, 480], [300, 262], [346, 640], [560, 330], [838, 330]],
    labels: [lbl([120, 330], 'corneea'), lbl([210, 215], 'irisul'), lbl([250, 700], 'cristalinul'), lbl([110, 620], 'umoarea apoasă'), lbl([600, 480], 'corpul vitros'), lbl([890, 220], 'retina'), lbl([880, 790], 'nervul optic')],
    draw(g, t, b) {
      const E = eye(g, {});
      if (on(b, 0)) ring(g, 240, 480, 40, 170, 0.9); if (on(b, 1)) ring(g, E.ix, 480, 34, 178, 0.9); if (on(b, 2)) ring(g, E.lx, 480, 52, 112, 0.9);
      if (on(b, 3)) { ring(g, 258, 480, 38, 130, 0.9); ring(g, 590, 480, 190, 200, 0.9); }
      if (on(b, 4)) ring(g, 800, 480, 60, 240, 0.9);
      line(g, [[160, 600], [255, 545]], 3, C.cream, { noOut: true }); line(g, [[290, 680], [335, 580]], 3, C.cream, { noOut: true });
    },
  };
}

export function eyeRetina() {
  return {
    home: HOME,
    anchors: [[330, 742], [700, 742], [838, 300], [800, 560]],
    labels: [lbl([600, 250], 'fovea centrală'), lbl([560, 570], 'pata oarbă'), lbl([900, 620], 'nervul optic')],
    draw(g, t, b) {
      const E = eye(g, { cx: 560, cy: 370, R: 260 });
      line(g, [[640, 280], [E.fx - 12, 355]], 3, C.cream, { noOut: true }); line(g, [[620, 555], [E.disc[0] - 22, E.disc[1] + 6]], 3, C.cream, { noOut: true });
      if (on(b, 2)) ring(g, E.fx, 370, 34, 46, 0.9); if (on(b, 3)) ring(g, E.disc[0], E.disc[1], 40, 40, 0.9);
      const a0 = A06(b, 0), a1 = A06(b, 1);
      panel(g, 60, 700, 440, 195, { stroke: on(b, 0) ? C.hi : C.panelS, lw: on(b, 0) ? 5 : 3, alpha: a0 }); panel(g, 520, 700, 420, 195, { stroke: on(b, 1) ? C.hi : C.panelS, lw: on(b, 1) ? 5 : 3, alpha: a1 });
      g.save(); g.globalAlpha *= a0; ['#FF4D4D', '#00E676', '#2F7BFF'].forEach((c, k) => { const x = 180 + k * 100; g.fillStyle = c; g.strokeStyle = OUT; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x, 725); g.lineTo(x + 26, 825); g.lineTo(x - 26, 825); g.closePath(); g.fill(); g.stroke(); }); g.restore();
      txt(g, 'conuri', 280, 862, 25, C.cream, { alpha: a0 });
      g.save(); g.globalAlpha *= a1; for (let k = 0; k < 6; k++) line(g, [[600 + k * 52, 735], [600 + k * 52, 820]], 16, '#BDBDBD'); g.restore();
      txt(g, 'bastonașe', 730, 862, 25, C.cream, { alpha: a1 });
    },
  };
}

/* ================= reflexul pupilar, recuperarea, persistența ================= */
export function pupil() {
  return {
    home: HOME,
    anchors: [[95, 300], [500, 330], [92, 642], [632, 642]],
    draw(g, t, b) {
      const sh = b.i === 0 ? ease(clamp((b.bt - 1.2) / 1.2)) : 1, beam = b.i === 0 ? clamp(b.bt / 0.8) : 1;
      const lit = b.i <= 1, rL = lit ? lerp(62, 26, sh) : 26, rR = lit ? lerp(62, 31, sh) : 31;
      [[270, rL], [730, rR]].forEach(([x, r]) => { ell(g, x, 330, 175, 105, '#FFFFFF', { ow: 0 }); dot(g, x, 330, 88, IRIS, { ow: 4 }); dot(g, x, 330, r, '#000000', { ow: 0 }); });
      if (lit) { g.save(); g.globalAlpha = 0.42 * beam; g.fillStyle = LUM; g.beginPath(); g.moveTo(92, 150); g.lineTo(330, 290); g.lineTo(235, 395); g.closePath(); g.fill(); g.restore(); }
      line(g, [[50, 112], [96, 156]], 34, lit ? LUM : C.dev);
      txt(g, 'ochiul luminat', 270, 475, 22, C.cream); txt(g, 'celălalt ochi', 730, 475, 22, C.cream);
      if (b.i <= 0 && sh > 0.9) txt(g, 'ambele pupile se micșorează sincron', 500, 550, 27, C.hi);
      if (on(b, 1)) { txt(g, 'diferența dintre pupile: cel mult 2 mm', 500, 550, 27, C.green); arr(g, 450, 330, 300, 330, C.green, 4); arr(g, 550, 330, 697, 330, C.green, 4); }
      // jos: recuperarea pigmentului (stânga) și persistența (dreapta)
      const a2 = A06(b, 2), a3 = A06(b, 3), ph = on(b, 2) ? Math.min(b.bt, 6.5) : 6.5, alb = ph < 1.5;
      panel(g, 60, 610, 520, 270, { fill: '#000000', stroke: on(b, 2) ? C.hi : C.panelS, lw: on(b, 2) ? 5 : 3, alpha: a2 });
      g.save(); g.globalAlpha *= a2;
      if (alb) dot(g, 195, 725, 58, '#FFFFFF', { ow: 0 }); else dot(g, 195, 725, 30, C.green, { ow: 0, alpha: clamp((ph - 1.5) / 4) });
      txt(g, alb ? 'lumină albă' : ph < 5.5 ? 'lumină slabă:\nîncă nu o vezi' : 'lumină slabă:\nacum o vezi', 195, 828, 22, C.cream);
      timer(g, 430, 720, alb ? 0 : Math.min(ph - 1.5, 4) * 1000, { fmt: (m) => (m / 1000).toFixed(1).replace('.', ',') + ' s' });
      txt(g, 'normal: nu\ndepășește 10 s', 430, 818, 23, C.green); g.restore();
      const q = on(b, 3) ? clamp(b.bt / 4) : 1, sus = q >= 1 || Math.sin(b.bt * b.bt * 6 + 1) > 0;
      panel(g, 600, 610, 340, 270, { fill: '#000000', stroke: on(b, 3) ? C.hi : C.panelS, lw: on(b, 3) ? 5 : 3, alpha: a3 });
      g.save(); g.globalAlpha *= a3; dot(g, 770, 712, 46, sus ? C.green : '#0B3A22', { ow: 5 });
      txt(g, q >= 1 ? 'pâlpâie repede:\npare continuu' : 'pâlpâie tot\nmai repede', 770, 818, 23, q >= 1 ? C.green : C.cream); g.restore();
    },
  };
}

/* ================= Purkinje-Sanson ================= */
export function purkinje() {
  return {
    home: HOME,
    anchors: [[110, 160], [165, 600], [210, 860]],
    draw(g, t, b) {
      const a0 = A06(b, 0), a1 = 1;
      panel(g, 60, 112, 880, 215, { stroke: on(b, 0) ? C.hi : C.panelS, lw: on(b, 0) ? 5 : 3, alpha: a0 });
      g.save(); g.globalAlpha *= a0; line(g, [[690, 300], [690, 220]], 20, '#A8693A'); dot(g, 690, 190, 58, C.green, { ow: 5 });
      g.strokeStyle = '#FFFFFF'; g.lineWidth = 2; for (let x = 160; x <= 430; x += 15) { g.beginPath(); g.moveTo(x, 135); g.lineTo(x, 305); g.stroke(); } for (let y = 135; y <= 305; y += 17) { g.beginPath(); g.moveTo(160, y); g.lineTo(430, y); g.stroke(); } g.restore();
      txt(g, 'perdeaua', 540, 160, 22, C.cream, { alpha: a0 }); txt(g, 'copacul\nde afară', 845, 200, 22, C.cream, { alpha: a0 }); txt(g, 'sau, nu și', 545, 240, 24, C.hi, { alpha: a0 });
      g.save(); g.globalAlpha *= a1;
      ell(g, 500, 600, 300, 200, '#FFFFFF', { ow: 0 }); dot(g, 500, 600, 170, IRIS, { ow: 5 }); dot(g, 500, 600, 128, '#000000', { ow: 4 });
      const mv = b.i === 2 ? (1 - Math.cos(Math.min(b.bt, 6) * 1.6)) / 2 : 0;
      const flame = (x, y, s, inv, c) => { g.save(); g.translate(x, y); g.scale(s, inv ? -s : s); g.fillStyle = '#FFFFFF'; g.fillRect(-7, 8, 14, 26); g.fillStyle = c; g.beginPath(); g.moveTo(0, -30); g.quadraticCurveTo(17, -2, 0, 10); g.quadraticCurveTo(-17, -2, 0, -30); g.fill(); g.restore(); };
      flame(430 + mv * 16, 592, 1.15, false, LUM); flame(512 - mv * 26, 598, 1.7, false, LUM); flame(580, 598, 0.95, true, LUM);
      g.restore();
      txt(g, 'pe cornee', 120, 480, 21, C.cream, { alpha: a1 }); line(g, [[185, 492], [410, 575]], 3, C.cream, { noOut: true, alpha: a1 });
      txt(g, 'pe fața anterioară\na cristalinului', 780, 395, 21, C.cream, { alpha: a1 }); line(g, [[690, 425], [530, 560]], 3, C.cream, { noOut: true, alpha: a1 });
      txt(g, 'pe fața posterioară:\nrăsturnată', 875, 730, 21, C.cream, { alpha: a1 }); line(g, [[790, 705], [600, 612]], 3, C.cream, { noOut: true, alpha: a1 });
      if (on(b, 2)) txt(g, 'privește mai departe: cele drepte se mișcă', 545, 860, 25, C.hi, { align: 'center' });
    },
  };
}

/* ================= ochi schematic pentru optică ================= */
const LX = 330, OCX = 545, RR = 222;
const xRet = (y) => OCX + Math.sqrt(Math.max(0, RR * RR - (y - 470) ** 2));   // suprafața retinei la înălțimea y
function biconvex(g, x, y, h, w, fill = LENTILA, ow = 5) { g.save(); g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(x + w, y, x, y + h); g.quadraticCurveTo(x - w, y, x, y - h); g.closePath(); g.fillStyle = '#000000'; g.fill(); g.fillStyle = fill; g.fill(); if (ow) { g.strokeStyle = OUT; g.lineWidth = ow; g.stroke(); } g.restore(); }
function biconcav(g, x, y, h) { g.save(); g.beginPath(); g.moveTo(x - 26, y - h); g.lineTo(x + 26, y - h); g.quadraticCurveTo(x - 10, y, x + 26, y + h); g.lineTo(x - 26, y + h); g.quadraticCurveTo(x + 10, y, x - 26, y - h); g.closePath(); g.fillStyle = LENTILA; g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.lineJoin = 'round'; g.stroke(); g.restore(); }
function lentilaOchelar(g, x, y, h, kind) { if (kind === 'div') biconcav(g, x, y, h); else biconvex(g, x, y, h, 52); }
// ochiul: contur alb, vitros întunecat, retina, corneea; w = grosimea cristalinului (44 = normal)
function optEye(g, o = {}) {
  const cy = 470;
  ell(g, OCX, cy, 244, 244, VIT, { ow: 6 });
  g.save(); g.strokeStyle = RET; g.lineWidth = 15; g.beginPath(); g.arc(OCX, cy, RR + 8, -1.0, 1.0); g.stroke(); g.restore();
  g.save(); const P = new Path2D(); P.moveTo(352, 318);
  if (o.cornee === 'val') { const n = 60; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u, x = v * v * 352 + 2 * v * u * 190 + u * u * 352, y = v * v * 318 + 2 * v * u * 470 + u * u * 622; P.lineTo(x - 11 * Math.sin(u * Math.PI * 7) * Math.sin(u * Math.PI), y); } } else P.quadraticCurveTo(190, 470, 352, 622);
  g.fillStyle = '#000000'; g.fill(P); g.fillStyle = 'rgba(0,183,255,.16)'; g.fill(P); g.strokeStyle = '#FFFFFF'; g.lineWidth = 17; g.stroke(P); g.strokeStyle = '#00B7FF'; g.lineWidth = 9; g.stroke(P); g.restore();
  if (!o.faraLentila) biconvex(g, LX, cy, 112, o.w ?? 44, o.lens || LENTILA);
}
// un fascicul: [x0, dy0] → lentila-ochelar (gx) → cristalin → focar fx; se oprește la retină. u = cât s-a desenat
function fascicul(g, o) {
  const cy = 470, u = o.u ?? 1, dl = o.ys || [-78, 0, 78];
  dl.forEach((dy) => {
    const m = typeof o.m === 'function' ? o.m(dy) : o.m ?? 1, y1 = cy + dy * m, P = [[o.x0 ?? 40, cy + (o.dy0 ? o.dy0(dy) : dy)]]; if (o.gx && m !== 1) P.push([o.gx, cy + dy]); P.push([LX, y1]);
    const f = o.fx(dy), k = (cy - y1) / (f - LX); let x = 760; for (let i = 0; i < 6; i++) x = xRet(y1 + k * (x - LX)); P.push([x, y1 + k * (x - LX)]);
    let L = 0; const D = []; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); D.push(d); L += d; } let r = L * u;
    for (let i = 1; i < P.length; i++) { if (r <= 0) break; const q = Math.min(1, r / D[i - 1]); seg(g, P[i - 1], [lerp(P[i - 1][0], P[i][0], q), lerp(P[i - 1][1], P[i][1], q)]); r -= D[i - 1]; }
    if (u >= 1 && f > x + 4 && dy) dashed(g, P[P.length - 1][0], P[P.length - 1][1], f, cy, LUM, 3, 0.9);
  });
}

export function imageForm() {
  return {
    home: HOME, anchors: [[330, 312], [806, 470], [806, 575]],
    labels: [lbl([330, 640], 'cristalinul'), lbl([700, 225], 'retina')],
    draw(g, t, b) {
      optEye(g);
      const u = b.i === 0 ? clamp(b.bt / 2.6) : 1;
      line(g, [[30, 470], [900, 470]], 2, 'rgba(255,255,255,.4)', { noOut: true });
      arr(g, 72, 470, 72, 402, '#FFFFFF', 9); txt(g, 'obiectul,\ndeparte', 78, 340, 22, C.cream);
      const c = [LX, 470], yo = 402, im = [xRet(516), 516], sl = (im[1] - 470) / (im[0] - LX), y0 = 470 - sl * (LX - 165);
      dashed(g, 78, yo, 140, yo, LUM, 4); dashed(g, 78, yo, 140, y0 - 1, LUM, 4);
      [[140, 1], [156, 1]].forEach(([x]) => line(g, [[x - 6, 486], [x + 6, 454]], 4, C.cream, { noOut: true }));
      const S = (A, B, k) => { if (k > 0) seg(g, A, [lerp(A[0], B[0], clamp(k)), lerp(A[1], B[1], clamp(k))]); };
      S([165, yo], [LX, yo], u * 2); S([LX, yo], im, u * 2 - 1); S([165, y0], c, u * 2); S(c, im, u * 2 - 1);
      if (u >= 1 && !(b.i >= 0 && b.i < 2)) arr(g, im[0], 470, im[0], im[1] + 4, '#FFFFFF', 8);
      if (u >= 1) dot(g, im[0], im[1], 9, C.green, { ow: 3 });
      if (on(b, 1)) ring(g, im[0], im[1], 34, 34, 0.9);
      if (act(b, 2)) txt(g, 'imaginea: reală, răsturnată, mai mică', 545, 800, 27, C.hi);
      if (on(b, 1)) txt(g, 'aici se întâlnesc razele: pe retină', 545, 800, 27, C.hi);
      if (on(b, 0)) txt(g, 'ochiul emetrop', 545, 800, 27, C.hi);
    },
  };
}

/* ================= miopia / hipermetropia ================= */
export function refr({ spec }) {
  const mi = (spec.sceneOpts || {}).kind !== 'hiper', F0 = mi ? 610 : 900, w = mi ? 74 : 24;
  return {
    home: HOME, anchors: mi ? [[610, 400], [330, 312], [150, 312]] : [[900, 400], [330, 312], [150, 312]],
    labels: [lbl([380, 640], 'cristalinul'), lbl([700, 225], 'retina')],
    draw(g, t, b) {
      optEye(g, { w });
      const fix = b.i < 0 ? 0 : b.i >= 2 ? ease(clamp((b.bt - 0.4) / 2)) : 0, u = b.i === 0 ? clamp(b.bt / 2.6) : 1;
      const m = lerp(1, mi ? 1.18 : 0.8, fix), fx = lerp(F0, 767, fix);
      if (b.i === 2) { g.save(); g.globalAlpha *= clamp(b.bt / 0.5); lentilaOchelar(g, 150, 470, 118, mi ? 'div' : 'conv'); g.restore(); }
      fascicul(g, { u, fx: () => fx, m, gx: 150 });
      const ok = fix > 0.98; if (u >= 1) dot(g, fx, 470, 13, ok ? C.green : C.pink, { ow: 3 });
      if (b.i < (mi ? 1 : 2) && u >= 1) txt(g, mi ? 'în fața retinei' : 'în spatele\nretinei', mi ? 545 : 900, mi ? 780 : 545, 27, C.pink);
      if (on(b, 1)) { arr(g, 600, 755, 304, 755, C.hi, 5); arr(g, 490, 755, 786, 755, C.hi, 5); txt(g, mi ? 'glob prea lung sau cristalin prea bombat' : 'glob prea scurt sau cristalin aplatizat', 545, 830, 26, C.hi); ring(g, LX, 470, 60, 128, 0.9); }
      if (b.i === 2) txt(g, mi ? 'lentilă biconcavă\n(divergentă)' : 'lentilă biconvexă\n(convergentă)', 150, 655, 23, C.cream);
      if (ok) txt(g, 'corectat: imaginea pe retină', 545, 800, 27, C.green);
    },
  };
}

/* ================= optotipul ================= */
export function optotype() {
  const rows = [50, 40, 30, 25, 20, 15, 12, 10, 8, 6, 5];
  return {
    home: HOME, anchors: [[92, 178], [92, 855], [606, 232], [606, 632]],
    draw(g, t, b) {
      panel(g, 120, 125, 410, 770, { fill: '#FFFFFF', stroke: '#FFFFFF', lw: 0, r: 16 });
      const L = 'EFPTOZLDCB'; const Y = (k) => 180 + k * 67.5;
      rows.forEach((r, k) => { ptxt(g, (L.slice(k % 4) + L).slice(0, Math.min(k + 1, 7)).split('').join(' '), 300, Y(k), 66 - k * 5, INK); ptxt(g, r + ' m', 492, Y(k), 21, INK); });
      const box = (k, c) => { g.save(); g.strokeStyle = c; g.lineWidth = 7; g.beginPath(); g.roundRect(126, Y(k) - (k ? 26 : 42), 398, k ? 52 : 80, 12); g.stroke(); g.restore(); };
      if (on(b, 0) || on(b, 2)) box(0, C.orange); if (on(b, 1) || on(b, 2)) box(10, '#00A854');
      const a2 = A06(b, 2), a3 = A06(b, 3);
      panel(g, 590, 215, 370, 370, { stroke: on(b, 2) ? C.hi : C.panelS, lw: on(b, 2) ? 5 : 3, alpha: a2 });
      txt(g, 'citești de la 5 m', 790, 262, 25, C.hi, { alpha: a2 });
      txt(g, 'ultimul rând', 775, 335, 23, C.cream, { alpha: a2 }); txt(g, '5/5', 775, 390, 48, C.green, { alpha: a2 });
      txt(g, 'doar primul rând', 775, 470, 23, C.cream, { alpha: a2 }); txt(g, '5/50', 775, 527, 48, C.orange, { alpha: a2 });
      panel(g, 590, 615, 370, 280, { stroke: on(b, 3) ? C.hi : C.panelS, lw: on(b, 3) ? 5 : 3, alpha: a3 });
      g.save(); g.globalAlpha *= a3; biconcav(g, 700, 725, 56); biconvex(g, 860, 725, 58, 44); g.restore();
      txt(g, 'întâi', 700, 645, 21, C.cream, { alpha: a3 }); txt(g, 'apoi', 860, 645, 21, C.cream, { alpha: a3 });
      txt(g, 'divergente', 690, 820, 23, C.cream, { alpha: a3 }); txt(g, 'convergente', 865, 820, 23, C.cream, { alpha: a3 }); txt(g, 'dacă bănuiești miopie', 775, 862, 20, C.dim, { alpha: a3 });
    },
  };
}

/* ================= bancul optic ================= */
export function bench() {
  const S = [[7, null, 14], [12, null, 8], [12, -5, 14], [4, null, 25], [4, 3, 14]];
  const N = ['ochiul normal', 'ochiul miop', 'miopia corectată', 'ochiul hipermetrop', 'hipermetropia corectată'], px = 21, x0 = 270, Y = 500;
  return {
    home: HOME, anchors: [[70, 170], [150, 170], [230, 170], [310, 170], [390, 170]],
    draw(g, t, b) {
      const k = b.i < 0 ? 0 : Math.min(b.i, 4), [D, add, cm] = S[k], pv = k ? S[k - 1][2] : cm, u = b.i < 0 ? 1 : ease(clamp((b.bt - 0.5) / 1.8)), d = lerp(pv, cm, u), bun = cm === 14;
      txt(g, N[k], 700, 170, 32, C.cream);
      txt(g, u < 0.95 ? 'muți ecranul până la imaginea clară' : `imaginea clară la aprox. ${cm} cm`, 545, 245, 27, u < 0.95 ? C.cream : bun ? C.green : C.pink);
      line(g, [[60, 730], [950, 730]], 20, '#8A8A8A');
      for (let c = 0; c <= 30; c += 5) { line(g, [[x0 + c * px, 722], [x0 + c * px, 738]], 4, INK, { noOut: true }); txt(g, String(c), x0 + c * px, 772, 21, C.cream); } txt(g, 'cm', x0 + 32 * px, 772, 21, C.cream);
      const r14 = x0 + 14 * px, sx = x0 + d * px;
      dashed(g, r14, 345, r14, 715, RET, 5); txt(g, 'retina', r14, 322, 23, RET);
      // razele flăcării, adunate la ecran
      const hg = add < 0 ? 50 : 58, hl = add ? (add < 0 ? 92 : 65) : 74, gx = x0 - 62;   // −5 D depărtează razele, +3 D le apropie
      [-1, 1].forEach((q) => { const P = [[96, Y], ...(add ? [[gx, Y + q * hg]] : []), [x0, Y + q * hl]]; line(g, P, 4, LUM, { noOut: true }); const xr = x0 + cm * px; line(g, [[x0, Y + q * hl], [lerp(x0, xr, 1), Y]], 4, LUM, { noOut: true, alpha: u }); });
      line(g, [[96, Y + 34], [96, 722]], 16, '#FFFFFF'); g.save(); g.fillStyle = LUM; g.strokeStyle = C.orange; g.lineWidth = 5; g.beginPath(); g.moveTo(96, Y - 34); g.quadraticCurveTo(122, Y + 8, 96, Y + 26); g.quadraticCurveTo(70, Y + 8, 96, Y - 34); g.fill(); g.stroke(); g.restore();
      const w = { 7: 44, 12: 72, 4: 26 }[D]; line(g, [[x0, Y + 110], [x0, 722]], 8, '#8A8A8A', { noOut: true }); biconvex(g, x0, Y, 112, w); txt(g, `+${D} D`, x0 + 12, 362, 28, C.cream);
      if (add) { line(g, [[gx, Y + 90], [gx, 722]], 8, '#8A8A8A', { noOut: true }); if (add < 0) biconcav(g, gx, Y, 92); else biconvex(g, gx, Y, 94, 32); txt(g, `${add > 0 ? '+' : '−'}${Math.abs(add)} D`, gx - 26, 378, 26, C.hi); }
      g.save(); g.fillStyle = '#FFFFFF'; g.fillRect(sx - 6, Y - 120, 12, 240); g.restore(); line(g, [[sx, Y + 120], [sx, 722]], 8, '#8A8A8A', { noOut: true }); txt(g, 'ecranul', sx + (Math.abs(sx - r14) < 60 ? 72 : 0), Y - 146, 21, C.cream);
      if (u > 0.95) txt(g, b.i === 1 ? 'în fața retinei' : b.i === 3 ? 'în spatele retinei' : 'pe retină', 545, 850, 30, bun ? C.green : C.pink);
    },
  };
}

/* ================= acomodarea și prezbitismul ================= */
function carte(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#FFFFFF'; g.fillRect(-26, -40, 52, 80); g.strokeStyle = INK; g.lineWidth = 5; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-17, -24 + k * 16); g.lineTo(17, -24 + k * 16); g.stroke(); } g.restore(); }
function aproape(g, o) { const cf = o.neutru ? '#FFFFFF' : Math.abs(o.fx - 767) < 3 ? C.green : C.pink;   // near 0..1 = cât de aproape e textul; w = cristalinul; fx = focarul
  optEye(g, { w: o.w }); const sx = lerp(20, 118, o.near); if (o.near > 0.02) carte(g, sx, 470, 1); else carte(g, 60, 345, 0.7);
  fascicul(g, { x0: sx + (o.near > 0.02 ? 28 : 20), dy0: (dy) => dy * (1 - o.near), fx: () => o.fx, ys: o.near > 0.5 ? [-78, 78] : undefined }); dot(g, o.fx, 470, 13, cf, { ow: 3 });
}
export function accom() {
  return {
    home: HOME, anchors: [[330, 312], [112, 380], [890, 400]],
    labels: [lbl([380, 640], 'cristalinul'), lbl([700, 225], 'retina')],
    draw(g, t, b) {
      const old = b.i === 2, near = b.i === 0 ? 0 : b.i === 1 ? ease(clamp((b.bt - 0.4) / 2.4)) : 1, w = old ? 40 : lerp(40, 78, near);
      aproape(g, { near, w, fx: old ? 890 : 767 });
      if (old) { g.save(); g.setLineDash([9, 8]); g.strokeStyle = C.pink; g.lineWidth = 4; g.beginPath(); g.moveTo(330, 358); g.quadraticCurveTo(408, 470, 330, 582); g.quadraticCurveTo(252, 470, 330, 358); g.stroke(); g.restore(); }
      txt(g, old ? 'aproape: cristalinul nu se mai bombează' : near > 0.5 ? 'aproape: cristalinul se bombează' : 'departe', 545, 790, 28, old ? C.pink : C.hi);
      if (b.i === 0) txt(g, 'textul,\ndeparte', 62, 250, 21, C.cream);
      if (old) txt(g, 'imaginea nu mai cade pe retină', 545, 842, 24, C.cream);
    },
  };
}
function lentOpac(g, x, y, h, w) {
  biconvex(g, x, y, h, w, '#A9A9A9'); g.save(); g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(x + w, y, x, y + h); g.quadraticCurveTo(x - w, y, x, y - h); g.clip();
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i / 26); g.fillStyle = i % 3 ? '#FFFFFF' : '#6E6E6E'; g.beginPath(); g.arc(x + Math.cos(a) * r * w * 0.42, y + Math.sin(a) * r * h * 0.8, w * 0.045 + (i % 4), 0, 7); g.fill(); } g.restore();
}
export function lensPair() {
  return {
    home: HOME, anchors: [[560, 200], [560, 560], [110, 200]],
    draw(g, t, b) {
      const aP = A06(b, 2), aC = b.i === 2 ? 0.75 : 1;
      panel(g, 60, 150, 420, 700, { stroke: on(b, 2) ? C.hi : C.panelS, lw: on(b, 2) ? 5 : 3, alpha: aP }); panel(g, 510, 150, 430, 700, { stroke: b.i === 0 || b.i === 1 ? C.hi : C.panelS, lw: b.i === 0 || b.i === 1 ? 5 : 3, alpha: aC });
      g.save(); g.globalAlpha *= aP; txt(g, 'prezbitism', 285, 200, 31, C.cream);
      seg(g, [80, 500], [460, 500], LUM, 6); biconvex(g, 270, 500, 190, 80);
      g.setLineDash([10, 9]); g.strokeStyle = C.pink; g.lineWidth = 5; g.beginPath(); g.moveTo(270, 310); g.quadraticCurveTo(440, 500, 270, 690); g.quadraticCurveTo(100, 500, 270, 310); g.stroke(); g.setLineDash([]);
      txt(g, 'limpede, dar\nnu se mai bombează', 270, 770, 25, C.cream); g.restore();
      g.save(); g.globalAlpha *= aC; txt(g, 'cataractă', 745, 200, 31, C.cream);
      seg(g, [535, 500], [672, 500], LUM, 6); [-26, 0, 26].forEach((d) => dashed(g, 800, 500 + d * 0.5, 915, 500 + d * 3, LUM, 3, 0.35)); lentOpac(g, 735, 500, 190, 150);
      txt(g, 'opac: calciu\nîn cristalin', 735, 770, 25, C.cream); g.restore();
    },
  };
}

/* ================= astigmatismul ================= */
export function astig() {
  return {
    home: HOME, anchors: [[290, 350], [690, 400], [120, 312]],
    labels: [lbl([330, 645], 'corneea denivelată'), lbl([640, 225], 'retina')],
    draw(g, t, b) {
      optEye(g, { cornee: 'val' });
      const cor = b.i === 2, F = { 84: 620, 56: 767, 28: 880 }, M = { 84: 1.1, 56: 1, 28: 0.75 };
      fascicul(g, { ys: [-84, -56, -28, 28, 56, 84], gx: 120, m: cor ? (dy) => M[Math.abs(dy)] : 1, fx: (dy) => (cor ? 767 : F[Math.abs(dy)]) });
      if (on(b, 0)) ring(g, 262, 470, 50, 170, 0.9);
      if (cor) {
        dot(g, 767, 470, 14, C.green, { ow: 3 }); txt(g, 'corectat: imaginea pe retină', 545, 790, 27, C.green);
        g.save(); g.beginPath(); g.moveTo(75, 365); g.lineTo(75, 575); g.ellipse(120, 575, 45, 16, 0, Math.PI, 0, true); g.lineTo(165, 365); g.ellipse(120, 365, 45, 16, 0, 0, Math.PI, true); g.closePath(); g.fillStyle = LENTILA; g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke(); g.beginPath(); g.ellipse(120, 365, 45, 16, 0, 0, Math.PI); g.stroke(); g.restore();
        txt(g, 'lentilă\ncilindrică', 120, 660, 24, C.cream);
      } else {
        const a = A06(b, 1); [620, 767, 880].forEach((x) => dot(g, x, 470, 14, C.pink, { ow: 3, alpha: a })); txt(g, 'focare multiple', 720, 790, 28, C.pink, { alpha: a });
        if (on(b, 1)) ring(g, 750, 470, 165, 45, 0.9);
      }
    },
  };
}
function reflexie(g, x, y, s, def) {
  ell(g, x, y, 190 * s, 125 * s, '#FFFFFF', { ow: 0 }); dot(g, x, y, 112 * s, IRIS, { ow: 4 }); dot(g, x, y, 40 * s, '#000000', { ow: 0 });
  g.save(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 5.5 * s; for (let k = 1; k <= 5; k++) { const r = 19.5 * k * s; g.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, q = def ? 1 + 0.24 * Math.cos(2 * (a - 0.6)) + 0.09 * Math.sin(3 * a + k * 0.7) : 1, R = r * q * (def ? 0.86 : 1); const X = x + Math.cos(a) * R, Yy = y + Math.sin(a) * R; i ? g.lineTo(X, Yy) : g.moveTo(X, Yy); } g.stroke(); } g.restore();
}
export function placido() {
  return {
    home: HOME, anchors: [[92, 210], [280, 800], [560, 190], [560, 560]],
    draw(g, t, b) {
      const a = A06(b, 0); g.save(); g.globalAlpha *= a; line(g, [[262, 586], [262, 700]], 30, '#8A8A8A');
      for (let k = 0; k < 9; k++) dot(g, 262, 390, 175 - k * 20, k % 2 ? '#000000' : '#FFFFFF', { ow: 0 }); g.restore();
      txt(g, 'planșa Placido', 262, 172, 26, C.cream, { alpha: a });
      txt(g, 'subiectul privește cercurile,\nexaminatorul privește reflexia', 268, 860, 22, on(b, 1) ? C.hi : C.cream, { alpha: A06(b, 1) });
      const a2 = b.i === 3 ? 0.6 : 1, a3 = b.i === 2 ? 0.6 : 1;
      g.save(); g.globalAlpha *= a2; reflexie(g, 740, 300, 1, false); g.restore(); txt(g, 'normal: cercuri concentrice', 740, 460, 24, C.green, { alpha: a2 });
      g.save(); g.globalAlpha *= a3; reflexie(g, 740, 670, 1, true); g.restore(); txt(g, 'denivelări: cercuri deformate', 740, 830, 24, C.pink, { alpha: a3 });
      if (on(b, 1)) { arr(g, 470, 390, 540, 330, LUM, 7); arr(g, 470, 440, 540, 610, LUM, 7); }
    },
  };
}
export function refrMap() {
  const R = [['miopia', 'în fața retinei', 'biconcave'], ['hipermetropia', 'în spatele retinei', 'biconvexe'], ['astigmatismul', 'focare multiple', 'cilindrice'], ['prezbitismul', 'cristalinul nu se\nmai bombează', 'greu de aproape'], ['cataracta', 'calciu\nîn cristalin', 'cristalin opac']];
  const Y = (k) => 190 + k * 156;
  return {
    home: HOME, anchors: R.map((_, k) => [54, Y(k) - 52]),
    draw(g, t, b) {
      R.forEach((r, k) => {
        const lit = on(b, k), a = A06(b, k);
        panel(g, 50, Y(k) - 66, 900, 134, { fill: lit ? 'rgba(255,214,0,.14)' : C.panel, stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3, r: 18, alpha: a });
        txt(g, r[0], 215, Y(k), 29, C.hi, { alpha: a }); txt(g, r[1], 535, Y(k), 26, C.cream, { alpha: a, w: 700 });
        if (k < 3) { g.save(); g.globalAlpha *= a; g.translate(745, Y(k)); if (k === 0) { g.scale(0.8, 0.8); biconcav(g, 0, 0, 52); } else if (k === 1) biconvex(g, 0, 0, 44, 34); else { g.beginPath(); g.moveTo(-18, -34); g.lineTo(-18, 34); g.ellipse(0, 34, 18, 7, 0, Math.PI, 0, true); g.lineTo(18, -34); g.ellipse(0, -34, 18, 7, 0, 0, Math.PI, true); g.closePath(); g.fillStyle = LENTILA; g.fill(); g.strokeStyle = OUT; g.lineWidth = 4; g.stroke(); } g.restore(); }
        txt(g, r[2], k < 3 ? 857 : 825, Y(k), 25, C.cream, { alpha: a });
      });
    },
  };
}

/* ================= figurile stațiilor ================= */
export function stFocar() {   // doi ochi, fără nume: focarul în fața, respectiv în spatele retinei
  return { home: HOME, anchors: [], draw(g) {
    [['A', 300, 610, 44], ['B', 700, 900, 44]].forEach(([n, y, f, w]) => {
      g.save(); g.translate(150, y - 470 * 0.72); g.scale(0.72, 0.72); optEye(g, { w }); fascicul(g, { fx: () => f }); dot(g, f, 470, 14, '#FFFFFF', { ow: 0 }); g.restore();
      txt(g, n, 95, y - 120, 60, C.hi);
    });
    txt(g, 'retina', 775, 195, 25, RET); txt(g, 'retina', 775, 595, 25, RET);
  } };
}
export function stTrei() {
  return { home: HOME, anchors: [], draw(g) {
    reflexie(g, 330, 285, 1.05, true); txt(g, 'A', 90, 180, 56, C.hi);
    g.save(); g.translate(40, 420); g.scale(0.52, 0.52); aproape(g, { near: 1, w: 40, fx: 890, neutru: true }); g.restore(); txt(g, 'B', 90, 520, 56, C.hi);
    g.save(); g.translate(530, 420); g.scale(0.52, 0.52); optEye(g, { faraLentila: true }); lentOpac(g, LX, 470, 116, 120); [-78, 0, 78].forEach((d) => seg(g, [40, 470 + d], [LX - (d ? 34 : 58), 470 + d])); g.restore(); txt(g, 'C', 560, 520, 56, C.hi);
    txt(g, 'textul ținut aproape', 260, 845, 22, C.cream);
  } };
}
