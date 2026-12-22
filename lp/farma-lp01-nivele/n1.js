// Scenele proprii Farmacologie LP 1: amfetamina (cei 4 pași), cocaina (recaptarea + canalele de Na⁺), cafeina pe receptorii adenozinici.
// După figurile din LP 1 (p. 10, 14) și textul materialului suport.
import { HOME, C, OUT, INK, culo, clamp, lerp, ease, REDUCED, panel, P, txt, pill, dot, ell, arr, cross, receptor, channel, paint } from './fk.js';
import { M, terminal, postcell, vesicle, bindGlow, RECX, CLEFT, CYTO } from './sm.js';

const fr = (x) => x - Math.floor(x);
const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const TL = [235, 405], TR = [765, 405];   // transportorii de pe membrana presinaptică

// blocarea: linie de la medicament spre țintă, terminată cu bară
function inh(g, x0, y0, x1, y1, a, col = C.med) {
  if (a <= 0.02) return; const an = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2, r = 20;
  g.save(); g.globalAlpha = clamp(a); g.lineCap = 'round';
  for (const [c, w] of [[INK, 14], [culo(col), 8]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.moveTo(x1 - Math.cos(an) * r, y1 - Math.sin(an) * r); g.lineTo(x1 + Math.cos(an) * r, y1 + Math.sin(an) * r); g.stroke(); }
  g.restore();
}
// transportorul: două jumătăți așezate în membrană
function tran(g, x, y, rot) {
  g.save(); g.translate(x, y); g.rotate(rot);
  for (const d of [-1, 1]) { const p = new Path2D(); p.roundRect(d < 0 ? -31 : 5, -36, 26, 72, 10); paint(g, p, C.tran, null, null, [-31, -36, 62, 72], OUT, 4); }
  g.restore();
}
function drug(g, x, y, a = 1, r = 13) { g.save(); g.globalAlpha = clamp(a); const q = new Path2D(); q.roundRect(x - r, y - r, r * 2, r * 2, 6); paint(g, q, C.med, null, null, [x - r, y - r, r * 2, r * 2], OUT, 3); g.restore(); }
function legend(g, rows) { rows.forEach(([kind, col, s], k) => { const y = 745 + k * 48; if (kind === 'med') drug(g, 175, y); else dot(g, 175, y, 11, col, { ow: 3 }); txt(g, s, 204, y, 21, OUT, { stroke: false, align: 'left', w: 700, maxW: 660 }); }); }
function base(g) {
  postcell(g, 0); terminal(g, 0);
  RECX.forEach((x) => receptor(g, x, 612, C.rec, '', { s: 0.75 }));
  txt(g, 'terminația\npresinaptică', 250, 82, 20, OUT, { w: 700 });
  txt(g, 'receptori', 815, 645, 20, OUT, { stroke: false, w: 700 });
  txt(g, 'celula postsinaptică', 500, 700, 20, OUT, { stroke: false, w: 700 });
}

/* =================================================== AMFETAMINA */
export function amph() {
  const V = [500, 322];
  return {
    home: HOME, anchors: [[178, 345], [420, 300], [408, 140], [838, 345]],
    phase: (i) => ['1 · intră prin transportor', '2 · blochează VMAT-2', '3 · blochează MAO', '4 · transportorul inversat'][i] || '',
    draw(g, t, b) {
      const S = P(b, t, 4, 0.75), s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3);
      base(g); txt(g, 'fanta sinaptică', 925, 500, 19, OUT, { w: 700 });
      txt(g, 'DAT\nNET\nSERT', 95, 400, 21, 'verde'); txt(g, 'DAT\nNET\nSERT', 930, 400, 21, 'verde');
      tran(g, ...TL, -0.55); tran(g, ...TR, 0.55);
      // MAO, vezicula cu VMAT-2
      pill(g, 500, 140, 100, 48, C.enz, 'MAO', { size: 21, r: 24 });
      vesicle(g, V[0], V[1], 0, M.nt); ell(g, V[0], V[1], 54, 54, M.ves, { ow: 5 });
      pill(g, V[0], V[1] - 52, 34, 34, C.tran, '', { r: 8, ow: 4 }); txt(g, 'VMAT-2', 578, 272, 20, 'verde');
      const nv = Math.round(9 - 6 * s1); for (let k = 0; k < nv; k++) dot(g, V[0] + Math.cos(k * 2.4) * (12 + (k % 3) * 11), V[1] + 6 + Math.sin(k * 2.4) * (10 + (k % 3) * 9), 8, M.nt, { ow: 2 });
      // 1 · recaptarea blocată; amfetamina trece prin transportor în neuron
      if (s0 < 0.98) arr(g, 345, 512, 268, 442, C.da, 6, 1 - s0);
      if (s0 > 0.02) { arr(g, 345, 512, 268, 442, C.da, 6, 0.55 * s0); cross(g, 306, 477, 15, C.med, s0); }
      txt(g, 'recaptarea', 410, 530, 19, OUT, { w: 700, alpha: clamp(s0 * 2) });
      const IN = [[462, 206], [500, 200], [538, 206], [330, 235], [300, 290]];
      IN.forEach((q, k) => { const u = ease(clamp(s0 * 1.7 - k * 0.17)); const A = [150 + (k % 3) * 34, 520 + (k % 2) * 26]; const p = u < 0.5 ? mix(A, TL, u * 2) : mix(TL, q, (u - 0.5) * 2); drug(g, p[0], p[1]); });
      // 2, 3 · barele de blocare
      inh(g, 500, 216, 500, 246, s1); inh(g, 500, 184, 500, 172, s2);
      // monoaminele din citoplasmă: ies din veziculă (2), nu se mai degradează (3)
      const n = Math.round(5 * s1 + 7 * s2 * s1);
      const CY = [[600, 330], [640, 300], [630, 360], [676, 335], [590, 378], [690, 290], [715, 330], [668, 252], [660, 390], [725, 262], [740, 300], [700, 375]];
      for (let k = 0; k < n; k++) { const q = k < 5 ? mix([V[0] + 40, V[1]], CY[k], ease(s1)) : CY[k]; dot(g, q[0], q[1] + (REDUCED ? 0 : Math.sin(t * 2 + k) * 3), 8, M.nt, { ow: 2 }); }
      if (s1 > 0.1) arr(g, 552, 345, 588, 352, C.hi, 5, s1);
      // 4 · transportorul inversat
      if (s3 > 0.02) { for (let k = 0; k < 7; k++) { const u = REDUCED ? 0.9 : fr(t * 0.4 + k / 7); const p = u < 0.4 ? mix([715, 330], TR, u / 0.4) : mix(TR, [CLEFT[k][0] * 0.5 + 330, CLEFT[k][1] + 20], (u - 0.4) / 0.6); dot(g, p[0], p[1], 8, M.nt, { ow: 2, alpha: s3 }); } arr(g, 748, 368, 792, 462, C.hi, 6, s3); }
      const nc = Math.round(3 + 11 * s3); CLEFT.forEach((p, k) => { if (k < nc) dot(g, lerp(330, 730, (p[0] - 300) / 420), p[1] + 14, 8, M.nt, { ow: 2 }); });
      bindGlow(g, s3, t);
      legend(g, [['med', 0, 'amfetamina'], ['nt', M.nt, 'monoaminele: dopamină, noradrenalină, serotonină']]);
    },
  };
}

