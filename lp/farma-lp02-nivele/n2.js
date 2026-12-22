// Scenele specifice Farmacologie M2 · LP 2: anestezice locale (tipuri, structură, canalul de Na⁺, pH-ul),
// anestezice generale (GABA-A, anestezicele inhalatorii, redistribuirea tiopentalului, receptorul NMDA),
// Parkinson (substanța neagră, levodopa) și Alzheimer (sinapsa colinergică, excitotoxicitatea).
import { W, H, HOME, C, OUT, INK, culo, clamp, lerp, ease, REDUCED, bg, panel, P, txt, pill, dot, ell, arr, cross, check, receptor, channel, membrane, icon, chart, paint, blob, bb } from './fk.js';
import { M, terminal, postcell, vesicle, RECX, CLEFT } from './sm.js';

const fr = (x) => x - Math.floor(x);
const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const AL = 'albastru';           // anestezicul local
const BH = 'portocaliu';           // forma ionizată (BH⁺)
const GLU = 'galben';           // glutamatul
const ACH = 'verde';            // acetilcolina
const DA = 'roz';               // dopamina
const MED = 'portocaliu';       // medicamentul care blochează sau inhibă
const CREIER = '#FF9CC4';
const TIO = 'portocaliu', MID = 'galben', PRO = 'roz';   // cele 3 anestezice de pe GABA-A

// panou cu încadrare pe punct
function box(g, x, y, w, h, on, o = {}) {
  panel(g, x, y, w, h, { fill: on ? 'rgba(255,214,0,.14)' : (o.fill || 'rgba(255,255,255,.06)'), stroke: on ? C.hi : 'rgba(255,255,255,.45)', lw: on ? 5 : 3, r: o.r || 20, alpha: o.alpha });
}
// bară orizontală umplută (procente, coeficienți)
function gauge(g, x, y, w, h, u, col, lab, o = {}) {
  const p = new Path2D(); p.roundRect(x, y, w, h, h / 2);
  g.save(); if (o.alpha !== undefined) g.globalAlpha = clamp(o.alpha); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(p); g.strokeStyle = OUT; g.lineWidth = 4; g.stroke(p);
  g.save(); g.clip(p); g.fillStyle = culo(col); g.fillRect(x, y, w * clamp(u), h); g.restore();
  g.restore();
  if (lab) txt(g, lab, x + w / 2, y + h / 2, o.size || 20, o.lc || C.cream, { alpha: o.alpha, maxW: w - 12 });
}

/* =================================================== TIPURILE DE ANESTEZIE LOCALĂ + blocurile neuroaxiale */
export function spine() {
  const RW = [
    [96, 'Topică (de suprafață)', 0], [168, 'De infiltrație', 0], [240, 'De conducere', 0],
    [306, 'Blocuri tronculare minore', 1], [372, 'Anestezia regională', 1],
    [438, 'Blocuri nervoase periferice', 2], [504, 'Blocuri neuroaxiale', 2],
    [570, 'Rahianestezia (spinală)', 3], [636, 'Epidurala (peridurală)', 3],
  ];
  const IX = [40, 70, 100, 130];
  return {
    home: HOME, anchors: [[24, 96], [24, 168], [24, 240], [84, 438], [84, 504]],
    draw(g, t, b) {
      bg(g);
      const act = { 0: [0], 1: [1], 2: [2, 3], 3: [4, 5, 6], 4: [4, 6, 7, 8] }[b.i] || [];
      RW.forEach(([y, s, ind], k) => {
        const on = act.includes(k); const a = b.i < 0 || on ? 1 : 0.42;
        const x = IX[ind], w = 480 - (x - 40);
        pill(g, x + w / 2, y, w, 52, on ? C.hi : ind === 0 ? '#efe3cf' : ind === 1 ? '#d9e9ff' : '#cfe8d8', s, { size: 20, off: a < 1, r: 16 });
        if (ind > 0) { g.save(); g.globalAlpha = a * 0.7; g.strokeStyle = C.cream; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 16, y - 40); g.lineTo(x - 16, y); g.lineTo(x - 2, y); g.stroke(); g.restore(); }
      });
      // ---- coloana vertebrală, secțiune laterală lombară
      const X0 = 556;
      box(g, 540, 70, 440, 840, b.i >= 3);
      txt(g, 'coloana lombară', 760, 98, 20, C.hi);
      // corpurile vertebrale
      for (let k = 0; k < 6; k++) { const y = 150 + k * 118; const p = new Path2D(); p.roundRect(X0, y, 96, 86, 14); paint(g, p, '#efe3cf', '#d6c3a0', '#fffaf0', [X0, y, 96, 86], OUT, 5); txt(g, ['L1', 'L2', 'L3', 'L4', 'L5', 'S1'][k], X0 + 48, y + 43, 20, INK, { stroke: false }); }
      // sacul dural + LCR
      g.save(); g.fillStyle = culo('#9fd3f0'); g.fillRect(X0 + 106, 150, 86, 686); g.strokeStyle = OUT; g.lineWidth = 5; g.strokeRect(X0 + 106, 150, 86, 686); g.restore();
      txt(g, 'LCR', X0 + 149, 819, 18, INK, { stroke: false });
      txt(g, 'dura mater', X0 + 149, 130, 18, C.cream, { w: 700 });
      // medula + conul medular + coada de cal
      g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 42; g.beginPath(); g.moveTo(X0 + 149, 176); g.lineTo(X0 + 149, 246); g.stroke(); g.strokeStyle = C.nerve; g.lineWidth = 34; g.stroke();
      g.strokeStyle = C.nerveS; g.lineWidth = 5; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(X0 + 149 + (k - 2.5) * 8, 266); g.quadraticCurveTo(X0 + 149 + (k - 2.5) * 16, 480, X0 + 149 + (k - 2.5) * 10, 790); g.stroke(); } g.restore();
      txt(g, 'conul medular', X0 + 47, 252, 16, C.hi, { w: 700, maxW: 112 });
      txt(g, '„coada de cal”', X0 + 47, 606, 16, C.hi, { w: 700, maxW: 112 });
      // spațiul epidural (grăsime) + procesele spinoase
      g.save(); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(X0 + 192, 150, 40, 686); g.restore();
      g.save(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(876, 147); g.lineTo(X0 + 212, 162); g.stroke(); g.restore();
      txt(g, 'spațiul\nepidural', 922, 146, 18, '#fff6dc', { w: 700 });
      for (let k = 0; k < 6; k++) { const y = 160 + k * 118; const p = new Path2D(); p.moveTo(X0 + 234, y); p.lineTo(X0 + 300, y + 16); p.lineTo(X0 + 234, y + 66); p.closePath(); paint(g, p, '#efe3cf', '#d6c3a0', null, [X0 + 234, y, 70, 70], OUT, 5); }
      // acele: epidurala se oprește în spațiul epidural, rahianestezia intră în LCR
      const needle = (y, xEnd, col, lab, on, ly = y - 122) => {
        g.save(); g.globalAlpha = on ? 1 : 0.75; g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 13; g.beginPath(); g.moveTo(960, y - 56); g.lineTo(xEnd, y); g.stroke(); g.strokeStyle = culo(col); g.lineWidth = 7; g.stroke(); g.restore();
        txt(g, lab, 920, ly, 17, on ? C.hi : C.cream, { w: 700, maxW: 112, alpha: on ? 1 : 0.8 });
      };
      needle(486, X0 + 210, '#cfe8d8', 'epidurala:\nse oprește\nînainte\nde dura', b.i === 4);
      needle(606, X0 + 150, MED, 'rahianestezia:\nîn LCR,\nL2–L5', b.i === 4, 640);
    },
  };
}

