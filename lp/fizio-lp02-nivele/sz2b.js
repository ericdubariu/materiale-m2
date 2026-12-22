// Scene Fiziologie LP 2 (Modulul 2), partea 2: câmpul vizual, pata oarbă, perimetrul, sacadele, electrooculograma + figurile stațiilor lor.
// Convenții: aria văzută = alb, aria nevăzută = gri închis · mișcarea ochilor = portocaliu, fixarea = alb · electrodul pozitiv = roșu, cel negativ = alb
// (culorile firelor din LP) · irisul = violet, ca în partea 1 · traseele = alb, pe negru.
import { HOME, C, OUT, INK, panel, txt, dot, ell, arr, ring, line, polyCut, chart, trace, dashed, ptxt, on, act, dimA, clamp, lerp, ease, lbl } from './zk.js';
const IRIS = '#B14DFF', RET = '#FF9A6B', NEV = '#3A3A3A', EPLUS = '#FF4D4D', LUM = '#FFD600';
const A06 = (b, k) => dimA(b, k, 0.6);

/* ================= câmpul vizual ================= */
// eye 'D' = temporal la dreapta; o.k = cât de larg (îngustare); o.half: 'st' | 'dr' = jumătatea care lipsește; o.scot = [dx, dy, r] scotom; o.oarba
const raza = (a, R, eye, k = 1) => { const c = Math.cos(a) * (eye === 'D' ? 1 : -1), s = Math.sin(a); const lat = c > 0 ? 0.97 : 0.6, up = s < 0 ? 0.58 : 0.76; return R * k / Math.sqrt((c / lat) ** 2 + (s / up) ** 2); };
export function camp(g, cx, cy, R, eye, o = {}) {
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fillStyle = NEV; g.fill(); g.clip();
  g.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2, r = raza(a, R, eye, o.k); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.fillStyle = '#FFFFFF'; g.fill(); if (o.half) { g.fillStyle = NEV; g.fillRect(o.half === 'st' ? cx - R : cx, cy - R, R, 2 * R); }
  g.strokeStyle = 'rgba(128,128,128,.55)'; g.lineWidth = 2; for (let r = 1; r <= 3; r++) { g.beginPath(); g.arc(cx, cy, R * r / 3, 0, 7); g.stroke(); } for (let a = 0; a < 6; a++) { const q = a * Math.PI / 6; g.beginPath(); g.moveTo(cx - R * Math.cos(q), cy - R * Math.sin(q)); g.lineTo(cx + R * Math.cos(q), cy + R * Math.sin(q)); g.stroke(); }
  g.restore(); ell(g, cx, cy, R, R, null, { ow: 5 });
  const bx = cx + (eye === 'D' ? 1 : -1) * R * 0.17;
  if (o.oarba !== false && !(o.half && (o.half === 'dr') === (eye === 'D'))) ell(g, bx, cy + R * 0.02, Math.max(5, R * 0.035), Math.max(8, R * 0.06), '#000000', { ow: 0 });
  if (o.scot) o.scot.forEach(([dx, dy, r]) => ell(g, cx + dx * R, cy + dy * R, r * R, r * R * 0.8, '#000000', { ow: 4, stroke: C.pink }));
  return { bx, by: cy + R * 0.02 };
}
export function field() {
  return {
    home: HOME, anchors: [[500, 480], [500, 175], [360, 610]],
    draw(g, t, b) {
      const E = camp(g, 500, 480, 300, 'D'); const a = A06(b, 1);
      txt(g, 'arcada sprâncenoasă', 500, 132, 25, C.hi, { alpha: a }); txt(g, 'pomeții obrajilor', 500, 822, 25, C.hi, { alpha: a });
      txt(g, 'piramida\nnazală', 105, 480, 25, C.hi, { alpha: a }); txt(g, 'lateral:\ndeschis', 890, 440, 25, C.hi, { alpha: a }); arr(g, 815, 515, 955, 515, C.hi, 7, a);
      txt(g, 'nazal', 250, 480, 24, C.cream); ptxt(g, 'temporal', 690, 400, 24, INK); ptxt(g, 'pata oarbă', E.bx + 80, E.by + 44, 20, INK);
      if (on(b, 0)) ring(g, 520, 495, 250, 225, 0.9);
      if (act(b, 2)) ['#FF4D4D', '#00E676', '#2F7BFF'].forEach((c, k) => dot(g, 415 + k * 60, 610, 21, c, { ow: 4 }));
      txt(g, 'ochiul drept', 500, 872, 24, C.cream);
    },
  };
}
export function fieldDef() {
  const P = [[60, 130], [510, 130], [60, 520], [510, 520]], N = ['scotom', 'pata oarbă: normal', 'hemianopsie: ambii ochi', 'câmp îngustat'];
  return {
    home: HOME, anchors: P.map(([x, y]) => [x + 36, y + 38]),
    draw(g, t, b) {
      P.forEach(([x, y], k) => {
        const lit = on(b, k); g.save(); g.globalAlpha *= A06(b, k);
        panel(g, x, y, 430, 370, { fill: lit ? 'rgba(255,214,0,.12)' : C.panel, stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3, r: 20 });
        if (k === 0) camp(g, x + 225, y + 170, 130, 'D', { scot: [[-0.12, 0.3, 0.17]] });
        if (k === 1) { const E = camp(g, x + 225, y + 170, 130, 'D'); ring(g, E.bx, E.by, 24, 26, 0.9); }
        if (k === 2) { camp(g, x + 118, y + 175, 92, 'S', { half: 'dr' }); camp(g, x + 318, y + 175, 92, 'D', { half: 'dr' }); txt(g, 'stâng', x + 118, y + 292, 19, C.cream); txt(g, 'drept', x + 318, y + 292, 19, C.cream); }
        if (k === 3) camp(g, x + 225, y + 170, 130, 'D', { k: 0.45 });
        txt(g, N[k], x + 215, y + 335, 25, C.cream); g.restore();
      });
    },
  };
}
export function mariotte() {
  const XP = 330, XC = 650, YP = 395, TG = 0.8;
  return {
    home: HOME, anchors: [[165, 160], [268, 165], [492, 595], [712, 165]],
    draw(g, t, b) {
      const dr = b.i === 3, D0 = 490, D1 = 305, d = b.i === 1 ? lerp(D0, D1, ease(clamp((b.bt - 0.5) / 4.5))) : b.i === 0 ? D0 : 400;
      const ex = dr ? XP : XC, dir = dr ? 1 : -1, hx = ex + dir * d * TG, tx = dr ? XC : XP, gone = Math.abs(hx - tx) < 48, ey = YP + d;
      panel(g, 200, 130, 600, 190, { fill: '#FFFFFF', stroke: '#FFFFFF', lw: 0, r: 8 });
      if (!(gone && !dr)) { g.save(); g.fillStyle = INK; g.fillRect(XP - 38, 187, 76, 76); g.restore(); } if (!(gone && dr)) dot(g, XC, 225, 40, INK, { ow: 0 });
      if (gone) ring(g, tx, 225, 58, 58, 0.9);
      line(g, [[190, YP], [810, YP]], 9, '#FFFFFF', { noOut: true }); line(g, [[XP - 38, YP], [XP + 38, YP]], 20, C.dim, { noOut: true }); line(g, [[XC - 38, YP], [XC + 38, YP]], 20, C.dim, { noOut: true }); txt(g, 'coala, văzută de sus', 860, YP + 34, 18, C.cream);
      line(g, [[ex, ey - 24], [ex, YP]], 4, LUM, { noOut: true }); dashed(g, ex, ey - 6, hx, YP, C.orange, 4);
      dot(g, ex, ey, 38, '#FFFFFF', { ow: 0 }); g.save(); g.strokeStyle = RET; g.lineWidth = 8; g.beginPath(); g.arc(ex, ey, 34, 0.35, Math.PI - 0.35); g.stroke(); g.restore(); dot(g, ex, ey - 33, 14, IRIS, { ow: 0 }); dot(g, ex, ey - 38, 6, INK, { ow: 0 });
      { const q = Math.atan2(YP - ey, hx - ex); dot(g, ex - Math.cos(q) * 34, ey - Math.sin(q) * 34, 9, C.orange, { ow: 3 }); }
      txt(g, dr ? 'ochiul drept' : 'ochiul stâng', ex + (dr ? -128 : 128), ey, 23, C.cream); txt(g, 'privirea', ex + (dr ? -58 : 58), YP + 190, 20, LUM);
      txt(g, 'direcția\npetei oarbe', dr ? 715 : 265, 640, 21, C.orange);
      if (gone) txt(g, dr ? 'cercul a dispărut' : 'pătratul a dispărut', dr ? 640 : 300, 800, 26, C.hi); else if (b.i === 1 && d < 339) txt(g, 'pătratul a reapărut', 300, 800, 26, C.hi);
    },
  };
}
export function perimeter() {
  const cx = 500, cy = 460, R = 290;
  return {
    home: HOME, anchors: [[405, 445], [150, 330], [690, 640]],
    draw(g, t, b) {
      g.save(); g.lineCap = 'round'; g.strokeStyle = '#8A8A8A'; g.lineWidth = 24; g.beginPath(); g.arc(cx, cy, R, Math.PI, 0); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; for (let k = 0; k <= 18; k++) { const a = Math.PI + k * Math.PI / 18; g.beginPath(); g.moveTo(cx + (R - 12) * Math.cos(a), cy + (R - 12) * Math.sin(a)); g.lineTo(cx + (R + 12) * Math.cos(a), cy + (R + 12) * Math.sin(a)); g.stroke(); } g.restore();
      dot(g, cx, cy - R, 20, '#FFFFFF', { ow: 4 }); txt(g, 'bila albă', cx + 100, cy - R - 32, 22, C.cream);
      dashed(g, cx, cy - 66, cx, cy - R + 26, LUM, 4, 1);
      // capul văzut de sus, cu ochiul drept acoperit
      ell(g, cx, cy + 6, 62, 70, C.skin, { ow: 5 }); ell(g, cx, cy - 66, 13, 14, C.skin, { ow: 4 }); dot(g, cx - 26, cy - 50, 10, '#FFFFFF', { ow: 0 }); dot(g, cx - 25, cy - 54, 5, IRIS, { ow: 0 }); line(g, [[cx + 12, cy - 58], [cx + 44, cy - 42]], 12, INK, { noOut: true });
      const a = lerp(Math.PI, Math.PI * 1.17, b.i === 1 ? ease(clamp((b.bt - 0.5) / 3)) : b.i === 0 ? 0 : 1), ox = cx + R * Math.cos(a), oy = cy + R * Math.sin(a);
      line(g, [[ox - 60 * Math.cos(a) * -1, oy + 60 * Math.sin(a)], [ox, oy]], 7, C.orange, { noOut: true }); dot(g, ox, oy, 17, C.orange, { ow: 4 });
      if (on(b, 1)) { if (b.bt > 3.5) { dashed(g, cx - 26, cy - 54, ox, oy, C.orange, 4); txt(g, 'aici îl vede: notezi unghiul', 300, 590, 24, C.hi); } else txt(g, 'spre centru', 170, 545, 24, C.hi); }
      const u = b.i === 2 ? clamp(b.bt / 3.6) : b.i < 0 ? 1 : 0, gx = 560, gy = 750, rr = 135, n = 36, ks = Math.floor(u * n), A = b.i < 0 || b.i === 2 ? 1 : 0.6;
      g.save(); g.globalAlpha *= A; g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; for (let r = 1; r <= 3; r++) { g.beginPath(); g.arc(gx, gy, rr * r / 3, 0, 7); g.stroke(); }
      if (u >= 1) { g.beginPath(); for (let i = 0; i <= n; i++) { const q = i / n * Math.PI * 2 + Math.PI, r = raza(q, rr, 'S'); const x = gx + Math.cos(q) * r, y = gy + Math.sin(q) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.fillStyle = 'rgba(255,255,255,.22)'; g.fill(); }
      for (let i = 0; i < ks; i++) { const q = i / n * Math.PI * 2 + Math.PI, r = raza(q, rr, 'S'); dot(g, gx + Math.cos(q) * r, gy + Math.sin(q) * r, 6, C.orange, { ow: 0 }); } g.restore();
      txt(g, 'graficul: câte un\npunct la fiecare 10°', 255, 740, 23, C.cream, { alpha: A }); if (u >= 1 && b.i === 2) txt(g, 'câmpul vizual', 825, 760, 25, C.hi);
    },
  };
}

/* ================= sacadele ================= */
export function reading() {
  const WD = ['MIȘCAREA', 'SACADATĂ:', 'PRIVIREA', 'SARE', 'DINTR-UN', 'LOC'];
  return {
    home: HOME, anchors: [[60, 176], [60, 372], [60, 590], [60, 800]],
    draw(g, t, b) {
      const a0 = A06(b, 0); g.save(); g.globalAlpha *= a0; g.font = '800 25px Inter'; const w = WD.map((s) => g.measureText(s).width); let x = 100; const c = w.map((v) => { const q = x + v / 2; x += v + 24; return q; });
      WD.forEach((s, k) => txt(g, s, c[k], 235, 25, C.cream)); c.forEach((p, k) => { if (k) { g.strokeStyle = C.orange; g.lineWidth = 5; g.beginPath(); g.moveTo(c[k - 1], 200); g.quadraticCurveTo((p + c[k - 1]) / 2, 130, p, 200); g.stroke(); } }); c.forEach((p) => dot(g, p, 200, 10, '#FFFFFF', { ow: 0 })); g.restore();
      const a1 = A06(b, 1); panel(g, 60, 330, 880, 150, { stroke: on(b, 1) ? C.hi : C.panelS, lw: on(b, 1) ? 5 : 3, alpha: a1 });
      g.save(); g.globalAlpha *= a1; g.fillStyle = '#FFFFFF'; g.fillRect(120, 385, 684, 56); g.fillStyle = C.orange; g.fillRect(804, 385, 76, 56); ptxt(g, 'fixare: cca 90%', 460, 414, 27, INK); txt(g, 'mișcare: cca 10%', 760, 357, 23, C.orange); g.restore();
      const a2 = A06(b, 2); g.save(); g.globalAlpha *= a2; chart(g, 60, 510, 880, 220);
      let X = 100, Y = 700; for (let i = 0; i < 9; i++) { line(g, [[X, Y], [X + 80, Y]], 6, '#FFFFFF', { noOut: true }); if (i < 8) line(g, [[X + 80, Y], [X + 89, Y - 18]], 6, C.orange, { noOut: true }); X += 89; Y -= 18; }
      txt(g, 'saltul: imagini suprimate', 740, 695, 23, C.orange); txt(g, 'palierul: fixarea', 260, 545, 23, C.cream); g.restore();
      const a3 = A06(b, 3); panel(g, 60, 760, 880, 130, { stroke: on(b, 3) ? C.hi : C.panelS, lw: on(b, 3) ? 5 : 3, alpha: a3 });
      txt(g, 'atent: multe sacade, începutul cuvântului\nneatent: puține sacade, mijlocul cuvântului', 510, 826, 25, C.cream, { alpha: a3, w: 700 });
    },
  };
}
export function saccade() {
  const x0 = 150, ms = 1.7, X = (m) => x0 + m * ms, YB = 490, YT = 245;
  return {
    home: HOME, anchors: [[92, 300], null, [92, 742]],
    draw(g, t, b) {
      chart(g, 60, 125, 880, 450);
      const u = b.i === 0 ? clamp(b.bt / 2.8) : 1, P = []; for (let m = -30; m <= 440; m += 2) { const s = m < 200 ? 0 : m < 280 ? (1 - Math.cos(Math.PI * (m - 200) / 80)) / 2 : 1; P.push([X(m), YB - s * (YB - YT)]); }
      dashed(g, X(0), 180, X(0), 560, LUM, 4); txt(g, 'stimulul', X(0) + 8, 158, 22, LUM);
      trace(g, P, u, '#FFFFFF', 6); line(g, polyCut(P.filter((p) => p[0] >= X(200) && p[0] <= X(280)), clamp((u - 0.42) * 3)), 7, C.orange, { noOut: true });
      if (u >= 1) {
        arr(g, X(125), 535, X(4), 535, C.cream, 4); arr(g, X(75), 535, X(196), 535, C.cream, 4); txt(g, 'latența 200 ms', X(100), 512, 23, C.cream);
        dashed(g, X(200), 200, X(200), 560, C.dim, 2); dashed(g, X(280), 200, X(280), 560, C.dim, 2); txt(g, 'durata 80 ms', X(240), 180, 23, C.orange);
        arr(g, X(330), 370, X(330), YT + 6, C.green, 5); arr(g, X(330), 370, X(330), YB - 4, C.green, 5); txt(g, 'amplitudinea\n20°', X(330) + 105, 375, 23, C.green);
      }
      const T5 = [[10, 40, 250], [20, 60, 333], [30, 80, 375], [40, 100, 400], [50, 120, 417], [60, 140, 429]], lit = on(b, 2);
      panel(g, 60, 610, 880, 270, { stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3 });
      if (lit) { g.save(); g.fillStyle = 'rgba(255,214,0,.16)'; g.fillRect(64, 705, 872, 76); g.restore(); }
      ['unghiul (°)', 'durata (ms)', 'viteza (°/s)'].forEach((h, j) => txt(g, h, 128, 662 + j * 82, 23, C.hi, { align: 'left' })); T5.forEach((r, i) => r.forEach((v, j) => txt(g, String(v), 382 + i * 98, 662 + j * 82, 27, C.cream)));
    },
  };
}
export function pendulum() {
  const P1 = [], P2 = []; const f = (x) => Math.exp(-x / 900) * Math.cos(x / 42);
  for (let x = 0; x <= 790; x += 3) P1.push([100 + x, 320 - 105 * f(x)]);
  { let y = 650 - 105 * f(0); for (let x = 0; x <= 780; x += 27) { P2.push([100 + x, y]); y = 650 - 100 * f(x + 20) + ((x * 7) % 41) - 20; P2.push([100 + x + 5, y]); P2.push([100 + x + 15, y + ((x * 3) % 17) - 8]); } }
  return {
    home: HOME, anchors: [[60, 175], [60, 505], [60, 842]],
    draw(g, t, b) {
      const u1 = b.i === 0 ? clamp(b.bt / 3.2) : 1, u2 = b.i < 0 || b.i > 1 ? 1 : b.i === 1 ? clamp(b.bt / 3.2) : 0;
      chart(g, 60, 135, 880, 320); chart(g, 60, 480, 880, 320);
      trace(g, P1, u1, '#FFFFFF', 6); trace(g, P2, u2, '#FFFFFF', 6);
      txt(g, 'pendula reală: lină', 640, 172, 26, C.green); txt(g, 'pendula imaginată: sacadată', 610, 517, 26, C.orange, { alpha: b.i === 0 ? 0.6 : 1 });
      if (act(b, 2)) txt(g, 'urmărirea lină, alterată ex. în schizofrenie', 520, 842, 26, C.pink);
    },
  };
}

/* ================= electrooculograma ================= */
const elec = (g, x, y, k, r = 17) => { dot(g, x, y, r, k === '+' ? EPLUS : k === '-' ? '#FFFFFF' : '#000000', { ow: 4 }); if (k !== 'n') ptxt(g, k === '+' ? '+' : '−', x, y + 1, r * 1.7, INK); };
export function dipole() {
  return {
    home: HOME, anchors: [[500, 150], [803, 285], [92, 768], [92, 852]],
    draw(g, t, b) {
      const A = 0.55, q = (tt) => (b.i === 1 ? A * ease(clamp((tt - 0.6) / 1.4)) : 0), ang = q(b.bt), cx = 500, cy = 340;
      dot(g, cx, cy, 128, '#FFFFFF', { ow: 0 }); g.save(); g.translate(cx, cy); g.rotate(ang);
      g.strokeStyle = RET; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 116, 0.35, Math.PI - 0.35); g.stroke(); g.beginPath(); g.ellipse(0, -112, 58, 38, 0, 0, 7); g.fillStyle = '#00415C'; g.fill(); g.fillStyle = 'rgba(0,183,255,.62)'; g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 4; g.stroke(); line(g, [[-40, -84], [-14, -84]], 13, IRIS, { noOut: true }); line(g, [[14, -84], [40, -84]], 13, IRIS, { noOut: true }); g.restore();
      const p = [cx + Math.sin(ang) * 52, cy - Math.cos(ang) * 52], m = [cx - Math.sin(ang) * 62, cy + Math.cos(ang) * 62]; ptxt(g, '+', p[0], p[1], 62, EPLUS); ptxt(g, '−', m[0], m[1], 62, INK);
      elec(g, 255, 330, '-', 34); elec(g, 745, 330, '+', 34); txt(g, 'electrodul alb (−)', 225, 405, 20, C.cream); txt(g, 'electrodul roșu (+)', 775, 405, 20, C.cream);
      txt(g, 'corneea: polul +', 690, 140, 25, EPLUS); txt(g, 'spatele: polul −', 500, 500, 24, C.cream);
      chart(g, 110, 535, 800, 195); dashed(g, 120, 660, 900, 660, C.dim, 2); ptxt(g, '0', 885, 684, 20, C.cream);
      const P = []; for (let i = 0; i <= 150; i++) P.push([120 + i * 5.1, 660 - (b.i === 1 ? q(i / 150 * 4) / A * 88 : 0)]); trace(g, P, b.i === 1 ? clamp(b.bt / 4) : 1, '#FFFFFF', 6);
      txt(g, b.i === 1 ? 'spre electrodul roșu: potențial pozitiv' : 'privirea drept înainte: 0', 450, 703, 23, C.hi);
      txt(g, '0,4–1,0 mV · tipic 5–20 µV · acuratețe 2°', 520, 768, 24, C.cream, { alpha: b.i === 3 || b.i === 1 || b.i === 0 ? 0.6 : 1 }); txt(g, 'merge și pe întuneric · potențialul variază', 520, 852, 24, C.cream, { alpha: b.i >= 0 && b.i < 3 ? 0.6 : 1 });
    },
  };
}
// fața văzută din față: ochiul drept al subiectului e la stânga imaginii; gx, gy = privirea (dreapta subiectului = +1, sus = +1)
function fata(g, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); line(g, [[0, 120], [0, 205]], 90, C.skin); ell(g, 0, 0, 130, 172, C.skin, { ow: 6 }); g.fillStyle = '#5A3A22'; g.beginPath(); g.ellipse(0, -92, 131, 92, 0, Math.PI, 0); g.quadraticCurveTo(0, -128, -131, -92); g.fill();
  [-56, 56].forEach((dx) => { ell(g, dx, -18, 36, 21, '#FFFFFF', { ow: 3, stroke: INK }); g.save(); g.beginPath(); g.ellipse(dx, -18, 35, 20, 0, 0, 7); g.clip(); const px = dx - (o.gx || 0) * 18, py = -18 - (o.gy || 0) * 11; dot(g, px, py, 15, IRIS, { ow: 0 }); dot(g, px, py, 7, INK, { ow: 0 }); g.restore(); line(g, [[dx - 30, -54], [dx + 30, -54]], 8, '#5A3A22', { noOut: true }); });
  g.strokeStyle = INK; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-10, 48); g.quadraticCurveTo(0, 56, 10, 48); g.stroke(); g.beginPath(); g.moveTo(-34, 92); g.quadraticCurveTo(0, 106, 34, 92); g.stroke();
  if (o.or) { elec(g, -112, -18, '+'); elec(g, 112, -18, '-'); } if (o.ve) { elec(g, -56, -78, '+'); elec(g, -56, 24, '-'); } if (o.ne) elec(g, 14, -78, 'n', 13);
  g.restore();
}
export function eogFace() {
  return {
    home: HOME, anchors: [[62, 180], [532, 180], [322, 296], [92, 852]],
    draw(g, t, b) {
      const a0 = A06(b, 0), a1 = A06(b, 1);
      [[60, 'orizontal', { or: 1, ne: 1 }, a0, 0], [530, 'vertical', { ve: 1, ne: 1 }, a1, 1]].forEach(([x, n, o, a, k]) => {
        panel(g, x, 140, 410, 660, { stroke: on(b, k) ? C.hi : C.panelS, lw: on(b, k) ? 5 : 3, alpha: a }); txt(g, n, x + 215, 182, 31, C.cream); fata(g, x + 205, 420, 1.1, o);
        txt(g, k ? 'sus: roșu, pozitiv\njos: alb, negativ' : 'dreapta: roșu, pozitiv\nstânga: alb, negativ', x + 205, 750, 25, C.cream, { alpha: a });
      });
      if (on(b, 2)) { ring(g, 280, 334, 30, 30, 0.9); ring(g, 750, 334, 30, 30, 0.9); }
      txt(g, 'capul nu se mișcă deloc, doar ochii', 520, 852, 26, on(b, 3) ? C.hi : C.cream, { alpha: A06(b, 3) });
    },
  };
}
// privirile, pe punct: [început, sfârșit, gx, gy] în secunde (6 s pe ecran)
const G = [[[1, 1.7, 1, 0], [2.2, 2.9, -1, 0], [3.5, 4.2, 0, 1], [4.7, 5.4, 0, -1]], [[1.1, 2.3, 1, 0], [3.4, 4.8, 0, 1]], [[1.1, 2.3, -1, 0], [3.4, 4.8, 0, -1]], [[1.1, 2.3, 0, -0.45], [3.4, 4.8, 0, -1]]];
const priv = (L, tt) => { let x = 0, y = 0; L.forEach(([a, z, gx, gy]) => { const k = ease(clamp((tt - a) / 0.09)) - ease(clamp((tt - z) / 0.09)); x += gx * k; y += gy * k; }); return [x, y]; };
const zg = (tt) => 2.2 * Math.sin(tt * 31) + 1.6 * Math.sin(tt * 53 + 1);
function trasee(g, L, u, YH, YV, h, o = {}) {
  const X = (tt) => 90 + tt / 6 * 820, HH = o.hh || 190; [[YH, 0, 'orizontal'], [YV, 1, 'vertical']].forEach(([y, c, n]) => {
    chart(g, 70, y - HH / 2, 860, HH); dashed(g, 80, y, 920, y, C.dim, 2); const P = []; for (let tt = 0; tt <= 6; tt += 0.02) P.push([X(tt), y - priv(L, tt)[c] * h - zg(tt + c)]); trace(g, P, u, '#FFFFFF', 5); txt(g, n, 108, y - HH / 2 + 24, 23, C.hi, { align: 'left' });
  }); return X;
}
export function eogTrace() {
  return {
    home: HOME, anchors: [[62, 502], [392, 203], [628, 335], [62, 708]],
    draw(g, t, b) {
      const k = b.i < 0 ? 0 : b.i, tau = b.i < 0 ? 6 : Math.min(b.bt % 7.5, 6), L = G[k], [gx, gy] = b.i < 0 ? [0, 0] : priv(L, tau);
      fata(g, 500, 290, 0.92, { gx, gy, or: 1, ve: 1 }); txt(g, 'dreapta\nlui', 300, 275, 21, C.cream); txt(g, 'stânga\nlui', 700, 275, 21, C.cream);
      const nm = gx > 0.5 ? 'privește la dreapta' : gx < -0.5 ? 'privește la stânga' : gy > 0.5 ? 'privește în sus' : gy < -0.7 ? 'privește în jos' : gy < -0.3 ? 'privește puțin în jos' : ''; if (nm) txt(g, nm, 825, 160, 24, C.orange);
      const X = trasee(g, L, tau / 6, 590, 795, 66); L.forEach(([a, z, x, y]) => { if (tau > a + 0.3) { const c = x ? x : y, yb = x ? 590 : 795; txt(g, x > 0 ? 'dreapta' : x < 0 ? 'stânga' : y > 0 ? 'sus' : 'jos', X((a + z) / 2), yb + (c > 0 ? 30 : -30), 21, C.orange); } });
    },
  };
}

