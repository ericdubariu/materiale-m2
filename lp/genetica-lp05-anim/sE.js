// Scene noi pentru Genetică LP 3 (Mutațiile de număr ale cromozomilor): copertă, ploidia, nondisjuncția (animată),
// omogen vs mozaic (animat), formele citogenetice (cariotip pe panouri), tabelul sindroamelor, corpul cu semnele,
// trei coloane comparative, gradientul heterozomal, riscul de recurență.
import { bg, HOME, C, OUT, panel, txt, pill, dot, ell, arr, ring, lead, chrom, cell, st, on, clamp, lerp, ease, REDUCED, stage } from './gk.js';

const act = (b, k) => b.i < 0 || b.i === k;
const dimA = (b, k) => (act(b, k) ? 1 : 0.38);
function wrap(s, max) { if (s.length <= max) return s; const m = s.length / 2; let best = -1; for (let i = 0; i < s.length; i++) if (s[i] === ' ' && (best < 0 || Math.abs(i - m) < Math.abs(best - m))) best = i; return best < 0 ? s : s.slice(0, best) + '\n' + s.slice(best + 1); }

// cromozomii folosiți în LP 3: p, q, satelit
const CH = {
  '21': { p: 9, q: 40, sat: true }, '13': { p: 12, q: 76, sat: true }, '14': { p: 12, q: 70, sat: true },
  '18': { p: 17, q: 50 }, 'X': { p: 38, q: 66 }, 'Y': { p: 9, q: 36 }, '1': { p: 60, q: 66 }, '7': { p: 30, q: 52 },
};
const COL = { m: C.mat, p: C.pat, x: C.hi, n: C.chr };
function chr(g, name, x, y, colKey, o = {}) {
  const d = CH[name] || CH['21'], s = o.s || 1;
  chrom(g, x, y, { p: d.p * s, q: d.q * s, w: (o.w || 14) * Math.sqrt(s), col: COL[colKey] || colKey || C.chr, open: 0.14, sat: !!d.sat, alpha: o.alpha ?? 1 });
}
// un set de cromozomi pe un rând, centrat în (cx, cy = centromerul)
function chrRow(g, list, cx, cy, o = {}) {
  const dx = o.dx || 46, n = list.length;
  list.forEach(([name, ck], k) => { chr(g, name, cx + (k - (n - 1) / 2) * dx, cy, ck, o); });
}

/* ---------- coperta: trisomie, poliploidie, sindroame ---------- */
export function cover3() {
  return {
    home: HOME,
    anchors: [[170, 120], [500, 120], [830, 120], [500, 560]],
    draw(g, t, b) {
      bg(g);
      panel(g, 30, 40, 290, 450); panel(g, 355, 40, 290, 450); panel(g, 680, 40, 290, 450);
      // 1: aneuploidie (trei cromozomi 21)
      chrRow(g, [['21', 'm'], ['21', 'p'], ['21', 'x']], 175, 200, { s: 1.6, w: 15, dx: 62 });
      txt(g, '2n + 1', 175, 360, 34, C.hi);
      txt(g, 'aneuploidie', 175, 440, 20, C.cream);
      // 2: poliploidie (seturi întregi)
      for (let r = 0; r < 3; r++) chrRow(g, [['1', 'n'], ['7', 'n'], ['21', 'n']], 500, 110 + r * 95, { s: 0.55, w: 10, dx: 50 });
      txt(g, '3n = 69', 500, 400, 28, C.hi);
      txt(g, 'poliploidie', 500, 440, 20, C.cream);
      // 3: heterozomi
      chrRow(g, [['X', 'm'], ['X', 'x'], ['Y', 'p']], 830, 190, { s: 1, w: 15, dx: 64 });
      txt(g, '47,XXY', 830, 360, 30, C.hi);
      txt(g, 'heterozomale', 830, 440, 20, C.cream);
      // 4: sindroamele
      panel(g, 30, 520, 940, 380);
      const S = [['Down', '+21'], ['Patau', '+13'], ['Edwards', '+18'], ['Turner', '45,X'], ['Klinefelter', '47,XXY']];
      S.forEach(([n, f], k) => { const x = 125 + k * 188; pill(g, x, 640, 170, 62, k < 3 ? C.key : C.pat, n, { size: 21, col: '#fff' }); txt(g, f, x, 730, 24, C.cream); });
      txt(g, 'autozomale (grave) · heterozomale (mai ușoare)', 500, 830, 22, C.hi);
      [[175, 265, 160, 230], [500, 265, 160, 230], [830, 265, 160, 230], [500, 710, 480, 200]].forEach(([x, y, rx, ry], k) => { if (on(b, k)) ring(g, x, y, rx, ry, st(b, k)); });
    },
  };
}
export function recap3() { const c = cover3(); return { home: HOME, anchors: [], draw: (g, t, b) => c.draw(g, t, { ...b, i: -1 }) }; }