/* =================================================== STRUCTURA CHIMICĂ: esteri vs amide + clasificarea ATC */
export function molec() {
  return {
    home: HOME, anchors: [[60, 126], [50, 400], [530, 400], [50, 910]],
    draw(g, t, b) {
      bg(g);
      // molecula generică, sus
      box(g, 20, 80, 960, 260, b.i === 0);
      txt(g, 'structura de bază: 3 componente', 500, 112, 22, C.hi);
      const cy = 208;
      // inelul aromatic
      g.save(); g.translate(170, cy); const hx = new Path2D(); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; const x = Math.cos(a) * 56, y = Math.sin(a) * 56; k ? hx.lineTo(x, y) : hx.moveTo(x, y); } hx.closePath();
      paint(g, hx, '#f2c14e', '#cf9b1c', '#fff0c0', [-56, -56, 112, 112], OUT, 6); g.restore();
      txt(g, 'inel aromatic\npolul lipofil', 170, cy + 90, 19, C.cream, { w: 700 });
      // lanțul intermediar
      g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 16; g.beginPath(); g.moveTo(230, cy); g.lineTo(420, cy); g.stroke(); g.strokeStyle = culo('#d9e9ff'); g.lineWidth = 9; g.stroke(); g.restore();
      pill(g, 325, cy, 190, 54, '#d9e9ff', 'lanț intermediar', { size: 19 });
      txt(g, 'aici se decide:\nester sau amidă', 325, cy + 90, 19, C.hi, { w: 700 });
      // gruparea aminică
      ell(g, 540, cy, 58, 48, '#9be15d', { ow: 6 }); txt(g, 'N', 540, cy, 34, INK, { stroke: false });
      g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 16; g.beginPath(); g.moveTo(420, cy); g.lineTo(486, cy); g.stroke(); g.strokeStyle = culo('#d9e9ff'); g.lineWidth = 9; g.stroke(); g.restore();
      txt(g, 'grupare aminică\npolul hidrofil', 560, cy + 90, 19, C.cream, { w: 700 });
      pill(g, 820, cy - 40, 280, 54, '#efe3cf', 'bază slabă', { size: 20 });
      txt(g, 'sarea e hidrosolubilă,\nbaza liberă e liposolubilă', 820, cy + 50, 19, C.cream, { w: 700, maxW: 290 });
      // esterii
      box(g, 20, 360, 470, 520, b.i === 1);
      pill(g, 255, 404, 420, 52, '#ffd9cf', 'ESTERI', { size: 22 });
      [['A · esteri ai acidului aminobenzoic', ['procaină', 'benzocaină (anestezină)']], ['C · esteri ai acidului benzoic', ['cocaină']]].forEach(([h, L], j) => {
        const y = 456 + j * 150; txt(g, h, 255, y + 18, 18, C.hi, { w: 700, maxW: 440 });
        L.forEach((s, q) => pill(g, 255, y + 60 + q * 50, 320, 44, '#f6e3cf', s, { size: 20, r: 14 }));
      });
      ['metabolizare: esteraze plasmatice', 'T½ scurt · risc alergic mai mare'].forEach((s, j) => txt(g, s, 255, 786 + j * 36, 19, C.cream, { w: 700, maxW: 440 }));
      // amidele
      box(g, 510, 360, 470, 520, b.i === 2);
      pill(g, 745, 404, 420, 52, '#cfe8d8', 'AMIDE', { size: 22 });
      txt(g, 'B · amide', 745, 474, 18, C.hi, { w: 700 });
      ['lidocaină', 'mepivacaină', 'articaină', 'bupivacaină', 'ropivacaină'].forEach((s, q) => pill(g, 745, 514 + q * 50, 320, 44, '#e3f3ea', s, { size: 20, r: 14 }));
      ['metabolizare: hepatică', 'durată de acțiune mai lungă'].forEach((s, j) => txt(g, s, 745, 786 + j * 36, 19, C.cream, { w: 700, maxW: 440 }));
      // codul ATC jos
      txt(g, 'N  Sistemul nervos central  ·  01  Anestezice  ·  B  Anestezice locale', 510, 910, 20, b.i === 3 ? C.hi : C.cream, { w: 700, maxW: 940 });
    },
  };
}

/* =================================================== MECANISMUL: baza traversează, forma ionizată blochează canalul */
export function nachan({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  const MY = 470, CX = 620;
  return {
    home: HOME, anchors: [[120, 150], [388, MY], [300, 611], [CX + 95, MY + 95], [40, 650]],
    phase: (i) => ['sarea → baza liberă', 'forma neionizată traversează', 'reionizare intracelulară', 'blochează canalul din interior', 'fără potențial de acțiune'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 5, 0.75);
      const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3), s4 = S(4);
      // axonul: citoplasma jos, membrana la MY
      g.save(); g.fillStyle = C.cyto; g.fillRect(0, MY, W, H - MY); g.restore();
      membrane(g, -10, W + 10, MY, { h: 56 });
      txt(g, 'spațiul extracelular · pH 7,4', 300, 120, 21, C.cream, { w: 700 });
      txt(g, 'interiorul axonului · pH mai acid', 240, 560, 21, '#6b4a22', { stroke: false, w: 700 });
      // canalul de Na⁺ voltaj-dependent
      const blocked = s3;
      channel(g, CX, MY, 0.55 * (1 - 0.6 * blocked), C.nch, { s: 0.95 });
      txt(g, 'canal de Na⁺\nvoltaj-dependent', CX + 170, MY - 110, 19, C.cream, { stroke: false, w: 700 });
      // situsul intern
      dot(g, CX, MY + 42, 15, blocked > 0.3 ? C.key : '#6d6178', { ow: 3 });
      txt(g, 'situsul intern', CX + 130, MY + 52, 18, '#6b4a22', { stroke: false });
      // Na⁺ care intră (se opresc când e blocat)
      const flux = (1 - blocked) * (b.i < 0 ? 0.6 : 1);
      if (flux > 0.05) for (let k = 0; k < 4; k++) { const u = still ? 0.3 : fr(t * 0.7 + k / 4); dot(g, CX + (k - 1.5) * 7, lerp(MY - 150, MY + 170, u), 10, M.na, { ow: 2, alpha: flux }); }
      txt(g, 'Na⁺', CX - 70, MY - 150, 22, M.na);
      if (blocked > 0.4) cross(g, CX, MY - 120, 22, C.key, clamp((blocked - 0.4) * 2));
      // 1 · sarea injectată eliberează baza
      box(g, 30, 150, 420, 200, b.i === 0);
      txt(g, 'sarea injectată', 240, 186, 20, C.hi);
      pill(g, 140, 250, 150, 50, BH, 'BH⁺ Cl⁻', { size: 21 });
      arr(g, 222, 250, 282, 250, C.cream, 6, s0);
      pill(g, 370, 250, 130, 50, AL, 'B + H⁺', { size: 21, alpha: s0 });
      txt(g, 'la pH 7,4 se eliberează baza neionizată', 240, 318, 18, C.cream, { w: 700, maxW: 400 });
      // 2 · molecula traversează membrana
      const pathU = ease(clamp(s1));
      const q = mix([430, 300], [470, MY + 70], pathU);
      if (s1 > 0.01) { dot(g, q[0], q[1], 18, s2 > 0.5 ? BH : AL, { ow: 4 }); txt(g, s2 > 0.5 ? 'BH⁺' : 'B', q[0], q[1], 17, INK, { stroke: false }); }
      if (s1 > 0.05 && s1 < 0.98) txt(g, 'doar forma neionizată trece', 470, 390, 19, AL, { w: 700, maxW: 320 });
      // 3 · reionizarea și legarea
      if (s2 > 0.01) { arr(g, 500, MY + 90, CX - 40, MY + 60, C.cream, 6, s2); txt(g, 'se reionizează → BH⁺', 430, MY + 140, 19, BH, { w: 700, maxW: 300, alpha: s2 }); }
      if (s3 > 0.3) dot(g, CX, MY + 42, 15, BH, { ow: 3, alpha: clamp((s3 - 0.3) * 2) });
      // 4 · traseul potențialului de acțiune care se stinge
      box(g, 30, 640, 500, 250, b.i === 4);
      txt(g, 'potențialul de acțiune', 280, 676, 20, C.hi);
      const amp = 1 - 0.95 * s4;
      chart(g, 60, 698, 440, 140, (x) => amp * Math.exp(-((x - 0.45) ** 2) / 0.004) * 1.6 - 0.5, still ? 1 : (b.i >= 0 ? 1 : fr(t * 0.3)), { ink: '#1d3f8f', base: -0.5 });
      if (s4 > 0.5) txt(g, 'conducerea e oprită, reversibil', 280, 864, 19, C.hi, { w: 700, maxW: 460, alpha: clamp((s4 - 0.5) * 2) });
    },
  };
}

