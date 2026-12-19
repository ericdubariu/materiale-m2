// Scenele specifice Farmacologie M2 · LP 1: sinapsa glutamatergică (AMPA, NMDA, astrocitul) și cafeina pe receptorii adenozinici.
import { HOME, C, OUT, clamp, lerp, ease, REDUCED, bg, panel, P, txt, pill, dot, ell, arr, cross, receptor, channel, membrane, paint, blob, bb } from './fk.js';
import { M, terminal, postcell, vesicle, RECX, CLEFT, bindGlow } from './sm.js';

const fr = (x) => x - Math.floor(x);
const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const GLU = '#f2c14e', GLN = '#7be07b';

/* =================================================== GLUTAMATUL: sinteza, AMPA, NMDA (Mg²⁺), astrocitul */
export function glu({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  const PRE = [300, 190], AST = [810, 220], AMPA = [330, 560], NMDA = [640, 560];
  return {
    home: HOME,
    anchors: [[PRE[0] - 150, PRE[1] + 80], [AMPA[0] - 80, AMPA[1] - 70], [NMDA[0] + 80, NMDA[1] - 70], [AST[0] - 120, AST[1] - 140], [500, 860]],
    phase: (i) => ['sinteza: glutaminaza, VGLUT', 'AMPA / kainat: Na⁺ intră', 'NMDA: glutamat + voltaj', 'recaptarea: EAAT, astrocitul', 'excitotoxicitatea'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 5, 0.75);
      // celula postsinaptică
      g.save(); g.fillStyle = M.post; g.fillRect(40, 560, 920, 374); g.restore();
      membrane(g, 40, 960, 560, { h: 56 });
      // terminația presinaptică (simplificată)
      paint(g, blob(PRE[0], PRE[1], 240, 150, 0, 0, 0.04, 14, 2), M.pre, M.preS, '#fff2c4', bb(PRE[0], PRE[1], 240, 150), OUT, 6);
      txt(g, 'terminația', PRE[0] + 10, PRE[1] - 96, 19, C.cream);
      pill(g, PRE[0] - 120, PRE[1] - 30, 136, 40, '#d9f5c9', 'glutamină', { size: 18 });
      arr(g, PRE[0] - 50, PRE[1] - 30, PRE[0] + 10, PRE[1] - 30, OUT, 5, 1);
      txt(g, 'glutaminază', PRE[0] - 20, PRE[1] - 62, 18, '#7a3d10', { stroke: false });
      pill(g, PRE[0] + 80, PRE[1] - 30, 136, 40, GLU, 'glutamat', { size: 18 });
      vesicle(g, PRE[0] - 40, PRE[1] + 70, 1, GLU); vesicle(g, PRE[0] + 70, PRE[1] + 80, 1, GLU);
      txt(g, 'VGLUT', PRE[0] + 170, PRE[1] + 70, 19, OUT, { stroke: false });
      // astrocitul
      paint(g, blob(AST[0], AST[1], 150, 170, 0, 0, 0.08, 14, 5), M.glia, M.gliaS, '#eaffd6', bb(AST[0], AST[1], 150, 170), OUT, 6);
      txt(g, 'astrocit', AST[0], AST[1] - 130, 20, OUT, { stroke: false });
      pill(g, AST[0], AST[1] - 20, 210, 40, '#ffffff', 'glutamin-sintetază', { size: 17 });
      pill(g, AST[0] - 40, AST[1] + 110, 92, 34, '#3fe0c5', 'EAAT', { size: 17 });
      // glutamatul eliberat în fantă
      const rel = S(1);
      const CL = CLEFT.map(([x, y]) => [lerp(260, 740, (x - 300) / 420), 470 + (y - 452) * 0.4]);
      CL.forEach((p, k) => { if (k > 13) return; let q = mix([PRE[0], 330], p, ease(rel)); const s4 = S(3); if (s4 > 0 && k % 2 === 0) q = mix(q, [AST[0] - 40, AST[1] + 110], ease(s4)); if (rel > 0.02) dot(g, q[0], q[1], 8, GLU, { ow: 2, alpha: s4 > 0.95 && k % 2 === 0 ? 0 : 1 }); });
      // glutamina se întoarce în terminație
      const s4 = S(3); if (s4 > 0.01) { for (let k = 0; k < 3; k++) { const u = still ? 0.5 + k * 0.15 : fr(t * 0.35 + k / 3); const p = mix([AST[0] - 80, AST[1] - 20], [PRE[0] + 160, PRE[1] - 60], u); dot(g, p[0], p[1], 8, GLN, { ow: 2, alpha: s4 }); } arr(g, AST[0] - 100, AST[1] - 50, PRE[0] + 190, PRE[1] - 80, GLN, 5, s4 * 0.9); txt(g, 'glutamina se întoarce', 600, 60, 18, GLN, { alpha: s4 }); }
      // AMPA
      const aOpen = S(1); channel(g, AMPA[0], AMPA[1], aOpen, '#ff9a4a', { s: 0.75 });
      txt(g, 'AMPA / kainat', AMPA[0], AMPA[1] + 70, 20, OUT, { stroke: false });
      if (aOpen > 0.3 && !still) for (let k = 0; k < 3; k++) { const u = fr(t * 0.8 + k / 3); dot(g, AMPA[0] + (k - 1) * 6, lerp(470, 680, u), 8, M.na, { ow: 2 }); }
      txt(g, 'Na⁺', AMPA[0] - 60, 500, 19, M.na);
      // NMDA cu Mg²⁺
      const nOpen = S(2); channel(g, NMDA[0], NMDA[1], nOpen, '#c57bff', { s: 0.75 });
      txt(g, 'NMDA', NMDA[0], NMDA[1] + 70, 20, OUT, { stroke: false });
      const mgY = lerp(NMDA[1], 440, ease(nOpen)); dot(g, NMDA[0] + (nOpen > 0.5 ? 40 : 0), mgY, 14, M.mg, { ow: 3 }); txt(g, 'Mg²⁺', NMDA[0] + 58, mgY - 22, 18, '#e6e6f0');
      if (nOpen > 0.5 && !still) for (let k = 0; k < 4; k++) { const u = fr(t * 0.8 + k / 4); dot(g, NMDA[0] + (k - 1.5) * 5, lerp(470, 680, u), 8, k % 2 ? M.ca : M.na, { ow: 2 }); }
      txt(g, 'Na⁺, K⁺, Ca²⁺', NMDA[0] + 140, 640, 18, OUT, { stroke: false });
      // depolarizarea (săgeata de la AMPA la NMDA)
      if (aOpen > 0.6) { arr(g, AMPA[0] + 60, 680, NMDA[0] - 60, 680, OUT, 6, clamp((aOpen - 0.6) * 2.5)); txt(g, 'depolarizare', (AMPA[0] + NMDA[0]) / 2, 712, 19, OUT, { stroke: false }); }
      // excitotoxicitatea
      const s5 = S(4); if (b.i === 4 || still) { pill(g, 500, 840, 520, 56, s5 > 0.5 ? '#ff8a8a' : '#ffd9cf', 'exces → excitotoxicitate', { size: 21 }); }
    },
  };
}