/* =================================================== COCAINA */
export function coca() {
  const TT = [[TL, -0.55, 'SERT', [292, 338]], [[500, 425], 0, 'DAT', [500, 366]], [TR, 0.55, 'NET', [708, 338]]];
  const CO = [[182, 505], [500, 512], [818, 505]];
  return {
    home: HOME, anchors: [[178, 345], [60, 612], [850, 106]],
    phase: (i) => ['recaptarea blocată', 'monoaminele se acumulează', 'anestezic local'][i] || '',
    draw(g, t, b) {
      const S = P(b, t, 3, 0.75), s0 = S(0), s1 = S(1), s2 = S(2);
      base(g); txt(g, 'fanta\nsinaptică', 60, 540, 19, OUT, { w: 700 });
      [[330, 235], [500, 235], [670, 235]].forEach((v) => vesicle(g, v[0], v[1], 1, M.nt));
      TT.forEach(([q, r, n, l], k) => { tran(g, q[0], q[1], r); txt(g, n, l[0], l[1], 22, 'verde'); });
      // cocaina vine din fantă și blochează cei trei transportori; nu intră în neuron
      CO.forEach((c, k) => { const u = ease(clamp(s0 * 1.5 - k * 0.2)); const p = mix([c[0], 640], c, u); if (s0 > 0.02) drug(g, p[0], p[1], u, 14); });
      inh(g, 190, 490, 213, 456, s0 * 2 - 1); inh(g, 500, 496, 500, 474, s0 * 2 - 1); inh(g, 810, 490, 787, 456, s0 * 2 - 1);
      TT.forEach(([q]) => cross(g, q[0], q[1], 17, C.med, s0 * 2 - 1));
      // monoaminele: eliberate în fantă, nu mai pot fi recaptate
      const nCl = Math.round(5 + 11 * s1); CLEFT.forEach((p, k) => { if (k >= nCl) return; let x = lerp(270, 730, (p[0] - 300) / 420); if (Math.abs(x - 500) < 32) x += x < 500 ? -34 : 34; dot(g, x, p[1] + 14 + (REDUCED ? 0 : Math.sin(t * 2 + k) * 3), 8, M.nt, { ow: 2 }); });
      bindGlow(g, s1, t);
      // canalul de Na⁺ de pe neuron; cocaina e desenată lateral (LP 1 nu spune din ce parte blochează)
      const on = b.i === 2; panel(g, 846, 84, 146, 262, { fill: '#000000', stroke: on ? C.hi : 'rgba(255,255,255,.45)', lw: on ? 5 : 3 });
      txt(g, 'neuron', 940, 110, 19, OUT, { w: 700 });
      g.save(); g.fillStyle = M.pre; g.fillRect(852, 204, 134, 32); g.strokeStyle = OUT; g.lineWidth = 3; g.beginPath(); g.moveTo(852, 204); g.lineTo(986, 204); g.moveTo(852, 236); g.lineTo(986, 236); g.stroke(); g.restore();
      channel(g, 919, 220, 1 - s2 * 0.85, C.rec, { s: 0.58 });
      for (let k = 0; k < 3; k++) { const u = REDUCED ? 0.2 : fr(t * 0.7 + k / 3); const q = s2 > 0.5 ? [919 + (k - 1) * 24, 164] : [919, lerp(150, 282, u)]; dot(g, q[0], q[1], 8, M.na, { ow: 2 }); }
      txt(g, 'Na⁺', 966, 142, 19, M.na);
      if (s2 > 0.02) { drug(g, 866, 220, s2, 12); inh(g, 878, 220, 890, 220, s2 * 2 - 1); cross(g, 919, 220, 14, C.med, s2 * 2 - 1); }
      txt(g, 'anestezic local', 919, 324, 17, OUT, { w: 700, alpha: s2, maxW: 134 });
      legend(g, [['med', 0, 'cocaina'], ['nt', M.nt, 'monoaminele: dopamină, noradrenalină, serotonină']]);
    },
  };
}