/* =================================================== pH-ul: țesut sănătos vs focar inflamat (cazul 1) */
export function phdiff({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  const T = [{ x: 30, ph: '7,4', lab: 'țesut gingival sănătos', ion: 66.62, nei: 33.38, col: '#cfe8d8' },
    { x: 510, ph: '6,7', lab: 'focar infecțios (abces)', ion: 90.9, nei: 9.1, col: '#ffd9cf' }];
  return {
    home: HOME, anchors: [[48, 108], [54, 310], [534, 310], [48, 818]],
    phase: (i) => ['formula', 'la pH 7,4', 'la pH 6,7', 'concluzia'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.8);
      box(g, 20, 80, 960, 170, b.i === 0);
      txt(g, '% ionizare = 100 / (1 + 10 ^ (pH − pKa))', 500, 140, 30, C.hi);
      txt(g, 'pKa lidocaină = 7,7 · anestezicele locale sunt baze slabe', 500, 200, 21, C.cream, { w: 700, maxW: 900 });
      T.forEach((p, k) => {
        const on = b.i === k + 1; const a = b.i < 0 || on || still ? 1 : 0.68; const u = still ? 1 : S(k + 1);
        box(g, p.x, 280, 460, 470, on, { alpha: a });
        pill(g, p.x + 246, 324, 380, 52, p.col, `${p.lab} · pH ${p.ph}`, { size: 20, off: a < 1 });
        // bara ionizat / neionizat
        gauge(g, p.x + 40, 374, 380, 46, u * p.ion / 100, BH, `ionizat ${String(p.ion).replace('.', ',')}%`, { alpha: a });
        gauge(g, p.x + 40, 476, 380, 46, u * p.nei / 100, AL, `neionizat ${String(p.nei).replace('.', ',')}%`, { alpha: a });
        txt(g, 'ionizat: nu traversează membrana', p.x + 230, 442, 18, BH, { w: 700, alpha: a, maxW: 420 });
        txt(g, 'neionizat: traversează membrana', p.x + 230, 544, 18, AL, { w: 700, alpha: a, maxW: 420 });
        // câte molecule trec prin membrană
        membrane(g, p.x + 40, p.x + 420, 660, { h: 40 });
        const n = Math.max(1, Math.round(p.nei / 100 * 8));
        for (let j = 0; j < 8; j++) {
          const pass = j < n; const uu = still ? 1 : u;
          const yy = pass ? lerp(620, 710, ease(uu)) : 620;
          dot(g, p.x + 70 + j * 44, yy, 13, pass ? AL : BH, { ow: 3, alpha: a });
          if (!pass && uu > 0.6) cross(g, p.x + 70 + j * 44, 620, 10, C.key, (uu - 0.6) * 2 * a);
        }
        txt(g, 'membrana neuronală', p.x + 310, 726, 17, C.cream, { alpha: a * 0.8 });
      });
      const s3 = still ? 1 : S(3);
      box(g, 20, 790, 960, 120, b.i === 3);
      txt(g, 'în țesut inflamat (acid): mai puțină formă neionizată', 500, 834, 22, s3 > 0.4 ? C.hi : C.cream, { w: 700, maxW: 880 });
      txt(g, '→ eficacitatea anestezicului local e mai scăzută', 500, 872, 20, C.cream, { w: 700, maxW: 880 });
    },
  };
}

