// Scenele cartoon 2D ale Histo LP 2 (Modulul 2): țesutul nervos — neuronul piramidal (HE și impregnație Golgi), astrocitul protoplasmatic.
import { OUT, clamp, lerp, ease, srand, rr, blob, paint, bb, glowRing, field, arrow } from './kit2d.js';
import { atlas, mosaic } from './atlas.js';
import { recLama } from './rec.js';

const fieldC = (g, x, y, r, f, ring) => field(g, x, y, r, () => { f(); g.beginPath(); g.arc(x, y, r, 0, 7); }, ring);
const W = 1000, H = 934;
const cam = (x, y, z) => ({ x, y, z });
const HOME = cam(500, 467, 1);
const lbl = (at, html, o = {}) => ({ at, html, ...o });
const bgFill = (g, a, b, w = W, h = H) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(-2000, -2000, w + 4000, h + 4000); };
const u = (b, k = 0.85) => (b.i >= 0 ? clamp(b.bt / (b.bd * k)) : 1);
const ring = (g, b, i, x, y, rx, ry = rx, rot = 0) => { if (b.i === i) glowRing(g, x, y, rx, ry, rot, ease(b.bt * 1.5)); };

const HEc = { bg: '#f5d3e6', bg2: '#efc2da', cyto: '#b95aa0', cytoS: '#94407f', nuc: '#ddd0ff', nucS: '#5a3fb0', glia: '#3b2a8e' };
const AGc = { bg: '#eadcb0', bg2: '#dcc791', ink: '#17110d' };
const ASc = { bg: '#f08a2c', bg2: '#df6f18', ink: '#22120a' };

/* ---------- prelungiri ---------- */
// ramură recursivă (dendrite): linie groasă care se subțiază și se ramifică
function branch(g, x, y, ang, len, w, depth, col, prog = 1, spines = false, sp = 1) {
  if (depth < 0 || prog <= 0) return;
  const L = len * clamp(prog * 1.6);
  const x1 = x + Math.cos(ang) * L, y1 = y + Math.sin(ang) * L;
  g.save(); g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(ang + 0.15) * L * 0.5, y + Math.sin(ang + 0.15) * L * 0.5, x1, y1); g.stroke();
  if (spines && w < 6 * Math.max(1, sp)) { g.fillStyle = col; for (let k = 1; k < 6; k++) { const px = x + (x1 - x) * k / 6, py = y + (y1 - y) * k / 6; g.beginPath(); g.arc(px + Math.cos(ang + 1.57) * w, py + Math.sin(ang + 1.57) * w, w * 0.45, 0, 7); g.fill(); } }
  g.restore();
  if (prog > 0.6) { const p2 = (prog - 0.6) / 0.4; branch(g, x1, y1, ang - 0.45, len * 0.62, w * 0.62, depth - 1, col, p2, spines, sp); branch(g, x1, y1, ang + 0.4, len * 0.6, w * 0.62, depth - 1, col, p2, spines, sp); }
}
// neuron piramidal: pericarion triunghiular, vârful în sus (spre suprafața scoarței); dendrite din vârfuri, axon din mijlocul bazei
// mode 'he': doar pericarionul eozinofil + nucleu rotund + începutul prelungirilor; 'ag': totul negru, prelungiri lungi
function pyramid(g, x, y, s, t, mode = 'he', o = {}) {
  const top = [x, y - 70 * s], bl = [x - 48 * s, y + 38 * s], br = [x + 48 * s, y + 38 * s];
  const prog = o.prog ?? 1; const ag = mode === 'ag';
  const col = ag ? AGc.ink : '#c98bbd';
  const dl = ag ? 1 : 0.28;
  if (ag || prog > 0) {
    branch(g, top[0], top[1], -Math.PI / 2, 230 * s * dl, 13 * s, ag ? 3 : 0, col, prog, ag);
    branch(g, bl[0], bl[1], Math.PI * 0.78, 150 * s * dl, 10 * s, ag ? 2 : 0, col, prog, ag);
    branch(g, br[0], br[1], Math.PI * 0.22, 150 * s * dl, 10 * s, ag ? 2 : 0, col, prog, ag);
    // axonul: din mijlocul bazei, subțire, drept în jos
    if (o.axon !== false) { g.save(); g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = 5 * s; g.beginPath(); g.moveTo(x, y + 38 * s); g.lineTo(x, y + 38 * s + 300 * s * dl * clamp(prog * 1.3)); g.stroke(); g.restore(); }
  }
  const tri = new Path2D(); tri.moveTo(top[0], top[1] - 6 * s); tri.quadraticCurveTo(x + 30 * s, y - 10 * s, br[0] + 6 * s, br[1]); tri.quadraticCurveTo(x, y + 52 * s, bl[0] - 6 * s, bl[1]); tri.quadraticCurveTo(x - 30 * s, y - 10 * s, top[0], top[1] - 6 * s); tri.closePath();
  if (ag) paint(g, tri, AGc.ink, null, null, bb(x, y, 50 * s, 60 * s), OUT, 3 * s);
  else {
    paint(g, tri, HEc.cyto, HEc.cytoS, '#e7a9d6', bb(x, y, 50 * s, 60 * s), OUT, 4 * s);
    paint(g, blob(x, y + 4 * s, 17 * s, 17 * s, 0, t, 0.02, 12, x), HEc.nuc, null, '#ffffff', bb(x, y, 17 * s, 17 * s), HEc.nucS, 3 * s);
    g.save(); g.fillStyle = '#2b1a7a'; g.beginPath(); g.arc(x + 2 * s, y + 2 * s, 5 * s, 0, 7); g.fill(); g.restore();
  }
  return { top, bl, br, base: [x, y + 38 * s] };
}
// astrocit protoplasmatic: corp foarte mic, foarte multe prelungiri scurte, groase, bogat ramificate, cu asperități
function astro(g, x, y, s, t, o = {}) {
  srand(Math.round(x * 3 + y)); const prog = o.prog ?? 1; const col = o.col || ASc.ink;
  const n = 18;
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + rr(-0.15, 0.15); const L = rr(45, 70) * s; branch(g, x, y, a, L, rr(6, 9) * s, 2, col, prog, o.spines !== false, s); }
  paint(g, blob(x, y, 16 * s, 14 * s, 0.3, t, 0.1, 12, x), col, null, null, bb(x, y, 16 * s, 14 * s), OUT, 2 * s);
}

