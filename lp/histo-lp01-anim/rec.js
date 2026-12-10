// Secțiunea de recapitulare (Histologie M2): „stația pe scurt”, câte un slide pe lamă.
// Aceleași poze reale și aceleași cercuri ca pe slide-urile atlas (copiate în slides.js din sceneOpts-ul lor, nu scrise de mână).
// Rândurile: ob. mic → ob. mare (una sau două poze, fiecare pe rândul ei) → lama ta față în față cu lama din DD.
// Punctele urmează fișa: recunoașterea (ob. mic, fără cercuri) → ob. mic → ob. mare → DD; camera stă pe rândul punctului.
import { OUT } from './kit2d.js';

const IMG = {};
function img(n) { if (!IMG[n]) { const i = new Image(); i.src = `img/${n}.jpg`; IMG[n] = i; } return IMG[n]; }
const COLS = ['#ffe36e', '#7fe8ff', '#9dff8a', '#ffa3e0', '#ffb36b', '#c9b3ff', '#ff8a8a', '#ffffff'];
const WW = 1600, GAP = 96, WELL = [724, 676];

function mark(g, m, k, on, t) {
  const c = m.color || COLS[k % COLS.length];
  g.save();
  g.lineWidth = 9; g.strokeStyle = OUT; g.beginPath(); g.ellipse(m.x, m.y, m.rx, m.ry, m.rot || 0, 0, 7); g.stroke();
  g.lineWidth = on ? 6 : 4.5; g.strokeStyle = c; if (on) { g.shadowColor = c; g.shadowBlur = 16; }
  g.beginPath(); g.ellipse(m.x, m.y, m.rx, m.ry, m.rot || 0, 0, 7); g.stroke();
  g.restore();
}

export function recLama({ spec }) {
  // sceneOpts.rows = [{ ims: [poze], pts: [punctele la care camera stă pe rând], lit: punctul de la care se aprind cercurile }]
  // sceneOpts.phases = eticheta fazei pentru fiecare punct
  const o = spec.sceneOpts;
  let y = GAP; const rows = o.rows.map((r) => {
    const sum = r.ims.reduce((a, p) => a + p.W / p.H, 0); const h = (WW - 40 * (r.ims.length - 1)) / sum;
    let x = 0; const ims = r.ims.map((p) => { const w = (p.W / p.H) * h; const s = w / p.W; const q = { ...p, x, y, w, h, s }; x += w + 40; return q; });
    const row = { ...r, y, h, ims }; y += h + GAP; return row;
  });
  const H = y;
  const s0 = Math.min(WELL[0] / WW, WELL[1] / H);
  const camRow = (r) => { const s = Math.min(WELL[0] / (WW + 70), WELL[1] / (r.h + GAP * (r.h / WW > 0.75 ? 2.6 : 1.6))); return { x: WW / 2, y: r.y + r.h / 2 - GAP * 0.28, z: s / s0 }; };
  const nP = Math.max(...rows.flatMap((r) => r.pts)) + 1;
  const rowOf = Array.from({ length: nP }, (_, i) => rows.findIndex((r) => r.pts.includes(i)));
  rows.forEach((r) => { r.M = r.lit == null ? [] : r.ims.flatMap((p) => (p.marks || []).map((m) => ({ ...m, x: p.x + m.x * p.s, y: r.y + m.y * p.s, rx: m.rx * p.s, ry: (m.ry ?? m.rx) * p.s, lx: m.lx != null ? p.x + m.lx * p.s : null, ly: m.ly != null ? r.y + m.ly * p.s : null }))); });
  const labels = [];
  rows.forEach((r) => {
    r.ims.forEach((p) => { if (p.cap) labels.push({ at: [p.x + p.w / 2, r.y - 34], html: p.cap, beats: r.pts }); });
    r.M.forEach((m) => labels.push({ at: [m.lx ?? m.x, m.ly ?? m.y + m.ry + 30], html: m.lab, beats: r.pts.filter((i) => i >= r.lit) }));
  });
  // ecusonul punctului: colțul stâng al rândului lui; al doilea punct pe același rând, în colțul drept
  const anchors = Array.from({ length: nP }, (_, i) => { const r = rows[rowOf[i]]; const k = r.pts.indexOf(i); return [k ? WW - 46 : 46, r.y + 46]; });
  return {
    W: WW, H, home: { x: WW / 2, y: H / 2, z: 1 }, cams: rowOf.map((ri) => camRow(rows[ri])), camSpeed: 2.6,
    anchors, labels,
    phase: (i) => (o.phases || [])[i] || '',
    draw(g, t, b) {
      g.fillStyle = '#100916'; g.fillRect(-4000, -4000, 8000 + WW, 8000 + H);
      const act = b.i >= 0 ? rowOf[b.i] : -1;
      rows.forEach((r, ri) => {
        r.ims.forEach((p) => {
          const im = img(p.img);
          if (im.complete && im.naturalWidth) g.drawImage(im, p.x, r.y, p.w, r.h);
          g.save(); g.strokeStyle = OUT; g.lineWidth = 8; g.strokeRect(p.x, r.y, p.w, r.h); g.restore();
        });
        if (r.lit != null && b.i >= r.lit) r.M.forEach((m, k) => mark(g, m, k, r.pts.includes(b.i), t));
        if (act >= 0 && act !== ri) { g.save(); g.fillStyle = 'rgba(16,9,22,.72)'; g.fillRect(-10, r.y - 10, WW + 20, r.h + 20); g.restore(); }
      });
    },
  };
}
