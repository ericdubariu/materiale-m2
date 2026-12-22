// Scenele cartoon 2D ale Histo LP 4 (Modulul 2): țesutul muscular neted (HE, jejun) și striat scheletal (HE, limbă).
// Tema: fundal negru pur, contur alb la câmpuri; țesuturile rămân în culorile HE (convenție). Kit-ul e cel comun.
import { OUT, OUTA, clamp, lerp, ease, srand, rr, blob, spindle, paint, bb, glowRing, field, arrow } from '../../comun/kit2d.js';

const fieldC = (g, x, y, r, f, ring) => field(g, x, y, r, () => { f(); g.beginPath(); g.arc(x, y, r, 0, 7); }, ring);
const W = 1000, H = 934;
const cam = (x, y, z) => ({ x, y, z });
const HOME = cam(500, 467, 1);
const lbl = (at, html, o = {}) => ({ at, html, ...o });
const bgFill = (g, a, b, w = W, h = H) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(-2000, -2000, w + 4000, h + 4000); };
const u = (b, k = 0.85) => (b.i >= 0 ? clamp(b.bt / (b.bd * k)) : 1);
const ring = (g, b, i, x, y, rx, ry = rx, rot = 0) => { if (b.i === i) glowRing(g, x, y, rx, ry, rot, ease(b.bt * 1.5)); };

const C = {
  ct: '#f8e1ec', ct2: '#f1d0e0', sm: '#e48db6', smS: '#c76d99', smL: '#f6bfd8', nuc: '#b9aef0', nucS: '#4f3fa6',
  st: '#e27ba5', stD: '#b4447a', stL: '#f3b8d1', vil: '#cf8ab9', vilN: '#4a3aa0', rbc: '#e23a4f',
};