/* ---------- aneuploidie vs poliploidie (static) ---------- */
// sceneOpts: { map: [[rânduri pt punctul 0], …] }
const PLO = [
  ['normal', '2n = 46', [2, 2, 2]], ['monosomie', '2n − 1', [2, 2, 1]], ['trisomie', '2n + 1', [2, 2, 3]],
  ['tetrasomie', '2n + 2', [2, 2, 4]], ['pentasomie', '2n + 3', [2, 2, 5]], ['triploidie', '3n = 69', [3, 3, 3]], ['tetraploidie', '4n = 92', [4, 4, 4]],
];
export function ploidy({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [[1, 2, 3, 4], [5, 6], [0]];
  const y0 = 92, dy = 118;
  const anchors = map.map((rs) => [40, y0 + dy * rs[0] - 34]);
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      PLO.forEach(([n, f, cnt], k) => {
        const y = y0 + k * dy, lit = b.i < 0 || (map[b.i] || []).includes(k), a = lit ? 1 : 0.4;
        panel(g, 30, y - 50, 940, 100, { alpha: a, stroke: lit && b.i >= 0 ? C.hi : undefined, lw: lit && b.i >= 0 ? 4 : 3 });
        txt(g, n, 70, y - 12, 23, k === 0 ? C.ok : C.cream, { align: 'left', alpha: a });
        txt(g, f, 70, y + 22, 20, C.hi, { align: 'left', alpha: a, w: 700 });
        const groups = [['1', 380], ['7', 590], ['21', 790]];
        groups.forEach(([name, gx], gi) => {
          const c = cnt[gi], extra = gi === 2 && k >= 1 && k <= 4;
          for (let j = 0; j < c; j++) {
            const x = gx + (j - (c - 1) / 2) * 34, ck = extra && j >= 2 ? 'x' : j % 2 ? 'p' : 'm';
            chr(g, name, x, y - 8, k >= 5 ? 'n' : ck, { s: name === '1' ? 0.55 : name === '7' ? 0.75 : 0.95, w: 9, alpha: a });
          }
        });
      });
      txt(g, 'trei perechi-exemplu: cr. 1, cr. 7, cr. 21', 500, 905, 18, C.cream, { w: 700 });
    },
  };
}

/* ---------- nondisjuncția în meioză → gameți n+1 / n−1 → zigoți (animat) ---------- */
// sceneOpts: { mode: 'auto' | 'xy' }
export function ndj({ spec }) {
  const o = spec.sceneOpts || {}; const xy = o.mode === 'xy';
  const A = xy ? 'X' : '21', B = xy ? 'Y' : '21';
  const partner = xy ? ['X', 'm'] : ['21', 'n'];
  const lab = xy
    ? { cell: 'spermatocit (tată): X și Y', g1: 'spermatozoid XY', g0: 'spermatozoid fără X/Y', z1: '47,XXY · Klinefelter', z0: '45,X · Turner', egg: 'ovul cu X' }
    : { cell: 'celulă în meioza I: perechea 21', g1: 'gamet n + 1', g0: 'gamet n − 1', z1: '2n + 1 · trisomie', z0: '2n − 1 · monosomie', egg: 'gamet normal (n)' };
  return {
    home: HOME,
    anchors: [[150, 60], [70, 380], [70, 640], [70, 880]],
    draw(g, t, b) {
      bg(g);
      const u = stage(b, t, [[0, 1], [1, 2], [2, 3], [3, 3]], 10);
      // 1: celula care se divide, perechea NU se separă
      const sp = ease(clamp(u)), cx = 500, cy = 185;
      panel(g, 30, 40, 940, 290, { stroke: on(b, 0) ? C.hi : undefined, lw: on(b, 0) ? 5 : 3 });
      txt(g, lab.cell, 500, 72, 21, C.hi);
      const off = sp * 190;
      cell(g, cx - off * 0.6, cy + 30, 150 - sp * 40, 100);
      cell(g, cx + off * 0.6, cy + 30, 150 - sp * 40, 100, { alpha: sp });
      // ambii omologi merg în celula stângă
      chr(g, A, cx - 22 - off * 0.6, cy + 30, xy ? 'm' : 'm', { s: xy ? 0.8 : 1.3 });
      chr(g, B, cx + 22 - off * 0.6, cy + 30, xy ? 'p' : 'p', { s: xy ? 0.8 : 1.3 });
      if (sp > 0.6) { const q = (sp - 0.6) / 0.4; txt(g, 'nondisjuncție:', 850, 150, 21, C.key, { alpha: q }); txt(g, 'ambii omologi\nîn aceeași celulă', 850, 205, 17, C.cream, { alpha: q, w: 700 }); arr(g, 700, 300, 560, 300, C.key, 6, q); }
      // 2: gameții
      const g2 = clamp(u - 1), a2 = ease(g2);
      panel(g, 30, 350, 940, 260, { alpha: Math.max(0.35, a2), stroke: on(b, 1) ? C.hi : undefined, lw: on(b, 1) ? 5 : 3 });
      ell(g, 270, 480, 100, 80, 'rgba(240,104,140,.10)', { alpha: a2, ow: 4, stroke: C.mem });
      chr(g, A, 250, 480, 'm', { s: xy ? 0.7 : 1.1, alpha: a2 }); chr(g, B, 292, 480, 'p', { s: xy ? 0.7 : 1.1, alpha: a2 });
      txt(g, lab.g1, 270, 585, 20, C.cream, { alpha: a2 });
      ell(g, 730, 480, 100, 80, 'rgba(240,104,140,.10)', { alpha: a2, ow: 4, stroke: C.mem, dash: [12, 10] });
      txt(g, '0', 730, 480, 42, C.dim, { alpha: a2 });
      txt(g, lab.g0, 730, 585, 20, C.cream, { alpha: a2 });
      txt(g, xy ? '+ ' + lab.egg : '+ ' + lab.egg, 500, 380, 19, C.hi, { alpha: a2 });
      // 3: zigoții după fecundare
      const g3 = clamp(u - 2), a3 = ease(g3);
      panel(g, 30, 630, 940, 230, { alpha: Math.max(0.35, a3), stroke: on(b, 2) ? C.hi : undefined, lw: on(b, 2) ? 5 : 3 });
      const zx = [270, 730];
      // partenerul normal intră în ambii zigoți
      for (const [k, x] of zx.entries()) {
        const fly = lerp(-120, 0, a3);
        cell(g, x, 735, 150, 85, { alpha: a3 });
        if (k === 0) { chr(g, A, x - 50, 735, 'm', { s: xy ? 0.6 : 0.9, alpha: a3 }); chr(g, B, x, 735, 'p', { s: xy ? 0.6 : 0.9, alpha: a3 }); chr(g, partner[0], x + 50, 735 + fly * 0, partner[1] === 'n' ? 'x' : 'x', { s: xy ? 0.6 : 0.9, alpha: a3 }); }
        else chr(g, partner[0], x, 735, 'x', { s: xy ? 0.6 : 0.9, alpha: a3 });
      }
      txt(g, lab.z1, 270, 840, 21, C.hi, { alpha: a3 });
      txt(g, lab.z0, 730, 840, 21, C.hi, { alpha: a3 });
      txt(g, 'galben = cromozomul adus de gametul normal', 500, 905, 17, C.cream, { w: 700, alpha: a3 });
    },
  };
}

