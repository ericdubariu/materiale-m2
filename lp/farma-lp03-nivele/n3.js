// Scenele proprii ale LP 3 (antipsihotice, antiepileptice), pe motorul comun, cu kitul materiei (fk.js, sm.js).
// Căile dopaminergice, 5-HT2A, simptomele extrapiramidale, cele două sindroame, sindromul metabolic, crizele,
// mecanismele antiepilepticelor, citocromul P450, sarcina.
import { HOME, C, OUT, INK, culo, clamp, lerp, ease, bg, panel, P, txt, pill, dot, ell, arr, cross, channel, membrane, icon, chart, paint, blob, bb, tube, curve, at, W, H } from './fk.js';
import { M, vesicle } from './sm.js';

const fr = (x) => x - Math.floor(x);
const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
// culorile din convenția materiei (README-ul kitului)
const DA = 'roz';                // dopamina
const SER = 'violet';            // serotonina
const GLU = 'galben';            // glutamatul
const GABA = 'albastru';         // GABA
const MED = 'portocaliu';        // medicamentul care blochează, inhibă sau se leagă de țintă

function box(g, x, y, w, h, on, o = {}) {
  panel(g, x, y, w, h, { fill: on ? C.on : (o.fill || C.panel), stroke: on ? C.hi : C.panelS, lw: on ? 5 : 3, r: o.r || 20, alpha: o.alpha });
}
function gauge(g, x, y, w, h, u, col, lab, o = {}) {
  const p = new Path2D(); p.roundRect(x, y, w, h, h / 2);
  g.save(); if (o.alpha !== undefined) g.globalAlpha = clamp(o.alpha); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(p); g.strokeStyle = OUT; g.lineWidth = 4; g.stroke(p);
  g.save(); g.clip(p); g.fillStyle = culo(col); g.fillRect(x, y, w * clamp(u), h); g.restore();
  g.restore();
  if (lab) txt(g, lab, x + w / 2, y + h / 2, o.size || 20, o.lc || C.cream, { alpha: o.alpha, maxW: w - 12 });
}
const lin = (g, pts, col, a) => tube(g, pts, 9, col, { ow: 7, alpha: a });

