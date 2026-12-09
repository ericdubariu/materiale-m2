// Scene noi pentru Genetică LP 5 (Tehnici de diagnostic molecular): copertă, tubul PCR, PCR animat (denaturare, hibridizare,
// extensie, amplificare), gelul de electroforeză (genotipuri), spectrofotometria (A260/A280), secvențierea Sanger, pași, carduri.
import { bg, HOME, C, OUT, panel, txt, pill, dot, ell, arr, ring, st, on, clamp, lerp, ease, REDUCED } from './gk.js';

const wrap = (s, max) => { if (s.length <= max) return s; const m = s.length / 2; let best = -1; for (let i = 0; i < s.length; i++) if (s[i] === ' ' && (best < 0 || Math.abs(i - m) < Math.abs(best - m))) best = i; return best < 0 ? s : s.slice(0, best) + '\n' + s.slice(best + 1); };
function spread(A) { const seen = {}; return A.map(([x, y]) => { const k = x + ',' + y; const n = seen[k] = (seen[k] || 0) + 1; return [x, y + (n - 1) * 62]; }); }
const NT = { A: '#7fe0a0', T: '#ff7c90', G: '#ffe36e', C: '#58a6f2' };

// o catenă de ADN orizontală (bandă cu „dinți” = baze)
function strand(g, x0, x1, y, col, dir, a = 1, o = {}) {
  if (a <= 0.01 || x1 - x0 < 2) return;
  g.save(); g.globalAlpha *= clamp(a);
  g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 20; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  g.strokeStyle = col; g.lineWidth = 13; g.stroke();
  const n = Math.floor((x1 - x0) / 26);
  for (let k = 0; k <= n; k++) { const x = x0 + 8 + k * 26; if (x > x1 - 4) break; g.strokeStyle = OUT; g.lineWidth = 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + dir * 18); g.stroke(); g.strokeStyle = o.rung || col; g.lineWidth = 5; g.stroke(); }
  if (o.ends) { txt(g, dir > 0 ? "5'" : "3'", x0 - 26, y, 18, C.cream, { w: 800 }); txt(g, dir > 0 ? "3'" : "5'", x1 + 26, y, 18, C.cream, { w: 800 }); }
  g.restore();
}

/* ---------- coperta ---------- */
export function cover5() {
  return {
    home: HOME, anchors: [[50, 92], [370, 92], [690, 92], [50, 600]],
    draw(g, t, b) {
      bg(g);
      [['probă → ADN', 0], ['PCR → gel', 1], ['secvențiere', 2]].forEach(([h, j]) => { panel(g, 20 + j * 325, 62, 310, 500, { stroke: on(b, j) ? C.hi : undefined, lw: on(b, j) ? 5 : 3 }); txt(g, h, 175 + j * 325, 105, 22, C.hi); });
      // 1: tub cu sânge pe EDTA → tub cu ADN
      tubeShape(g, 110, 200, '#c0394b'); arr(g, 160, 320, 200, 320, C.cream, 6); tubeShape(g, 250, 200, 'rgba(200,230,255,.55)');
      txt(g, 'EDTA', 110, 470, 18, C.cream); txt(g, 'ADN', 250, 470, 18, C.cream);
      // 2: gel
      gelBox(g, 365, 150, 290, 360, [[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000], [500], [500, 200], [200]], ['M', 'AA', 'AG', 'GG'], 1);
      // 3: cromatogramă
      const seq = 'GATTACAGC';
      for (let k = 0; k < seq.length; k++) { const x = 720 + k * 28, c = NT[seq[k]]; g.save(); g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); for (let u = -1; u <= 1; u += 0.1) { const xx = x + u * 16, yy = 400 - 160 * Math.exp(-u * u * 6) * (0.7 + 0.3 * ((k * 7) % 3) / 2); u === -1 ? g.moveTo(xx, yy) : g.lineTo(xx, yy); } g.stroke(); g.restore(); txt(g, seq[k], x, 440, 20, c); }
      txt(g, 'citești secvența', 845, 490, 18, C.cream);
      panel(g, 20, 580, 960, 330, { stroke: on(b, 3) ? C.hi : undefined, lw: on(b, 3) ? 5 : 3 });
      ['PCR', 'Multiplex', 'PCR-RFLP', 'ARMS-PCR', 'Real-Time PCR', 'Sanger', 'Southern', 'ASO · microarray'].forEach((s, k) => { const x = 140 + (k % 4) * 240, y = 660 + Math.floor(k / 4) * 110; pill(g, x, y, 220, 64, k < 6 ? C.pat : C.mem, s, { size: 20, col: '#fff' }); });
      txt(g, 'caietul (albastru) · cartea 1 (verde)', 500, 870, 19, C.hi);
    },
  };
}
export function recap5() { const c = cover5(); return { home: HOME, anchors: [], draw: (g, t, b) => c.draw(g, t, { ...b, i: -1 }) }; }

