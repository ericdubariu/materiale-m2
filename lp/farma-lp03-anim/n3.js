// Scenele specifice Farmacologie M2 · LP 3: antipsihotice (cele 4 căi dopaminergice, 5-HT2A, simptomele
// extrapiramidale, sindromul neuroleptic malign, sindromul metabolic) și antiepileptice (dezechilibrul
// excitație/inhibiție, tipurile de crize, mecanismele, inducția enzimatică, sarcina).
import { W, H, HOME, C, OUT, clamp, lerp, ease, bg, panel, P, txt, pill, dot, ell, arr, cross, check, channel, membrane, icon, chart, paint, blob, bb } from './fk.js';
import { M, terminal, postcell, vesicle, RECX, CLEFT } from './sm.js';

const fr = (x) => x - Math.floor(x);
const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const DA = '#ff6b9a';            // dopamina
const SER = '#9be15d';           // serotonina
const GLU = '#f2c14e';           // glutamatul
const GABA = '#7fe8ff';          // GABA
const BLK = '#c57bff';           // medicamentul care blochează

function box(g, x, y, w, h, on, o = {}) {
  panel(g, x, y, w, h, { fill: on ? 'rgba(255,207,133,.14)' : (o.fill || 'rgba(255,236,200,.06)'), stroke: on ? C.hi : 'rgba(255,225,180,.2)', lw: on ? 5 : 3, r: o.r || 20, alpha: o.alpha });
}
function gauge(g, x, y, w, h, u, col, lab, o = {}) {
  const p = new Path2D(); p.roundRect(x, y, w, h, h / 2);
  g.save(); if (o.alpha !== undefined) g.globalAlpha = clamp(o.alpha); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(p); g.strokeStyle = OUT; g.lineWidth = 4; g.stroke(p);
  g.save(); g.clip(p); g.fillStyle = col; g.fillRect(x, y, w * clamp(u), h); g.restore();
  g.restore();
  if (lab) txt(g, lab, x + w / 2, y + h / 2, o.size || 20, o.lc || C.cream, { alpha: o.alpha, maxW: w - 12 });
}
// creierul văzut din profil, ca fundal pentru căile dopaminergice
function brain(g, a = 1) {
  g.save(); g.globalAlpha = a;
  paint(g, blob(470, 420, 330, 250, 0, 0, 0.05, 16, 5), '#3a2b46', '#2a1e33', null, bb(470, 420, 330, 250), OUT, 6);
  g.restore();
}

