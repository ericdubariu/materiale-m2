// Scenele cartoon 2D ale Histo LP 1 (Modulul 2): țesutul cartilaginos hialin (trahee), osul compact uscat și șlefuit, osul spongios HE.
import {
  OUT, HE, clamp, lerp, ease, srand, rr, blob, spindle, paint, bb, glowRing, bundle, wavy, field, arrow,
} from './kit2d.js';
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

/* ---------- culori ---------- */
const CA = { mat: '#bcc9ef', matD: '#9fb0e6', ter: '#8396dc', lac: '#eef1ff', cyto: '#7f7fd6', cytoS: '#5f5cc0', nuc: '#241d86', bg2: '#aebde9' };
const OS = { bg: '#dccdb2', bg2: '#cdbb9b', lam: '#b7a283', lamD: '#9c8666', blk: '#17120e', inter: '#c8b597' };
const SP = { tr: '#f27cb3', trL: '#ffb3d4', trS: '#d9558f', mar: '#7a3fa8', marL: '#a76ad0', fat: '#ffffff', ost: '#f6c3dc' };

/* ---------- celule ---------- */
// condrocit: condroplast clar + celulă cu citoplasmă bazofilă + nucleu rotund, hipercrom
function chondro(g, x, y, s, rot, t, o = {}) {
  const rx = (o.rx || 30) * s, ry = (o.ry || 22) * s;
  paint(g, blob(x, y, rx + 6 * s, ry + 6 * s, rot, t, 0.04, 12, x), CA.lac, null, '#ffffff', bb(x, y, rx, ry), OUT, 3 * s);
  paint(g, blob(x, y, rx * 0.86, ry * 0.86, rot, t, 0.05, 12, y), CA.cyto, CA.cytoS, '#b8b6f3', bb(x, y, rx, ry), OUT, 2.5 * s);
  paint(g, blob(x, y, 9 * s, 9 * s, 0, t, 0.02, 10, x + y), CA.nuc, null, null, bb(x, y, 9 * s, 9 * s), OUT, 2 * s);
}
// condroblast: lenticular, axul lung paralel cu suprafața, citoplasmă bazofilă, nucleu ovalar alungit, eucrom
function chondroblast(g, x, y, s, rot, t) {
  paint(g, spindle(x, y, 92 * s, 26 * s, rot, t, x), '#8e8adb', '#6e69c9', '#c8c5f6', bb(x, y, 46 * s, 13 * s), OUT, 3 * s);
  paint(g, spindle(x, y, 46 * s, 14 * s, rot, t, y), '#d9d6ff', '#c0bbf4', '#ffffff', bb(x, y, 23 * s, 7 * s), '#3d2f9c', 2.5 * s);
}
function fibrocyteThin(g, x, y, s, rot, t) {
  paint(g, spindle(x, y, 70 * s, 10 * s, rot, t, x), '#3a2a8a', null, null, bb(x, y, 35 * s, 5 * s), OUT, 2 * s);
}
// grup izogen axial (celule una peste alta) sau coronar (în inel), cu matrice teritorială
function isoGroup(g, x, y, s, kind, n, t, rot = 0) {
  g.save(); g.fillStyle = 'rgba(103,120,210,.55)'; g.beginPath();
  if (kind === 'ax') g.ellipse(x, y, 44 * s, (26 * n + 18) * s, rot, 0, 7); else g.arc(x, y, 64 * s, 0, 7);
  g.fill(); g.restore();
  for (let k = 0; k < n; k++) {
    if (kind === 'ax') { const d = (k - (n - 1) / 2) * 26 * s; chondro(g, x - Math.sin(rot) * d, y + Math.cos(rot) * d, s, rot, t, { rx: 30, ry: 11 }); } else { const a = k / n * Math.PI * 2 + 0.3; chondro(g, x + Math.cos(a) * 30 * s, y + Math.sin(a) * 30 * s, s * 0.8, a + Math.PI / 2, t, { rx: 26, ry: 16 }); }
  }
}
// osteoplast negru, lenticular, cu canalicule
function osteoplast(g, x, y, s, rot, o = {}) {
  srand(Math.round(x * 7 + y * 3));
  g.save(); g.strokeStyle = OS.blk; g.lineWidth = 1.6 * s; g.globalAlpha = 0.85;
  const n = o.n || 14;
  for (let k = 0; k < n; k++) { const a = rot + (k % 2 ? Math.PI / 2 : -Math.PI / 2) + rr(-0.9, 0.9); const L = rr(18, o.long ? 48 : 30) * s; const sx = x + Math.cos(rot) * rr(-12, 12) * s, sy = y + Math.sin(rot) * rr(-12, 12) * s; g.beginPath(); g.moveTo(sx, sy); const mx = sx + Math.cos(a) * L * 0.55 + rr(-5, 5) * s, my = sy + Math.sin(a) * L * 0.55 + rr(-5, 5) * s; g.quadraticCurveTo(mx, my, sx + Math.cos(a + rr(-0.3, 0.3)) * L, sy + Math.sin(a + rr(-0.3, 0.3)) * L); g.stroke(); }
  g.restore();
  paint(g, spindle(x, y, 30 * s, 11 * s, rot, 0, x), '#2b221a', null, null, bb(x, y, 15 * s, 6 * s), OUT, 1.5 * s);
}
// osteon pe secțiune transversală (os uscat și șlefuit)
function osteon(g, x, y, R, s = 1) {
  g.save();
  g.fillStyle = OS.bg; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
  const n = Math.max(8, Math.round(R / 14));
  for (let k = 1; k <= n; k++) { g.strokeStyle = k % 2 ? OS.lam : OS.lamD; g.lineWidth = 2.2 * s; g.beginPath(); g.arc(x, y, (R * k) / (n + 0.4), 0, 7); g.stroke(); }
  g.strokeStyle = OUT; g.lineWidth = 3 * s; g.globalAlpha = 0.5; g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke(); g.globalAlpha = 1;
  g.restore();
  const nO = Math.round(R / 9);
  for (let k = 0; k < nO; k++) { const a = k * 2.399, rr2 = R * (0.35 + 0.6 * ((k * 0.37) % 1)); osteoplast(g, x + Math.cos(a) * rr2, y + Math.sin(a) * rr2, 0.5 * s, a + Math.PI / 2, { n: 8 }); }
  paint(g, blob(x, y, R * 0.12, R * 0.12, 0, 0, 0.05, 12, x), OS.blk, null, null, bb(x, y, R * 0.12, R * 0.12), OUT, 3 * s);
}
function volkmann(g, x0, y0, x1, y1, w = 12) { g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = w + 5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = OS.blk; g.lineWidth = w; g.stroke(); g.restore(); }
// osteoblast cuboidal, bazofil, nucleu ovalar eucrom
function osteoblast(g, x, y, s, rot, t) {
  paint(g, blob(x, y, 18 * s, 15 * s, rot, t, 0.05, 10, x), '#7b5bc7', '#5c41a6', '#a991e6', bb(x, y, 18 * s, 15 * s), OUT, 2.5 * s);
  paint(g, blob(x, y - 2 * s, 8 * s, 6 * s, rot, t, 0.03, 10, y), '#d7ccff', null, null, bb(x, y, 8 * s, 6 * s), '#3b2591', 2 * s);
}
// osteocit în osteoplast: turtit, lenticular, citoplasmă redusă eozinofilă, nucleu hipercrom
function osteocyteHE(g, x, y, s, rot, t) {
  paint(g, spindle(x, y, 46 * s, 18 * s, rot, t, x), '#ffe3ef', null, null, bb(x, y, 23 * s, 9 * s), '#a43f73', 2 * s);
  paint(g, spindle(x, y, 30 * s, 9 * s, rot, t, y), '#2a1d78', null, null, bb(x, y, 15 * s, 5 * s), OUT, 1.5 * s);
}
// osteoclast: celulă gigantă, citoplasmă acidofilă, mulți nuclei
function osteoclast(g, x, y, s, rot, t) {
  paint(g, blob(x, y, 64 * s, 40 * s, rot, t, 0.08, 16, x), '#e46aa6', '#c84a89', '#ffb0d2', bb(x, y, 64 * s, 40 * s), OUT, 4 * s);
  for (let k = 0; k < 8; k++) { const a = k * 2.4, r = (k % 3 + 1) * 11 * s; paint(g, blob(x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 0.7, 9 * s, 7 * s, a, t, 0.03, 10, k), '#d6c8f6', null, null, bb(x, y, 9 * s, 7 * s), '#4c3aa6', 1.8 * s); }
}
function marrow(g, x, y, rx, ry, seed, dens = 1) {
  srand(seed);
  g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.clip();
  g.fillStyle = '#f7e7f2'; g.fillRect(x - rx, y - ry, rx * 2, ry * 2);
  for (let k = 0; k < 9 * dens; k++) { const fx = x + rr(-rx * 0.8, rx * 0.8), fy = y + rr(-ry * 0.8, ry * 0.8), fr = rr(14, 26); g.fillStyle = SP.fat; g.strokeStyle = 'rgba(120,60,140,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(fx, fy, fr, 0, 7); g.fill(); g.stroke(); }
  for (let k = 0; k < 260 * dens; k++) { const px = x + rr(-rx, rx), py = y + rr(-ry, ry); g.fillStyle = k % 5 ? SP.mar : '#d23a5a'; g.beginPath(); g.arc(px, py, rr(2.5, 5), 0, 7); g.fill(); }
  g.restore();
}

/* ---------- câmpuri (ob. mic / ob. mare) ---------- */
// cartilaj hialin la ob. mare: pericondru sus, apoi cartilaj
function cartField(g, t, o = {}) {
  bgFill(g, CA.mat, CA.bg2);
  // pericondru fibro-vascular (sus): fibre de colagen roz + fibrocite + un vas
  g.save(); g.fillStyle = '#f3b7d2'; g.fillRect(-50, -50, 1100, 150); g.restore();
  for (let k = 0; k < 5; k++) bundle(g, wavy(-40, 10 + k * 20, 1040, 20 + k * 20, 5, 3, k, 14), 8, { n: 2, c: { col: '#ea8fbb', colL: '#ffd0e4', colS: '#cf6d9d' } });
  [[180, 40, 0.05], [560, 70, -0.05], [850, 30, 0.04]].forEach(([x, y, r]) => fibrocyteThin(g, x, y, 1, r, t));
  g.save(); g.fillStyle = '#ffffff'; g.strokeStyle = OUT; g.lineWidth = 4; g.beginPath(); g.ellipse(380, 45, 34, 18, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e23a4f'; g.beginPath(); g.arc(372, 45, 7, 0, 7); g.arc(392, 48, 7, 0, 7); g.fill(); g.restore();
  // pericondru celular: condroblaste lenticulare, paralele cu suprafața
  srand(5);
  for (let k = 0; k < 9; k++) chondroblast(g, 60 + k * 112 + rr(-10, 10), 150 + rr(-10, 10), 1, rr(-0.08, 0.08), t);
  // tranziție treptată + cartilaj
  srand(11);
  for (let k = 0; k < 8; k++) chondro(g, 80 + k * 120 + rr(-15, 15), 230 + rr(-10, 10), 0.85, rr(-0.3, 0.3), t, { rx: 30, ry: 14 });
  isoGroup(g, 230, 450, 1, 'ax', 3, t, 0.1);
  isoGroup(g, 700, 420, 1, 'co', 4, t);
  isoGroup(g, 480, 700, 1, 'ax', 4, t, -0.2);
  isoGroup(g, 840, 720, 1, 'co', 5, t);
  [[420, 380], [110, 650], [600, 560], [330, 860], [880, 560], [140, 330], [560, 880], [760, 260]].forEach(([x, y], k) => chondro(g, x, y, 1, k, t));
}
// trahee la ob. mic: mucoasa, submucoasa cu glande, cartilaj hialin (tunica mijlocie), pericondru, adventiție
function tracheaField(g, t) {
  bgFill(g, '#fbf3f8', '#f6e6ef');
  const arc = (r) => { const p = new Path2D(); p.arc(500, -620, r, 0.18 * Math.PI, 0.82 * Math.PI); return p; };
  // adventiția (cea mai externă)
  g.save(); g.lineCap = 'butt';
  g.strokeStyle = '#f0b6d0'; g.lineWidth = 170; g.stroke(arc(1390));
  for (let k = 0; k < 6; k++) { g.strokeStyle = k % 2 ? '#e48fb8' : '#f6c5da'; g.lineWidth = 5; g.stroke(arc(1330 + k * 22)); }
  // pericondru extern
  g.strokeStyle = '#e07aab'; g.lineWidth = 26; g.stroke(arc(1290));
  // cartilaj hialin
  g.strokeStyle = CA.mat; g.lineWidth = 210; g.stroke(arc(1170));
  g.restore();
  srand(3);
  for (let k = 0; k < 260; k++) { const a = rr(0.2, 0.8) * Math.PI, r = rr(1075, 1265); const x = 500 + Math.cos(a) * r, y = -620 + Math.sin(a) * r; g.fillStyle = CA.nuc; g.beginPath(); g.ellipse(x, y, 4.5, 3, a, 0, 7); g.fill(); }
  g.save(); g.strokeStyle = '#e07aab'; g.lineWidth = 22; g.stroke(arc(1055)); g.restore();
  // submucoasa cu glande + mucoasa
  g.save(); g.strokeStyle = '#fbeef5'; g.lineWidth = 220; g.stroke(arc(930)); g.restore();
  srand(8);
  for (let k = 0; k < 16; k++) { const a = rr(0.24, 0.76) * Math.PI, r = rr(880, 1010); const x = 500 + Math.cos(a) * r, y = -620 + Math.sin(a) * r; paint(g, blob(x, y, 30, 22, a, t, 0.1, 12, k), '#6f73c9', '#5357b0', '#a0a4e8', bb(x, y, 30, 22), OUT, 3); g.fillStyle = '#e8e9ff'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
  g.save(); g.strokeStyle = '#e894bd'; g.lineWidth = 60; g.stroke(arc(800)); g.strokeStyle = '#5a56b8'; g.lineWidth = 20; g.setLineDash([10, 6]); g.stroke(arc(775)); g.restore();
  g.save(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(500, -620, 762, 0, 7); g.fill(); g.restore();
}
// os compact uscat și șlefuit la ob. mic
const OST = [[250, 230, 120], [560, 200, 105], [830, 300, 115], [380, 520, 125], [700, 560, 110], [200, 790, 110], [520, 820, 100], [860, 800, 105]];
function compactField(g, t) {
  bgFill(g, OS.inter, OS.bg2);
  // lamele interhaversiene arcuate
  g.save(); g.strokeStyle = OS.lam; g.lineWidth = 2.2;
  for (let k = 0; k < 40; k++) { const x = (k * 137) % 1000, y = (k * 241) % 934; g.beginPath(); g.arc(x, y, 160 + (k % 5) * 12, k, k + 1.1); g.stroke(); }
  g.restore();
  srand(2); for (let k = 0; k < 30; k++) osteoplast(g, rr(0, 1000), rr(0, 934), 0.5, rr(0, 3), { n: 8 });
  volkmann(g, 250, 230, 380, 520, 13); volkmann(g, 560, 200, 830, 300, 11); volkmann(g, 700, 560, 860, 800, 12);
  OST.forEach(([x, y, r]) => osteon(g, x, y, r));
}
// os spongios HE la ob. mic: trabecule roz + areole cu măduvă roșie
const AREOLE = [[200, 200, 175, 150], [610, 160, 215, 130], [900, 430, 110, 175], [450, 470, 175, 150], [160, 660, 145, 170], [710, 700, 200, 140], [430, 880, 190, 90], [950, 870, 95, 95]];
function spongField(g, t) {
  bgFill(g, SP.tr, '#ec6aa7');
  srand(4); g.save(); g.strokeStyle = 'rgba(160,40,100,.35)'; g.lineWidth = 2; for (let k = 0; k < 30; k++) { const x = rr(0, 1000), y = rr(0, 934); g.beginPath(); g.arc(x, y, rr(40, 120), rr(0, 6), rr(0, 6) + 0.9); g.stroke(); } g.restore();
  AREOLE.forEach(([x, y, rx, ry], k) => { marrow(g, x, y, rx, ry, k + 3); g.save(); g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.stroke(); g.restore(); });
  srand(9); for (let k = 0; k < 26; k++) { const x = rr(0, 1000), y = rr(0, 934); if (AREOLE.every(([ax, ay, rx, ry]) => ((x - ax) / (rx + 20)) ** 2 + ((y - ay) / (ry + 20)) ** 2 > 1)) osteocyteHE(g, x, y, 0.8, rr(0, 3), t); }
}

/* =================================================== COPERTA + NOȚIUNI */
const FIELDS = { cart: cartField, trah: tracheaField, comp: compactField, spong: spongField };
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
const cover = () => three(['cart', 'comp', 'spong'], ['cartilaj hialin · HE', 'os compact · uscat, șlefuit', 'os spongios · HE']);
const basics = () => three(['cart', 'comp', 'spong'], ['SF semidură', 'SF dură · partea minerală', 'SF dură · partea organică']);
const recap = () => three(['cart', 'comp', 'spong']);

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

/* =================================================== LAMA 1 · CARTILAJ HIALIN */
function cartRec() {
  return {
    home: HOME, cams: [cam(500, 300, 1.15), cam(500, 330, 1.15), cam(500, 520, 1.15), cam(500, 560, 1.15), cam(500, 640, 1.15)],
    anchors: [[500, 70], [300, 240], [500, 520], [200, 640], [500, 760]],
    labels: [lbl([500, 175], 'mucoasa', { beats: [0] }), lbl([760, 330], 'submucoasa (glande)', { beats: [1] }), lbl([500, 575], 'cartilajul hialin', { beats: [-1, 2] }), lbl([780, 660], 'pericondrul', { beats: [3] }), lbl([500, 850], 'adventiția', { beats: [4] })],
    draw(g, t, b) {
      tracheaField(g, t);
      ring(g, b, 0, 500, 145, 260, 45);
      ring(g, b, 1, 500, 320, 380, 70);
      ring(g, b, 2, 500, 545, 420, 85);
      ring(g, b, 3, 500, 668, 440, 28); ring(g, b, 3, 500, 435, 440, 22);
      ring(g, b, 4, 500, 780, 460, 70);
    },
  };
}
function perich() {
  return {
    home: HOME, cams: [cam(500, 70, 2.0), cam(500, 160, 2.0), cam(500, 260, 1.7), cam(500, 300, 1.2)],
    anchors: [[150, 40], [150, 140], [500, 220], [820, 280]],
    labels: [lbl([620, 120], 'extern: fibro-vascular', { beats: [0] }), lbl([620, 200], 'intern: celular (condroblaste)', { beats: [1] }), lbl([600, 205], 'condroblaste lenticulare, paralele cu suprafața', { beats: [2] }), lbl([500, 300], 'trecere treptată spre cartilaj', { beats: [3] })],
    draw(g, t, b) {
      cartField(g, t);
      ring(g, b, 0, 500, 55, 480, 50);
      ring(g, b, 1, 500, 150, 480, 34);
      ring(g, b, 2, 500, 150, 480, 34);
      ring(g, b, 3, 500, 235, 480, 40);
    },
  };
}
function cartMare() {
  return {
    home: HOME, cams: [cam(560, 560, 1.1), cam(600, 560, 1.6), cam(240, 450, 2.0), cam(700, 420, 2.0), cam(480, 700, 1.7)],
    anchors: [[560, 330], [600, 520], [240, 360], [700, 330], [480, 590]],
    labels: [lbl([330, 600], 'SF palid bazofilă', { beats: [0] }), lbl([600, 600], 'condrocit în condroplast', { beats: [1] }), lbl([240, 560], 'grup izogen axial', { beats: [2] }), lbl([700, 520], 'grup izogen coronar', { beats: [3] }), lbl([480, 840], 'matrice teritorială (mai închisă)', { beats: [4] })],
    draw(g, t, b) {
      cartField(g, t);
      ring(g, b, 0, 330, 600, 110, 80);
      ring(g, b, 1, 600, 560, 50, 42);
      ring(g, b, 2, 230, 450, 70, 110, 0.1);
      ring(g, b, 3, 700, 420, 80, 80);
      ring(g, b, 4, 480, 700, 70, 140, -0.2);
    },
  };
}
// De ce: condroblast → matrice → condrocit în condroplast → grup izogen (axial sau coronar) + matrice teritorială
function cartWhy() {
  return {
    home: HOME, cams: [cam(500, 300, 1.4), cam(500, 470, 1.4), cam(500, 560, 1.3), cam(500, 560, 1.3)],
    anchors: [[300, 200], [500, 360], [330, 420], [700, 420]],
    phase: (i) => ['1 · condroblastul face matrice', '2 · condrocit în condroplast', '3 · axial', '4 · coronar + matrice teritorială'][i] || '',
    labels: [lbl([500, 150], 'pericondru celular', { beats: [0] }), lbl([500, 640], 'condroplast', { beats: [1] }), lbl([330, 800], 'axial: „ca monedele într-un fișic”', { beats: [2] }), lbl([700, 800], 'coronar: în inel', { beats: [3] })],
    draw(g, t, b) {
      bgFill(g, CA.mat, CA.bg2);
      g.save(); g.fillStyle = '#f3b7d2'; g.fillRect(-50, -50, 1100, 170); g.restore();
      for (let k = 0; k < 5; k++) bundle(g, wavy(-40, 10 + k * 22, 1040, 20 + k * 22, 5, 3, k, 14), 8, { n: 2, c: { col: '#ea8fbb', colL: '#ffd0e4', colS: '#cf6d9d' } });
      const p = b.i;
      // 1: condroblastul secretă matrice (halou albastru care crește)
      const k0 = p === 0 ? u(b) : p > 0 ? 1 : 0;
      const cy = 250 + 200 * (p >= 1 ? (p === 1 ? ease(u(b)) : 1) : 0);
      if (p <= 1) {
        g.save(); g.fillStyle = 'rgba(103,120,210,.45)'; g.beginPath(); g.ellipse(500, cy, 60 + 120 * k0, 30 + 80 * k0, 0, 0, 7); g.fill(); g.restore();
        if (p === 1 && u(b) > 0.4) chondro(g, 500, cy, 1.5, 0, t); else chondroblast(g, 500, cy, 1.4, 0, t);
        for (let k = 0; k < 4; k++) chondroblast(g, 140 + k * 240, 175, 1, 0, t);
      } else {
        for (let k = 0; k < 4; k++) chondroblast(g, 140 + k * 240, 175, 1, 0, t);
        // 3: axial — o celulă devine 2, apoi 3, una peste alta
        const na = p === 2 ? 1 + Math.floor(clamp(u(b) * 1.1) * 2.99) : 3;
        isoGroup(g, 330, 560, 1.4, 'ax', na, t, 0);
        // 4: coronar — celulele se dispun în inel
        if (p === 3) { const nc = 1 + Math.floor(clamp(u(b) * 1.1) * 3.99); isoGroup(g, 700, 560, 1.3, 'co', nc, t); } else chondro(g, 700, 560, 1.4, 0, t);
      }
      if (p === 0) arrow(g, 560, 200, 620, 300, '#ffffff', 6);
    },
  };
}

/* =================================================== LAMA 2 · OS COMPACT */
function compRec() {
  return {
    home: HOME, cams: [cam(380, 520, 2.4), cam(380, 520, 1.6), cam(300, 380, 1.6), cam(560, 380, 1.4), cam(500, 467, 1.05)],
    anchors: [[380, 470], [380, 380], [300, 330], [470, 300], [700, 420]],
    labels: [lbl([380, 590], 'canal Havers (negru)', { beats: [0] }), lbl([380, 680], 'lamele concentrice', { beats: [1] }), lbl([210, 400], 'canal Volkmann', { beats: [2] }), lbl([470, 350], 'sistem interhaversian', { beats: [3] }), lbl([700, 690], 'osteon', { beats: [4] })],
    draw(g, t, b) {
      compactField(g, t);
      ring(g, b, 0, 380, 520, 30, 30);
      ring(g, b, 1, 380, 520, 128, 128);
      ring(g, b, 2, 315, 375, 30, 160, -0.42);
      ring(g, b, 3, 470, 370, 50, 50);
      ring(g, b, 4, 700, 560, 120, 120);
    },
  };
}
function compMare() {
  return {
    home: HOME, cams: [cam(500, 467, 1), cam(620, 330, 1.6), cam(620, 330, 2.4)],
    anchors: [[500, 300], [620, 260], [700, 330]],
    labels: [lbl([500, 560], 'canal Havers', { beats: [0] }), lbl([620, 420], 'osteoplast (lacună lenticulară)', { beats: [1] }), lbl([760, 470], 'canalicule: „păianjen”', { beats: [2] })],
    draw(g, t, b) {
      bgFill(g, OS.bg, OS.bg2);
      g.save(); for (let k = 1; k <= 9; k++) { g.strokeStyle = k % 2 ? OS.lam : OS.lamD; g.lineWidth = 3; g.beginPath(); g.arc(500, 467, 60 + k * 48, 0, 7); g.stroke(); } g.restore();
      for (let k = 0; k < 14; k++) { const a = k * 0.9, r = 120 + (k % 4) * 82; osteoplast(g, 500 + Math.cos(a) * r, 467 + Math.sin(a) * r, 1.5, a + Math.PI / 2, { long: true, n: 14 }); }
      paint(g, blob(500, 467, 58, 58, 0, t, 0.05, 12, 3), OS.blk, null, null, bb(500, 467, 58, 58), OUT, 5);
      ring(g, b, 0, 500, 467, 70, 70);
      ring(g, b, 1, 620, 330, 50, 30);
      ring(g, b, 2, 620, 330, 110, 90);
    },
  };
}
// De ce: osteonul = cilindru; pe secțiune transversală = inele; Volkmann leagă cilindrii
function compWhy() {
  return {
    home: HOME, cams: [cam(500, 467, 1), cam(500, 467, 1), cam(500, 467, 1), cam(720, 640, 1.6)],
    anchors: [[250, 140], [720, 520], [250, 470], [720, 560]],
    phase: (i) => ['1 · osteonul e un cilindru', '2 · tăiat transversal: inele', '3 · Volkmann leagă canalele Havers', '4 · golurile apar negre'][i] || '',
    labels: [lbl([250, 880], 'vedere laterală', { beats: [0, 1, 2] }), lbl([720, 880], 'secțiune transversală (lama ta)', { beats: [1, 2, 3] })],
    draw(g, t, b) {
      bgFill(g, '#2e1838', '#140a1a');
      const p = b.i; const X = [170, 330];
      // stânga: doi cilindri verticali cu canal central + Volkmann
      X.forEach((x) => { const gr = g.createLinearGradient(x - 70, 0, x + 70, 0); gr.addColorStop(0, '#b7a283'); gr.addColorStop(0.5, '#e8dbc3'); gr.addColorStop(1, '#a8926f'); g.fillStyle = gr; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(x - 70, 120, 140, 700, 30); g.fill(); g.stroke(); for (let k = 1; k < 4; k++) { g.strokeStyle = 'rgba(80,60,40,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 70 + k * 17, 125); g.lineTo(x - 70 + k * 17, 815); g.stroke(); g.beginPath(); g.moveTo(x + 70 - k * 17, 125); g.lineTo(x + 70 - k * 17, 815); g.stroke(); } g.fillStyle = OS.blk; g.fillRect(x - 9, 120, 18, 700); });
      if (p >= 2 || p < 0) { volkmann(g, 170, 420, 330, 520, 16); }
      // plan de tăiere
      const cutY = p === 0 ? 150 + 300 * ease(u(b)) : 450;
      if (p >= 0) { g.save(); g.strokeStyle = '#ffe36e'; g.setLineDash([16, 10]); g.lineWidth = 5; g.beginPath(); g.moveTo(60, cutY); g.lineTo(440, cutY); g.stroke(); g.restore(); }
      // dreapta: secțiunea
      if (p >= 1 || p < 0) {
        const k = p === 1 ? ease(u(b)) : 1;
        g.save(); g.globalAlpha = k;
        g.fillStyle = OS.inter; g.fillRect(500, 300, 440, 520);
        osteon(g, 620, 470, 120 * (0.6 + 0.4 * k), 1.2); osteon(g, 830, 650, 105 * (0.6 + 0.4 * k), 1.1);
        if (p >= 2 || p < 0) volkmann(g, 620, 470, 830, 650, 14);
        g.restore();
        g.save(); g.strokeStyle = OUT; g.lineWidth = 6; g.strokeRect(500, 300, 440, 520); g.restore();
      }
      if (p === 3) { glowRing(g, 620, 470, 30, 30, 0, ease(b.bt * 1.5)); glowRing(g, 725, 560, 60, 22, 0.7, ease(b.bt * 1.5)); }
    },
  };
}

/* =================================================== LAMA 3 · OS SPONGIOS */
function spongRec() {
  return {
    home: HOME, cams: [cam(440, 470, 1.6), cam(330, 360, 2.0), cam(500, 467, 1.0)],
    anchors: [[440, 330], [330, 330], [820, 220]],
    labels: [lbl([440, 640], 'areolă cu măduvă roșie', { beats: [0] }), lbl([330, 400], 'travee (trabeculă) osoasă', { beats: [1] }), lbl([820, 300], 'aspect buretos', { beats: [-1, 2] })],
    draw(g, t, b) {
      spongField(g, t);
      ring(g, b, 0, 440, 470, 160, 140);
      ring(g, b, 1, 330, 350, 55, 30, 0.6);
    },
  };
}
function spongMare() {
  const lam = (g) => { g.save(); g.strokeStyle = 'rgba(160,40,100,.45)'; g.lineWidth = 3; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(-50, 330 + k * 34); g.bezierCurveTo(300, 300 + k * 34, 700, 360 + k * 34, 1050, 320 + k * 34); g.stroke(); } g.restore(); };
  return {
    home: HOME, cams: [cam(500, 410, 1.3), cam(380, 400, 2.3), cam(500, 250, 2.0), cam(720, 600, 2.0)],
    anchors: [[160, 330], [380, 360], [460, 200], [720, 520]],
    labels: [lbl([330, 540], 'lamele osoase (SF eozinofilă)', { beats: [0] }), lbl([380, 460], 'osteocit în osteoplast', { beats: [1] }), lbl([500, 150], 'osteoblaste în șirag', { beats: [2] }), lbl([720, 760], 'osteoclast · lacuna Howship', { beats: [3] })],
    draw(g, t, b) {
      bgFill(g, '#f7e7f2', '#f1d9e8');
      marrow(g, 500, 120, 700, 140, 3); marrow(g, 300, 800, 400, 140, 4);
      // traveea
      g.save(); g.fillStyle = SP.tr; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.moveTo(-60, 280); g.bezierCurveTo(300, 250, 700, 300, 1060, 270); g.lineTo(1060, 600); g.bezierCurveTo(820, 600, 820, 700, 640, 690); g.bezierCurveTo(500, 680, 300, 590, -60, 600); g.closePath(); g.fill(); g.stroke(); g.restore();
      lam(g);
      // lacuna Howship (zonă mai palidă) + osteoclast
      g.save(); g.fillStyle = 'rgba(255,220,235,.85)'; g.beginPath(); g.ellipse(720, 640, 110, 50, 0, Math.PI, 0); g.fill(); g.restore();
      osteoclast(g, 720, 690, 1.25, 0, t);
      [[250, 420, 0.1], [380, 400, -0.05], [560, 450, 0.05], [870, 420, 0.1], [150, 500, 0]].forEach(([x, y, r]) => osteocyteHE(g, x, y, 1.4, r, t));
      for (let k = 0; k < 12; k++) osteoblast(g, 120 + k * 64, 255 + Math.sin(k * 0.6) * 10, 1.2, 0, t);
      ring(g, b, 0, 160, 420, 110, 90);
      ring(g, b, 1, 380, 400, 50, 30);
      ring(g, b, 2, 460, 250, 220, 40);
      ring(g, b, 3, 720, 670, 120, 70);
    },
  };
}
// De ce: remodelarea — osteoclastul sapă lacuna Howship, osteoblastele depun matrice pe margine
function spongWhy() {
  return {
    home: HOME, cams: [cam(700, 600, 1.5), cam(400, 330, 1.5), cam(400, 420, 1.8)],
    anchors: [[700, 500], [400, 230], [430, 420]],
    phase: (i) => ['1 · osteoclastul resoarbe', '2 · osteoblastele depun', '3 · osteocit în osteoplast'][i] || '',
    labels: [lbl([700, 800], 'lacuna Howship', { beats: [0] }), lbl([400, 190], 'osteoblaste pe margine', { beats: [1] }), lbl([430, 480], 'osteocit', { beats: [2] })],
    draw(g, t, b) {
      bgFill(g, '#f7e7f2', '#f1d9e8');
      marrow(g, 500, 120, 700, 150, 7); marrow(g, 500, 830, 700, 130, 8);
      const p = b.i;
      const dig = p === 0 ? ease(u(b)) : p > 0 || p < 0 ? 1 : 0;
      const dep = p === 1 ? ease(u(b)) : p > 1 || p < 0 ? 1 : 0;
      const top = 300 - 40 * dep;
      g.save(); g.fillStyle = SP.tr; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.moveTo(-60, top); g.bezierCurveTo(300, top - 20, 700, top + 10, 1060, top - 10); g.lineTo(1060, 640); g.lineTo(820, 640); g.quadraticCurveTo(700, 640 - 90 * dig, 580, 640); g.lineTo(-60, 640); g.closePath(); g.fill(); g.stroke(); g.restore();
      if (dep > 0) { g.save(); g.fillStyle = '#ff9fca'; g.globalAlpha = 0.9; g.beginPath(); g.moveTo(-60, top); g.bezierCurveTo(300, top - 20, 700, top + 10, 1060, top - 10); g.lineTo(1060, 300); g.bezierCurveTo(700, 310, 300, 280, -60, 300); g.closePath(); g.fill(); g.restore(); }
      g.save(); g.fillStyle = 'rgba(255,220,235,.85)'; g.beginPath(); g.ellipse(700, 640, 120, 90 * dig, 0, Math.PI, 0); g.fill(); g.restore();
      osteoclast(g, 700, 640 - 40 * dig + 30, 1.3, 0, t);
      for (let k = 0; k < 10; k++) { if (k === 5 && p === 2) continue; osteoblast(g, 120 + k * 64, top - 20, 1.3, 0, t); }
      if (p === 2 || p < 0) { const e = p === 2 ? ease(u(b)) : 1; const x = 440, y = lerp(top - 20, top + 50, e); if (e < 0.6) osteoblast(g, x, y, 1.3, 0, t); else osteocyteHE(g, x, y, 1.5, 0, t); }
      [[200, 470], [600, 520], [900, 450]].forEach(([x, y]) => osteocyteHE(g, x, y, 1.4, 0.1, t));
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

export const SCENES = { atlas, mosaic, cover, basics, ospe, cartRec, perich, cartMare, cartWhy, compRec, compMare, compWhy, spongRec, spongMare, spongWhy, ddPair, script, recap, recLama, fallback };
export const DRAW = { cartField, tracheaField, compactField, spongField };