function tubeShape(g, x, y, fill, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const p = new Path2D(); p.moveTo(-40, 0); p.lineTo(40, 0); p.lineTo(40, 150); p.quadraticCurveTo(40, 230, 0, 250); p.quadraticCurveTo(-40, 230, -40, 150); p.closePath();
  g.fillStyle = 'rgba(230,255,240,.10)'; g.fill(p);
  g.save(); g.clip(p); g.fillStyle = fill; g.fillRect(-50, 90, 100, 200); g.restore();
  g.strokeStyle = OUT; g.lineWidth = 9; g.stroke(p); g.strokeStyle = '#dff7ea'; g.lineWidth = 4; g.stroke(p);
  g.fillStyle = '#9fb7a8'; g.strokeStyle = OUT; g.lineWidth = 4; g.beginPath(); g.roundRect(-48, -22, 96, 26, 8); g.fill(); g.stroke();
  g.restore();
}
// gel de agaroză: lanes = [[bp…]], labels; pozițiile benzilor ~ log(bp)
function gelBox(g, x, y, w, h, lanes, labels, a = 1, o = {}) {
  g.save(); g.globalAlpha *= clamp(a);
  g.fillStyle = '#16202a'; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(x, y, w, h, 14); g.fill(); g.stroke();
  const n = lanes.length, lw = (w - 30) / n, top = y + 50, bot = y + h - 20;
  const Y = (bp) => top + (bot - top) * (1 - (Math.log10(bp) - 1.9) / (3.05 - 1.9));
  lanes.forEach((L, k) => {
    const cx = x + 15 + lw * (k + 0.5), lit = o.lit ? o.lit.includes(k) : false;
    g.fillStyle = '#0b1218'; g.fillRect(cx - lw * 0.32, y + 22, lw * 0.64, 12);
    L.forEach((bp) => { g.shadowColor = '#ff9de0'; g.shadowBlur = 16; g.fillStyle = k === 0 && labels[0] === 'M' ? '#d9b8ff' : '#ffb0ec'; g.fillRect(cx - lw * 0.3, Y(bp) - 5, lw * 0.6, 10); g.shadowBlur = 0; });
    g.restore(); g.save(); g.globalAlpha *= clamp(a);
    if (labels[k]) txt(g, labels[k], cx, y + h + 26, o.ls || 18, lit ? C.hi : C.cream, { w: 800 });
  });
  if (o.bp) o.bp.forEach((bp) => txt(g, bp + ' pb', x - 8, Y(bp), 15, C.dim, { align: 'right', w: 700 }));
  g.restore();
  return Y;
}