/* =================================================== CELULE */
// fibra netedă: fus cu capete efilate, citoplasmă omogenă, un nucleu central alungit, hipocrom, paralel cu fibra
function smc(g, x, y, len, w, rot, t, seed = 0, ow = 3) {
  paint(g, spindle(x, y, len, w, rot, t, seed), C.sm, C.smS, C.smL, bb(x, y, len / 2, w / 2), OUT, ow);
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = C.nuc; g.strokeStyle = C.nucS; g.lineWidth = Math.max(1.2, ow * 0.6);
  g.beginPath(); g.ellipse(0, 0, len * 0.16, w * 0.17, 0, 0, 7); g.fill(); g.stroke(); g.restore();
}
// fibra netedă tăiată transversal: profil rotund-ovalar, nucleu central rotund (doar la unele)
function smx(g, x, y, r, t, nuc, ow = 2) {
  paint(g, blob(x, y, r, r * 0.86, x, t, 0.08, 10, y), C.sm, C.smS, null, bb(x, y, r, r), OUT, ow);
  if (nuc) { g.fillStyle = C.nuc; g.strokeStyle = C.nucS; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r * 0.32, 0, 7); g.fill(); g.stroke(); }
}
// rânduri de fibre netede în cărămidă: capătul unei fibre la mijlocul vecinei
function brick(g, x0, y0, x1, y1, len, w, t, seed = 1, ow = 3) {
  let row = 0;
  for (let y = y0; y <= y1; y += w * 0.62, row++) {
    srand(seed + row);
    for (let x = x0 - (row % 2 ? len / 2 : 0); x <= x1 + len; x += len * 0.98) smc(g, x, y + rr(-2, 2), len, w, rr(-0.03, 0.03), t, row * 7 + x, ow);
  }
}
// fibra striată pe lung: panglică, discuri clare/întunecate, miofibrile, nuclei periferici sub sarcolemă
function stf(g, x0, y0, x1, h, o = {}) {
  const L = x1 - x0, per = o.per ?? 24, mp = o.mp ?? 1, dp = o.dp ?? 1, np = o.np ?? 1;
  g.save();
  const p = new Path2D(); p.roundRect(x0, y0, L, h, h * 0.12);
  paint(g, p, C.stL, null, null, [x0, y0, L, h], OUT, o.ow ?? 4);
  g.save(); g.clip(p);
  if (dp > 0) { g.fillStyle = C.stD; for (let x = x0; x < x0 + L * dp; x += per) { g.globalAlpha = 0.85; g.fillRect(x, y0, per * 0.5, h); } g.globalAlpha = 1; }
  if (mp > 0) { const n = o.nf ?? 8; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1.5, h / 70); for (let k = 1; k < n; k++) { const y = y0 + h * k / n; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + L * mp, y); g.stroke(); } }
  if (np > 0) {
    srand(o.seed ?? 3); const nw = Math.max(26, h * 0.42), nh = Math.max(7, h * 0.1);
    for (let x = x0 + rr(40, 90); x < x1 - 30; x += rr(140, 220)) { [y0 + nh * 1.2, y0 + h - nh * 1.2].forEach((y, k) => { if ((x + k * 37) % 3 < 1.2) return; g.globalAlpha = np; g.fillStyle = C.nuc; g.strokeStyle = C.nucS; g.lineWidth = 2; g.beginPath(); g.ellipse(x + k * 60, y, nw, nh, 0, 0, 7); g.fill(); g.stroke(); }); }
    g.globalAlpha = 1;
  }
  g.restore(); g.restore();
}
// fibra striată tăiată transversal: rotund-ovalară, puncte în câmpuri Cohnheim, 0–2 nuclei periferici
function stx(g, x, y, r, t, nn = 1, seed = 1, ow = 3) {
  const p = blob(x, y, r, r * 0.88, seed, t, 0.07, 12, seed);
  paint(g, p, C.st, null, null, bb(x, y, r, r), OUT, ow);
  g.save(); g.clip(p);
  srand(seed * 13);
  const nf = 7; const cents = []; for (let k = 0; k < nf; k++) { const a = k / nf * 6.28 + rr(-0.2, 0.2), d = k ? r * 0.55 : 0; cents.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); }
  g.strokeStyle = '#f6c9dc'; g.lineWidth = Math.max(1.5, r / 40); cents.forEach(([a, c], k) => { if (!k) return; g.beginPath(); g.moveTo(x + (a - x) * 0.5, y + (c - y) * 0.5); g.lineTo(x + (a - x) * 1.8, y + (c - y) * 1.8); g.stroke(); });
  g.fillStyle = C.stD; for (let k = 0; k < r * 3; k++) { const a = rr(0, 6.28), d = rr(0, r * 0.92); const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.88; g.beginPath(); g.arc(px, py, Math.max(1.2, r / 45), 0, 7); g.fill(); }
  g.restore();
  for (let k = 0; k < nn; k++) { const a = seed + k * 2.6; g.save(); g.translate(x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.76); g.rotate(a + Math.PI / 2); g.fillStyle = C.nuc; g.strokeStyle = C.nucS; g.lineWidth = 1.8; g.beginPath(); g.ellipse(0, 0, r * 0.2, r * 0.08, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
}

/* =================================================== CÂMPURI */
function neField(g, t) { bgFill(g, C.ct, C.ct2); brick(g, -40, 40, 1040, 900, 230, 48, t, 2, 3); }
function stField(g, t) {
  bgFill(g, C.ct, C.ct2);
  for (let k = 0; k < 6; k++) stf(g, -60, 30 + k * 150, 1060, 128, { seed: k + 2, per: 18 });
}
const FIELDS = { ne: neField, st: stField };

/* =================================================== COPERTA / NOȚIUNI */
function two(names, labels) {
  const pos = [[290, 467], [710, 467]]; const k = [0, 0];
  return {
    home: HOME, cams: pos.map(([x, y]) => cam(x, y, 1.5)), anchors: pos.map(([x, y]) => [x - 150, y - 160]),
    labels: labels ? pos.map(([x, y], i) => lbl([x, y + 245], labels[i])) : [],
    draw(g, t, b) {
      bgFill(g, '#000000', '#000000');
      pos.forEach(([x, y], i) => { k[i] = lerp(k[i], b.i === i ? 1 : 0, 0.08); fieldC(g, x, y, 200 + k[i] * 8, () => { g.save(); g.translate(x - 200, y - 200); g.scale(0.4, 0.43); FIELDS[names[i]](g, t); g.restore(); }); if (k[i] > 0.05) glowRing(g, x, y, 215, 215, 0, k[i]); });
    },
  };
}
const cover = () => two(['ne', 'st'], ['mușchi neted · HE · jejun', 'mușchi striat · HE · limbă']);
const recap = () => ({ ...two(['ne', 'st']), home: cam(500, 467, 0.82), cams: null });

function musBasics() {
  return {
    home: HOME, cams: [cam(330, 250, 1.8), cam(500, 260, 1.0), cam(500, 640, 0.84)],
    anchors: [[330, 160], [390, 390], [160, 620]],
    labels: [lbl([330, 330], 'fibră musculară: celulă alungită', { beats: [0] }), lbl([500, 470], 'fascicule + țesut conjunctiv între ele', { beats: [1] }), lbl([180, 880], 'neted', { beats: [2] }), lbl([500, 880], 'striat scheletal', { beats: [2] }), lbl([820, 880], 'striat cardiac (nu la LP 4)', { beats: [2] })],
    draw(g, t, b) {
      bgFill(g, '#000000', '#000000');
      // trei fascicule, fiecare încercuit de conjunctiv
      const F = [[260, 250], [520, 220], [770, 270]];
      const box = new Path2D(); box.roundRect(60, 60, 880, 380, 40); paint(g, box, '#f3cadd', null, null, [60, 60, 880, 380], OUTA, 5);
      F.forEach(([x, y], k) => { const p = blob(x, y, 125, 130, k, t, 0.06, 14, k); paint(g, p, C.ct, null, null, bb(x, y, 125, 130), '#c76d99', 4); g.save(); g.clip(p); brick(g, x - 150, y - 140, x + 150, y + 140, 150, 34, t, k + 4, 2); g.restore(); });
      // cele trei tipuri
      const Y = 720;
      [[180, '#e48db6'], [500, null], [820, '#8a8094']].forEach(([x, col], k) => { const c = new Path2D(); c.roundRect(x - 140, Y - 120, 280, 230, 26); paint(g, c, '#000000', null, null, [x - 140, Y - 120, 280, 230], OUTA, 4); });
      smc(g, 180, Y, 220, 50, -0.1, t, 1, 4);
      stf(g, 390, Y - 35, 610, 70, { per: 14, nf: 6, seed: 5 });
      g.save(); g.globalAlpha = 0.55; g.strokeStyle = '#8a8094'; g.lineCap = 'round'; g.lineWidth = 44; g.beginPath(); g.moveTo(720, Y + 40); g.lineTo(820, Y - 10); g.lineTo(920, Y + 30); g.moveTo(820, Y - 10); g.lineTo(840, Y - 80); g.stroke(); g.restore();
      ring(g, b, 0, 330, 250, 90, 40);
      ring(g, b, 1, 500, 250, 450, 200);
      if (b.i === 2) [180, 500].forEach((x) => glowRing(g, x, Y, 150, 130, 0, ease(b.bt * 1.5)));
    },
  };
}

/* =================================================== OSPE */
function ospe() {
  const R = 250, C0 = [500, 330];
  const segs = [[0, 1, '#5E5E5E'], [1, 1.5, '#FFD600'], [1.5, 3, '#00B7FF'], [3, 3.75, '#00E676'], [3.75, 4, '#FFFFFF'], [4, 7, '#2E2E2E']];
  const ang = (m) => -Math.PI / 2 + (m / 7) * Math.PI * 2;
  const clk = (m, out) => [C0[0] + Math.cos(ang(m)) * (R + out), C0[1] + Math.sin(ang(m)) * (R + out)];
  const pil = [[330, 90], [500, 300], [670, 140]]; const tA = [0.5, 1.25, 2.4, 3.4];
  return {
    home: HOME, cams: [cam(500, 480, 0.93), cam(500, 480, 0.93), cam(500, 480, 0.93)], anchors: pil.map(([x, h]) => [x, 900 - h - 30]),
    labels: [lbl(clk(0, 50), '0:00 · 7 min'), lbl(clk(0.5, 70), '1 min: citești'), lbl(clk(2.4, 90), 'scriptul: 2–3 min'), lbl(clk(6, 80), '6:00 · „mai e 1 minut”')],
    phase: (i) => ['Recunoașterea · 1 p', 'Descrierea · max 6 p', 'DD · 2 p'][i] || '',
    draw(g, t, b) {
      bgFill(g, '#000000', '#000000');
      g.save(); segs.forEach(([a, c, col], k) => { const on = (b.i === 0 && k === 1) || (b.i === 1 && k === 2) || (b.i === 2 && k === 3); g.strokeStyle = OUT; g.lineWidth = 48; g.beginPath(); g.arc(C0[0], C0[1], R, ang(a), ang(c)); g.stroke(); g.strokeStyle = col; g.lineWidth = 38; if (on) { g.shadowColor = col; g.shadowBlur = 22; } g.beginPath(); g.arc(C0[0], C0[1], R, ang(a) + 0.01, ang(c) - 0.01); g.stroke(); g.shadowBlur = 0; }); g.restore();
      const tm = b.i < 0 ? (t * 0.9) % 7 : tA[b.i] + clamp(b.bt / b.bd) * ((tA[b.i + 1] ?? 4) - tA[b.i]);
      g.save(); g.strokeStyle = OUT; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(C0[0], C0[1]); g.lineTo(...clk(tm, -60)); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 9; g.stroke(); g.fillStyle = '#fff'; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.arc(C0[0], C0[1], 20, 0, 7); g.fill(); g.stroke(); g.restore();
      pil.forEach(([x, h], i) => { const on = b.i === i; const hh = h * (on ? 1.08 : 1); const p = new Path2D(); p.roundRect(x - 62, 900 - hh, 124, hh, 14); paint(g, p, ['#FFD600', '#00B7FF', '#00E676'][i], null, null, [x - 62, 900 - hh, 124, hh], OUTA, 7); g.fillStyle = '#000'; g.font = '800 46px "Bricolage Grotesque", Inter, sans-serif'; g.textAlign = 'center'; g.fillText(String(i + 1), x, 900 - hh / 2 + 16); });
    },
  };
}

/* =================================================== LAMA 1 · MUȘCHI NETED */
function wall(g, t) {
  bgFill(g, '#fdf6f9', '#fdf6f9');
  // mucoasa cu vilozități
  g.save(); srand(5);
  const vp = new Path2D(); vp.moveTo(-50, 330); for (let x = -30; x < 1060; x += 110) { vp.lineTo(x, 330); vp.lineTo(x + 8, 110); vp.quadraticCurveTo(x + 40, 50, x + 72, 110); vp.lineTo(x + 80, 330); } vp.lineTo(1060, 330); vp.lineTo(1060, 340); vp.lineTo(-50, 340); vp.closePath();
  paint(g, vp, C.vil, null, null, [-50, 50, 1110, 290], OUT, 4);
  g.clip(vp); g.fillStyle = C.vilN; for (let x = -30; x < 1060; x += 110) for (let y = 120; y < 320; y += 16) { g.beginPath(); g.ellipse(x + 14, y, 4, 6, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + 66, y, 4, 6, 0, 0, 7); g.fill(); }
  g.restore();
  // submucoasa
  g.save(); g.fillStyle = '#f7dbe8'; g.fillRect(-50, 340, 1110, 110); g.strokeStyle = '#d9a3c0'; g.lineWidth = 2; srand(6); for (let k = 0; k < 40; k++) { const x = rr(-40, 1040), y = rr(350, 440); g.beginPath(); g.moveTo(x, y); g.lineTo(x + rr(-30, 30), y + rr(-10, 10)); g.stroke(); }
  [[250, 395], [700, 400]].forEach(([x, y]) => { g.fillStyle = '#fff'; g.strokeStyle = OUT; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 34, 22, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = C.rbc; for (let q = 0; q < 3; q++) { g.beginPath(); g.arc(x - 14 + q * 14, y, 7, 0, 7); g.fill(); } });
  g.restore();
  // musculara: intern circular (tăiat pe lung), extern longitudinal (tăiat transversal)
  g.save(); g.beginPath(); g.rect(-50, 450, 1110, 200); g.clip(); bgFill(g, C.ct, C.ct2); brick(g, -60, 462, 1060, 640, 150, 34, t, 7, 2); g.restore();
  g.save(); g.fillStyle = C.ct2; g.fillRect(-50, 650, 1110, 160); srand(9); for (let y = 672; y < 800; y += 26) for (let x = -30 + (y % 52 ? 13 : 0); x < 1050; x += 28) smx(g, x + rr(-3, 3), y + rr(-3, 3), 12, t, rr(0, 1) > 0.45, 1.5); g.restore();
  g.save(); g.strokeStyle = '#d07aa6'; g.lineWidth = 3; g.beginPath(); g.moveTo(-50, 650); g.lineTo(1060, 650); g.stroke(); g.restore();
  // seroasa
  g.save(); g.fillStyle = '#f7dbe8'; g.fillRect(-50, 810, 1110, 40); g.fillStyle = C.vilN; for (let x = -20; x < 1050; x += 46) { g.beginPath(); g.ellipse(x, 846, 10, 3.5, 0, 0, 7); g.fill(); } g.strokeStyle = OUT; g.lineWidth = 3; g.beginPath(); g.moveTo(-50, 851); g.lineTo(1060, 851); g.stroke(); g.restore();
}
function neLow() {
  return {
    home: HOME, cams: [cam(500, 467, 1.0), cam(500, 240, 1.4), cam(500, 630, 1.6), cam(500, 830, 2.2)],
    anchors: [[300, 200], [640, 395], [700, 560], [700, 830]],
    labels: [lbl([500, 200], 'mucoasa', { beats: [-1, 0, 1] }), lbl([500, 395], 'submucoasa', { beats: [-1, 0, 1] }), lbl([500, 600], 'musculara: strat intern', { beats: [-1, 0, 2] }), lbl([500, 730], 'musculara: strat extern', { beats: [-1, 0, 2] }), lbl([500, 880], 'seroasa', { beats: [-1, 0, 3] })],
    draw(g, t, b) {
      wall(g, t);
      if (b.i === 0) [[200, 110], [395, 55], [630, 180], [830, 22]].forEach(([y, h]) => glowRing(g, 500, y, 500, h, 0, ease(b.bt * 1.5)));
      ring(g, b, 1, 500, 280, 490, 170);
      ring(g, b, 2, 500, 630, 490, 180);
      ring(g, b, 3, 500, 830, 490, 30);
    },
  };
}
function neLayers() {
  return {
    home: HOME, cams: [cam(250, 467, 1.5), cam(750, 467, 1.5)],
    anchors: [[250, 80], [750, 80]],
    labels: [lbl([250, 880], 'strat intern: circular, tăiat pe lung', { beats: [-1, 0] }), lbl([750, 880], 'strat extern: longitudinal, tăiat transversal', { beats: [-1, 1] })],
    draw(g, t, b) {
      bgFill(g, C.ct, C.ct2);
      g.save(); g.beginPath(); g.rect(-50, -50, 535, 1050); g.clip(); brick(g, -60, 60, 500, 860, 260, 60, t, 3, 3); g.restore();
      g.save(); g.fillStyle = '#f3d3e3'; g.fillRect(485, -50, 30, 1050); g.restore();
      g.save(); g.beginPath(); g.rect(515, -50, 600, 1050); g.clip(); srand(4); for (let y = 40; y < 920; y += 58) for (let x = 530 + (Math.round(y / 58) % 2 ? 29 : 0); x < 1040; x += 60) smx(g, x + rr(-4, 4), y + rr(-4, 4), 26, t, rr(0, 1) > 0.35, 2.5); g.restore();
      ring(g, b, 0, 250, 467, 230, 400);
      ring(g, b, 1, 750, 467, 230, 400);
    },
  };
}
// de ce: stratul intern circular apare pe lung, cel extern longitudinal apare rotund, pe aceeași secțiune transversală
function neWhy() {
  const X0 = 90, X1 = 520, CY = 467, R = 180, E = 55; const SX = 790, R0 = 62, R1 = 118, R2 = 185;
  return {
    home: HOME, cams: [cam(500, 467, 1.0), cam(500, 467, 1.0), cam(500, 467, 1.0)],
    anchors: [[300, 240], [200, 380], [560, 220]],
    labels: [lbl([300, 700], 'tubul văzut din lateral', { beats: [-1, 0, 1] }), lbl([SX, 690], 'secțiunea transversală', { beats: [-1, 2] }), lbl([SX, 467], 'lumen', { beats: [2] })],
    phase: (i) => ['1 · stratul intern: fibre circulare', '2 · stratul extern: fibre longitudinale', '3 · secțiunea transversală'][i] || '',
    draw(g, t, b) {
      bgFill(g, '#000000', '#000000');
      const p1 = b.i === 0 ? ease(u(b)) : 1, p2 = b.i === 1 ? ease(u(b)) : b.i === 0 ? 0 : 1, p3 = b.i === 2 ? ease(u(b)) : b.i < 0 ? 1 : 0;
      // cilindrul
      const body = new Path2D(); body.moveTo(X0, CY - R); body.lineTo(X1, CY - R); body.ellipse(X1, CY, E, R, 0, -Math.PI / 2, Math.PI / 2); body.lineTo(X0, CY + R); body.ellipse(X0, CY, E, R, 0, Math.PI / 2, -Math.PI / 2, false); body.closePath();
      paint(g, body, '#f1c3d8', null, null, [X0 - E, CY - R, X1 - X0 + 2 * E, 2 * R], OUTA, 5);
      g.save(); g.clip(body);
      // fibre circulare (strat intern): benzi verticale curbate
      const nC = 15; for (let k = 0; k < nC; k++) { const q = clamp(p1 * nC - k); if (q <= 0) break; const x = X0 + 10 + k * (X1 - X0) / nC; g.globalAlpha = q; g.strokeStyle = '#c4517f'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 6, CY - R); g.quadraticCurveTo(x + 30, CY, x - 6, CY + R); g.stroke(); }
      g.globalAlpha = 1;
      // fibre longitudinale (strat extern): peste partea stângă (fereastră în dreapta lasă stratul intern vizibil)
      if (p2 > 0) { const xe = X0 + (X1 - 150 - X0) * p2; g.fillStyle = 'rgba(241,195,216,.92)'; g.fillRect(X0 - E, CY - R, xe - X0 + E, 2 * R); g.strokeStyle = '#e88fb8'; g.lineWidth = 12; g.lineCap = 'round'; for (let k = 0; k < 9; k++) { const y = CY - R + 22 + k * (2 * R - 44) / 8; g.beginPath(); g.moveTo(X0 - E, y); g.lineTo(xe, y); g.stroke(); } if (p2 >= 1) { g.strokeStyle = OUT; g.lineWidth = 3; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(xe, CY - R); g.lineTo(xe, CY + R); g.stroke(); g.setLineDash([]); } }
      g.restore();
      // fața tăiată a cilindrului
      g.save(); g.strokeStyle = OUTA; g.lineWidth = 4; g.beginPath(); g.ellipse(X1, CY, E, R, 0, 0, 7); g.stroke(); g.restore();
      // secțiunea transversală
      g.save(); g.fillStyle = '#fdf6f9'; g.strokeStyle = OUTA; g.lineWidth = 5; g.beginPath(); g.arc(SX, CY, R2, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#f7dbe8'; g.beginPath(); g.arc(SX, CY, R1 + 4, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(SX, CY, R0, 0, 7); g.fill(); g.stroke(); g.restore();
      const nS = 16; for (let k = 0; k < nS; k++) { const q = clamp(p1 * nS - k); if (q <= 0) break; const a = k / nS * 6.28, rm = (R0 + R1) / 2 + 6; g.save(); g.globalAlpha = q; smc(g, SX + Math.cos(a) * rm, CY + Math.sin(a) * rm, 64, 20, a + Math.PI / 2, t, k, 2); g.restore(); }
      const nD = 34; for (let k = 0; k < nD; k++) { const q = clamp(p2 * nD - k); if (q <= 0) break; const a = k / nD * 6.28 + 0.1, rm = (R1 + R2) / 2 + 4; g.save(); g.globalAlpha = q; smx(g, SX + Math.cos(a) * rm, CY + Math.sin(a) * rm, 13, t, k % 2 === 0, 1.5); g.restore(); }
      if (p3 > 0) { const y = lerp(CY - R - 40, CY + R + 40, p3); g.save(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.setLineDash([14, 10]); g.beginPath(); g.moveTo(X1 + 30, CY - R - 40); g.lineTo(X1 + 30, y); g.stroke(); g.restore(); if (p3 > 0.6) arrow(g, X1 + 50, CY, SX - R2 - 18, CY, '#FFD600', 7); }
      if (b.i === 2 && p3 > 0.9) { glowRing(g, SX, CY, (R0 + R1) / 2 + 6, (R0 + R1) / 2 + 6, 0, 1); glowRing(g, SX, CY, (R1 + R2) / 2 + 4, (R1 + R2) / 2 + 4, 0, 1, '#00B7FF'); }
    },
  };
}
function neFiber() {
  return {
    home: HOME, cams: [cam(500, 300, 1.25), cam(650, 300, 1.8), cam(500, 300, 2.0), cam(500, 700, 1.4)],
    anchors: [[140, 300], [700, 250], [500, 300], [500, 560]],
    labels: [lbl([500, 470], 'fusiformă: capete efilate, centru bombat', { beats: [0] }), lbl([700, 410], 'citoplasmă omogenă, eozinofilă', { beats: [1] }), lbl([500, 380], 'un nucleu central, alungit, hipocrom', { beats: [2] }), lbl([500, 900], 'capătul unei fibre la mijlocul vecinei', { beats: [3] })],
    draw(g, t, b) {
      bgFill(g, C.ct, C.ct2);
      smc(g, 500, 300, 820, 170, 0, t, 2, 6);
      g.save(); g.beginPath(); g.rect(-50, 560, 1100, 300); g.clip(); brick(g, -60, 590, 1060, 840, 300, 66, t, 11, 3); g.restore();
      ring(g, b, 0, 500, 300, 430, 110);
      ring(g, b, 1, 660, 300, 90, 50);
      ring(g, b, 2, 500, 300, 150, 40);
      ring(g, b, 3, 500, 700, 300, 120);
    },
  };
}
// vezica urinară de broască, etalată: fascicule în rețea + fibre izolate
const BRO = [[-40, 160, 1040, 300, 46], [-40, 620, 1040, 520, 40], [120, -40, 360, 980, 52], [640, -40, 820, 980, 44], [-40, 860, 1040, 760, 36], [300, -40, 980, 520, 30]];
const BRI = [[520, 120, 0.3], [180, 450, -0.4], [880, 380, 0.9], [470, 700, 0.1], [860, 880, -0.2]];
function bro(g, t) {
  bgFill(g, '#fbe7ef', '#f6dbe7');
  BRO.forEach(([a, c, d, e, w]) => { g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = w + 6; g.beginPath(); g.moveTo(a, c); g.lineTo(d, e); g.stroke(); g.strokeStyle = C.sm; g.lineWidth = w; g.stroke(); g.strokeStyle = C.smS; g.lineWidth = 2; const L = Math.hypot(d - a, e - c), nx = -(e - c) / L, ny = (d - a) / L; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(a + nx * k * w / 3, c + ny * k * w / 3); g.lineTo(d + nx * k * w / 3, e + ny * k * w / 3); g.stroke(); } g.fillStyle = C.nucS; srand(w); for (let q = 0; q < L / 70; q++) { const s = rr(0, 1); g.beginPath(); g.ellipse(a + (d - a) * s + nx * rr(-w / 3, w / 3), c + (e - c) * s + ny * rr(-w / 3, w / 3), 9, 2.5, Math.atan2(e - c, d - a), 0, 7); g.fill(); } g.restore(); });
  BRI.forEach(([x, y, r], k) => smc(g, x, y, 170, 34, r, t, k, 3));
}
function neBro() {
  return {
    home: HOME, cams: [cam(500, 467, 1.0), cam(500, 467, 1.0), cam(520, 120, 2.2), cam(500, 467, 1.0)],
    anchors: [[200, 191], [740, 548], [520, 120], [240, 470]],
    labels: [lbl([520, 200], 'fibră netedă izolată', { beats: [2] }), lbl([500, 900], 'fascicule în rețea', { beats: [3] })],
    draw(g, t, b) {
      bro(g, t);
      ring(g, b, 0, 500, 467, 470, 440);
      ring(g, b, 2, 520, 120, 100, 40, 0.3);
      if (b.i === 3) [[200, 191, 0.13], [240, 470, 1.34], [740, 548, -0.09], [730, 470, 1.40]].forEach(([x, y, r]) => glowRing(g, x, y, 120, 40, r, ease(b.bt * 1.5)));
    },
  };
}

/* =================================================== LAMA 2 · MUȘCHI STRIAT */
const STX = [[700, 160, 62, 1], [830, 220, 58, 0], [640, 300, 60, 2], [780, 360, 64, 1], [900, 360, 52, 1], [700, 450, 56, 0], [860, 490, 60, 1]];
function stLowF(g, t) {
  bgFill(g, C.ct, C.ct2);
  // fascicul longitudinal (stânga, oblic)
  g.save(); g.translate(300, 300); g.rotate(0.3); for (let k = 0; k < 4; k++) stf(g, -420, -150 + k * 82, 380, 72, { seed: k + 1, per: 13, nf: 5, ow: 3 }); g.restore();
  // fascicul transversal (dreapta sus)
  STX.forEach(([x, y, r, n], k) => stx(g, x, y, r, t, n, k + 1, 3));
  // țesut conjunctiv cu vas, nerv, glandă salivară mică (jos)
  g.save(); g.fillStyle = '#fbe9f1'; g.beginPath(); g.moveTo(-50, 640); g.bezierCurveTo(300, 560, 700, 620, 1050, 590); g.lineTo(1050, 1000); g.lineTo(-50, 1000); g.closePath(); g.fill(); g.restore();
  g.save(); g.fillStyle = '#fff'; g.strokeStyle = OUT; g.lineWidth = 4; g.beginPath(); g.ellipse(200, 760, 60, 42, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = C.rbc; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(165 + k * 18, 760 + (k % 2) * 10, 9, 0, 7); g.fill(); } g.restore();
  g.save(); g.fillStyle = '#f1c3d8'; g.strokeStyle = OUT; g.lineWidth = 3; g.beginPath(); g.ellipse(470, 790, 70, 44, 0.2, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#c76d99'; g.lineWidth = 2; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(410, 790 + k * 14); g.bezierCurveTo(450, 780 + k * 14, 490, 800 + k * 14, 530, 790 + k * 14); g.stroke(); } g.restore();
  [[740, 760], [810, 740], [790, 820], [710, 840], [870, 810]].forEach(([x, y]) => { g.save(); g.fillStyle = '#c7b3e6'; g.strokeStyle = OUT; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 38, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.fillStyle = '#4a3aa0'; for (let q = 0; q < 7; q++) { const a = q / 7 * 6.28; g.beginPath(); g.arc(x + Math.cos(a) * 29, y + Math.sin(a) * 29, 4, 0, 7); g.fill(); } g.restore(); });
}
function stLow() {
  return {
    home: HOME, cams: [cam(500, 330, 1.05), cam(640, 300, 2.2), cam(780, 330, 1.8), cam(500, 780, 1.4)],
    anchors: [[160, 120], [640, 230], [780, 300], [470, 700]],
    labels: [lbl([260, 520], 'fibre pe lung: panglici', { beats: [-1, 0] }), lbl([780, 560], 'fibre transversal: rotunde', { beats: [-1, 0] }), lbl([200, 830], 'vas', { beats: [3] }), lbl([470, 860], 'nerv', { beats: [3] }), lbl([790, 900], 'glandă salivară mică', { beats: [3] })],
    draw(g, t, b) {
      stLowF(g, t);
      if (b.i === 0) { glowRing(g, 270, 380, 380, 150, 0.3, ease(b.bt * 1.5)); glowRing(g, 770, 330, 220, 230, 0, ease(b.bt * 1.5), '#00B7FF'); }
      if (b.i === 1) { glowRing(g, 640, 300, 64, 58, 0, ease(b.bt * 1.5)); }
      ring(g, b, 2, 780, 360, 50, 50);
      ring(g, b, 3, 500, 790, 460, 120);
    },
  };
}
function stLong() {
  return {
    home: HOME, cams: [cam(500, 467, 1.3), cam(500, 467, 2.0), cam(500, 467, 2.0), cam(500, 380, 1.8)],
    anchors: [[150, 400], [400, 520], [560, 420], [357, 320]],
    labels: [lbl([500, 680], 'sarcoplasmă eozinofilă, heterogenă', { beats: [0] }), lbl([500, 660], 'colonete Leydig (longitudinal)', { beats: [1] }), lbl([500, 270], 'discuri întunecate / clare', { beats: [2] }), lbl([500, 280], 'nuclei periferici, sub sarcolemă', { beats: [3] })],
    draw(g, t, b) {
      bgFill(g, C.ct, C.ct2);
      stf(g, -60, 60, 1060, 180, { seed: 2, per: 26, nf: 10 });
      stf(g, -60, 330, 1060, 280, { seed: 7, per: 36, nf: 14, ow: 6 });
      stf(g, -60, 700, 1060, 180, { seed: 4, per: 26, nf: 10 });
      ring(g, b, 0, 500, 470, 520, 150);
      if (b.i === 1) glowRing(g, 500, 470, 240, 70, 0, ease(b.bt * 1.5));
      if (b.i === 2) glowRing(g, 500, 470, 60, 150, 0, ease(b.bt * 1.5));
      if (b.i === 3) [[357, 364], [574, 576]].forEach(([x, y]) => glowRing(g, x, y, 130, 32, 0, ease(b.bt * 1.5)));
    },
  };
}
// de ce striații în ambele direcții: miofibrile pe lung + discuri aliniate la același nivel
function stWhy() {
  const X0 = 120, X1 = 880, Y0 = 300, Hh = 340, NF = 8, PER = 44;
  return {
    home: HOME, cams: [cam(500, 467, 1.0), cam(500, 467, 1.0), cam(500, 467, 1.0)],
    anchors: [[186, 385], [493, 520], [560, 317]],
    labels: [lbl([500, 700], 'miofibrile → striații longitudinale', { beats: [0] }), lbl([500, 700], 'discuri aliniate → striații transversale', { beats: [1] }), lbl([500, 720], 'nucleii: la periferie, sub sarcolemă', { beats: [2] })],
    phase: (i) => ['1 · miofibrilele', '2 · discurile clare și întunecate', '3 · nucleii periferici'][i] || '',
    draw(g, t, b) {
      bgFill(g, '#000000', '#000000');
      const p1 = b.i === 0 ? ease(u(b)) : 1, p2 = b.i === 1 ? ease(u(b)) : b.i === 0 ? 0 : 1, p3 = b.i === 2 ? ease(u(b)) : b.i < 0 ? 1 : 0;
      const fp = new Path2D(); fp.roundRect(X0, Y0, X1 - X0, Hh, 30); paint(g, fp, '#f9dce8', null, null, [X0, Y0, X1 - X0, Hh], OUTA, 6);
      g.save(); g.clip(fp);
      const mh = (Hh - 70) / NF; const top = Y0 + 35;
      for (let k = 0; k < NF; k++) {
        const q = clamp(p1 * NF - k); if (q <= 0) break; const y = top + k * mh + 3; const xe = X0 + (X1 - X0) * ease(q);
        g.fillStyle = C.stL; g.fillRect(X0, y, xe - X0, mh - 6);
        if (p2 > 0) { g.fillStyle = C.stD; for (let x = X0 + 10; x < X0 + 10 + (X1 - X0) * p2; x += PER) g.fillRect(x, y, PER / 2, mh - 6); }
        g.strokeStyle = 'rgba(42,21,52,.35)'; g.lineWidth = 1.5; g.strokeRect(X0, y, xe - X0, mh - 6);
      }
      g.restore();
      if (p3 > 0) { g.save(); g.globalAlpha = p3; [[260, Y0 + 17], [560, Y0 + 17], [410, Y0 + Hh - 17], [740, Y0 + Hh - 17]].forEach(([x, y]) => { g.fillStyle = C.nuc; g.strokeStyle = C.nucS; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 60, 13, 0, 0, 7); g.fill(); g.stroke(); }); g.restore(); }
      if (b.i === 2 && p3 > 0.9) [[260, Y0 + 17], [560, Y0 + 17], [410, Y0 + Hh - 17], [740, Y0 + Hh - 17]].forEach(([x, y]) => glowRing(g, x, y, 72, 24, 0, 1));
      if (b.i === 1 && p2 > 0.95) glowRing(g, X0 + 10 + PER / 4 + PER * 8, Y0 + Hh / 2, 24, Hh / 2 - 10, 0, 1);
    },
  };
}
const STT = [[500, 470, 190, 2], [190, 250, 130, 1], [800, 230, 140, 0], [160, 640, 130, 1], [830, 660, 140, 1], [460, 120, 100, 0], [520, 820, 110, 1]];
function stTrans() {
  return {
    home: HOME, cams: [cam(500, 467, 1.0), cam(500, 470, 1.7), cam(500, 470, 1.9)],
    anchors: [[300, 300], [620, 330], [500, 470]],
    labels: [lbl([800, 420], 'rotund-ovalară', { beats: [0] }), lbl([500, 700], '0–2 nuclei, la periferie', { beats: [1] }), lbl([500, 690], 'câmpuri Cohnheim', { beats: [2] })],
    draw(g, t, b) {
      bgFill(g, C.ct, C.ct2);
      STT.forEach(([x, y, r, n], k) => stx(g, x, y, r, t, n, k + 3, 4));
      if (b.i === 0) STT.slice(0, 5).forEach(([x, y, r]) => glowRing(g, x, y, r + 10, r * 0.88 + 10, 0, ease(b.bt * 1.5)));
      if (b.i === 1) { [0, 1].forEach((k) => { const a = 3 + k * 2.6; glowRing(g, 500 + Math.cos(a) * 190 * 0.86, 470 + Math.sin(a) * 190 * 0.76, 44, 30, 0, ease(b.bt * 1.5)); }); }
      ring(g, b, 2, 500, 470, 90, 80);
    },
  };
}

/* =================================================== DD + SCRIPT */
function ddPair({ spec }) {
  const o = spec.sceneOpts;
  return {
    home: HOME, cams: [cam(500, 470, 1.0), cam(500, 470, 1.0), cam(500, 470, 1.0), cam(500, 470, 1.0)],
    anchors: [[200, 185], [400, 185], [600, 185], [800, 185]],
    labels: [lbl([260, 820], o.l), lbl([740, 820], o.r)],
    draw(g, t, b) {
      bgFill(g, '#000000', '#000000');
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
      bgFill(g, '#000000', '#000000', WS, HS);
      fieldC(g, 300, 300, 230, () => { g.save(); g.translate(70, 70); g.scale(0.46, 0.49); FIELDS[o.f](g, t); g.restore(); });
      const C0 = [300, 700], R = 130; let acc = 0;
      spec.durs.forEach((d, i) => { const a0 = acc / tot, a1 = (acc + d) / tot; acc += d; const on = i === b.i, done = i < b.i; g.save(); g.strokeStyle = OUT; g.lineWidth = 36; g.beginPath(); g.arc(C0[0], C0[1], R, -Math.PI / 2 + a0 * Math.PI * 2, -Math.PI / 2 + a1 * Math.PI * 2 - 0.03); g.stroke(); g.strokeStyle = on ? '#FF4FA3' : done ? '#FFFFFF' : '#2E2E2E'; g.lineWidth = 26; g.stroke(); g.restore(); });
      let f = 0; if (b.i >= 0) { let a = 0; for (let k = 0; k < b.i; k++) a += spec.durs[k]; f = (a + spec.durs[b.i] * clamp(b.bt / b.bd)) / tot; }
      const ang = -Math.PI / 2 + f * Math.PI * 2; g.save(); g.fillStyle = '#fff'; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.arc(C0[0] + Math.cos(ang) * R, C0[1] + Math.sin(ang) * R, 16, 0, 7); g.fill(); g.stroke(); g.restore();
      g.save(); g.fillStyle = '#fff'; g.font = '800 40px "Bricolage Grotesque", Inter, sans-serif'; g.textAlign = 'center'; g.fillText(b.i >= 0 ? `${b.i + 1}/${n}` : '3 min', C0[0], C0[1] + 14); g.restore();
    },
  };
}
function fallback() { return { home: HOME, anchors: [], draw(g) { bgFill(g, '#000000', '#000000'); } }; }

export const SCENES = { cover, musBasics, ospe, neLow, neLayers, neWhy, neFiber, neBro, stLow, stLong, stWhy, stTrans, ddPair, script, recap, fallback };