/* ---------- omogen (meioză) vs mozaic (mitoză) (animat) ---------- */
export function mosaic() {
  const cellAt = (g, x, y, n, a, err = false) => {
    cell(g, x, y, 42, 42, { alpha: a, fill: n === 47 ? 'rgba(255,227,110,.20)' : n === 45 ? 'rgba(255,124,144,.18)' : undefined, stroke: n === 47 ? C.hi : n === 45 ? C.bad : C.mem });
    txt(g, String(n), x, y, 21, n === 47 ? C.hi : n === 45 ? C.bad : C.cream, { alpha: a });
  };
  return {
    home: HOME,
    anchors: [[60, 60], [530, 60], [530, 820]],
    draw(g, t, b) {
      bg(g);
      const u = stage(b, t, [[3, 3], [0, 3], [3, 3]], 10);
      // stânga: omogen
      const aL = dimA(b, 0);
      panel(g, 30, 40, 450, 860, { alpha: aL, stroke: on(b, 0) ? C.hi : undefined, lw: on(b, 0) ? 5 : 3 });
      txt(g, 'OMOGEN', 255, 80, 26, C.hi, { alpha: aL });
      txt(g, 'eroare în meioză', 255, 118, 20, C.cream, { alpha: aL });
      txt(g, '→ zigotul are deja 47', 255, 148, 19, C.cream, { alpha: aL, w: 700 });
      cellAt(g, 255, 230, 47, aL);
      arr(g, 255, 285, 255, 340, C.cream, 6, aL);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) cellAt(g, 105 + c * 100, 400 + r * 100, 47, aL);
      txt(g, 'toate celulele: 47', 255, 855, 22, C.hi, { alpha: aL });
      // dreapta: mozaic
      const aR = b.i === 0 ? 0.38 : 1;
      panel(g, 520, 40, 450, 860, { alpha: aR, stroke: on(b, 1) ? C.hi : undefined, lw: on(b, 1) ? 5 : 3 });
      txt(g, 'MOZAIC', 745, 80, 26, C.hi, { alpha: aR });
      txt(g, 'eroare în mitoză, după fecundare', 745, 118, 20, C.cream, { alpha: aR });
      txt(g, '→ zigotul e normal (46)', 745, 148, 19, C.cream, { alpha: aR, w: 700 });
      const s1 = ease(clamp(u)), s2 = ease(clamp(u - 1)), s3 = ease(clamp(u - 2));
      cellAt(g, 745, 230, 46, aR);
      // prima diviziune: 2 celule de 46
      if (s1 > 0) { arr(g, 720, 280, 660, 320, C.cream, 5, s1 * aR); arr(g, 770, 280, 830, 320, C.cream, 5, s1 * aR); cellAt(g, 640, 360, 46, s1 * aR); cellAt(g, 850, 360, 46, s1 * aR); }
      // a doua: dreapta se divide greșit → 47 + 45
      if (s2 > 0) {
        arr(g, 640, 410, 640, 455, C.cream, 5, s2 * aR); cellAt(g, 600, 500, 46, s2 * aR); cellAt(g, 680, 500, 46, s2 * aR);
        arr(g, 850, 410, 850, 455, C.key, 5, s2 * aR); cellAt(g, 810, 500, 47, s2 * aR); cellAt(g, 890, 500, 45, s2 * aR);
        txt(g, 'nondisjuncție', 850, 440, 17, C.key, { alpha: s2 * aR });
        if (s2 > 0.7) { g.save(); g.globalAlpha *= (s2 - 0.7) / 0.3 * aR; g.strokeStyle = C.bad; g.lineWidth = 6; g.beginPath(); g.moveTo(865, 475); g.lineTo(915, 525); g.moveTo(915, 475); g.lineTo(865, 525); g.stroke(); g.restore(); }
      }
      // linii celulare
      if (s3 > 0) {
        const L = [46, 46, 47, 46, 47, 47, 46, 47];
        L.forEach((n, k) => cellAt(g, 595 + (k % 4) * 100, 640 + Math.floor(k / 4) * 100, n, s3 * aR));
        txt(g, '46/47: două linii celulare', 745, 855, 22, C.hi, { alpha: s3 * aR });
      }
    },
  };
}