/* ---------- câmpuri ---------- */
const PYR = [[230, 330], [520, 250], [790, 380], [360, 640], [660, 700], [140, 760], [880, 760]];
function heField(g, t) {
  bgFill(g, HEc.bg, HEc.bg2);
  srand(3); g.save(); g.strokeStyle = 'rgba(190,110,160,.25)'; g.lineWidth = 2; for (let k = 0; k < 90; k++) { const x = rr(0, 1000), y = rr(0, 934); g.beginPath(); g.moveTo(x, y); g.lineTo(x + rr(-30, 30), y + rr(-30, 30)); g.stroke(); } g.restore();
  srand(5); for (let k = 0; k < 70; k++) { const x = rr(0, 1000), y = rr(0, 934); g.fillStyle = HEc.glia; g.beginPath(); g.arc(x, y, rr(5, 8), 0, 7); g.fill(); }
  PYR.forEach(([x, y], k) => pyramid(g, x, y, 0.75 + (k % 3) * 0.12, t, 'he'));
  g.save(); g.fillStyle = '#ffffff'; g.strokeStyle = OUT; g.lineWidth = 4; g.beginPath(); g.ellipse(460, 470, 60, 22, 0.4, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e23a4f'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(425 + k * 22, 455 + k * 9, 8, 0, 7); g.fill(); } g.restore();
}
// scoarța la ob. mic: meningele sus (arahnoida + pia mater), scoarța cu neuroni mici
function cortexLow(g, t) {
  bgFill(g, '#f7dcea', '#f2cfe2');
  g.save(); g.fillStyle = '#fbf6f9'; g.fillRect(-50, -50, 1100, 170); g.restore();
  // arahnoida: membrană ondulată, separată de scoarță printr-un spațiu
  g.save(); g.strokeStyle = '#c45f99'; g.lineWidth = 8; g.beginPath(); g.moveTo(-40, 70); g.bezierCurveTo(200, 20, 320, 110, 520, 40); g.bezierCurveTo(700, -10, 820, 90, 1040, 60); g.stroke();
  g.strokeStyle = 'rgba(196,95,153,.6)'; g.lineWidth = 2; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(120 + k * 160, 70); g.lineTo(140 + k * 160, 130); g.stroke(); } g.restore();
  // pia mater lipită de scoarță
  g.save(); g.strokeStyle = '#a8357a'; g.lineWidth = 9; g.beginPath(); g.moveTo(-40, 140); g.bezierCurveTo(300, 128, 700, 150, 1040, 138); g.stroke(); g.restore();
  srand(7); for (let k = 0; k < 160; k++) { const x = rr(0, 1000), y = rr(170, 934); g.fillStyle = HEc.glia; g.beginPath(); g.arc(x, y, rr(3, 5), 0, 7); g.fill(); }
  srand(8); for (let k = 0; k < 40; k++) { const x = rr(20, 980), y = rr(220, 900); pyramid(g, x, y, 0.22, t, 'he'); }
}
const AGP = [[250, 420], [560, 300], [820, 520], [420, 760]];
function agField(g, t) {
  bgFill(g, AGc.bg, AGc.bg2);
  srand(2); g.save(); g.fillStyle = 'rgba(120,90,40,.25)'; for (let k = 0; k < 200; k++) { g.beginPath(); g.arc(rr(0, 1000), rr(0, 934), rr(1.5, 3.5), 0, 7); g.fill(); } g.restore();
  AGP.forEach(([x, y], k) => pyramid(g, x, y, 0.8 + (k % 2) * 0.15, t, 'ag'));
}
const ASP = [[200, 220], [480, 170], [800, 260], [300, 520], [640, 470], [880, 620], [180, 800], [520, 780]];
function asField(g, t) {
  bgFill(g, ASc.bg, ASc.bg2);
  srand(4); g.save(); g.fillStyle = 'rgba(160,60,10,.3)'; for (let k = 0; k < 160; k++) { g.beginPath(); g.arc(rr(0, 1000), rr(0, 934), rr(2, 5), 0, 7); g.fill(); } g.restore();
  pyramid(g, 470, 640, 0.7, t, 'ag', { prog: 0.5 });
  ASP.forEach(([x, y], k) => astro(g, x, y, 0.9 + (k % 3) * 0.12, t));
  g.save(); g.strokeStyle = ASc.ink; g.lineCap = 'round'; g.lineWidth = 22; g.beginPath(); g.moveTo(940, 40); g.bezierCurveTo(880, 200, 960, 330, 900, 420); g.stroke(); g.restore();
}

