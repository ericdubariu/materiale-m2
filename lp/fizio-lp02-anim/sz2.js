// Scene Fiziologie LP 2 (Modulul 2): analizatorul vizual (globul ocular, retina, sistemul optic, formarea imaginii,
// viciile de refracție, câmpul vizual, probele practice) și electrooculografia (sacade, dipolul corneo-retinian, BIOPAC).
import { bg, HOME, C, OUT, panel, txt, pill, timer, dot, ell, arr, ring, line, polyAt, chart, trace, dashed, ptxt, xmark, st, on, act, dimA, T, loopT, clamp, lerp, ease, lbl, mix } from './zk.js';

/* ================= piese desenate ================= */
// globul ocular în secțiune (lumina vine din stânga); lensK = cât de bombat e cristalinul (1 = normal)
function eye(g, o = {}) {
  const cx = o.cx ?? 520, cy = o.cy ?? 470, R = o.R ?? 290, lensK = o.lens ?? 1;
  const sc = R / 290;
  // sclerotica (alb-mat) + coroida (închisă) + retina (portocalie)
  ell(g, cx, cy, R, R * 0.96, '#f4f1ea', { ow: 6 });
  ell(g, cx, cy, R - 16 * sc, R * 0.96 - 16 * sc, '#4a2e3a', { ow: 0 });
  ell(g, cx, cy, R - 26 * sc, R * 0.96 - 26 * sc, '#f19a6a', { ow: 0 });
  // corpul vitros
  ell(g, cx, cy, R - 36 * sc, R * 0.96 - 36 * sc, o.vitro || '#cfe6ff', { ow: 0 });
  // corneea (calotă transparentă în față)
  const kx = cx - R * 0.72;
  g.save(); g.beginPath(); g.arc(kx + 40 * sc, cy, 150 * sc, Math.PI * 0.66, Math.PI * 1.34); g.closePath(); g.fillStyle = 'rgba(190,230,255,.55)'; g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); g.restore();
  // camera anterioară (umoarea apoasă) + irisul
  const ix = cx - R * 0.66;
  line(g, [[ix, cy - 150 * sc], [ix, cy - 48 * sc]], 16 * sc, o.iris || '#6a8fd6');
  line(g, [[ix, cy + 48 * sc], [ix, cy + 150 * sc]], 16 * sc, o.iris || '#6a8fd6');
  // cristalinul
  ell(g, ix + 40 * sc, cy, 30 * sc * lensK, 92 * sc, o.lensCol || 'rgba(255,250,220,.95)', { ow: 5 });
  // fovea + nervul optic
  const fx = cx + R - 26 * sc;
  dot(g, fx - 4, cy, 9 * sc, '#ffe36e', { ow: 3 });
  line(g, [[cx + R * 0.82, cy + 120 * sc], [cx + R + 90 * sc, cy + 190 * sc]], 46 * sc, '#f3e2b6');
  return { cx, cy, R, kx: cx - R * 0.72 - 110 * sc, ix, lx: ix + 40 * sc, fx, disc: [cx + R * 0.86, cy + 118 * sc], sclTop: [cx, cy - R * 0.96], cor: [cx, cy - R * 0.96 + 18 * sc] };
}

// fascicul de 3 raze: din stânga, paralele, refractate în lentila de la x=lx, focar la fx; continuă până la retina (rx)
function rays(g, lx, fx, rx, cy, u = 1, o = {}) {
  const ys = o.ys || [-90, 0, 90], col = o.col || C.hi;
  ys.forEach((dy) => {
    const P = [[o.x0 ?? 40, cy + dy], [lx, cy + dy]];
    const k = (0 - dy) / (fx - lx); // pantă spre focar
    const yR = cy + dy + k * (rx - lx);
    P.push([rx, yR]);
    const L1 = lx - (o.x0 ?? 40), L2 = Math.hypot(rx - lx, yR - cy - dy), tot = L1 + L2;
    const d = u * tot;
    if (d <= L1) line(g, [P[0], [P[0][0] + d, P[0][1]]], 5, col, { noOut: true });
    else { const f = (d - L1) / L2; line(g, [P[0], P[1], [lerp(lx, rx, f), lerp(cy + dy, yR, f)]], 5, col, { noOut: true }); }
  });
  if (u >= 1 && fx < rx) dot(g, fx, cy, 10, C.key, { ow: 3 });
}
// lentilă desenată: kind 'conv' (biconvexă) sau 'div' (biconcavă)
function lens(g, x, y, h, kind, col = 'rgba(190,230,255,.85)') {
  g.save(); g.beginPath();
  if (kind === 'conv') { g.moveTo(x, y - h); g.quadraticCurveTo(x + 34, y, x, y + h); g.quadraticCurveTo(x - 34, y, x, y - h); }
  else { g.moveTo(x - 22, y - h); g.lineTo(x + 22, y - h); g.quadraticCurveTo(x + 4, y, x + 22, y + h); g.lineTo(x - 22, y + h); g.quadraticCurveTo(x - 4, y, x - 22, y - h); }
  g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke(); g.restore();
}
// ochi schematic pentru optică: contur, cristalin la x=330, retina la x=760
function optEye(g, cy = 470, o = {}) {
  ell(g, 545, cy, 255, 230, 'rgba(207,230,255,.18)', { ow: 5, stroke: '#9ec0ff' });
  g.save(); g.strokeStyle = '#f19a6a'; g.lineWidth = 10; g.beginPath(); g.arc(545, cy, 222, -0.75, 0.75); g.stroke(); g.restore();
  lens(g, 330, cy, 110 * (o.lh || 1), 'conv', 'rgba(255,250,220,.9)');
  return { lx: 330, rx: 762 };
}

/* ================= coperta ================= */
export function cover2() {
  return {
    home: HOME, anchors: [],
    draw(g, t) {
      bg(g);
      const E = eye(g, { cx: 400, cy: 360, R: 230 });
      rays(g, E.lx, E.fx, E.fx, 360, 1, { x0: 40, ys: [-70, 0, 70] });
      chart(g, 120, 660, 780, 200);
      const P = []; for (let x = 0; x <= 760; x += 5) { const ph = Math.floor(x / 95) % 4; const lvl = [0, 60, 0, -60][ph]; P.push([130 + x, 760 - lvl]); }
      trace(g, P, 1, '#1d3b8f', 5);
      ptxt(g, 'EOG: privirea dreapta – stânga', 510, 690, 20);
    },
  };
}

