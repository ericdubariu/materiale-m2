// Scenele cartoon 2D ale Histo LP 3 (Modulul 2): măduva spinării HE, cerebelul HE, ganglionul vegetativ HE.
import { OUT, clamp, lerp, ease, srand, rr, blob, smooth, paint, bb, glowRing, field, arrow } from './kit2d.js';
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
const seg = (p, a, c) => clamp((p - a) / (c - a));

// paleta HE a sistemului nervos
const C = {
  white: '#f6e3ee', white2: '#efd3e3', myel: '#d8b3cf', gray: '#d7a3cb', gray2: '#cb92bf',
  cyto: '#b95aa0', cytoS: '#94407f', nuc: '#e4dbff', nucS: '#5a3fb0', nucl: '#2b1a7a', glia: '#3b2a8e',
  men: '#c45f99', mol: '#f3cfe0', mol2: '#ecc0d6', gran: '#4a3fa6', granD: '#2c2380', purk: '#b4489a', cbw: '#e6a6c8',
  gvbg: '#f2c9dc', gvbg2: '#e9b6cf', fib: '#d987b3', lipo: '#9a6a2c', sat: '#3b2a8e',
};

/* =================================================== CELULE */
// neuron multipolar mare (cornul anterior): corp stelat, citoplasmă eozinofilă, nucleu rotund central veziculos + nucleol
function motor(g, x, y, s, t, seed = 1) {
  srand(seed); const n = 6; const arms = [];
  for (let k = 0; k < n; k++) arms.push(k / n * Math.PI * 2 + rr(-0.25, 0.25));
  g.save(); g.lineCap = 'round'; g.strokeStyle = C.cyto;
  arms.forEach((a) => { const L = rr(60, 95) * s; g.lineWidth = 16 * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a + 0.2) * L * 0.6, y + Math.sin(a + 0.2) * L * 0.6, x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); g.lineWidth = 6 * s; g.beginPath(); g.moveTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.lineTo(x + Math.cos(a + 0.15) * L * 1.5, y + Math.sin(a + 0.15) * L * 1.5); g.stroke(); });
  g.restore();
  paint(g, blob(x, y, 44 * s, 40 * s, seed, t, 0.08, 14, seed), C.cyto, C.cytoS, '#e7a9d6', bb(x, y, 44 * s, 40 * s), OUT, 4 * s);
  paint(g, blob(x, y, 17 * s, 17 * s, 0, t, 0.02, 12, x), C.nuc, null, '#ffffff', bb(x, y, 17 * s, 17 * s), C.nucS, 3 * s);
  g.save(); g.fillStyle = C.nucl; g.beginPath(); g.arc(x + 2 * s, y - 1 * s, 5 * s, 0, 7); g.fill(); g.restore();
}
const gliaDot = (g, x, y, r) => { g.fillStyle = C.glia; g.beginPath(); g.ellipse(x, y, r, r * 0.85, x, 0, 7); g.fill(); };
// celula Purkinje: corp în formă de pară (porțiunea bombată în jos, spre granular), dendrite din vârf, axon din bază
function purk(g, x, y, s, t, o = {}) {
  const dp = o.dp ?? 1, ap = o.ap ?? 1, bp = o.bp ?? 1; if (bp <= 0) return;
  s *= ease(bp);
  if (dp > 0) {
    br(g, x, y - 50 * s, -Math.PI / 2 - 0.35, 95 * s, 12 * s, o.depth ?? 3, C.purk, dp);
    br(g, x, y - 50 * s, -Math.PI / 2 + 0.3, 110 * s, 13 * s, o.depth ?? 3, C.purk, dp);
  }
  if (ap > 0) { g.save(); g.lineCap = 'round'; g.strokeStyle = C.purk; g.lineWidth = 5 * s; g.beginPath(); g.moveTo(x, y + 42 * s); g.lineTo(x + 6 * s, y + 42 * s + (o.alen ?? 260) * s * ease(ap)); g.stroke(); g.restore(); }
  const p = smooth([[x, y - 58 * s], [x + 16 * s, y - 30 * s], [x + 33 * s, y + 6 * s], [x + 28 * s, y + 36 * s], [x, y + 46 * s], [x - 28 * s, y + 36 * s], [x - 33 * s, y + 6 * s], [x - 16 * s, y - 30 * s]]);
  paint(g, p, C.purk, '#8f2f78', '#e6a0d2', bb(x, y, 33 * s, 50 * s), OUT, 4 * s);
  paint(g, blob(x, y + 12 * s, 16 * s, 16 * s, 0, t, 0.02, 12, x), '#efe8ff', null, '#ffffff', bb(x, y + 12 * s, 16 * s, 16 * s), '#7a66c4', 2.5 * s);
  g.save(); g.fillStyle = C.nucl; g.beginPath(); g.arc(x, y + 12 * s, 4.5 * s, 0, 7); g.fill(); g.restore();
}
function br(g, x, y, ang, len, w, depth, col, prog = 1) {
  if (depth < 0 || prog <= 0) return;
  const L = len * clamp(prog * 1.6); const x1 = x + Math.cos(ang) * L, y1 = y + Math.sin(ang) * L;
  g.save(); g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(ang + 0.12) * L * 0.5, y + Math.sin(ang + 0.12) * L * 0.5, x1, y1); g.stroke(); g.restore();
  if (prog > 0.6) { const p2 = (prog - 0.6) / 0.4; br(g, x1, y1, ang - 0.45, len * 0.7, w * 0.62, depth - 1, col, p2); br(g, x1, y1, ang + 0.42, len * 0.68, w * 0.62, depth - 1, col, p2); }
}
// neuron de ganglion vegetativ: mic, stelat, 1–2 nuclei excentrici, rând incomplet de celule satelite + capsulă fibroasă, lipofuscină
function gvn(g, x, y, s, t, seed = 1, o = {}) {
  srand(seed * 7 + 3);
  const rot = rr(0, 6.28), ex = rr(0, 6.28);
  // capsula fibroasă subțire
  g.save(); g.strokeStyle = '#c77aa6'; g.lineWidth = 3 * s; g.beginPath(); g.ellipse(x, y, 52 * s, 46 * s, rot, 0, 7); g.stroke(); g.restore();
  // prelungiri scurte
  g.save(); g.lineCap = 'round'; g.strokeStyle = '#c070a4'; g.lineWidth = 8 * s; for (let k = 0; k < 4; k++) { const a = rot + k * 1.57 + rr(-0.3, 0.3); g.beginPath(); g.moveTo(x + Math.cos(a) * 30 * s, y + Math.sin(a) * 26 * s); g.lineTo(x + Math.cos(a) * 46 * s, y + Math.sin(a) * 40 * s); g.stroke(); } g.restore();
  paint(g, blob(x, y, 36 * s, 31 * s, rot, t, 0.1, 14, seed), '#c77bb0', '#a45d91', '#ecb9da', bb(x, y, 36 * s, 31 * s), OUT, 3.5 * s);
  // lipofuscina: granule brune
  g.save(); g.fillStyle = C.lipo; for (let k = 0; k < 7; k++) { const a = ex + Math.PI + rr(-0.8, 0.8), r = rr(6, 20) * s; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, rr(2, 3.6) * s, 0, 7); g.fill(); } g.restore();
  // nucleul (sau 2) excentric
  const nn = o.two ? 2 : 1;
  for (let k = 0; k < nn; k++) { const a = ex + (k ? 0.9 : 0), nx = x + Math.cos(a) * 17 * s, ny = y + Math.sin(a) * 14 * s; paint(g, blob(nx, ny, 10 * s, 10 * s, 0, t, 0.02, 10, nx), C.nuc, null, '#fff', bb(nx, ny, 10 * s, 10 * s), C.nucS, 2.2 * s); g.fillStyle = C.nucl; g.beginPath(); g.arc(nx, ny, 3 * s, 0, 7); g.fill(); }
  // celulele satelite: rând incomplet
  g.save(); g.fillStyle = C.sat; const ns = 6; for (let k = 0; k < ns; k++) { if (k === 2) continue; const a = rot + k / ns * 6.28 + rr(-0.15, 0.15); g.save(); g.translate(x + Math.cos(a) * 44 * s, y + Math.sin(a) * 39 * s); g.rotate(a + Math.PI / 2); g.beginPath(); g.ellipse(0, 0, 7 * s, 4 * s, 0, 0, 7); g.fill(); g.restore(); } g.restore();
}