/* =================================================== COPERTA / NOȚIUNI */
const FIELDS = { he: heField, low: cortexLow, ag: agField, as: asField };
function three(names, labels) {
  const pos = [[270, 260], [730, 260], [500, 690]]; const k = [0, 0, 0];
  return {
    home: HOME, cams: pos.map(([x, y]) => cam(x, y, 1.6)), anchors: pos.map(([x, y]) => [x - 150, y - 150]),
    labels: labels ? pos.map(([x, y], i) => lbl([x, y + 215], labels[i])) : [],
    draw(g, t, b) {
      bgFill(g, '#3a1d47', '#160b1d');
      pos.forEach(([x, y], i) => { k[i] = lerp(k[i], b.i === i ? 1 : 0, 0.08); fieldC(g, x, y, 190 + k[i] * 8, () => { g.save(); g.translate(x - 190, y - 190); g.scale(0.38, 0.407); FIELDS[names[i]](g, t); g.restore(); }); if (k[i] > 0.05) glowRing(g, x, y, 205, 205, 0, k[i]); });
    },
  };
}
const cover = () => three(['he', 'ag', 'as'], ['neuron piramidal · HE', 'neuron piramidal · Golgi', 'astrocit protoplasmatic · argentic']);
const recap = () => three(['he', 'ag', 'as']);

