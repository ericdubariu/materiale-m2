// Scene noi pentru Genetică (Modulul 2, LP 1–2): harta deck-ului, „Așa arată testul”, situsurile fragile, criteriile de identificare,
// generațiile de tehnici, obținerea preparatelor, bandarea, FISH, CGH, array-uri, grupele A–G, tipurile de marcaj, indicațiile.
import { bg, HOME, C, OUT, panel, txt, pill, dot, ell, arr, ring, lead, chrom, cell, nucleus, spindle, st, on, lbl, clamp, lerp, ease, REDUCED, stage, chromatin } from './gk.js';

const act = (b, k) => b.i < 0 || b.i === k;
// rupe un text lung pe două rânduri, la spațiul cel mai apropiat de mijloc
function wrap(s, max) { if (s.length <= max) return s; const m = s.length / 2; let best = -1; for (let i = 0; i < s.length; i++) if (s[i] === ' ' && (best < 0 || Math.abs(i - m) < Math.abs(best - m))) best = i; return best < 0 ? s : s.slice(0, best) + '\n' + s.slice(best + 1); }
const dimA = (b, k) => (act(b, k) ? 1 : 0.38);

/* ---------- harta deck-ului (rânduri variabile) ---------- */
// sceneOpts: { rows: [[titlu, interval]], hot: [indici rânduri evidențiate galben], groups: [[rânduri pt punctul 0], [pt punctul 1], ...], apps: [3 texte], appsTitle }
export function guide2({ spec }) {
  const o = spec.sceneOpts || {};
  const rows = o.rows || [], groups = o.groups || [], hot = o.hot || [0];
  const n = rows.length, y0 = 92, dy = Math.min(88, 560 / Math.max(1, n - 1 || 1));
  const anchors = groups.map((gr) => (gr.length ? [70, y0 + dy * gr[0]] : [70, 790]));
  return {
    home: HOME,
    anchors,
    draw(g, t, b) {
      bg(g);
      rows.forEach((r, k) => {
        const y = y0 + k * dy, isHot = hot.includes(k);
        const lit = b.i >= 0 && groups[b.i] && groups[b.i].includes(k);
        pill(g, 520, y, 800, Math.min(66, dy - 10), isHot ? C.hi : k === n - 1 ? '#9fb7a8' : C.mem, null, { glow: lit ? 1 : 0, r: 20 });
        txt(g, r[0], 145, y, 22, OUT, { stroke: false, align: 'left' });
        txt(g, r[1], 895, y, 19, OUT, { stroke: false, align: 'right', w: 700 });
      });
      if (o.apps) {
        const yb = y0 + dy * (n - 1) + 70;
        panel(g, 120, yb, 800, 900 - yb, { stroke: b.i === groups.length - 1 ? C.hi : undefined, lw: b.i === groups.length - 1 ? 5 : 3 });
        txt(g, o.appsTitle || 'Aplicațiile practice de la LP', 520, yb + 30, 21, C.hi);
        o.apps.forEach((s, k) => txt(g, s, 255 + k * 265, yb + (900 - yb) / 2 + 14, 17, C.cream, { w: 700 }));
      }
    },
  };
}

/* ---------- „Așa arată testul”: o grilă de pe Blackboard ---------- */
// sceneOpts: { q: întrebarea, opts: [4 variante], ok: [indicii corecte], foot }
export function testFmt({ spec }) {
  const o = spec.sceneOpts || {};
  const opts = o.opts || ['varianta A', 'varianta B', 'varianta C', 'varianta D'];
  const ok = o.ok || [1];
  return {
    home: HOME,
    anchors: [[700, 112], [118, 470], [118, 700], [118, 66]],
    draw(g, t, b) {
      bg(g);
      // foaia de rezervă (V2) în spate, apoi foaia V1
      panel(g, 128, 82, 760, 720, { fill: 'rgba(230,255,240,.04)', alpha: 0.9 });
      txt(g, 'V2', 860, 108, 22, C.dim);
      panel(g, 100, 60, 760, 720, { fill: 'rgba(241,255,245,.95)', stroke: '#cfe8d8', lw: 4 });
      txt(g, 'Test · V1', 160, 100, 22, '#2a3b31', { align: 'left', stroke: false });
      txt(g, 'Întrebarea ' + (o.qn || 3) + ' din 9 · 1 punct', 160, 140, 19, '#4d6357', { align: 'left', stroke: false, w: 700 });
      // ceasul
      const tick = REDUCED ? 0 : (t * 0.6) % (Math.PI * 2);
      ell(g, 780, 112, 34, 34, '#fff', { ow: 4 });
      g.save(); g.strokeStyle = OUT; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(780, 112); g.lineTo(780 + Math.sin(tick) * 22, 112 - Math.cos(tick) * 22); g.stroke(); g.restore();
      txt(g, '10 min', 780, 168, 20, '#2a3b31', { stroke: false });
      txt(g, o.q || 'Întrebarea', 160, 205, 23, '#1f2c25', { align: 'left', stroke: false });
      opts.forEach((s, k) => {
        const y = 275 + k * 98, good = ok.includes(k);
        const lit = b.i === 1 || b.i === 2 || b.i < 0;
        g.save(); g.fillStyle = good && lit ? 'rgba(127,224,160,.35)' : 'rgba(42,59,49,.07)'; g.strokeStyle = good && lit ? '#2f9a5a' : 'rgba(42,59,49,.25)'; g.lineWidth = 3; g.beginPath(); g.roundRect(140, y - 38, 680, 78, 14); g.fill(); g.stroke(); g.restore();
        ell(g, 182, y, 20, 20, good && lit ? '#2f9a5a' : '#fff', { ow: 3 });
        txt(g, 'ABCD'[k], 182, y, 18, good && lit ? '#fff' : '#2a3b31', { stroke: false });
        txt(g, s, 220, y, 19, '#1f2c25', { align: 'left', stroke: false, w: 700 });
      });
      if (b.i === 2) {
        const p = st(b, 2);
        pill(g, 480, 700, 560, 56, C.key, 'după colegi: o bifă greșită sau lipsă = 0', { alpha: p, size: 20, col: '#fff' });
      }
      txt(g, o.foot || '1–2 variante corecte · totul sau nimic', 480, 880, 21, C.hi);
      if (on(b, 0)) ring(g, 780, 130, 70, 70, st(b, 0));
      if (on(b, 3)) ring(g, 480, 430, 420, 400, st(b, 3));
    },
  };
}