/* =================================================== COMPLEXUL GABA-A: situsurile și cele 2 efecte diferite */
export function gabaa({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  const MY = 430, CX = 330;
  return {
    home: HOME, anchors: [[CX - 112, MY - 104], [CX - 215, MY + 132], [CX + 225, MY - 146], [CX + 225, MY + 132]],
    phase: (i) => ['GABA', 'barbituricul: durata ↑', 'benzodiazepina: frecvența ↑', 'propofolul: situs propriu'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.75);
      const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3);
      // neuronul postsinaptic
      g.save(); g.fillStyle = M.post; g.fillRect(0, MY, 700, H - MY); g.restore();
      membrane(g, -10, 700, MY, { h: 56 });
      txt(g, 'fanta sinaptică', 140, 128, 21, C.cream, { w: 700 });
      txt(g, 'receptorul GABA-A\ncanal de Cl⁻', 545, 150, 20, C.cream, { w: 700, maxW: 290 });
      txt(g, 'neuronul postsinaptic', 190, 880, 21, OUT, { stroke: false });
      // canalul de Cl⁻
      const open = clamp(Math.max(s0, s3 > 0.6 ? (s3 - 0.6) * 2.5 : 0));
      channel(g, CX, MY, open * 0.9, C.rec, { s: 1.25 });
      // Cl⁻ care intră
      if (open > 0.2) for (let k = 0; k < 5; k++) { const u = still ? 0.4 + k * 0.1 : fr(t * 0.6 + k / 5); dot(g, CX + (k - 2) * 9, lerp(MY - 130, MY + 200, u), 11, M.cl, { ow: 2, alpha: open }); }
      txt(g, 'Cl⁻', CX - 125, MY - 165, 23, M.cl);
      if (open > 0.5) txt(g, 'hiperpolarizare → inhibiție', 330, 760, 20, '#b8f5cf', { w: 700, maxW: 330, alpha: open });
      // situsurile: GABA (sus), barbituric, benzodiazepinic, propofol
      const site = (x, y, col, lvl, lab, lx, ly, on) => {
        if (lab) {
          g.save(); g.globalAlpha = 0.7; g.strokeStyle = OUT; g.lineWidth = 3; g.beginPath(); g.moveTo(lx + (x === lx ? 0 : Math.sign(x - lx) * (x < lx ? 82 : 52)), x === lx ? ly - 14 : ly - 8); g.lineTo(x, y); g.stroke(); g.restore();
          txt(g, lab, lx, ly, 18, on ? C.hi : C.cream, { w: 700, maxW: 200 });
        }
        dot(g, x, y, 17, lvl > 0.2 ? col : '#d8c8b0', { ow: 3 });
      };
      site(CX - 52, MY - 64, C.gaba, s0, '', 0, 0, false);
      site(CX + 52, MY - 64, C.gaba, s0, '', 0, 0, false);
      site(CX - 58, MY + 34, TIO, s1, 'situsul\nbarbituric', CX - 215, MY + 80, b.i === 1);
      site(CX + 62, MY - 24, MID, s2, 'situsul\nbenzodiazepinic', CX + 225, MY - 96, b.i === 2);
      site(CX + 58, MY + 34, PRO, s3, 'situsul\npropofolului', CX + 225, MY + 80, b.i === 3);
      // moleculele care vin
      const come = (from, to, u, col, lab, dy) => { if (u < 0.02) return; const q = mix(from, to, ease(u)); dot(g, q[0], q[1], 15, col, { ow: 3 }); txt(g, lab, q[0], q[1] + dy, 18, col, { w: 700 }); };
      come([80, 200], [CX - 52, MY - 64], s0, C.gaba, 'GABA', -34);
      come([70, 820], [CX - 58, MY + 34], s1, TIO, 'tiopental', 38);
      come([450, 240], [CX + 62, MY - 24], s2, MID, s2 < 0.75 ? 'midazolam' : '', -30);
      come([600, 840], [CX + 58, MY + 34], s3, PRO, 'propofol', 38);
      // dreapta: evenimentele de deschidere (durata vs frecvența)
      box(g, 710, 70, 270, 840, b.i === 1 || b.i === 2);
      txt(g, 'deschiderile canalului', 845, 104, 20, C.hi, { maxW: 250 });
      const trace = (y, lab, n, len, col, a) => {
        txt(g, lab, 845, y - 26, 18, col, { w: 700, maxW: 250, alpha: a });
        g.save(); g.globalAlpha = clamp(a); g.strokeStyle = INK; g.lineWidth = 9; g.lineCap = 'round';
        const x0 = 740, x1 = 960; g.beginPath(); g.moveTo(x0, y + 40);
        for (let k = 0; k < n; k++) { const xa = x0 + 12 + k * ((x1 - x0 - 24) / n), xb = xa + len; g.lineTo(xa, y + 40); g.lineTo(xa, y); g.lineTo(xb, y); g.lineTo(xb, y + 40); }
        g.lineTo(x1, y + 40); g.stroke(); g.strokeStyle = culo(col); g.lineWidth = 4; g.stroke(); g.restore();
      };
      trace(200, 'GABA singur', 3, 26, C.gaba, b.i < 0 || still ? 1 : 0.5 + 0.5 * s0);
      trace(380, '+ barbituric:\ncanalul stă deschis mai mult', 3, 58, TIO, still ? 1 : s1);
      trace(580, '+ benzodiazepină:\ncanalul se deschide mai des', 7, 22, MID, still ? 1 : s2);
      txt(g, 'la doze mari,\nbarbituricul și propofolul\ndeschid canalul\nși fără GABA', 845, 790, 20, C.cream, { w: 700, maxW: 250, alpha: still ? 1 : Math.max(s1, s3) });
    },
  };
}

/* =================================================== ANESTEZICELE INHALATORII: alveolă → sânge → creier */
export function gas({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still; const n2o = o.mode === 'n2o';
  const col = n2o ? '#9fd3f0' : '#c9f0a8';
  return {
    home: HOME, anchors: [[60, 150], [60, 500], [540, 500], [60, 800]],
    phase: (i) => (n2o
      ? ['antagonist NMDA + căi opioide', 'coeficient 0,47: ultrarapid', 'CAM peste 104%', 'hipoxia de difuzie, vitamina B12']
      : ['GABA-A, glicină, canale K „leak”', 'coeficient 0,65: rapid', 'CAM ~2%', 'hipertermia malignă'])[i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.8);
      const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3);
      // traseul alveolă → sânge → creier
      box(g, 20, 80, 960, 380, b.i === 1);
      txt(g, n2o ? 'protoxidul de azot (N₂O)' : 'sevofluranul', 500, 114, 23, C.hi);
      icon(g, 'bronchi', 140, 280, 1.5);
      txt(g, 'alveola', 140, 400, 20, C.cream, { w: 700 });
      icon(g, 'vessel', 480, 280, 1.5);
      txt(g, 'sângele', 480, 400, 20, C.cream, { w: 700 });
      icon(g, 'brain', 830, 280, 1.5);
      txt(g, 'creierul', 830, 400, 20, C.cream, { w: 700 });
      const u = still ? 1 : Math.max(s0 * 0.4, s1);
      for (let k = 0; k < 7; k++) {
        const uu = still ? (k + 1) / 8 : fr(t * (n2o ? 0.55 : 0.45) + k / 7);
        if (uu > u + 0.1) continue;
        const x = lerp(210, 760, uu); const y = 280 + Math.sin(uu * 7 + k) * 26;
        dot(g, x, y, 13, col, { ow: 3, alpha: clamp(u * 1.4) });
      }
      arr(g, 215, 240, 420, 240, C.cream, 6, 0.8); arr(g, 545, 240, 760, 240, C.cream, 6, 0.8);
      // coeficientul sânge/gaz
      box(g, 20, 480, 460, 280, b.i === 1);
      txt(g, 'coeficient de partiție sânge/gaz', 250, 516, 20, C.hi, { maxW: 430 });
      gauge(g, 60, 560, 380, 44, (n2o ? 0.47 : 0.65) / 2.4, col, n2o ? '0,47' : '0,65', { alpha: 1 });
      gauge(g, 60, 624, 380, 44, 1, 'rgba(255,255,255,.2)', 'halotan 2,4 (referință)', { alpha: 0.7, size: 18 });
      txt(g, 'puțin solubil în sânge → presiunea alveolară\nurcă repede → inducție și trezire rapide', 250, 712, 19, C.cream, { w: 700, maxW: 430 });
      // CAM
      box(g, 510, 480, 470, 280, b.i === 2);
      txt(g, 'CAM (concentrația alveolară minimă)', 745, 516, 20, C.hi, { maxW: 440 });
      gauge(g, 550, 566, 380, 46, n2o ? 1 : 2 / 105, n2o ? '#ff8a8a' : '#ffd36e', n2o ? 'peste 104%' : '~2%', { alpha: 1 });
      txt(g, n2o ? 'nu poate produce singur anestezie chirurgicală:\nse combină cu anestezice volatile' : 'potență medie spre mare · miros plăcut,\nneiritant: inducția inhalatorie la copii', 745, 680, 19, C.cream, { w: 700, maxW: 440 });
      // reacții adverse
      box(g, 20, 790, 960, 120, b.i === 3);
      txt(g, n2o ? 'la oprire: N₂O iese în alveole și diluează O₂ → hipoxie de difuzie (O₂ 100% câteva minute) · oxidează cobaltul vitaminei B12' : 'hipertermia malignă (idiosincrazie genetică) → dantrolen · hipotensiune doză-dependentă · nefrotoxicitate', 500, 850, 20, s3 > 0.4 ? C.hi : C.cream, { w: 700, maxW: 920 });
    },
  };
}

