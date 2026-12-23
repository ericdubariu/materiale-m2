// Scene generice pentru Genetică pe motorul comun: liste pe două coloane, carduri, pași numerotați, tabel.
// ACELAȘI fișier în toate deck-urile de Genetică pe niveluri. Toate sunt statice: se aprinde doar ce ține de punctul curent.
import { HOME, C, INK, panel, txt, pill, dot, arr } from './gk.js';

// rupe un text lung pe două rânduri, la spațiul cel mai apropiat de mijloc
export const wrap = (s, max) => { s = String(s); if (s.length <= max) return s; const m = s.length / 2; let best = -1; for (let i = 0; i < s.length; i++) if (s[i] === ' ' && (best < 0 || Math.abs(i - m) < Math.abs(best - m))) best = i; return best < 0 ? s : s.slice(0, best) + '\n' + s.slice(best + 1); };
// badge-urile care ar cădea în același loc se înșiră pe verticală
export function spread(A) { const seen = {}; return A.map(([x, y]) => { const k = x + ',' + y; const n = seen[k] = (seen[k] || 0) + 1; return [x, y + (n - 1) * 62]; }); }
const PILL = () => [C.blue, C.green, C.yellow, C.violet];

/* ---------- liste pe două coloane ---------- */
// sceneOpts: { cols: [[titlu, [itemi]], [titlu, [itemi]]], map: [[col, idx[]] pentru fiecare punct], foot }
export function lists({ spec }) {
  const o = spec.sceneOpts || {}; const cols = o.cols || []; const map = o.map || [];
  const dyOf = (c) => Math.min(78, 760 / Math.max(1, cols[c] ? cols[c][1].length : 1));
  const anchors = spread(map.map(([c, idx]) => [c ? 545 : 55, 140 + ((idx && idx[0]) || 0) * dyOf(c)]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      cols.forEach(([h, items], c) => {
        const x0 = c ? 520 : 30, w = 450;
        const litCol = b.i >= 0 && map[b.i] && map[b.i][0] === c, a = b.i < 0 || litCol ? 1 : 0.55;
        panel(g, x0, 30, w, 870, { stroke: litCol ? C.hi : undefined, lw: litCol ? 5 : 3, alpha: a });
        txt(g, h, x0 + w / 2, 75, 25, C.hi, { alpha: a });
        const dy = dyOf(c);
        items.forEach((s, k) => {
          const y = 140 + k * dy, lit = litCol && (map[b.i][1] || []).includes(k);
          pill(g, x0 + w / 2, y, w - 40, dy - 12, lit ? C.hi : C.row, null, { r: 14, ow: lit ? 4 : 2, alpha: a });
          txt(g, wrap(s, 40), x0 + w / 2, y, s.length > 40 ? 15 : Math.min(17, dy * 0.3), lit ? INK : C.cream, { stroke: false, w: 700, alpha: a });
        });
      });
      if (o.foot) txt(g, o.foot, 500, 915, 18, C.hi);
    },
  };
}

/* ---------- carduri (1–4) ---------- */
// sceneOpts: { cards: [[titlu, [rânduri]]×≤4], map: [[indici carduri]…] }
export function cards({ spec }) {
  const o = spec.sceneOpts || {}; const K = o.cards || []; const map = o.map || [];
  const cols = K.length > 2 ? 2 : K.length, rows = Math.ceil(K.length / cols), w = (960 - (cols - 1) * 16) / cols, h = (850 - (rows - 1) * 16) / rows;
  const pos = K.map((_, k) => [20 + (k % cols) * (w + 16), 62 + Math.floor(k / cols) * (h + 16)]);
  const anchors = spread(map.map((m) => [pos[m[0] ?? 0][0] + 20, pos[m[0] ?? 0][1] + 20]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      K.forEach(([hd, lines], k) => {
        const [x, y] = pos[k], lit = b.i >= 0 && (map[b.i] || []).includes(k), a = b.i < 0 || lit ? 1 : 0.55;
        panel(g, x, y, w, h, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3 });
        pill(g, x + w / 2, y + 48, w - 60, 56, PILL()[k % 4], wrap(hd, 30), { size: hd.length > 30 ? 16 : 21, alpha: a });
        const dy = Math.min(62, (h - 110) / Math.max(1, lines.length));
        lines.forEach((s, j) => txt(g, wrap(s, cols > 1 ? 34 : 60), x + w / 2, y + 110 + dy * (j + 0.5), s.length > 34 ? 16 : 18, C.cream, { alpha: a, w: 700, stroke: false }));
      });
    },
  };
}

/* ---------- pași numerotați ---------- */
// sceneOpts: { title, steps: [text], map: [[indici]…] }
export function steps({ spec }) {
  const o = spec.sceneOpts || {}; const S = o.steps || []; const map = o.map || [];
  const y0 = o.title ? 150 : 90, dy = Math.min(112, (870 - y0) / Math.max(1, S.length));
  const anchors = spread(map.map((m) => [40, y0 + (m[0] ?? 0) * dy - 10]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      if (o.title) txt(g, o.title, 500, 90, 24, C.hi);
      S.forEach((s, k) => {
        const y = y0 + k * dy + dy / 2 - 10, on = b.i >= 0 && (map[b.i] || []).includes(k), a = b.i < 0 || on ? 1 : 0.55;
        pill(g, 590, y, 740, dy - 16, on ? C.hi : C.row, null, { r: 16, ow: on ? 4 : 2, alpha: a });
        dot(g, 170, y, 26, C.green, { alpha: a }); txt(g, String(k + 1), 170, y, 22, INK, { stroke: false, alpha: a });
        txt(g, wrap(s, 50), 590, y, s.length > 52 ? 17 : 20, on ? INK : C.cream, { stroke: false, w: 700, alpha: a });
        if (k < S.length - 1) arr(g, 170, y + 30, 170, y + dy - 40, C.dim, 4, a * 0.8);
      });
    },
  };
}

/* ---------- tabel (tabelele de segregare, fișa unei probleme) ---------- */
// sceneOpts: { title, head: [col…], rows: [[…]], map: [[rânduri]…], hi: index coloană evidențiată, foot }
export function segTab({ spec }) {
  const o = spec.sceneOpts || {}; const head = o.head || []; const rows = o.rows || []; const map = o.map || [];
  const n = Math.max(1, head.length || (rows[0] || []).length), w = 940 / n, y0 = head.length ? 140 : 90, dy = Math.min(105, (860 - y0) / Math.max(1, rows.length));
  const anchors = spread(map.map((m) => [30, y0 + (m[0] ?? 0) * dy + 10]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      if (o.title) txt(g, o.title, 500, 45, 22, C.hi);
      head.forEach((h, c) => pill(g, 30 + w * (c + 0.5), 95, w - 12, 56, C.green, h, { size: 18 }));
      rows.forEach((row, r) => {
        const lit = b.i >= 0 && (map[b.i] || []).includes(r), a = b.i < 0 || lit || !map.length ? 1 : 0.55, y = y0 + r * dy;
        panel(g, 30, y, 940, dy - 10, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3 });
        row.forEach((s, c) => { if (s == null) return; txt(g, wrap(String(s), Math.round(66 / n)), 30 + w * (c + 0.5), y + (dy - 10) / 2, String(s).length > 66 / n ? 17 : 21, c === o.hi ? C.hi : C.cream, { alpha: a, w: c === o.hi ? 800 : 700, stroke: false }); });
      });
      if (o.foot) txt(g, o.foot, 500, 912, 18, C.hi);
    },
  };
}
