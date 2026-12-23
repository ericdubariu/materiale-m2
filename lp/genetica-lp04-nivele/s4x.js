// Scenele Genetică LP 4 pe motorul comun, exercițiul cu formulă: cum rezolvi un exercițiu cu formulă citogenetică.
// Toate statice: pașii, citirea formulei, gameții + zigoții unui purtător de rob / rcp, riscul.
import { bg, HOME, C, OUT, INK, panel, txt, pill, arr, chrom, clamp } from './gk.js';
import { KIT } from './s4.js';
const { drawStack, xmark } = KIT; const SAGE = () => KIT.SAGE();

// cromozomi mici: acrocentric (cu sateliți), derivatul robertsonian (două culori, fără brațe scurte)
function acro(g, x, y, col, len, a = 1, s = 1) { chrom(g, x, y - len * s * 0.35, { p: 6 * s, q: len * s, w: 11 * s, col, open: 0.14, sat: true, alpha: a }); }
function derRob(g, x, y, colA, colB, a = 1, s = 1) {
  chrom(g, x, y - 18 * s, { p: 44 * s, q: 1, w: 11 * s, col: colA, open: 0.14, cen: false, alpha: a });
  chrom(g, x, y - 18 * s, { p: 1, q: 30 * s, w: 11 * s, col: colB, open: 0.14, alpha: a });
}
const lit = (b, map, key) => b.i < 0 || (map[b.i] || []).includes(key);

/* ---------- cei 5 pași, cu exemplul rob(14q21q) trecut prin fiecare ---------- */
export function solve5() {
  const T = ['Citești formula', 'Desenezi perechile', 'Scoți gameții', 'Fecundezi', 'Calculezi riscul'];
  const y0 = 44, h = 160, dy = 172;
  return {
    home: HOME,
    anchors: T.map((_, k) => [70, y0 + k * dy + h / 2]),
    draw(g, t, b) {
      bg(g);
      T.forEach((s, k) => {
        const y = y0 + k * dy, on = lit(b, [[0], [1], [2], [3], [4]], k), a = on ? 1 : 0.55, cy = y + h / 2;
        panel(g, 30, y, 940, h, { alpha: a, stroke: b.i === k ? C.hi : undefined, lw: b.i === k ? 5 : 3 });
        txt(g, s, 110, cy, 25, on ? C.hi : C.cream, { align: 'left', alpha: a });
        if (k < 4) arr(g, 500, y + h + 1, 500, y + dy - 1, C.dim, 4, a * 0.8);
        const X = 440;
        if (k === 0) { txt(g, '45,XX,der(14;21)(q10;q10)', 700, cy - 16, 26, C.cream, { alpha: a }); txt(g, '45 · femeie · 14 și 21 lipiți la centromer', 700, cy + 30, 18, C.dim, { alpha: a, w: 700 }); }
        if (k === 1) {
          acro(g, X + 60, cy + 6, SAGE(), 70, a); txt(g, '14', X + 60, y + h - 18, 18, C.cream, { alpha: a });
          acro(g, X + 150, cy + 6, C.pat, 44, a); txt(g, '21', X + 150, y + h - 18, 18, C.cream, { alpha: a });
          derRob(g, X + 240, cy + 6, SAGE(), C.pat, a); txt(g, 'der(14;21)', X + 240, y + h - 18, 18, C.cream, { alpha: a });
          txt(g, 'restul cariotipului\ne normal', 830, cy, 18, C.dim, { alpha: a, w: 700 });
        }
        if (k === 2) {
          const G = ['14 + 21', 'der', 'der + 21', '14', 'der + 14', '21'];
          G.forEach((s, j) => { const x = X + 30 + (j % 3) * 170, yy = cy - 34 + Math.floor(j / 3) * 68; pill(g, x + 60, yy, 150, 54, C.row, null, { r: 27, ow: 3, alpha: a }); txt(g, s, x + 60, yy, 19, C.cream, { alpha: a }); });
        }
        if (k === 3) {
          txt(g, 'fiecare gamet + (14, 21) normali', 700, cy - 40, 19, C.dim, { alpha: a, w: 700 });
          const Z = [['normal', C.ok], ['purtător', C.ok], ['T21', C.hi], ['M21', C.bad], ['T14', C.bad], ['M14', C.bad]];
          Z.forEach(([s, col], j) => pill(g, X + 50 + j * 86, cy + 18, 78, 50, col, s, { r: 16, size: s.length > 4 ? 15 : 19, ow: 3, alpha: a }));
        }
        if (k === 4) {
          txt(g, 'T14, M14, M21 → avort spontan', 700, cy - 38, 19, C.bad, { alpha: a, w: 700 });
          txt(g, 'viabili: normal, purtător, Down', 700, cy, 19, C.cream, { alpha: a, w: 700 });
          txt(g, '1 din 3 = 33% (teoretic)', 700, cy + 40, 24, C.hi, { alpha: a });
        }
      });
      txt(g, 'T = trisomie · M = monosomie · exemplu: purtătoare rob(14q21q)', 500, 915, 17, C.dim);
    },
  };
}