// clasificarea: țesut nervos → neuroni + celule gliale; SNC vs SNP
function classif() {
  const box = (g, x, y, w, h, txt, col, on) => { const p = new Path2D(); p.roundRect(x - w / 2, y - h / 2, w, h, 18); paint(g, p, col, null, null, [x - w / 2, y - h / 2, w, h], OUT, on ? 8 : 5); if (on) { g.save(); g.shadowColor = '#ffe36e'; g.shadowBlur = 24; g.strokeStyle = '#ffe36e'; g.lineWidth = 4; g.stroke(p); g.restore(); } g.save(); g.fillStyle = '#fff'; g.font = '800 30px "Plus Jakarta Sans", Inter, sans-serif'; g.textAlign = 'center'; const L = txt.split('\n'); L.forEach((l, k) => g.fillText(l, x, y + 10 + (k - (L.length - 1) / 2) * 36)); g.restore(); };
  return {
    home: HOME, cams: null, anchors: [[500, 70], [280, 400], [720, 400], [500, 640]],
    draw(g, t, b) {
      bgFill(g, '#2e1838', '#140a1a');
      g.save(); g.strokeStyle = '#d9c3ea'; g.lineWidth = 5; [[500, 140, 280, 320], [500, 140, 720, 320]].forEach(([a, c, d, e]) => { g.beginPath(); g.moveTo(a, c); g.lineTo(d, e); g.stroke(); }); g.restore();
      box(g, 500, 110, 360, 80, 'Țesut nervos', '#5b3a7a', b.i === 0);
      box(g, 280, 380, 360, 90, 'SNC', '#2f5fae', b.i === 1);
      box(g, 720, 380, 360, 90, 'SNP', '#3d8a4a', b.i === 2);
      box(g, 500, 600, 760, 90, 'Neuroni (ambele)', '#c7672a', b.i === 3 || b.i === 0);
      box(g, 280, 800, 360, 170, 'astrocite\noligodendrocite\nependimare · microglii', '#24417a', b.i === 1);
      box(g, 720, 800, 360, 170, 'celule satelite\ncelule Schwann', '#2a6a35', b.i === 2);
    },
  };
}
// ce arată fiecare colorație: HE = pericarionul; impregnația argentică = toată celula, neagră
function stains() {
  return {
    home: HOME, cams: [cam(260, 470, 1.4), cam(740, 470, 1.4), cam(500, 700, 1.4)],
    anchors: [[260, 160], [740, 160], [380, 700]],
    labels: [lbl([140, 760], 'HE'), lbl([860, 760], 'impregnație argentică'), lbl([500, 925], 'glie: corp mic, multe prelungiri')],
    draw(g, t, b) {
      bgFill(g, '#2e1838', '#140a1a');
      fieldC(g, 260, 470, 225, () => { bgFill(g, HEc.bg, HEc.bg2); srand(5); for (let k = 0; k < 30; k++) { g.fillStyle = HEc.glia; g.beginPath(); g.arc(rr(40, 480), rr(250, 700), 6, 0, 7); g.fill(); } pyramid(g, 260, 480, 1.6, t, 'he'); });
      fieldC(g, 740, 470, 225, () => { bgFill(g, AGc.bg, AGc.bg2); pyramid(g, 740, 480, 0.85, t, 'ag'); });
      fieldC(g, 500, 790, 120, () => { bgFill(g, ASc.bg, ASc.bg2); astro(g, 500, 790, 0.9, t); });
      if (b.i === 2) glowRing(g, 500, 790, 130, 130, 0, ease(b.bt * 1.5));
      if (b.i === 0) glowRing(g, 260, 470, 235, 235, 0, ease(b.bt * 1.5));
      if (b.i === 1) glowRing(g, 740, 470, 235, 235, 0, ease(b.bt * 1.5));
    },
  };
}