/* ---------- elementele facultative: sateliți, constricții secundare, situsuri fragile ---------- */
export function fragile() {
  return {
    home: HOME,
    anchors: [[150, 250], [395, 520], [760, 590], [760, 850]],
    labels: [lbl([210, 160], '<i>sateliți</i> (13, 14, 15, 21, 22)'), lbl([420, 650], 'constricție secundară <i>interstițială</i> (1, 9, 16, Y)'), lbl([880, 655], 'Xq27.3')],
    draw(g, t, b) {
      bg(g);
      chrom(g, 200, 380, { p: 70, q: 250, w: 40, col: C.chr, sat: true, open: 0.18, alpha: dimA(b, 0) });
      txt(g, 'acrocentric', 200, 720, 20, C.cream, { alpha: dimA(b, 0) });
      chrom(g, 440, 330, { p: 140, q: 260, w: 40, col: C.chr, sec: 0.22, open: 0.18, alpha: dimA(b, 1) });
      txt(g, 'cromozomul 9', 440, 720, 20, C.cream, { alpha: dimA(b, 1) });
      // cromozomul X cu lacuna de la Xq27.3
      const a = Math.max(dimA(b, 2), dimA(b, 3));
      chrom(g, 760, 300, { p: 150, q: 250, w: 40, col: C.mat, open: 0.18, alpha: a });
      // lacuna: o bandă goală, neagră, aproape de capătul brațului lung
      g.save(); g.globalAlpha *= a;
      for (const sd of [-1, 1]) { const x = 760 + sd * (20.8 + 0.18 * 250 * 0.88); g.fillStyle = '#0a130e'; g.fillRect(x - 24, 300 + 250 * 0.86 - 9, 48, 18); }
      g.restore();
      txt(g, 'cromozomul X', 760, 720, 20, C.cream, { alpha: a });
      if (on(b, 0)) ring(g, 200, 300, 70, 60, st(b, 0));
      if (on(b, 1)) ring(g, 440, 400, 80, 40, st(b, 1));
      if (on(b, 2) || on(b, 3)) ring(g, 760, 515, 90, 40, st(b, b.i));
      if (b.i === 3 || b.i < 0) { panel(g, 560, 780, 400, 120, { alpha: b.i < 0 ? 0.6 : st(b, 3) }); txt(g, 'FRAXE: asociat frecvent cu\ndebilitate mentală', 760, 840, 20, C.hi, { alpha: b.i < 0 ? 0.6 : st(b, 3) }); }
    },
  };
}

/* ---------- criteriile cantitative de identificare ---------- */
export function criteria() {
  const F = [['L', 'lungimea absolută (µ)'], ['Lr', '(p + q) / (22 autozomi + X) × 1000'], ['R', 'q / p'], ['Ic', 'p / (p + q) × 100'], ['Im', '(p + q) / (q / p)']];
  return {
    home: HOME,
    anchors: [[470, 120], [470, 270], [470, 420], [470, 570], [470, 720]],
    draw(g, t, b) {
      bg(g);
      const cx = 200, cy = 330, p = 110, q = 300;
      chrom(g, cx, cy, { p, q, w: 44, col: C.chr, open: 0.14 });
      // cotele p, q, total
      const brk = (x, y0, y1, s, c) => { g.save(); g.strokeStyle = c; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 10, y0); g.lineTo(x, y0); g.lineTo(x, y1); g.lineTo(x - 10, y1); g.stroke(); g.restore(); txt(g, s, x + 26, (y0 + y1) / 2, 26, c); };
      brk(300, cy - p, cy, 'p', C.pat); brk(300, cy, cy + q, 'q', C.mat);
      g.save(); g.strokeStyle = C.hi; g.lineWidth = 4; g.beginPath(); g.moveTo(80, cy - p); g.lineTo(70, cy - p); g.lineTo(70, cy + q); g.lineTo(80, cy + q); g.stroke(); g.restore(); txt(g, 'p + q', 40, cy + 90, 22, C.hi);
      F.forEach(([k, f], i) => {
        const y = 120 + i * 150, a = dimA(b, i);
        pill(g, 400, y, 100, 64, C.hi, k, { alpha: a, size: 26, glow: on(b, i) ? 1 : 0 });
        txt(g, f, 505, y, 21, C.cream, { align: 'left', alpha: a });
      });
      txt(g, 'R: 1–1,7 metacentric · 1,8–3 submetacentric · > 3 acrocentric', 500, 890, 19, C.hi, { alpha: dimA(b, 2) });
    },
  };
}