/* ================= globul ocular: tunicile ================= */
// sceneOpts.mode: 'tunici' | 'iris' | 'retina' | 'foto'
export function eyeAnat({ spec }) {
  const m = (spec.sceneOpts || {}).mode || 'tunici';
  const A = {
    tunici: [[520, 120], [150, 470], [279, 339], [250, 620], [800, 300]],
    iris: [[300, 220], [255, 470], [520, 130], [520, 820]],
    retina: [[700, 250], [790, 400], [830, 470], [760, 680], [880, 220]],
    foto: [[110, 470], [255, 380], [255, 260], [330, 560], [520, 470], [800, 300]],
  }[m];
  const L = {
    tunici: [lbl([520, 60], 'sclerotica'), lbl([110, 300], 'corneea'), lbl([300, 230], 'limbus · canalul Schlemm'), lbl([830, 160], 'coroida + retina')],
    iris: [lbl([200, 150], 'irisul'), lbl([130, 470], 'pupila')],
    retina: [lbl([860, 400], 'fovea centrală'), lbl([880, 700], 'pata oarbă (nervul optic)')],
    foto: [lbl([90, 370], 'corneea'), lbl([200, 610], 'umoarea apoasă'), lbl([200, 150], 'irisul'), lbl([400, 640], 'cristalinul'), lbl([560, 560], 'corpul vitros'), lbl([860, 180], 'retina')],
  }[m];
  return {
    home: HOME, anchors: A, labels: L,
    draw(g, t, b) {
      bg(g);
      const pupil = m === 'iris' ? (b.i === 2 ? 70 + 20 * Math.sin(t * 2) : b.i === 3 ? 26 : 48) : 48;
      const E = eye(g, { cx: 520, cy: 470, R: 290 });
      if (m === 'iris') {
        // pupila variabilă: acoperim irisul după diametru
        line(g, [[E.ix, 470 - 150], [E.ix, 470 - pupil]], 16, '#6a8fd6'); line(g, [[E.ix, 470 + pupil], [E.ix, 470 + 150]], 16, '#6a8fd6');
        if (b.i === 2) txt(g, 'midriază: întuneric, stres, atropină', 520, 860, 22, C.hi);
        if (b.i === 3) txt(g, 'mioză: lumină intensă · inhibitori de acetilcolinesterază', 520, 880, 21, C.hi);
      }
      if (m === 'tunici') {
        if (act(b, 1)) ring(g, E.kx + 60, 470, 70, 160, 0.9);
        if (act(b, 2) || act(b, 3)) { dot(g, 279, 339, 12, C.key, { ow: 3 }); dot(g, 279, 601, 12, C.key, { ow: 3 }); }
        if (act(b, 3) && b.i >= 0) txt(g, 'glaucom: canalul Schlemm blocat → presiunea crește', 520, 870, 21, C.bad);
      }
      if (m === 'retina') {
        if (act(b, 2)) ring(g, E.fx, 470, 36, 36, 0.9);
        if (act(b, 3)) ring(g, E.disc[0], E.disc[1], 40, 40, 0.9);
        // conuri / bastonașe schematic
        if (act(b, 0) || act(b, 1)) { panel(g, 60, 640, 330, 230, {}); for (let k = 0; k < 6; k++) { line(g, [[100 + k * 46, 820], [100 + k * 46, 700]], 12, '#9ec0ff'); } for (let k = 0; k < 3; k++) { g.save(); g.fillStyle = ['#ff6b5e', '#7fe0a0', '#5b9bff'][k]; g.beginPath(); g.moveTo(118 + k * 92, 700); g.lineTo(140 + k * 92, 820); g.lineTo(96 + k * 92, 820); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 3; g.stroke(); g.restore(); } txt(g, 'bastonașe (albastru deschis) · conuri R V A', 225, 665, 17, C.cream, { w: 700 }); }
      }
    },
  };
}

/* ================= latența, persistența, fuziunea ================= */
export function fusion() {
  return {
    home: HOME,
    anchors: [[120, 170], [120, 380], [120, 600]],
    draw(g, t, b) {
      bg(g);
      // 1: latența — stimul → impuls în nervul optic după ~0,1 s
      panel(g, 60, 110, 880, 180, { stroke: on(b, 0) ? C.hi : C.panelS, lw: on(b, 0) ? 5 : 3, alpha: dimA(b, 0, 0.45) });
      txt(g, 'latența ≈ 1/10 s', 500, 140, 24, C.hi, { alpha: dimA(b, 0, 0.45) });
      line(g, [[180, 230], [880, 230]], 3, '#9ec0ff', { noOut: true });
      dot(g, 220, 230, 14, C.hi, { ow: 3, alpha: dimA(b, 0, 0.45) }); txt(g, 'lumina', 220, 268, 17, C.cream, { w: 700 });
      dot(g, 470, 230, 14, C.nerveA, { ow: 3, alpha: dimA(b, 0, 0.45) }); txt(g, 'impuls în nervul optic', 470, 268, 17, C.cream, { w: 700 });
      arr(g, 245, 205, 445, 205, C.cream, 5, dimA(b, 0, 0.45));
      // 2: persistența — senzația rămâne ~0,15 s după stimul
      panel(g, 60, 320, 880, 180, { stroke: on(b, 1) ? C.hi : C.panelS, lw: on(b, 1) ? 5 : 3, alpha: dimA(b, 1, 0.45) });
      txt(g, 'persistența ≈ 0,15 s', 500, 350, 24, C.hi, { alpha: dimA(b, 1, 0.45) });
      g.save(); g.globalAlpha *= dimA(b, 1, 0.45); g.fillStyle = '#ffe36e'; g.fillRect(200, 400, 300, 40); g.fillStyle = 'rgba(255,227,110,.4)'; g.fillRect(500, 400, 150, 40); g.restore();
      txt(g, 'stimulul', 350, 470, 17, C.cream, { w: 700, alpha: dimA(b, 1, 0.45) }); txt(g, 'senzația continuă', 600, 470, 17, C.cream, { w: 700, alpha: dimA(b, 1, 0.45) });
      // 3: fuziunea — LED care pâlpâie tot mai repede
      panel(g, 60, 530, 880, 340, { stroke: on(b, 2) ? C.hi : C.panelS, lw: on(b, 2) ? 5 : 3, alpha: dimA(b, 2, 0.45) });
      txt(g, 'fuziunea: luminile care pâlpâie se contopesc', 500, 565, 24, C.hi, { alpha: dimA(b, 2, 0.45) });
      const fr = [5, 15, 30, 50];
      fr.forEach((f, k) => {
        const x = 190 + k * 210, ph = REDflick(t, f, on(b, 2));
        dot(g, x, 680, 44, ph ? '#ff6b5e' : '#4a2328', { ow: 5, alpha: dimA(b, 2, 0.45) });
        txt(g, f + '/s', x, 760, 22, C.cream, { alpha: dimA(b, 2, 0.45) });
        txt(g, ['flash-uri', 'neplăcut', 'licărire slabă', 'continuu'][k], x, 805, 18, f >= 50 ? C.ok : C.cream, { w: 700, alpha: dimA(b, 2, 0.45) });
      });
      txt(g, 'sub 15/s: flash-uri intermitente · peste 40/s: licărirea abia se mai percepe', 500, 845, 18, C.cream, { w: 700, alpha: dimA(b, 2, 0.45) });
    },
  };
}
// LED-ul pâlpâie vizibil doar sub ~40/s; peste, pare aprins continuu
function REDflick(t, f, live) { if (!live || f >= 40) return true; const vis = Math.min(f, 6); return Math.floor(t * vis * 2) % 2 === 0; }