/* =================================================== OSPE */
function ospe() {
  const R = 250, C0 = [500, 330];
  const segs = [[0, 1, '#6d6178'], [1, 1.5, '#e07bb0'], [1.5, 3, '#c2558c'], [3, 3.75, '#9a2f66'], [3.75, 4, '#ff9fd0'], [4, 7, '#4a3d58']];
  const ang = (m) => -Math.PI / 2 + (m / 7) * Math.PI * 2;
  const clk = (m, out) => [C0[0] + Math.cos(ang(m)) * (R + out), C0[1] + Math.sin(ang(m)) * (R + out)];
  const pil = [[330, 90], [500, 300], [670, 140]]; const tA = [0.5, 1.25, 2.4, 3.4];
  return {
    home: HOME, cams: [cam(500, 700, 1.25), cam(500, 690, 1.25), cam(500, 680, 1.25)], anchors: pil.map(([x, h]) => [x, 900 - h - 30]),
    labels: [lbl(clk(0, 50), '0:00 · 7 min'), lbl(clk(0.5, 70), '1 min: citești'), lbl(clk(2.4, 90), 'scriptul: 2–3 min'), lbl(clk(6, 80), '6:00 · „mai e 1 minut”')],
    phase: (i) => ['Recunoașterea · 1 p', 'Descrierea · max 6 p', 'DD · 2 p'][i] || '',
    draw(g, t, b) {
      bgFill(g, '#2e1838', '#140a1a');
      g.save(); segs.forEach(([a, c, col], k) => { const on = (b.i === 0 && k === 1) || (b.i === 1 && k === 2) || (b.i === 2 && k === 3); g.strokeStyle = OUT; g.lineWidth = 48; g.beginPath(); g.arc(C0[0], C0[1], R, ang(a), ang(c)); g.stroke(); g.strokeStyle = col; g.lineWidth = 38; if (on) { g.shadowColor = col; g.shadowBlur = 22; } g.beginPath(); g.arc(C0[0], C0[1], R, ang(a) + 0.01, ang(c) - 0.01); g.stroke(); g.shadowBlur = 0; }); g.restore();
      const tm = b.i < 0 ? (t * 0.9) % 7 : tA[b.i] + clamp(b.bt / b.bd) * ((tA[b.i + 1] ?? 4) - tA[b.i]);
      g.save(); g.strokeStyle = OUT; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(C0[0], C0[1]); g.lineTo(...clk(tm, -60)); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 9; g.stroke(); g.fillStyle = '#fff'; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.arc(C0[0], C0[1], 20, 0, 7); g.fill(); g.stroke(); g.restore();
      pil.forEach(([x, h], i) => { const on = b.i === i; const hh = h * (on ? 1.08 : 1); const p = new Path2D(); p.roundRect(x - 62, 900 - hh, 124, hh, 14); paint(g, p, ['#e07bb0', '#c2558c', '#9a2f66'][i], null, null, [x - 62, 900 - hh, 124, hh], OUT, 7); g.fillStyle = '#fff'; g.font = '800 46px "Plus Jakarta Sans", Inter, sans-serif'; g.textAlign = 'center'; g.fillText(String(i + 1), x, 900 - hh / 2 + 16); });
    },
  };
}

/* =================================================== LAMA 1 · NEURON PIRAMIDAL HE */
function heRec() {
  return {
    home: HOME, cams: [cam(300, 80, 2.2), cam(700, 140, 2.2), cam(500, 520, 1.1), cam(500, 520, 1.6)],
    anchors: [[300, 30], [700, 100], [800, 300], [500, 420]],
    labels: [lbl([300, 175], 'meninge: arahnoida', { beats: [0] }), lbl([700, 195], 'meninge: pia mater', { beats: [1] }), lbl([800, 360], 'scoarța cerebrală', { beats: [-1, 2] }), lbl([500, 560], 'celule piramidale (mici, la ob. mic)', { beats: [3] })],
    draw(g, t, b) {
      cortexLow(g, t);
      ring(g, b, 0, 300, 75, 220, 45);
      ring(g, b, 1, 700, 142, 240, 22);
      ring(g, b, 2, 500, 540, 470, 350);
      ring(g, b, 3, 500, 520, 120, 100);
    },
  };
}
function heMare() {
  return {
    home: HOME, cams: [cam(500, 470, 1.6), cam(500, 470, 2.4), cam(500, 300, 1.6), cam(500, 680, 1.6), cam(500, 467, 1.0)],
    anchors: [[400, 360], [500, 430], [560, 180], [580, 640], [870, 100]],
    labels: [lbl([330, 560], 'pericarion triunghiular, eozinofil', { beats: [0] }), lbl([620, 500], 'nucleu rotund', { beats: [1] }), lbl([660, 160], 'dendrite (din vârfuri)', { beats: [2] }), lbl([620, 760], 'axon (din mijlocul bazei)', { beats: [3] }), lbl([840, 60], '↑ suprafața scoarței', { beats: [4] })],
    draw(g, t, b) {
      bgFill(g, HEc.bg, HEc.bg2);
      srand(5); for (let k = 0; k < 60; k++) { const x = rr(0, 1000), y = rr(0, 934); if (Math.hypot(x - 500, y - 470) > 200) { g.fillStyle = HEc.glia; g.beginPath(); g.arc(x, y, rr(6, 10), 0, 7); g.fill(); } }
      pyramid(g, 500, 470, 2.6, t, 'he');
      pyramid(g, 140, 220, 0.9, t, 'he'); pyramid(g, 860, 760, 0.9, t, 'he');
      if (b.i === 4) { arrow(g, 870, 300, 870, 40, '#ffffff', 8); }
      ring(g, b, 0, 500, 450, 150, 180);
      ring(g, b, 1, 500, 480, 60, 60);
      ring(g, b, 2, 500, 210, 80, 120);
      ring(g, b, 3, 500, 660, 40, 80);
    },
  };
}