/* ---------- tubul de PCR: ce pui în el (static) ---------- */
const TUBE = [['matrița ADN', 'ADN dublu catenar sau ADNc'], ['primerii (amorsele)', '~20 pb, complementari cu capetele 3′'], ['Taq polimeraza', 'ADN polimerază termorezistentă'], ['nucleotide (dNTP)', 'dATP, dTTP, dCTP, dGTP'], ['restul', 'soluție tampon, Mg²⁺, apă ultrapură']];
export function tube({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [[0], [1], [2], [3, 4]];
  const ys = TUBE.map((_, k) => 170 + k * 150);
  const anchors = spread(map.map((m) => [540, ys[m[0]] - 50]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      tubeShape(g, 230, 200, 'rgba(150,200,255,.25)', 1.9);
      // conținutul desenat în tub
      const lit = (k) => b.i < 0 || (map[b.i] || []).includes(k);
      g.save(); g.globalAlpha *= lit(0) ? 1 : 0.35; strand(g, 172, 288, 400, C.pat, 1); strand(g, 172, 288, 432, C.mat, -1); g.restore();
      g.save(); g.globalAlpha *= lit(1) ? 1 : 0.35; for (const [x, y] of [[172, 478], [238, 466], [200, 506]]) { g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 16; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40, y); g.stroke(); g.strokeStyle = C.hi; g.lineWidth = 9; g.stroke(); } g.restore();
      ell(g, 230, 545, 34, 26, '#c98fd6', { alpha: lit(2) ? 1 : 0.35 }); txt(g, 'Taq', 230, 545, 16, OUT, { stroke: false, alpha: lit(2) ? 1 : 0.35 });
      'ATGCATGCGA'.split('').forEach((c, k) => dot(g, 190 + (k % 5) * 20, 590 + Math.floor(k / 5) * 24, 9, NT[c], { alpha: lit(3) ? 1 : 0.35 }));
      TUBE.forEach(([h, d], k) => { const y = ys[k], a = lit(k) ? 1 : 0.4; panel(g, 520, y - 55, 450, 115, { alpha: a, stroke: b.i >= 0 && lit(k) ? C.hi : undefined, lw: b.i >= 0 && lit(k) ? 5 : 3 }); txt(g, h, 745, y - 18, 22, C.hi, { alpha: a }); txt(g, d, 745, y + 22, 18, C.cream, { alpha: a, w: 700 }); });
      txt(g, 'în termociclor', 230, 880, 20, C.cream);
    },
  };
}

/* ---------- PCR (animat): denaturare → hibridizare → extensie → amplificare ---------- */
export function pcrAnim({ spec }) {
  const o = spec.sceneOpts || {}; const ph = o.phases || [0, 1, 2, 3];
  const X0 = 170, X1 = 830, yc = 360;
  const anchors = [[60, 140], [60, 300], [60, 470], [60, 720]].slice(0, Math.max(...ph) + 1);
  return {
    home: HOME, anchors: ph.map((k) => anchors[k] || [60, 60]),
    draw(g, t, b) {
      bg(g);
      const P = (k) => { const i = ph.indexOf(k); if (b.i < 0) return 1; if (i < 0) return 0; return b.i > i ? 1 : b.i < i ? 0 : ease(clamp(b.bt / (b.bd * 0.6))); };
      const d = P(0), h = P(1), e = P(2), m = P(3);
      const temp = m > 0 ? 'cicluri: 30–40' : e > 0 ? '72 °C · extensie' : h > 0 ? '50–60 °C · hibridizare' : d > 0 ? '95 °C · denaturare' : 'ADN dublu catenar';
      pill(g, 500, 80, 520, 62, d > 0 && h === 0 ? C.key : h > 0 && e === 0 ? C.pat : e > 0 && m === 0 ? C.hi : C.mem, temp, { size: 24, col: OUT });
      const gap = lerp(32, 190, d);
      const yT = yc - gap / 2, yB = yc + gap / 2;
      strand(g, X0, X1, yT, C.pat, 1, 1 - m * 0.75, { ends: true });
      strand(g, X0, X1, yB, C.mat, -1, 1 - m * 0.75, { ends: true });
      // primerii: pe catena de sus la capătul 3' (dreapta), pe cea de jos la capătul 3' (stânga)
      if (h > 0) {
        const off = lerp(70, 0, h);
        strand(g, X1 - 90, X1 - 10, yT + 44 + off, C.hi, -1, h * (1 - m * 0.75));
        strand(g, X0 + 10, X0 + 90, yB - 44 - off, C.hi, 1, h * (1 - m * 0.75));
      }
      if (e > 0) {
        strand(g, lerp(X1 - 90, X0 + 10, e), X1 - 90, yT + 44, '#c98fd6', -1, 1 - m * 0.75);
        strand(g, X0 + 90, lerp(X0 + 90, X1 - 10, e), yB - 44, '#c98fd6', 1, 1 - m * 0.75);
        if (e < 1) { ell(g, lerp(X1 - 90, X0 + 10, e) - 10, yT + 44, 26, 22, '#c98fd6', {}); ell(g, lerp(X0 + 90, X1 - 10, e) + 10, yB - 44, 26, 22, '#c98fd6', {}); }
      }
      if (m > 0) {
        const n = Math.round(lerp(1, 8, m)), seq = [1, 2, 4, 8];
        for (let k = 0; k < 8; k++) { const al = k < n ? 1 : 0.15, x = 140 + (k % 4) * 200, y = 640 + Math.floor(k / 4) * 110; strand(g, x, x + 140, y - 8, C.pat, 1, al); strand(g, x, x + 140, y + 14, C.mat, -1, al); }
        txt(g, 'ciclu 1 → 2 → 3: 2 → 4 → 8 copii (2ⁿ)', 500, 880, 22, C.hi, { alpha: m });
        seq; // număr de copii
      } else {
        const lab = e > 0 ? 'Taq adaugă nucleotide la capătul 3′ al primerilor' : h > 0 ? 'primerii se leagă de capetele 3′ ale monocatenelor' : d > 0 ? 'legăturile de hidrogen se rup: două monocatene' : 'matrița';
        txt(g, lab, 500, 640, 22, C.cream, { w: 700 });
      }
    },
  };
}