/* ================= figurile stațiilor ================= */
export function stCamp() {
  return { home: HOME, anchors: [], draw(g) {
    camp(g, 270, 470, 200, 'S', { half: 'st' }); camp(g, 730, 470, 200, 'D', { half: 'dr' });
    txt(g, 'ochiul stâng', 270, 225, 28, C.cream); txt(g, 'ochiul drept', 730, 225, 28, C.cream);
  } };
}
export function stSacade() {   // două rânduri citite: paliere de ~225 ms, salturi de ~25 ms
  const P = []; let x = 90; const lin = 9; for (let r = 0; r < 2; r++) { for (let i = 0; i < lin; i++) { const y = 640 - i * 38; P.push([x, y]); x += 40; P.push([x, y]); x += 4.4; } if (r === 0) x += 4; }
  return { home: HOME, anchors: [], draw(g) {
    chart(g, 70, 200, 860, 530); trace(g, P, 1, '#FFFFFF', 5);
    arr(g, 40, 480, 40, 330, C.hi, 5); arr(g, 40, 480, 40, 620, C.hi, 5); txt(g, 'dreapta', 78, 170, 23, C.hi); txt(g, 'stânga', 78, 762, 23, C.hi); arr(g, 640, 790, 900, 790, C.hi, 5); txt(g, 'timpul', 560, 790, 25, C.hi);
  } };
}
export function stEog() {
  const L = [[0.8, 1.6, 0, -0.45], [2.5, 3.3, 0, 0.6], [4.2, 5.0, 0, -1]];
  return { home: HOME, anchors: [], draw(g) {
    const X = trasee(g, L, 1, 285, 640, 130, { hh: 310 }); [1.2, 2.9, 4.6].forEach((tt, k) => txt(g, String(k + 1), X(tt), k === 1 ? 700 : 590, 34, C.hi));
    arr(g, 660, 850, 890, 850, C.hi, 5); txt(g, 'timpul', 590, 850, 25, C.hi);
  } };
}