/* ================= acomodarea: obiectul se apropie, cristalinul se bombează ================= */
export function accom() {
  return {
    home: HOME,
    anchors: [[330, 300], [120, 470], [330, 640], [780, 220]],
    draw(g, t, b) {
      bg(g);
      const near = b.i < 0 ? (Math.sin(t * 0.9) + 1) / 2 : b.i === 0 ? 0 : b.i === 1 ? clamp(b.bt / 3) : 1;
      const old = b.i === 2, cat = b.i === 3;
      const lh = 1;
      const E = optEye(g, 470, { lh });
      // cristalinul se bombează (sau nu, la vârstnic)
      const k = old ? 1 : 1 + 0.9 * near;
      ell(g, 330, 470, 16 * k + 6, 108, cat ? 'rgba(200,200,190,.97)' : 'rgba(255,250,220,.92)', { ow: 5 });
      if (cat) { g.save(); g.globalAlpha = 0.7; for (let i = 0; i < 18; i++) dot(g, 330 + Math.sin(i * 7) * 14, 400 + i * 8, 6, '#9a9a90', { ow: 0 }); g.restore(); }
      // obiectul (săgeată) care se apropie
      const ox = lerp(70, 190, near);
      arr(g, ox, 560, ox, 380, C.key, 9);
      // focarul: pe retină dacă se acomodează; la vârstnic, aproape → focar în spate
      const fx = old ? lerp(762, 900, near) : 762;
      if (!cat) { [-70, 70].forEach((dy) => { line(g, [[ox, 380], [330, 470 + dy]], 4, C.hi, { noOut: true }); line(g, [[330, 470 + dy], [Math.min(fx, 762), lerp(470 + dy, 600, clamp((Math.min(fx, 762) - 330) / (fx - 330)))]], 4, C.hi, { noOut: true }); }); }
      if (cat) txt(g, 'cristalin opac: lumina nu mai trece clar', 545, 860, 22, C.bad);
      txt(g, old ? 'prezbitism: cristalinul nu se mai bombează' : near > 0.5 ? 'aproape: cristalinul se bombează' : 'departe: cristalinul e plat', 545, 140, 23, old ? C.bad : C.hi);
    },
  };
}

/* ================= formarea imaginii: reală, răsturnată, mai mică ================= */
export function imageForm() {
  return {
    home: HOME,
    anchors: [[60, 300], [330, 300], [780, 600]],
    draw(g, t, b) {
      bg(g);
      optEye(g, 470);
      const u = b.i < 0 ? 1 : b.i === 0 ? 0 : b.i === 1 ? clamp(b.bt / 2.5) : 1;
      // obiectul e departe (axa întreruptă //); razele intră din stânga
      arr(g, 70, 470, 70, 400, C.ok, 10);
      txt(g, 'obiect\n(departe)', 70, 345, 18, C.cream, { w: 700 });
      line(g, [[30, 470], [960, 470]], 2, 'rgba(255,255,255,.35)', { noOut: true });
      [[150, 470], [150, 400], [150, 461]].forEach(([x, y]) => { line(g, [[x - 10, y + 12], [x, y - 12]], 3, C.cream, { noOut: true }); line(g, [[x + 2, y + 12], [x + 12, y - 12]], 3, C.cream, { noOut: true }); });
      const img = [762, 520], c = [330, 470];
      // raza 1: paralelă cu axa → se frânge în cristalin → prin focar → vârful imaginii
      dashed(g, 70, 400, 140, 400, C.hi, 3, u > 0 ? 1 : 0.3);
      const seg = (A, B, k) => { if (k > 0) line(g, [A, [lerp(A[0], B[0], clamp(k)), lerp(A[1], B[1], clamp(k))]], 4, C.hi, { noOut: true }); };
      seg([160, 400], [330, 400], u * 3); seg([330, 400], img, u * 3 - 1);
      // raza 2: prin centrul optic, nedeviată
      const sl = (img[1] - c[1]) / (img[0] - c[0]), y0 = c[1] - sl * (c[0] - 160);
      dashed(g, 70, 400, 140, y0 - 2, C.hi, 3, u > 0 ? 1 : 0.3);
      seg([160, y0], c, u * 3); seg(c, img, u * 3 - 1);
      if (u >= 1) arr(g, 762, 470, 762, img[1] + 6, C.ok, 8);
      if (act(b, 2) && u >= 1) txt(g, 'imagine reală, răsturnată, mai mică', 545, 860, 24, C.hi);
    },
  };
}

/* ================= miopia / hipermetropia: focarul și corecția ================= */
// sceneOpts.kind: 'miop' | 'hiper'
export function refr({ spec }) {
  const kind = (spec.sceneOpts || {}).kind || 'miop';
  const fBad = kind === 'miop' ? 620 : 900;
  return {
    home: HOME,
    anchors: kind === 'miop' ? [[620, 250], [330, 250], [150, 250], [880, 470]] : [[880, 250], [330, 250], [150, 250], [880, 600]],
    labels: [lbl([330, 640], 'cristalinul'), lbl([800, 250], 'retina')],
    draw(g, t, b) {
      bg(g);
      const E = optEye(g, 470);
      const fix = b.i < 0 ? 1 : b.i >= 2 ? st(b, 2) : 0;
      const fx = lerp(fBad, 762, fix);
      const u = b.i < 0 ? 1 : b.i === 0 ? clamp(b.bt / 2.5) : 1;
      if (fix > 0.02) lens(g, 150, 470, 120, kind === 'miop' ? 'div' : 'conv');
      // raze până la retină
      const ys = [-80, 0, 80];
      ys.forEach((dy) => {
        const yAtLens = 470 + dy;
        const P = [[40, 470 + dy], [330, yAtLens]];
        const k = -dy / (fx - 330);
        const yR = yAtLens + k * (762 - 330);
        const d = u;
        line(g, [P[0], [lerp(40, 330, clamp(d * 2)), yAtLens]], 5, C.hi, { noOut: true });
        if (d > 0.5) line(g, [[330, yAtLens], [lerp(330, 762, clamp(d * 2 - 1)), lerp(yAtLens, yR, clamp(d * 2 - 1))]], 5, C.hi, { noOut: true });
        if (fx > 762 && u >= 1) dashed(g, 762, yR, fx, 470, '#ffe36e', 3, 0.7);
      });
      if (u >= 1) { dot(g, fx, 470, 11, fix > 0.98 ? C.ok : C.key, { ow: 3 }); }
      const t1 = kind === 'miop' ? 'focarul în fața retinei' : 'focarul în spatele retinei';
      txt(g, fix > 0.98 ? 'corectat: focarul pe retină' : t1, 545, 150, 25, fix > 0.98 ? C.ok : C.bad);
      txt(g, kind === 'miop' ? 'lentilă biconcavă (divergentă)' : 'lentilă biconvexă (convergentă)', 545, 850, 22, fix > 0.02 ? C.hi : C.dim);
    },
  };
}