/* =================================================== TIOPENTALUL: redistribuirea */
export function redist({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  const CMP = [['creier', 'brain', 250, 230], ['mușchi', 'muscle', 250, 480], ['grăsime', 'fat', 250, 730]];
  return {
    home: HOME, anchors: [[518, 538], [68, 128], [68, 378], [518, 808]],
    phase: (i) => ['GABA-A, situsul barbituric', 'i.v. → creier în secunde', 'redistribuirea', 'efectele sistemice'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.8);
      const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3);
      // seringa i.v.
      txt(g, 'tiopental i.v.', 270, 96, 21, C.hi);
      // compartimentele
      const lvl = [still ? 0.25 : clamp(s1 - s2 * 0.9), still ? 0.5 : clamp(s2 * 0.8), still ? 0.7 : clamp(s2 * s2)];
      CMP.forEach(([lab, ico, x, y], k) => {
        const on = (b.i === 1 && k === 0) || (b.i === 2 && k > 0);
        box(g, 60, y - 110, 420, 220, on);
        icon(g, ico, 150, y, 1.1);
        txt(g, lab, 150, y + 82, 20, C.cream, { w: 700 });
        gauge(g, 240, y - 24, 210, 48, lvl[k], ['#ffb347', '#e2707a', 'galben'][k], ['concentrație', 'rezervor', 'rezervor lent'][k], { size: 18 });
        txt(g, ['foarte bine perfuzat', 'voluminos, mai puțin perfuzat', 'depozit final'][k], 345, y + 50, 18, C.cream, { w: 700, maxW: 220 });
      });
      for (let k = 0; k < 2; k++) arr(g, 345, 230 + k * 250 + 70, 345, 230 + (k + 1) * 250 - 70, C.cream, 6, still ? 0.9 : s2);
      if (s1 > 0.05 && s2 < 0.3) for (let k = 0; k < 4; k++) { const u = still ? 0.6 : fr(t * 0.8 + k / 4); dot(g, lerp(120, 240, u), lerp(150, 206, u), 11, '#ffb347', { ow: 2, alpha: s1 }); }
      // graficul concentrației cerebrale
      box(g, 510, 80, 470, 420, b.i === 1 || b.i === 2);
      txt(g, 'concentrația în creier', 745, 114, 20, C.hi);
      const u = still ? 1 : (b.i >= 1 ? clamp(0.35 + 0.65 * s2) : 0.35 * s1);
      chart(g, 540, 150, 410, 300, (x) => (x < 0.12 ? x / 0.12 : Math.exp(-(x - 0.12) * 3.4)) * 1.6 - 0.8, u, { ink: '#8a3b12', base: -0.8 });
      txt(g, 'sub 30 s: inconștiență', 745, 470, 19, C.cream, { w: 700, maxW: 440 });
      box(g, 510, 530, 470, 240, b.i === 0);
      txt(g, 'mecanism', 745, 566, 20, C.hi);
      ['modulator alosteric pozitiv GABA-A', 'situsul barbituric: durata deschiderii ↑', 'doze mari: deschide canalul fără GABA'].forEach((s, k) => txt(g, s, 745, 614 + k * 50, 19, C.cream, { w: 700, maxW: 440, alpha: still ? 1 : clamp(s0 * 3 - k) }));
      box(g, 510, 800, 470, 110, b.i === 3);
      txt(g, 'neuroprotecție · deprimare miocardică\nvenodilatație · apnee de inducție', 745, 856, 19, s3 > 0.4 ? C.hi : C.cream, { w: 700, maxW: 440 });
      txt(g, 'trezirea NU e prin metabolizare (lentă, hepatică),\nci prin redistribuire', 270, 886, 20, still || s2 > 0.5 ? C.hi : C.cream, { w: 700, maxW: 440 });
    },
  };
}

/* =================================================== PARKINSON: substanța neagră și balanța dopamină / acetilcolină */
export function nigra({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  return {
    home: HOME, anchors: [[28, 88], [104, 620], [598, 88], [598, 578]],
    phase: (i) => ['mor neuronii din pars compacta', 'dopamina scade în striat', 'interneuronii colinergici scapă de frână', 'simptomele'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.8);
      const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3);
      // secțiune de creier: striatul sus, substanța neagră jos
      box(g, 20, 80, 540, 700, b.i === 0 || b.i === 1);
      txt(g, 'de la substanța neagră la striat', 290, 114, 22, C.hi);
      paint(g, blob(290, 300, 180, 120, 0, 0, 0.06, 14, 3), CREIER, '#d98ea5', '#ffe0ea', bb(290, 300, 180, 120), OUT, 6);
      txt(g, 'striatul', 290, 300, 24, INK, { stroke: false });
      txt(g, 'interneuroni colinergici', 290, 350, 19, INK, { stroke: false, w: 700, maxW: 420 });
      paint(g, blob(290, 620, 170, 70, 0, 0, 0.05, 12, 7), '#2E2E2E', null, null, bb(290, 620, 170, 70), OUT, 6);
      txt(g, 'substanța neagră\npars compacta', 290, 620, 20, '#ffe9c9', { stroke: false });
      // neuronii dopaminergici: unii mor
      for (let k = 0; k < 6; k++) {
        const x = 200 + k * 36; const dead = still ? k < 4 : s0 > (k + 1) / 7;
        dot(g, x, 578, 14, dead ? '#6d6178' : DA, { ow: 3 });
        if (dead) cross(g, x, 578, 11, C.key, 0.9);
      }
      // axonii spre striat: se subțiază
      const flow = still ? 0.25 : 1 - 0.75 * s1;
      g.save(); g.globalAlpha = 0.9; g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 10 + 16 * flow; g.beginPath(); g.moveTo(290, 570); g.lineTo(290, 400); g.stroke(); g.strokeStyle = culo(DA); g.lineWidth = 4 + 14 * flow; g.stroke(); g.restore();
      const nd = Math.round(6 * flow); for (let k = 0; k < nd; k++) { const u = still ? (k + 0.5) / Math.max(1, nd) : fr(t * 0.4 + k / Math.max(1, nd)); dot(g, 290, lerp(560, 410, u), 10, DA, { ow: 2 }); }
      txt(g, 'dopamina = frâna', 430, 500, 19, DA, { w: 700, maxW: 230 });
      // balanța dopamină / acetilcolină
      box(g, 590, 80, 390, 460, b.i === 2);
      txt(g, 'echilibrul din striat', 785, 114, 21, C.hi, { maxW: 360 });
      const tilt = still ? 0.9 : clamp(Math.max(s1 * 0.5, s2));
      g.save(); g.translate(785, 300); g.rotate(tilt * 0.3);
      g.strokeStyle = OUT; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(-125, 0); g.lineTo(125, 0); g.stroke();
      g.strokeStyle = culo('#efe3cf'); g.lineWidth = 7; g.stroke();
      pill(g, -100, -48, 160, 56, DA, 'dopamină ↓', { size: 19 });
      pill(g, 100, -48, 160, 56, ACH, 'acetilcolină ↑', { size: 19 });
      g.restore();
      g.save(); g.strokeStyle = OUT; g.lineWidth = 12; g.beginPath(); g.moveTo(785, 300); g.lineTo(785, 420); g.stroke(); g.restore();
      txt(g, 'scopul terapiei: refacerea echilibrului', 785, 480, 19, C.cream, { w: 700, maxW: 360 });
      // simptomele
      box(g, 590, 570, 390, 340, b.i === 3);
      txt(g, 'simptomele', 785, 606, 21, C.hi);
      ['bradikinezie', 'rigiditate musculară', 'tremor de repaus', 'instabilitate posturală'].forEach((s, k) => pill(g, 785, 664 + k * 62, 330, 52, s3 > (k + 1) / 5 || still ? '#ffd36e' : '#6d6178', s, { size: 20 }));
    },
  };
}