/* =================================================== CAFEINA: adenozina = frâna; cafeina ridică frâna */
export function caf() {
  const A1 = [650, 430]; const EX = () => [C.glu, C.da, C.ach];
  return {
    home: HOME, anchors: [[772, 82], [716, 442], [500, 490], [70, 724]],
    phase: (i) => ['adenozina se acumulează', 'A1 și A2A: frâna', 'cafeina blochează receptorul', 'la doze mari'][i] || '',
    draw(g, t, b) {
      const S = P(b, t, 4, 0.75), s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3); const E = EX();
      g.save(); g.beginPath(); g.rect(0, 0, 1000, 668); g.clip(); postcell(g, 0); g.restore(); terminal(g, 0);
      txt(g, 'terminația\npresinaptică', 250, 82, 20, OUT, { w: 700 }); txt(g, 'celula\npostsinaptică', 200, 624, 18, OUT, { stroke: false, w: 700 });
      RECX.forEach((x) => receptor(g, x, 612, C.rec, '', { s: 0.75 }));
      [[330, 290], [450, 245], [560, 285]].forEach(([x, y], k) => vesicle(g, x, y, 1, E[k]));
      // receptorul adenozinic, cu buzunarul spre fantă; alb, ca adenozina violet să se vadă pe el
      g.save(); g.translate(A1[0], A1[1]); g.rotate(Math.PI); receptor(g, 0, 0, 'alb', '', { s: 0.72 }); g.restore();
      txt(g, 'A1, A2A', A1[0] + 88, A1[1] - 62, 22, OUT);
      // ziua de veghe: ATP → adenozină
      panel(g, 800, 62, 190, 134, { fill: '#000000', stroke: b.i === 0 ? C.hi : 'rgba(255,255,255,.45)', lw: b.i === 0 ? 5 : 3 });
      txt(g, 'ATP → adenozină', 896, 88, 18, OUT, { maxW: 166 });
      g.save(); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(822, 108, 146, 44); g.fillStyle = culo('violet'); g.fillRect(822, 152 - 44 * s0, 146, 44 * s0); g.restore();
      txt(g, 'dimineața → seara', 895, 174, 16, OUT, { w: 700 });
      const nA = Math.round(9 * s0); for (let k = 0; k < nA; k++) dot(g, 640 + (k % 5) * 42, 512 + Math.floor(k / 5) * 34, 10, M.ado, { ow: 2 });
      txt(g, 'adenozina', 905, 530, 20, 'violet', { alpha: clamp(s0 * 2) });
      // adenozina pe receptor = frâna pe eliberare
      const brake = s1 * (1 - s2);
      if (brake > 0.02) dot(g, A1[0], A1[1] + 46, 13, M.ado, { ow: 3, alpha: brake });
      inh(g, 612, 400, 492, 400, brake, 'violet');
      txt(g, 'frâna', 552, 372 - 4, 20, 'violet', { alpha: brake });
      // cafeina ocupă receptorul
      if (s2 > 0.02) { const p = mix([A1[0] + 170, 590], [A1[0], A1[1] + 48], ease(s2)); drug(g, p[0], p[1], 1, 15); txt(g, 'cafeina', 575, 488, 21, 'portocaliu', { alpha: s2 }); }
      // mediatorii excitatori: puțini când frâna e trasă, mulți după cafeină
      const rate = 1 - 0.75 * brake, n = Math.round(12 * rate);
      for (let k = 0; k < n; k++) { const u = REDUCED ? (k + 0.5) / n : fr(t * 0.45 + k / n); const X = [[330, 410], [430, 415], [470, 415]][k % 3]; const p = mix(X, [250 + fr(k * 0.618) * 260, 545], u); dot(g, p[0], p[1], 9, E[k % 3], { ow: 2, alpha: Math.min(1, 4 * (1 - u) + 0.2) }); }
      bindGlow(g, 0.9 * rate * (s2 > 0.5 ? 1 : 0.3), t);
      [['glutamat', E[0], 'left', 60], ['dopamină', E[1], 'left', 60], ['acetilcolină', E[2], 'left', 60]].forEach(([s, c, al, x], k) => { dot(g, 40, 440 + k * 36, 9, c, { ow: 2 }); txt(g, s, x, 440 + k * 36, 19, c, { align: al, w: 700, maxW: 150 }); });
      // mecanismele de la doze mari
      const hi = b.i === 3; const a = b.i < 0 || hi ? 1 : 0.6;
      panel(g, 40, 694, 920, 220, { fill: hi ? 'rgba(255,214,0,.13)' : 'rgba(255,255,255,.05)', stroke: hi ? C.hi : 'rgba(255,255,255,.45)', lw: hi ? 5 : 3 });
      txt(g, 'la doze mari', 500, 726, 21, C.hi, { alpha: a });
      drug(g, 78, 795, a); inh(g, 98, 795, 132, 795, a); pill(g, 196, 795, 104, 48, C.enz, 'PDE-4', { size: 21, off: a < 1 });
      
      txt(g, 'blocată: AMPc ↑ → PKA → bronhodilatație, vasodilatație renală', 262, 795, 21, OUT, { align: 'left', alpha: a, maxW: 680 });
      drug(g, 78, 868, a); arr(g, 98, 868, 128, 868, OUT, 5, a);
      dot(g, 170, 868, 11, C.ca, { alpha: a }); txt(g, 'Ca²⁺ ↑ din reticulul sarcoplasmatic, în mușchiul striat', 196, 868, 21, OUT, { align: 'left', alpha: a, maxW: 740 });
    },
  };
}