/* ================= câmpul vizual: perimetrul, culorile ================= */
export function field() {
  return {
    home: HOME,
    anchors: [[500, 120], [880, 470], [700, 260], [300, 640]],
    draw(g, t, b) {
      bg(g);
      const cx = 500, cy = 480, R = 330;
      g.save(); g.fillStyle = 'rgba(247,243,232,.96)'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke();
      g.strokeStyle = 'rgba(80,110,170,.25)'; g.lineWidth = 2; for (let r = 1; r <= 3; r++) { g.beginPath(); g.arc(cx, cy, R * r / 3, 0, 7); g.stroke(); } for (let a = 0; a < 12; a++) { g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R * Math.cos(a * Math.PI / 6), cy + R * Math.sin(a * Math.PI / 6)); g.stroke(); } g.restore();
      // limitele (ochiul drept): lateral (dreapta) larg, nazal (stânga) și sus mai înguste
      const shape = (s) => { const P = []; for (let a = 0; a <= 360; a += 10) { const r = a * Math.PI / 180; const lat = Math.cos(r) > 0 ? 0.95 : 0.6; const up = Math.sin(r) < 0 ? 0.62 : 0.72; const rr = R * s * Math.sqrt((Math.cos(r) * lat) ** 2 + (Math.sin(r) * up) ** 2) / Math.hypot(Math.cos(r), Math.sin(r)); P.push([cx + rr * Math.cos(r), cy + rr * Math.sin(r)]); } return P; };
      const cols = [['#1d3b8f', 1], ['#2f63c9', 0.82], ['#c0392b', 0.66], ['#2e9e5b', 0.5]];
      cols.forEach(([c, s], k) => { if (k === 0 || act(b, 2)) { g.save(); g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); shape(s).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.stroke(); g.restore(); } });
      dot(g, cx, cy, 9, OUT, { ow: 0 });
      if (act(b, 1)) txt(g, 'lateral: peste 110°', 820, 860, 22, C.hi);
      if (act(b, 2)) txt(g, 'alb > albastru > roșu > verde', 500, 100, 22, C.hi);
      if (act(b, 3)) { dot(g, cx + 50, cy + 10, 22, '#22304d', { ow: 0 }); ptxt(g, 'scotom (pata oarbă)', cx + 90, cy + 60, 18, '#22304d'); }
      ptxt(g, 'nazal', cx - 250, cy, 19); ptxt(g, 'temporal', cx + 260, cy - 20, 19);
    },
  };
}

/* ================= bancul optic ================= */
export function bench() {
  // pași: 0 7 D → 14 cm · 1 12 D → 8 cm · 2 +(−5 D) → 14 cm · 3 4 D → 25 cm · 4 +(+3 D) → 14 cm
  const S = [[7, null, 14], [12, null, 8], [12, -5, 14], [4, null, 25], [4, 3, 14]];
  return {
    home: HOME,
    anchors: [[930, 300], [930, 380], [930, 460], [930, 540], [930, 620]],
    draw(g, t, b) {
      bg(g);
      const k = b.i < 0 ? 0 : Math.min(b.i, 4);
      const [D, add, cm] = S[k];
      const prev = k > 0 ? S[k - 1][2] : cm;
      const u = b.i < 0 ? 1 : st(b, k);
      const d = lerp(prev, cm, u);
      const px = 22, x0 = 260;
      // banc
      line(g, [[60, 720], [960, 720]], 18, '#8a6b4f');
      for (let c = 0; c <= 30; c += 5) { line(g, [[x0 + c * px, 712], [x0 + c * px, 728]], 3, OUT, { noOut: true }); txt(g, String(c), x0 + c * px, 760, 17, C.cream, { w: 700 }); }
      txt(g, 'cm', x0 + 31 * px + 10, 760, 17, C.cream, { w: 700 });
      // flacăra (obiectul)
      dot(g, 90, 520, 22, '#ff9f43', { ow: 4 }); line(g, [[90, 545], [90, 715]], 14, '#c9ced8');
      // lentila
      lens(g, x0, 520, 120, 'conv'); txt(g, `${D > 0 ? '+' : ''}${D} D`, x0, 370, 26, C.hi);
      if (add) { lens(g, x0 - 50, 520, 110, add < 0 ? 'div' : 'conv'); txt(g, `${add > 0 ? '+' : ''}${add} D`, x0 - 60, 330, 22, add < 0 ? C.blueL : C.ok); }
      // ecranul (hârtia de calc)
      const sx = x0 + d * px;
      g.save(); g.fillStyle = 'rgba(247,243,232,.85)'; g.fillRect(sx - 6, 400, 12, 240); g.strokeStyle = OUT; g.lineWidth = 4; g.strokeRect(sx - 6, 400, 12, 240); g.restore();
      line(g, [[sx, 640], [sx, 712]], 8, '#c9ced8');
      // linia „retinei normale” la 14 cm
      dashed(g, x0 + 14 * px, 380, x0 + 14 * px, 700, '#7fe0a0', 3, 0.8); txt(g, 'retina „normală”: 14 cm', x0 + 14 * px, 360, 18, C.ok, { w: 700 });
      txt(g, `imaginea clară la ~${Math.round(d)} cm`, 620, 140, 26, Math.round(d) === 14 ? C.ok : C.bad);
      txt(g, ['ochi normal (emetrop)', 'cristalin prea bombat: ochi miop', 'ochelar divergent: miopia corectată', 'cristalin prea plat: ochi hipermetrop', 'ochelar convergent: hipermetropia corectată'][k], 620, 200, 22, C.cream, { w: 700 });
    },
  };
}

/* ================= optotipul ================= */
export function optotype() {
  const rows = [50, 40, 30, 25, 20, 15, 12, 10, 8, 6, 5];
  return {
    home: HOME,
    anchors: [[230, 140], [230, 800], [600, 200], [600, 470]],
    draw(g, t, b) {
      bg(g);
      panel(g, 120, 90, 420, 780, { fill: 'rgba(247,243,232,.97)', stroke: OUT, lw: 5 });
      const L = 'EFPTOZLDCB';
      rows.forEach((r, k) => { const s = 64 - k * 5; const y = 140 + k * 66; ptxt(g, L.slice(0, Math.min(k + 1, 7)).split('').join(' '), 330, y, s, '#111'); ptxt(g, r + ' m', 510, y, 15, '#55607a'); });
      if (act(b, 1)) { panel(g, 116, 795, 428, 66, { stroke: C.hi, lw: 5, fill: 'rgba(0,0,0,0)' }); }
      panel(g, 600, 200, 360, 220, { stroke: on(b, 2) ? C.hi : C.panelS, lw: on(b, 2) ? 5 : 3, alpha: dimA(b, 2, 0.45) });
      txt(g, 'citești de la 5 m', 780, 250, 22, C.hi, { alpha: dimA(b, 2, 0.45) });
      txt(g, 'normal: ultimul rând\nacuitate 5/5', 780, 340, 24, C.cream, { alpha: dimA(b, 2, 0.45) });
      panel(g, 600, 470, 360, 330, { stroke: on(b, 3) ? C.hi : C.panelS, lw: on(b, 3) ? 5 : 3, alpha: dimA(b, 3, 0.45) });
      txt(g, 'vezi doar primul rând\n(normal: de la 50 m)', 780, 560, 21, C.cream, { w: 700, alpha: dimA(b, 3, 0.45) });
      txt(g, 'acuitate 5/50', 780, 680, 34, C.key, { alpha: dimA(b, 3, 0.45) });
      if (act(b, 0) || b.i < 0) panel(g, 116, 106, 428, 66, { stroke: C.hi, lw: 4, fill: 'rgba(0,0,0,0)', alpha: b.i < 0 ? 0 : 1 });
    },
  };
}