/* =================================================== CELE 4 CĂI DOPAMINERGICE */
export function paths({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  // [de, la, eticheta de, eticheta la, culoare, textul efectului]
  const PA = [
    { a: [360, 520], b: [215, 470], n: 'mezolimbică', f: 'VTA → nucleul accumbens', e: 'blocarea D2 → scad simptomele pozitive', col: '#ff6b9a', lo: [0, -34] },
    { a: [360, 520], b: [205, 310], n: 'mezocorticală', f: 'VTA → cortexul prefrontal', e: 'blocarea D2 → se agravează simptomele negative', col: '#ffb347', lo: [0, -34] },
    { a: [430, 600], b: [560, 400], n: 'nigrostriatală', f: 'substanța neagră → striat', e: 'blocarea D2 → simptome extrapiramidale', col: '#9be15d', lo: [0, -34] },
    { a: [470, 640], b: [600, 740], n: 'tubero-infundibulară', f: 'hipotalamus → hipofiză', e: 'blocarea D2 → prolactina crește', col: '#7fe8ff', lo: [100, -44] },
  ];
  return {
    home: HOME, anchors: [[120, 520], [120, 250], [700, 330], [700, 800]],
    phase: (i) => PA[i] ? `calea ${PA[i].n}` : '',
    draw(g, t, b) {
      bg(g); brain(g, 0.95);
      txt(g, 'dopamina: patru căi, patru efecte', 470, 124, 22, C.hi, { maxW: 600 });
      PA.forEach((p, k) => {
        const on = b.i === k; const a = b.i < 0 || on || still ? 1 : 0.3;
        g.save(); g.globalAlpha = a; g.lineCap = 'round';
        g.strokeStyle = OUT; g.lineWidth = 16; g.beginPath(); g.moveTo(p.a[0], p.a[1]); g.lineTo(p.b[0], p.b[1]); g.stroke();
        g.strokeStyle = p.col; g.lineWidth = 9; g.stroke(); g.restore();
        // dopamina care circulă pe cale
        const n = 3; for (let j = 0; j < n; j++) { const u = still ? (j + 0.5) / n : fr(t * 0.5 + j / n); const q = mix(p.a, p.b, u); dot(g, q[0], q[1], 9, p.col, { ow: 2, alpha: a }); }
        dot(g, p.b[0], p.b[1], 15, p.col, { ow: 4, alpha: a });
        txt(g, p.n, p.b[0] + p.lo[0], p.b[1] + p.lo[1], 19, p.col, { w: 700, maxW: 260, alpha: a });
      });
      dot(g, 360, 520, 17, '#efe3cf', { ow: 4 }); txt(g, 'VTA', 318, 548, 18, C.cream, { maxW: 110 });
      dot(g, 430, 600, 15, '#efe3cf', { ow: 4 }); txt(g, 'substanța\nneagră', 404, 664, 17, C.cream, { maxW: 150 });
      dot(g, 470, 640, 13, '#efe3cf', { ow: 4 }); txt(g, 'hipotalamus', 553, 616, 17, C.cream, { maxW: 160 });
      // panoul cu efectul blocării D2 pe calea activă
      const p = PA[b.i];
      box(g, 20, 790, 960, 120, b.i >= 0);
      txt(g, p ? `${p.f} · ${p.e}` : 'antipsihoticele blochează receptorii D2 pe toate cele patru căi deodată', 500, 850, 21, p ? C.hi : C.cream, { w: 700, maxW: 900 });
    },
  };
}

/* =================================================== 5-HT2A: DE CE ATIPICELE RIDICĂ DOPAMINA ÎN CORTEX */
export function serot({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  const NS = [250, 330], ND = [250, 640], CX = [760, 480];
  return {
    home: HOME, anchors: [[110, 250], [110, 560], [620, 250], [556, 790]],
    phase: (i) => ['serotonina frânează neuronul dopaminergic', 'atipicul blochează 5-HT2A', 'dopamina crește în cortexul prefrontal', 'aripiprazolul: agonist parțial'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.78);
      const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3);
      txt(g, 'calea mezocorticală', 470, 120, 21, C.hi, { maxW: 500 });
      // neuronul serotoninergic (sus) → frânează neuronul dopaminergic (jos)
      paint(g, blob(NS[0], NS[1], 95, 70, 0, 0, 0.05, 12, 2), '#cfe8d8', '#9ec4ae', '#f0fff6', bb(NS[0], NS[1], 95, 70), OUT, 5);
      txt(g, 'neuron\nserotoninergic', NS[0], NS[1], 18, '#17321f', { stroke: false });
      paint(g, blob(ND[0], ND[1], 95, 70, 0, 0, 0.05, 12, 6), '#f2b6c6', '#d98ea5', '#ffe0ea', bb(ND[0], ND[1], 95, 70), OUT, 5);
      txt(g, 'neuron\ndopaminergic', ND[0], ND[1], 18, '#3a0e1c', { stroke: false });
      // săgeata inhibitoare, care se stinge când se blochează receptorul
      const inh = still ? 0.15 : 1 - 0.85 * s1;
      g.save(); g.globalAlpha = 0.5 + 0.5 * inh; g.strokeStyle = OUT; g.lineWidth = 13; g.beginPath(); g.moveTo(NS[0], NS[1] + 76); g.lineTo(ND[0], ND[1] - 76); g.stroke();
      g.strokeStyle = SER; g.lineWidth = 7; g.stroke();
      g.lineWidth = 11; g.strokeStyle = OUT; g.beginPath(); g.moveTo(ND[0] - 44, ND[1] - 78); g.lineTo(ND[0] + 44, ND[1] - 78); g.stroke(); g.restore();
      // receptorul 5-HT2A pe neuronul dopaminergic
      dot(g, ND[0] + 78, ND[1] - 110, 19, s1 > 0.4 ? BLK : SER, { ow: 4 });
      txt(g, 'receptor 5-HT2A', ND[0] + 198, ND[1] - 110, 19, s1 > 0.4 ? BLK : SER, { w: 700, maxW: 250 });
      if (s1 > 0.02) { const q = mix([120, 880], [ND[0] + 78, ND[1] - 110], ease(s1)); dot(g, q[0], q[1], 15, BLK, { ow: 3 }); txt(g, 'antipsihotic atipic', q[0] + 132, q[1] - 44, 18, BLK, { w: 700, maxW: 260 }); }
      if (s1 > 0.6) cross(g, NS[0], NS[1] + 160, 20, C.key, (s1 - 0.6) * 2.5);
      // cortexul prefrontal: dopamina care ajunge
      box(g, 600, 300, 370, 360, b.i === 2);
      txt(g, 'cortexul prefrontal', CX[0], 340, 21, C.hi, { maxW: 330 });
      const nd = still ? 7 : Math.round(2 + 6 * s2);
      for (let k = 0; k < nd; k++) dot(g, 660 + (k % 4) * 62, 420 + Math.floor(k / 4) * 62, 13, DA, { ow: 3 });
      txt(g, s2 > 0.5 ? 'dopamina crește → scad simptomele negative' : 'puțină dopamină → simptome negative', CX[0], 600, 19, s2 > 0.5 ? '#b8f5cf' : C.cream, { w: 700, maxW: 330 });
      // săgeata de la neuronul dopaminergic spre cortex
      const fl = still ? 1 : s2;
      if (fl > 0.05) for (let k = 0; k < 4; k++) { const u = still ? (k + 0.5) / 4 : fr(t * 0.55 + k / 4); const q = mix([ND[0] + 90, ND[1] - 20], [640, 470], u); dot(g, q[0], q[1], 10, DA, { ow: 2, alpha: fl }); }
      // aripiprazolul
      box(g, 600, 700, 370, 200, b.i === 3);
      txt(g, 'aripiprazolul · stabilizator dopaminergic', CX[0], 744, 19, s3 > 0.3 ? C.hi : C.cream, { w: 700, maxW: 330 });
      txt(g, 'agonist parțial D2 și 5-HT1A\nantagonist 5-HT2A\nscade dopamina când e prea multă,\no urcă atunci când e prea puțină', CX[0], 830, 18, C.cream, { alpha: still ? 1 : 0.4 + 0.6 * s3, maxW: 330 });
    },
  };
}