/* ---------- gelul de electroforeză (static) ---------- */
// sceneOpts: { lanes: [[bp…]], labels: [], map: [[indici benzi]…], title, foot, bp: [repere] }
export function gel({ spec }) {
  const o = spec.sceneOpts || {}; const lanes = o.lanes || [[]]; const labels = o.labels || []; const map = o.map || [];
  const x = 140, y = 130, w = 820, h = 640, lw = (w - 30) / lanes.length;
  const anchors = spread(map.map((m) => [x + 15 + lw * (m[0] + 0.5), y + h + 88]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      if (o.title) txt(g, o.title, 500, 85, 22, C.hi);
      gelBox(g, x, y, w, h, lanes, labels, 1, { lit: b.i >= 0 ? map[b.i] || [] : [], bp: o.bp, ls: 19 });
      if (b.i >= 0) (map[b.i] || []).forEach((k) => { const cx = x + 15 + lw * (k + 0.5); g.save(); g.strokeStyle = C.hi; g.lineWidth = 5; g.beginPath(); g.roundRect(cx - lw * 0.42, y + 10, lw * 0.84, h - 20, 10); g.stroke(); g.restore(); });
      txt(g, '−  catod', 70, y + 30, 16, C.dim, { w: 700 }); txt(g, '+  anod', 70, y + h - 20, 16, C.dim, { w: 700 });
      if (o.foot) txt(g, o.foot, 550, 912, 18, C.hi);
    },
  };
}