/* =================================================== CELE 4 CĂI DOPAMINERGICE */
export function paths({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  // secțiune mediană schematică, fruntea la stânga; p = traseul, de la origine la țintă; l = eticheta
  const VTA = [585, 530], SN = [650, 566], HT = [452, 590];
  const PA = [
    { p: curve([VTA, [460, 528], [330, 505]]), n: 'mezolimbică', d: 'nucleul accumbens', l: [262, 430], f: 'aria tegmentală ventrală (VTA) → nucleul accumbens', e: 'blocarea D2 → scad simptomele pozitive', b: [288, 505] },
    { p: curve([VTA, [430, 440], [240, 330]]), n: 'mezocorticală', d: 'cortexul prefrontal', l: [292, 268], f: 'aria tegmentală ventrală (VTA) → cortexul prefrontal', e: 'tipicele pot agrava simptomele negative', b: [204, 342] },
    { p: curve([SN, [640, 450], [545, 345]]), n: 'nigrostriatală', d: 'striatul', l: [540, 268], f: 'substanța neagră → striat', e: 'blocarea D2 → simptome extrapiramidale', b: [588, 330] },
    { p: curve([HT, [440, 650], [425, 722]]), n: 'tubero-infundibulară', d: 'hipofiza', l: [262, 722], f: 'hipotalamus → hipofiză', e: 'blocarea D2 → prolactina crește', b: [474, 722] },
  ];
  return {
    home: HOME, anchors: PA.map((p) => p.b),
    phase: (i) => PA[i] ? `calea ${PA[i].n}` : '',
    draw(g, t, b) {
      bg(g);
      const fond = '#262626';
      const tr = new Path2D(); tr.moveTo(590, 560); tr.lineTo(700, 545); tr.quadraticCurveTo(700, 680, 730, 770); tr.lineTo(640, 770); tr.quadraticCurveTo(628, 660, 590, 560); tr.closePath();
      paint(g, tr, fond, null, null, [590, 545, 140, 225], OUT, 6);                       // trunchiul cerebral
      ell(g, 778, 612, 86, 70, fond, { ow: 6 });   // cerebelul
      const em = new Path2D(); em.moveTo(128, 430); em.bezierCurveTo(118, 250, 290, 148, 480, 148); em.bezierCurveTo(700, 148, 852, 270, 838, 440); em.bezierCurveTo(828, 545, 760, 555, 690, 592); em.bezierCurveTo(600, 632, 480, 622, 400, 606); em.bezierCurveTo(290, 598, 138, 560, 128, 430); em.closePath();
      paint(g, em, fond, null, null, [128, 148, 712, 480], OUT, 6);   // emisfera
      ell(g, 425, 738, 25, 19, '#262626', { ow: 5 });                                    // hipofiza
      txt(g, 'dopamina pornește pe patru căi', 480, 112, 22, C.hi, { maxW: 700 });
      PA.forEach((p, k) => {
        const on = b.i === k; const a = b.i < 0 || on || still ? 1 : 0.35;
        lin(g, p.p, on ? 'galben' : 'alb', a);
        for (let j = 0; j < 3; j++) { const u = still ? (j + 0.5) / 3 : fr(t * 0.42 + j / 3); const q = at(p.p, u); dot(g, q[0], q[1], 10, DA, { ow: 3, alpha: a }); }
        const e = p.p[p.p.length - 1]; dot(g, e[0], e[1], 15, on ? 'galben' : 'alb', { ow: 4, alpha: a });
        const al = b.i < 0 || on || still ? 1 : 0.75;
        txt(g, p.n, p.l[0], p.l[1], 21, on ? C.hi : C.cream, { maxW: 260, alpha: al }); txt(g, p.d, p.l[0], p.l[1] + 25, 18, C.cream, { w: 700, maxW: 240, alpha: al });
      });
      dot(g, VTA[0], VTA[1], 15, 'alb', { ow: 4 }); txt(g, 'VTA', 560, 566, 18, C.cream, { maxW: 110 });
      dot(g, SN[0], SN[1], 15, 'alb', { ow: 4 }); txt(g, 'substanța\nneagră', 742, 512, 17, C.cream, { maxW: 130 });
      dot(g, HT[0], HT[1], 13, 'alb', { ow: 4 }); txt(g, 'hipotalamus', 474, 652, 17, C.cream, { maxW: 130, align: 'left' });
      const p = PA[b.i];
      box(g, 20, 800, 960, 114, b.i >= 0);
      txt(g, p ? `${p.f}\n${p.e}` : 'bilele roz = dopamina\nacelași receptor, D2, pe patru căi', 500, 857, 23, p ? C.hi : C.cream, { w: 700, maxW: 900 });
    },
  };
}

/* =================================================== 5-HT2A: DE CE ATIPICELE RIDICĂ DOPAMINA ÎN CORTEX */
export function serot({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  const NS = [170, 250], ND = [170, 560], CX = 780, RC = [262, 214];
  return {
    home: HOME, anchors: [[50, 730], [574, 214], [628, 128], [628, 578]],
    phase: (i) => ['D2 blocat pe calea mezolimbică', 'atipicul blochează 5-HT2A', 'dopamina crește', 'aripiprazolul: agonist parțial'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.78);
      const s1 = S(1), s2 = S(2);
      txt(g, 'calea mezocorticală', 300, 118, 22, C.hi, { maxW: 500 });
      // neuronul inhibitor (cu receptorul 5-HT2A) frânează neuronul dopaminergic
      const inh = 1 - 0.8 * s1;
      g.save(); g.globalAlpha = 0.25 + 0.75 * inh; g.lineCap = 'round';
      for (const [c, w] of [[OUT, 13], [culo('albastru'), 7]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(NS[0], NS[1] + 66); g.lineTo(NS[0], ND[1] - 84); g.moveTo(ND[0] - 42, ND[1] - 84); g.lineTo(ND[0] + 42, ND[1] - 84); g.stroke(); }
      g.restore();
      txt(g, s1 > 0.6 ? 'frâna se stinge' : 'frânează eliberarea\nde dopamină', NS[0] + 130, 402, 19, C.cream, { w: 700, maxW: 230 });
      if (s1 > 0.6) cross(g, NS[0], 400, 18, C.key, (s1 - 0.6) * 2.5);
      ell(g, NS[0], NS[1], 102, 66, 'albastru', { ow: 5 }); txt(g, 'neuron\ninhibitor', NS[0], NS[1], 21, INK, { stroke: false });
      ell(g, ND[0], ND[1], 102, 66, DA, { ow: 5 }); txt(g, 'neuron\ndopaminergic', ND[0], ND[1], 20, INK, { stroke: false });
      // receptorul 5-HT2A stă pe neuronul inhibitor; serotonina (violet) îl activează până e blocat
      dot(g, RC[0], RC[1], 20, 'alb', { ow: 4 }); txt(g, 'receptorul 5-HT2A', 440, 214, 20, C.cream, { maxW: 240 });
      if (s1 < 0.7) for (let k = 0; k < 3; k++) { const u = still ? 0.5 : fr(t * 0.45 + k / 3); const q = mix([470, 150], [RC[0] + 14, RC[1] - 14], u); dot(g, q[0], q[1], 10, SER, { ow: 3, alpha: 1 - s1 }); }
      txt(g, 'serotonina', 534, 146, 18, SER, { maxW: 130, alpha: 1 - 0.15 * s1 });
      if (s1 > 0.02) { const q = mix([420, 350], RC, ease(s1)); dot(g, q[0], q[1], 17, MED, { ow: 4 }); txt(g, 'antipsihoticul atipic', 440, 262, 19, MED, { maxW: 250, alpha: s1 }); }
      // dopamina care ajunge în cortexul prefrontal
      if (s2 > 0.05) for (let k = 0; k < 4; k++) { const u = still ? (k + 0.5) / 4 : fr(t * 0.5 + k / 4); const q = mix([ND[0] + 112, ND[1] - 10], [596, 430], u); dot(g, q[0], q[1], 10, DA, { ow: 3, alpha: s2 }); }
      box(g, 600, 100, 380, 430, b.i === 2);
      txt(g, 'cortexul prefrontal', CX, 142, 22, C.hi, { maxW: 280 });
      const nd = Math.round(2 + 6 * s2);
      for (let k = 0; k < nd; k++) dot(g, 687 + (k % 4) * 62, 250 + Math.floor(k / 4) * 74, 17, DA, { ow: 4 });
      txt(g, s2 > 0.5 ? 'dopamina crește: scad simptomele\nnegative și cognitive' : 'puțină dopamină:\nsimptome negative', CX, 450, 19, s2 > 0.5 ? C.gs : C.cream, { w: 700, maxW: 330 });
      // calea mezolimbică
      box(g, 20, 700, 560, 210, b.i === 0);
      txt(g, 'calea mezolimbică', 300, 742, 21, C.hi, { maxW: 480 });
      txt(g, 'D2 blocat: scad simptomele pozitive\nlegare mai slabă decât a tipicelor:\nmai puține simptome extrapiramidale', 300, 832, 20, C.cream, { w: 700, maxW: 520 });
      // aripiprazolul
      box(g, 600, 550, 380, 360, b.i === 3);
      txt(g, 'aripiprazolul', CX, 594, 22, C.hi, { maxW: 280 });
      txt(g, 'agonist parțial D2 și 5-HT1A\nantagonist 5-HT2A\n\nscade dopamina\ncând e prea multă,\no crește când e prea puțină', CX, 750, 20, C.cream, { w: 700, maxW: 350 });
    },
  };
}

/* =================================================== SIMPTOMELE EXTRAPIRAMIDALE ÎN TIMP */
export function eps() {
  const SEG = [
    { t: 'ore – zile', n: 'Distonia', d: 'spasme musculare: limbă, față, gât, spate\ncrize oculogire (ochii în sus și în afară)', col: 'galben' },
    { t: 'zile – 1 lună', n: 'Acatizia și pseudoparkinsonismul', d: 'acatizie: agitație, nevoia imperioasă de a mișca membrele\npseudoparkinsonism: rigiditate, față „de mască”, bradikinezie, tremor', col: 'portocaliu' },
    { t: 'zile – săptămâni', n: 'Sindromul neuroleptic malign', d: 'confuzie, comă, agitație, rigiditate, convulsii, hipertermie\ncel mai periculos: poate duce la rabdomioliză', col: 'roz' },
    { t: 'luni – ani', n: 'Diskinezia tardivă', d: 'mișcări involuntare, ritmice, constante, periorale\npoate fi ireversibilă → se oprește medicația la primul semn', col: 'violet' },
  ];
  return {
    home: HOME, anchors: [[76, 226], [76, 398], [76, 570], [76, 742]],
    draw(g, t, b) {
      bg(g);
      txt(g, 'cât timp a trecut de la prima doză', 540, 118, 21, C.hi, { maxW: 900 });
      // axa timpului
      g.save(); g.strokeStyle = OUT; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(60, 180); g.lineTo(940, 180); g.stroke();
      g.strokeStyle = culo('#efe3cf'); g.lineWidth = 6; g.stroke(); g.restore();
      txt(g, 'prima doză', 110, 152, 17, C.cream, { maxW: 150 });
      SEG.forEach((s, k) => {
        const on = b.i === k; const a = b.i < 0 || on ? 1 : 0.7;
        const y = 226 + k * 172;
        box(g, 40, y - 40, 920, 150, on);
        dot(g, 100 + k * 270, 180, 15, s.col, { ow: 4, alpha: a });
        pill(g, 245, y, 220, 48, s.col, s.t, { size: 20, off: a < 1 });
        txt(g, s.n, 380, y, 23, on ? C.hi : C.cream, { w: 800, maxW: 560, alpha: a, align: 'left' });
        txt(g, s.d, 500, y + 62, 20, C.cream, { maxW: 880, alpha: a });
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
    home: HOME, anchors: [[44, 250], [44, 508], [44, 766]],
    draw(g, t, b) {
      bg(g);
      txt(g, 'două sindroame care arată aproape la fel', 500, 118, 21, C.hi, { maxW: 820 });
      pill(g, 480, 182, 320, 56, 'roz', 'sindrom neuroleptic malign', { size: 19 });
      pill(g, 820, 182, 300, 56, SER, 'sindrom serotoninergic', { size: 19 });
      R.forEach((r, k) => {
        const y = 250 + k * 86; const dif = k >= 3;
        const on = (b.i === 0 && k < 3) || (b.i === 1 && (k === 3 || k === 4)) || (b.i === 2 && k === 6);
        box(g, 40, y - 34, 920, 76, on, { fill: dif ? 'rgba(255,255,255,.1)' : C.panel });
        txt(g, r[0], 104, y, 20, C.cream, { align: 'left', maxW: 212 });
        txt(g, r[1], 480, y, 21, dif ? 'roz' : C.cream, { w: dif ? 800 : 600, maxW: 300 });
        txt(g, r[2], 820, y, 21, dif ? SER : C.cream, { w: dif ? 800 : 600, maxW: 290 });
      });
      box(g, 40, 858, 920, 62, b.i === 2);
      txt(g, 'sindromul neuroleptic malign poate ajunge la rabdomioliză', 500, 890, 19, C.cream, { w: 700, maxW: 880 });
    },
  };
}

/* =================================================== SINDROMUL METABOLIC + CLASAMENTUL MEDICAMENTELOR */
export function metab() {
  const LAB = [
    ['circumferința abdominală', '92 cm', '≥ 88 cm la femei', true],
    ['trigliceride', '200 mg%', '≥ 150 mg%', true],
    ['HDL-colesterol', '42 mg%', '< 50 mg% la femei', true],
    ['glicemie (à jeun)', '125 mg%', '≥ 100 mg%', true],
    ['tensiune arterială', '135/85 mm Hg', '≥ 130 sau ≥ 85 mm Hg', true],
    ['colesterol total', '260 mg%', '150–220 mg%', true],
    ['leucocite', '2500/mm³', '4000–10000/mm³', true],
    ['hematocrit', '45,2 g%', '37–47 g%', true],
  ];
  const DRUG = [['olanzapină', 0.95, 'portocaliu'], ['clozapină', 0.95, 'portocaliu'], ['aripiprazol', 0.15, 'verde']];
  return {
    home: HOME, anchors: [[34, 820], [46, 142], [622, 142], [622, 622]],
    draw(g, t, b) {
      bg(g);
      box(g, 20, 100, 560, 760, b.i === 0 || b.i === 1);
      txt(g, 'pacienta din cazul 1 · 29 de ani, 92 kg', 310, 142, 20, C.hi, { maxW: 520 });
      LAB.forEach((r, k) => {
        const y = 198 + k * 75; const hot = k < 5;
        box(g, 40, y - 32, 520, 70, false, {});
        txt(g, r[0], 180, y - 12, 18, C.cream, { maxW: 250 });
        txt(g, r[1], 180, y + 15, 21, hot ? 'roz' : k === 7 ? 'alb' : 'galben', { w: 800, maxW: 250 });
        txt(g, r[2], 430, y, 18, C.cream, { maxW: 230, alpha: 1 });
      });
      txt(g, 'sindrom metabolic = oricare 3 din primele 5', 310, 820, 20, C.hi, { maxW: 520 });
      box(g, 600, 100, 380, 450, b.i === 2);
      txt(g, 'cât crește greutatea', 800, 142, 20, C.hi, { maxW: 310 });
      DRUG.forEach((d, k) => {
        const y = 220 + k * 96;
        txt(g, d[0], 695, y + 21, 20, C.cream, { w: 700, maxW: 160 });
        gauge(g, 790, y, 160, 42, d[1], d[2], '', { size: 18 });
      });
      box(g, 600, 580, 380, 330, b.i === 3);
      txt(g, 'pe generații', 790, 622, 20, C.hi, { maxW: 350 });
      txt(g, 'atipicele:\nsindromul metabolic\n\ntipicele:\nreacțiile extrapiramidale\nși hiperprolactinemia', 790, 768, 21, C.cream, { maxW: 350 });
    },
  };
}

/* =================================================== CLASIFICAREA CRIZELOR */
export function crize() {
  const RW = [
    [120, 'Crize generalizate', 0, 'galben'], [186, 'ambele emisfere · conștiența e aproape mereu afectată', 9, null],
    [252, 'Motorii', 1, 'portocaliu'],
    [314, 'tonice · clonice · tonico-clonice', 2, null],
    [370, 'atonice · mioclonice · mioclono-atonice', 2, null],
    [436, 'Non-motorii: absențe', 1, 'portocaliu'],
    [498, 'tipice: sub 20 s, debut și sfârșit brusc', 2, null],
    [554, 'atipice: peste 20 s, debut treptat, confuzie după', 2, null],
    [626, 'Crize focale', 0, 'verde'],
    [692, 'o singură regiune · cu sau fără pierderea conștienței', 9, null],
    [748, 'aură, automatisme, Marș Jacksonian', 2, null],
    [814, 'se pot generaliza secundar', 2, null],
  ];
  const IX = [40, 90, 140, 40, 40, 40, 40, 40, 40, 40];
  return {
    home: HOME, anchors: [[36, 120], [46, 252], [46, 436], [36, 626], [582, 142]],
    draw(g, t, b) {
      bg(g);
      const act = { 0: [0, 1], 1: [2, 3, 4], 2: [5, 6, 7], 3: [8, 9, 10, 11], 4: [] }[b.i] || [];
      RW.forEach(([y, s, ind, col], k) => {
        const on = act.includes(k); const a = b.i < 0 || on ? 1 : 0.7;
        const x = IX[ind] ?? 40, w = 500 - (x - 40);
        if (col) pill(g, x + w / 2, y, w, 50, on ? C.hi : col, s, { size: 21, off: a < 1, r: 16 });
        else txt(g, s, x + w / 2, y, 19, on ? C.hi : C.cream, { maxW: w - 10, alpha: a });
      });
      // status epilepticus + faza post-ictală
      box(g, 560, 100, 420, 380, b.i === 4);
      txt(g, 'status epilepticus', 770, 142, 21, C.hi, { maxW: 330 });
      txt(g, 'majoritatea crizelor se termină în 5 minute', 770, 200, 18, C.cream, { maxW: 380 });
      txt(g, 'o criză de 5 minute sau mai mult,\nsau crize repetate fără revenirea completă\na conștienței între ele', 770, 290, 19, C.key, { w: 700, maxW: 380 });
      txt(g, 'convulsiv (de obicei tonico-clonic)\nsau nonconvulsiv (privire prelungită)', 770, 410, 19, C.cream, { maxW: 380 });
      box(g, 560, 520, 420, 380, false);
      txt(g, 'faza post-ictală', 770, 562, 21, C.hi, { maxW: 380 });
      txt(g, 'după criză, de la minute la ore:\noboseală, lentoare, greu de trezit', 770, 650, 19, C.cream, { maxW: 380 });
      txt(g, 'uneori e singurul semn\ncă a existat o criză neobservată', 770, 780, 19, C.cream, { w: 700, maxW: 380 });
    },
  };
}

/* =================================================== MECANISMELE ANTIEPILEPTICELOR (3 moduri) */
export function aemech({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still; const mode = o.mode || 'na';
  const MY = 470;
  const N = { na: 4, gaba: 3, alte: 3 }[mode];
  return {
    home: HOME,
    anchors: mode === 'na' ? [[150, 128], [372, MY + 20], [44, 716], [662, 602]]
      : mode === 'gaba' ? [[222, MY - 20], [662, 142], [662, 602]]
        : [[52, 132], [52, 412], [52, 692]],
    phase: (i) => ({
      na: ['neuronul excitator descarcă', 'canalul de Na⁺ e blocat', 'cele 5 blocante', 'mecanismele în plus'],
      gaba: ['GABA deschide canalul de clor', 'medicamentele potențează GABA', 'valproatul: GABA-transaminaza'],
      alte: ['etosuximida: canalele de Ca²⁺ de tip T', 'gabapentinoidele: subunitatea α2δ', 'levetiracetamul: proteina SV2A'],
    }[mode][i] || ''),
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, N, 0.78);
      if (mode === 'na') {
        const s1 = S(1), s2 = clamp((s1 - 0.5) * 2);
        membrane(g, -10, 620, MY, { h: 56 });
        g.save(); g.fillStyle = M.pre; g.fillRect(0, MY, 620, H - MY); g.restore();
        txt(g, 'neuron excitator', 300, 128, 21, C.cream, { w: 700, maxW: 520 });
        const open = clamp((still ? 1 : S(0)) * (1 - 0.85 * s1));
        channel(g, 300, MY, open * 0.9, C.rec, { s: 1.2 });
        txt(g, 'canal de Na⁺ dependent de voltaj', 300, MY - 150, 19, C.cream, { w: 700, maxW: 420 });
        if (open > 0.15) for (let k = 0; k < 5; k++) { const u = still ? 0.35 : fr(t * 0.7 + k / 5); dot(g, 300 + (k - 2) * 9, lerp(MY - 120, MY + 170, u), 12, C.na, { ow: 0, alpha: open }); }
        txt(g, 'Na⁺', 300, MY - 205, 26, C.na);
        if (s1 > 0.02) { const q = mix([110, 670], [300, MY + 34], ease(s1)); const p = new Path2D(); p.roundRect(q[0] - 24, q[1] - 18, 48, 36, 9); paint(g, p, MED, null, null, [q[0] - 24, q[1] - 18, 48, 36], OUT, 4); txt(g, 'antiepilepticul', q[0] + 64, q[1] + 70, 20, MED, { maxW: 200, align: 'left' }); }
        // cine: cele cinci blocante ale canalelor de Na⁺
        box(g, 20, 690, 600, 220, b.i === 2);
        txt(g, 'blocantele canalelor de Na⁺', 320, 724, 21, C.hi, { maxW: 500 });
        ['carbamazepina', 'acidul valproic', 'fenitoina', 'lamotrigina', 'topiramatul'].forEach((n, k) => pill(g, k < 3 ? 128 + k * 192 : 224 + (k - 3) * 192, k < 3 ? 790 : 860, 182, 54, MED, n, { size: 20 }));
        // traseul potențialelor de acțiune care se răresc
        box(g, 640, 100, 340, 420, b.i === 1);
        txt(g, 'potențialele de acțiune', 810, 142, 20, C.hi, { maxW: 300 });
        const nSp = Math.round(6 - 4 * s2);
        chart(g, 668, 200, 290, 270, (x) => {
          let v = 0.12; for (let k = 0; k < nSp; k++) { const c = (k + 0.5) / nSp; v = Math.max(v, Math.exp(-Math.pow((x - c) * 34, 2)) * 0.8 + 0.12); } return v;
        }, 1, { ink: s2 > 0.4 ? C.gs : C.key, pen: false });
        txt(g, s2 > 0.4 ? 'neuronul descarcă mai rar' : 'neuronul descarcă des', 810, 494, 19, s2 > 0.4 ? C.gs : C.key, { w: 700, maxW: 300 });
        // mecanismele suplimentare
        box(g, 640, 560, 340, 350, b.i === 3);
        txt(g, 'în plus', 810, 602, 20, C.hi, { maxW: 300 });
        txt(g, 'lamotrigina și topiramatul\ninhibă și eliberarea\nde glutamat\n\ntopiramatul inhibă și\ncanalele de Ca²⁺\ndependente de voltaj', 810, 762, 20, C.cream, { maxW: 300 });
      } else if (mode === 'gaba') {
        const s1 = S(1), s2 = S(2);
        membrane(g, -10, 620, MY, { h: 56 });
        g.save(); g.fillStyle = M.post; g.fillRect(0, MY, 620, H - MY); g.restore();
        txt(g, 'neuronul care primește GABA', 300, 128, 21, C.cream, { w: 700, maxW: 520 });
        const open = clamp(Math.max(still ? 1 : S(0), s1));
        channel(g, 300, MY, open * 0.95, C.rec, { s: 1.2 });
        txt(g, 'receptorul GABA-A = canal de Cl⁻', 300, MY - 150, 19, C.cream, { w: 700, maxW: 440 });
        if (open > 0.15) for (let k = 0; k < 5; k++) { const u = still ? 0.35 : fr(t * 0.6 + k / 5); dot(g, 300 + (k - 2) * 9, lerp(MY - 120, MY + 190, u), 12, C.cl, { ow: 3, alpha: open }); }
        txt(g, 'Cl⁻', 300, MY - 205, 26, C.cl);
        txt(g, open > 0.5 ? 'hiperpolarizare → inhibiție' : '', 300, MY + 250, 22, C.hi, { maxW: 520 });
        box(g, 640, 100, 340, 420, b.i === 1);
        txt(g, 'potențează GABA', 820, 142, 20, C.hi, { maxW: 300 });
        ['benzodiazepinele:\ncresc frecvența\ndeschiderii canalului', 'barbituricele:\ncresc durata'].forEach((s, k) => txt(g, s, 810, 232 + k * 118, 20, C.cream, { maxW: 300, alpha: still ? 1 : 0.7 + 0.3 * s1 }));
        txt(g, 'mai mult Cl⁻ în celulă:\nhiperpolarizare', 810, 450, 20, C.cl, { maxW: 300, alpha: still ? 1 : 0.7 + 0.3 * s1 });
        box(g, 640, 560, 340, 350, b.i === 2);
        txt(g, 'acidul valproic', 820, 602, 21, C.hi, { maxW: 300 });
        txt(g, 'inhibă GABA-transaminaza,\nenzima care descompune GABA', 810, 672, 19, C.cream, { maxW: 300, alpha: still ? 1 : 0.7 + 0.3 * s2 });
        const q = [810, 768]; dot(g, q[0] - 100, q[1], 22, GABA, { ow: 4 }); txt(g, 'GABA', q[0] - 100, q[1] + 42, 18, GABA); arr(g, q[0] - 64, q[1], q[0] + 60, q[1], C.cream, 6); txt(g, 'descompus', q[0] + 104, q[1] + 42, 18, C.cream, { maxW: 110 });
        if ((still ? 1 : s2) > 0.4) cross(g, q[0] - 10, q[1], 18, C.key, 1);
        txt(g, 'GABA crește în creier', 810, 870, 21, GABA, { maxW: 300, alpha: still ? 1 : 0.7 + 0.3 * s2 });
      } else {
        const T = [
          { h: 'Etosuximida', s: 'blochează canalele de Ca²⁺ de tip T\ndin neuronii talamici', e: 'de elecție\nîn absențe', col: 'galben' },
          { h: 'Gabapentina și pregabalina', s: 'se leagă de subunitatea α2δ\na canalelor de Ca²⁺ voltaj-dependente', e: 'scad eliberarea\nde neurotransmițători', col: 'verde' },
          { h: 'Levetiracetamul și brivaracetamul', s: 'se leagă de proteina SV2A\na veziculelor sinaptice', e: 'inhibă eliberarea\nneurotransmițătorilor\nexcitatori', col: 'roz' },
        ];
        T.forEach((r, k) => {
          const on = b.i === k; const a = b.i < 0 || on ? 1 : 0.7; const y = 150 + k * 280;
          box(g, 30, y - 40, 940, 250, on);
          pill(g, 262, y + 12, 344, 56, r.col, r.h, { size: 20, off: a < 1 });
          txt(g, r.s, 250, y + 112, 20, C.cream, { maxW: 390, alpha: a });
          // desenul: canal / veziculă
          const cx = 610;
          if (k === 0) { channel(g, cx, y + 70, on && !still ? 0.8 * (1 - ease(clamp(b.bt / (b.bd * 0.45)))) : 0, C.rec, { s: 0.8 }); if (!on || b.bt > b.bd * 0.35) cross(g, cx, y + 22, 14, C.key, a); txt(g, 'canal de Ca²⁺ de tip T', cx, y + 166, 18, C.cream, { maxW: 240, alpha: a }); }
          if (k === 1) { channel(g, cx, y + 70, 0.5, C.rec, { s: 0.8 }); dot(g, cx + 50, y + 70, 16, MED, { ow: 3, alpha: a }); txt(g, 'subunitatea α2δ', cx, y + 166, 18, C.cream, { maxW: 240, alpha: a }); }
          if (k === 2) { vesicle(g, cx, y + 66, 1, GLU, {}); dot(g, cx + 38, y + 48, 16, MED, { ow: 3, alpha: a }); txt(g, 'proteina SV2A', cx, y + 166, 18, C.cream, { maxW: 240, alpha: a }); }
          txt(g, r.e, 850, y + 82, 20, on ? C.hi : C.cream, { w: 700, maxW: 230, alpha: a });
        });
      }
    },
  };
}

/* =================================================== INDUCȚIA ȘI INHIBIȚIA CYP450 */
export function cyp({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  return {
    home: HOME, anchors: [[46, 142], [56, 480], [646, 142], [46, 674]],
    phase: (i) => ['ficatul și CYP450', 'inducția enzimatică', 'celelalte scad', 'valproatul face invers'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 4, 0.8);
      const s1 = S(1), s2 = S(2), s3 = S(3);
      box(g, 20, 100, 580, 500, b.i === 0 || b.i === 1);
      txt(g, 'ficatul · citocromul P450', 310, 142, 21, C.hi, { maxW: 540 });
      icon(g, 'liver', 310, 300, 2);
      // enzimele: cresc la inducție
      const nE = still ? 6 : Math.round(2 + 4 * s1);
      for (let k = 0; k < nE; k++) dot(g, 244 + (k % 3) * 66, 452 + Math.floor(k / 3) * 54, 20, C.enz, { ow: 4 });
      txt(g, s1 > 0.4 ? 'carbamazepina și fenitoina induc enzimele' : 'enzimele, înainte de inductor', 310, 566, 20, s1 > 0.4 ? C.key : C.cream, { w: 700, maxW: 540 });
      // consecința: medicamentele dispar mai repede
      box(g, 620, 100, 360, 480, b.i === 2);
      txt(g, 'celelalte medicamente', 814, 142, 21, C.hi, { maxW: 280 });
      const lvl = still ? 0.25 : 1 - 0.75 * s2;
      gauge(g, 650, 234, 300, 44, lvl, lvl < 0.5 ? 'portocaliu' : 'verde', '', {}); txt(g, 'concentrația plasmatică', 800, 208, 19, C.cream, { maxW: 320 });
      txt(g, 'degradate prea repede:\ne nevoie de doze mai mari', 800, 344, 20, C.cream, { maxW: 320 });
      txt(g, 'contraceptivul oral:\nefect mai scăzut,\nrisc de ineficacitate', 800, 474, 21, s2 > 0.5 ? C.key : C.cream, { w: 700, maxW: 320 });
      // valproatul, invers
      box(g, 20, 630, 580, 280, b.i === 3);
      txt(g, 'acidul valproic', 310, 674, 21, C.hi, { maxW: 540 });
      txt(g, 'inhibitor enzimatic\nal citocromului P450', 310, 784, 24, C.cream, { maxW: 540, alpha: still ? 1 : 0.7 + 0.3 * s3 });
      // vitaminele scăzute
      box(g, 620, 630, 360, 280, false);
      txt(g, 'carbamazepina, în plus', 800, 674, 21, C.hi, { maxW: 320 });
      txt(g, 'scade nivelul seric al\nvitaminei D,\nal vitaminei B12\nși al acidului folic', 800, 794, 21, C.cream, { maxW: 320 });
    },
  };
}

/* =================================================== SARCINA ȘI TERATOGENITATEA */
export function preg() {
  const D = [
    { n: 'Acid valproic', e: 'defecte de tub neural', x: 'nu se folosește', col: 'roz' },
    { n: 'Carbamazepină', e: 'buză de iepure, palatoschizis,\ndefecte de tub neural (spina bifida)', x: 'nu e sigură', col: 'portocaliu' },
    { n: 'Fenitoină', e: 'restricție de creștere intrauterină,\ndizabilități intelectuale, buză de iepure\nsau palatoschizis, malformații cardiace', x: 'nu e sigură', col: 'galben' },
  ];
  return {
    home: HOME, anchors: [[60, 190], [60, 410], [60, 630], [60, 855]],
    draw(g, t, b) {
      bg(g);
      txt(g, 'ce malformații poate da fiecare', 500, 108, 21, C.hi, { maxW: 880 });
      D.forEach((d, k) => {
        const on = b.i === k; const a = b.i < 0 || on ? 1 : 0.7; const y = 190 + k * 220;
        box(g, 30, y - 50, 940, 200, on);
        pill(g, 212, y + 50, 240, 60, d.col, d.n, { size: 21, off: a < 1 });
        txt(g, d.e, 560, y + 50, 21, C.cream, { maxW: 420, alpha: a });
        txt(g, d.x, 872, y + 50, 21, 'roz', { maxW: 180, alpha: a });
      });
      box(g, 30, 800, 940, 110, b.i === 3);
      txt(g, 'sfatul: sarcina se planifică din timp, cu medicul\ntratamentul nu se oprește de la sine', 520, 856, 21, C.cream, { maxW: 860 });
    },
  };
}