/* ---------- generațiile de tehnici ---------- */
export function bandGen() {
  const G = [['I', '1956', 'colorare uniformă'], ['II', '1970', '300–400 de benzi'], ['III', '1977', '550–850 de benzi'], ['IV', '1991', 'FISH']];
  return {
    home: HOME,
    anchors: [[200, 160], [450, 160], [700, 160], [950, 160]],
    draw(g, t, b) {
      bg(g);
      G.forEach(([r, y, s], k) => {
        const x = 125 + k * 250, a = dimA(b, k);
        pill(g, x, 110, 120, 56, C.hi, 'gen. ' + r, { alpha: a, size: 22, glow: on(b, k) ? 1 : 0 });
        txt(g, y, x, 165, 22, C.cream, { alpha: a });
        const len = k === 2 ? 470 : 380, top = 230, w = 56;
        // cromozom vertical, un singur „baston” cu benzi
        g.save(); g.globalAlpha *= a;
        g.fillStyle = k === 3 ? '#3a4a8a' : '#d9c9ff'; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(x - w / 2, top, w, len, 26); g.fill(); g.stroke();
        g.save(); g.beginPath(); g.roundRect(x - w / 2, top, w, len, 26); g.clip();
        if (k === 1 || k === 2) { const nb = k === 1 ? 9 : 17; for (let j = 0; j < nb; j++) { if (j % 2) continue; const h = len / nb; g.fillStyle = '#5a3f8f'; g.fillRect(x - w / 2, top + j * h, w, h * (k === 2 ? 0.7 : 0.85)); } }
        g.restore();
        // centromerul
        g.fillStyle = C.cen; g.beginPath(); g.ellipse(x, top + len * 0.36, w * 0.62, 12, 0, 0, 7); g.fill(); g.stroke();
        if (k === 3) { for (const yy of [top + 60, top + len - 90]) { g.shadowColor = '#7dff9e'; g.shadowBlur = 22; dot(g, x - 12, yy, 11, '#7dff9e', { ow: 2 }); dot(g, x + 12, yy, 11, '#7dff9e', { ow: 2 }); g.shadowBlur = 0; } }
        g.restore();
        txt(g, s, x, 790, 20, C.cream, { alpha: a, w: 700 });
        if (on(b, k)) ring(g, x, top + len / 2, 90, len / 2 + 40, st(b, k));
      });
    },
  };
}