/* ---------- spectrofotometria: puritatea (static) ---------- */
export function spectro({ spec }) {
  const o = spec.sceneOpts || {}; const sample = o.sample;
  const X = (r) => 120 + (r - 1.0) * 600;
  return {
    home: HOME, anchors: [[60, 120], [X(1.8) - 120, 470], [60, 760]],
    draw(g, t, b) {
      bg(g);
      // cuva și fasciculul UV
      g.save(); g.fillStyle = 'rgba(200,230,255,.35)'; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(430, 140, 140, 220, 10); g.fill(); g.stroke(); g.restore();
      const k = REDUCED ? 0 : (t * 0.8) % 1;
      for (const [y, lab] of [[210, '260 nm'], [290, '280 nm']]) { g.save(); g.strokeStyle = '#b99cf5'; g.lineWidth = 8; g.setLineDash([22, 12]); g.lineDashOffset = -k * 34; g.beginPath(); g.moveTo(170, y); g.lineTo(830, y); g.stroke(); g.restore(); txt(g, lab, 220, y - 26, 18, C.cream); }
      txt(g, 'absorbția UV', 760, 120, 20, C.hi);
      // scala A260/A280
      txt(g, 'raportul A260 / A280', 500, 430, 22, C.hi);
      g.save(); g.fillStyle = 'rgba(230,255,240,.08)'; g.strokeStyle = 'rgba(200,255,225,.3)'; g.lineWidth = 3; g.beginPath(); g.roundRect(X(1.0), 520, 600 * 1.3, 40, 18); g.fill(); g.stroke(); g.restore();
      [1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2].forEach((r) => txt(g, r.toFixed(1).replace('.', ','), X(r), 600, 17, C.dim, { w: 700 }));
      const litP = (k2) => b.i < 0 || b.i === k2;
      pill(g, X(1.8) - 6, 492, 108, 46, C.ok, 'ADN 1,8', { size: 18, alpha: litP(1) ? 1 : 0.4 }); arr(g, X(1.8), 516, X(1.8), 532, C.ok, 4, litP(1) ? 1 : 0.4);
      pill(g, X(2.0) + 6, 492, 108, 46, C.pat, 'ARN 2', { size: 18, col: '#fff', alpha: litP(1) ? 1 : 0.4 }); arr(g, X(2.0), 516, X(2.0), 532, C.pat, 4, litP(1) ? 1 : 0.4);
      if (sample) { pill(g, X(sample), 540, 110, 50, C.key, 'probă ' + String(sample).replace('.', ','), { size: 17, col: '#fff' }); txt(g, 'sub 1,8 = ADN impur', X(sample) + 40, 680, 19, C.key); }
      panel(g, 60, 730, 880, 160, { alpha: litP(2) ? 1 : 0.4, stroke: b.i === 2 ? C.hi : undefined, lw: b.i === 2 ? 5 : 3 });
      txt(g, 'fluorometrul: măsoară semnalul fluorescent emis de fluorofori\ndupă legarea lor de acizii nucleici', 500, 810, 19, C.cream, { alpha: litP(2) ? 1 : 0.4, w: 700 });
    },
  };
}