/* =================================================== LEVODOPA: bariera hemato-encefalică și cele 3 enzime */
export function ldopa({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  const BX = 470;
  return {
    home: HOME, anchors: [[38, 148], [48, 392], [38, 478], [38, 808], [BX + 38, 808]],
    phase: (i) => ['dopamina nu trece bariera', 'L-dopa trece și se decarboxilează', 'carbidopa, în periferie', 'inhibitorii de COMT', 'inhibitorii de MAO-B'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 5, 0.75);
      const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3), s4 = S(4);
      // semnul de blocare: linie de la medicament spre enzimă, terminată cu o bară
      const inh = (pts, a) => {
        if (a <= 0.01) return; const [ex, ey] = pts[pts.length - 1];
        g.save(); g.globalAlpha = clamp(a); g.lineCap = 'butt'; g.lineJoin = 'round'; g.strokeStyle = culo(MED); g.lineWidth = 6;
        g.beginPath(); pts.forEach((p, k) => (k ? g.lineTo(...p) : g.moveTo(...p))); g.stroke();
        g.lineWidth = 8; g.beginPath(); g.moveTo(ex, ey - 22); g.lineTo(ex, ey + 22); g.stroke(); g.restore();
      };
      // bariera
      g.save(); g.fillStyle = 'rgba(0,183,255,.12)'; g.fillRect(BX, 60, W - BX - 20, 850); g.restore();
      for (let y = 60; y < 910; y += 46) { const p = new Path2D(); p.roundRect(BX - 16, y, 32, 38, 10); paint(g, p, '#cfe0ef', '#9fb6c9', null, [BX - 16, y, 32, 38], OUT, 4); }
      txt(g, 'bariera hemato-encefalică', BX + 175, 100, 19, C.hi, { maxW: 300 });
      txt(g, 'periferia (sângele)', 230, 100, 21, C.cream, { w: 700 });
      txt(g, 'creierul', 900, 100, 21, C.cream, { w: 700 });
      // dopamina care nu trece
      box(g, 30, 140, 410, 200, b.i === 0);
      pill(g, 150, 220, 180, 56, DA, 'dopamină', { size: 21 });
      const q = mix([240, 220], [BX - 40, 220], ease(clamp(s0 * 1.4)));
      dot(g, q[0], q[1], 16, DA, { ow: 3, alpha: s0 > 0.02 ? 1 : 0 });
      if (s0 > 0.7) cross(g, BX - 10, 220, 20, C.key, (s0 - 0.7) * 3);
      txt(g, 'nu traversează bariera', 235, 300, 19, C.cream, { w: 700, maxW: 380 });
      // L-dopa trece
      pill(g, 150, 420, 180, 56, '#ffd36e', 'L-dopa', { size: 21 });
      const q2 = mix([240, 420], [BX + 90, 420], ease(clamp(s1)));
      if (s1 > 0.02) dot(g, q2[0], q2[1], 16, '#ffd36e', { ow: 3 });
      txt(g, 'transport activ', BX - 90, 386, 18, C.hi, { w: 700, maxW: 200 });
      // în creier: DOPA-decarboxilaza → dopamină
      box(g, BX + 30, 350, 470, 220, b.i === 1);
      pill(g, BX + 265, 420, 300, 50, C.enz, 'DOPA-decarboxilază', { size: 19 });
      arr(g, BX + 265, 448, BX + 265, 492, C.cream, 6, s1);
      pill(g, BX + 265, 522, 220, 52, DA, 'dopamină', { size: 21, alpha: s1, glow: s1 > 0.8 ? 1 : 0 });
      // periferia: conversia prematură + carbidopa
      box(g, 30, 470, 410, 300, b.i === 2);
      txt(g, 'în periferie', 235, 506, 20, C.hi);
      pill(g, 150, 560, 230, 48, C.enz, 'DOPA-decarboxilază', { size: 17 });
      if (s2 > 0.3) { pill(g, 330, 620, 170, 48, MED, 'carbidopa', { size: 19, alpha: clamp((s2 - 0.3) * 2) }); inh([[330, 596], [330, 560], [276, 560]], (s2 - 0.3) * 2); }
      txt(g, 'altfel: greață, hipotensiune, tahicardie,\niar creierul rămâne fără medicament', 235, 704, 19, C.cream, { w: 700, maxW: 380, alpha: still ? 1 : clamp(s2 * 1.5) });
      // COMT, în periferie și în creier
      const enzInh = (x0, y, w, enz, med, u) => {
        pill(g, x0 + 80, y, 124, 48, C.enz, enz, { size: 20 });
        pill(g, x0 + w - 112, y, 196, 48, MED, med, { size: 17, alpha: u });
        inh([[x0 + w - 212, y], [x0 + 152, y]], u);
      };
      box(g, 30, 800, 410, 110, b.i === 3);
      enzInh(30, 856, 410, 'COMT', 'entacaponă, tolcaponă', s3);
      box(g, BX + 30, 676, 470, 104, b.i === 3);
      enzInh(BX + 30, 728, 470, 'COMT', 'entacaponă, tolcaponă', s3);
      // MAO-B, în creier
      box(g, BX + 30, 800, 470, 110, b.i === 4);
      enzInh(BX + 30, 856, 470, 'MAO-B', 'selegilină, rasagilină', s4);
      txt(g, 'dopamina din creier ține mai mult', BX + 265, 624, 19, C.cream, { w: 700, maxW: 440, alpha: still ? 1 : Math.max(s3, s4) });
    },
  };
}