/* =================================================== CAFEINA: adenozina = frâna; cafeina ridică frâna */
export function caf({ spec }) {
  const o = spec.sceneOpts || {}; const still = !!o.still;
  const A1 = [640, 430];
  return {
    home: HOME, anchors: [[772, 74], [A1[0] + 70, A1[1] - 90], [A1[0] - 90, A1[1] + 60], [840, 228]],
    phase: (i) => ['adenozina crește în timpul zilei', 'adenozina pe A1 / A2A = frâna', 'cafeina blochează receptorul', 'la doze mari: PDE-4 și Ca²⁺'][i] || '',
    draw(g, t, b) {
      bg(g);
      const S = still ? () => 1 : P(b, t, 3, 0.75);
      const s0 = S(0), s1 = S(1), s2 = S(2);
      postcell(g, 0); terminal(g, 0);
      txt(g, 'terminația presinaptică', 540, 112, 20, C.cream, { w: 700 });
      RECX.forEach((x) => receptor(g, x, 612, '#8fb8ff', '', { s: 0.75 }));
      [[330, 300], [450, 245], [560, 300]].forEach(([x, y]) => vesicle(g, x, y, 1, M.nt));
      // receptorul A1 pe membrana presinaptică (buzunarul în jos, spre fantă)
      g.save(); g.translate(A1[0], A1[1]); g.rotate(Math.PI); receptor(g, 0, 0, '#d4b8ff', '', { s: 0.7 }); g.restore();
      txt(g, 'A1 / A2A', A1[0] + 98, A1[1] - 38, 20, OUT, { stroke: false });
      // ceasul zilei: ATP → adenozină
      panel(g, 760, 60, 220, 150, { fill: 'rgba(255,236,200,.08)', stroke: b.i === 0 ? C.hi : 'rgba(255,225,180,.3)', lw: b.i === 0 ? 5 : 3 });
      txt(g, 'ATP → adenozină', 870, 92, 18, C.cream);
      const lvl = still ? 1 : s0; g.save(); g.fillStyle = 'rgba(184,164,236,.35)'; g.fillRect(790, 182 - 64 * lvl, 160, 64 * lvl); g.restore();
      txt(g, 'dimineața → seara', 870, 198, 16, C.dim, { w: 700 });
      // mecanismele 2 și 3, la doze mari: PDE-4 inhibată → AMPc ↑; Ca²⁺ din reticulul sarcoplasmatic
      { const hi = b.i === 3; const al = b.i < 0 || still || hi ? 1 : 0.45; panel(g, 838, 226, 146, 196, { fill: 'rgba(255,236,200,.08)', stroke: hi ? C.hi : 'rgba(255,225,180,.3)', lw: hi ? 5 : 3, alpha: al, r: 18 }); txt(g, 'la doze mari', 920, 262, 16, C.cream, { alpha: al }); txt(g, 'PDE-4 inhibată', 911, 292, 16, '#e0b07a', { alpha: al, w: 700, maxW: 136 }); txt(g, '→ AMPc ↑', 911, 318, 16, '#e0b07a', { alpha: al, w: 700 }); txt(g, 'bronhodilatație', 911, 346, 15, C.dim, { alpha: al, w: 700, maxW: 136 }); txt(g, 'Ca²⁺ ↑ în mușchi', 911, 392, 16, '#ffe36e', { alpha: al, w: 700, maxW: 136 }); }
      // adenozina în fantă și pe receptor
      const nA = Math.round(8 * s0); for (let k = 0; k < nA; k++) { const p = CLEFT[k]; dot(g, p[0], p[1], 9, M.ado, { ow: 2 }); }
      const onRec = s1 * (1 - s2); if (onRec > 0.02) dot(g, A1[0], A1[1] + 52, 12, M.ado, { ow: 3, alpha: onRec });
      // cafeina ocupă receptorul
      if (s2 > 0.01) { const p = mix([A1[0] + 200, A1[1] + 120], [A1[0], A1[1] + 52], ease(s2)); g.save(); g.translate(p[0], p[1]); const q = new Path2D(); q.roundRect(-13, -13, 26, 26, 6); paint(g, q, M.caf, null, null, [-13, -13, 26, 26], OUT, 3); g.restore(); txt(g, 'cafeina', p[0] + 62, p[1] + 4, 20, '#e0b07a', { alpha: s2 }); }
      // frâna pe eliberare: în funcție de stare, mai mulți / mai puțini neurotransmițători ies
      const brake = s1 * (1 - s2);
      const rate = still ? (o.state === 'brake' ? 0.25 : 1) : 1 - 0.75 * brake;
      const n = Math.round(10 * rate); for (let k = 0; k < n; k++) { const u = still ? (k + 0.5) / n : fr(t * 0.5 + k / n); const p = mix([420, 420], CLEFT[(k + 5) % 16], u); dot(g, p[0], p[1], 8, M.nt, { ow: 2 }); }
      if (brake > 0.05 && !(still && o.state !== 'brake')) { g.save(); g.globalAlpha = clamp(brake); g.strokeStyle = C.key; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(360, 440); g.lineTo(480, 440); g.stroke(); g.restore(); txt(g, 'frână: mai puțin glutamat, dopamină, acetilcolină', 410, 550, 18, '#ffb3ab', { alpha: brake }); }
      if (s2 > 0.5) txt(g, 'frâna ridicată: eliberare ↑', 410, 550, 19, '#b8f5cf', { alpha: clamp((s2 - 0.5) * 2) });
      bindGlow(g, 0.3 + 0.7 * rate * (b.i < 0 ? 0.5 : 1) * (s2 > 0.5 ? 1 : 0.3), t);
    },
  };
}