/* =================================================== CÂMPURI */
// secțiunea transversală prin măduvă: substanța albă (oval), cenușia în H, canalul ependimar, meningele
const HR = [[0, -26], [50, -34], [92, -96], [128, -205], [158, -214], [138, -110], [150, -44], [186, 22], [232, 104], [218, 182], [140, 198], [86, 128], [40, 52], [0, 42]];
const HPTS = [...HR, ...HR.slice(1, -1).reverse().map(([x, y]) => [-x, y])];
function mdSection(g, t, cx, cy, s, p = 1) {
  const pc = seg(p, 0, 0.15), ph = seg(p, 0.15, 0.55), pw = seg(p, 0.55, 0.85), pm = seg(p, 0.85, 1);
  g.save(); g.translate(cx, cy); g.scale(s, s);
  if (pw > 0) {
    g.save(); g.globalAlpha = ease(pw);
    const ov = new Path2D(); ov.ellipse(0, 0, 330, 262, 0, 0, 7);
    paint(g, ov, C.white, C.white2, null, [-330, -262, 660, 524], OUT, 5);
    g.save(); g.clip(ov); srand(11); g.strokeStyle = C.myel; g.lineWidth = 1.6; for (let k = 0; k < 520; k++) { g.beginPath(); g.arc(rr(-330, 330), rr(-262, 262), rr(2.5, 4.5), 0, 7); g.stroke(); }
    // fisura mediană anterioară (jos) și șanțul median posterior (sus)
    g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 262); g.lineTo(0, 205); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(0, -262); g.lineTo(0, -40); g.stroke(); g.restore();
    g.restore();
  }
  if (ph > 0) {
    g.save(); const k = ease(ph) * 0.84; g.scale(k, k);
    const hp = smooth(HPTS); paint(g, hp, C.gray, C.gray2, null, [-232, -214, 464, 412], OUT, 4);
    g.save(); g.clip(hp); srand(12); for (let q = 0; q < 160; q++) gliaDot(g, rr(-232, 232), rr(-214, 198), rr(1.8, 3));
    [[-175, 120], [-205, 150], [-140, 165], [-190, 85], [175, 120], [205, 152], [142, 162], [192, 88]].forEach(([x, y], q) => motor(g, x, y, 0.24, t, q + 1));
    [[-125, -150], [-110, -95], [125, -150], [112, -95]].forEach(([x, y], q) => motor(g, x, y, 0.13, t, q + 9));
    g.restore(); g.restore();
  }
  if (pc > 0) { g.save(); g.fillStyle = '#ffffff'; g.strokeStyle = C.glia; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 6, 10 * ease(pc), 8 * ease(pc), 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  if (pm > 0) { g.save(); g.strokeStyle = C.men; g.lineWidth = 8; g.beginPath(); g.ellipse(0, 0, 342, 274, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pm); g.stroke(); g.restore(); }
  g.restore();
}
const mdField = (g, t) => { bgFill(g, '#fbf3f7', '#f4e4ee'); mdSection(g, t, 500, 467, 1.28); };
// cornul anterior la ob. mare: neuroni multipolari mari, nuclei gliali, masă eozinofilă fibrilară
const MZ = [[300, 300], [690, 250], [520, 620], [180, 700], [840, 700]];
function mdzField(g, t) {
  bgFill(g, '#e7bcd8', '#dcaacb');
  srand(21); g.save(); g.strokeStyle = 'rgba(160,70,130,.35)'; g.lineWidth = 2; for (let k = 0; k < 150; k++) { const x = rr(0, 1000), y = rr(0, 934), a = rr(0, 6.28), L = rr(20, 60); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a + 0.5) * L / 2, y + Math.sin(a + 0.5) * L / 2, x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); } g.restore();
  srand(22); for (let k = 0; k < 90; k++) { const x = rr(0, 1000), y = rr(0, 934); if (MZ.every(([a, c]) => Math.hypot(x - a, y - c) > 110)) gliaDot(g, x, y, rr(6, 9)); }
  MZ.forEach(([x, y], k) => motor(g, x, y, k === 2 ? 1.25 : 1.05, t, k + 3));
}
// cerebel: lamele (folii) desenate din același „copac”, cu straturile ca dungi concentrice
const CBT = [[500, 1000, 500, 800, 500, 640], [500, 640, 380, 560, 235, 330], [235, 330, 170, 240, 120, 140], [235, 330, 290, 220, 320, 115], [500, 640, 505, 400, 505, 170], [500, 640, 620, 560, 765, 330], [765, 330, 720, 220, 700, 110], [765, 330, 830, 240, 885, 150]];
function cbTree(g, w, col, dash) {
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.lineWidth = w; if (dash) g.setLineDash(dash);
  CBT.forEach(([a, b, c, d, e, f]) => { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(c, d, e, f); g.stroke(); });
  g.restore();
}
function cbField(g, t, p = 1) {
  const pw = seg(p, 0, 0.25), pg = seg(p, 0.25, 0.55), pp = seg(p, 0.55, 0.7), pm = seg(p, 0.7, 1);
  bgFill(g, '#fbf1f6', '#f6e6ef');
  if (pm > 0) { g.save(); g.globalAlpha = ease(pm); cbTree(g, 180, OUT); cbTree(g, 174, C.men); cbTree(g, 166, C.mol); g.restore(); }
  if (pm > 0.5) { srand(31); g.save(); g.strokeStyle = 'rgba(190,110,160,.35)'; g.lineWidth = 1.5; for (let k = 0; k < 120; k++) { const x = rr(0, 1000), y = rr(60, 934); g.beginPath(); g.moveTo(x, y); g.lineTo(x + rr(-14, 14), y - rr(10, 24)); g.stroke(); } g.restore(); }
  if (pp > 0) { g.save(); g.globalAlpha = ease(pp); cbTree(g, 134, C.purk, [11, 11]); g.restore(); }
  if (pg > 0) { const w = 112 * ease(pg); cbTree(g, w + 4, OUT); cbTree(g, w, C.gran); if (pg > 0.3) cbDots(g, w); }
  if (pw > 0) { const w = 42 * ease(pw); cbTree(g, w + 4, OUT); cbTree(g, w, C.cbw); }
}
// nucleii mulți ai stratului granular, doar în banda albastră
function cbDots(g, w) {
  g.save(); g.fillStyle = C.granD; srand(32);
  CBT.forEach(([a, b, c, d, e, f]) => { for (let k = 0; k < 60; k++) { const q = rr(0, 1), v = 1 - q; const x = v * v * a + 2 * v * q * c + q * q * e, y = v * v * b + 2 * v * q * d + q * q * f; const off = rr(-w / 2, w / 2); const dx = e - a, dy = f - b, L = Math.hypot(dx, dy); g.beginPath(); g.arc(x - dy / L * off, y + dx / L * off, rr(2.2, 3.4), 0, 7); g.fill(); } });
  g.restore();
}
// banda scoarței cerebeloase la ob. mare: meninge, molecular, Purkinje, granular, albă
const PK = [[150, 340], [400, 348], [650, 338], [890, 346]];
function cbBand(g, t, o = {}) {
  const Y = o.Y || [90, 330, 800];
  bgFill(g, '#fbf1f6', '#f6e6ef');
  g.save(); g.fillStyle = C.mol; g.fillRect(-60, Y[0], 1120, Y[1] - Y[0] + 30); g.fillStyle = C.men; g.fillRect(-60, Y[0] - 14, 1120, 14);
  srand(41); g.strokeStyle = 'rgba(190,100,160,.4)'; g.lineWidth = 2; for (let k = 0; k < 170; k++) { const x = rr(-20, 1020), y = rr(Y[0] + 10, Y[1]); g.beginPath(); g.moveTo(x, y); g.lineTo(x + rr(-25, 25), y - rr(15, 40)); g.stroke(); }
  // celulele stelate ale stratului molecular: puține; mici superficial, mai mari profund
  (o.stars || [[260, 140, 0.6], [720, 130, 0.6], [520, 240, 0.9], [120, 260, 0.9], [860, 250, 0.9]]).forEach(([x, y, s]) => { g.fillStyle = C.glia; g.beginPath(); g.ellipse(x, y, 9 * s, 7 * s, 0.4, 0, 7); g.fill(); g.strokeStyle = '#7a5aa8'; g.lineWidth = 3 * s; for (let k = 0; k < 4; k++) { const a = k * 1.6 + 0.3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 22 * s, y + Math.sin(a) * 18 * s); g.stroke(); } });
  g.fillStyle = C.gran; g.fillRect(-60, Y[1] + 30, 1120, Y[2] - Y[1] - 30);
  srand(42); g.fillStyle = C.granD; for (let k = 0; k < 900; k++) { g.beginPath(); g.arc(rr(-20, 1020), rr(Y[1] + 38, Y[2] - 6), rr(4, 6.5), 0, 7); g.fill(); }
  g.fillStyle = '#8f86d6'; for (let k = 0; k < 60; k++) { g.beginPath(); g.ellipse(rr(-20, 1020), rr(Y[1] + 38, Y[2] - 6), 3, 2, 0, 0, 7); g.fill(); }
  g.fillStyle = C.cbw; g.fillRect(-60, Y[2], 1120, 400); g.strokeStyle = '#c977a3'; g.lineWidth = 2.5; for (let k = 0; k < 40; k++) { const y = Y[2] + 12 + rr(0, 120); g.beginPath(); g.moveTo(-20, y); g.bezierCurveTo(300, y + rr(-10, 10), 700, y + rr(-10, 10), 1020, y + rr(-6, 6)); g.stroke(); }
  g.restore();
}
// ganglionul vegetativ: capsulă conjunctivă subțire, neuroni dezordonați, fibre amielinice printre ei
const GV = [[300, 260], [520, 200], [740, 300], [220, 480], [450, 430], [660, 500], [830, 520], [330, 690], [560, 680], [760, 720], [460, 860], [130, 640]];
function gvField(g, t, p = 1) {
  const pc = seg(p, 0, 0.3), pn = seg(p, 0.3, 1);
  bgFill(g, '#fbf3f7', '#f4e4ee');
  const cap = new Path2D(); cap.ellipse(500, 480, 460, 430, -0.1, 0, 7);
  if (pc > 0) {
    g.save(); g.globalAlpha = ease(pc); paint(g, cap, C.gvbg, C.gvbg2, null, [40, 50, 920, 860], OUT, 4);
    g.save(); g.clip(cap); srand(51); g.strokeStyle = C.fib; g.lineWidth = 2.5; for (let k = 0; k < 110; k++) { const x = rr(40, 960), y = rr(50, 910), a = rr(-0.6, 0.6); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 20, y + 30 * Math.sin(a), x + 40, y - 20 * a, x + 70 * Math.cos(a), y + 70 * Math.sin(a)); g.stroke(); } g.restore();
    g.strokeStyle = '#d27aa8'; g.lineWidth = 14; g.beginPath(); g.ellipse(500, 480, 466, 436, -0.1, 0, 7); g.stroke(); g.strokeStyle = OUT; g.lineWidth = 3; g.stroke();
    g.restore();
  }
  if (pn > 0) GV.forEach(([x, y], k) => { const q = clamp(pn * GV.length - k); if (q > 0) { g.save(); g.globalAlpha = q; gvn(g, x, y, 1.05, t, k + 1, { two: k === 4 }); g.restore(); } });
}
const FIELDS = { md: mdField, mdz: mdzField, cb: (g, t) => cbField(g, t), gv: (g, t) => gvField(g, t) };

