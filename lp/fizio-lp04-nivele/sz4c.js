// Scene Fiziologie LP 4 (Modulul 2), partea 3: desenele noi (tabelul UM, calculul frecvenței, montajul și calculul vitezei)
// și figurile stațiilor (fără etichete care dau răspunsul).
import { HOME, C, panel, txt, pill, dot, ell, arr, line, chart, trace, dashed, ptxt, dimA, clamp, lerp } from './zk.js';
import { srand, rnd } from '../../comun/kit2d.js';
import { emgPts, mupShape, armFig, dumbbell, tw, myo, sup2 } from './sz4a.js';

const EF = C.nerveE;   // nervul motor = albastru, ca în toată materia
const MK = (g, x, y0, y1, w = 4, col = C.orange) => line(g, [[x, y0], [x, y1]], w, col, { noOut: true });
// bară de scală: orizontal = timp, vertical = amplitudine
function scale(g, x, y, w, h, tw2, th) {
  line(g, [[x, y - h], [x, y], [x + w, y]], 4, C.yellow, { noOut: true });
  if (th) ptxt(g, th, x - 10, y - h / 2, 18, C.yellow, { align: 'right' });
  if (tw2) ptxt(g, tw2, x + w / 2, y + 18, 18, C.yellow);
}

/* ================= tabel: boala neuronului motor vs miopatia ================= */
export function emgMatrix() {
  const X = [200, 500, 800], Y = [270, 440, 610], H = 140;
  const R = [['numărul\nde UM', 'redus', 'nu scade'], ['mărimea UM', 'crescută\n(reinervare)', 'mai puține fibre\nîn fiecare UM'], ['contracția\nmaximă', 'interferențial\nredus', 'interferențial\nprezent']];
  return {
    home: HOME,
    anchors: [...Y.map((y) => [54, y - 48]), [54, 738]],
    draw(g, t, b) {
      txt(g, 'boala\nneuronului motor', X[1], 130, 26, C.orange); txt(g, 'miopatia', X[2], 130, 26, C.muscle);
      R.forEach((r, k) => {
        const lit = b.i === k, a = dimA(b, k, 0.6);
        panel(g, 50, Y[k] - H / 2, 900, H, { fill: lit ? 'rgba(255,214,0,.14)' : C.panel, stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3, r: 18, alpha: a });
        r.forEach((s, c) => txt(g, s, X[c], Y[k], c ? 25 : 23, c ? C.cream : C.hi, { alpha: a, w: c ? 700 : 800 }));
      });
      const a = dimA(b, 3, 0.6), lit = b.i === 3;
      panel(g, 50, 730, 900, 150, { fill: lit ? 'rgba(255,214,0,.14)' : C.panel, stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3, r: 18, alpha: a });
      txt(g, 'boala neuronului motor, la mișcare:\nforța maximă redusă · mișcările fine mai puțin precise', 510, 806, 25, C.cream, { alpha: a, w: 700 });
    },
  };
}

/* ================= frecvența stimulării și intervalul ================= */
export function freqCalc() {
  const X = (ms) => 90 + ms * 1.95, RW = [[290, '5 Hz', [10, 210, 410], 'T = 200 ms: secuse separate', 0], [505, '10 Hz', [10, 110, 210, 310], 'T = 100 ms = cât durează o secusă', 1], [720, '25 Hz', [10, 50], 'T = 40 ms: superpoziție', 2]];
  const P = RW.map(([y, , st]) => { const Q = []; for (let ms = 0; ms <= 430; ms += 1) Q.push([X(ms), y - 78 * (st.length === 2 ? sup2(ms, st) : myo(ms, st))]); return Q; });
  return {
    home: HOME,
    anchors: [[56, 106], [56, 393], [56, 178], [56, 608]],
    draw(g, t, b) {
      pill(g, 510, 106, 780, 70, C.hi, 'f (Hz) = 1 / T (s) = 1000 / T (ms)', { size: 30, alpha: dimA(b, 0, 0.6), glow: b.i === 0 ? 1 : 0 });
      const on2 = [2, 1, 3];   // rândul k ↔ punctul lui
      RW.forEach(([y, f, st, s], k) => {
        const a = dimA(b, on2[k], 0.6);
        g.save(); g.globalAlpha *= b.i === 0 ? 1 : a;
        chart(g, 70, y - 130, 880, 190); trace(g, P[k], 1, C.cream, 5);
        st.forEach((m) => MK(g, X(m), y + 50, y + 22, 6));
        ptxt(g, f, 890, y - 98, 28, C.hi); ptxt(g, s, 500, y - 104, 20);
        dashed(g, X(st[0]), y + 36, X(st[1]), y + 36, C.yellow, 3);
        g.restore();
      });
      txt(g, 'liniuțele portocalii = stimulii; intervalul dintre doi stimuli = T', 510, 825, 20, C.orange);
      txt(g, 'o secusă ≈ 100 ms', 510, 868, 22, C.cream);
    },
  };
}