/* ---------- formele citogenetice pe panouri (cariotip) ---------- */
// sceneOpts: { head: '47,XY,+21', panels: [{ k, t, pct, ... }], foot }
// k: 'set' (list), 'mos' (a, b), 'rob' (der: [mare, mic], rest), 'part' (two, carrier), 'struct' (Turner: iso, del, ring)
export function forms({ spec }) {
  const o = spec.sceneOpts || {}; const P = o.panels || [];
  const n = P.length, w = (940 - (n - 1) * 20) / n;
  const seen = {}; const anchors = (o.map || P.map((_, k) => k)).map((k) => { seen[k] = (seen[k] || 0) + 1; return [30 + k * (w + 20) + 26, 150 + (seen[k] - 1) * 80]; });
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      if (o.head) txt(g, o.head, 500, 60, 30, C.hi);
      P.forEach((p, k) => {
        const x0 = 30 + k * (w + 20), cx = x0 + w / 2, cur = b.i >= 0 && (o.map ? o.map[b.i] === k : b.i === k);
        const lit = b.i < 0 || cur, a = lit ? 1 : 0.38;
        panel(g, x0, 110, w, 700, { alpha: a, stroke: cur ? C.hi : undefined, lw: cur ? 5 : 3 });
        txt(g, wrap(p.t, 18), cx, 175, 22, C.cream, { alpha: a });
        if (p.pct) pill(g, cx, 250, Math.min(w - 40, 170), 50, C.hi, p.pct, { size: 22, alpha: a });
        const cy = 440, s = p.s || 1.1;
        if (p.k === 'set') chrRow(g, p.set, cx, cy, { s, w: 13, dx: p.dx || Math.min(56, (w - 40) / Math.max(1, p.set.length)), alpha: a });
        if (p.k === 'mos') {
          for (const [j, set] of [p.a, p.b].entries()) { const y = 360 + j * 200; cell(g, cx, y + 10, w / 2 - 25, 85, { alpha: a, stroke: j ? C.hi : C.mem }); chrRow(g, set, cx, y, { s: s * 0.75, w: 11, dx: 40, alpha: a }); }
        }
        if (p.k === 'rob') {
          // cromozomul derivat: brațul lung al lui 14 (galben) unit cu brațul lung al lui 21 (roz)
          const dxr = cx - (p.rest.length > 2 ? 90 : 60), d0 = CH[p.der[0]], d1 = CH[p.der[1]];
          chrom(g, dxr, cy, { p: d1.q * s, q: 1, w: 15, col: C.hi, open: 0.14, cen: false, alpha: a });
          chrom(g, dxr, cy, { p: 1, q: d0.q * s, w: 15, col: '#a9c7b6', open: 0.14, alpha: a });
          txt(g, 't(' + p.der[0] + 'q;' + p.der[1] + 'q)', dxr, cy + 140, 18, C.hi, { alpha: a });
          chrRow(g, p.rest, cx + (p.rest.length > 2 ? 40 : 55), cy, { s, w: 13, dx: 46, alpha: a });
        }
        if (p.k === 'part') {
          chrRow(g, p.two, cx - 40, cy, { s, w: 13, dx: 46, alpha: a });
          chrom(g, cx + 70, cy, { p: 24, q: 70, w: 14, col: C.chr, open: 0.14, tipL: C.hi, tipR: C.hi, alpha: a });
          txt(g, 'segment de 18 în plus', cx, cy + 140, 17, C.hi, { alpha: a, w: 700 });
        }
        if (p.k === 'struct') {
          const xs = [cx - w * 0.28, cx, cx + w * 0.28];
          chrom(g, xs[0], cy, { p: 60, q: 60, w: 12, col: C.mat, open: 0.12, alpha: a }); txt(g, 'izo Xq', xs[0], cy + 110, 16, C.cream, { alpha: a });
          chrom(g, xs[1], cy, { p: 14, q: 66, w: 12, col: C.mat, open: 0.12, alpha: a }); txt(g, 'deleție', xs[1], cy + 110, 16, C.cream, { alpha: a });
          ell(g, xs[2], cy + 10, 30, 42, null, { alpha: a, ow: 11, stroke: C.mat }); txt(g, 'inel', xs[2], cy + 110, 16, C.cream, { alpha: a });
        }
        if (p.f) txt(g, wrap(p.f, 20), cx, 700, 19, C.hi, { alpha: a, w: 800 });
      });
      if (o.foot) txt(g, o.foot, 500, 870, 19, C.cream, { w: 700 });
    },
  };
}