/* =================================================== ALZHEIMER: atrofia, deficitul colinergic, excitotoxicitatea */
export function alz({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  return {
    home: HOME, anchors: [[28, 88], [216, 620], [548, 88], [28, 738]],
    phase: (i) => ['atrofie, plăci, tau', 'deficitul de acetilcolină', 'excitotoxicitatea glutamatergică', 'cele 2 ținte'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.8);
      const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3);
      // cortexul atrofiat
      box(g, 20, 80, 500, 620, b.i === 0 || b.i === 1);
      txt(g, 'cortexul în boala Alzheimer', 270, 114, 22, C.hi, { maxW: 460 });
      const atr = still ? 1 : s0;
      g.save(); g.translate(270, 352);
      const br = blob(0, 0, 200 - 18 * atr, 150 - 14 * atr, 0, 0, 0.1, 16, 3);
      paint(g, br, CREIER, '#d98ea5', '#ffe0ea', [-200, -150, 400, 300], OUT, 6);
      g.strokeStyle = 'rgba(0,0,0,.65)'; g.lineWidth = 4 + 7 * atr;
      for (const [x0, y0, x1, y1] of [[-120, -50, -40, 20], [-20, -90, 30, -10], [70, -40, 130, 40], [-70, 50, 20, 100]]) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, y0 - 30, x1, y1); g.stroke(); }
      g.restore();
      txt(g, 'atrofie corticală difuză', 270, 150, 18, C.cream, { w: 700, maxW: 460 });
      // plăcile și tau
      for (let k = 0; k < 7; k++) { const a = still ? 1 : clamp(s0 * 2 - k / 7); dot(g, 130 + ((k * 61) % 290), 272 + ((k * 97) % 160), 11, 'alb', { ow: 3, alpha: a }); }
      txt(g, 'plăci de beta-amiloid · proteină tau hiperfosforilată', 270, 178, 18, 'alb', { w: 700, maxW: 460, alpha: still ? 1 : s0 });
      // nucleul bazal Meynert → cortex
      const ach = still ? 0.25 : 1 - 0.75 * s1;
      dot(g, 270, 620, 20, s1 > 0.3 ? '#6d6178' : ACH, { ow: 4 });
      txt(g, 'nucleul bazal Meynert', 270, 666, 19, C.cream, { w: 700, maxW: 460 });
      g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 8 + 12 * ach; g.beginPath(); g.moveTo(270, 600); g.lineTo(270, 494); g.stroke(); g.strokeStyle = culo(ACH); g.lineWidth = 3 + 10 * ach; g.stroke(); g.restore();
      if (s1 > 0.4) cross(g, 270, 600, 18, C.key, clamp((s1 - 0.4) * 2));
      // excitotoxicitatea
      box(g, 540, 80, 440, 620, b.i === 2);
      txt(g, 'hiperactivitatea glutamatergică', 760, 114, 21, C.hi, { maxW: 400 });
      membrane(g, 580, 940, 330, { h: 44 });
      g.save(); g.fillStyle = M.post; g.fillRect(580, 352, 360, 320); g.restore();
      channel(g, 760, 330, still ? 0.8 : 0.3 + 0.6 * s2, C.rec, { s: 0.8 });
      txt(g, 'NMDA', 852, 284, 20, OUT, { stroke: false });
      for (let k = 0; k < 6; k++) { const u = still ? 0.2 + k * 0.12 : fr(t * 0.45 + k / 6); dot(g, 640 + ((k * 53) % 240), lerp(180, 300, u * 0.4), 10, GLU, { ow: 2, alpha: still ? 1 : clamp(s2 * 1.4) }); }
      txt(g, 'glutamat în exces', 760, 170, 19, GLU, { w: 700, maxW: 400 });
      const ca = still ? 1 : s2;
      for (let k = 0; k < 7; k++) { const u = still ? (k + 1) / 8 : fr(t * 0.7 + k / 7); dot(g, 760 + (k % 3 - 1) * 9, lerp(340, 620, u), 12, M.ca, { ow: 2, alpha: ca }); }
      txt(g, 'Ca²⁺ intră\ncontinuu', 868, 480, 20, C.ca, { w: 700, maxW: 400, alpha: ca });
      txt(g, 'apoptoză neuronală (excitotoxicitate)', 760, 640, 20, ca > 0.5 ? C.key : C.cream, { w: 700, maxW: 400 });
      // cele 2 ținte
      box(g, 20, 730, 960, 180, b.i === 3);
      txt(g, 'cele 2 ținte terapeutice', 500, 766, 21, C.hi);
      pill(g, 280, 840, 420, 60, s3 > 0.3 || still ? ACH : '#6d6178', 'anticolinesterazice: ACh ↑', { size: 21 });
      pill(g, 730, 840, 420, 60, s3 > 0.6 || still ? MED : '#6d6178', 'memantină: blochează NMDA', { size: 21 });
    },
  };
}

/* =================================================== SINAPSA COLINERGICĂ: AChE și anticolinesterazicele */
export function achsyn({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  const ENZ = [790, 500];
  return {
    home: HOME, anchors: [[ENZ[0] - 84, ENZ[1] - 34], [CLEFT[0][0] - 60, 536], [ENZ[0] + 92, ENZ[1] + 60]],
    phase: (i) => ['normal', 'în Alzheimer', 'AChE blocată'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 3, 0.75);
      const s0 = S(0), s1 = S(1), s2 = S(2);
      postcell(g, 0); terminal(g, 0);
      txt(g, 'terminația colinergică', 840, 128, 20, C.cream, { w: 700 });
      txt(g, 'celula postsinaptică', 500, 900, 21, OUT, { stroke: false });
      RECX.forEach((x, k) => receptor(g, x, 612, C.rec, '', { s: 0.75 }));
      txt(g, 'receptori nicotinici și muscarinici', 500, 700, 20, OUT, { stroke: false });
      [[330, 300], [450, 245], [575, 300]].forEach(([x, y]) => vesicle(g, x, y, 1, ACH));
      
      // enzima din fantă
      ell(g, ENZ[0], ENZ[1], 60, 44, C.enz, { ow: 5 });
      txt(g, 'AChE', ENZ[0], ENZ[1], 22, INK, { stroke: false });
      txt(g, 'acetilcolinesteraza\ndin fanta sinaptică', 895, 416, 18, C.cream, { w: 700, maxW: 200 });
      // acetilcolina în fantă: puțină la punctul 2, multă la punctul 3
      const amount = still ? 1 : (b.i === 1 ? 0.3 * (1 - s1 * 0.6) : b.i === 2 ? 0.3 + 0.7 * s2 : 1 - 0.3 * s0);
      const n = Math.max(2, Math.round(14 * amount));
      for (let k = 0; k < n; k++) {
        const p = CLEFT[k % 16]; let q = p;
        const kill = b.i === 0 && !still ? ease(clamp(s0 - (k % 4) * 0.12)) : 0;
        if (kill > 0 && k % 3 === 0) q = mix(p, ENZ, kill);
        dot(g, q[0], q[1], 10, ACH, { ow: 2 });
      }
      if (b.i === 0 && s0 > 0.6) { dot(g, ENZ[0] - 20, ENZ[1] + 54, 8, '#cfe8d8', { ow: 2 }); dot(g, ENZ[0] + 22, ENZ[1] + 54, 8, '#cfe8d8', { ow: 2 }); txt(g, 'colină + acetat', ENZ[0] + 10, ENZ[1] + 92, 18, C.cream, { w: 700 }); }
      // deficitul
      if (b.i === 1 || (still && o.state === 'deficit')) { txt(g, 'neuronii colinergici degenerează:\nmai puțină acetilcolină eliberată', 250, 470, 20, '#ffb3ab', { w: 700, maxW: 330 }); }
      // inhibitorul
      if (s2 > 0.01) {
        const p = mix([110, 250], [ENZ[0] + 26, ENZ[1] + 36], ease(s2));
        g.save(); g.translate(p[0], p[1]); const q = new Path2D(); q.roundRect(-16, -14, 32, 28, 7); paint(g, q, MED, null, null, [-16, -14, 32, 28], OUT, 4); g.restore();
        txt(g, 'donepezil\nrivastigmină\ngalantamină', 110, 180, 20, MED, { w: 700, maxW: 200, alpha: s2 });
        cross(g, ENZ[0] + 46, ENZ[1] - 34, 15, C.key, clamp(s2 * 1.4));
      }
      if (s2 > 0.5) txt(g, 'acetilcolina rămâne mai mult în fantă:\ntimp de contact crescut pe receptori', 250, 480, 20, '#b8f5cf', { w: 700, maxW: 330, alpha: clamp((s2 - 0.5) * 2) });
    },
  };
}