/* ---------- citogenetica clasică vs moleculară + sursele de celule ---------- */
export function cytoMap() {
  return {
    home: HOME,
    anchors: [[60, 80], [60, 330], [60, 560], [560, 80]],
    draw(g, t, b) {
      bg(g);
      // stânga: clasică
      panel(g, 30, 40, 470, 860, { stroke: on(b, 0) || on(b, 1) || on(b, 2) ? C.hi : undefined, lw: 4 });
      txt(g, 'Citogenetica clasică', 265, 85, 26, C.hi); txt(g, 'rezoluție > 5 Mb', 265, 125, 21, C.cream);
      cell(g, 265, 220, 110, 70);
      for (const [x, y, r] of [[230, 200, 0.4], [265, 230, -0.3], [300, 205, 1.2], [250, 250, 0.8], [290, 245, -1]]) chrom(g, x, y, { p: 10, q: 18, w: 8, col: C.chr, rot: r });
      txt(g, 'cromozomi metafazici', 265, 310, 18, C.cream, { w: 700 });
      // direct
      const a1 = dimA(b, 1);
      pill(g, 265, 380, 400, 52, C.mem, 'direct', { alpha: a1, size: 22 });
      txt(g, 'celule cu activitate mitotică intensă:\nmăduva osoasă, tumori', 265, 448, 18, C.cream, { alpha: a1, w: 700 });
      const a2 = dimA(b, 2);
      pill(g, 265, 545, 400, 52, C.pat, 'indirect: culturi', { alpha: a2, size: 22 });
      txt(g, 'scurtă durată: sânge periferic\n(limfocite, recoltat pe heparină, aseptic)', 265, 620, 18, C.cream, { alpha: a2, w: 700 });
      txt(g, 'lungă durată: celule fetale din\nlichid amniotic, vilozități coriale', 265, 715, 18, C.cream, { alpha: a2, w: 700 });
      txt(g, 'cel mai des: culturi de limfocite', 265, 820, 19, C.hi, { alpha: a2 });
      // dreapta: moleculară
      const a3 = dimA(b, 3);
      panel(g, 520, 40, 450, 860, { stroke: on(b, 3) ? C.hi : undefined, lw: 4, alpha: a3 });
      txt(g, 'Citogenetica moleculară', 745, 85, 26, C.hi, { alpha: a3 }); txt(g, 'rezoluție < 5 Mb', 745, 125, 21, C.cream, { alpha: a3 });
      // ADN cu o mică deleție
      g.save(); g.globalAlpha *= a3; g.lineWidth = 8; g.lineCap = 'round';
      for (let s = 0; s < 2; s++) { g.strokeStyle = s ? C.pat : C.mat; g.beginPath(); for (let j = 0; j <= 60; j++) { const x = 580 + j * 5.5, y = 300 + Math.sin(j * 0.35 + s * Math.PI) * 40; if (j > 26 && j < 34) { g.stroke(); g.beginPath(); continue; } j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      g.restore();
      ring(g, 745, 300, 40, 60, a3 > 0.5 ? 1 : 0);
      txt(g, 'lipsește / e în plus\no secvență de ADN', 745, 420, 20, C.cream, { alpha: a3, w: 700 });
      txt(g, 'microdeleții, microduplicații\n(submicroscopice)', 745, 520, 20, C.hi, { alpha: a3 });
    },
  };
}

/* ---------- etapele obținerii cromozomilor (animat) ---------- */
export function prep() {
  const S = [['1', 'colchicinizare'], ['2', 'hipotonizare'], ['3', 'fixare'], ['4', 'etalare'], ['5', 'Giemsa']];
  const CH = [[-40, -20, 0.3], [0, -35, -0.4], [40, -15, 1.1], [-25, 25, 0.9], [25, 20, -1.2], [0, 5, 0.2]];
  return {
    home: HOME,
    anchors: S.map((_, k) => [100 + k * 200, 148]),
    draw(g, t, b) {
      bg(g);
      S.forEach(([n, s], k) => { const x = 100 + k * 200, lit = b.i === k; pill(g, x, 90, 170, 56, lit ? C.hi : C.mem, s, { size: 19, glow: lit ? 1 : 0, alpha: b.i < 0 || b.i >= k ? 1 : 0.4 }); if (k < 4) arr(g, x + 88, 90, x + 112, 90, C.cream, 4, 0.7); });
      const k = b.i < 0 ? 4 : b.i, u = b.i < 0 ? 1 : ease(clamp(b.bt / (b.bd * 0.7)));
      const cx = 500, cy = 470;
      if (k === 0) {
        // fusul dispare, celula rămâne blocată în metafază (cromozomii adunați)
        cell(g, cx, cy, 230, 180);
        spindle(g, cx - 200, cy, cx + 200, cy, { n: 4, bulge: 40, alpha: 1 - u });
        CH.forEach(([dx, dy, r], j) => chrom(g, cx + dx * 0.6, cy + dy * 0.6, { p: 16, q: 28, w: 12, col: j % 2 ? C.mat : C.pat, rot: r }));
        txt(g, 'colchicina / colcemid: nu se formează fusul de diviziune', cx, 760, 21, C.hi);
        txt(g, 'mitozele rămân blocate în metafază', cx, 800, 21, C.cream, { alpha: u });
      } else if (k === 1) {
        const R = lerp(170, 260, u);
        cell(g, cx, cy, R * 1.2, R);
        CH.forEach(([dx, dy, r], j) => chrom(g, cx + dx * lerp(0.6, 3.2, u), cy + dy * lerp(0.6, 3.2, u), { p: 16, q: 28, w: 12, col: j % 2 ? C.mat : C.pat, rot: r }));
        txt(g, 'soluție hipotonă de KCl: celula se umflă,', cx, 790, 21, C.hi); txt(g, 'cromozomii se depărtează unii de alții', cx, 830, 21, C.cream);
      } else if (k === 2) {
        cell(g, cx, cy, 312, 260, { fill: `rgba(160,170,165,${0.12 + 0.2 * u})`, stroke: '#9fb7a8' });
        CH.forEach(([dx, dy, r], j) => chrom(g, cx + dx * 3.2, cy + dy * 3.2, { p: 16, q: 28, w: 12, col: j % 2 ? C.mat : C.pat, rot: r }));
        pill(g, cx, cy, 300, 60, C.hi, '3 alcool : 1 acid acetic', { size: 21, alpha: u });
        txt(g, 'celula e omorâtă, componentele rămân păstrate', cx, 800, 21, C.cream);
      } else if (k === 3) {
        // lama: picătura cade și se usucă
        g.save(); g.fillStyle = 'rgba(210,235,255,.22)'; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(160, 560, 680, 110, 12); g.fill(); g.stroke(); g.restore();
        const dy = lerp(260, 600, Math.min(1, u * 1.4));
        if (u < 0.72) ell(g, cx, dy, 30, 38, 'rgba(180,220,255,.8)', { ow: 4 });
        else { ell(g, cx, 612, lerp(30, 120, (u - 0.72) / 0.28), 18, 'rgba(180,220,255,.5)', { ow: 3 }); }
        txt(g, 'suspensia celulară se picură pe lamă și se usucă la aer', cx, 760, 21, C.cream);
      } else {
        g.save(); g.fillStyle = 'rgba(210,235,255,.14)'; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(150, 250, 700, 440, 16); g.fill(); g.stroke(); g.restore();
        CH.concat(CH.map(([x, y, r]) => [-x * 1.3, y * 1.5 + 30, -r])).forEach(([dx, dy, r], j) => chrom(g, cx + dx * 3.6, cy + dy * 3, { p: 16, q: 28, w: 12, col: k === 4 ? (u > 0.3 ? '#a77ad6' : '#e8e0f0') : '#e8e0f0', rot: r }));
        txt(g, 'colorare uniformă (gen. I) sau bandare (gen. II)', cx, 760, 21, C.hi);
      }
      if (b.i >= 0) ring(g, 100 + b.i * 200, 90, 100, 44, st(b, b.i));
    },
  };
}

/* ---------- bandarea G + câte metafaze ---------- */
export function gband() {
  return {
    home: HOME,
    anchors: [[60, 120], [470, 330], [625, 580], [62, 760]],
    labels: [lbl([600, 250], 'G+ intens colorate'), lbl([600, 420], 'G− slab colorate')],
    draw(g, t, b) {
      bg(g);
      // tripsina + Giemsa
      pill(g, 200, 120, 240, 56, C.mem, 'tripsină', { size: 22, alpha: dimA(b, 0) });
      txt(g, '+', 340, 120, 30, C.cream, { alpha: dimA(b, 0) });
      pill(g, 470, 120, 200, 56, '#a77ad6', 'Giemsa', { size: 22, alpha: dimA(b, 0), col: '#fff' });
      // perechea de omologi bandați
      for (const x of [380, 500]) {
        const top = 200, len = 420, w = 64;
        g.save(); g.fillStyle = '#efe6ff'; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(x - w / 2, top, w, len, 30); g.fill(); g.stroke();
        g.save(); g.beginPath(); g.roundRect(x - w / 2, top, w, len, 30); g.clip();
        [[0.06, 0.06], [0.17, 0.05], [0.28, 0.04], [0.46, 0.07], [0.6, 0.05], [0.7, 0.08], [0.84, 0.05], [0.92, 0.04]].forEach(([a, h]) => { g.fillStyle = '#4b2f7d'; g.fillRect(x - w / 2, top + a * len, w, h * len); });
        g.restore(); g.fillStyle = C.cen; g.beginPath(); g.ellipse(x, top + 0.38 * len, w * 0.6, 13, 0, 0, 7); g.fill(); g.stroke(); g.restore();
      }
      if (on(b, 1)) ring(g, 440, 410, 140, 230, st(b, 1));
      txt(g, 'fiecare cromozom are profilul lui de benzi', 440, 680, 21, C.cream, { alpha: dimA(b, 1) });
      // metafazele numărate
      const a = dimA(b, 2);
      panel(g, 600, 560, 370, 230, { alpha: a, stroke: on(b, 2) ? C.hi : undefined });
      txt(g, '16–20 metafaze', 785, 620, 26, C.hi, { alpha: a }); txt(g, 'dacă nu sunt anomalii', 785, 660, 19, C.cream, { alpha: a, w: 700 });
      txt(g, 'minimum 28', 785, 715, 26, C.key, { alpha: a }); txt(g, 'la suspiciune de mozaic', 785, 755, 19, C.cream, { alpha: a, w: 700 });
      const a3 = dimA(b, 3);
      panel(g, 40, 740, 520, 160, { alpha: a3, stroke: on(b, 3) ? C.hi : undefined });
      txt(g, 'Giemsa uniformă = generația I', 300, 790, 19, C.cream, { alpha: a3, w: 700 });
      txt(g, 'bandare = generația a II-a:\nfiecare cromozom identificat precis', 300, 855, 19, C.hi, { alpha: a3 });
    },
  };
}

/* ---------- liste pe două coloane (indicații, limite) ---------- */
// sceneOpts: { cols: [[titlu, [itemi]], [titlu, [itemi]]], map: [[col, idx[]] pentru fiecare punct], foot }
export function lists({ spec }) {
  const o = spec.sceneOpts || {};
  const cols = o.cols || [];
  const map = o.map || [];
  const anchors = map.map(([c, idx]) => { const n = (cols[c] ? cols[c][1].length : 1); const dy = Math.min(78, 760 / Math.max(1, n)); return [c ? 545 : 55, 140 + (idx[0] || 0) * dy]; });
  return {
    home: HOME,
    anchors,
    draw(g, t, b) {
      bg(g);
      cols.forEach(([h, items], c) => {
        const x0 = c ? 520 : 30, w = 450;
        const litCol = b.i >= 0 && map[b.i] && map[b.i][0] === c;
        panel(g, x0, 30, w, 870, { stroke: litCol ? C.hi : undefined, lw: litCol ? 5 : 3, alpha: b.i < 0 || litCol ? 1 : 0.55 });
        txt(g, h, x0 + w / 2, 75, 25, C.hi, { alpha: b.i < 0 || litCol ? 1 : 0.55 });
        const dy = Math.min(78, 760 / Math.max(1, items.length));
        items.forEach((s, k) => {
          const y = 140 + k * dy, lit = litCol && map[b.i][1].includes(k);
          pill(g, x0 + w / 2, y, w - 40, dy - 12, lit ? C.hi : 'rgba(127,214,160,.22)', null, { r: 14, ow: lit ? 4 : 2, alpha: b.i < 0 || litCol ? 1 : 0.5 });
          txt(g, wrap(s, 40), x0 + w / 2, y, s.length > 40 ? 15 : Math.min(17, dy * 0.3), lit ? OUT : C.cream, { stroke: !lit, w: 700, alpha: b.i < 0 || litCol ? 1 : 0.5 });
        });
      });
      if (o.foot) txt(g, o.foot, 500, 915, 18, C.hi);
    },
  };
}

/* ---------- FISH (animat): sonda se hibridizează cu ținta ---------- */
export function fish() {
  const P = [['locus-specifice', 'microdeleții / microduplicații'], ['centromerice (alfoide)', 'numărul de copii ale unui cromozom'], ['subtelomerice', 'anomalii subtelomerice'], ['specifice unui cromozom', '']];
  return {
    home: HOME,
    anchors: [[56, 66], [526, 66], [56, 556], [944, 556]],
    draw(g, t, b) {
      bg(g);
      // sus stânga: principiul (animat pe punctul 1 și în intro)
      panel(g, 30, 40, 440, 470, { stroke: on(b, 0) ? C.hi : undefined, lw: on(b, 0) ? 5 : 3 });
      txt(g, 'sonda ADN marcată fluorescent', 250, 80, 19, C.hi);
      const u = b.i < 0 ? (REDUCED ? 1 : clamp(((t % 6) / 4))) : b.i === 0 ? ease(clamp(b.bt / (b.bd * 0.7))) : 1;
      chrom(g, 250, 300, { p: 80, q: 140, w: 34, col: '#9a86c8', open: 0.16 });
      // sonda coboară spre locusul de pe q
      const ty = 300 + 140 * 0.6, sy = lerp(130, ty, u);
      for (const sd of [-1, 1]) { const tx = 250 + sd * (17.7 + 0.16 * 140 * 0.6); g.save(); g.lineWidth = 6; g.strokeStyle = '#7dff9e'; g.lineCap = 'round'; g.beginPath(); g.moveTo(tx - 14, lerp(sy, ty, 0)); g.lineTo(tx + 14, sy); g.stroke(); g.restore(); if (u > 0.95) { g.save(); g.shadowColor = '#7dff9e'; g.shadowBlur = 26; dot(g, tx, ty, 12, '#7dff9e', { ow: 2 }); g.restore(); } }
      txt(g, 'secvența țintă', 250, 480, 18, C.cream, { w: 700 });
      // sus dreapta: tipurile de sonde
      const a1 = dimA(b, 1);
      panel(g, 500, 40, 470, 470, { stroke: on(b, 1) ? C.hi : undefined, lw: on(b, 1) ? 5 : 3, alpha: a1 });
      P.forEach(([h, d], k) => { const y = 110 + k * 100; txt(g, h, 735, y, 21, C.hi, { alpha: a1 }); txt(g, d, 735, y + 32, 17, C.cream, { alpha: a1, w: 700 }); });
      // jos: nuclei interfazici (prenatal rapid)
      const a2 = Math.max(dimA(b, 2), dimA(b, 3));
      panel(g, 30, 530, 940, 370, { stroke: on(b, 2) || on(b, 3) ? C.hi : undefined, lw: 4, alpha: a2 });
      txt(g, 'nuclei interfazici cu sondă pentru cromozomul 21', 500, 570, 20, C.hi, { alpha: a2 });
      [[260, 2, 'normal: 2 semnale'], [740, 3, 'trisomie 21: 3 semnale']].forEach(([x, n, s]) => {
        nucleus(g, x, 720, 120, 100, a2);
        for (let j = 0; j < n; j++) { const ang = j * (Math.PI * 2 / n) + 0.5; g.save(); g.globalAlpha *= a2; g.shadowColor = '#7dff9e'; g.shadowBlur = 20; dot(g, x + Math.cos(ang) * 50, 720 + Math.sin(ang) * 40, 12, '#7dff9e', { ow: 2 }); g.restore(); }
        txt(g, s, x, 860, 19, C.cream, { alpha: a2, w: 700 });
      });
    },
  };
}

/* ---------- CGH și array-urile ---------- */
export function cgh() {
  return {
    home: HOME,
    anchors: [[50, 110], [500, 470], [62, 640], [542, 640]],
    draw(g, t, b) {
      bg(g);
      const a0 = dimA(b, 0);
      // cele două probe
      pill(g, 220, 110, 300, 56, C.mat, 'ADN pacient', { size: 21, alpha: a0, col: '#fff' });
      pill(g, 780, 110, 300, 56, C.pat, 'ADN control (normal)', { size: 21, alpha: a0, col: '#fff' });
      arr(g, 300, 150, 440, 230, C.cream, 5, a0); arr(g, 700, 150, 560, 230, C.cream, 5, a0);
      pill(g, 500, 260, 320, 56, C.hi, 'hibridizare împreună', { size: 20, alpha: a0 });
      // profilul: deleție / duplicație
      const a1 = dimA(b, 1);
      panel(g, 60, 320, 880, 260, { alpha: a1, stroke: on(b, 1) ? C.hi : undefined });
      g.save(); g.globalAlpha *= a1; g.strokeStyle = 'rgba(255,255,255,.35)'; g.setLineDash([8, 8]); g.lineWidth = 2; g.beginPath(); g.moveTo(90, 450); g.lineTo(910, 450); g.stroke(); g.setLineDash([]);
      g.strokeStyle = C.hi; g.lineWidth = 6; g.beginPath(); g.moveTo(90, 450);
      [[300, 450], [320, 520], [420, 520], [440, 450], [620, 450], [640, 380], [740, 380], [760, 450], [910, 450]].forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); g.restore();
      txt(g, 'deleție', 370, 555, 20, C.pat, { alpha: a1 }); txt(g, 'duplicație', 690, 350, 20, C.mat, { alpha: a1 });
      txt(g, 'tot genomul, într-o singură analiză', 500, 600, 19, C.cream, { alpha: a1, w: 700 });
      // array CGH: lama cu mii de sonde
      const a2 = dimA(b, 2);
      panel(g, 40, 620, 440, 280, { alpha: a2, stroke: on(b, 2) ? C.hi : undefined });
      txt(g, 'array CGH', 260, 655, 22, C.hi, { alpha: a2 });
      for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) dot(g, 100 + i * 40, 710 + j * 40, 10, [C.mat, C.pat, C.hi, '#9fb7a8'][(i * 3 + j * 5) % 4], { ow: 2, alpha: a2 });
      txt(g, '5–10 kb · mai puțin ADN', 260, 880, 18, C.cream, { alpha: a2, w: 700 });
      // SNP array
      const a3 = dimA(b, 3);
      panel(g, 520, 620, 440, 280, { alpha: a3, stroke: on(b, 3) ? C.hi : undefined });
      txt(g, 'SNP array', 740, 655, 22, C.hi, { alpha: a3 });
      [['A', 'A'], ['A', 'B'], ['B', 'B']].forEach(([x1, x2], k) => { const x = 610 + k * 130; dot(g, x - 22, 740, 16, x1 === 'A' ? C.mat : C.pat, { alpha: a3 }); dot(g, x + 22, 740, 16, x2 === 'A' ? C.mat : C.pat, { alpha: a3 }); txt(g, x1 + x2, x, 795, 22, C.cream, { alpha: a3 }); });
      txt(g, 'sonde pentru cele două alele\n→ genotipare', 740, 860, 18, C.cream, { alpha: a3, w: 700 });
    },
  };
}