/* ================= viteza de conducere ================= */
function brat(g, y, o = {}) {   // antebrațul: cotul la stânga, mâna la dreapta; întoarce punctele electrozilor
  g.save(); g.beginPath(); g.moveTo(40, y - 78); g.lineTo(230, y - 70); g.lineTo(690, y - 46); g.lineTo(690, y + 46); g.lineTo(230, y + 72); g.lineTo(40, y + 80); g.closePath(); g.fillStyle = C.skin; g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.stroke(); g.restore();
  ell(g, 770, y, 88, 58, C.skin, { ow: 6 }); [-38, -13, 12].forEach((d) => line(g, [[840, y + d], [920, y + d * 1.25]], 20, C.skin)); line(g, [[820, y + 42], [900, y + 62]], 18, C.skin);
  line(g, [[40, y + 46], [230, y + 44], [700, y + 27], [765, y + 38]], 8, EF, { noOut: true });
  if (!o.mut) txt(g, 'cotul', 150, y - 104, 18, C.dim);
  return { s3: [270, y + 42], s1: [624, y + 29], act: [765, y + 38] };
}
function elStim(g, [x, y], nm, col, a = 1) {   // catodul (negru) distal, spre mână; anodul (alb) proximal
  g.save(); g.globalAlpha *= a; dot(g, x, y, 13, '#000000', { ow: 4 }); dot(g, x - 40, y + 2, 13, '#FFFFFF', { ow: 0 }); g.save(); g.strokeStyle = '#000000'; g.lineWidth = 3; g.beginPath(); g.arc(x - 40, y + 2, 13, 0, 7); g.stroke(); g.restore();
  if (nm) txt(g, nm, x - 18, y - 40, 26, col); g.restore();
}
export function engArm() {
  const Y = 260;
  return {
    home: HOME,
    anchors: [[310, 262], [905, 415], [70, 500], [70, 700]],
    draw(g, t, b) {
      const E = brat(g, Y);
      txt(g, 'nervul ulnar', 450, Y + 96, 20, EF);
      elStim(g, E.s3, 'S3', C.hi, dimA(b, 0, 0.6)); elStim(g, E.s1, 'S1', C.hi, dimA(b, 0, 0.6));
      txt(g, 'stimulezi în două puncte · catodul (negru) spre mână', 400, 410, 20, C.cream, { alpha: dimA(b, 0, 0.6) });
      const a1 = dimA(b, 1, 0.6); dot(g, E.act[0], E.act[1], 14, '#FFFFFF', { ow: 3, alpha: a1 }); g.save(); g.globalAlpha *= a1; line(g, [E.act, [830, 350]], 3, C.cream, { noOut: true }); g.restore();
      txt(g, 'electrodul\nactiv (alb)', 815, 415, 19, C.cream, { alpha: a1 });
      // ce măsori pe piele și pe traseu
      const a2 = dimA(b, 2, 0.6); g.save(); g.globalAlpha *= a2;
      panel(g, 60, 480, 880, 170, { r: 18 });
      txt(g, 'distanța: catod → electrodul activ, cu rigla, pe piele', 510, 525, 21, C.cream);
      txt(g, 'timpul: vârful pozitiv al artefactului → începutul undei pozitive', 510, 572, 21, C.cream);
      txt(g, 'prima undă pozitivă după artefact = potențialul de acțiune compus', 510, 619, 20, C.hi);
      g.restore();
      const a3 = dimA(b, 3, 0.6); g.save(); g.globalAlpha *= a3;
      panel(g, 60, 680, 880, 210, { r: 18, stroke: C.orange, lw: 4 });
      dot(g, 170, 725, 24, C.skin, { ow: 4 }); line(g, [[170, 765], [170, 850]], 44, C.dim); line(g, [[95, 775], [245, 775]], 16, C.skin); dot(g, 182, 790, 12, C.muscleS, { ow: 3 });
      line(g, [[108, 775], [232, 775]], 4, C.orange, { noOut: true, dash: [6, 5] }); line(g, [[140, 735], [200, 815]], 8, C.orange, { noOut: true }); line(g, [[200, 735], [140, 815]], 8, C.orange, { noOut: true });
      txt(g, 'strict interzis: electrozi pe ambele\npărți ale corpului (curentul prin inimă)', 600, 750, 21, C.cream); txt(g, 'aproape unul de celălalt, aceeași parte,\nla distanță de inimă; pornești de la minim', 600, 835, 20, C.cream);
      g.restore();
    },
  };
}
// traseul motor: artefactul la 0 ms, prima undă pozitivă de la lat ms, apoi deflexiunea negativă
const engRow = (X, y, lat, h) => { const P = []; for (let ms = -1; ms <= 16; ms += 0.03) { let v = 0.75 * Math.exp(-(((ms) / 0.09) ** 2)) - 0.55 * Math.exp(-(((ms - 0.28) / 0.1) ** 2)); const u = ms - lat; if (u > 0 && u < 2.2) v += Math.sin(u / 2.2 * Math.PI); else if (u >= 2.2 && u < 5.5) v -= 0.5 * Math.sin((u - 2.2) / 3.3 * Math.PI); P.push([X(ms), y - v * h]); } return P; };
function engFig(g, o) {   // o: { d1, d3, l1, l3, a(k) = opacitate pe punct, u = desenarea lui Δt }
  const E = brat(g, 170, { mut: true }), A = o.a || (() => 1), u = o.u ?? 1;
  elStim(g, E.s3, 'S3', C.hi); elStim(g, E.s1, 'S1', C.hi); dot(g, E.act[0], E.act[1], 14, '#FFFFFF', { ow: 3 });
  g.save(); g.globalAlpha *= A(0);
  [[E.s1[0], 285, o.d1], [E.s3[0], 335, o.d3]].forEach(([x, y, d]) => { MK(g, x, 225, y + 10, 2, C.green); const xm = (x + E.act[0]) / 2; arr(g, xm + 44, y, E.act[0] - 2, y, C.green, 4); arr(g, xm - 44, y, x + 2, y, C.green, 4); txt(g, d + ' cm', (x + E.act[0]) / 2, y + 1, 24, C.green, { stroke: false }); });
  MK(g, E.act[0], 225, 345, 2, C.green); g.restore();
  const X = (ms) => 130 + ms * 48;
  [[472, 'S1', o.l1], [684, 'S3', o.l3]].forEach(([y, nm, l]) => {
    chart(g, 60, y - 72, 890, 142); dashed(g, 70, y + 10, 940, y + 10, 'rgba(255,255,255,.35)', 2);
    trace(g, engRow(X, y + 10, l, 54), 1, C.cream, 4); txt(g, nm, 95, y - 44, 24, C.hi);
    g.save(); g.globalAlpha *= A(1); dashed(g, X(l), y - 66, X(l), y + 66, C.orange, 3); ptxt(g, String(l).replace('.', ',') + ' ms', X(l) - 48, y - 40, 22, C.orange); g.restore();
  });
  [0, 2, 4, 6, 8, 10, 12, 14, 16].forEach((ms) => ptxt(g, String(ms), X(ms), 774, 17, C.dim)); ptxt(g, 'ms', 928, 774, 17, C.dim); MK(g, X(0), 754, 762, 3, C.dim);
  return { X, E };
}
export function engCalc() {
  return {
    home: HOME,
    anchors: [[450, 380], [60, 577], [60, 830], [60, 892]],
    draw(g, t, b) {
      const A = (k) => dimA(b, k, 0.7);
      const { X } = engFig(g, { d1: 8, d3: 28, l1: 3, l3: 7, a: A });
      txt(g, 'Δd = 28 − 8 = 20 cm = 0,2 m', 640, 380, 22, C.green, { alpha: A(0) });
      const u = b.i === 1 ? clamp(b.bt / (b.bd * 0.5)) : b.i === 0 ? 0 : 1;
      if (u > 0) { g.save(); g.globalAlpha *= A(1); arr(g, X(3), 577, lerp(X(3) + 5, X(7), u), 577, C.orange, 5); if (u > 0.95) txt(g, 'Δt = 7 − 3 = 4 ms = 0,004 s', X(7) + 190, 577, 22, C.orange); g.restore(); }
      pill(g, 520, 830, 800, 56, C.hi, 'v = Δd / Δt = 0,2 m / 0,004 s = 50 m/s', { size: 26, alpha: A(2), glow: b.i === 2 ? 1 : 0 });
      txt(g, 'normal la nervul ulnar: 45–60 m/s', 520, 890, 23, EF, { alpha: A(3) });
    },
  };
}