/* =================================================== CICLUL DE VIAȚĂ AL UNUI MEDIATOR (6 puncte) */
export function viata() {
  const V = [[470, 238], [600, 262], [700, 300], [420, 352]], ENZ = [838, 500];
  return {
    home: HOME, anchors: [[290, 500], [238, 214], [650, 208], [360, 398], [450, 662], [178, 345]],
    phase: (i) => ['neurotransmițătorul', 'sinteza', 'stocarea', 'eliberarea', 'acțiunea pe receptori', 'încetarea: a, b, c'][i] || '',
    draw(g, t, b) {
      const S = P(b, t, 6, 0.75), s1 = S(1), s2 = S(2), s3 = S(3), s4 = S(4), s5 = S(5); const cur = b.i;
      postcell(g, 0); terminal(g, 0);
      RECX.forEach((x) => receptor(g, x, 612, C.rec, '', { s: 0.75 }));
      txt(g, 'terminația\npresinaptică', 250, 82, 20, OUT, { w: 700 }); txt(g, 'fanta\nsinaptică', 948, 600, 19, OUT, { w: 700 });
      txt(g, 'receptori', 815, 645, 20, OUT, { stroke: false, w: 700 }); txt(g, 'celula postsinaptică', 500, 730, 20, OUT, { stroke: false, w: 700 });
      // sinteza: precursorul (galben) → enzima → mediatorul (roz)
      pill(g, 320, 222, 110, 46, C.enz, 'enzimă', { size: 20 }); txt(g, 'precursor', 630, 60, 20, 'galben', { w: 700 });
      if (cur === 1 || b.i < 0) for (let k = 0; k < 4; k++) { const u = REDUCED ? 0.5 : fr(t * 0.45 + k / 4); const q = u < 0.6 ? [500, lerp(20, 150, u / 0.6)] : mix([500, 150], [378, 205], (u - 0.6) / 0.4); dot(g, q[0], q[1], 9, 'galben', { ow: 2 }); }
      CYTO.forEach((p, k) => { const v = V[k % 4], q0 = [250 + (k % 5) * 40, 282 + Math.floor(k / 5) * 34]; const u = ease(s2); const q = mix(q0, v, u); const a = s1 * (1 - clamp(s2 * 1.6 - 0.6)); if (a > 0.02) dot(g, q[0], q[1], 9, M.nt, { alpha: a, ow: 2 }); });
      // stocarea și eliberarea: vezicula din stânga coboară și fuzionează cu membrana
      V.forEach((v, k) => { const y = k === 3 ? lerp(v[1], 396, clamp(s3 * 2)) : v[1]; if (k === 3 && s3 > 0.5) return; vesicle(g, v[0], y, s2, M.nt); });
      txt(g, 'vezicule', 770, 262, 20, OUT, { w: 700 });
      CLEFT.forEach((p, k) => {
        let q = [lerp(330, 720, (p[0] - 300) / 420), p[1] + 12]; const v = ease(clamp(s3 * 2 - 1)); let a = 1;
        if (cur === 0) { a = s1 ? 1 : ease(clamp(b.bt / 0.8)); } else { if (v < 0.02) return; q = mix([420, 415], q, v); }
        if (s4 > 0) q = mix(q, [RECX[k % 4] + ((k >> 2) % 2 ? 14 : -14), 566], ease(s4) * 0.95);
        if (s5 > 0) { const w = k % 3, u = ease(s5); if (w === 0) q = u < 0.6 ? mix(q, TL, u / 0.6) : mix(TL, [300 + (k % 4) * 24, 330], (u - 0.6) / 0.4); else if (w === 1) q = mix(q, [k % 2 ? 40 : 70, 545], u); else { q = mix(q, [ENZ[0] - 40, ENZ[1] + 10], u); a = 1 - clamp((u - 0.75) * 4); } }
        dot(g, q[0], q[1], 9, M.nt, { ow: 2, alpha: a });
      });
      bindGlow(g, s4 * (1 - s5), t);
      // încetarea
      tran(g, ...TL, -0.55); pill(g, ENZ[0], ENZ[1], 110, 44, C.enz, 'enzimă', { size: 20 });
      const on = cur === 5 || b.i < 0 ? clamp(s5 * 2) : 0;
      txt(g, 'transportor', 88, 356, 19, 'verde', { w: 700 });
      if (on > 0.02) { txt(g, 'a · recaptare', 88, 396, 20, C.hi, { alpha: on }); txt(g, 'b · difuzie', 88, 496, 20, C.hi, { alpha: on }); arr(g, 235, 522, 118, 528, C.hi, 5, on); txt(g, 'c · degradare', 900, 455, 20, C.hi, { alpha: on }); }
    },
  };
}