/* =================================================== SIMPTOMELE EXTRAPIRAMIDALE ÎN TIMP */
export function eps() {
  const SEG = [
    { t: 'ore – zile', n: 'Distonia', d: 'spasme musculare: limbă, față, gât, spate\ncrize oculogire (ochii în sus și în afară)', col: '#ffd36e' },
    { t: 'zile – 1 lună', n: 'Acatizia și pseudoparkinsonismul', d: 'acatizie: agitație, nevoia imperioasă de a mișca membrele\npseudoparkinsonism: rigiditate, față „de mască”, bradikinezie, tremor', col: '#ffb347' },
    { t: 'luni – ani', n: 'Diskinezia tardivă', d: 'mișcări involuntare, ritmice, constante, periorale\npoate fi ireversibilă → se oprește medicația la primul semn', col: '#ff8a8a' },
    { t: 'zile – săptămâni', n: 'Sindromul neuroleptic malign', d: 'confuzie, comă, agitație, rigiditate, convulsii, hipertermie\ncel mai periculos: poate duce la rabdomioliză', col: '#ff6b6b' },
  ];
  return {
    home: HOME, anchors: [[72, 220], [72, 392], [72, 564], [72, 736]],
    draw(g, t, b) {
      bg(g);
      txt(g, 'simptomele extrapiramidale: contează cât de departe ești de prima doză', 500, 120, 21, C.hi, { maxW: 900 });
      // axa timpului
      g.save(); g.strokeStyle = OUT; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(60, 180); g.lineTo(940, 180); g.stroke();
      g.strokeStyle = '#efe3cf'; g.lineWidth = 6; g.stroke(); g.restore();
      txt(g, 'prima doză', 100, 152, 17, C.cream, { maxW: 150 });
      SEG.forEach((s, k) => {
        const on = b.i === k; const a = b.i < 0 || on ? 1 : 0.45;
        const y = 220 + k * 172;
        box(g, 40, y - 40, 920, 150, on);
        dot(g, 100 + k * 270, 180, 15, s.col, { ow: 4, alpha: a });
        pill(g, 245, y, 220, 48, s.col, s.t, { size: 19, alpha: a });
        txt(g, s.n, 530, y, 23, on ? C.hi : C.cream, { w: 800, maxW: 300, alpha: a });
        txt(g, s.d, 500, y + 62, 18, C.cream, { maxW: 880, alpha: a });
      });
    },
  };
}

/* =================================================== NMS vs SINDROMUL SEROTONINERGIC */
export function nmsdd() {
  const R = [
    ['confuzie, agitație', 'da', 'da'],
    ['rigiditate musculară', 'da', 'da'],
    ['convulsii, hipertermie', 'da', 'da'],
    ['reflexele', 'hiporeflexie', 'hiperreflexie'],
    ['pupilele', 'normale', 'midriază'],
    ['ce îl declanșează', 'antipsihotice (blocarea D2)', 'antidepresive (ISRS)'],
    ['tratamentul', 'dantrolen (+ bromocriptină)', 'nespecificat în LP'],
  ];
  return {
    home: HOME, anchors: [[70, 180], [70, 520], [70, 790]],
    draw(g, t, b) {
      bg(g);
      txt(g, 'două sindroame care arată aproape la fel', 500, 118, 21, C.hi, { maxW: 820 });
      pill(g, 480, 182, 320, 56, '#ff8a8a', 'sindrom neuroleptic malign', { size: 19 });
      pill(g, 820, 182, 300, 56, '#c57bff', 'sindrom serotoninergic', { size: 19 });
      R.forEach((r, k) => {
        const y = 250 + k * 86; const dif = k >= 3;
        const on = (b.i === 0 && k < 3) || (b.i === 1 && (k === 3 || k === 4)) || (b.i === 2 && k === 6);
        box(g, 40, y - 34, 920, 76, on, { fill: dif ? 'rgba(255,207,133,.1)' : 'rgba(255,236,200,.05)' });
        txt(g, r[0], 180, y, 19, C.cream, { align: 'center', maxW: 240 });
        txt(g, r[1], 480, y, 19, dif ? '#ffb3b3' : C.cream, { w: dif ? 800 : 600, maxW: 300 });
        txt(g, r[2], 820, y, 19, dif ? '#d9b3ff' : C.cream, { w: dif ? 800 : 600, maxW: 290 });
      });
      box(g, 40, 858, 920, 62, b.i === 2);
      txt(g, 'ambele pot ajunge la rabdomioliză', 500, 890, 19, C.cream, { w: 700, maxW: 880 });
    },
  };
}