/* ---------- secvențierea Sanger (static) ---------- */
export function sanger({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [[0], [1], [2]];
  const seq = 'GATCCAG'; // secvența sintetizată (complementară matriței)
  return {
    home: HOME, anchors: spread(map.map((m) => [[60, 110], [60, 300], [640, 300]][m[0]] || [60, 60])),
    draw(g, t, b) {
      bg(g);
      const lit = (k) => b.i < 0 || (map[b.i] || []).includes(k);
      // matrița + primerul
      g.save(); g.globalAlpha *= lit(0) ? 1 : 0.4;
      txt(g, 'matrița', 150, 130, 18, C.cream); strand(g, 220, 900, 130, C.mat, 1);
      strand(g, 220, 380, 175, C.hi, -1); txt(g, 'primer', 300, 220, 17, C.cream);
      txt(g, 'ddNTP marcat fluorescent → catena se oprește', 560, 230, 19, C.hi, { w: 700 });
      g.restore();
      // fragmentele, ordonate după lungime
      g.save(); g.globalAlpha *= lit(1) ? 1 : 0.4;
      for (let k = 0; k < seq.length; k++) { const y = 300 + k * 72, x1 = 400 + (k + 1) * 50; g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 18; g.beginPath(); g.moveTo(220, y); g.lineTo(x1, y); g.stroke(); g.strokeStyle = '#c98fd6'; g.lineWidth = 11; g.stroke(); dot(g, x1 + 14, y, 16, NT[seq[k]]); txt(g, 'dd' + seq[k], x1 + 14, y, 12, OUT, { stroke: false }); }
      txt(g, 'fragmente de lungimi diferite', 330, 830, 19, C.cream, { w: 700 });
      g.restore();
      // capilarul: citești de la cel mai scurt
      g.save(); g.globalAlpha *= lit(2) ? 1 : 0.4;
      panel(g, 830, 280, 130, 520, { stroke: b.i >= 0 && lit(2) ? C.hi : undefined, lw: b.i >= 0 && lit(2) ? 5 : 3 });
      txt(g, 'electroforeză\ncapilară', 895, 250, 16, C.hi, { w: 800 });
      for (let k = 0; k < seq.length; k++) txt(g, seq[k], 895, 320 + k * 68, 30, NT[seq[k]]);
      arr(g, 895, 790, 895, 840, C.cream, 6); txt(g, 'citești: ' + seq, 760, 880, 22, C.hi);
      g.restore();
    },
  };
}

/* ---------- pași numerotați (static) ---------- */
// sceneOpts: { title, steps: [text], map: [[indici]…] }
export function steps({ spec }) {
  const o = spec.sceneOpts || {}; const S = o.steps || []; const map = o.map || [];
  const y0 = o.title ? 150 : 90, dy = Math.min(112, (870 - y0) / Math.max(1, S.length));
  const anchors = spread(map.map((m) => [40, y0 + (m[0] || 0) * dy - 10]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      if (o.title) txt(g, o.title, 500, 90, 24, C.hi);
      S.forEach((s, k) => {
        const y = y0 + k * dy + dy / 2 - 10, lit = b.i < 0 || (map[b.i] || []).includes(k), a = lit ? 1 : 0.4;
        pill(g, 590, y, 740, dy - 16, lit && b.i >= 0 ? C.hi : 'rgba(127,214,160,.20)', null, { r: 16, ow: lit && b.i >= 0 ? 4 : 2, alpha: a });
        dot(g, 170, y, 26, C.mem, { alpha: a }); txt(g, String(k + 1), 170, y, 22, OUT, { stroke: false, alpha: a });
        txt(g, wrap(s, 50), 590, y, s.length > 52 ? 17 : 20, lit && b.i >= 0 ? OUT : C.cream, { stroke: !(lit && b.i >= 0), w: 700, alpha: a });
        if (k < S.length - 1) arr(g, 170, y + 30, 170, y + dy - 40, C.dim, 4, a * 0.8);
      });
    },
  };
}

/* ---------- carduri 2×2 (static) ---------- */
// sceneOpts: { cards: [[titlu, [rânduri]]×≤4], map: [[indici carduri]…] }
export function cards({ spec }) {
  const o = spec.sceneOpts || {}; const K = o.cards || []; const map = o.map || [];
  const cols = K.length > 2 ? 2 : K.length, rows = Math.ceil(K.length / cols), w = (960 - (cols - 1) * 16) / cols, h = (850 - (rows - 1) * 16) / rows;
  const pos = K.map((_, k) => [20 + (k % cols) * (w + 16), 62 + Math.floor(k / cols) * (h + 16)]);
  const anchors = spread(map.map((m) => [pos[m[0]][0] + 20, pos[m[0]][1] + 20]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      K.forEach(([hd, lines], k) => {
        const [x, y] = pos[k], lit = b.i >= 0 && (map[b.i] || []).includes(k), a = b.i < 0 || lit ? 1 : 0.42;
        panel(g, x, y, w, h, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3, fill: lit ? 'rgba(255,227,110,.08)' : undefined });
        pill(g, x + w / 2, y + 48, w - 60, 56, [C.pat, C.mem, C.hi, '#c98fd6'][k % 4], hd, { size: 21, col: k % 4 === 0 ? '#fff' : OUT, alpha: a });
        const dy = Math.min(62, (h - 110) / Math.max(1, lines.length));
        lines.forEach((s, j) => txt(g, wrap(s, cols > 1 ? 34 : 60), x + w / 2, y + 110 + dy * (j + 0.5), s.length > 34 ? 16 : 18, C.cream, { alpha: a, w: 700 }));
      });
    },
  };
}