/* ---------- cariotipul pe grupe A–G ---------- */
// tipuri: m = metacentric, s = submetacentric, a = acrocentric (cu sateliți dacă sat)
const KAR = [
  ['A', [[1, 'm', 1, 0.2], [2, 's', 0.95], [3, 'm', 0.82]]],
  ['B', [[4, 's', 0.76], [5, 's', 0.73]]],
  ['C', [[6, 's', 0.68], [7, 's', 0.63], [8, 's', 0.58], [9, 's', 0.56, 0.22], [10, 's', 0.54], [11, 's', 0.54], [12, 's', 0.53], ['X', 's', 0.6]]],
  ['D', [[13, 'a', 0.44], [14, 'a', 0.42], [15, 'a', 0.4]]],
  ['E', [[16, 'm', 0.37, 0.22], [17, 's', 0.34], [18, 's', 0.32]]],
  ['F', [[19, 'm', 0.26], [20, 'm', 0.25]]],
  ['G', [[21, 'a', 0.19], [22, 'a', 0.2], ['Y', 'a', 0.22]]],
];
export function groups({ spec }) {
  const o = spec.sceneOpts || {};
  const map = o.map || [['A', 'B'], ['C'], ['D', 'G'], ['E', 'F']];
  const pos = { A: [40, 70], B: [400, 70], C: [40, 330], D: [40, 600], E: [380, 600], F: [700, 600], G: [700, 330] };
  const wid = { A: 330, B: 240, C: 640, D: 320, E: 300, F: 260, G: 260 };
  const used = {}; const anchors = map.map((gs) => { const [x, y] = pos[gs[0]]; const k = gs[0]; used[k] = (used[k] || 0) + 1; return [x + wid[k] - 26 - (used[k] - 1) * 46, y + 26]; });
  return {
    home: HOME,
    anchors,
    draw(g, t, b) {
      bg(g);
      KAR.forEach(([gr, list]) => {
        const [x0, y0] = pos[gr], w = wid[gr];
        const lit = b.i >= 0 && map[b.i] && map[b.i].includes(gr), a = b.i < 0 || lit ? 1 : 0.4;
        panel(g, x0, y0, w, 240, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3 });
        txt(g, 'Grupa ' + gr, x0 + 70, y0 + 28, 21, C.hi, { alpha: a });
        const dx = (w - 30) / list.length;
        list.forEach(([n, ty, sz, sec], k) => {
          const cx = x0 + 15 + dx * (k + 0.5), L = 170 * sz, p = ty === 'm' ? L * 0.46 : ty === 's' ? L * 0.3 : L * 0.14, q = L - p;
          const cy = y0 + 70 + p + (170 - L) / 2;
          const col = n === 'X' ? C.mat : n === 'Y' ? C.pat : C.chr;
          chrom(g, cx, cy, { p, q, w: Math.max(9, 16 * Math.sqrt(sz)), col, open: 0.14, sat: ty === 'a' && n !== 'Y', sec: sec || 0, alpha: a });
          txt(g, String(n), cx, y0 + 222, 17, C.cream, { alpha: a });
        });
      });
      txt(g, 'm = metacentric · sm = submetacentric · a = acrocentric', 500, 880, 18, C.cream, { w: 700 });
    },
  };
}

