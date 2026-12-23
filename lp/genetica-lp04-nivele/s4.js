// Scenele Genetică LP 4 pe motorul comun (Anomaliile cromozomiale structurale): cromozomi „pe segmente” cu litere, ca schemele din caiet
// (pag. 44–47): plăcuțe cu tipurile de anomalii (static), scene animate prin morfare între stări (deleție, inel, inversie,
// izocromozom, translocație reciprocă, robertsoniană), Prader-Willi / Angelman, gameții purtătorului 14/21, tabelul rupturilor.
import { bg, HOME, C, OUT, INK, panel, txt, pill, dot, ell, arr, ring, chrom, cell, st, on, clamp, lerp, ease } from './gk.js';
import { wrap, spread } from './gs.js';

const SAGE = () => C.green;   // al treilea cromozom (14 / 13): verde

// culoarea unui segment după literă: A–J = primul cromozom (galben), K–T = al doilea (albastru), U–Z = al treilea (verde), brațele scurte ale acrocentricilor (litere mici) = violet
function colOf(L) { if (L === '[abl]') return C.chr; if (L === '[bcr]') return C.pat; const c = L.replace(/[\[\]~]/g, '')[0]; if (/[A-J]/.test(c)) return C.chr; if (/[K-T]/.test(c)) return C.pat; if (/[U-Z]/.test(c)) return SAGE(); return C.sat; }