/* ---------- tabelul aneuploidiilor din caiet (static) ---------- */
// sceneOpts: { map: [[[rând, coloană], …] pt punctul 0, …] }
const TAB = [
  ['monosomii', '—', 'Turner (45,X)'],
  ['trisomii', 'Down (trisomia 21)\nPatau (trisomia 13)\nEdwards (trisomia 18)', 'trisomia X (47,XXX)\nKlinefelter (47,XXY)\nJacob (47,XYY)'],
  ['tetrasomii', '—', '48,XXXY · 48,XXYY'],
  ['pentasomii', '—', '49,XXXXY'],
];
export function syntab({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [];
  const xs = [30, 260, 615], ws = [230, 355, 355], ys = [130, 250, 560, 680], hs = [120, 310, 120, 120];
  const anchors = map.map((cells) => { const [r, c] = cells[0]; return [xs[c] + 22, ys[r] + 24]; });
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      ['Aneuploidii', 'Sindroame autozomale', 'Sindroame heterozomale'].forEach((h, c) => { pill(g, xs[c] + ws[c] / 2, 80, ws[c] - 10, 70, C.mem, h, { size: 20 }); });
      TAB.forEach((row, r) => row.forEach((s, c) => {
        const lit = b.i >= 0 && (map[b.i] || []).some(([rr, cc]) => rr === r && cc === c);
        const a = b.i < 0 || lit ? 1 : 0.42;
        panel(g, xs[c], ys[r], ws[c], hs[r] - 10, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3, fill: lit ? 'rgba(255,227,110,.10)' : undefined });
        txt(g, s, xs[c] + ws[c] / 2, ys[r] + (hs[r] - 10) / 2, c === 0 ? 22 : 20, s === '—' ? C.dim : c === 0 ? C.hi : C.cream, { alpha: a, w: c === 0 ? 800 : 700 });
      }));
      txt(g, 'caietul, pag. 33', 500, 860, 18, C.dim);
    },
  };
}