/* ================= Purkinje-Sanson + perdeaua ================= */
export function purkinje() {
  return {
    home: HOME,
    anchors: [[150, 180], [560, 330], [560, 640]],
    draw(g, t, b) {
      bg(g);
      // perdeaua și geamul
      panel(g, 60, 100, 880, 200, { stroke: on(b, 0) ? C.hi : C.panelS, lw: on(b, 0) ? 5 : 3, alpha: dimA(b, 0, 0.45) });
      txt(g, 'perdeaua clară SAU copacul de afară clar, nu ambele', 500, 140, 22, C.hi, { alpha: dimA(b, 0, 0.45) });
      g.save(); g.globalAlpha *= dimA(b, 0, 0.45); g.strokeStyle = '#c9ced8'; g.lineWidth = 2; for (let x = 120; x < 500; x += 16) { g.beginPath(); g.moveTo(x, 170); g.lineTo(x, 280); g.stroke(); } for (let y = 170; y < 280; y += 16) { g.beginPath(); g.moveTo(120, y); g.lineTo(500, y); g.stroke(); } g.restore();
      line(g, [[760, 280], [760, 210]], 14, '#8a6b4f', { alpha: dimA(b, 0, 0.45) }); dot(g, 760, 190, 50, '#3f9e57', { ow: 4, alpha: dimA(b, 0, 0.45) });
      // ochiul cu 3 imagini ale flăcării
      ell(g, 500, 600, 330, 210, '#f4f1ea', { ow: 6 });
      dot(g, 500, 600, 150, '#6a8fd6', { ow: 5 }); dot(g, 500, 600, 70, '#14161f', { ow: 4 });
      const far = b.i === 2 ? (Math.sin(t * 1.6) + 1) / 2 : 0;
      const flame = (x, y, s, inv) => { g.save(); g.translate(x, y); g.scale(s, inv ? -s : s); g.fillStyle = '#ffd166'; g.beginPath(); g.moveTo(0, -26); g.quadraticCurveTo(16, 0, 0, 18); g.quadraticCurveTo(-16, 0, 0, -26); g.fill(); g.strokeStyle = OUT; g.lineWidth = 2.5; g.stroke(); g.restore(); };
      const a1 = dimA(b, 1, 1);
      flame(440, 555, 1.8, false); flame(565 - far * 40, 590, 2.4, false); flame(480, 650, 1.3, true);
      txt(g, '1: cornee\n(dreaptă)', 90, 520, 19, C.cream, { w: 700 });
      txt(g, '2: fața anterioară\na cristalinului\n(dreaptă)', 905, 560, 19, C.cream, { w: 700 });
      txt(g, '3: fața posterioară (răsturnată)', 500, 845, 19, C.cream, { w: 700 });
      line(g, [[150, 525], [410, 555]], 3, C.cream, { noOut: true }); line(g, [[830, 570], [600, 590]], 3, C.cream, { noOut: true });
      if (b.i === 2) txt(g, 'privește departe: imaginile drepte se mișcă', 500, 895, 21, C.hi);
    },
  };
}

/* ================= reflexul pupilar ================= */
export function pupil() {
  return {
    home: HOME,
    anchors: [[60, 210], [730, 200], [500, 590], [90, 680], [90, 820]],
    draw(g, t, b) {
      bg(g);
      const lamp = b.i < 0 || b.i >= 0;
      const shrink = b.i < 0 ? (Math.sin(t * 1.2) + 1) / 2 : b.i === 0 ? 0 : b.i === 1 ? clamp(b.bt / 1.5) : 1;
      const rL = lerp(70, 34, shrink), rR = lerp(70, 40, shrink);
      const beam = b.i === 0 ? clamp(b.bt / 1) : 1;
      if (lamp) { g.save(); g.globalAlpha = 0.35 * beam * dimA(b, 2, 0.5); g.fillStyle = '#ffe36e'; g.beginPath(); g.moveTo(60, 90); g.lineTo(270, 280); g.lineTo(200, 330); g.closePath(); g.fill(); g.restore(); }
      dot(g, 60, 90, 26, '#ffe36e', { ow: 4 });
      [[270, rL], [730, rR]].forEach(([x, r]) => { ell(g, x, 330, 170, 100, '#f4f1ea', { ow: 6 }); dot(g, x, 330, 90, '#6a8fd6', { ow: 5 }); dot(g, x, 330, r, '#14161f', { ow: 3 }); });
      txt(g, 'ochiul iluminat', 270, 460, 20, C.cream, { w: 700 }); txt(g, 'celălalt ochi', 730, 460, 20, C.cream, { w: 700 });
      if (act(b, 1)) txt(g, 'ambele pupile se micșorează sincron', 500, 520, 24, C.hi);
      if (act(b, 2)) txt(g, 'diferența dintre pupile ≤ 2 mm: nu e anizocorie', 500, 590, 23, C.ok);
      if (b.i === 3) {
        // cutia întunecată: lumină albă puternică → se stinge (pornește cronometrul) → lumina colorată slabă devine vizibilă
        panel(g, 150, 640, 420, 250, { fill: '#05060a', stroke: C.hi, lw: 5 });
        const ph = (b.bt % 7);
        if (ph < 1.5) dot(g, 360, 765, 60, '#ffffff', { ow: 3 });
        else dot(g, 360, 765, 26, '#e85d5d', { ow: 0, alpha: ph < 1.5 + 5 ? clamp((ph - 1.5) / 5) : 1 });
        txt(g, ph < 1.5 ? 'lumină albă puternică' : 'lumină colorată slabă', 360, 865, 18, C.cream, { w: 700 });
        timer(g, 770, 765, ph < 1.5 ? 0 : Math.min(ph - 1.5, 5) * 1000, { label: 'stinsă → o vezi', fmt: (ms) => (ms / 1000).toFixed(1) + ' s' });
        txt(g, 'normal: nu depășește 10 s', 770, 860, 20, C.ok, { w: 700 });
      }
      if (b.i === 4) {
        // LED-ul: pâlpâie la frecvență mică, pare aprins continuu la frecvență mare
        const f = 2 + Math.min(b.bt, 5) * 9;
        const onL = f > 40 || Math.sin(t * Math.PI * 2 * f) > 0;
        panel(g, 150, 640, 700, 250, { fill: '#05060a', stroke: C.hi, lw: 5 });
        dot(g, 330, 760, 44, onL ? '#ff5a5a' : '#3a1414', { ow: 4 });
        pill(g, 630, 740, 260, 64, '#101827', null, { r: 16, ow: 4 });
        txt(g, Math.round(f) + ' Hz', 630, 742, 30, '#7dffb0', { stroke: false, w: 800 });
        txt(g, f > 40 ? 'pare aprins continuu' : 'pâlpâie', 500, 860, 21, f > 40 ? C.ok : C.cream, { w: 700 });
      }
    },
  };
}