/* ---------- tipurile de marcaj: Q, G, R, C, NOR ---------- */
export function bandTypes() {
  const T = [['Q', 'quinacrină, UV'], ['G', 'tripsină + Giemsa'], ['R', 'tot cromozomul'], ['C', 'centromerele'], ['NOR', 'nitrat de argint']];
  return {
    home: HOME,
    anchors: T.map((_, k) => [100 + k * 200, 120]),
    draw(g, t, b) {
      bg(g);
      const bands = [[0.06, 0.06], [0.17, 0.05], [0.28, 0.04], [0.46, 0.07], [0.6, 0.05], [0.7, 0.08], [0.84, 0.05]];
      T.forEach(([n, s], k) => {
        const x = 100 + k * 200, a = dimA(b, k), top = 260, len = 440, w = 52;
        pill(g, x, 120, 120, 56, C.hi, n, { size: 24, alpha: a, glow: on(b, k) ? 1 : 0 });
        txt(g, s, x, 180, 17, C.cream, { alpha: a, w: 700 });
        g.save(); g.globalAlpha *= a;
        const base = k === 0 ? '#1d2a4a' : k === 4 ? '#efe6ff' : '#efe6ff';
        g.fillStyle = base; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(x - w / 2, top, w, len, 24); g.fill(); g.stroke();
        g.save(); g.beginPath(); g.roundRect(x - w / 2, top, w, len, 24); g.clip();
        if (k === 0) { bands.forEach(([p, h]) => { g.shadowColor = '#c8ff6a'; g.shadowBlur = 14; g.fillStyle = '#c8ff6a'; g.fillRect(x - w / 2, top + p * len, w, h * len); }); g.shadowBlur = 0; g.fillStyle = '#efffa0'; g.fillRect(x - w / 2, top + len * 0.9, w, len * 0.1); }
        if (k === 1) bands.forEach(([p, h]) => { g.fillStyle = '#4b2f7d'; g.fillRect(x - w / 2, top + p * len, w, h * len); });
        if (k === 2) { g.fillStyle = '#4b2f7d'; g.fillRect(x - w / 2, top, w, len); bands.forEach(([p, h]) => { g.fillStyle = '#efe6ff'; g.fillRect(x - w / 2, top + p * len, w, h * len); }); }
        if (k === 3) { g.fillStyle = '#4b2f7d'; g.fillRect(x - w / 2, top + len * 0.3, w, len * 0.12); }
        g.restore();
        g.fillStyle = C.cen; g.beginPath(); g.ellipse(x, top + len * (k === 4 ? 0.1 : 0.36), w * 0.6, 12, 0, 0, 7); g.fill(); g.stroke();
        if (k === 4) { g.fillStyle = '#2a1a10'; for (const sd of [-12, 12]) { g.beginPath(); g.arc(x + sd, top - 30, 12, 0, 7); g.fill(); g.stroke(); } }
        g.restore();
        if (k === 0) txt(g, 'capătul lui Y\nstrălucește', x, 780, 17, C.hi, { alpha: a });
        if (k === 4) txt(g, 'pe acrocentrici', x, 780, 17, C.hi, { alpha: a });
        if (on(b, k)) ring(g, x, top + len / 2, 80, len / 2 + 30, st(b, k));
      });
      txt(g, 'Q, G, R: benzi pe toată lungimea · C, NOR: doar anumite regiuni', 500, 880, 19, C.cream, { w: 700 });
    },
  };
}