/* ---------- corpul cu semnele (static) ---------- */
// sceneOpts: { sex: 'f' | 'm', kar: '47,XX,+21', marks: [[regiune, text, punct]], insets: ['fist'|'palm'|'brahi'|'dolico'|'micro'] }
const REG = { skull: [0, -345], eyes: [0, -292], face: [0, -258], ears: [-52, -285], neck: [0, -212], chest: [-26, -150], heart: [24, -140], hands: [-128, -10], belly: [0, -70], kidney: [32, -62], gonads: [0, 18], legs: [-40, 150], feet: [40, 268], brain: [28, -332], body: [0, -100], skin: [62, -40], elbow: [-100, -95] };
function person(g, x, y, sex, a) {
  g.save(); g.globalAlpha *= a;
  const skin = '#f2c9a5', cloth = sex === 'f' ? '#c98fd6' : '#7fb3e6';
  // picioare
  for (const sd of [-1, 1]) { g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 46; g.beginPath(); g.moveTo(x + sd * 34, y + 40); g.lineTo(x + sd * 42, y + 255); g.stroke(); g.strokeStyle = skin; g.lineWidth = 36; g.stroke(); g.restore(); ell(g, x + sd * 52, y + 270, 34, 16, '#6b4a3a', { ow: 4 }); }
  // brațe
  for (const sd of [-1, 1]) { g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 36; g.beginPath(); g.moveTo(x + sd * 70, y - 175); g.lineTo(x + sd * 122, y - 20); g.stroke(); g.strokeStyle = skin; g.lineWidth = 27; g.stroke(); g.restore(); ell(g, x + sd * 126, y - 10, 20, 22, skin, { ow: 4 }); }
  // trunchi
  g.save(); g.fillStyle = cloth; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(x - 78, y - 200, 156, 250, 40); g.fill(); g.stroke(); g.restore();
  // gât + cap
  g.save(); g.fillStyle = skin; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.roundRect(x - 20, y - 232, 40, 40, 8); g.fill(); g.stroke(); g.restore();
  ell(g, x, y - 298, 68, 76, skin, { ow: 5 });
  dot(g, x - 24, y - 300, 6, OUT, { ow: 0 }); dot(g, x + 24, y - 300, 6, OUT, { ow: 0 });
  g.save(); g.strokeStyle = OUT; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(x, y - 268, 16, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); g.restore();
  ell(g, x - 68, y - 298, 12, 18, skin, { ow: 4 }); ell(g, x + 68, y - 298, 12, 18, skin, { ow: 4 });
  g.restore();
}
function inset(g, kind, x, y, w, h, a, lit) {
  panel(g, x, y, w, h, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3 });
  const cx = x + w / 2, cy = y + h / 2 - 12;
  g.save(); g.globalAlpha *= a;
  const skin = '#f2c9a5';
  if (kind === 'fist') {
    // pumn văzut din față: degetele 3 și 4 (piele) îndoite în palmă, degetele 2 și 5 (galbene) trec oblic peste ele
    g.save(); g.fillStyle = skin; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.roundRect(cx - 70, cy - 10, 140, 90, 30); g.fill(); g.stroke(); g.restore();
    for (const dx of [-14, 14]) { g.save(); g.fillStyle = skin; g.strokeStyle = OUT; g.lineWidth = 4; g.beginPath(); g.roundRect(cx + dx - 13, cy - 40, 26, 58, 12); g.fill(); g.stroke(); g.restore(); }
    txt(g, '3', cx - 14, cy - 20, 14, OUT, { stroke: false }); txt(g, '4', cx + 14, cy - 20, 14, OUT, { stroke: false });
    for (const [x0, y0, x1, y1, n] of [[cx - 62, cy - 34, cx + 4, cy + 6, '2'], [cx + 62, cy - 34, cx - 4, cy + 6, '5']]) { g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 28; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = C.hi; g.lineWidth = 19; g.stroke(); g.restore(); txt(g, n, x0, y0, 14, OUT, { stroke: false }); }
    txt(g, 'degetele 2 și 5 peste 3 și 4', cx, y + h - 22, 16, C.cream, { w: 700 });
  } else if (kind === 'palm') {
    g.save(); g.fillStyle = skin; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.roundRect(cx - 55, cy - 20, 110, 90, 22); g.fill(); g.stroke(); g.restore();
    for (let k = 0; k < 4; k++) { const fx = cx - 40 + k * 27, curve = k === 3 ? 12 : 0; g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 22; g.beginPath(); g.moveTo(fx, cy - 18); g.lineTo(fx + curve, cy - 58); g.stroke(); g.strokeStyle = skin; g.lineWidth = 14; g.stroke(); g.restore(); }
    g.save(); g.strokeStyle = C.key; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 52, cy + 14); g.lineTo(cx + 52, cy + 10); g.stroke(); g.restore();
    txt(g, 'plică simiană · degete scurte', cx, y + h - 22, 16, C.cream, { w: 700 });
  } else {
    // craniul văzut de sus: brahi (scurt, rotund), dolico (lung), micro (mic + defect de scalp)
    const [rx, ry, lab] = kind === 'brahi' ? [56, 46, 'brahicefalie (cap scurt)'] : kind === 'dolico' ? [40, 66, 'dolicocefalie (cap lung)'] : [38, 40, 'microcefalie, defecte de scalp'];
    ell(g, cx, cy + 6, rx, ry, skin, { ow: 5 });
    txt(g, 'față', cx, cy + 6 - ry - 16, 14, C.dim, { w: 700 });
    if (kind === 'micro') ell(g, cx + 6, cy - 4, 12, 9, '#d0606d', { ow: 3 });
    txt(g, lab, cx, y + h - 22, 16, C.cream, { w: 700 });
  }
  g.restore();
}
export function body({ spec }) {
  const o = spec.sceneOpts || {}; const marks = o.marks || []; const ins = o.insets || [];
  const PX = 245, PY = 520;
  const np = Math.max(0, ...marks.map((m) => m[2])) + 1;
  const anchors = []; for (let k = 0; k < np; k++) { const m = marks.find((mm) => mm[2] === k); anchors.push(m ? [PX + REG[m[0]][0] - 40, PY + REG[m[0]][1] - 10] : [470, 60]); }
  const iy = 650, ih = 250;
  const yTop = 140, yBot = ins.length ? 620 : 880, dy = marks.length > 1 ? (yBot - yTop) / (marks.length - 1) : 0;
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      if (o.kar) pill(g, 720, 60, 420, 64, C.hi, o.kar, { size: 28 });
      person(g, PX, PY, o.sex || 'm', 1);
      marks.forEach(([reg, label, k], j) => {
        const [rx, ry] = REG[reg]; const px = PX + rx, py = PY + ry; const y = yTop + j * dy;
        const lit = b.i < 0 || b.i === k, a = lit ? 1 : 0.35;
        lead(g, px, py, 505, y, a);
        dot(g, px, py, 8, b.i === k ? C.hi : C.key, { alpha: a });
        txt(g, wrap(label, 34), 515, y, label.length > 34 ? 16 : 18, b.i === k ? C.hi : C.cream, { align: 'left', alpha: a, w: 700 });
        if (b.i === k) ring(g, px, py, 34, 34, st(b, k));
      });
      const n = ins.length, iw = n ? (500 - (n - 1) * 16) / n : 0;
      ins.forEach((kind, j) => { const k = (o.insetPt || [])[j]; inset(g, kind, 470 + j * (iw + 16), iy, iw, ih, b.i < 0 || k === undefined || b.i === k ? 1 : 0.4, b.i === k); });
    },
  };
}