/* ================= Placido + Mariotte ================= */
export function placido() {
  return {
    home: HOME,
    anchors: [[140, 150], [560, 150]],
    draw(g, t, b) {
      bg(g);
      // keratoscopul: cercuri concentrice reflectate pe cornee; deformate în astigmatism
      const ast = b.i === 0 ? (Math.floor(t / 2) % 2) : 0;
      [[260, 360, false], [260, 680, true]].forEach(([x, y, def]) => {
        dot(g, x, y, 140, '#f4f1ea', { ow: 5 });
        for (let r = 120; r > 10; r -= 22) { g.save(); g.strokeStyle = '#1b1e2a'; g.lineWidth = 9; g.beginPath(); g.ellipse(x, y, r * (def ? 1.18 : 1), r * (def ? 0.78 : 1), def ? 0.5 : 0, 0, 7); g.stroke(); g.restore(); }
      });
      txt(g, 'cornee normală: cercuri', 260, 520, 19, C.ok, { w: 700 }); txt(g, 'astigmatism: cercuri deformate', 260, 845, 19, C.bad, { w: 700 });
      // pata oarbă: cerc + pătrat
      panel(g, 500, 220, 460, 300, { fill: 'rgba(247,243,232,.97)', stroke: OUT, lw: 5, alpha: dimA(b, 1, 0.5) });
      const near = b.i === 1 ? (Math.sin(t * 1.3) + 1) / 2 : 0.5;
      dot(g, 860, 370, 30, '#14161f', { ow: 0, alpha: dimA(b, 1, 0.5) });
      const vis = !(b.i === 1 && near > 0.35 && near < 0.7);
      if (vis) { g.save(); g.globalAlpha *= dimA(b, 1, 0.5); g.fillStyle = '#14161f'; g.fillRect(570, 340, 60, 60); g.restore(); }
      txt(g, 'ochiul stâng privește cercul; te apropii:\npătratul dispare, apoi reapare', 730, 600, 20, C.cream, { w: 700, alpha: dimA(b, 1, 0.5) });
      txt(g, 'imaginea pătratului cade pe pata oarbă', 730, 690, 20, C.hi, { alpha: dimA(b, 1, 0.5) });
    },
  };
}

/* ================= perimetrul + discromatopsii ================= */
export function perimeter() {
  return {
    home: HOME,
    anchors: [[150, 150], [620, 560]],
    draw(g, t, b) {
      bg(g);
      // semicercul perimetrului cu bila albă la centru; bagheta vine dinspre periferie
      g.save(); g.strokeStyle = '#c9ced8'; g.lineWidth = 16; g.beginPath(); g.arc(300, 420, 220, Math.PI, 0); g.stroke(); g.restore();
      dot(g, 300, 200, 16, '#ffffff', { ow: 4 });
      const a = b.i === 0 ? lerp(Math.PI, Math.PI * 1.42, (t % 3) / 3) : Math.PI * 1.25;
      dot(g, 300 + 220 * Math.cos(a), 420 + 220 * Math.sin(a), 14, C.key, { ow: 3, alpha: dimA(b, 0, 0.5) });
      head(g, 300, 470);
      txt(g, 'bărbia în suport · un ochi acoperit\nobiectul vine dinspre periferie spre centru\nse notează unghiul · semicercul se rotește cu 10°', 300, 700, 18, C.cream, { w: 700, alpha: dimA(b, 0, 0.5) });
      // planșă de discromatopsie
      const cx = 740, cy = 400, R = 170;
      g.save(); g.globalAlpha *= dimA(b, 1, 0.5); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip();
      for (let i = 0; i < 260; i++) { const x = cx - R + ((i * 97) % (2 * R)), y = cy - R + ((i * 53 + (i % 7) * 31) % (2 * R)); const inDigit = Math.abs(x - cx) < 50 && (Math.abs(y - cy + 70) < 18 || Math.abs(y - cy) < 18 || Math.abs(y - cy - 70) < 18 || (x > cx + 32 && y < cy + 80 && y > cy - 80)); dot(g, x, y, 10 + (i % 3) * 3, inDigit ? '#d8634f' : ['#8fb35b', '#a5c46b', '#7aa04d'][i % 3], { ow: 0 }); }
      g.restore();
      ell(g, cx, cy, R, R, null, { ow: 5 });
      txt(g, 'roșu pe verde: cine are discromatopsie\nnu vede cifra', cx, 640, 19, C.cream, { w: 700, alpha: dimA(b, 1, 0.5) });
    },
  };
}
function head(g, x, y) { ell(g, x, y, 46, 54, C.skin, { ow: 5 }); }

/* ================= iluziile optice ================= */
export function illusions() {
  return {
    home: HOME,
    anchors: [[80, 120], [80, 420], [560, 420], [930, 120]],
    draw(g, t, b) {
      bg(g);
      // Ponzo: șine convergente, două bare egale
      panel(g, 40, 80, 920, 290, { stroke: on(b, 0) ? C.hi : C.panelS, lw: on(b, 0) ? 5 : 3, alpha: dimA(b, 0, 0.45) });
      g.save(); g.globalAlpha *= dimA(b, 0, 0.45); line(g, [[220, 350], [470, 110]], 6, '#c9ced8', { noOut: true }); line(g, [[780, 350], [530, 110]], 6, '#c9ced8', { noOut: true }); line(g, [[420, 170], [580, 170]], 16, '#ff6b5e'); line(g, [[420, 300], [580, 300]], 16, '#ff6b5e'); g.restore();
      txt(g, 'propriu-zise (perspectiva): bara de sus pare mai mare', 500, 345, 19, C.cream, { w: 700, alpha: dimA(b, 0, 0.45) });
      // Hermann
      panel(g, 40, 400, 450, 470, { stroke: on(b, 1) ? C.hi : C.panelS, lw: on(b, 1) ? 5 : 3, alpha: dimA(b, 1, 0.45) });
      g.save(); g.globalAlpha *= dimA(b, 1, 0.45); g.fillStyle = '#f6f1ff'; g.fillRect(90, 450, 350, 350); g.fillStyle = '#111'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) g.fillRect(100 + i * 86, 460 + j * 86, 72, 72); g.restore();
      txt(g, 'fiziologice (contrast): pete gri', 265, 835, 19, C.cream, { w: 700, alpha: dimA(b, 1, 0.45) });
      // Rubin
      panel(g, 510, 400, 450, 470, { stroke: on(b, 2) ? C.hi : C.panelS, lw: on(b, 2) ? 5 : 3, alpha: dimA(b, 2, 0.45) });
      g.save(); g.globalAlpha *= dimA(b, 2, 0.45); g.fillStyle = '#111'; g.fillRect(560, 450, 350, 350); g.fillStyle = '#f6f1ff';
      g.beginPath(); g.moveTo(640, 460); g.lineTo(830, 460); g.bezierCurveTo(800, 540, 760, 560, 790, 620); g.bezierCurveTo(820, 680, 790, 760, 830, 790); g.lineTo(640, 790); g.bezierCurveTo(680, 760, 650, 680, 680, 620); g.bezierCurveTo(710, 560, 670, 540, 640, 460); g.fill(); g.restore();
      txt(g, 'cognitive: vază sau două fețe', 735, 835, 19, C.cream, { w: 700, alpha: dimA(b, 2, 0.45) });
    },
  };
}