/* =================================================== SINDROMUL METABOLIC + CLASAMENTUL MEDICAMENTELOR */
export function metab() {
  const LAB = [
    ['circumferința abdominală', '92 cm', 'peste 88 cm la femei', true],
    ['trigliceride', '200 mg%', 'peste 150 mg%', true],
    ['HDL-colesterol', '42 mg%', 'sub 50 mg% la femei', true],
    ['glicemie', '125 mg%', 'peste 100 mg%', true],
    ['tensiune arterială', '135/85 mm Hg', 'peste 130/85 mm Hg', true],
    ['colesterol total', '260 mg%', '150–220 mg%', true],
    ['leucocite', '2500/mm³', '4000–10000/mm³', true],
  ];
  const DRUG = [['olanzapină', 0.95, '#ff8a8a'], ['clozapină', 0.9, '#ff8a8a'], ['quetiapină', 0.6, '#ffd36e'], ['risperidonă', 0.45, '#ffd36e'], ['ziprasidonă', 0.25, '#cfe8d8'], ['aripiprazol', 0.15, '#cfe8d8']];
  return {
    home: HOME, anchors: [[60, 150], [60, 560], [624, 124], [612, 622]],
    draw(g, t, b) {
      bg(g);
      box(g, 20, 100, 560, 760, b.i === 0 || b.i === 1);
      txt(g, 'pacienta din cazul 1 · 29 de ani, 92 kg', 300, 142, 20, C.hi, { maxW: 520 });
      LAB.forEach((r, k) => {
        const y = 200 + k * 82; const hot = k < 5;
        box(g, 40, y - 32, 520, 70, false, { fill: hot ? 'rgba(255,138,138,.12)' : 'rgba(255,236,200,.06)' });
        txt(g, r[0], 180, y - 10, 18, C.cream, { maxW: 250 });
        txt(g, r[1], 180, y + 16, 19, hot ? '#ffb3b3' : '#ffd36e', { w: 800, maxW: 250 });
        txt(g, r[2], 430, y, 17, C.cream, { maxW: 230, alpha: 0.85 });
      });
      txt(g, 'sindromul metabolic = oricare 3 din cele 5 criterii', 300, 820, 19, C.hi, { maxW: 520 });
      box(g, 600, 100, 380, 450, b.i === 2);
      txt(g, 'cât de mult crește greutatea', 790, 142, 20, C.hi, { maxW: 350 });
      DRUG.forEach((d, k) => {
        const y = 190 + k * 56;
        txt(g, d[0], 695, y + 21, 18, C.cream, { w: 700, maxW: 160 });
        gauge(g, 790, y, 160, 42, d[1], d[2], '', { size: 18 });
      });
      box(g, 600, 580, 380, 330, b.i === 3);
      txt(g, 'de reținut', 790, 622, 20, C.hi, { maxW: 350 });
      txt(g, 'sindromul metabolic = creștere în greutate\n+ dislipidemie + hiperglicemie\n+ risc cardiovascular\n\nla atipice: riscul metabolic e cel mai mare\nla tipice: EPS și hiperprolactinemia\n\nclozapina: și agranulocitoză, și convulsii', 790, 770, 18, C.cream, { maxW: 350 });
    },
  };
}