/* ---------- trei coloane comparative (static) ---------- */
// sceneOpts: { cols: [[titlu, [itemi]], …×3], map: [[[col, item], …] pt punctul 0, …], foot, small }
export function cols3({ spec }) {
  const o = spec.sceneOpts || {}; const cols = o.cols || []; const map = o.map || [];
  const nmax = Math.max(1, ...cols.map((c) => c[1].length)); const dy = Math.min(92, 740 / nmax);
  const anchors = map.map((pairs) => { const [c, i] = pairs[0] || [0, 0]; return [20 + c * 325, 135 + i * dy - dy / 2 + 6]; });
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      cols.forEach(([h, items], c) => {
        const x0 = 20 + c * 325, w = 310;
        panel(g, x0, 30, w, 860);
        pill(g, x0 + w / 2, 75, w - 30, 58, [C.key, C.pat, C.hi][c % 3], h, { size: 21, col: c === 2 ? OUT : '#fff' });
        items.forEach((s, k) => {
          const y = 140 + k * dy, lit = b.i >= 0 && (map[b.i] || []).some(([cc, ii]) => cc === c && ii === k), a = b.i < 0 || lit ? 1 : 0.42;
          pill(g, x0 + w / 2, y + dy / 2 - 10, w - 26, dy - 12, lit ? C.hi : 'rgba(127,214,160,.20)', null, { r: 14, ow: lit ? 4 : 2, alpha: a });
          txt(g, wrap(s, o.small ? 30 : 26), x0 + w / 2, y + dy / 2 - 10, s.length > (o.small ? 30 : 26) ? (o.small ? 14 : 15) : (o.small ? 16 : 17), lit ? OUT : C.cream, { stroke: !lit, w: 700, alpha: a });
        });
      });
      if (o.foot) txt(g, o.foot, 500, 915, 17, C.hi);
    },
  };
}

/* ---------- heterozomale: severitatea crește cu numărul de X (static) ---------- */
export function xgrad() {
  return {
    home: HOME,
    anchors: [[50, 60], [50, 370], [50, 690]],
    draw(g, t, b) {
      bg(g);
      // 1: autozomale vs heterozomale
      const a0 = dimA(b, 0);
      panel(g, 30, 40, 940, 280, { alpha: a0, stroke: on(b, 0) ? C.hi : undefined, lw: on(b, 0) ? 5 : 3 });
      txt(g, 'severitate', 500, 78, 21, C.hi, { alpha: a0 });
      g.save(); g.globalAlpha *= a0; const gr = g.createLinearGradient(100, 0, 900, 0); gr.addColorStop(0, '#7fe0a0'); gr.addColorStop(1, '#ff6b5e'); g.fillStyle = gr; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.roundRect(100, 120, 800, 40, 20); g.fill(); g.stroke(); g.restore();
      pill(g, 260, 230, 300, 64, C.pat, 'heterozomale', { size: 22, col: '#fff', alpha: a0 });
      pill(g, 740, 230, 300, 64, C.key, 'autozomale', { size: 22, col: '#fff', alpha: a0 });
      txt(g, 'prognostic mai bun', 260, 288, 17, C.cream, { alpha: a0, w: 700 });
      txt(g, 'prognostic rezervat', 740, 288, 17, C.cream, { alpha: a0, w: 700 });
      // 2: mai mulți X = mai sever
      const a1 = dimA(b, 1);
      panel(g, 30, 340, 940, 300, { alpha: a1, stroke: on(b, 1) ? C.hi : undefined, lw: on(b, 1) ? 5 : 3 });
      const K = [['47,XXY', ['X', 'X', 'Y']], ['48,XXXY', ['X', 'X', 'X', 'Y']], ['49,XXXXY', ['X', 'X', 'X', 'X', 'Y']]];
      K.forEach(([f, set], k) => { const cx = 200 + k * 300; chrRow(g, set.map((c, j) => [c, c === 'Y' ? 'p' : j ? 'x' : 'm']), cx, 470, { s: 0.6, w: 10, dx: 32, alpha: a1 }); txt(g, f, cx, 590, 24, C.hi, { alpha: a1 }); });
      arr(g, 130, 380, 870, 380, C.key, 7, a1);
      txt(g, 'mai mulți X → dizabilitate intelectuală și dismorfie mai mari', 500, 620, 18, C.cream, { alpha: a1, w: 700 });
      // 3: tetra- / pentasomii doar heterozomale
      const a2 = dimA(b, 2);
      panel(g, 30, 660, 940, 240, { alpha: a2, stroke: on(b, 2) ? C.hi : undefined, lw: on(b, 2) ? 5 : 3 });
      txt(g, 'tetrasomii: 48,XXXY · 48,XXYY', 500, 735, 24, C.cream, { alpha: a2 });
      txt(g, 'pentasomii: 49,XXXXY', 500, 795, 24, C.cream, { alpha: a2 });
      txt(g, 'doar la cromozomii sexuali', 500, 855, 21, C.hi, { alpha: a2 });
    },
  };
}