/* ================= sacadele la citit ================= */
export function reading() {
  const words = ['MIȘCAREA', 'SACADATĂ:', 'PRIVIREA', 'SARE', 'DINTR-UN', 'LOC', 'ÎN', 'ALTUL'];
  return {
    home: HOME,
    anchors: [[120, 140], [120, 330], [120, 560], [120, 780]],
    draw(g, t, b) {
      bg(g);
      panel(g, 60, 90, 880, 160, { fill: 'rgba(247,243,232,.97)', stroke: OUT, lw: 5 });
      let x = 100; const pos = [];
      g.save(); g.font = '800 22px Inter'; words.forEach((w) => { const wd = g.measureText(w).width; pos.push(x + wd / 2); ptxt(g, w, x + wd / 2, 190, 22, '#111'); x += wd + 16; }); g.restore();
      const k = Math.floor((t * 2) % words.length);
      if (b.i <= 0) { pos.forEach((p, i) => { if (i < pos.length - 1) { g.save(); g.strokeStyle = C.key; g.lineWidth = 3; g.beginPath(); g.moveTo(p, 150); g.quadraticCurveTo((p + pos[i + 1]) / 2, 110, pos[i + 1], 150); g.stroke(); g.restore(); } }); dot(g, pos[k], 150, 12, C.key, { ow: 3 }); }
      // bara de timp: 10% mișcare, 90% fixare
      panel(g, 60, 290, 880, 150, { stroke: on(b, 1) ? C.hi : C.panelS, lw: on(b, 1) ? 5 : 3, alpha: dimA(b, 1, 0.45) });
      g.save(); g.globalAlpha *= dimA(b, 1, 0.45); g.fillStyle = '#5b9bff'; g.fillRect(120, 340, 700, 50); g.fillStyle = '#ff6b5e'; g.fillRect(820, 340, 80, 50); g.restore();
      txt(g, 'fixare ~90%', 470, 365, 22, OUT, { stroke: false }); txt(g, '~10%', 860, 420, 18, C.cream, { w: 700, alpha: dimA(b, 1, 0.45) });
      txt(g, 'propoziția: ~2 s, din care doar ~¼ s mișcare', 500, 315, 19, C.hi, { alpha: dimA(b, 1, 0.45) });
      // traseu EOG orizontal la citit: trepte
      chart(g, 60, 480, 880, 250);
      const P = []; let y = 700; for (let i = 0; i < 9; i++) { const x0 = 90 + i * 95; P.push([x0, y]); P.push([x0 + 80, y]); y -= 22; } P.push([900, 690]);
      trace(g, P, act(b, 2) ? 1 : 1, '#1d3b8f', 5);
      ptxt(g, 'EOG la citit: trepte (sacade)', 500, 505, 18);
      panel(g, 60, 760, 880, 130, { stroke: on(b, 3) ? C.hi : C.panelS, lw: on(b, 3) ? 5 : 3, alpha: dimA(b, 3, 0.45) });
      txt(g, 'citire neatentă: mai puține sacade, privirea pe mijlocul cuvântului\ncitire atentă: mai multe sacade, privirea pe începutul cuvântului', 500, 825, 19, C.cream, { w: 700, alpha: dimA(b, 3, 0.45) });
    },
  };
}

/* ================= parametrii sacadei ================= */
export function saccade() {
  return {
    home: HOME,
    anchors: [[160, 200], [650, 150], [800, 520], [100, 620]],
    draw(g, t, b) {
      bg(g);
      chart(g, 60, 110, 880, 440);
      // poziția ochiului în timp: latență 200 ms, apoi o sacadă de 80 ms (sigmoidă)
      const x0 = 120, ms = 1.6; // px pe ms
      const P = []; for (let m = 0; m <= 450; m += 5) { const s = m < 200 ? 0 : m < 280 ? (1 - Math.cos(Math.PI * (m - 200) / 80)) / 2 : 1; P.push([x0 + m * ms, 480 - s * 260]); }
      const u = b.i < 0 ? 1 : b.i === 0 ? clamp(b.bt / 2.5) : 1;
      trace(g, P, u, '#1d3b8f', 6);
      dashed(g, x0, 520, x0, 160, '#c0392b', 3); ptxt(g, 'stimul', x0, 140, 17, '#c0392b');
      if (u >= 1) {
        const a = dimA(b, 0, 0.4);
        g.save(); g.globalAlpha *= a; line(g, [[x0, 510], [x0 + 200 * ms, 510]], 4, '#c0392b', { noOut: true }); g.restore(); ptxt(g, 'latența ~200 ms', x0 + 100 * ms, 530, 18, '#c0392b');
        line(g, [[x0 + 200 * ms, 200], [x0 + 280 * ms, 200]], 4, '#2e9e5b', { noOut: true }); ptxt(g, 'durata ~80 ms', x0 + 240 * ms, 180, 18, '#2e9e5b');
        line(g, [[x0 + 300 * ms, 480], [x0 + 300 * ms, 220]], 4, '#7a3fbf', { noOut: true }); ptxt(g, 'amplitudinea ~20°', x0 + 300 * ms + 90, 350, 18, '#7a3fbf');
      }
      // tabelul 5: durata crește cu unghiul
      const T5 = [[10, 40, 250], [20, 60, 333], [30, 80, 375], [40, 100, 400], [50, 120, 417], [60, 140, 429]];
      panel(g, 60, 590, 880, 300, { stroke: act(b, 3) && b.i >= 0 ? C.hi : C.panelS, lw: on(b, 3) ? 5 : 3 });
      ['unghi (°)', 'durata (ms)', 'viteza (°/s)'].forEach((h, j) => txt(g, h, 140, 650 + j * 80, 19, C.hi, { align: 'left' }));
      T5.forEach((r, i) => r.forEach((v, j) => txt(g, String(v), 360 + i * 100, 650 + j * 80, 22, C.cream)));
    },
  };
}

/* ================= dipolul corneo-retinian: EOG ================= */
export function dipole() {
  return {
    home: HOME,
    anchors: [[860, 140], [210, 330], [800, 620], [500, 860]],
    draw(g, t, b) {
      bg(g);
      // ochiul văzut de sus, cu electrozii stânga/dreapta
      const ang = b.i < 0 || b.i === 2 ? Math.sin(t * 1.4) * 0.6 : b.i === 1 ? 0.6 * clamp(b.bt / 1.5) : 0;
      const cx = 500, cy = 330;
      dot(g, cx, cy, 130, '#f4f1ea', { ow: 6 });
      const fx = cx + Math.sin(ang) * 130, fy = cy - Math.cos(ang) * 130;
      dot(g, fx, fy, 34, '#6a8fd6', { ow: 4 }); dot(g, fx, fy, 14, '#14161f', { ow: 0 });
      txt(g, '+', cx + Math.sin(ang) * 80, cy - Math.cos(ang) * 80, 40, C.key);
      txt(g, '−', cx - Math.sin(ang) * 80, cy + Math.cos(ang) * 80, 44, C.blueL);
      [[260, '#ffd166', 'E stâng'], [740, '#ffd166', 'E drept']].forEach(([x, c, l]) => { pill(g, x, cy, 60, 90, c, null, { r: 14 }); txt(g, l, x, cy + 80, 17, C.cream, { w: 700 }); });
      txt(g, 'corneea +, spatele globului −', 500, 140, 22, C.hi);
      // traseul: pozitiv când corneea se apropie de electrodul drept
      chart(g, 80, 520, 840, 280);
      line(g, [[100, 660], [900, 660]], 2, '#8090b0', { noOut: true });
      const N = 160, P = []; for (let i = 0; i <= N; i++) { const tt = t - (N - i) * 0.03; const a = b.i < 0 || b.i === 2 ? Math.sin(tt * 1.4) * 0.6 : b.i === 1 ? 0.6 * clamp((b.bt - (N - i) * 0.03) / 1.5) : 0; P.push([100 + i * 5, 660 - a * 180]); }
      trace(g, P, 1, '#1d3b8f', 5);
      ptxt(g, 'privește drept: 0', 230, 690, 17); ptxt(g, 'spre dreapta: +', 800, 560, 17, '#c0392b');
      if (act(b, 3)) txt(g, '0,4–1,0 mV între cornee și retină · precizie ~2° · rotație maximă 70°', 500, 860, 19, C.cream, { w: 700 });
    },
  };
}