/* ---------- coperta LP 2 + recapitularea ---------- */
export function cover2() {
  return {
    home: HOME,
    anchors: [[170, 120], [500, 120], [830, 120], [500, 560]],
    draw(g, t, b) {
      bg(g);
      panel(g, 30, 40, 290, 450); panel(g, 355, 40, 290, 450); panel(g, 680, 40, 290, 450);
      // 1: metafază
      cell(g, 175, 260, 115, 95);
      for (const [x, y, r] of [[140, 230, 0.4], [175, 260, -0.3], [210, 235, 1.2], [160, 290, 0.8], [200, 290, -1]]) chrom(g, x, y, { p: 10, q: 18, w: 8, col: C.chr, rot: r });
      txt(g, 'preparatul', 175, 440, 20, C.cream);
      // 2: FISH
      chrom(g, 500, 220, { p: 50, q: 100, w: 26, col: '#9a86c8', open: 0.16 });
      for (const sd of [-1, 1]) { g.save(); g.shadowColor = '#7dff9e'; g.shadowBlur = 22; dot(g, 500 + sd * 17, 280, 10, '#7dff9e', { ow: 2 }); g.restore(); }
      txt(g, 'FISH, CGH', 500, 440, 20, C.cream);
      // 3: bandare G
      for (const x of [800, 860]) { g.save(); g.fillStyle = '#efe6ff'; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.roundRect(x - 20, 110, 40, 260, 18); g.fill(); g.stroke(); g.restore(); for (const [p, h] of [[0.1, 0.07], [0.3, 0.06], [0.55, 0.08], [0.75, 0.06]]) { g.fillStyle = '#4b2f7d'; g.fillRect(x - 20, 110 + p * 260, 40, h * 260); } }
      txt(g, 'bandarea G', 830, 440, 20, C.cream);
      // 4: cariotipul
      panel(g, 30, 520, 940, 380);
      KAR.forEach(([gr, list], gi) => list.forEach(([n, ty, sz], k) => { const x = 70 + (gi * 3 + k) * 38 + gi * 8, L = 150 * sz, p = ty === 'm' ? L * 0.46 : ty === 's' ? L * 0.3 : L * 0.14; chrom(g, x, 640 + p + (150 - L), { p, q: L - p, w: 9, col: n === 'X' ? C.mat : n === 'Y' ? C.pat : C.chr, open: 0.1 }); }));
      txt(g, '46,XX · 46,XY', 500, 860, 26, C.hi);
      [[175, 265, 160, 230], [500, 265, 160, 230], [830, 265, 160, 230], [500, 710, 480, 200]].forEach(([x, y, rx, ry], k) => { if (on(b, k)) ring(g, x, y, rx, ry, st(b, k)); });
    },
  };
}
export function recap2() { const c = cover2(); return { home: HOME, anchors: [], draw: (g, t, b) => c.draw(g, t, { ...b, i: -1 }) }; }