/* ================= figurile stațiilor ================= */
// N1: două contracții, fără nume
export function stContr() {
  const D = [[270, 1.05, 0.78, -1, '1'], [740, 0.2, 1.18, 1, '2']];
  return {
    home: HOME, anchors: [],
    draw(g, t) {
      D.forEach(([x, ang, bl, dir, n]) => {
        panel(g, x - 215, 150, 430, 620, { r: 24 }); txt(g, n, x - 170, 200, 44, C.hi);
        g.save(); g.translate(x - 130, 270); g.scale(1.45, 1.45); const A = armFig(g, 0, 0, ang, bl); dumbbell(g, A.hx, A.hy + 4, 1); g.restore();
        const ax = x + 178, y0 = dir < 0 ? 560 : 330, y1 = dir < 0 ? 330 : 560; arr(g, ax, y0, ax, y1, C.green, 9);
        txt(g, dir < 0 ? 'ridică greutatea' : 'coboară greutatea', x, 725, 25, C.cream);
      });
    },
  };
}
// N2: un singur traseu EMG, cu scala; ritm regulat (perioada 20 ms), fără nume
export function stPiper() {
  srand(77); const M = []; for (let x = 90; x < 930; x += 30 + (rnd() - 0.5) * 4) M.push([x, 0.86 + rnd() * 0.22]);
  const P = []; for (let x = 80; x <= 930; x += 1) { let v = (rnd() - 0.5) * 0.05; M.forEach(([c, a]) => { v += a * mupShape((x - c) / 15.5, 1); }); P.push([x, 420 - v * 172]); }
  return {
    home: HOME, anchors: [],
    draw(g) {
      txt(g, 'Traseu EMG înregistrat în contracție', 500, 130, 28, C.hi);
      chart(g, 60, 200, 890, 440); trace(g, P, 1, C.cream, 3.5);
      scale(g, 230, 890, 150, 218, '100 ms', '1000 µV');
    },
  };
}
// N3: trasee pe trei stări, trei mușchi, fără diagnostic
export function stFig3() {
  const CX = [180, 500, 820], RY = [330, 530, 730], RL = ['repaus', 'contracție ușoară', 'contracție maximă'];
  const K = [['fib', 'giant', 'reduced'], ['rest', 'simple', 'full'], ['rest', 'polyph', 'myoFull']], AM = [[34, 92, 62], [40, 88, 44], [40, 44, 40]];
  const SC = [['100 µV', '1 mV', '5 mV'], ['100 µV', '1 mV', '1 mV'], ['100 µV', '500 µV', '500 µV']];
  const P = CX.map((cx, c) => RY.map((y, r) => emgPts(K[c][r], cx - 135, cx + 135, y, AM[c][r], 61 + c * 5 + r)));
  return {
    home: HOME, anchors: [],
    draw(g) {
      ['pacientul 1', 'pacientul 2\nmușchiul drept', 'pacientul 2\nmușchiul stâng'].forEach((s, c) => txt(g, s, CX[c], 130, 24, C.hi));
      RY.forEach((y, r) => { txt(g, RL[r], 500, y - 98, 21, C.cream); CX.forEach((cx, c) => { chart(g, cx - 148, y - 76, 296, 152); trace(g, P[c][r], 1, C.cream, 2.6); line(g, [[cx + 138, y - 68], [cx + 138, y - 46]], 4, C.yellow, { noOut: true }); ptxt(g, SC[c][r], cx + 128, y - 60, 16, C.yellow, { align: 'right' }); }); });
      txt(g, 'electrod de profunzime · atenție la scale', 500, 860, 20, C.dim);
    },
  };
}
// Figura 3, jos: traseele cu numele lor (slide-ul „Ce arată EMG-ul”)
export function fig3Trasee() {
  const CX = [185, 500, 815], RY = [325, 545, 765], RL = ['repaus', 'contracție ușoară', 'contracție maximă'];
  const K = [['rest', 'simple', 'full'], ['fib', 'giant', 'reduced'], ['fib1', 'polyph', 'myoFull']], AM = [[40, 88, 44], [40, 80, 60], [40, 42, 38]];
  const TG = [['fără activitate', 'potențiale bifazice', 'interferențial'], ['fibrilații', 'unde gigante', 'interferențial redus'], ['fibrilație', 'mici, polifazice', 'interferențial prezent']];
  const P = CX.map((cx, c) => RY.map((y, r) => emgPts(K[c][r], cx - 138, cx + 138, y + 18, AM[c][r], 21 + c * 3 + r)));
  return {
    home: HOME,
    anchors: RY.map((y) => [40, y - 78]),
    draw(g, t, b) {
      [['normal', C.cream], ['boala\nneuronului motor', C.orange], ['miopatie', C.muscle]].forEach(([s, col], c) => txt(g, s, CX[c], 155, 24, col));
      RY.forEach((y, r) => { const lit = b.i === r; g.save(); g.globalAlpha *= b.i < 0 || lit ? 1 : 0.6; txt(g, RL[r], 500, y - 100, 21, lit ? C.hi : C.cream); CX.forEach((cx, c) => { chart(g, cx - 150, y - 78, 300, 156); trace(g, P[c][r], 1, C.cream, 2.4); ptxt(g, TG[c][r], cx, y - 54, 20, c ? C.hi : C.dim); }); g.restore(); });
    },
  };
}
// N4: A preparatul stimulat, B secusa cu axa timpului, C intensități crescătoare
export function stSecusa() {
  const X = (ms) => 480 + ms * 2.35, Q = []; for (let ms = 0; ms <= 180; ms += 1) Q.push([X(ms), 400 - 210 * tw(ms < 10 ? 0 : 8 + (ms - 10) * 90 / 120)]);
  const R = [0, 0, 0.3, 0.65, 1, 1], XS = (i) => 140 + i * 148;
  return {
    home: HOME, anchors: [],
    draw(g) {
      panel(g, 40, 60, 370, 440, { r: 22 }); txt(g, 'A', 75, 100, 34, C.hi);
      line(g, [[230, 110], [215, 170], [240, 230]], 9, EF, { noOut: true }); pill(g, 230, 100, 90, 36, C.bone, null, { r: 10 });
      g.save(); g.beginPath(); g.moveTo(240, 230); g.bezierCurveTo(330, 280, 320, 400, 240, 445); g.bezierCurveTo(160, 400, 150, 280, 240, 230); g.fillStyle = C.muscle; g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 5; g.stroke(); g.restore(); line(g, [[240, 445], [240, 485]], 8, C.tendon, { noOut: true });
      [[212, 158], [222, 186]].forEach(([x, y]) => { line(g, [[x - 90, y], [x - 8, y]], 4, C.dim, { noOut: true }); dot(g, x - 4, y, 8, '#FFFFFF', { ow: 2 }); }); txt(g, 'stimul', 100, 215, 20, C.orange);
      chart(g, 440, 60, 510, 440); txt(g, 'B', 475, 100, 34, C.hi); trace(g, Q, 1, C.cream, 5);
      MK(g, X(0), 440, 412, 6); [0, 20, 40, 60, 80, 100, 120, 140, 160, 180].forEach((m) => { MK(g, X(m), 443, 452, 2, C.dim); ptxt(g, String(m), X(m), 470, 16, C.cream); }); ptxt(g, 'ms', X(191), 448, 16, C.cream);
      chart(g, 40, 530, 910, 360); txt(g, 'C', 75, 570, 34, C.hi);
      R.forEach((r, i) => { const P = []; for (let ms = 0; ms <= 100; ms += 2) P.push([XS(i) - 45 + ms * 0.95, 730 - 150 * r * tw(ms)]); trace(g, P, 1, C.cream, 5); const h = 14 + i * 13; g.save(); g.fillStyle = C.orange; g.fillRect(XS(i) - 12, 850 - h, 24, h); g.restore(); txt(g, String(i + 1), XS(i), 870, 22, C.cream); });
      ptxt(g, 'intensitatea stimulului', 500, 750, 17, C.orange);
    },
  };
}
// N5: patru miograme, fără nume; scala de timp e doar la A și B
export function stMio() {
  const PX = 1.5, box = [[40, 60], [510, 60], [40, 350], [510, 350]];
  const st = [[20, 170], [20, 70], Array.from({ length: 5 }, (_, k) => 15 + k * 58), Array.from({ length: 20 }, (_, k) => 15 + k * 13)];
  const P = st.map((s, k) => { const [x, y] = box[k], Q = []; for (let ms = 0; ms <= 280; ms += 1) Q.push([x + 10 + ms * PX, y + 195 - (k < 2 ? 100 * sup2(ms, s) : 90 * myo(ms, s))]); return Q; });
  // E: stimulare subtetanică îndelungată (același model ca pe slide-ul oboselii)
  const T0 = [20, ...Array.from({ length: 11 }, (_, i) => 280 + i * 105)], AA = T0.map((_, i) => (i ? 1 - 0.045 * (i - 1) : 1)), DD = T0.map((_, i) => (i ? 1 + 0.06 * (i - 1) : 1));
  const F = (ms) => T0.reduce((s, t0, i) => s + (ms >= t0 ? AA[i] * tw((ms - t0) / DD[i]) : 0), 0), Z = []; for (let ms = 0; ms <= 1560; ms += 2) Z.push([55 + ms * 0.57, 860 - 150 * F(ms)]);
  return {
    home: HOME, anchors: [],
    draw(g) {
      box.forEach(([x, y], k) => {
        chart(g, x, y, 440, 270); trace(g, P[k], 1, C.cream, 5); txt(g, 'ABCD'[k], x + 32, y + 38, 34, C.hi);
        st[k].forEach((m) => MK(g, x + 10 + m * PX, y + 222, y + 204, k === 3 ? 3 : 5));
        if (k < 2) { const a = x + 10 + st[k][0] * PX, b2 = x + 10 + st[k][1] * PX; line(g, [[a, y + 232], [b2, y + 232]], 3, C.yellow, { noOut: true }); ptxt(g, st[k][1] - st[k][0] + ' ms', (a + b2) / 2 + (k ? 60 : 0), y + 250, 19, C.yellow); }
      });
      chart(g, 40, 640, 910, 260); trace(g, Z, 1, C.cream, 4); txt(g, 'E', 72, 678, 34, C.hi); T0.forEach((m) => MK(g, 55 + m * 0.57, 892, 876, 4));
    },
  };
}
// N6: distanțele și latențele, cu alte cifre decât pe slide
export function stEng() {
  return { home: HOME, anchors: [], draw(g) { engFig(g, { d1: 8, d3: 26, l1: 3.5, l3: 9.5 }); txt(g, 'nervul ulnar, stimulat în S1 și în S3', 500, 850, 22, C.cream, { w: 700 }); } };
}