// un segment de cromozom (plăcuță cu literă)
function sg(g, x, y, L, o = {}) {
  const w = o.w || 46, h = o.h || 48, a = o.a ?? 1; if (a <= 0.01) return;
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.globalAlpha *= clamp(a);
  g.fillStyle = o.col || colOf(L); g.strokeStyle = o.hi ? C.hi : OUT; g.lineWidth = o.hi ? 6 : Math.max(3, w * 0.1);
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, Math.min(14, w * 0.3)); g.fill(); g.stroke();
  const s = L.replace(/[\[\]~]/g, '');
  if (s) { g.font = `800 ${Math.min(h * 0.5, (w * 1.5) / Math.max(1, s.length))}px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText(s, 0, 2); }
  g.restore();
}
// centromerul (strangulare)
function cz(g, x, y, o = {}) { const w = o.w || 46, a = o.a ?? 1; if (a <= 0.01) return; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.globalAlpha *= clamp(a); g.fillStyle = C.cen; g.strokeStyle = INK; g.lineWidth = Math.max(2, w * 0.06); g.beginPath(); g.ellipse(0, 0, w * 0.44, Math.max(7, w * 0.24), 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
// tăietura (ruptura): linie portocalie în zig-zag
function cut(g, x, y, w, a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha *= clamp(a); g.strokeStyle = C.key; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); const n = 5; for (let k = 0; k <= n; k++) { const xx = x - w / 2 - 12 + (k * (w + 24)) / n, yy = y + (k % 2 ? -7 : 7); k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.restore(); }
function xmark(g, x, y, r, a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha *= clamp(a); g.strokeStyle = C.bad; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke(); g.restore(); }

// tokenii unui cromozom scris ca text: 'AB|CDE', '~D' = segment rotit 180°, '[abl]' = etichetă lungă, '|' = centromer
const toks = (s) => s.match(/~?(\[[^\]]+\]|[A-Za-z]|\|)/g) || [];
// așază un cromozom vertical cu centromerul (sau mijlocul) la y; întoarce lista de piese [tok, x, y]
function lay(s, x, y, h, cg) {
  const T = toks(s); const ci = T.filter((q) => q === '|').length > 1 ? -1 : T.indexOf('|');
  const H = (t) => (t === '|' ? cg : h);
  let yy = y; if (ci >= 0) { for (let k = 0; k < ci; k++) yy -= H(T[k]); yy -= cg / 2; } else { yy -= T.reduce((a, t) => a + H(t), 0) / 2; }
  return T.map((t) => { const c = yy + H(t) / 2; yy += H(t); return [t, x, c]; });
}
function drawStack(g, s, x, y, o = {}) {
  const w = o.w || 34, h = o.h || 34, cg = o.cg ?? h * 0.42;
  for (const [t, xx, yy] of lay(s, x, y, h, cg)) { if (t === '|') cz(g, xx, yy, { w, a: o.a }); else sg(g, xx, yy, t.replace('~', ''), { w, h, a: o.a, rot: t[0] === '~' ? Math.PI : 0, hi: o.hiTok && o.hiTok.includes(t.replace('~', '')) }); }
}
// cromozom inelar: segmentele pe un cerc
function drawRing(g, s, x, y, o = {}) {
  const w = o.w || 34, T = toks(s), n = T.length, R = o.R || Math.max(28, (n * w * 0.9) / (2 * Math.PI));
  g.save(); g.globalAlpha *= clamp(o.a ?? 1); g.strokeStyle = OUT; g.lineWidth = Math.max(3, w * 0.14); g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke(); g.restore();
  T.forEach((t, k) => { const ang = -Math.PI / 2 + (k * 2 * Math.PI) / n, xx = x + Math.cos(ang) * R, yy = y + Math.sin(ang) * R; if (t === '|') cz(g, xx, yy, { w, a: o.a, rot: ang + Math.PI / 2 }); else sg(g, xx, yy, t.replace('~', ''), { w, h: w, a: o.a, rot: ang + Math.PI / 2 }); });
}

/* ---------- plăcuțele cu tipurile de anomalii (ca în caiet) ---------- */
// fiecare plăcuță: titlu, piese (șir = cromozom, '→', '+', {r:'…'} = inel, {x:'…'} = fragment pierdut), notă jos
export const TILES = {
  delt: { t: 'Deleție terminală (del)', L: ['AB|CDE', '→', 'B|CDE', { x: 'A' }], f: '5p− · Cri du chat' },
  deli: { t: 'Deleție interstițială (del)', L: ['AB|CDEF', '→', 'AB|CEF', { x: 'D' }], f: 'monosomie parțială' },
  ring: { t: 'Cromozom inelar (r)', L: ['AB|CDEF', '→', { r: 'B|CDE' }, { x: 'AF' }], f: 'r(X), r(21), r(18)…' },
  iso: { t: 'Izocromozom (i)', L: ['AB|CDE', '→', 'AB|BA', 'EDC|CDE'], f: 'i(Xp) · i(Xq) la Turner' },
  dup: { t: 'Duplicație (dup)', L: ['AB|CDE', '→', 'AB|CDDE'], f: 'trisomie parțială' },
  dupi: { t: 'Duplicație în tandem inversat', L: ['AB|CDE', '→', 'AB|CD~DE'], f: 'fragmentul dublat, întors' },
  invpa: { t: 'Inversie paracentrică (inv)', L: ['AB|CDEF', '→', 'AB|C~E~DF'], f: 'un braț · forma nu se schimbă' },
  invpe: { t: 'Inversie pericentrică (inv)', L: ['AB|CDEF', '→', 'A~D~C|~BEF'], f: 'prinde centromerul · forma se poate schimba' },
  ins: { t: 'Inserție (ins)', L: ['AB|CDE', 'KL|MNO', '→', 'AB|CE', 'KL|MDNO'], f: '3 rupturi · echilibrată' },
  rcp: { t: 'Translocație reciprocă (rcp)', L: ['AB|CDE', 'KL|MNO', '→', 'AB|CDNO', 'KL|ME'], f: '2 cromozomi derivați (der)' },
  rob: { t: 'Translocație robertsoniană (rob)', L: ['u|VWXY', 'k|LMN', '→', 'YXWV|LMN', { x: 'uk' }], f: 'acrocentrici · 45 de cromozomi' },
  dic: { t: 'Cromozom dicentric (dic)', L: ['AB|CDE', 'KL|MNO', '→', 'AB|CL|MNO', { x: 'DEK' }], f: 'două centromere · instabil' },
  ph: { t: 'Cromozomul Philadelphia: t(9;22)', L: ['AB|CD[abl]', 'K|[bcr]MN', '→', 'AB|CDMN', 'K|[bcr][abl]'], f: 'der(22) = Ph · gena bcr/abl' },
};
function drawTile(g, key, x, y, w, h, o = {}) {
  const T = TILES[key]; if (!T) return; const a = o.a ?? 1;
  panel(g, x, y, w, h, { alpha: a, stroke: o.lit ? C.hi : undefined, lw: o.lit ? 5 : 3, fill: o.lit ? 'rgba(255,227,110,.08)' : undefined });
  if (o.anon) txt(g, String(o.n), x + 44, y + 44, 34, C.hi, { alpha: a, w: 800, stroke: false });
  else txt(g, wrap(T.t, o.wrapAt || 30), x + w / 2, y + 30, o.ts || 19, o.lit ? C.hi : C.cream, { alpha: a, w: 800, stroke: false });
  // dimensiunea segmentelor: după cel mai înalt cromozom și lățimea totală
  const items = T.L; const maxN = Math.max(...items.filter((s) => typeof s === 'string' && s.length > 1).map((s) => { const T = toks(s), n = T.filter((q) => q !== '|').length, c = T.indexOf('|'); if (c < 0 || T.filter((q) => q === '|').length > 1) return n + 0.5; return 2 * Math.max(c, T.length - c - 1) + 0.5; }), 3);
  const hAvail = h - 110; let sz = Math.min(o.max || 40, hAvail / maxN);
  const units = items.map((s) => (typeof s === 'string' ? (s.length > 1 ? 1.25 : 0.8) : s.r ? 2.4 : s.x ? 1.2 : 1));
  const tot = units.reduce((p, q) => p + q, 0); sz = Math.min(sz, (w - 30) / (tot * 1.35));
  let xx = x + (w - tot * sz * 1.35) / 2; const cy = y + 42 + hAvail / 2 + 8;
  items.forEach((s, k) => {
    const uw = units[k] * sz * 1.35, cx = xx + uw / 2; xx += uw;
    if (s === '→') arr(g, cx - uw * 0.35, cy, cx + uw * 0.35, cy, C.cream, Math.max(4, sz * 0.16), a);
    else if (s === '+') txt(g, '+', cx, cy, sz, C.cream, { alpha: a });
    else if (typeof s === 'string') drawStack(g, s, cx, cy, { w: sz, h: sz, a });
    else if (s.r) drawRing(g, s.r, cx, cy, { w: sz * 0.9, a, R: sz * 0.74 });
    else if (s.x) { s.x.split('').forEach((L, j) => { const yy = cy - (s.x.length - 1) * sz * 0.6 + j * sz * 1.2; sg(g, cx, yy, L, { w: sz * 0.8, h: sz * 0.8, a: a * 0.45 }); xmark(g, cx, yy, sz * 0.38, a); }); }
  });
  if (T.f && !o.anon) txt(g, wrap(T.f, o.wrapAt ? o.wrapAt + 6 : 36), x + w / 2, y + h - 26, o.fs || 16, C.hi, { alpha: a, w: 700, stroke: false });
}
// sceneOpts: { tiles: [chei], cols: 3, map: [[indici plăcuțe] pt fiecare punct], foot, anon: true = fără nume și fără notă, doar numărul (pentru stații) }
export function tiles({ spec }) {
  const o = spec.sceneOpts || {}; const L = o.tiles || []; const cols = o.cols || Math.min(3, L.length); const rows = Math.ceil(L.length / cols);
  const x0 = 20, y0 = 62, gw = 960, gh = o.foot ? 816 : 852, w = (gw - (cols - 1) * 14) / cols, h = (gh - (rows - 1) * 14) / rows;
  const pos = L.map((_, k) => [x0 + (k % cols) * (w + 14), y0 + Math.floor(k / cols) * (h + 14)]);
  const map = o.map || [];
  const anchors = spread(map.map((m) => { const p = pos[m[0]] || [40, 40]; return [p[0] + 18, p[1] + 18]; }));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      L.forEach((key, k) => { const lit = b.i >= 0 && (map[b.i] || []).includes(k); drawTile(g, key, pos[k][0], pos[k][1], w, h, { anon: o.anon, n: k + 1, lit, a: b.i < 0 || lit || !map.length ? 1 : 0.55, ts: cols > 2 ? 18 : 22, fs: cols > 2 ? 15 : 18, wrapAt: cols > 2 ? 24 : 34, max: o.max || (cols > 2 ? 40 : 62) }); });
      if (o.foot) txt(g, o.foot, 500, 912, 18, C.hi);
    },
  };
}

/* ---------- coperta: deleție, translocație reciprocă, robertsoniană + banda cu sindroamele ---------- */
export function cover4() {
  return {
    home: HOME,
    anchors: [[50, 92], [370, 92], [690, 92], [50, 560]],
    draw(g, t, b) {
      bg(g);
      ['delt', 'rcp', 'rob'].forEach((k, j) => drawTile(g, k, 20 + j * 325, 62, 310, 460, { lit: on(b, j), ts: 18, fs: 15, wrapAt: 24 }));
      panel(g, 20, 540, 960, 370, { stroke: on(b, 3) ? C.hi : undefined, lw: on(b, 3) ? 5 : 3 });
      const S = [['Cri du chat', '5p−'], ['Wolf-Hirschhorn', '4p−'], ['Prader-Willi', '15q11-13 pat.'], ['Angelman', '15q11-13 mat.'], ['Williams', '7q11.23'], ['DiGeorge', '22q11.2']];
      S.forEach(([n, f], k) => { const x = 175 + (k % 3) * 325, y = 610 + Math.floor(k / 3) * 140; pill(g, x, y, 290, 58, k < 2 ? C.key : C.pat, n, { size: 21 }); txt(g, f, x, y + 52, 21, C.cream); });
      txt(g, 'deleții vizibile (portocaliu) · microdeleții, doar cu FISH (albastru)', 500, 862, 19, C.hi);
    },
  };
}
export function recap4() { const c = cover4(); return { home: HOME, anchors: [], draw: (g, t, b) => c.draw(g, t, { ...b, i: -1 }) }; }

/* ---------- tabelul cu numărul de rupturi (cartea 1, tabelul 3) ---------- */
const BRK = [
  ['o ruptură', 'deleție terminală', '—'],
  ['două rupturi', 'deleție interstițială · inel · dup/del prin schimb inegal între cromatide surori · inversie', 'translocație reciprocă · robertsoniană · dup/del prin recombinare inegală'],
  ['trei rupturi', 'rearanjări variate', 'inserție'],
];
export function brkTab({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [];
  const xs = [20, 230, 610], ws = [200, 370, 370], ys = [140, 300, 640], hs = [150, 330, 150];
  const anchors = map.map((cells) => { const [r, c] = cells[0]; return [xs[c] + 20, ys[r] + 20]; });
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      ['', 'un cromozom', 'doi cromozomi'].forEach((h, c) => { if (h) pill(g, xs[c] + ws[c] / 2, 85, ws[c] - 10, 68, C.mem, h, { size: 22 }); });
      BRK.forEach((row, r) => row.forEach((s, c) => {
        const lit = b.i >= 0 && (map[b.i] || []).some(([rr, cc]) => rr === r && cc === c), a = b.i < 0 || lit ? 1 : 0.55;
        panel(g, xs[c], ys[r], ws[c], hs[r] - 10, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3, fill: lit ? 'rgba(255,227,110,.10)' : undefined });
        const lines = c === 0 ? [s] : s.split(' · ');
        lines.forEach((ln, j) => txt(g, wrap(ln, 26), xs[c] + ws[c] / 2, ys[r] + (hs[r] - 10) / 2 + (j - (lines.length - 1) / 2) * (c ? 66 : 0), c === 0 ? 22 : 19, s === '—' ? C.dim : c === 0 ? C.hi : C.cream, { alpha: a, w: c ? 700 : 800 }));
      }));
      txt(g, 'stabile = cu un singur centromer · cartea 1, tabelul 3', 500, 870, 18, C.dim);
    },
  };
}

/* ---------- motorul de morfare: stări succesive ale acelorași piese ---------- */
// piese: { id: [tok, x, y, rot, alpha] } pe stare; states[0] = la început, states[k+1] = după punctul k
const HS = 74, CG = 26; // înălțimea unui segment și a centromerului în scenele animate
function S(...chroms) { // chroms: [șir, x, y, prefix, o] → stare
  const out = {};
  for (const [s, x, y, pre, o = {}] of chroms) { lay(s, x, y, HS, CG).forEach(([tk, xx, yy], k) => { const id = pre + (o.ids ? o.ids[k] : tk.replace('~', '')); out[id] = [tk.replace('~', ''), xx, yy, tk[0] === '~' ? Math.PI : 0, o.a ?? 1]; }); }
  return out;
}
// y-ul piesei k și granița dintre piesele k și k+1 pentru un cromozom așezat cu lay
const Y = (s, y, k) => lay(s, 0, y, HS, CG)[k][2];
const B = (s, y, k) => { const L = lay(s, 0, y, HS, CG); const h = (t) => (t === '|' ? CG : HS); return L[k][2] + h(L[k][0]) / 2; };
function morph(g, b, states, o = {}) {
  const n = states.length; let A, Bs, p;
  if (b.i < 0) { A = Bs = states[n - 1]; p = 1; } else { const k = Math.min(b.i, n - 2); A = states[k]; Bs = states[k + 1]; p = b.i > n - 2 ? 1 : ease(clamp(b.bt / (b.bd * (o.f || 0.6)))); }
  const ids = new Set([...Object.keys(A), ...Object.keys(Bs)]);
  for (const id of ids) {
    const a0 = A[id] || [...Bs[id].slice(0, 4), 0], b0 = Bs[id] || [...A[id].slice(0, 4), 0];
    const x = lerp(a0[1], b0[1], p), y = lerp(a0[2], b0[2], p), r = lerp(a0[3], b0[3], p), al = lerp(a0[4], b0[4], p);
    if (a0[0] === '|') cz(g, x, y, { w: HS, a: al, rot: r }); else sg(g, x, y, a0[0], { w: HS, h: HS, rot: r, a: al });
  }
  return p;
}
function morphScene(states, extra, o = {}) {
  return { home: HOME, anchors: o.anchors || [], draw(g, t, b) { bg(g); const p = morph(g, b, states, o); if (extra) extra(g, t, b, p); } };
}
const gone = (b, k, p) => b.i < 0 || b.i > k || (b.i === k && p > 0.6);
const fade = (b, k) => (b.i < 0 ? 1 : b.i >= k ? st(b, k) : 0);

// cele două tipuri de deleție (animat)
export function delAnim() {
  const L = 'AB|CDE', R = 'AB|CDEF', y = 400;
  const s0 = S([L, 280, y, 'l'], [R, 720, y, 'r']);
  const s1 = { ...s0, lA: ['A', 170, 150, -0.5, 0.25] };
  const s2 = { ...s1, ...S(['AB|CEF', 720, y, 'r']), rD: ['D', 880, 640, 0.6, 0.25] };
  return morphScene([s0, s1, s2, s2], (g, t, b, p) => {
    txt(g, 'deleție terminală', 280, 110, 26, C.hi); txt(g, 'deleție interstițială', 720, 110, 26, C.hi);
    if (on(b, 0)) cut(g, 280, B(L, y, 0), HS, 1 - p);
    if (on(b, 1)) { cut(g, 720, B(R, y, 3), HS, 1 - p); cut(g, 720, B(R, y, 4), HS, 1 - p); }
    if (gone(b, 0, p)) xmark(g, 170, 150, 30);
    if (gone(b, 1, p)) xmark(g, 880, 640, 30);
    txt(g, '1 ruptură → fragmentul\nterminal acentric se pierde', 280, 790, 20, C.cream, { w: 700, alpha: gone(b, 0, p) ? 1 : 0.3 });
    txt(g, '2 rupturi pe același braț →\nfragmentul din mijloc se pierde', 720, 790, 20, C.cream, { w: 700, alpha: gone(b, 1, p) ? 1 : 0.3 });
    if (b.i < 0 || b.i >= 2) txt(g, 'monosomie parțială', 500, 885, 28, C.key, { alpha: fade(b, 2) });
  }, { anchors: [[100, 100], [540, 100], [320, 880]] });
}

// cromozomul inelar (animat)
export function ringAnim() {
  const s = 'AB|CDEF', y = 420;
  const s0 = S([s, 500, y, '']);
  const s1 = { ...s0, A: ['A', 330, 150, -0.6, 0.25], F: ['F', 680, 790, 0.6, 0.25] };
  const ringIds = ['B', '|', 'C', 'D', 'E']; const R = 66; const s2 = { ...s1 };
  ringIds.forEach((id, k) => { const ang = -Math.PI / 2 + (k * 2 * Math.PI) / ringIds.length; s2[id] = [id, 500 + Math.cos(ang) * R, 450 + Math.sin(ang) * R, ang + Math.PI / 2, 1]; });
  return morphScene([s0, s1, s2, s2], (g, t, b, p) => {
    if (on(b, 0)) { cut(g, 500, B(s, y, 0), HS, 1 - p); cut(g, 500, B(s, y, 5), HS, 1 - p); }
    if (gone(b, 0, p)) { xmark(g, 330, 150, 30); xmark(g, 680, 790, 30); }
    txt(g, b.i === 0 ? 'câte o ruptură pe fiecare braț' : 'capetele fragmentului cu centromer se unesc', 500, 100, 24, C.hi);
    if (b.i < 0 || b.i >= 2) txt(g, 'r(X) · r(21) · r(18) · r(22) · r(15)', 500, 880, 26, C.cream, { alpha: fade(b, 2) });
  }, { anchors: [[150, 90], [380, 330], [190, 865]] });
}

// inversiile (animat): paracentrică în stânga, pericentrică în dreapta
export function invAnim() {
  const y = 400;
  const s0 = S(['AB|CDEF', 290, y, 'l'], ['AB|CDEF', 710, y, 'r']);
  const s1 = { ...s0, ...S(['AB|C~E~DF', 290, y, 'l']) };
  const s2 = { ...s1, ...S(['A~D~C|~BEF', 710, y, 'r', { ids: ['A', 'D', 'C', '|', 'B', 'E', 'F'] }]) };
  return morphScene([s0, s1, s2, s2], (g, t, b, p) => {
    txt(g, 'paracentrică', 290, 100, 26, C.hi); txt(g, 'pericentrică', 710, 100, 26, C.hi);
    txt(g, 'ambele rupturi pe același braț\nforma rămâne aceeași', 290, 830, 19, C.cream, { w: 700, alpha: gone(b, 0, p) ? 1 : 0.3 });
    txt(g, 'o ruptură pe fiecare braț\ncentromerul s-a mutat', 710, 830, 19, C.cream, { w: 700, alpha: gone(b, 1, p) ? 1 : 0.3 });
    if (b.i === 0 || b.i === 1) txt(g, '180°', b.i === 0 ? 400 : 830, 520, 30, C.key, { alpha: Math.sin(Math.PI * clamp(b.bt / (b.bd * 0.6))) });
  }, { anchors: [[150, 90], [570, 90], [500, 870]] });
}

// izocromozomul (animat): clivarea transversală a centromerului
export function isoAnim() {
  const y = 420, d1 = CG / 2 + HS / 2, d2 = d1 + HS, d3 = d2 + HS;
  const s0 = S(['AB|CDE', 500, y, '']);
  Object.assign(s0, { '|2': ['|', 500, y, 0, 0], b2: ['B', 500, y - d1, 0, 0], a2: ['A', 500, y - d2, 0, 0], c2: ['C', 500, y + d1, 0, 0], d2: ['D', 500, y + d2, 0, 0], e2: ['E', 500, y + d3, 0, 0] });
  const s1 = { A: ['A', 290, y - d2, 0, 1], B: ['B', 290, y - d1, 0, 1], '|': ['|', 290, y, 0, 1], C: ['C', 710, y + d1, 0, 1], D: ['D', 710, y + d2, 0, 1], E: ['E', 710, y + d3, 0, 1], '|2': ['|', 710, y, 0, 1], b2: ['B', 290, y - d1, 0, 0], a2: ['A', 290, y - d2, 0, 0], c2: ['C', 710, y + d1, 0, 0], d2: ['D', 710, y + d2, 0, 0], e2: ['E', 710, y + d3, 0, 0] };
  const s2 = { ...s1, b2: ['B', 290, y + d1, Math.PI, 1], a2: ['A', 290, y + d2, Math.PI, 1], c2: ['C', 710, y - d1, Math.PI, 1], d2: ['D', 710, y - d2, Math.PI, 1], e2: ['E', 710, y - d3, Math.PI, 1] };
  return morphScene([s0, s1, s2, s2], (g, t, b, p) => {
    if (on(b, 0)) { g.save(); g.globalAlpha *= 1 - p; g.strokeStyle = C.key; g.lineWidth = 7; g.setLineDash([14, 9]); g.beginPath(); g.moveTo(400, y); g.lineTo(600, y); g.stroke(); g.restore(); }
    txt(g, 'normal: centromerul se divide longitudinal · aici: transversal', 500, 100, 21, C.hi);
    if (b.i < 0 || b.i >= 1) { txt(g, 'i(Xp)\ndoar brațe scurte', 290, 790, 23, C.hi, { alpha: fade(b, 1) }); txt(g, 'i(Xq)\ndoar brațe lungi', 710, 790, 23, C.hi, { alpha: fade(b, 1) }); }
    if (b.i < 0 || b.i >= 2) txt(g, 'trisomie pentru un braț + monosomie pentru celălalt', 500, 885, 21, C.cream, { w: 700 });
  }, { anchors: [[390, 360], [180, 770], [190, 870]] });
}

// translocația reciprocă (animat)
export function rcpAnim() {
  const y = 380, M = 'AB|CDE', N = 'KL|MNO';
  const s0 = S([M, 300, y, 'm'], [N, 700, y, 'n']);
  const s1 = { ...s0, mE: ['E', 300, Y(M, y, 5) + 40, 0, 1], nN: ['N', 700, Y(N, y, 4) + 40, 0, 1], nO: ['O', 700, Y(N, y, 5) + 40, 0, 1] };
  const s2 = { ...s0, nN: ['N', 300, Y(M, y, 5), 0, 1], nO: ['O', 300, Y(M, y, 5) + HS, 0, 1], mE: ['E', 700, Y(N, y, 4), 0, 1] };
  return morphScene([s0, s1, s2, s2], (g, t, b, p) => {
    const d = b.i < 0 || b.i >= 1;
    txt(g, d ? 'der(M)' : 'cromozomul M', 300, 100, 26, C.hi); txt(g, d ? 'der(N)' : 'cromozomul N', 700, 100, 26, C.hi);
    if (on(b, 0)) { cut(g, 300, B(M, y, 4), HS, p); cut(g, 700, B(N, y, 3), HS, p); }
    if (on(b, 1)) { const q = clamp(b.bt / (b.bd * 0.6)); arr(g, 360, 700, 620, 620, C.key, 7, Math.sin(Math.PI * q)); arr(g, 640, 760, 380, 800, C.key, 7, Math.sin(Math.PI * q)); }
    if (d) txt(g, 'aceeași cantitate de material → echilibrat', 500, 885, 22, C.cream, { w: 700, alpha: fade(b, 1) });
  }, { anchors: [[150, 90], [210, 880], [560, 90]] });
}

// translocația robertsoniană (animat): 14 + 21 → der(14;21)
export function robAnim() {
  const y = 380;
  const s0 = S(['u|VWXY', 300, y, 'a'], ['k|LMN', 700, y, 'b']);
  const s1 = { ...s0, au: ['u', 200, 165, -0.5, 0.25], bk: ['k', 800, 165, 0.5, 0.25] };
  const D = 'YXWV|LMN', dy = 500;
  const s2 = { ...s1 };
  'VWXY'.split('').forEach((L) => { s2['a' + L] = [L, 500, Y(D, dy, 3 - 'VWXY'.indexOf(L)), 0, 1]; });
  s2['a|'] = ['|', 500, dy, 0, 1]; s2['b|'] = ['|', 500, dy, 0, 0];
  'LMN'.split('').forEach((L, k) => { s2['b' + L] = [L, 500, Y(D, dy, 5 + k), 0, 1]; });
  return morphScene([s0, s1, s2, s2], (g, t, b, p) => {
    const lab = b.i >= 0 && b.i < 2 ? 1 : b.i === 2 ? 1 - st(b, 2) : 0;
    txt(g, '14 (acrocentric)', 300, 100, 24, C.hi, { alpha: lab }); txt(g, '21 (acrocentric)', 700, 100, 24, C.hi, { alpha: lab });
    if (on(b, 0)) { cut(g, 300, B('u|VWXY', y, 0), HS, 1 - p); cut(g, 700, B('k|LMN', y, 0), HS, 1 - p); }
    if (gone(b, 0, p)) { xmark(g, 200, 165, 28); xmark(g, 800, 165, 28); txt(g, 'brațele scurte\nse pierd', 200, 245, 20, C.cream, { w: 700 }); txt(g, 'brațele scurte\nse pierd', 800, 245, 20, C.cream, { w: 700 }); }
    if (b.i < 0 || b.i >= 2) { txt(g, 'der(14;21) = 14q + 21q', 500, 830, 26, C.hi, { alpha: fade(b, 2) }); txt(g, '45 de cromozomi · fenotip normal', 500, 885, 22, C.cream, { alpha: fade(b, 2) }); }
  }, { anchors: [[150, 90], [100, 200], [330, 815]] });
}

/* ---------- Prader-Willi vs Angelman: perechea 15, cine pierde copia (static) ---------- */
const PW = [
  ['Prader-Willi', 'deleție pe 15 patern', '75%', 'pd'], ['Prader-Willi', 'disomie uniparentală maternă', '25%', 'mm'],
  ['Angelman', 'deleție pe 15 matern', '95%', 'md'], ['Angelman', 'disomie uniparentală paternă', '5%', 'pp'],
];
function c15(g, x, y, col, del, a) {
  chrom(g, x, y, { p: 14, q: 150, w: 18, col, open: 0.1, sat: true, alpha: a, bi: false });
  if (del) { g.save(); g.globalAlpha *= a; g.fillStyle = INK; g.strokeStyle = C.key; g.lineWidth = 4; g.setLineDash([6, 5]); g.beginPath(); g.roundRect(x - 14, y + 18, 28, 38, 8); g.fill(); g.stroke(); g.restore(); }
}
export function pwas({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [[0, 1], [2, 3]];
  const pos = [[20, 60], [500, 60], [20, 480], [500, 480]];
  const anchors = spread(map.map((m) => [pos[m[0]][0] + 20, pos[m[0]][1] + 20]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      PW.forEach(([n, how, pct, code], k) => {
        const [x, y] = pos[k], lit = b.i >= 0 && (map[b.i] || []).includes(k), a = b.i < 0 || lit ? 1 : 0.55;
        panel(g, x, y, 470, 405, { alpha: a, stroke: lit ? C.hi : undefined, lw: lit ? 5 : 3 });
        pill(g, x + 235, y + 42, 300, 52, k < 2 ? C.pat : C.mat, n, { size: 21, alpha: a });
        const cols = code === 'mm' ? [C.mat, C.mat] : code === 'pp' ? [C.pat, C.pat] : [C.mat, C.pat];
        c15(g, x + 175, y + 120, cols[0], code === 'md', a); c15(g, x + 295, y + 120, cols[1], code === 'pd', a);
        txt(g, cols[0] === C.mat ? 'mamă' : 'tată', x + 175, y + 300, 17, C.cream, { alpha: a, w: 700 }); txt(g, cols[1] === C.mat ? 'mamă' : 'tată', x + 295, y + 300, 17, C.cream, { alpha: a, w: 700 });
        txt(g, how, x + 235, y + 340, 18, C.cream, { alpha: a, w: 700 }); txt(g, pct, x + 235, y + 374, 22, C.hi, { alpha: a });
      });
      txt(g, '15q11-13 = zona punctată · roz = de la mamă, albastru = de la tată', 500, 915, 17, C.dim);
    },
  };
}

/* ---------- purtătorul de translocație robertsoniană 14/21: 6 tipuri de zigoți (static) ---------- */
function derR(g, x, y, s, a) { chrom(g, x, y, { p: 70 * s, q: 1, w: 12 * Math.sqrt(s), col: SAGE(), open: 0.14, cen: false, alpha: a }); chrom(g, x, y, { p: 1, q: 40 * s, w: 12 * Math.sqrt(s), col: C.pat, open: 0.14, alpha: a }); }
const Z = [
  [['14', '21'], 'normal', 1], [['der'], 'purtător echilibrat (fenotip normal)', 1],
  [['14', 'der'], 'trisomie 14 → neviabil', 0], [['21', 'der'], 'trisomie 21 prin translocație (Down)', 2],
  [['21'], 'monosomie 14 → neviabil', 0], [['14'], 'monosomie 21 → neviabil', 0],
];
export function rob1421({ spec }) {
  const o = spec.sceneOpts || {}; const map = o.map || [['c'], [0, 1], [3], [2, 4, 5]];
  const y0 = 120, dy = 128;
  const anchors = map.map((m) => (m[0] === 'c' ? [40, 60] : [345, y0 + m[0] * dy - 40]));
  return {
    home: HOME, anchors,
    draw(g, t, b) {
      bg(g);
      const litC = b.i < 0 || (map[b.i] || []).includes('c'), ac = litC ? 1 : 0.5;
      panel(g, 30, 40, 290, 860, { alpha: ac, stroke: b.i >= 0 && litC ? C.hi : undefined, lw: b.i >= 0 && litC ? 5 : 3 });
      txt(g, 'părintele purtător', 175, 85, 21, C.hi, { alpha: ac });
      cell(g, 175, 330, 120, 150, { alpha: ac });
      chrom(g, 115, 300, { p: 12, q: 70, w: 12, col: SAGE(), open: 0.14, sat: true, alpha: ac }); txt(g, '14', 115, 420, 17, C.cream, { alpha: ac });
      chrom(g, 175, 300, { p: 9, q: 40, w: 12, col: C.pat, open: 0.14, sat: true, alpha: ac }); txt(g, '21', 175, 420, 17, C.cream, { alpha: ac });
      derR(g, 235, 300, 1, ac); txt(g, 'der', 235, 420, 17, C.cream, { alpha: ac });
      txt(g, '45 de cromozomi\nfenotip normal', 175, 560, 20, C.cream, { alpha: ac });
      txt(g, '× gamet normal\n(14, 21)', 175, 700, 18, C.cream, { alpha: ac, w: 700 });
      Z.forEach(([set, lab, ok], k) => {
        const y = y0 + k * dy, lit = b.i < 0 || (map[b.i] || []).includes(k), a = lit ? 1 : 0.55;
        panel(g, 340, y - 55, 630, 112, { alpha: a, stroke: b.i >= 0 && lit ? C.hi : undefined, lw: b.i >= 0 && lit ? 4 : 3 });
        set.forEach((c, j) => { const x = 385 + j * 46; if (c === 'der') derR(g, x, y + 4, 0.62, a); else chrom(g, x, y - 16, { p: c === '14' ? 8 : 6, q: c === '14' ? 44 : 26, w: 10, col: c === '14' ? SAGE() : C.pat, open: 0.14, sat: true, alpha: a }); });
        arr(g, 480, y, 540, y, C.cream, 5, a);
        txt(g, wrap(lab, 26), 560, y, 19, ok === 0 ? C.bad : ok === 2 ? C.hi : C.cream, { align: 'left', alpha: a, w: 800 });
        if (ok === 0) xmark(g, 935, y, 20, a);
      });
    },
  };
}
// helperii de desen, pentru scenele din sG.js (obiect, nu funcție, ca să nu apară în lista de scene)
export const KIT = { sg, cz, xmark, drawStack, wrap, SAGE };