/* ================= BIOPAC: 10A, 10B, 10C ================= */
export function eogLab() {
  return {
    home: HOME,
    anchors: [[100, 130], [100, 400], [560, 640], [100, 640]],
    draw(g, t, b) {
      bg(g);
      const sq = (y0, amp, per) => { const P = []; for (let x = 0; x <= 780; x += 4) { const ph = Math.floor(x / per) % 4; P.push([140 + x, y0 - [0, amp, 0, -amp][ph]]); } return P; };
      chart(g, 80, 90, 840, 230, {}); trace(g, sq(205, 70, 50), 1, '#1d3b8f', 5); ptxt(g, '10A · orizontal (30 s): dreapta = sus, stânga = jos', 500, 110, 17);
      g.save(); g.globalAlpha *= dimA(b, 0, 0.5); g.restore();
      chart(g, 80, 350, 840, 230, {}); trace(g, sq(465, 70, 70), 1, '#7a3fbf', 5); ptxt(g, '10B · vertical (30 s): sus / jos', 500, 370, 17);
      // 10C: X-Y + Dots
      chart(g, 80, 610, 400, 280, {});
      for (let i = 0; i < 120; i++) { const r = (i % 11) * 9 * ((i % 3) + 1) / 2, a = i * 2.4; dot(g, 280 + Math.cos(a) * r, 750 + Math.sin(a) * r * 0.8, 4, '#c0392b', { ow: 0 }); }
      ptxt(g, '10C · X-Y („Dots”): unde s-a uitat', 280, 630, 16);
      panel(g, 520, 610, 400, 280, { stroke: on(b, 3) ? C.hi : C.panelS, lw: on(b, 3) ? 5 : 3 });
      txt(g, 'Lesson 10 (EOG)\nsubiectul nu mișcă deloc capul\nnu vorbește, nu râde', 720, 700, 18, C.cream, { w: 700 });
      txt(g, 'puncte dese = mișcare lentă\npuncte rare = mișcare bruscă', 720, 820, 18, C.hi, { w: 700 });
    },
  };
}

/* ================= pendula: urmărirea reală vs imaginată ================= */
export function pendulum() {
  return {
    home: HOME,
    anchors: [[100, 150], [100, 560], [70, 860]],
    draw(g, t, b) {
      bg(g);
      chart(g, 80, 100, 840, 330); chart(g, 80, 470, 840, 330);
      const P1 = [], P2 = [];
      for (let x = 0; x <= 780; x += 3) { const d = Math.exp(-x / 900); P1.push([110 + x, 265 - 110 * d * Math.cos(x / 40)]); }
      let y = 635; for (let x = 0; x <= 780; x += 26) { const target = 635 - 100 * Math.cos(x / 40); P2.push([110 + x, y]); y = target + ((x * 7) % 23) - 11; P2.push([110 + x + 4, y]); }
      const u1 = b.i < 0 ? 1 : b.i === 0 ? clamp(b.bt / 3) : 1, u2 = b.i < 0 ? 1 : b.i === 1 ? clamp(b.bt / 3) : b.i > 1 ? 1 : 0;
      trace(g, P1, u1, '#1d3b8f', 5); trace(g, P2, u2, '#c0392b', 5);
      ptxt(g, 'pendula reală: urmărire lină, continuă', 500, 125, 19); ptxt(g, 'pendula imaginată (ochii închiși): mișcare sacadată, neregulată', 500, 495, 19, '#c0392b');
      if (act(b, 2)) txt(g, 'urmărirea lină poate fi alterată în boli (ex. schizofrenia)', 500, 860, 21, C.hi);
    },
  };
}

/* ================= LED-urile: sacadele la unghiuri diferite ================= */
export function ledSacc() {
  return {
    home: HOME,
    anchors: [[120, 140], [120, 470], [90, 870]],
    draw(g, t, b) {
      bg(g);
      // panoul cu LED-uri și subiectul
      line(g, [[100, 200], [900, 200]], 16, '#3a465f');
      const angs = [-50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50];
      const k = Math.floor(t / 1.5) % 10, on1 = [10, -10, 20, -20, 30, -30, 40, -40, 50, -50][k];
      angs.forEach((a) => { const x = 500 + a * 7.5; dot(g, x, 200, 14, a === 0 ? '#ffffff' : a === on1 && (b.i <= 0) ? '#ff4d4d' : '#5a2a2a', { ow: 3 }); if (a !== 0) txt(g, `${Math.abs(a)}°`, x, 160, 15, C.cream, { w: 700 }); });
      head(g, 500, 340);
      line(g, [[500, 300], [500 + on1 * 7.5, 214]], 3, C.hi, { noOut: true, alpha: b.i <= 0 ? 1 : 0.3 });
      txt(g, 'privești centrul → LED-ul aprins → înapoi la centru (fără să miști capul)', 500, 420, 18, C.cream, { w: 700 });
      // traseu: sacade de amplitudini crescânde, durate constante pe unghi
      chart(g, 80, 480, 840, 330);
      const P = []; let x = 100; [10, -10, 20, -20, 30, -30, 40, -40, 50, -50].forEach((a) => { P.push([x, 645]); x += 14; P.push([x, 645]); x += 2 + Math.abs(a) * 0.15; P.push([x, 645 - a * 2.4]); x += 36; P.push([x, 645 - a * 2.4]); x += 2 + Math.abs(a) * 0.15; P.push([x, 645]); x += 10; });
      trace(g, P, 1, '#1d3b8f', 5);
      ptxt(g, '10° · 20° · 30° · 40° · 50°, alternativ dreapta (+) / stânga (−)', 500, 500, 17);
      if (act(b, 2)) txt(g, 'durata sacadei e constantă pentru același unghi', 500, 870, 21, C.hi);
    },
  };
}

/* ================= recapitulare: viciile de refracție pe o pagină ================= */
export function refrMap() {
  return {
    home: HOME, anchors: [],
    draw(g) {
      bg(g);
      const rows = [['miopie', 'focar în fața retinei', 'biconcavă', '#ff6b5e', 640], ['hipermetropie', 'focar în spatele retinei', 'biconvexă', '#ffd166', 880], ['astigmatism', 'focare multiple (cornee neregulată)', 'cilindrică', '#c792ff', null], ['prezbitism', 'cristalinul nu se mai bombează', 'nu vezi aproape', '#7fd6ff', null], ['cataractă', 'cristalin opac (calciu)', '—', '#b9a7d8', null]];
      rows.forEach(([a, c, d, col], k) => { const y = 120 + k * 160; panel(g, 40, y - 60, 920, 130, { stroke: col, lw: 4 }); txt(g, a, 70, y - 20, 26, col, { align: 'left' }); txt(g, c, 70, y + 25, 20, C.cream, { align: 'left', w: 700 }); txt(g, d, 930, y + 5, 21, C.hi, { align: 'right' }); });
    },
  };
}