/* ---------- pasul 1: formula pe bucăți, cu rolul fiecărei bucăți ---------- */
// rolurile: n = numărul, s = sexul, t = simbolul anomaliei, c = cromozomii, r = punctele de rupere, p = cromozom în plus
const ROLE = { n: ['număr', () => C.yellow], s: ['sex', () => C.green], t: ['anomalia', () => C.orange], c: ['cromozomii', () => C.blue], r: ['rupturile', () => C.violet], p: ['în plus', () => C.pink] };
const F4 = [
  [[['45', 'n'], [',', ''], ['XX', 's'], [',', ''], ['rob', 't'], ['(13;14)', 'c'], ['(p11;q11)', 'r']], 'purtătoare echilibrată de robertsoniană'],
  [[['46', 'n'], [',', ''], ['XY', 's'], [',', ''], ['rcp', 't'], ['(2;5)', 'c'], ['(q21;q31)', 'r']], 'purtător echilibrat de translocație reciprocă'],
  [[['46', 'n'], [',', ''], ['XX', 's'], [',', ''], ['der', 't'], ['(14;21)', 'c'], ['(q10;q10)', 'r'], [',', ''], ['+21', 'p']], 'Down prin translocație: 3 × 21 (unul e în der)'],
  [[['46', 'n'], [',', ''], ['XX', 's'], [',', ''], ['del', 't'], ['(1)', 'c'], ['(q21)', 'r']], 'deleție terminală 1q: un singur cromozom'],
];
export function formula4({ spec }) {
  const map = (spec.sceneOpts || {}).map || [['n', 's'], ['t'], ['c', 'r'], ['p']];
  const y0 = 40, dy = 218;
  return {
    home: HOME,
    anchors: [[50, y0 + 20], [50, y0 + 20 + dy], [50, y0 + 20 + 3 * dy], [930, y0 + 20 + 2 * dy]].slice(0, map.length),
    draw(g, t, b) {
      bg(g);
      const want = b.i >= 0 ? map[b.i] || [] : null;
      F4.forEach(([parts, note], k) => {
        const y = y0 + k * dy, cy = y + 80, rel = !want || parts.some(([, r]) => want.includes(r)), a = rel ? 1 : 0.55;
        panel(g, 30, y, 940, 200, { alpha: a });
        g.save(); g.font = '800 34px Inter, sans-serif'; const W = parts.reduce((s, [p]) => s + g.measureText(p).width, 0); g.restore();
        let x = 500 - W / 2;
        parts.forEach(([p, r]) => {
          g.save(); g.font = '800 34px Inter, sans-serif'; const w = g.measureText(p).width; g.restore();
          const hot = r && (!want || want.includes(r));
          if (r) { pill(g, x + w / 2, cy, w + 12, 54, hot ? ROLE[r][1]() : C.row, null, { r: 12, ow: 3, alpha: a }); txt(g, ROLE[r][0], x + w / 2, cy + 50, 15, hot ? ROLE[r][1]() : C.dim, { alpha: a, w: 700 }); }
          txt(g, p, x + w / 2, cy, 34, r && hot ? INK : C.cream, { stroke: false, alpha: a });
          x += w;
        });
        txt(g, note, 500, y + 168, 19, C.hi, { alpha: a, w: 700 });
      });
    },
  };
}