/* =================================================== COPERTA / NOȚIUNI */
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
const cover = () => three(['md', 'cb', 'gv'], ['măduva spinării · HE', 'cerebel · HE', 'ganglion vegetativ · HE']);
const recap = () => three(['md', 'cb', 'gv']);

// unde e substanța cenușie: măduva (interior, H) vs cerebel (exterior, 3 straturi) vs ganglion (SNP)
function cnsMap() {
  return {
    home: HOME, cams: [cam(270, 300, 1.15), cam(500, 300, 0.95), cam(500, 560, 0.95)],
    anchors: [[160, 150], [730, 110], [500, 560]],
    labels: [lbl([270, 520], 'măduva: cenușia în interior', { beats: [0, 1] }), lbl([730, 520], 'cerebel: cenușia la exterior', { beats: [1] }), lbl([500, 915], 'ganglion: SNP', { beats: [2] })],
    phase: (i) => ['1 · măduva: din centru spre margine', '2 · cerebelul: invers', '3 · SNP: ganglionul'][i] || '',
    draw(g, t, b) {
      bgFill(g, '#3a1d47', '#160b1d');
      const p0 = b.i === 0 ? ease(u(b)) : 1, p1 = b.i === 1 ? ease(u(b)) : b.i > 1 || b.i < 0 ? 1 : 0, p2 = b.i === 2 ? ease(u(b)) : b.i < 0 ? 1 : 0;
      fieldC(g, 270, 300, 200, () => { bgFill(g, '#fbf3f7', '#f4e4ee'); mdSection(g, t, 270, 300, 0.52, p0); });
      if (p1 > 0) fieldC(g, 730, 300, 200, () => { g.save(); g.translate(530, 90); g.scale(0.4, 0.43); cbField(g, t, p1); g.restore(); });
      if (p2 > 0) fieldC(g, 500, 720, 170, () => { g.save(); g.translate(330, 560); g.scale(0.34, 0.34); gvField(g, t, p2); g.restore(); });
      if (b.i === 1 && p1 > 0.9) { glowRing(g, 270, 300, 75, 85, 0, 1, '#ffe36e'); glowRing(g, 730, 300, 210, 210, 0, 1, '#ffe36e'); }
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

/* =================================================== LAMA 1 · MĂDUVA SPINĂRII */
// coordonate în lume ale secțiunii (centrul 500,467; scara 1,28)
const MS = (x, y) => [500 + x * 1.28, 467 + y * 1.28];
function mdLow() {
  return {
    home: HOME, cams: [cam(500, 475, 2.6), cam(500, 467, 1.15), cam(500, 467, 1.1), cam(500, 467, 1.0)],
    anchors: [MS(0, 6), MS(-60, -10), MS(190, 130), MS(-280, -120)],
    labels: [lbl(MS(60, 40), 'canal ependimar', { beats: [0] }), lbl(MS(0, -70), 'substanța cenușie în H', { beats: [1] }), lbl(MS(190, 240), 'corn anterior: neuroni mari', { beats: [2] }), lbl(MS(130, -240), 'corn posterior', { beats: [2] }), lbl(MS(-250, 200), 'substanța albă', { beats: [3] }), lbl(MS(0, 300), 'meninge', { beats: [3] })],
    draw(g, t, b) {
      mdField(g, t);
      ring(g, b, 0, ...MS(0, 6), 26, 22);
      ring(g, b, 1, ...MS(0, -6), 320, 280);
      if (b.i === 2) { glowRing(g, ...MS(-190, 135), 80, 70, 0, ease(b.bt * 1.5)); glowRing(g, ...MS(190, 135), 80, 70, 0, ease(b.bt * 1.5)); glowRing(g, ...MS(-125, -150), 45, 75, -0.3, ease(b.bt * 1.5), '#7fe8ff'); glowRing(g, ...MS(125, -150), 45, 75, 0.3, ease(b.bt * 1.5), '#7fe8ff'); }
      ring(g, b, 3, 500, 467, 450, 360);
    },
  };
}
function mdGray() {
  return {
    home: HOME, cams: [cam(520, 560, 1.4), cam(500, 467, 1.3), cam(500, 467, 1.0)],
    anchors: [[520, 470], [120, 140], [880, 470]],
    labels: [lbl([520, 760], 'neuron multipolar mare', { beats: [0] }), lbl([420, 520], 'nuclei mici, hipercromi', { beats: [1] }), lbl([500, 900], 'masă eozinofilă fibrilară', { beats: [2] })],
    draw(g, t, b) {
      mdzField(g, t);
      ring(g, b, 0, 520, 620, 130, 120);
      if (b.i === 1) { srand(22); let n = 0; for (let k = 0; k < 90 && n < 5; k++) { const x = rr(0, 1000), y = rr(0, 934); if (MZ.every(([a, c]) => Math.hypot(x - a, y - c) > 110) && x > 120 && x < 880 && y > 120 && y < 820) { glowRing(g, x, y, 18, 18, 0, ease(b.bt * 1.5)); n++; } } }
      ring(g, b, 2, 500, 467, 460, 420);
    },
  };
}
function mdNeuron() {
  return {
    home: HOME, cams: [cam(500, 467, 1.0), cam(560, 430, 1.6), cam(500, 467, 2.4), cam(500, 467, 1.0)],
    anchors: [[340, 280], [600, 380], [500, 420], [820, 200]],
    labels: [lbl([500, 860], 'neuron mare, stelat', { beats: [0] }), lbl([660, 560], 'citoplasmă eozinofilă', { beats: [1] }), lbl([500, 560], 'nucleu veziculos + nucleol', { beats: [2] }), lbl([820, 330], 'prelungiri', { beats: [3] })],
    draw(g, t, b) {
      bgFill(g, '#e7bcd8', '#dcaacb');
      srand(23); for (let k = 0; k < 50; k++) { const x = rr(0, 1000), y = rr(0, 934); if (Math.hypot(x - 500, y - 467) > 330) gliaDot(g, x, y, rr(7, 10)); }
      motor(g, 500, 467, 3.1, t, 4);
      ring(g, b, 0, 500, 467, 320, 300);
      ring(g, b, 1, 560, 420, 70, 60);
      ring(g, b, 2, 500, 467, 64, 64);
      if (b.i === 3) { srand(4); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + rr(-0.25, 0.25); glowRing(g, 500 + Math.cos(a) * 230, 467 + Math.sin(a) * 230, 50, 50, 0, ease(b.bt * 1.5)); } }
    },
  };
}
// canalul ependimar: celule ependimare cilindrice, un rând, nucleul spre cenușie, microvilozități spre lumen
function ependCanal(g, t, cx, cy, s) {
  const n = 26, R0 = 120 * s, R1 = 205 * s;
  for (let k = 0; k < n; k++) {
    const a0 = k / n * Math.PI * 2, a1 = (k + 1) / n * Math.PI * 2, am = (a0 + a1) / 2;
    const p = new Path2D(); p.moveTo(cx + Math.cos(a0) * R0, cy + Math.sin(a0) * R0 * 0.8); p.lineTo(cx + Math.cos(a0) * R1, cy + Math.sin(a0) * R1 * 0.8); p.lineTo(cx + Math.cos(a1) * R1, cy + Math.sin(a1) * R1 * 0.8); p.lineTo(cx + Math.cos(a1) * R0, cy + Math.sin(a1) * R0 * 0.8); p.closePath();
    paint(g, p, '#cf8fc0', null, null, [cx - R1, cy - R1, 2 * R1, 2 * R1], OUT, 2.5);
    const nr = (R0 + R1) / 2 + 22 * s; g.save(); g.translate(cx + Math.cos(am) * nr, cy + Math.sin(am) * nr * 0.8); g.rotate(Math.atan2(Math.sin(am) * 0.8, Math.cos(am))); g.fillStyle = C.glia; g.beginPath(); g.ellipse(0, 0, 26 * s, 9 * s, 0, 0, 7); g.fill(); g.fillStyle = '#6f5ac4'; for (let q = 0; q < 5; q++) { g.beginPath(); g.arc(rr(-16, 16) * s, rr(-4, 4) * s, 1.8 * s, 0, 7); g.fill(); } g.restore();
    g.save(); g.strokeStyle = '#a24b8c'; g.lineWidth = 2; for (let q = 1; q < 4; q++) { const a = a0 + (a1 - a0) * q / 4; g.beginPath(); g.moveTo(cx + Math.cos(a) * R0, cy + Math.sin(a) * R0 * 0.8); g.lineTo(cx + Math.cos(a) * (R0 - 10 * s), cy + Math.sin(a) * (R0 - 10 * s) * 0.8); g.stroke(); } g.restore();
  }
}
function mdEpend() {
  return {
    home: HOME, cams: [cam(500, 467, 1.0), cam(500, 300, 1.7), cam(690, 467, 1.9), cam(500, 560, 2.2)],
    anchors: [[150, 150], [500, 230], [750, 400], [500, 520]],
    labels: [lbl([500, 880], 'comisura cenușie', { beats: [0] }), lbl([500, 150], 'celule ependimare: un rând', { beats: [1] }), lbl([820, 560], 'nucleu ovalar, spre cenușie', { beats: [2] }), lbl([500, 467], 'lumen · microvilozități', { beats: [3] })],
    draw(g, t, b) {
      bgFill(g, C.gray, C.gray2);
      srand(24); for (let k = 0; k < 110; k++) { const x = rr(0, 1000), y = rr(0, 934); if (Math.hypot(x - 500, (y - 467) / 0.8) > 260) gliaDot(g, x, y, rr(5, 8)); }
      g.save(); g.fillStyle = '#fffafc'; g.beginPath(); g.ellipse(500, 467, 120, 96, 0, 0, 7); g.fill(); g.restore();
      ependCanal(g, t, 500, 467, 1);
      ring(g, b, 0, 500, 467, 440, 400);
      ring(g, b, 1, 500, 467, 215, 175);
      ring(g, b, 2, 690, 467, 40, 30);
      ring(g, b, 3, 500, 467, 125, 100);
    },
  };
}
// substanța albă: fibre mielinice în secțiune transversală
const FB = []; { srand(61); for (let r = 0; r < 8; r++) for (let c = 0; c < 9; c++) FB.push([60 + c * 118 + (r % 2) * 59 + rr(-8, 8), 70 + r * 112 + rr(-8, 8), rr(36, 50)]); }
function fiber(g, x, y, R, k = 1, glowA = 0) {
  g.save(); g.fillStyle = '#c785b5'; g.beginPath(); g.arc(x, y, R + 6, 0, 7); g.fill();
  g.fillStyle = k < 1 ? lerpC('#d9d2a8', '#ffffff', k) : '#ffffff'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
  g.strokeStyle = '#8f4a80'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, R + 6, 0, 7); g.stroke();
  g.fillStyle = '#d0569b'; g.beginPath(); g.arc(x, y, R * 0.22, 0, 7); g.fill(); g.restore();
}
function mdWhite() {
  const OL = [[296, 452], [650, 330], [530, 690]];
  return {
    home: HOME, cams: [cam(474, 406, 2.4), cam(474, 406, 2.2), cam(320, 440, 2.0)],
    anchors: [[474, 406], [430, 360], [296, 452]],
    labels: [lbl([474, 520], 'filament axial', { beats: [0] }), lbl([560, 340], 'teaca de mielină: inel incolor', { beats: [1] }), lbl([300, 540], 'nucleu glial hipercrom', { beats: [2] })],
    draw(g, t, b) {
      bgFill(g, '#d9a2c9', '#cf94bd');
      FB.forEach(([x, y, R]) => fiber(g, x, y, R));
      OL.forEach(([x, y]) => { g.fillStyle = C.glia; g.beginPath(); g.ellipse(x, y, 16, 12, 0.5, 0, 7); g.fill(); });
      const f = FB.reduce((a, c) => (Math.hypot(c[0] - 474, c[1] - 406) < Math.hypot(a[0] - 474, a[1] - 406) ? c : a));
      ring(g, b, 0, f[0], f[1], f[2] * 0.3, f[2] * 0.3);
      ring(g, b, 1, f[0], f[1], f[2] + 2, f[2] + 2);
      ring(g, b, 2, 296, 452, 26, 22);
    },
  };
}
function lerpC(a, c, k) { const A = parseInt(a.slice(1), 16), Cc = parseInt(c.slice(1), 16); const ch = (s) => Math.round(lerp((A >> s) & 255, (Cc >> s) & 255, k)); return `rgb(${ch(16)},${ch(8)},${ch(0)})`; }
// de ce mielina e un inel gol: prelungirea glială se înfășoară în spirală, apoi lipidele se dizolvă la prelucrare
function mdWhy() {
  const X = 460, Y = 470, R0 = 52, R1 = 170, TURNS = 5;
  return {
    home: HOME, cams: [cam(X, Y, 2.2), cam(X + 60, Y - 20, 1.25), cam(X + 80, Y - 40, 1.2)],
    anchors: [[X, Y], [X - 120, Y - 120], [X + 140, Y - 140]],
    labels: [lbl([X, Y + 90], 'axonul', { beats: [0] }), lbl([X, Y + 225], 'mielina → inel incolor', { beats: [1] }), lbl([X + 200, Y - 230], 'celula glială: nucleu + lamă subțire', { beats: [2] })],
    phase: (i) => ['1 · axonul', '2 · înfășurarea și dizolvarea lipidelor', '3 · ce rămâne la exterior'][i] || '',
    draw(g, t, b) {
      bgFill(g, '#d9a2c9', '#cf94bd');
      const pa = b.i === 0 ? ease(u(b)) : 1;
      const pw = b.i === 1 ? ease(seg(u(b), 0, 0.6)) : b.i === 0 ? 0 : 1;
      const pf = b.i === 1 ? ease(seg(u(b), 0.6, 1)) : b.i === 0 ? 0 : 1;
      // corpul celulei gliale (oligodendrocit) și prelungirea spre fibră
      const GX = X + (R1 + 24) * 0.71, GY = Y - (R1 + 24) * 0.71;
      paint(g, blob(GX, GY, 34, 24, -0.78, t, 0.06, 12, 3), '#c785b5', null, null, bb(GX, GY, 34, 24), OUT, 4);
      g.fillStyle = C.glia; g.beginPath(); g.ellipse(GX, GY, 22, 14, -0.78, 0, 7); g.fill();
      // spirala de mielină
      if (pw > 0) {
        const th = Math.PI * 2 * TURNS * pw; const col = lerpC('#d9d2a8', '#ffffff', pf);
        g.save(); g.strokeStyle = OUT; g.lineWidth = 26; g.lineCap = 'round'; const sp = () => { g.beginPath(); for (let a = 0; a <= th; a += 0.05) { const r = R0 + (R1 - R0) * a / (Math.PI * 2 * TURNS); const x = X + Math.cos(-a) * r, y = Y + Math.sin(-a) * r; if (a === 0) g.moveTo(x, y); else g.lineTo(x, y); } };
        if (pf < 1) { sp(); g.lineWidth = 25; g.strokeStyle = pf > 0 ? lerpC('#b8a978', '#f3eef2', pf) : '#b8a978'; g.stroke(); g.lineWidth = 19; g.strokeStyle = col; sp(); g.stroke(); } else { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(X, Y, R1 + 8, 0, 7); g.fill(); }
        g.restore();
      }
      if (pw >= 1) { g.save(); g.strokeStyle = '#a05a92'; g.lineWidth = 9; g.beginPath(); g.arc(X, Y, R1 + 12, 0, 7); g.stroke(); g.restore(); }
      if (pa > 0) { g.save(); g.fillStyle = '#d0569b'; g.strokeStyle = OUT; g.lineWidth = 4; g.beginPath(); g.arc(X, Y, 40 * ease(pa), 0, 7); g.fill(); g.stroke(); g.restore(); }
      if (b.i === 0) glowRing(g, X, Y, 50, 50, 0, ease(b.bt * 1.5));
      if (b.i === 2) { glowRing(g, X, Y, R1 + 16, R1 + 16, 0, ease(b.bt * 1.5)); glowRing(g, GX, GY, 40, 30, -0.78, ease(b.bt * 1.5), '#7fe8ff'); }
    },
  };
}

/* =================================================== LAMA 2 · CEREBELUL */
function cbLow() {
  return {
    home: HOME, cams: [cam(500, 300, 1.5), cam(500, 600, 1.3), cam(260, 300, 1.9), cam(500, 250, 1.3)],
    anchors: [[440, 200], [500, 640], [290, 330], [612, 160]],
    labels: [lbl([600, 120], 'scoarța (cenușie)', { beats: [0] }), lbl([560, 760], 'substanța albă: arborele vieții', { beats: [1] }), lbl([350, 250], 'molecular', { beats: [2] }), lbl([290, 480], 'granular', { beats: [2] }), lbl([330, 565], 'rândul Purkinje', { beats: [2] }), lbl([612, 220], 'meninge', { beats: [3] })],
    draw(g, t, b) {
      cbField(g, t);
      ring(g, b, 0, 505, 300, 110, 200);
      ring(g, b, 1, 500, 640, 70, 200);
      ring(g, b, 2, 235, 330, 100, 100);
      ring(g, b, 3, 612, 220, 40, 120);
    },
  };
}
function cbLayers() {
  return {
    home: HOME, cams: [cam(500, 220, 1.35), cam(520, 240, 2.2), cam(500, 575, 1.25), cam(500, 860, 1.6)],
    anchors: [[60, 200], [520, 240], [60, 600], [60, 870]],
    labels: [lbl([500, 70], 'meninge', { beats: [0] }), lbl([300, 200], 'strat molecular: fibrilar', { beats: [0] }), lbl([520, 300], 'celulă stelată', { beats: [1] }), lbl([500, 620], 'strat granular: doar nuclei', { beats: [2] }), lbl([500, 880], 'substanța albă: fibre', { beats: [3] })],
    draw(g, t, b) {
      cbBand(g, t); PK.forEach(([x, y]) => purk(g, x, y, 0.9, t, { alen: 360, depth: 3 }));
      ring(g, b, 0, 500, 210, 480, 120);
      if (b.i === 1) [[260, 140, 22], [720, 130, 22], [520, 240, 28], [120, 260, 28], [860, 250, 28]].forEach(([x, y, r]) => glowRing(g, x, y, r, r, 0, ease(b.bt * 1.5)));
      ring(g, b, 2, 500, 575, 480, 215);
      ring(g, b, 3, 500, 870, 480, 70);
    },
  };
}
function cbPurk() {
  const X = 500, Y = 520;
  return {
    home: HOME, cams: [cam(500, 467, 1.0), cam(X, 300, 1.4), cam(X, 760, 1.4), cam(X, Y, 2.4)],
    anchors: [[150, Y], [X - 160, 220], [X + 40, 820], [X + 30, Y]],
    labels: [lbl([150, Y + 110], 'un singur rând', { beats: [0] }), lbl([X + 200, 160], 'dendrite din vârf', { beats: [1] }), lbl([X + 170, 840], 'axon din bază → albă', { beats: [2] }), lbl([X + 160, Y + 40], 'nucleu mare, hipocrom', { beats: [3] })],
    draw(g, t, b) {
      cbBand(g, t, { Y: [40, 470, 880], stars: [[230, 150, 0.7], [800, 200, 0.9]] });
      purk(g, 120, 485, 0.75, t, { alen: 420 }); purk(g, 880, 480, 0.75, t, { alen: 420 });
      purk(g, X, Y, 1.9, t, { alen: 200, depth: 3 });
      if (b.i === 0) [[120, 485], [X, Y], [880, 480]].forEach(([x, y], k) => glowRing(g, x, y, k === 1 ? 80 : 40, k === 1 ? 110 : 55, 0, ease(b.bt * 1.5)));
      ring(g, b, 1, X, 250, 220, 170);
      ring(g, b, 2, X + 8, 800, 40, 110);
      ring(g, b, 3, X, Y + 23, 40, 40);
    },
  };
}
// de ce stratul molecular e fibrilar: dendritele Purkinje urcă și se ramifică; axonii coboară spre albă
function cbWhy() {
  return {
    home: HOME, cams: [cam(500, 460, 1.0), cam(500, 300, 1.0), cam(500, 640, 1.0)],
    anchors: [[60, 340], [500, 120], [560, 830]],
    labels: [lbl([500, 430], 'rândul celulelor Purkinje', { beats: [0] }), lbl([500, 60], 'dendritele umplu stratul molecular', { beats: [1] }), lbl([500, 900], 'axonii → substanța albă', { beats: [2] })],
    phase: (i) => ['1 · celulele Purkinje', '2 · dendritele urcă', '3 · axonii coboară'][i] || '',
    draw(g, t, b) {
      cbBand(g, t);
      const bp = b.i === 0 ? ease(u(b)) : 1, dp = b.i === 1 ? ease(u(b)) : b.i === 0 ? 0 : 1, ap = b.i === 2 ? ease(u(b)) : b.i < 0 ? 1 : 0;
      PK.forEach(([x, y], k) => purk(g, x, y, 0.9, t, { bp: clamp(bp * 1.6 - k * 0.2), dp, ap, alen: 400, depth: 4 }));
      if (b.i === 2 && ap > 0.9) { g.save(); g.strokeStyle = '#ffe36e'; g.globalAlpha = 0.6; g.lineWidth = 4; for (let k = 0; k < 4; k++) { const y = 830 + k * 22; g.beginPath(); g.moveTo(-20, y); g.bezierCurveTo(300, y + 6, 700, y - 6, 1020, y); g.stroke(); } g.restore(); }
      ring(g, b, 0, 500, 342, 470, 60);
    },
  };
}

/* =================================================== LAMA 3 · GANGLIONUL VEGETATIV */
function gvLow() {
  return {
    home: HOME, cams: [cam(800, 200, 1.6), cam(500, 467, 1.0), cam(560, 560, 2.0)],
    anchors: [[900, 150], [450, 430], [560, 560]],
    labels: [lbl([760, 90], 'capsulă conjunctivă subțire', { beats: [0] }), lbl([450, 330], 'neuroni dezordonați', { beats: [1] }), lbl([600, 600], 'fibre amielinice', { beats: [2] })],
    draw(g, t, b) {
      gvField(g, t);
      if (b.i === 0) glowRing(g, 500, 480, 470, 440, -0.1, ease(b.bt * 1.5));
      if (b.i === 1) GV.slice(0, 9).forEach(([x, y]) => glowRing(g, x, y, 52, 48, 0, ease(b.bt * 1.5)));
      ring(g, b, 2, 560, 580, 60, 45);
    },
  };
}
function gvHigh() {
  const N = [[300, 330], [700, 300], [500, 690]];
  return {
    home: HOME, cams: [cam(300, 330, 1.8), cam(300, 330, 2.6), cam(700, 300, 2.0), cam(500, 500, 1.6), cam(500, 690, 2.4)],
    anchors: [[300, 200], [250, 330], [700, 170], [500, 480], [480, 690]],
    labels: [lbl([300, 520], 'neuron mic, stelat', { beats: [0] }), lbl([300, 470], 'nucleu excentric', { beats: [1] }), lbl([700, 480], 'celule satelite + capsulă', { beats: [2] }), lbl([500, 560], 'fibre amielinice', { beats: [3] }), lbl([500, 860], 'lipofuscină', { beats: [4] })],
    draw(g, t, b) {
      bgFill(g, C.gvbg, C.gvbg2);
      srand(71); g.save(); g.strokeStyle = C.fib; g.lineWidth = 4; for (let k = 0; k < 70; k++) { const x = rr(-40, 1000), y = rr(0, 934), a = rr(-0.7, 0.7); if (N.some(([p, q]) => Math.hypot(x - p, y - q) < 190)) continue; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 40, y + 50 * Math.sin(a), x + 80, y - 30 * a, x + 130 * Math.cos(a), y + 130 * Math.sin(a)); g.stroke(); } g.restore();
      N.forEach(([x, y], k) => gvn(g, x, y, 3.2, t, k + 2, { two: k === 1 }));
      ring(g, b, 0, 300, 330, 175, 160);
      if (b.i === 1) { srand(2 * 7 + 3); const rot = rr(0, 6.28), ex = rr(0, 6.28); glowRing(g, 300 + Math.cos(ex) * 54, 330 + Math.sin(ex) * 45, 40, 40, 0, ease(b.bt * 1.5)); }
      ring(g, b, 2, 700, 300, 175, 160);
      ring(g, b, 3, 500, 500, 90, 60);
      if (b.i === 4) { srand(4 * 7 + 3); rr(0, 6.28); const ex = rr(0, 6.28); glowRing(g, 500 + Math.cos(ex + Math.PI) * 42, 690 + Math.sin(ex + Math.PI) * 42, 50, 50, 0, ease(b.bt * 1.5)); }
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

export const SCENES = { atlas, mosaic, recLama, cover, cnsMap, ospe, mdLow, mdGray, mdNeuron, mdEpend, mdWhite, mdWhy, cbLow, cbLayers, cbPurk, cbWhy, gvLow, gvHigh, ddPair, script, recap, fallback };