/* =================================================== LAMA 2 · NEURON PIRAMIDAL GOLGI */
function agRec() {
  return {
    home: HOME, cams: [cam(500, 467, 1.0), cam(560, 300, 1.7), cam(560, 300, 1.7)],
    anchors: [[250, 220], [560, 150], [820, 330]],
    labels: [lbl([250, 640], 'celule negre pe fond deschis', { beats: [0] }), lbl([560, 470], 'pericarion triunghiular', { beats: [1] }), lbl([820, 760], 'vârful spre suprafață', { beats: [2] })],
    draw(g, t, b) {
      agField(g, t);
      ring(g, b, 0, 250, 420, 140, 200);
      ring(g, b, 1, 560, 300, 60, 70);
      if (b.i === 2) arrow(g, 940, 600, 940, 330, '#2a1534', 9);
    },
  };
}
function agMare() {
  return {
    home: HOME, cams: [cam(500, 500, 1.5), cam(500, 260, 1.3), cam(500, 560, 1.4), cam(500, 760, 1.5)],
    anchors: [[400, 440], [600, 120], [330, 620], [560, 800]],
    labels: [lbl([320, 520], 'pericarion triunghiular', { beats: [0] }), lbl([660, 70], 'dendrita din vârf, bogat ramificată', { beats: [1] }), lbl([230, 700], 'dendrite din colțurile bazei', { beats: [2] }), lbl([640, 860], 'un singur axon, din mijlocul bazei', { beats: [3] })],
    draw(g, t, b) {
      bgFill(g, AGc.bg, AGc.bg2);
      pyramid(g, 500, 500, 1.55, t, 'ag');
      ring(g, b, 0, 500, 490, 90, 110);
      ring(g, b, 1, 500, 230, 90, 170);
      ring(g, b, 2, 370, 610, 90, 70);
      ring(g, b, 3, 500, 780, 40, 110);
    },
  };
}
// De ce: aceeași celulă, două colorații — HE arată pericarionul, impregnația argentică umple de negru celula și toate prelungirile
function agWhy() {
  return {
    home: HOME, cams: [cam(500, 467, 1), cam(500, 467, 1), cam(500, 467, 1)],
    anchors: [[500, 120], [700, 300], [500, 820]],
    phase: (i) => ['1 · în HE: pericarionul', '2 · impregnația argentică: totul negru', '3 · arborele dendritic + axonul'][i] || '',
    draw(g, t, b) {
      const p = b.i; const k = p === 1 ? ease(u(b)) : p > 1 || p < 0 ? 1 : 0;
      bgFill(g, lerpC('#f5d3e6', '#eadcb0', k), lerpC('#efc2da', '#dcc791', k));
      if (k < 1) { g.save(); g.globalAlpha = 1 - k; pyramid(g, 500, 470, 1.5, t, 'he'); g.restore(); }
      if (k > 0) { g.save(); g.globalAlpha = k; pyramid(g, 500, 470, 1.5, t, 'ag', { prog: p === 2 ? 0.35 + 0.65 * ease(u(b)) : p === 1 ? 0.35 : 1 }); g.restore(); }
      if (p === 2) glowRing(g, 500, 470, 300, 400, 0, ease(b.bt * 1.5));
    },
  };
}
function lerpC(a, c, k) { const A = parseInt(a.slice(1), 16), C = parseInt(c.slice(1), 16); const ch = (s) => Math.round(lerp((A >> s) & 255, (C >> s) & 255, k)); return `rgb(${ch(16)},${ch(8)},${ch(0)})`; }