/* ---------- robertsoniana: purtătorul → 6 gameți → 6 zigoți ---------- */
// sceneOpts: { A: '13', B: '21', lenA, lenB, map: [['c'] | ['g'] | ['z'] | [indici rânduri]] }
export function robSolve({ spec }) {
  const o = spec.sceneOpts || {}; const A = o.A || '13', B = o.B || '21', lA = o.lenA || 62, lB = o.lenB || 44;
  const map = o.map || [['c'], ['g'], ['z'], [2, 4]];
  const ROWS = [
    [['A', 'B'], 'normal', 1], [['D'], 'purtător echilibrat', 1],
    [['D', 'B'], `trisomie ${B}` + (o.nameB ? ` (${o.nameB})` : ''), 2], [['A'], `monosomie ${B} → avort`, 0],
    [['D', 'A'], `trisomie ${A}` + (o.nameA ? ` (${o.nameA})` : ''), o.viaA ? 2 : 0], [['B'], `monosomie ${A} → avort`, 0],
  ];
  const y0 = 180, dy = 124;
  const draw1 = (g, c, x, y, a, s) => { if (c === 'A') acro(g, x, y, SAGE(), lA, a, s); else if (c === 'B') acro(g, x, y, C.pat, lB, a, s); else derRob(g, x, y, SAGE(), C.pat, a, s); };
  const anchors = map.map((m) => (m[0] === 'c' ? [52, 196] : m[0] === 'g' ? [300, 100] : m[0] === 'z' ? [570, 100] : [940, y0 + m[0] * dy - 30]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      const has = (k) => b.i < 0 || (map[b.i] || []).includes(k);
      const aC = has('c') ? 1 : 0.55;
      panel(g, 24, 90, 240, 820, { alpha: aC, stroke: b.i >= 0 && has('c') ? C.hi : undefined, lw: b.i >= 0 && has('c') ? 5 : 3 });
      txt(g, 'purtătorul', 144, 132, 22, C.hi, { alpha: aC });
      draw1(g, 'A', 74, 330, aC, 1.15); txt(g, A, 74, 440, 18, C.cream, { alpha: aC });
      draw1(g, 'B', 144, 330, aC, 1.15); txt(g, B, 144, 440, 18, C.cream, { alpha: aC });
      draw1(g, 'D', 214, 330, aC, 1.15); txt(g, 'der', 214, 440, 18, C.cream, { alpha: aC });
      txt(g, `45 de cromozomi\nfenotip normal\n\nmeioza I:\ncei 3 se separă\n2 la 1`, 144, 640, 19, C.cream, { alpha: aC, w: 700 });
      const aG = has('g') ? 1 : 0.55, aZ = has('z') ? 1 : 0.55;
      txt(g, 'gameții', 380, 100, 22, C.hi, { alpha: aG }); txt(g, `+ ${A}, ${B} normali → zigotul`, 770, 100, 22, C.hi, { alpha: aZ });
      ROWS.forEach(([set, lab, ok], k) => {
        const y = y0 + k * dy, rowLit = b.i >= 0 && (map[b.i] || []).includes(k), ra = b.i < 0 || rowLit || has('g') || has('z') ? 1 : 0.55;
        panel(g, 282, y - 56, 196, 114, { alpha: aG * ra, r: 57, stroke: rowLit ? C.hi : undefined, lw: rowLit ? 5 : 3, fill: 'rgba(255,227,110,.07)' });
        set.forEach((c, j) => draw1(g, c, 380 + (j - (set.length - 1) / 2) * 52, y + 12, aG * ra, 0.72));
        arr(g, 494, y, 540, y, C.cream, 5, aZ * ra);
        panel(g, 552, y - 56, 418, 114, { alpha: aZ * ra, stroke: rowLit ? C.hi : undefined, lw: rowLit ? 5 : 3 });
        txt(g, lab, 760, y, 21, ok === 0 ? C.bad : ok === 2 ? C.hi : C.ok, { alpha: aZ * ra });
        if (ok === 0) xmark(g, 940, y, 18, aZ * ra);
      });
    },
  };
}