/* =================================================== CRIZA: DEZECHILIBRUL EXCITAȚIE / INHIBIȚIE */
export function seizure({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  return {
    home: HOME, anchors: [[60, 150], [60, 470], [60, 790], [660, 170]],
    phase: (i) => ['echilibrul normal', 'excitație prea multă sau inhibiție prea puțină', 'descărcarea sincronă', 'cauzele'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.8);
      const s0 = S(0), s1 = S(1), s2 = S(2);
      // balanța glutamat / GABA
      box(g, 20, 100, 600, 380, b.i === 0 || b.i === 1);
      txt(g, 'echilibrul din creier', 320, 142, 21, C.hi, { maxW: 560 });
      const tilt = still ? 0.9 : clamp(s1);
      g.save(); g.translate(320, 300); g.rotate(-tilt * 0.26);   // glutamatul (stânga) coboară când excitația crește
      g.strokeStyle = OUT; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(-200, 0); g.lineTo(200, 0); g.stroke();
      g.strokeStyle = '#efe3cf'; g.lineWidth = 7; g.stroke();
      [[-200, GLU, 'glutamat'], [200, GABA, 'GABA']].forEach(([x, col, lab]) => {
        dot(g, x, 0, 26, col, { ow: 4 }); txt(g, lab, x, -52, 19, col, { w: 700, maxW: 190 });
      });
      g.restore();
      g.save(); g.strokeStyle = OUT; g.lineWidth = 12; g.beginPath(); g.moveTo(320, 300); g.lineTo(320, 400); g.stroke(); g.restore();
      txt(g, tilt > 0.4 ? 'excitație prea multă sau inhibiție prea puțină' : 'excitație = inhibiție', 320, 440, 19, tilt > 0.4 ? C.key : '#b8f5cf', { w: 700, maxW: 560 });
      // descărcarea sincronă: traseu EEG
      box(g, 20, 510, 600, 390, b.i === 2);
      txt(g, 'descărcare neuronală simultană', 320, 552, 21, C.hi, { maxW: 560 });
      const N = 56, pts = [];
      for (let k = 0; k < N; k++) {
        const x = k / (N - 1);
        const base = Math.sin(x * 26 + t * 1.4) * 0.18 + Math.sin(x * 61 + t * 2.1) * 0.08;
        const burst = (still ? 1 : s2) * (x > 0.42 ? 1 : 0) * (Math.sin(x * 92 + t * 5) > 0 ? 1 : -1) * 0.78;
        pts.push([x, clamp(0.5 + base + burst, 0.02, 0.98)]);
      }
      g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 11;
      g.beginPath(); pts.forEach(([x, y], k) => { const X = 60 + x * 520, Y = 740 - (y - 0.5) * 230; k ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke();
      g.strokeStyle = (still ? 1 : s2) > 0.4 ? C.key : '#9be15d'; g.lineWidth = 5; g.stroke(); g.restore();
      txt(g, 'criza = un singur eveniment, cu activitate electrică anormală, excesivă și sincronă', 320, 862, 18, C.cream, { maxW: 560 });
      // cauzele
      box(g, 640, 100, 340, 800, b.i === 3);
      txt(g, 'cauzele', 810, 142, 21, C.hi, { maxW: 300 });
      [['vasculare și structurale', 'AVC, hemoragii,\ntraumatisme craniene, tumori', '#ff8a8a'],
       ['infecțioase și autoimune', 'meningită, encefalită, abcese,\nvasculite SNC, lupus', '#ffd36e'],
       ['metabolice și toxice', 'encefalopatie hepatică\nsau uremică, hiponatremie,\ncocaină, amfetamine,\nsevraj alcoolic', '#9be15d'],
       ['idiopatice', 'fără cauză identificabilă → epilepsie', '#7fe8ff'],
       ['nu sunt crize (DD)', 'sincopa, crizele psihogene, migrenele', '#c57bff']].forEach(([h, d, col], k) => {
        const y = 200 + k * 142;
        pill(g, 810, y, 300, 46, col, h, { size: 18 });
        txt(g, d, 810, y + 56, 17, C.cream, { maxW: 300 });
      });
    },
  };
}

/* =================================================== CLASIFICAREA CRIZELOR */
export function crize() {
  const RW = [
    [120, 'Crize generalizate', 0, '#ffd36e'], [186, 'ambele emisfere · conștiența e aproape mereu afectată', 9, null],
    [252, 'Motorii', 1, '#ffb347'],
    [314, 'tonice · clonice · tonico-clonice', 2, null],
    [370, 'atonice · mioclonice · mioclono-atonice', 2, null],
    [436, 'Non-motorii: absențe', 1, '#ffb347'],
    [498, 'tipice: sub 20 s, debut și sfârșit brusc', 2, null],
    [554, 'atipice: peste 20 s, debut treptat, confuzie după', 2, null],
    [626, 'Crize focale', 0, '#9be15d'],
    [692, 'o singură regiune · cu sau fără pierderea conștienței', 9, null],
    [748, 'aură, automatisme, Marș Jacksonian', 2, null],
    [814, 'se pot generaliza secundar', 2, null],
  ];
  const IX = [40, 90, 140, 40, 40, 40, 40, 40, 40, 40];
  return {
    home: HOME, anchors: [[46, 150], [46, 282], [46, 466], [560, 200], [560, 640]],
    draw(g, t, b) {
      bg(g);
      const act = { 0: [0, 1], 1: [2, 3, 4], 2: [5, 6, 7], 3: [8, 9, 10, 11], 4: [] }[b.i] || [];
      RW.forEach(([y, s, ind, col], k) => {
        const on = act.includes(k); const a = b.i < 0 || on ? 1 : 0.38;
        const x = IX[ind] ?? 40, w = 520 - (x - 40);
        if (col) pill(g, x + w / 2, y, w, 50, on ? C.hi : col, s, { size: 20, alpha: a, r: 16 });
        else txt(g, s, x + w / 2, y, 18, C.cream, { maxW: w - 10, alpha: a });
      });
      // status epilepticus + faza post-ictală
      box(g, 560, 100, 420, 380, b.i === 3);
      txt(g, 'status epilepticus', 770, 142, 21, C.hi, { maxW: 380 });
      txt(g, 'majoritatea crizelor se termină în 5 minute', 770, 200, 18, C.cream, { maxW: 380 });
      txt(g, 'o criză de 5 minute sau mai mult,\nsau crize repetate fără revenirea completă\na conștienței între ele', 770, 290, 19, C.key, { w: 700, maxW: 380 });
      txt(g, 'convulsiv (de obicei tonico-clonic)\nsau nonconvulsiv (privire prelungită)', 770, 410, 18, C.cream, { maxW: 380 });
      box(g, 560, 520, 420, 380, b.i === 4);
      txt(g, 'faza post-ictală', 770, 562, 21, C.hi, { maxW: 380 });
      txt(g, 'după criză, de la minute la ore:\noboseală, lentoare, greu de trezit', 770, 650, 19, C.cream, { maxW: 380 });
      txt(g, 'uneori e singurul semn\ncă a existat o criză neobservată', 770, 780, 19, '#ffd36e', { w: 700, maxW: 380 });
    },
  };
}

/* =================================================== MECANISMELE ANTIEPILEPTICELOR (3 moduri) */
export function aemech({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still; const mode = o.mode || 'na';
  const MY = 470;
  const DRUGS = {
    na: ['carbamazepină', 'oxcarbazepină', 'fenitoină', 'lamotrigină', 'acid valproic', 'topiramat', 'lacosamidă', 'zonisamidă'],
    gaba: ['diazepam · lorazepam', 'clonazepam', 'fenobarbital', 'acid valproic'],
    alte: ['etosuximidă', 'gabapentină · pregabalină', 'levetiracetam · brivaracetam'],
  }[mode];
  const N = { na: 4, gaba: 3, alte: 3 }[mode];
  return {
    home: HOME,
    anchors: mode === 'na' ? [[70, 180], [70, 380], [640, 250], [640, 612]]
      : mode === 'gaba' ? [[70, 180], [640, 250], [640, 612]]
        : [[70, 200], [70, 500], [70, 800]],
    phase: (i) => ({
      na: ['neuronul excitator descarcă', 'medicamentul blochează canalul de Na⁺', 'mai puține potențiale de acțiune', 'mecanismele în plus'],
      gaba: ['GABA deschide canalul de clor', 'medicamentele potențează GABA', 'valproatul: blochează GABA-transaminaza'],
      alte: ['etosuximida: canalele de Ca²⁺ de tip T', 'gabapentinoidele: subunitatea α2δ', 'levetiracetamul: proteina SV2A'],
    }[mode][i] || ''),
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, N, 0.78);
      if (mode === 'na') {
        const s1 = S(1), s2 = S(2);
        membrane(g, -10, 620, MY, { h: 56 });
        g.save(); g.fillStyle = M.post; g.fillRect(0, MY, 620, H - MY); g.restore();
        txt(g, 'neuron excitator', 300, 128, 21, C.cream, { w: 700, maxW: 520 });
        const open = clamp((still ? 1 : S(0)) * (1 - 0.85 * s1));
        channel(g, 300, MY, open * 0.9, '#8fb8ff', { s: 1.2 });
        txt(g, 'canal de Na⁺ voltaj-dependent', 300, MY - 150, 19, C.cream, { w: 700, maxW: 420 });
        if (open > 0.15) for (let k = 0; k < 5; k++) { const u = still ? 0.35 : fr(t * 0.7 + k / 5); dot(g, 300 + (k - 2) * 9, lerp(MY - 130, MY + 190, u), 11, '#8fb8ff', { ow: 2, alpha: open }); }
        txt(g, 'Na⁺', 300, MY - 205, 22, '#8fb8ff');
        if (s1 > 0.02) { const q = mix([90, 870], [300, MY + 8], ease(s1)); const p = new Path2D(); p.roundRect(q[0] - 18, q[1] - 15, 36, 30, 8); g.save(); paint(g, p, BLK, null, null, [q[0] - 18, q[1] - 15, 36, 30], OUT, 4); g.restore(); txt(g, 'antiepilepticul', q[0], q[1] + 118, 18, '#4b1d7a', { w: 800, maxW: 260, stroke: false }); }
        // traseul potențialelor de acțiune care se răresc
        box(g, 640, 100, 340, 420, b.i === 2);
        txt(g, 'potențiale de acțiune', 810, 142, 20, C.hi, { maxW: 300 });
        const nSp = still ? 2 : Math.round(6 - 4 * s2);
        chart(g, 668, 200, 290, 270, (x) => {
          let v = 0.12; for (let k = 0; k < nSp; k++) { const c = (k + 0.5) / nSp; v = Math.max(v, Math.exp(-Math.pow((x - c) * 34, 2)) * 0.8 + 0.12); } return v;
        }, 1, { ink: s2 > 0.4 ? '#12714a' : '#b4231a', pen: false });
        txt(g, s2 > 0.4 ? 'descărcarea repetitivă e oprită' : 'descărcare repetitivă', 810, 500, 18, s2 > 0.4 ? '#b8f5cf' : C.key, { w: 700, maxW: 300 });
        // mecanismele suplimentare
        box(g, 640, 560, 340, 350, b.i === 3);
        txt(g, 'în plus', 810, 602, 20, C.hi, { maxW: 300 });
        txt(g, 'lamotrigina și topiramatul:\nscad eliberarea de glutamat\n\ntopiramatul: blochează și\ncanalele de Ca²⁺ voltaj-dependente\n\nvalproatul: vezi și partea de GABA', 810, 760, 18, C.cream, { maxW: 300 });
      } else if (mode === 'gaba') {
        const s1 = S(1), s2 = S(2);
        membrane(g, -10, 620, MY, { h: 56 });
        g.save(); g.fillStyle = M.post; g.fillRect(0, MY, 620, H - MY); g.restore();
        txt(g, 'neuron inhibitor', 300, 128, 21, C.cream, { w: 700, maxW: 520 });
        const open = clamp(Math.max(still ? 1 : S(0), s1));
        channel(g, 300, MY, open * 0.95, GABA, { s: 1.2 });
        txt(g, 'receptorul GABA-A = canal de Cl⁻', 300, MY - 150, 19, C.cream, { w: 700, maxW: 440 });
        if (open > 0.15) for (let k = 0; k < 5; k++) { const u = still ? 0.35 : fr(t * 0.6 + k / 5); dot(g, 300 + (k - 2) * 9, lerp(MY - 130, MY + 190, u), 11, GABA, { ow: 2, alpha: open }); }
        txt(g, 'Cl⁻', 300, MY - 205, 22, GABA);
        txt(g, open > 0.5 ? 'hiperpolarizare → inhibiție' : '', 300, MY + 250, 20, '#0f4a2f', { w: 800, maxW: 520, stroke: false });
        box(g, 640, 100, 340, 420, b.i === 1);
        txt(g, 'potențează GABA', 810, 142, 20, C.hi, { maxW: 300 });
        ['benzodiazepine:\ncresc frecvența deschiderii', 'barbiturice:\ncresc durata deschiderii'].forEach((s, k) => txt(g, s, 810, 230 + k * 120, 19, C.cream, { maxW: 300, alpha: still ? 1 : 0.35 + 0.65 * s1 }));
        txt(g, 'mai mult Cl⁻ în celulă\n= neuronul se aprinde mai greu', 810, 450, 18, '#b8f5cf', { maxW: 300, alpha: still ? 1 : 0.35 + 0.65 * s1 });
        box(g, 640, 560, 340, 350, b.i === 2);
        txt(g, 'acidul valproic', 810, 602, 20, C.hi, { maxW: 300 });
        txt(g, 'inhibă GABA-transaminaza,\nenzima care descompune GABA', 810, 690, 19, C.cream, { maxW: 300, alpha: still ? 1 : 0.35 + 0.65 * s2 });
        const q = [810, 790]; dot(g, q[0] - 90, q[1], 18, GABA, { ow: 3 }); arr(g, q[0] - 60, q[1], q[0] + 30, q[1], { col: C.cream, w: 6 });
        if ((still ? 1 : s2) > 0.4) cross(g, q[0] - 15, q[1], 18, C.key, 1);
        txt(g, 'GABA rămâne mai mult în creier', 810, 858, 18, '#b8f5cf', { maxW: 300, alpha: still ? 1 : 0.35 + 0.65 * s2 });
      } else {
        const T = [
          { h: 'Etosuximida', s: 'blochează canalele de Ca²⁺ de tip T\ndin neuronii talamici', e: 'de elecție în absențe', col: '#ffd36e' },
          { h: 'Gabapentina și pregabalina', s: 'se leagă de subunitatea α2δ\na canalelor de Ca²⁺ voltaj-dependente', e: 'scad eliberarea\nde neurotransmițători', col: '#9be15d' },
          { h: 'Levetiracetamul și brivaracetamul', s: 'se leagă de proteina SV2A\na veziculelor sinaptice', e: 'inhibă eliberarea\nneurotransmițătorilor\nexcitatori', col: '#7fe8ff' },
        ];
        T.forEach((r, k) => {
          const on = b.i === k; const a = b.i < 0 || on ? 1 : 0.45; const y = 150 + k * 280;
          box(g, 30, y - 40, 940, 250, on);
          pill(g, 230, y + 10, 340, 56, r.col, r.h, { size: 19, alpha: a });
          txt(g, r.s, 230, y + 110, 18, C.cream, { maxW: 350, alpha: a });
          // desenul: canal / veziculă
          const cx = 640;
          if (k === 0) { channel(g, cx, y + 70, on || still ? 0.25 : 0.8, '#ffd36e', { s: 0.8 }); txt(g, 'canal de Ca²⁺ de tip T', cx, y + 170, 17, C.cream, { maxW: 240, alpha: a }); }
          if (k === 1) { channel(g, cx, y + 70, 0.5, '#9be15d', { s: 0.8 }); dot(g, cx + 54, y + 50, 15, BLK, { ow: 3, alpha: a }); txt(g, 'subunitatea α2δ', cx, y + 170, 17, C.cream, { maxW: 240, alpha: a }); }
          if (k === 2) { vesicle(g, cx, y + 60, 34, 1, { alpha: a }); dot(g, cx + 44, y + 44, 14, BLK, { ow: 3, alpha: a }); txt(g, 'proteina SV2A', cx, y + 170, 17, C.cream, { maxW: 240, alpha: a }); }
          txt(g, r.e, 860, y + 70, 18, on ? C.hi : C.cream, { w: 700, maxW: 230, alpha: a });
        });
      }
    },
  };
}

/* =================================================== INDUCȚIA ȘI INHIBIȚIA CYP450 */
export function cyp({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  return {
    home: HOME, anchors: [[60, 160], [60, 520], [620, 180], [620, 740]],
    phase: (i) => ['ficatul și CYP450', 'carbamazepina și fenitoina induc enzima', 'celelalte medicamente dispar mai repede', 'valproatul face invers'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.8);
      const s1 = S(1), s2 = S(2), s3 = S(3);
      box(g, 20, 100, 580, 500, b.i === 0 || b.i === 1);
      txt(g, 'ficatul · citocromul P450', 310, 142, 21, C.hi, { maxW: 540 });
      icon(g, 'liver', 300, 330, 1.5);
      // enzimele: cresc la inducție
      const nE = still ? 6 : Math.round(2 + 4 * s1);
      for (let k = 0; k < nE; k++) dot(g, 150 + (k % 3) * 56, 452 + Math.floor(k / 3) * 54, 16, '#ffb347', { ow: 3 });
      txt(g, s1 > 0.4 ? 'carbamazepina și fenitoina INDUC enzima' : 'nivel normal de enzimă', 310, 570, 19, s1 > 0.4 ? '#ffd36e' : C.cream, { w: 700, maxW: 540 });
      // consecința: medicamentele dispar mai repede
      box(g, 620, 100, 360, 480, b.i === 2);
      txt(g, 'ce se întâmplă cu celelalte medicamente', 800, 150, 19, C.hi, { maxW: 320 });
      const lvl = still ? 0.25 : 1 - 0.75 * s2;
      gauge(g, 650, 230, 300, 44, lvl, lvl < 0.5 ? '#ff8a8a' : '#cfe8d8', 'concentrația plasmatică', { size: 18 });
      txt(g, 'sunt degradate prea repede\n→ e nevoie de doze mai mari', 800, 330, 19, C.cream, { maxW: 320 });
      txt(g, 'contraceptivul oral poate să nu mai\nfuncționeze: risc de sarcină nedorită', 800, 450, 19, s2 > 0.5 ? C.key : C.cream, { w: 700, maxW: 320 });
      // valproatul, invers
      box(g, 20, 630, 580, 280, b.i === 3);
      txt(g, 'acidul valproic: INHIBITOR enzimatic', 310, 674, 20, C.hi, { maxW: 540 });
      txt(g, 'încetinește metabolizarea celorlalte medicamente\n→ concentrațiile lor cresc, cu risc de toxicitate', 310, 760, 19, C.cream, { maxW: 540, alpha: still ? 1 : 0.35 + 0.65 * s3 });
      txt(g, 'de aceea asocierea valproat + carbamazepină\nse urmărește prin dozare plasmatică', 310, 860, 18, '#ffd36e', { maxW: 540, alpha: still ? 1 : 0.35 + 0.65 * s3 });
      // vitaminele scăzute
      box(g, 620, 630, 360, 280, false);
      txt(g, 'carbamazepina, în plus', 800, 674, 19, C.hi, { maxW: 320 });
      txt(g, 'scade nivelul seric al:\nvitaminei D\n(25-hidroxi-colecalciferol)\nvitaminei B12\nacidului folic', 800, 790, 19, C.cream, { maxW: 320 });
    },
  };
}

/* =================================================== SARCINA ȘI TERATOGENITATEA */
export function preg() {
  const D = [
    { n: 'Acid valproic', e: 'defecte de tub neural', x: 'NU în sarcină', col: '#ff6b6b' },
    { n: 'Carbamazepină', e: 'buză de iepure, palatoschizis,\ndefecte de tub neural (spina bifida)', x: 'nu e sigură în sarcină', col: '#ff8a8a' },
    { n: 'Fenitoină', e: 'restricție de creștere intrauterină,\ndizabilități intelectuale, buză de iepure\nsau palatoschizis, malformații cardiace', x: 'nu e sigură în sarcină', col: '#ffb347' },
  ];
  return {
    home: HOME, anchors: [[70, 190], [70, 420], [70, 650], [70, 850]],
    draw(g, t, b) {
      bg(g);
      txt(g, 'ce se întâmplă dacă pacienta vrea o sarcină', 500, 120, 21, C.hi, { maxW: 880 });
      D.forEach((d, k) => {
        const on = b.i === k; const a = b.i < 0 || on ? 1 : 0.45; const y = 190 + k * 220;
        box(g, 30, y - 50, 940, 200, on);
        pill(g, 222, y, 272, 56, d.col, d.n, { size: 20, alpha: a });
        txt(g, d.e, 592, y, 19, C.cream, { maxW: 400, alpha: a });
        pill(g, 870, y, 180, 48, '#ffd9cf', d.x, { size: 17, alpha: a, col: '#331604' });
        txt(g, 'teratogen', 222, y + 70, 17, C.key, { w: 700, maxW: 260, alpha: a });
      });
      box(g, 30, 800, 940, 110, b.i === 3);
      txt(g, 'sfatul: sarcina se planifică din timp, cu medicul · acid folic înainte de concepție · se trece pe monoterapie, la doza minimă eficace · nu se oprește tratamentul singură', 545, 856, 19, C.cream, { maxW: 810 });
    },
  };
}