/* =================================================== LAMA 3 · ASTROCIT PROTOPLASMATIC */
function asRec() {
  return {
    home: HOME, cams: [cam(500, 467, 1.0), cam(470, 600, 1.6), cam(300, 520, 2.0)],
    anchors: [[200, 120], [470, 470], [300, 420]],
    labels: [lbl([200, 330], 'celule negre (impregnație argentică)', { beats: [0] }), lbl([470, 900], 'neuron piramidal', { beats: [1] }), lbl([300, 640], 'astrocit în jurul neuronului', { beats: [2] })],
    draw(g, t, b) {
      asField(g, t);
      ring(g, b, 0, 200, 220, 90, 90);
      ring(g, b, 1, 470, 620, 70, 110);
      ring(g, b, 2, 300, 520, 95, 95);
    },
  };
}
function asMare() {
  return {
    home: HOME, cams: [cam(500, 467, 2.2), cam(500, 467, 1.2), cam(500, 467, 1.4), cam(580, 360, 2.2)],
    anchors: [[500, 420], [500, 200], [300, 330], [620, 300]],
    labels: [lbl([500, 540], 'corp celular foarte mic', { beats: [0] }), lbl([780, 120], 'foarte multe prelungiri', { beats: [1] }), lbl([180, 700], 'scurte, groase, bogat ramificate', { beats: [2] }), lbl([680, 420], 'asperități', { beats: [3] })],
    draw(g, t, b) {
      bgFill(g, ASc.bg, ASc.bg2);
      astro(g, 500, 467, 2.3, t);
      ring(g, b, 0, 500, 467, 70, 70);
      ring(g, b, 1, 500, 467, 250, 250);
      ring(g, b, 2, 380, 400, 80, 45, 0.4);
      ring(g, b, 3, 580, 360, 50, 50);
    },
  };
}
// unde stau celulele gliale: substanța cenușie vs. substanța albă
function gliaWhere() {
  const col = (g, x, title, items, on, c) => { const p = new Path2D(); p.roundRect(x - 210, 120, 420, 700, 24); paint(g, p, c, null, null, [x - 210, 120, 420, 700], OUT, on ? 8 : 5); if (on) { g.save(); g.strokeStyle = '#ffe36e'; g.shadowColor = '#ffe36e'; g.shadowBlur = 22; g.lineWidth = 4; g.stroke(p); g.restore(); } g.save(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '800 34px "Plus Jakarta Sans", Inter, sans-serif'; g.fillText(title, x, 190); g.font = '600 28px Inter, sans-serif'; items.forEach((it, k) => g.fillText(it, x, 600 + k * 50)); g.restore(); };
  return {
    home: HOME, cams: null, anchors: [[290, 90], [710, 90], [500, 880]],
    draw(g, t, b) {
      bgFill(g, '#2e1838', '#140a1a');
      col(g, 290, 'Substanța cenușie', ['astrocit protoplasmatic', 'microglia', 'oligodendroglia'], b.i === 0, '#6b5a78');
      col(g, 710, 'Substanța albă', ['astrocit fibros', 'oligodendroglia', 'microglia'], b.i === 1, '#8a8796');
      g.save(); g.beginPath(); g.arc(290, 360, 150, 0, 7); g.clip(); bgFill(g, ASc.bg, ASc.bg2); astro(g, 290, 360, 1.6, t); g.restore(); g.save(); g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.arc(290, 360, 150, 0, 7); g.stroke(); g.restore();
      g.save(); g.beginPath(); g.arc(710, 360, 150, 0, 7); g.clip(); g.fillStyle = '#e9e1d0'; g.fillRect(560, 210, 300, 300); g.strokeStyle = '#2a2018'; g.lineCap = 'round'; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; g.lineWidth = 5; g.beginPath(); g.moveTo(710, 360); g.lineTo(710 + Math.cos(a) * 120, 360 + Math.sin(a) * 120); g.stroke(); } g.fillStyle = '#2a2018'; g.beginPath(); g.arc(710, 360, 14, 0, 7); g.fill(); g.restore(); g.save(); g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.arc(710, 360, 150, 0, 7); g.stroke(); g.restore();
      if (b.i === 2) { glowRing(g, 290, 360, 160, 160, 0, ease(b.bt * 1.5)); glowRing(g, 710, 360, 160, 160, 0, ease(b.bt * 1.5)); }
    },
  };
}