/* =================================================== RECEPTORUL NMDA: ketamina (mode 'ket') / memantina (mode 'mem') */
export function nmdar({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still; const mem = o.mode === 'mem';
  const MY = 420, CX = 420;
  return {
    home: HOME, anchors: [mem ? [52, 230] : [CX + 170, MY - 152], [CX + 82, MY + 66], [708, 98], [708, 518]],
    phase: (i) => (mem
      ? ['scurgere cronică de glutamat', 'memantina blochează canalul', 'indicațiile', 'reacțiile adverse']
      : ['receptorul NMDA', 'ketamina: antagonist necompetitiv', 'anestezia disociativă', 'reacțiile psihomimetice'])[i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.78);
      const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3);
      g.save(); g.fillStyle = M.post; g.fillRect(0, MY, 680, H - MY); g.restore();
      membrane(g, -10, 680, MY, { h: 56 });
      txt(g, mem ? 'fanta sinaptică: glutamat în exces' : 'fanta sinaptică', 240, 120, 21, C.cream, { w: 700, maxW: 420 });
      txt(g, 'neuronul postsinaptic', 240, 880, 21, OUT, { stroke: false });
      // canalul NMDA
      const blocked = s1;
      channel(g, CX, MY, clamp((mem ? 0.35 + 0.5 * s0 : 0.85 * s0) * (1 - 0.8 * blocked)), C.rec, { s: 1.05 });
      txt(g, 'receptorul NMDA\nionotrop, excitator', CX + 170, MY - 92, 19, C.cream, { w: 700, maxW: 220 });
      // glutamatul
      const nG = mem ? Math.round(4 + 4 * s0) : Math.round(8 * s0);
      for (let k = 0; k < nG; k++) { const p = CLEFT[k % 16]; dot(g, lerp(260, 600, (p[0] - 300) / 420), 180 + (p[1] - 452) * 0.5, 10, GLU, { ow: 2 }); }
      txt(g, 'glutamat', 120, 230, 20, GLU);
      if (mem) txt(g, 'nivel bazal crescut, permanent', 240, 300, 19, GLU, { w: 700, maxW: 400, alpha: s0 });
      // ionii care intră
      const flux = clamp((mem ? 0.5 + 0.5 * s0 : s0) * (1 - blocked));
      if (flux > 0.05) for (let k = 0; k < 5; k++) { const u = still ? 0.3 : fr(t * 0.7 + k / 5); dot(g, CX + (k - 2) * 8, lerp(MY - 120, MY + 260, u), 12, k % 2 ? M.ca : M.na, { ow: 2, alpha: flux }); }
      txt(g, mem ? 'Ca²⁺' : 'Ca²⁺ și Na⁺', CX - 160, MY + 80, 20, C.ca, { w: 700 });
      if (mem) txt(g, flux > 0.5 ? 'calciul intră continuu → apoptoză' : 'influxul toxic de calciu e oprit', 240, MY + 220, 20, flux > 0.5 ? C.key : '#b8f5cf', { w: 700, maxW: 420 });
      else txt(g, flux > 0.5 ? 'transmisie excitatorie masivă' : 'transmisia excitatorie e blocată', 240, MY + 220, 20, flux > 0.5 ? C.cream : '#b8f5cf', { w: 700, maxW: 420 });
      // blocantul intră în canal
      if (s1 > 0.01) {
        const p = mix([120, MY + 360], [CX, MY + 10], ease(s1));
        g.save(); g.translate(p[0], p[1]); const q = new Path2D(); q.roundRect(-17, -15, 34, 30, 8); paint(g, q, MED, null, null, [-17, -15, 34, 30], OUT, 4); g.restore();
        txt(g, mem ? 'memantină' : 'ketamină', p[0] - 10, p[1] + 84, 20, MED, { w: 700 });
        txt(g, mem ? 'antagonist necompetitiv, dependent de voltaj:\nse leagă în interiorul canalului' : 'antagonist necompetitiv:\nblochează canalul', 240, 716, 19, C.cream, { w: 700, maxW: 420, alpha: s1 });
      }
      // dreapta: cele două panouri clinice
      box(g, 700, 90, 280, 380, b.i === 2);
      txt(g, mem ? 'indicații' : 'clinic', 840, 126, 21, C.hi);
      (mem ? ['forme moderate → severe', 'asociere fixă cu donepezil', 'bine tolerată la vârstnic'] : ['pacient treaz, dar deconectat', 'analgezie puternică', 'reflexe laringiene păstrate', 'stabilitate hemodinamică'])
        .forEach((s, k) => txt(g, s, 840, 184 + k * 62, 19, s2 > (k + 1) / 6 || still ? C.cream : '#8d8277', { w: 700, maxW: 250 }));
      if (!mem) { icon(g, 'heart', 840, 420, 0.8, { alpha: s2 }); }
      box(g, 700, 510, 280, 400, b.i === 3);
      txt(g, 'reacții adverse', 840, 546, 21, C.hi);
      (mem ? ['vertij, cefalee', 'confuzie tranzitorie', 'constipație', 'hipertensiune arterială'] : ['halucinații, delir', 'agitație, coșmaruri', 'mai ales adulți tineri', 'prevenție: midazolam'])
        .forEach((s, k) => txt(g, s, 840, 606 + k * 62, 19, s3 > (k + 1) / 6 || still ? C.cream : '#8d8277', { w: 700, maxW: 250 }));
      if (!mem && (s3 > 0.6 || still)) pill(g, 840, 870, 250, 52, MID, 'premedicație', { size: 20 });
    },
  };
}
