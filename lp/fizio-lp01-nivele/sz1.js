// Scene Fiziologie LP 1 (Modulul 2), pe motorul comun: arcul reflex, mono- și polisinaptic, reflexele osteotendinoase și cutanate,
// semnul Babinski, calea piramidală, reflexograma achileană, timpul de reacție și figurile stațiilor (st*).
import { bg, HOME, C, OUT, INK, panel, txt, pill, dot, ell, arr, ring, line, comet, chart, trace, dashed, ptxt, xmark, head, timer, on, act, dimA, loopT, clamp, lerp, lbl } from './zk.js';

/* ================= piese desenate ================= */
// secțiune transversală prin măduvă: dorsal (posterior) în sus; întoarce punctele utile
export function cord(g, cx, cy, s = 1, o = {}) {
  ell(g, cx, cy, 175 * s, 130 * s, C.white, { ow: 5 });
  const R = [[0, -24], [26, -30], [48, -88], [64, -104], [80, -94], [58, -26], [76, 0], [104, 44], [116, 88], [84, 108], [40, 84], [18, 30], [0, 26]];
  const P = [...R.map(([x, y]) => [cx + x * s, cy + y * s]), ...R.slice().reverse().map(([x, y]) => [cx - x * s, cy + y * s])];
  g.save(); g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  g.fillStyle = o.grey || C.grey; g.fill(); g.strokeStyle = OUT; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke(); g.restore();
  dot(g, cx, cy, 6 * s, INK, { ow: 2 });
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
function soma(g, x, y, r, col, a = 1) { dot(g, x, y, r, col, { ow: 4, alpha: a }); dot(g, x, y, r * 0.38, INK, { ow: 0, alpha: a }); }
// ciocan de reflexe
function hammer(g, x, y, ang) { g.save(); g.translate(x, y); g.rotate(ang); line(g, [[0, 0], [0, -150]], 11, '#CFCFCF'); g.save(); g.translate(0, 0); pill(g, 0, 0, 74, 36, C.orange, null, { r: 16, ow: 5 }); g.restore(); g.restore(); }

// om așezat, din profil (privește spre dreapta); kick = extensia gambei 0…1. Întoarce punctele utile.
export function seated(g, x, y, kick = 0, o = {}) {
  const hip = [x, y], sh = [x - 6, y - 200], kn = [x + 175, y + 6];
  const an = -kick * 0.75, len = 185;
  const ank = [kn[0] + Math.sin(-an) * len * 1, kn[1] + Math.cos(an) * len];
  const toe = [ank[0] + 62 * Math.cos(an), ank[1] + 62 * Math.sin(an) + 8];
  // scaun
  line(g, [[x - 70, y + 40], [x + 120, y + 40]], 14, '#8A8A8A'); line(g, [[x - 60, y + 40], [x - 60, y + 230]], 10, '#8A8A8A'); line(g, [[x + 110, y + 40], [x + 110, y + 230]], 10, '#8A8A8A'); line(g, [[x - 70, y + 40], [x - 70, y - 170]], 12, '#8A8A8A');
  // corp
  line(g, [sh, hip], 64, o.shirt || '#CFCFCF');
  line(g, [hip, kn], 56, o.pants || '#7A7A7A');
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
  line(g, [[x, y - 280], [x, y - 60]], 96, o.shirt || '#CFCFCF');
  line(g, [[x - 26, y - 50], [x - 34, y + 190]], 40, o.pants || '#7A7A7A');
  line(g, [[x + 26, y - 50], [x + 34, y + 190]], 40, o.pants || '#7A7A7A');
  line(g, [[x - 34, y + 190], [x - 34, y + 330]], 32, C.skin); line(g, [[x + 34, y + 190], [x + 34, y + 330]], 32, C.skin);
  line(g, [[x - 34, y + 330], [x - 64, y + 342]], 22, C.skin); line(g, [[x + 34, y + 330], [x + 64, y + 342]], 22, C.skin);
  // brațe: stângul (al nostru) flectat cu palma în sus, dreptul întins
  line(g, [[x - 56, y - 250], [x - 98, y - 120], [x - 30, y - 70]], 28, C.skin);
  line(g, [[x + 56, y - 250], [x + 96, y - 120], [x + 104, y - 10]], 28, C.skin);
  return { elbowL: [x - 98, y - 120], elbowR: [x + 96, y - 120], kneeL: [x - 34, y + 190], kneeR: [x + 34, y + 190], heelL: [x - 34, y + 330], heelR: [x + 34, y + 330] };
}

/* ================= reflexograful: poziția pacientului (static) ================= */
export function raSetup() {
  return {
    home: HOME,
    anchors: [[455, 455], [318, 330], [812, 740], null],
    labels: [lbl([760, 860], 'fotocelula / zona de înregistrare'), lbl([170, 600], 'în genunchi pe scaun')],
    draw(g, t, b) {
      bg(g);
      // scaunul
      line(g, [[150, 520], [520, 520]], 16, '#8A8A8A'); line(g, [[170, 520], [170, 760]], 12, '#8A8A8A'); line(g, [[500, 520], [500, 760]], 12, '#8A8A8A'); line(g, [[150, 520], [150, 200]], 14, '#8A8A8A');
      // pacientul în genunchi, privit din lateral (fața spre stânga, la spătar)
      head(g, 300, 150, 44, { face: false });
      line(g, [[300, 200], [330, 430]], 70, '#CFCFCF');
      line(g, [[300, 260], [200, 300], [160, 270]], 22, C.skin); // mâinile pe spătar
      line(g, [[330, 440], [360, 500]], 56, '#7A7A7A');
      line(g, [[350, 500], [560, 505]], 44, C.skin);  // gamba pe scaun
      line(g, [[560, 505], [600, 590]], 24, C.skin);  // laba atârnă liber
      // tendonul lui Achile + ciocanul
      const hitp = b.i < 0 || on(b, 2) ? Math.max(0, Math.sin(t * 2.4)) : 0;
      { const pv = [730, 310], a0 = Math.atan2(170, -175), a = a0 - 0.55 * (1 - hitp), Lh = 235, hx = pv[0] + Math.cos(a) * Lh, hy = pv[1] + Math.sin(a) * Lh; line(g, [pv, [hx, hy]], 10, '#CFCFCF'); g.save(); g.translate(hx, hy); g.rotate(a + Math.PI / 2); pill(g, 0, 0, 64, 30, C.orange, null, { r: 12 }); g.restore(); dot(g, pv[0], pv[1], 16, C.skin, { ow: 4 }); }
      // reflexograful sub plante
      pill(g, 640, 740, 300, 90, '#2B2B2B', null, { r: 18 });
      g.save(); g.fillStyle = 'rgba(255,214,0,.35)'; g.beginPath(); g.moveTo(560, 700); g.lineTo(720, 700); g.lineTo(650, 600); g.lineTo(590, 600); g.closePath(); g.fill(); g.restore();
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
    anchors: [[90, 560], [245, 690], [290, 420], [560, 420], [790, 720]],
    labels: [lbl([140, 235], 'S'), lbl([190, 690], 'N'), lbl([250, 330], 'C'), lbl([600, 330], 'R'), lbl([800, 600], 'A')],
    draw(g, t, b) {
      bg(g);
      chart(g, 60, 150, 880, 640);
      line(g, [[80, 640], [920, 640]], 2, '#8A8A8A', { noOut: true });
      let n;
      if (b.i < 0) n = Math.floor(RA.length * clamp(loopT(t, 6) * 1.2));
      else { const s = seg[Math.min(b.i, 4)]; n = Math.floor(lerp(s[0], s[1], clamp(b.bt / 2.2))); }
      trace(g, RA.slice(0, Math.max(2, n)), 1);
      const hl = (k) => (on(b, k) ? C.key : C.ink);
      ptxt(g, 'percuție', 140, 750, 18, hl(0)); dashed(g, 140, 640, 140, 260, C.orange, 2, on(b, 0) ? 1 : 0.6);
      ptxt(g, 'monofazic (fotocelulă)', 600, 190, 20, C.ink);
      txt(g, 'timp →', 860, 830, 20, C.cream, { w: 700 });
    },
  };
}

/* ================= semitimpul de relaxare: construcția geometrică (animat) ================= */
export function halfT() {
  const V = [370, 260], O = [370, 640], M = [370, 450];
  // Q = punctul de pe panta descendentă la înălțimea lui M
  let Q = RA[raIdx(371)];
  for (let i = raIdx(371); i < raIdx(700); i++) if (RA[i][1] >= 449.9) { Q = RA[i]; break; }
  const Pp = [Q[0], 640], S = [140, 640];
  return {
    home: HOME,
    anchors: [[330, 260], [330, 450], [M[0] + 85, 420], [Q[0] + 40, 600], [140, 760], null],
    labels: [lbl([V[0], 225], 'V'), lbl([O[0] - 22, 670], 'O'), lbl([M[0] + 28, M[1] + 32], 'M'), lbl([Q[0] + 30, Q[1] - 30], 'Q'), lbl([Pp[0], 670], 'P'), lbl([S[0], 670], 'S')],
    draw(g, t, b) {
      bg(g);
      chart(g, 60, 150, 880, 640);
      line(g, [[80, 640], [920, 640]], 2, '#8A8A8A', { noOut: true });
      trace(g, RA, 1, '#FFFFFF', 4);
      const s = (k) => (b.i < 0 ? clamp(loopT(t, 9) * 5 - k) : b.i > k ? 1 : b.i === k ? clamp(b.bt / 1.8) : 0);
      const red = C.orange;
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
  return {
    home: HOME,
    anchors: [[482, 400], [262, 420], [655, 460]],
    draw(g, t, b) {
      bg(g);
      chart(g, 60, 150, 880, 640);
      line(g, [[80, 640], [920, 640]], 2, '#8A8A8A', { noOut: true });
      const u = (k) => (b.i < 0 ? 1 : b.i === k ? clamp(b.bt / 2.5) : b.i > k ? 1 : 0);
      trace(g, N, b.i < 0 ? 1 : Math.max(u(0), b.i >= 1 ? 1 : 0), C.ink, 6);
      if (b.i < 0 || b.i >= 1) trace(g, Hy, u(1), C.pink, 6);
      if (b.i < 0 || b.i >= 2) { g.save(); g.setLineDash([16, 14]); trace(g, Ho, u(2), C.pink, 6); g.restore(); }
      ptxt(g, 'normal', 505, 200, 24, C.ink);
      if (b.i < 0 || b.i >= 1) ptxt(g, 'hipertiroidie: scurtată', 240, 200, 24, C.pink), line(g, [[130, 232], [350, 232]], 5, C.pink, { noOut: true });
      if (b.i < 0 || b.i >= 2) ptxt(g, 'hipotiroidie: alungită', 770, 200, 24, C.pink), line(g, [[660, 232], [880, 232]], 5, C.pink, { noOut: true, dash: [16, 14] });
pill(g, 300, 846, 360, 56, C.cream, 'sub 40 de ani: 260–340 ms', { size: 21, alpha: dimA(b, 0, 0.6) }); pill(g, 700, 846, 360, 56, C.cream, 'peste 40 de ani: 280–360 ms', { size: 21, alpha: dimA(b, 0, 0.6) });
    },
  };
}


/* ================= timpul de reacție ================= */
export function rtChain() {
  const eye = [170, 330], ctxS = [470, 220], ctxM = [600, 220], hand = [830, 700];
  const P1 = [eye, [300, 260], ctxS], P2 = [ctxM, [700, 330], [760, 520], hand];
  return {
    home: HOME,
    anchors: [[90, 360], [330, 310], [535, 250], [780, 440], [930, 800]],
    draw(g, t, b) {
      bg(g);
      // stimulul (bec)
      const pr = b.i < 0 ? loopT(t, 7) * 5 : b.i + clamp(b.bt / 2.4);
      dot(g, 80, 190, 36, pr < 1.1 ? C.hi : '#6A6A6A', { ow: 5 }); line(g, [[80, 226], [80, 260]], 14, '#8A8A8A');
      // ochiul
      ell(g, eye[0], eye[1], 52, 38, '#FFFFFF', { ow: 5 }); dot(g, eye[0] + 14, eye[1], 17, C.blue, { ow: 3 }); dot(g, eye[0] + 18, eye[1], 8, INK, { ow: 0 });
      if (pr < 1) arr(g, 112, 215, 142, 285, C.hi, 6, 1);
      // creierul
      ell(g, 540, 235, 175, 105, '#FFFFFF', { ow: 5 });
      ell(g, ctxS[0], ctxS[1], 40, 28, act(b, 2) ? C.hi : C.violet, { ow: 3 }); ell(g, ctxM[0], ctxM[1], 40, 28, act(b, 2) ? C.hi : C.violet, { ow: 3 });
      line(g, P1, 8, C.nerveA); line(g, P2, 8, C.nerveE);
      line(g, [ctxS, ctxM], 6, C.inter, { dash: [10, 8] });
      // mâna pe buton
      pill(g, hand[0], hand[1] + 70, 170, 60, '#2B2B2B', null, { r: 16 });
      const press = clamp((pr - 4) * 3);
      dot(g, hand[0], hand[1] + 50, 26, press > 0.5 ? C.key : '#8A8A8A', { ow: 4 });
      line(g, [[hand[0] + 90, hand[1] - 60], [hand[0] + 10, hand[1] + 20 + press * 8]], 34, C.skin);
      if (pr > 1 && pr < 2) comet(g, P1, pr - 1);
      if (pr > 2 && pr < 3) { comet(g, [ctxS, ctxM], pr - 2, C.hi, 9); ring(g, 535, 220, 120, 50, 0.8); }
      if (pr > 3 && pr < 4) comet(g, P2, pr - 3);
      // suma celor 5 etape (fără valori: LP-ul nu le dă)
      ['percepția', 'calea\naferentă', 'latența\ncorticală', 'calea\nmotorie', 'execuția'].forEach((s, k) => { const x = 60 + k * 112, f = clamp(pr - k); panel(g, x, 640, 108, 90, { r: 10 }); if (f > 0) { g.save(); g.fillStyle = [C.yellow, C.nerveA, C.inter, C.nerveE, C.orange][k]; g.beginPath(); g.roundRect(x, 640, 108 * f, 90, 10); g.fill(); g.restore(); } txt(g, s, x + 54, 686, 17, f > 0.6 ? INK : C.cream, { stroke: false }); });
      txt(g, 'timpul de reacție = suma lor', 340, 770, 24, C.hi);
    },
  };
}

export function ruler() {
  return {
    home: HOME,
    anchors: [[325, 620], [462, 172], [462, 442]],
    draw(g, t, b) {
      bg(g);
      const fall = b.i < 0 ? clamp((loopT(t, 4) - 0.25) * 3) : b.i === 0 ? clamp((b.bt - 1) / 1.2) : 1;
      const d = 20.4 * fall * fall; // cm parcurși (accelerat)
      const px = 22; // pixeli pe cm
      const y0 = 140 + d * px;
      // linearul
      g.save(); g.fillStyle = '#FFFFFF'; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.roundRect(220, y0 - 20, 70, 680, 8); g.fill(); g.stroke();
      g.fillStyle = INK; g.font = '700 15px Inter'; g.textAlign = 'left';
      for (let c = 0; c <= 30; c++) { const yy = y0 + 640 - c * px; g.fillRect(220, yy, c % 5 ? 14 : 26, 2); if (c % 5 === 0) g.fillText(String(c), 252, yy + 5); }
      g.restore();
      // mâna celui care prinde (police + arătător la cifra 0)
      const yh = 140 + 640;
      line(g, [[120, yh - 20], [205, yh - 20]], 26, C.skin); line(g, [[120, yh + 20], [205, yh + 20]], 26, C.skin);
      if (fall >= 1) ring(g, 255, yh, 70, 40, 0.9);
      // mâna care ține sus
      line(g, [[380, 100], [300, 120 + (fall > 0 ? -30 : 0)]], 30, C.skin);
      // formula și calculul
      panel(g, 440, 150, 520, 230, { stroke: on(b, 1) ? C.hi : C.panelS, lw: on(b, 1) ? 5 : 3, alpha: act(b, 1) ? 1 : 0.45 });
      txt(g, 'd = ½ g t²   →   t = √(2d / g)', 700, 210, 27, C.hi, { alpha: act(b, 1) ? 1 : 0.45 });
      txt(g, 'd = 20,4 cm = 0,204 m\nt = √(0,408 / 9,81) ≈ 0,204 s = 204 ms', 700, 300, 21, C.cream, { w: 700, alpha: act(b, 1) ? 1 : 0.45 });
      // tabelul de referință
      const R = [['excelent', '< 7,5 cm', '< 124 ms'], ['peste medie', '7,5–15,9', '124–180'], ['medie', '15,9–20,4', '180–204'], ['sub medie', '20,4–28', '204–238'], ['slab', '> 28 cm', '> 238 ms']];
      panel(g, 440, 420, 520, 430, { stroke: on(b, 2) ? C.hi : C.panelS, lw: on(b, 2) ? 5 : 3, alpha: act(b, 2) ? 1 : 0.45 });
      txt(g, 'referință 16–19 ani', 700, 460, 22, C.hi, { alpha: act(b, 2) ? 1 : 0.45 });
      R.forEach((r, k) => { const y = 520 + k * 66, hit = k === 2; r.forEach((c, j) => txt(g, c, 520 + j * 170, y, 19, hit && act(b, 2) ? C.hi : C.cream, { w: 700, alpha: act(b, 2) ? 1 : 0.45 })); });
      txt(g, `${d.toFixed(1).replace('.', ',')} cm`, 120, 690, 24, C.hi);
    },
  };
}

/* ================= primul slide ================= */
export function start1() {
  return {
    home: HOME, anchors: [],
    draw(g, t) {
      const k = Math.max(0, Math.sin(loopT(t, 3) * Math.PI * 2 - 1)) * 0.9;
      const P = seated(g, 130, 440, k);
      hammer(g, P.tendon[0] + 36, P.tendon[1] + 6, 1.15 - k * 0.3);
      chart(g, 530, 230, 430, 330);
      const pts = RA.map(([x, y]) => [530 + (x - 60) * 0.47, 520 - (640 - y) * 0.6]).filter((p) => p[0] < 945);
      trace(g, pts, 1);
      txt(g, 'reflexul rotulian', 270, 760, 24, C.cream); txt(g, 'reflexograma achileană', 745, 760, 24, C.cream);
    },
  };
}

/* ================= arcul reflex (animat) ================= */
export function arc() {
  const rec = [150, 340], gang = [500, 190], dh = [638, 215], vh = [622, 390], mus = [[110, 640], [440, 800]];
  const aff = [rec, [260, 270], [390, 205], gang, [575, 190], dh];
  const inter = [dh, [655, 300], vh];
  const eff = [vh, [560, 470], [440, 560], [300, 710]];
  return {
    home: HOME,
    anchors: [[56, 370], [400, 262], [700, 300], [520, 560], [190, 775], [300, 312]],
    labels: [lbl([160, 425], 'receptorul'), lbl([400, 150], 'calea aferentă'), lbl([820, 470], 'centrul reflex'), lbl([400, 500], 'calea eferentă'), lbl([180, 850], 'organul efector')],
    draw(g, t, b) {
      cord(g, 700, 300, 1);
      line(g, aff, 10, C.nerveA, { alpha: dimA(b, 1, 0.75) }); ell(g, gang[0], gang[1], 34, 24, C.nerveA, { ow: 4 });
      line(g, inter, 7, '#FFFFFF', { noOut: true });
      line(g, eff, 10, C.nerveE, { alpha: dimA(b, 3, 0.75) });
      soma(g, 655, 300, 13, C.inter); soma(g, vh[0], vh[1], 17, C.nerveE); soma(g, gang[0], gang[1], 12, C.nerveA);
      const lesion = b.i === 5;
      const pr = b.i < 0 ? loopT(t, 6) * 5.6 : lesion ? Math.min(1.4, b.bt / 1.6) : b.i + Math.min(0.99, b.bt / 2);
      pill(g, rec[0], rec[1] + 22, 200, 46, C.skin, null, { r: 20 });
      dot(g, rec[0], rec[1], 14, C.nerveA, { ow: 4 });
      if (pr < 1.05) { const s = Math.sin(t * 6) * 6; arr(g, rec[0] - 74, rec[1] - 96 + s, rec[0] - 14, rec[1] - 22 + s, C.key, 8); }
      if (pr > 1 && pr < 2) comet(g, aff, lesion ? 0 : pr - 1);
      if (lesion) { const u = Math.min(0.36, pr * 0.36); if (u < 0.35) comet(g, aff, u); xmark(g, 330, 235, 24, 1); }
      if (!lesion && pr >= 2 && pr < 3) { comet(g, inter, pr - 2, C.hi, 10); ring(g, 650, 300, 62, 120, 0.8); }
      if (!lesion && pr >= 3 && pr < 4) comet(g, eff, pr - 3);
      const sc = lesion ? 0 : clamp((pr - 3.95) * 3);
      muscle(g, mus[0], mus[1], 90, sc, { glow: !lesion && pr >= 4 && pr < 5.4 ? 0.9 : 0 });
      if (lesion) txt(g, 'o verigă lezată → răspuns modificat', 690, 690, 25, C.pink);
    },
  };
}

/* ================= arcul reflex cu 1 sinapsă / cu interneuroni (static) ================= */
// yc = centrul măduvei; poly = cu interneuroni; flip = oglindit
function arcFig(g, yc, poly, flip = false) {
  g.save(); if (flip) { g.translate(1000, 0); g.scale(-1, 1); }
  const cx = 660, s = 1.05, X = (x) => cx - x * s, Y = (y) => yc + y * s;
  cord(g, cx, yc, s);
  const dh = [X(62), Y(-86)], vh = [X(80), Y(82)], gang = [430, yc - 105];
  const rec = poly ? [150, yc - 20] : [165, yc + 30];
  const aff = poly ? [rec, [230, yc - 90], gang, [545, yc - 118], dh] : [rec, [190, yc - 70], [290, yc - 105], gang, [545, yc - 118], dh];
  const mus = [[70, yc + 90], [350, yc + 90]];
  muscle(g, mus[0], mus[1], 78, 0);
  if (!poly) { line(g, [[165, yc + 92], rec, [190, yc - 70]], 9, C.nerveA, { noOut: true }); spindleMark(g, 165, yc + 92, 0, 0); }
  else { pill(g, rec[0], rec[1] + 18, 170, 38, C.skin, null, { r: 17 }); }
  line(g, aff, 9, C.nerveA, { noOut: true });
  if (poly) dot(g, rec[0], rec[1], 11, C.nerveA, { ow: 3 });
  const eff = [vh, [490, yc + 140], [360, yc + 130], [260, yc + 95]];
  line(g, eff, 9, C.nerveE, { noOut: true });
  ell(g, gang[0], gang[1], 30, 21, C.nerveA, { ow: 4 }); dot(g, gang[0], gang[1], 5, INK, { ow: 0 });
  // sinapsa: butonul axonului lângă corpul celulei următoare
  const chain = poly ? [dh, [X(42), Y(-42)], [X(34), Y(22)], vh] : [dh, vh];
  for (let k = 1; k < chain.length; k++) {
    const a = chain[k - 1], c = chain[k], L = Math.hypot(c[0] - a[0], c[1] - a[1]), R = (k === chain.length - 1 ? 20 : 15) + 9, u = 1 - R / L, e = [lerp(a[0], c[0], u), lerp(a[1], c[1], u)];
    line(g, [a, e], 6, '#FFFFFF', { noOut: true }); if (!poly || k === 1) line(g, [a, e], 4, C.nerveA, { noOut: true });
    dot(g, e[0], e[1], 7, k === 1 ? C.nerveA : '#FFFFFF', { ow: 2 });
  }
  if (poly) { dot(g, chain[1][0], chain[1][1], 15, '#FFFFFF', { ow: 0 }); dot(g, chain[1][0], chain[1][1], 12, C.inter, { ow: 0 }); dot(g, chain[2][0], chain[2][1], 15, '#FFFFFF', { ow: 0 }); dot(g, chain[2][0], chain[2][1], 12, C.inter, { ow: 0 }); }
  soma(g, vh[0], vh[1], 19, C.nerveE);
  g.restore();
}
export function arcs2() {
  return {
    home: HOME,
    anchors: [[742, 285], [742, 705]],
    labels: [lbl([720, 446], 'o singură sinapsă'), lbl([720, 866], 'neuroni intercalari: mai multe sinapse')],
    draw(g, t, b) {
      g.save(); g.globalAlpha *= dimA(b, 0, 0.55); arcFig(g, 270, false); g.restore();
      g.save(); g.globalAlpha *= dimA(b, 1, 0.55); arcFig(g, 690, true); g.restore();
    },
  };
}
export function stArcs() {   // stația 1: aceleași două tipuri, în altă ordine și oglindite, fără etichete
  return { home: HOME, anchors: [], draw(g) { arcFig(g, 290, true, true); arcFig(g, 700, false, true); txt(g, 'A', 70, 250, 52, C.hi); txt(g, 'B', 70, 660, 52, C.hi); } };
}

/* ================= mono vs polisinaptic (animat) ================= */
export function monoPoly() {
  const L = 250, R = 750;
  const mk = (cx, poly) => {
    const dh = [cx - 28, 330], vh = [cx - 38, 470], gang = [cx - 150, 305];
    const aff = poly ? [[cx - 165, 590], [cx - 200, 420], gang, dh] : [[cx - 60, 700], [cx - 165, 640], [cx - 200, 420], gang, dh];
    const mid = poly ? [dh, [cx - 6, 372], [cx - 14, 425], vh] : [dh, vh];
    const eff = [vh, [cx - 70, 560], [cx - 45, 690]], eff2 = [vh, [cx + 20, 580], [cx + 90, 690]];
    return { gang, vh, aff, mid, eff, eff2 };
  };
  const A = mk(L, false), B = mk(R, true);
  const one = (g, X, cx, poly, run, ms, lit, strong) => {
    panel(g, cx - 235, 120, 470, 790, { stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3 });
    txt(g, poly ? 'polisinaptic' : 'monosinaptic', cx + 10, 160, 28, lit ? C.hi : C.blueL);
    cord(g, cx + 20, 400, 0.78);
    const tot = poly ? 3.4 : 1.6, u = clamp(run / tot), done = u >= 1;
    if (!done) muscle(g, [cx - 50, 600], [cx - 50, 800], 54, 0); else muscle(g, [cx - 50, 600], [cx - 50, 800], strong ? 74 : 58, 1, { glow: strong || run < tot + 2 ? 0.8 : 0 });
    muscle(g, [cx + 90, 600], [cx + 90, 800], 54, done && strong && poly ? 1 : 0, { glow: done && strong && poly ? 0.8 : 0 });
    if (poly) { pill(g, cx - 160, 612, 120, 34, C.skin, null, { r: 15, ow: 4 }); line(g, X.eff2, 7, C.nerveE, { noOut: true, alpha: strong ? 1 : 0.45 }); }
    line(g, X.aff, 8, C.nerveA, { noOut: true }); line(g, X.mid, 6, poly ? '#FFFFFF' : C.nerveA, { noOut: true }); line(g, X.eff, 8, C.nerveE, { noOut: true });
    ell(g, X.gang[0], X.gang[1], 24, 17, C.nerveA, { ow: 4 });
    if (poly) { soma(g, X.mid[1][0], X.mid[1][1], 11, C.inter); soma(g, X.mid[2][0], X.mid[2][1], 11, C.inter); }
    soma(g, X.vh[0], X.vh[1], 14, C.nerveE);
    if (run > 0 && u < 1) { comet(g, [...X.aff, ...X.mid.slice(1), ...X.eff.slice(1)], u); if (strong && poly && u > 0.72) comet(g, X.eff2, (u - 0.72) / 0.28); }
    timer(g, cx + 20, 868, ms * u, { w: 190, h: 58, size: 28, fmt: (v) => (poly ? (v < 1 ? '0' : '~' + Math.round(v)) : v < 1 ? '0' : 'sub 1–2') + ' ms' });
    txt(g, 'latență', cx - 150, 868, 20, C.cream, { w: 700 });
  };
  return {
    home: HOME,
    anchors: [[L - 200, 160], [R - 200, 160], [500, 700]],
    draw(g, t, b) {
      const runA = b.i < 0 ? (t % 6) : b.i === 1 ? 99 : b.bt;
      const runB = b.i < 0 ? (t % 6) : b.i === 0 ? 0 : b.bt;
      one(g, A, L, false, runA, 1, act(b, 0) || b.i === 2, b.i === 2);
      one(g, B, R, true, runB, 10, act(b, 1) || b.i === 2, b.i === 2);
      if (b.i === 2) { txt(g, 'stimul mai puternic:\ncontracție mai puternică', L + 10, 225, 21, C.hi); txt(g, 'stimul mai puternic:\nmai mulți mușchi (iradiere)', R + 10, 225, 21, C.hi); }
    },
  };
}

/* ================= reflexul osteotendinos (animat) ================= */
export function stretch() {
  return {
    home: HOME,
    anchors: [[395, 610], [420, 262], [690, 305], [178, 450]],
    labels: [lbl([830, 160], 'măduva spinării'), lbl([540, 660], 'percuția tendonului')],
    draw(g, t, b) {
      const cyc = b.i < 0 ? loopT(t, 6) * 4 : b.i + clamp(b.bt / 3) * 0.999;
      const kick = clamp((cyc - 3.35) * 3) * (b.i < 0 ? clamp((4 - cyc) * 4) : 1);
      const P = seated(g, 130, 480, kick);
      const mA = [P.hip[0] + 10, P.hip[1] - 38], mB = [P.kn[0] - 4, P.kn[1] - 32], F = [215, 442];
      const str = cyc < 1 ? Math.sin(clamp(cyc * 1.6) * Math.PI) : 0;
      muscle(g, mA, [mB[0] + 10 * str, mB[1]], 46 - 8 * str, kick, { glow: cyc > 3.3 ? 0.8 : 0 });
      const aff = [F, [330, 330], [500, 235], [620, 215], [690, 225], [752, 236]], syn = [[752, 236], [734, 366]];
      const eff = [[734, 366], [640, 430], [470, 420], [300, 440]];
      cord(g, 800, 310, 0.75);
      line(g, aff, 8, C.nerveA, { noOut: true }); line(g, eff, 8, C.nerveE, { noOut: true });
      ell(g, 620, 215, 26, 18, C.nerveA, { ow: 4 });
      line(g, syn, 6, C.nerveA, { noOut: true }); soma(g, 734, 366, 14, C.nerveE);
      spindleMark(g, F[0], F[1], 0.02, str);
      const hit = cyc < 0.3 ? cyc / 0.3 : clamp(1 - (cyc - 0.3) * 2);
      hammer(g, P.tendon[0] + 44 + (1 - hit) * 40, P.tendon[1] + 6 - (1 - hit) * 24, 1.25);
      if (cyc > 1 && cyc < 2) comet(g, aff, cyc - 1);
      if (cyc > 2 && cyc < 3) { comet(g, syn, cyc - 2); ring(g, 744, 300, 50, 100, 0.8); }
      if (cyc > 3 && cyc < 3.35) comet(g, eff, (cyc - 3) / 0.35);
      if (act(b, 2)) txt(g, 'direct pe motoneuron:\no singură sinapsă', 800, 480, 22, C.hi);
    },
  };
}

/* ================= cele 4 reflexe osteotendinoase (static) ================= */
export function otMap() {
  return {
    home: HOME,
    anchors: [[352, 420], [668, 345], [400, 675], [610, 800]],
    labels: [lbl([190, 420], 'bicipital · C5–C6'), lbl([840, 345], 'tricipital · C6–C8'), lbl([240, 675], 'rotulian · L2–L4'), lbl([770, 800], 'achilean · L5–S1')],
    draw(g, t, b) {
      const P = standing(g, 500, 500);
      const pts = [[P.elbowL[0] + 20, P.elbowL[1] + 10], [P.elbowR[0] + 6, P.elbowR[1] - 26], [P.kneeL[0], P.kneeL[1] + 16], [P.heelR[0] + 4, P.heelR[1] - 26]];
      pts.forEach(([x, y], k) => { dot(g, x, y, 14, act(b, k) ? C.hi : '#FFFFFF', { ow: 4 }); dot(g, x, y, 5, INK, { ow: 0 }); if (on(b, k)) ring(g, x, y, 34, 34, 0.9); });
    },
  };
}

/* ================= notația 0 / + / ++ (static) ================= */
export function otNote() {
  const Y = [310, 530, 750];
  return {
    home: HOME,
    anchors: [[70, 158], ...Y.map((y) => [70, y])],
    draw(g, t, b) {
      panel(g, 40, 118, 920, 80, { stroke: on(b, 0) ? C.hi : C.panelS, lw: on(b, 0) ? 5 : 3, alpha: dimA(b, 0, 0.6) });
      txt(g, 'dreapta  ↔  stânga, același reflex', 510, 160, 26, C.cream, { alpha: dimA(b, 0, 0.6) });
      [['0', 'reflex absent', 0], ['+', 'reflex prezent', 0.45], ['++', 'reflex foarte\nexagerat (amplu)', 1.15]].forEach(([n, s, k], j) => {
        const a = dimA(b, j + 1, 0.6), y = Y[j], lit = on(b, j + 1);
        panel(g, 40, y - 98, 920, 196, { stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3, alpha: a });
        g.save(); g.globalAlpha *= a;
        pill(g, 180, y, 120, 80, C.hi, n, { size: 42 });
        g.translate(400, y + 14); g.scale(0.33, 0.33); const P = seated(g, 0, 0, k); hammer(g, P.tendon[0] + 46, P.tendon[1] + 4, 1.25);
        g.restore();
        txt(g, s, 780, y, 27, C.cream, { alpha: a });
      });
    },
  };
}

/* ================= tabel: osteotendinos vs cutanat (static) ================= */
export function otCut() {
  const X = [185, 480, 790], Y = [300, 500, 700], H = 180;
  const RW = [['numărul\nde sinapse', 'monosinaptic', 'polisinaptic'], ['viteza\nși latența', 'viteză mare,\nlatență foarte scurtă\n(sub 1–2 ms)', 'timp reflex mai lung\n(8–12 ms)'], ['stimul mai\nputernic', 'strict limitat:\nnu iradiază', 'răspuns proporțional:\niradiază']];
  return {
    home: HOME, anchors: Y.map((y) => [62, y - 66]),
    draw(g, t, b) {
      txt(g, 'osteotendinos', X[1], 168, 30, C.orange); txt(g, 'cutanat', X[2], 168, 30, C.green);
      RW.forEach((r, k) => {
        const lit = on(b, k), a = dimA(b, k, 0.6);
        panel(g, 40, Y[k] - H / 2, 920, H, { fill: lit ? 'rgba(255,214,0,.14)' : C.panel, stroke: lit ? C.hi : C.panelS, lw: lit ? 5 : 3, r: 18, alpha: a });
        r.forEach((s, c) => txt(g, s, X[c], Y[k], c ? 25 : 23, c ? C.cream : C.hi, { alpha: a, w: c ? 700 : 800 }));
      });
    },
  };
}

/* ================= stația 2: fișa cu reflexele unui pacient ================= */
export function stFisa() {
  const RW = [['bicipital', '+', '+'], ['tricipital', '0', '0'], ['rotulian', '++', '++'], ['achilean', '++', '++']];
  return {
    home: HOME, anchors: [],
    draw(g) {
      panel(g, 60, 150, 880, 640, { r: 20 });
      txt(g, 'reflexul', 250, 210, 28, C.dim); txt(g, 'dreapta', 570, 210, 28, C.dim); txt(g, 'stânga', 800, 210, 28, C.dim);
      RW.forEach((r, k) => { const y = 325 + k * 125; line(g, [[80, y - 62], [920, y - 62]], 2, '#6A6A6A', { noOut: true }); txt(g, r[0], 250, y, 34, C.cream); txt(g, r[1], 570, y, 50, C.hi); txt(g, r[2], 800, y, 50, C.hi); });
    },
  };
}

/* ================= reflexele cutanate abdominale (static) ================= */
export function abdo() {
  return {
    home: HOME,
    anchors: [[400, 225], [355, 570], [150, 868]],
    labels: [lbl([800, 330], 'superior · Th7–8'), lbl([800, 500], 'mijlociu · Th9–10'), lbl([800, 680], 'inferior · Th11–12')],
    draw(g, t, b) {
      g.save(); g.beginPath(); g.moveTo(330, 170); g.quadraticCurveTo(300, 480, 340, 800); g.lineTo(660, 800); g.quadraticCurveTo(700, 480, 670, 170); g.closePath(); g.fillStyle = C.skin; g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); g.restore();
      g.save(); g.strokeStyle = C.skinS; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(335, 340); g.quadraticCurveTo(420, 320, 500, 215); g.quadraticCurveTo(580, 320, 665, 340); g.moveTo(350, 690); g.lineTo(480, 790); g.moveTo(650, 690); g.lineTo(520, 790); g.stroke(); g.restore();
      dot(g, 500, 500, 10, C.skinS, { ow: 0 }); dot(g, 500, 500, 4, INK, { ow: 0 });
      const ls = [[[375, 375], [468, 318]], [[380, 500], [465, 500]], [[385, 675], [470, 742]]];
      ls.forEach((L) => [0, 1].forEach((m) => { const f = ([x, y]) => (m ? [1000 - x, y] : [x, y]); arr(g, ...f(L[0]), ...f(L[1]), C.key, 7, dimA(b, 1, 0.7)); }));
      const lit = on(b, 2); panel(g, 120, 828, 760, 80, { stroke: lit ? C.pink : C.panelS, lw: lit ? 5 : 3, alpha: dimA(b, 2, 0.6) });
      txt(g, 'abolite: polinevrite, radiculite, poliomielită', 510, 870, 25, C.pink, { alpha: dimA(b, 2, 0.6) });
    },
  };
}

/* ================= reflexul plantar și semnul Babinski (animat) ================= */
export function plantar() {
  const foot = (g, x, y, mode, p, lit) => {
    const a = mode === 'B' ? -0.9 * p : 0.6 * p;
    for (let k = 0; k < 3; k++) { const a2 = mode === 'B' ? (-0.25 + k * 0.38) * p : 0.65 * p; line(g, [[x + 92, y + 34], [x + 92 + 88 * Math.cos(a2), y + 34 + 88 * Math.sin(a2)]], 18, C.skinS); }
    g.save(); g.beginPath(); g.moveTo(x - 160, y - 150); g.lineTo(x - 80, y - 150); g.lineTo(x - 70, y - 50); g.quadraticCurveTo(x + 40, y - 36, x + 122, y + 6); g.lineTo(x + 122, y + 50); g.lineTo(x - 165, y + 50); g.quadraticCurveTo(x - 195, y, x - 160, y - 150); g.closePath(); g.fillStyle = C.skin; g.fill(); g.strokeStyle = lit ? C.hi : OUT; g.lineWidth = 6; g.stroke(); g.restore();
    line(g, [[x + 116, y + 22], [x + 116 + 78 * Math.cos(a), y + 22 + 78 * Math.sin(a)]], 34, C.skin);
    const s = clamp(p * 1.6);
    if (s > 0) { line(g, [[x - 150, y + 68], [lerp(x - 150, x + 95, s), y + 68]], 7, C.key, { noOut: true }); const nx = lerp(x - 150, x + 95, s); line(g, [[nx, y + 68], [nx + 34, y + 128]], 6, '#CFCFCF', { noOut: true }); dot(g, nx, y + 68, 8, C.key, { ow: 3 }); }
  };
  // acul întâi parcurge planta, apoi se mișcă degetele
  const ph = (bt) => clamp(bt / 3);
  return {
    home: HOME,
    anchors: [[372, 290], [372, 670], [120, 872], [540, 872]],
    draw(g, t, b) {
      const pa = b.i < 0 ? ph(loopT(t, 5) * 5) : b.i === 0 ? ph(b.bt) : 1;
      const pb = b.i < 0 ? ph(loopT(t, 5) * 5) : b.i === 1 ? ph(b.bt) : b.i > 1 ? 1 : 0;
      txt(g, 'normal: flexia plantară a degetelor', 500, 128, 25, act(b, 0) ? C.ok : C.dim);
      foot(g, 500, 320, 'N', pa, on(b, 0));
      txt(g, 'semnul Babinski: halucele în extensie, degetele în evantai', 500, 500, 25, act(b, 1) ? C.pink : C.dim);
      foot(g, 500, 700, 'B', pb, on(b, 1));
      pill(g, 300, 872, 310, 56, act(b, 2) ? C.ok : '#000000', 'până la 2 ani: fiziologic', { size: 21, alpha: 1, col: b.i >= 0 && b.i !== 2 ? '#FFFFFF' : INK });
      pill(g, 745, 872, 360, 56, act(b, 3) ? C.pink : '#000000', 'după 2 ani: leziune piramidală', { size: 21, alpha: 1, col: b.i >= 0 && b.i !== 3 ? '#FFFFFF' : INK });
    },
  };
}

/* ================= calea piramidală și leziunea ei (static) ================= */
export function pyramid() {
  const path = [[330, 210], [410, 320], [455, 385], [492, 490], [590, 570], [590, 700]];
  return {
    home: HOME,
    anchors: [[446, 300], [640, 610], [640, 830]],
    labels: [lbl([170, 130], 'cortexul motor'), lbl([360, 560], 'calea piramidală'), lbl([430, 800], 'motoneuronul din măduvă')],
    draw(g, t, b) {
      ell(g, 430, 250, 260, 120, C.violet, { ow: 5 });
      g.save(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 4; g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(262 + k * 65, 215 + (k % 2) * 28, 32, 3.4, 5.9); g.stroke(); } g.restore();
      line(g, [[470, 385], [515, 500], [562, 550], [562, 850]], 74, '#5A5A5A');
      line(g, path, 10, C.nerveE);
      line(g, [[590, 700], [700, 710], [770, 710]], 9, C.nerveE, { noOut: true }); muscle(g, [720, 710], [950, 710], 56, 0);
      soma(g, 330, 210, 17, C.nerveE); soma(g, 590, 700, 16, C.nerveE);
      xmark(g, 392, 296, 26, 1); txt(g, 'AVC · scleroză multiplă', 200, 420, 23, C.pink);
      [['reflexe osteotendinoase\nexagerate (++)', 560, 1], ['semnul Babinski', 780, 2]].forEach(([s, y, k]) => { panel(g, 640, y, 320, 100, { stroke: on(b, k) ? C.hi : C.panelS, lw: on(b, k) ? 5 : 3, alpha: dimA(b, k, 0.6) }); txt(g, s, 808, y + 52, 20, C.hi, { alpha: dimA(b, k, 0.6) }); });
    },
  };
}

/* ================= stația 3: aceeași probă la trei persoane ================= */
function sole(g, x, y, s) {   // talpa văzută de jos: halucele la stânga, marginea externă la dreapta
  g.save(); g.translate(x, y); g.scale(s, s);
  [[-52, -150, 25, 32], [-10, -160, 16, 23], [21, -152, 15, 21], [48, -138, 14, 19], [72, -118, 13, 17]].forEach(([a, c, rx, ry]) => ell(g, a, c, rx, ry, C.skin, { ow: 5 }));
  g.beginPath(); g.moveTo(-82, -90); g.bezierCurveTo(-70, -140, 70, -130, 88, -80); g.bezierCurveTo(100, -20, 74, 40, 62, 130); g.bezierCurveTo(54, 190, -44, 190, -48, 130); g.bezierCurveTo(-50, 60, -20, 20, -40, -20); g.bezierCurveTo(-60, -50, -88, -60, -82, -90); g.closePath();
  g.fillStyle = C.skin; g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke();
  g.restore();
  line(g, [[x + 34 * s, y + 135 * s], [x + 50 * s, y + 40 * s], [x + 64 * s, y - 40 * s]], 7, C.key, { noOut: true, dash: [14, 10] });
  arr(g, x + 62 * s, y - 25 * s, x + 66 * s, y - 72 * s, C.key, 7);
}
export function stPlantar() {
  const D = [['A', 'copil, 1 an', 0.72], ['B', 'adult,\n23 de ani', 1], ['C', '62 de ani, AVC\nîn urmă cu un an,\npartea afectată', 1]];
  return { home: HOME, anchors: [], draw(g) { D.forEach(([l, s, z], k) => { const x = 180 + k * 320; panel(g, x - 150, 140, 300, 640, { r: 20 }); txt(g, l, x - 112, 190, 44, C.hi); sole(g, x, 430, z); txt(g, s, x, 695, 24, C.cream); }); } };
}

/* ================= stația 4: reflexogramele a doi pacienți, cu axa timpului ================= */
// T = semitimpul (ms de la percuție la jumătatea coborârii); panta e simetrică, deci jumătatea înălțimii cade exact la T
export const RA_CAZ = [{ T: 450, tp: 250 }, { T: 200, tp: 110 }];
function raMs({ T, tp }, X, y0, h) {
  const P = [[-30, 0], [0, 0], [8, 0.13], [18, -0.1], [28, 0], [45, 0]], end = 2 * T - tp;
  for (let u = 0.05; u <= 1; u += 0.05) P.push([45 + u * (tp - 45), Math.sin(u * Math.PI / 2) ** 1.4]);
  for (let u = 0.02; u <= 1.0001; u += 0.02) P.push([tp + u * (end - tp), (1 + Math.cos(u * Math.PI)) / 2]);
  for (let ms = end + 4; ms <= 730; ms += 4) { const d = ms - end; P.push([ms, -0.06 * Math.sin(d / 9) * Math.exp(-d / 40)]); }
  return P.map(([ms, v]) => [X(ms), y0 - v * h]);
}
export function stRA() {
  const X = (ms) => 120 + ms * 1.12, h = 210;
  return {
    home: HOME, anchors: [],
    draw(g) {
      [[400, 'pacientul A · 45 de ani'], [790, 'pacientul B · 30 de ani']].forEach(([y0, s], k) => {
        panel(g, 60, y0 - 268, 890, 340, { r: 18, fill: '#000000' });
        for (let ms = 0; ms <= 700; ms += 50) line(g, [[X(ms), y0 - 215], [X(ms), y0 + 8]], ms % 100 ? 1.2 : 2, ms % 100 ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.38)', { noOut: true });
        [0.25, 0.5, 0.75, 1].forEach((v) => line(g, [[X(0), y0 - v * h], [X(700), y0 - v * h]], v === 0.5 ? 2 : 1.2, v === 0.5 ? 'rgba(255,255,255,.38)' : 'rgba(255,255,255,.18)', { noOut: true }));
        line(g, [[80, y0], [930, y0]], 2, '#8A8A8A', { noOut: true });
        for (let ms = 0; ms <= 700; ms += 100) ptxt(g, ms === 700 ? '700 ms' : String(ms), X(ms), y0 + 36, 19);
        trace(g, raMs(RA_CAZ[k], X, y0, h), 1, '#FFFFFF', 5);
        arr(g, X(0), y0 - 120, X(0), y0 - 40, C.key, 6);
        txt(g, s, 730, y0 - 238, 24, C.hi);
      });
      [['1', X(0) - 26, 270], ['2', X(28), 425], ['3', X(128), 300], ['4', X(505), 339], ['5', X(672), 372]].forEach(([n, x, y]) => { dot(g, x, y, 15, C.hi, { ow: 0 }); txt(g, n, x, y + 1, 20, INK, { stroke: false }); });
    },
  };
}