/* ---------- translocația reciprocă (tabla de la LP): purtătorul → 4 gameți → 4 zigoți ---------- */
// cromozomii pe segmente: 18 = AB|CDEF (galben), 21 = k|LMN (albastru, acrocentric mic, k = brațul scurt); der(18) = AB|CDN, der(21) = k|LMEF
const R18 = 'AB|CDEF', R21 = 'k|LMN', D18 = 'AB|CDN', D21 = 'k|LMEF';
const mid = (s, h) => { const [a, b] = s.split('|'); return ((a.length - b.length) * h) / 2; }; // centrează vertical cromozomul
const RG = [
  [[D18, D21], 'purtător echilibrat', 'ca părintele, sănătos', 1],
  [[R18, R21], 'normal', '', 1],
  [[D18, R21], 'trisomie parțială 21', '+ monosomie parțială 18', 0],
  [[D21, R18], 'trisomie parțială 18', '+ monosomie parțială 21', 0],
];
export function rcpSolve({ spec }) {
  const map = (spec.sceneOpts || {}).map || [['c'], ['g'], ['z'], [2, 3]];
  const y0 = 222, dy = 180;
  const anchors = map.map((m) => (m[0] === 'c' ? [52, 196] : m[0] === 'g' ? [306, 100] : m[0] === 'z' ? [580, 100] : [940, y0 + m[0] * dy - 50]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      const has = (k) => b.i < 0 || (map[b.i] || []).includes(k);
      const aC = has('c') ? 1 : 0.55;
      panel(g, 24, 90, 250, 800, { alpha: aC, stroke: b.i >= 0 && has('c') ? C.hi : undefined, lw: b.i >= 0 && has('c') ? 5 : 3 });
      txt(g, 'purtătorul', 149, 132, 22, C.hi, { alpha: aC });
      [[R18, '18'], [D18, 'der(18)'], [R21, '21'], [D21, 'der(21)']].forEach(([s, l], j) => { const x = 108 + (j % 2) * 116, y = 290 + Math.floor(j / 2) * 290; drawStack(g, s, x, y + mid(s, 30), { w: 30, h: 30, a: aC }); txt(g, l, x, y + 142, 17, C.cream, { alpha: aC }); });
      txt(g, '46 de cromozomi\nfenotip normal', 149, 830, 19, C.cream, { alpha: aC, w: 700 });
      const aG = has('g') ? 1 : 0.55, aZ = has('z') ? 1 : 0.55;
      txt(g, 'gameții', 390, 100, 22, C.hi, { alpha: aG }); txt(g, '+ 18, 21 normali → zigotul', 780, 100, 22, C.hi, { alpha: aZ });
      RG.forEach(([set, l1, l2, ok], k) => {
        const y = y0 + k * dy, rowLit = b.i >= 0 && (map[b.i] || []).includes(k), ra = b.i < 0 || rowLit || has('g') || has('z') ? 1 : 0.55;
        panel(g, 292, y - 82, 196, 164, { alpha: aG * ra, r: 60, stroke: rowLit ? C.hi : undefined, lw: rowLit ? 5 : 3, fill: 'rgba(255,227,110,.07)' });
        set.forEach((s, j) => drawStack(g, s, 352 + j * 76, y + mid(s, 22), { w: 22, h: 22, a: aG * ra }));
        arr(g, 500, y, 548, y, C.cream, 5, aZ * ra);
        panel(g, 560, y - 82, 410, 164, { alpha: aZ * ra, stroke: rowLit ? C.hi : undefined, lw: rowLit ? 5 : 3 });
        txt(g, l1, 765, l2 ? y - 18 : y, 22, ok ? C.ok : C.bad, { alpha: aZ * ra });
        if (l2) txt(g, l2, 765, y + 22, 19, ok ? C.cream : C.bad, { alpha: aZ * ra, w: 700 });
      });
      txt(g, 'galben = material de 18 · albastru și violet (brațul scurt) = material de 21', 620, 915, 17, C.dim);
    },
  };
}

/* ---------- riscul: teoretic vs real, pe bare ---------- */
// rânduri: [etichetă, teoretic %, real (text), real % pentru bară sau null]
const RK = [
  ['rob(14q21q)', 33, '10% mamă · 1–3% tată', 10],
  ['rob(13q21q)', 50, 'Down ~10% mamă, 1% tată · Patau ~10%', null],
  ['rob(21q21q)', 100, '100%', 100],
  ['reciprocă\nechilibrată', 50, '1–10%', 10],
];
export function riskBars() {
  const y0 = 200, dy = 196, X = 330, L = 600;
  return {
    home: HOME,
    anchors: RK.map((_, k) => [50, y0 + k * dy - 30]),
    draw(g, t, b) {
      bg(g);
      txt(g, 'riscul de copil cu anomalie', 600, 92, 22, C.hi);
      RK.forEach(([lab, th, rt, rv], k) => {
        const y = y0 + k * dy, on = b.i < 0 || b.i === k, a = on ? 1 : 0.55;
        panel(g, 30, y - 78, 940, 172, { alpha: a, stroke: b.i === k ? C.hi : undefined, lw: b.i === k ? 5 : 3 });
        txt(g, lab, 180, y, 22, C.cream, { alpha: a });
        txt(g, 'teoretic', X - 12, y - 24, 16, C.dim, { align: 'right', alpha: a, w: 700 });
        pill(g, X + (L * th) / 200, y - 24, Math.max(40, (L * th) / 100), 34, C.hi, null, { r: 10, ow: 3, alpha: a });
        txt(g, th + '%', X + (L * th) / 100 + 14, y - 24, 20, C.hi, { align: 'left', alpha: a });
        txt(g, 'real', X - 12, y + 30, 16, C.dim, { align: 'right', alpha: a, w: 700 });
        if (rv !== null) { pill(g, X + (L * rv) / 200, y + 30, Math.max(40, (L * rv) / 100), 34, C.ok, null, { r: 10, ow: 3, alpha: a }); txt(g, rt, X + (L * rv) / 100 + 14, y + 30, 18, C.ok, { align: 'left', alpha: a }); }
        else txt(g, rt, X, y + 30, 18, C.dim, { align: 'left', alpha: a });
      });
    },
  };
}