/* ---------- riscul de recurență în sindromul Down (static) ---------- */
const RISK = [['trisomie liberă', '~1%', 0.06], ['mozaicism', '< 0,1%', 0.012], ['translocație: mama purtătoare', '~10%', 0.18], ['translocație: tatăl purtător', '~1%', 0.06], ['t(21;21) la un părinte', '100%', 1]];
export function risk({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [[0, 1], [2, 3], [4]];
  const y0 = 150, dy = 140;
  const anchors = map.map((rs) => [40, y0 + rs[0] * dy - 40]);
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      txt(g, 'riscul de a avea încă un copil cu Down', 500, 60, 24, C.hi);
      RISK.forEach(([lab, v, f], k) => {
        const y = y0 + k * dy, lit = b.i < 0 || (map[b.i] || []).includes(k), a = lit ? 1 : 0.38;
        txt(g, lab, 70, y - 30, 21, C.cream, { align: 'left', alpha: a });
        g.save(); g.globalAlpha *= a; g.fillStyle = 'rgba(230,255,240,.06)'; g.strokeStyle = 'rgba(200,255,225,.2)'; g.lineWidth = 3; g.beginPath(); g.roundRect(70, y, 720, 44, 18); g.fill(); g.stroke();
        g.fillStyle = f >= 1 ? C.key : f > 0.1 ? '#ffb35c' : C.ok; g.strokeStyle = OUT; g.lineWidth = 4; g.beginPath(); g.roundRect(70, y, Math.max(26, 720 * f), 44, 18); g.fill(); g.stroke(); g.restore();
        txt(g, v, 870, y + 22, 28, C.hi, { alpha: a });
      });
    },
  };
}

/* ---------- purtătorul de translocație robertsoniană 13/21: 6 gameți (static, ca pe tabla de la LP) ---------- */
// sceneOpts: { map: [[rânduri pt punctul 0], …], 'c' = celula purtătorului }
const SAGE = '#a9c7b6';
function derRob(g, x, y, s, a) { chrom(g, x, y, { p: 40 * s, q: 1, w: 12 * Math.sqrt(s), col: C.mat, open: 0.14, cen: false, alpha: a }); chrom(g, x, y, { p: 1, q: 76 * s, w: 12 * Math.sqrt(s), col: SAGE, open: 0.14, alpha: a }); }
const SEG = [
  [['13', '21'], 'normal', true], [['der'], 'purtător echilibrat · fenotip normal', true],
  [['13', 'der'], 'trisomie 13 prin translocație (Patau)', true], [['21', 'der'], 'trisomie 21 prin translocație (Down)', true],
  [['13'], 'monosomie 21', false], [['21'], 'monosomie 13', false],
];
export function robseg({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [['c'], [0, 1], [2, 3], [4, 5]];
  const y0 = 120, dy = 128;
  const anchors = map.map((m) => (m[0] === 'c' ? [40, 60] : [345, y0 + m[0] * dy - 40]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      const litC = b.i < 0 || (map[b.i] || []).includes('c');
      panel(g, 30, 40, 290, 860, { alpha: litC ? 1 : 0.5, stroke: b.i >= 0 && litC ? C.hi : undefined, lw: b.i >= 0 && litC ? 5 : 3 });
      txt(g, 'părintele purtător', 175, 85, 21, C.hi, { alpha: litC ? 1 : 0.5 });
      cell(g, 175, 330, 120, 150, { alpha: litC ? 1 : 0.5 });
      chrom(g, 115, 300, { p: 12, q: 76, w: 12, col: SAGE, open: 0.14, sat: true, alpha: litC ? 1 : 0.5 }); txt(g, '13', 115, 420, 17, C.cream, { alpha: litC ? 1 : 0.5 });
      chrom(g, 175, 300, { p: 9, q: 40, w: 12, col: C.mat, open: 0.14, sat: true, alpha: litC ? 1 : 0.5 }); txt(g, '21', 175, 420, 17, C.cream, { alpha: litC ? 1 : 0.5 });
      derRob(g, 235, 300, 1, litC ? 1 : 0.5); txt(g, 'der', 235, 420, 17, C.cream, { alpha: litC ? 1 : 0.5 });
      txt(g, '45 de cromozomi\nfenotip normal', 175, 560, 20, C.cream, { alpha: litC ? 1 : 0.5 });
      txt(g, 'der = 13q + 21q\nbrațele p se pierd', 175, 680, 18, C.hi, { alpha: litC ? 1 : 0.5, w: 700 });
      txt(g, '+ gamet normal\n(13, 21)', 175, 820, 18, C.cream, { alpha: litC ? 1 : 0.5, w: 700 });
      SEG.forEach(([set, lab, ok], k) => {
        const y = y0 + k * dy, lit = b.i < 0 || (map[b.i] || []).includes(k), a = lit ? 1 : 0.38;
        panel(g, 340, y - 55, 630, 112, { alpha: a, stroke: b.i >= 0 && lit ? C.hi : undefined, lw: b.i >= 0 && lit ? 4 : 3 });
        set.forEach((c, j) => { const x = 385 + j * 46; if (c === 'der') derRob(g, x, y - 16, 0.62, a); else chrom(g, x, y - 16, { p: c === '13' ? 8 : 6, q: c === '13' ? 48 : 26, w: 10, col: c === '13' ? SAGE : C.mat, open: 0.14, sat: true, alpha: a }); });
        arr(g, 480, y, 540, y, C.cream, 5, a);
        txt(g, wrap(lab, 26), 560, y, 19, ok ? C.cream : C.bad, { align: 'left', alpha: a, w: 800 });
        if (!ok) { g.save(); g.globalAlpha *= a; g.strokeStyle = C.bad; g.lineWidth = 6; g.beginPath(); g.moveTo(915, y - 22); g.lineTo(955, y + 22); g.moveTo(955, y - 22); g.lineTo(915, y + 22); g.stroke(); g.restore(); }
      });
    },
  };
}