/* =================================================== DD + SCRIPT */
function ddPair({ spec }) {
  const o = spec.sceneOpts;
  return {
    home: HOME, cams: [cam(500, 470, 1.0), cam(500, 470, 1.0), cam(500, 470, 1.0), cam(500, 470, 1.0)],
    anchors: [[260, 140], [740, 140], [500, 800], [500, 140]],
    labels: [lbl([260, 820], o.l), lbl([740, 820], o.r)],
    draw(g, t, b) {
      bgFill(g, '#2e1838', '#140a1a');
      fieldC(g, 260, 470, 225, () => { g.save(); g.translate(35, 245); g.scale(0.45, 0.48); FIELDS[o.a](g, t); g.restore(); });
      fieldC(g, 740, 470, 225, () => { g.save(); g.translate(515, 245); g.scale(0.45, 0.48); FIELDS[o.b](g, t); g.restore(); });
      if (b.i >= 0) { glowRing(g, 260, 470, 235, 235, 0, ease(b.bt * 1.5)); glowRing(g, 740, 470, 235, 235, 0, ease(b.bt * 1.5)); }
    },
  };
}
function script({ spec }) {
  const o = spec.sceneOpts || {}; const n = spec.script.length; const tot = spec.durs.reduce((a, c) => a + c, 0);
  const WS = 600, HS = 897;
  return {
    W: WS, H: HS, home: cam(300, 448, 1), cams: null, anchors: [],
    phase: (i) => (i >= 0 ? `${spec.script[i].tm} · ${spec.script[i].at}` : ''),
    draw(g, t, b) {
      bgFill(g, '#2e1838', '#140a1a', WS, HS);
      fieldC(g, 300, 300, 230, () => { g.save(); g.translate(70, 70); g.scale(0.46, 0.49); FIELDS[o.f](g, t); g.restore(); });
      const C0 = [300, 700], R = 130; let acc = 0;
      spec.durs.forEach((d, i) => { const a0 = acc / tot, a1 = (acc + d) / tot; acc += d; const on = i === b.i, done = i < b.i; g.save(); g.strokeStyle = OUT; g.lineWidth = 36; g.beginPath(); g.arc(C0[0], C0[1], R, -Math.PI / 2 + a0 * Math.PI * 2, -Math.PI / 2 + a1 * Math.PI * 2 - 0.03); g.stroke(); g.strokeStyle = on ? '#ff9fd0' : done ? '#c2558c' : '#4a3d58'; g.lineWidth = 26; if (on) { g.shadowColor = '#ff9fd0'; g.shadowBlur = 20; } g.stroke(); g.restore(); });
      let f = 0; if (b.i >= 0) { let a = 0; for (let k = 0; k < b.i; k++) a += spec.durs[k]; f = (a + spec.durs[b.i] * clamp(b.bt / b.bd)) / tot; }
      const ang = -Math.PI / 2 + f * Math.PI * 2; g.save(); g.fillStyle = '#fff'; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.arc(C0[0] + Math.cos(ang) * R, C0[1] + Math.sin(ang) * R, 16, 0, 7); g.fill(); g.stroke(); g.restore();
      g.save(); g.fillStyle = '#fff'; g.font = '800 40px "Plus Jakarta Sans", Inter, sans-serif'; g.textAlign = 'center'; g.fillText(b.i >= 0 ? `${b.i + 1}/${n}` : '3 min', C0[0], C0[1] + 14); g.restore();
    },
  };
}
function fallback() { return { home: HOME, anchors: [], draw(g) { bgFill(g, '#2e1838', '#140a1a'); } }; }

export const SCENES = { atlas, mosaic, cover, classif, stains, ospe, heRec, heMare, agRec, agMare, agWhy, asRec, asMare, gliaWhere, ddPair, script, recap, recLama, fallback };