/* ---------- de la metafază la cariotip: cariograma, idiograma, formula ---------- */
export function kflow() {
  return {
    home: HOME,
    anchors: [[60, 90], [560, 90], [60, 560], [560, 560]],
    draw(g, t, b) {
      bg(g);
      // 1: metafaza fotografiată
      panel(g, 30, 40, 450, 440, { stroke: on(b, 0) ? C.hi : undefined, lw: on(b, 0) ? 5 : 3, alpha: dimA(b, 0) });
      txt(g, 'metafaza (captată cu camera)', 255, 80, 19, C.hi, { alpha: dimA(b, 0) });
      cell(g, 255, 270, 170, 140, { alpha: dimA(b, 0) });
      const R = [[0.4, -90, -60], [-0.3, -20, -80], [1.2, 60, -50], [0.8, -110, 20], [-1, -40, 30], [0.2, 40, 10], [1.6, 100, 40], [-0.7, -70, 90], [0.9, 10, 80], [-1.3, 80, 100]];
      R.forEach(([r, dx, dy], k) => chrom(g, 255 + dx, 270 + dy, { p: 12, q: 22, w: 9, col: k === 3 ? C.mat : C.chr, rot: r, alpha: dimA(b, 0) }));
      // 2: cariograma
      const a1 = dimA(b, 1);
      panel(g, 520, 40, 450, 440, { stroke: on(b, 1) ? C.hi : undefined, lw: on(b, 1) ? 5 : 3, alpha: a1 });
      txt(g, 'cariograma: perechi de omologi', 745, 80, 19, C.hi, { alpha: a1 });
      KAR.forEach(([gr, list], gi) => list.forEach(([n, ty, sz], k) => { const col = Math.floor((gi * 3 + k) / 1); const x = 560 + ((gi * 3 + k) % 8) * 52, y = 150 + Math.floor((gi * 3 + k) / 8) * 110, L = 80 * sz, p = ty === 'm' ? L * 0.46 : ty === 's' ? L * 0.3 : L * 0.14; for (const dx of [-9, 9]) chrom(g, x + dx, y + p + (80 - L) / 2, { p, q: L - p, w: 7, col: n === 'X' ? C.mat : n === 'Y' ? C.pat : C.chr, open: 0.1, bi: true, alpha: a1 }); }));
      txt(g, 'descrescător, în 7 grupe (A–G)', 745, 455, 18, C.cream, { alpha: a1, w: 700 });
      // 3: idiograma
      const a2 = dimA(b, 2);
      panel(g, 30, 520, 450, 380, { stroke: on(b, 2) ? C.hi : undefined, lw: on(b, 2) ? 5 : 3, alpha: a2 });
      txt(g, 'idiograma (schema benzilor)', 255, 560, 19, C.hi, { alpha: a2 });
      [[150, 1], [255, 0.8], [360, 0.55]].forEach(([x, sz], k) => { const top = 610, len = 250 * sz, w = 30; g.save(); g.globalAlpha *= a2; g.fillStyle = '#ffffff'; g.strokeStyle = OUT; g.lineWidth = 4; g.beginPath(); g.roundRect(x - w / 2, top, w, len, 14); g.fill(); g.stroke(); g.save(); g.beginPath(); g.roundRect(x - w / 2, top, w, len, 14); g.clip(); for (let j = 0; j < 9; j += 2) { g.fillStyle = '#222'; g.fillRect(x - w / 2, top + (j / 9) * len, w, len / 14); } g.restore(); g.restore(); });
      // 4: formula
      const a3 = dimA(b, 3);
      panel(g, 520, 520, 450, 380, { stroke: on(b, 3) ? C.hi : undefined, lw: on(b, 3) ? 5 : 3, alpha: a3 });
      txt(g, 'cariotipul = formula', 745, 560, 19, C.hi, { alpha: a3 });
      pill(g, 745, 650, 300, 70, C.mem, '46,XX', { size: 32, alpha: a3 });
      pill(g, 745, 740, 300, 70, C.mem, '46,XY', { size: 32, alpha: a3 });
      pill(g, 745, 830, 300, 70, C.key, '47,XY,+21', { size: 30, alpha: a3, col: '#fff' });
    },
  };
}
