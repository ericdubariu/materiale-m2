// NIVELURILE (comun tuturor deck-urilor): harta, stația spusă cu voce tare, trecerea directă în nivelul următor,
// runda de stații, modul în doi, finalul de repriză (contorul și cufărul). Evidența trece doar prin comun/date.js.
// Nimic de aici nu dă note: se numără stațiile spuse și se arată ce noțiuni au lipsit.
import { OUTA, clamp, ease } from './kit2d.js';
import { D } from './date.js';
import { cul } from './tema.js';
import { deschideCufar, cufarDeDeschis, cat, LISTA, GRUPE } from './realizari.js';

const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
const ZI = 864e5;
function cand(t) {
  const a = new Date(); a.setHours(0, 0, 0, 0); const z = new Date(t); z.setHours(0, 0, 0, 0); const n = Math.round((a - z) / ZI);
  return n <= 0 ? 'azi' : n === 1 ? 'ieri' : n < 7 ? `acum ${n} zile` : new Date(t).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' });
}
const zile = (n) => (n === 1 ? 'o zi' : n < 20 ? `${n} zile` : `${n} de zile`);

/* ---------- codul din modul în doi: cine bifează îi dictează codul celui care a vorbit ---------- */
const ALF = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const sem = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1024; return h; };
function codFa(cheie, niv, ans) {
  let m = 0n; ans.forEach((a, k) => { if (a) m |= 1n << BigInt(k); });
  const P = BigInt(niv % 16) + 16n * m; const L = Math.ceil((4 + ans.length) / 5);
  const ck = Number((P * 31n + BigInt(sem(cheie + ans.length))) % 1024n);
  let s = ''; let x = P; for (let k = 0; k < L; k++) { s = ALF[Number(x % 32n)] + s; x /= 32n; }
  s += ALF[ck >> 5] + ALF[ck & 31];
  return s.length > 4 ? s.slice(0, Math.ceil(s.length / 2)) + '-' + s.slice(Math.ceil(s.length / 2)) : s;
}
function codCiteste(text, cheie, niv, n) {
  const s = String(text).toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V').replace(/[^0-9A-Z]/g, '');
  const L = Math.ceil((4 + n) / 5); if (s.length !== L + 2 || [...s].some((c) => !ALF.includes(c))) return null;
  let P = 0n; for (const c of s.slice(0, L)) P = P * 32n + BigInt(ALF.indexOf(c));
  const ck = ALF.indexOf(s[L]) * 32 + ALF.indexOf(s[L + 1]);
  if (Number((P * 31n + BigInt(sem(cheie + n))) % 1024n) !== ck || Number(P % 16n) !== niv % 16) return null;
  const m = P / 16n; return Array.from({ length: n }, (_, k) => !!((m >> BigInt(k)) & 1n));
}

/* ---------- scenele comune ---------- */
let HARTA = null;   // datele hărții curente, citite de scenă la fiecare cadru
const CUF = { open: false, t0: 0, r: null };  // r = realizarea arătată deasupra cufărului
// stele pe fundalul scenelor de interfață (harta, cufărul): fiecare pâlpâie în ritmul ei, unele stau fixe
const STELE = Array.from({ length: 70 }, (_, k) => { const r = (n) => { const x = Math.sin(k * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); }; return [r(1) * 1700 - 350, r(2) * 1300 - 180, 1.2 + r(3) * 2.6, r(4) < 0.3 ? 0 : 0.25 + r(5) * 0.9, r(6) * 6.28]; });
function stele(g, t) { g.save(); g.fillStyle = '#fff'; for (const [x, y, r, w, f] of STELE) { g.globalAlpha = w ? 0.15 + 0.75 * (0.5 + 0.5 * Math.sin(t * w + f)) ** 2 : 0.55; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.restore(); }
const RAR = { comun: '#FFFFFF', rar: '#00B7FF', epic: '#B14DFF', legendar: '#FFD600' };
// semnul fiecărei grupe de realizări, desenat în negru pe medalion (în jurul lui 0,0, raza ~40)
function semn(g, grup) {
  g.save(); g.strokeStyle = '#000'; g.fillStyle = '#000'; g.lineWidth = 11; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  if (grup === 'pasi') { g.moveTo(-26, 0); g.lineTo(26, 0); g.moveTo(6, -22); g.lineTo(28, 0); g.lineTo(6, 22); g.stroke(); }
  else if (grup === 'timp') { g.arc(0, 0, 34, 0, 7); g.moveTo(0, -18); g.lineTo(0, 0); g.lineTo(14, 10); g.stroke(); }
  else if (grup === 'niveluri') { for (const y of [-22, 0, 22]) { g.moveTo(-28 + (y + 22) / 4, y); g.lineTo(28 - (y + 22) / 4, y); } g.stroke(); }
  else if (grup === 'statii') { g.roundRect(-13, -38, 26, 46, 13); g.fill(); g.beginPath(); g.arc(0, -2, 27, 0.12 * Math.PI, 0.88 * Math.PI); g.moveTo(0, 26); g.lineTo(0, 38); g.stroke(); }
  else if (grup === 'zile') { g.moveTo(0, -38); g.bezierCurveTo(34, -8, 30, 36, 0, 36); g.bezierCurveTo(-30, 36, -30, 6, -12, -10); g.bezierCurveTo(-8, 4, 2, 0, 0, -38); g.fill(); }
  else if (grup === 'ritm') { g.moveTo(10, -40); g.lineTo(-20, 6); g.lineTo(0, 6); g.lineTo(-10, 40); g.lineTo(22, -8); g.lineTo(2, -8); g.closePath(); g.fill(); }
  else if (grup === 'materii') { for (const [x, y] of [[-18, -18], [18, -18], [-18, 18], [18, 18]]) { g.moveTo(x + 12, y); g.arc(x, y, 12, 0, 7); } g.fill(); }
  else if (grup === 'repetat') { g.arc(0, 0, 28, -0.3 * Math.PI, 1.25 * Math.PI); g.stroke(); g.beginPath(); g.moveTo(8, -40); g.lineTo(22, -22); g.lineTo(0, -16); g.closePath(); g.fill(); }
  else if (grup === 'noroc') { for (const [x, y] of [[0, -17], [17, 0], [0, 17], [-17, 0]]) { g.moveTo(x + 15, y); g.arc(x, y, 15, 0, 7); } g.fill(); }
  else { g.font = '800 78px "Bricolage Grotesque", Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 0, 4); }
  g.restore();
}
function nvHarta() {
  const pos = (n) => Array.from({ length: n + 1 }, (_, k) => [k ? (k % 2 ? 790 : 210) : 500, 850 - (n ? k / n : 0) * 710]);
  return {
    home: { x: 500, y: 467, z: 1 }, anchors: [], labels: [],
    draw(g, t) {
      stele(g, t);
      const H = HARTA; if (!H) return; const P = pos(H.niv.length); const c = cul('acc');
      const line = new Path2D(); line.moveTo(P[0][0], P[0][1]);
      for (let k = 1; k < P.length; k++) { const a = P[k - 1], d = P[k]; line.bezierCurveTo(a[0], a[1] - 70, d[0], d[1] + 70, d[0], d[1]); }
      g.save(); g.lineCap = 'round'; g.strokeStyle = '#fff'; g.lineWidth = 9; g.setLineDash([2, 22]); g.stroke(line); g.restore();
      // punctul de pornire: aprins din prima clipă
      g.save(); g.fillStyle = c; g.strokeStyle = OUTA; g.lineWidth = 7; g.beginPath(); g.arc(P[0][0], P[0][1], 26, 0, 7); g.fill(); g.stroke(); g.restore();
      H.niv.forEach((nv, k) => {
        const [x, y] = P[k + 1]; const sel = H.sel === k; const r = sel ? 62 + 3 * Math.sin(t * 3) : 52;
        g.save();
        if (sel) { g.strokeStyle = c; g.lineWidth = 6; g.setLineDash([14, 12]); g.lineDashOffset = -t * 30; g.beginPath(); g.arc(x, y, r + 18, 0, 7); g.stroke(); g.setLineDash([]); }
        g.fillStyle = nv.stare === 'spus' ? c : '#000'; g.strokeStyle = nv.stare ? c : OUTA; g.lineWidth = 9;
        g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
        if (nv.stare === 'spus') { g.strokeStyle = '#000'; g.lineWidth = 11; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 22, y + 2); g.lineTo(x - 6, y + 18); g.lineTo(x + 24, y - 16); g.stroke(); }
        else { g.fillStyle = nv.stare ? c : '#fff'; g.font = `800 ${sel ? 54 : 46}px "Bricolage Grotesque", Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(k + 1), x, y + 3); }
        g.fillStyle = '#fff'; g.font = '700 27px Inter, sans-serif'; g.textBaseline = 'middle'; g.textAlign = x > 500 ? 'right' : 'left';
        const tx = x > 500 ? x - r - 40 : x + r + 40; const cuv = nv.titlu.split(' '); const rand = ['']; cuv.forEach((w) => { if ((rand[rand.length - 1] + ' ' + w).length > 17 && rand[rand.length - 1]) rand.push(w); else rand[rand.length - 1] = (rand[rand.length - 1] + ' ' + w).trim(); });
        rand.slice(0, 3).forEach((ln, j) => g.fillText(ln, tx, y + (j - (Math.min(3, rand.length) - 1) / 2) * 32));
        g.restore();
      });
    },
  };
}
function nvCufar() {
  return {
    home: { x: 500, y: 467, z: 1 }, anchors: [], labels: [],
    draw(g, t) {
      stele(g, t);
      const open = CUF.open; const dt = (performance.now() - CUF.t0) / 1000; const k = open ? ease(clamp(dt / 0.9)) : 0;
      const col = (CUF.r && RAR[CUF.r.rar]) || '#FFD600', cx = 500, cy = 640, w = 360, h = 200;
      const tr = open ? 0 : Math.sin(t * 9) * (Math.sin(t * 1.3) > 0.7 ? 5 : 0); // din când în când cufărul închis tresare
      g.save(); g.translate(tr, 0);
      if (open) { // razele și scânteile
        g.save(); g.translate(cx, cy - h / 2 - 10); g.lineCap = 'round';
        for (let r = 0; r < 11; r++) { const a = -Math.PI + (r + 0.5) * (Math.PI / 11); const L = (300 + 70 * Math.sin(t * 2 + r)) * k; g.strokeStyle = col; g.lineWidth = 16; g.globalAlpha = 0.85; g.setLineDash([L * 0.5, 46]); g.lineDashOffset = -t * 60; g.beginPath(); g.moveTo(Math.cos(a) * 70, Math.sin(a) * 70); g.lineTo(Math.cos(a) * (70 + L), Math.sin(a) * (70 + L)); g.stroke(); }
        g.setLineDash([]); g.fillStyle = '#fff';
        for (let p = 0; p < 26; p++) { const a = -Math.PI * (0.08 + 0.84 * ((p * 0.618) % 1)), v = 240 + (p % 7) * 60, u = (dt * 0.7 + p * 0.13) % 1.6; const x = Math.cos(a) * v * u, y = Math.sin(a) * v * u + 220 * u * u; g.globalAlpha = clamp(1.2 - u); g.beginPath(); g.arc(x, y, 5 + (p % 3) * 2, 0, 7); g.fill(); }
        g.restore();
      }
      g.lineJoin = 'round'; g.strokeStyle = OUTA;
      if (open) { g.fillStyle = col; g.lineWidth = 8; g.beginPath(); g.ellipse(cx, cy - h / 2, w / 2 - 14, 32 * k, 0, 0, 7); g.fill(); g.stroke(); }
      g.fillStyle = '#FF8A00'; g.lineWidth = 10; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h, 18); g.fill(); g.stroke();
      for (const dx of [-115, 115]) { g.fillStyle = '#FFD600'; g.beginPath(); g.roundRect(cx + dx - 19, cy - h / 2, 38, h, 4); g.fill(); g.lineWidth = 7; g.stroke(); }
      g.save(); g.translate(cx - w / 2 - 10, cy - h / 2); g.rotate(-1.15 * k); // capacul se dă pe spate, din balama
      g.fillStyle = '#FF8A00'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -46); g.quadraticCurveTo((w + 20) / 2, -140, w + 20, -46); g.lineTo(w + 20, 0); g.closePath(); g.fill(); g.stroke();
      for (const dx of [-115, 115]) { g.fillStyle = '#FFD600'; g.lineWidth = 7; g.beginPath(); g.rect(w / 2 + 10 + dx - 19, -86, 38, 86); g.fill(); g.stroke(); }
      g.restore();
      if (!open) { g.fillStyle = '#FFD600'; g.lineWidth = 8; g.beginPath(); g.roundRect(cx - 28, cy - h / 2 - 20, 56, 58, 10); g.fill(); g.stroke(); g.fillStyle = '#000'; g.beginPath(); g.arc(cx, cy - h / 2 + 4, 8, 0, 7); g.fill(); g.fillRect(cx - 4, cy - h / 2 + 6, 8, 16); }
      g.restore();
      if (open && CUF.r) { // medalionul realizării urcă din cufăr și plutește
        const u = ease(clamp((dt - 0.35) / 0.8)); if (u > 0) {
          const y = cy - h / 2 - 20 - 300 * u + Math.sin(t * 1.6) * 8, R = 118 * (0.4 + 0.6 * u);
          g.save(); g.translate(cx, y); g.rotate(Math.sin(t * 0.9) * 0.05);
          g.globalAlpha = 0.3; g.strokeStyle = col; g.lineWidth = 6; for (let q = 0; q < 2; q++) { g.beginPath(); g.arc(0, 0, R + 26 + q * 26 + 6 * Math.sin(t * 2 + q), 0, 7); g.stroke(); }
          g.globalAlpha = 1; g.fillStyle = col; g.strokeStyle = OUTA; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.stroke();
          g.strokeStyle = '#000'; g.lineWidth = 4; g.setLineDash([3, 13]); g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, R - 20, 0, 7); g.stroke(); g.setLineDash([]);
          g.scale(R / 78, R / 78); semn(g, CUF.r.grup); g.restore();
        }
      }
    },
  };
}
// scena stației când deck-ul nu dă una: un microfon
function nvStatie() {
  return {
    home: { x: 500, y: 467, z: 1 }, anchors: [], labels: [],
    draw(g, t) {
      const c = cul('acc'); g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      for (let k = 0; k < 3; k++) { g.globalAlpha = 0.25 + 0.2 * Math.sin(t * 2 - k); g.strokeStyle = c; g.lineWidth = 8; g.beginPath(); g.arc(500, 440, 210 + k * 60, 0, 7); g.stroke(); }
      g.globalAlpha = 1; g.fillStyle = c; g.strokeStyle = OUTA; g.lineWidth = 12; g.beginPath(); g.roundRect(440, 280, 120, 230, 60); g.fill(); g.stroke();
      g.beginPath(); g.arc(500, 450, 110, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke(); g.beginPath(); g.moveTo(500, 560); g.lineTo(500, 640); g.moveTo(440, 640); g.lineTo(560, 640); g.stroke(); g.restore();
    },
  };
}
export const SCENE_NIVELE = { nvHarta, nvCufar, nvStatie };

/* ============================================================ */
export function creeazaNivele(api, opt = {}) {
  const { $, esc, md } = api;
  const multi = api.LISTA.length > 1;
  // toate nivelurile (din unul sau mai multe deck-uri), cu slide-urile lor
  const NIV = [];
  api.LISTA.forEach((d, di) => (d.NIVELE || []).forEach((n, k) => NIV.push({ ...n, dk: di, k, deck: d.DECK.id, mat: d.DECK.materie, mod: d.DECK.modul || 0, scurt: d.DECK.scurt || d.DECK.titlu })));
  const D0 = api.LISTA[0].DECK;
  let mod = 'niveluri';
  let citit = !!D.get('citit', false);
  let doi = null;                 // null | 'spun' | 'bifez'  (doar cât e pagina deschisă)
  let sel = 0;                    // nivelul ales pe hartă
  const sec = {};                 // secunde active în fiecare nivel, încă nescrise în jurnal
  const secTot = {};              // …și cu tot cu cele deja scrise (la plecarea din pagină)
  const T0 = (() => { try { const v = +sessionStorage.getItem('deschis'); if (v) return v; sessionStorage.setItem('deschis', String(Date.now())); } catch {} return Date.now(); })(); // când a fost deschis site-ul
  let EXTRA = {};                 // decks.json + examene.json, pentru realizările care depind de ele
  const iaExtra = () => Promise.all(['decks', 'examene'].map((n) => fetch(new URL(`../${n}.json`, import.meta.url)).then((r) => (r.ok ? r.json() : null)).catch(() => null))).then(([decks, examene]) => { EXTRA = { decks, examene }; });
  const citite = new Set();       // niveluri citite până la capăt în sesiunea asta
  let S = null;                   // starea stației de pe ecran
  let R = null;                   // starea rundei: { rez: [{niv, lipsa:[idx]}] }
  const sesiune = [];             // stațiile spuse de când e pagina deschisă: { niv, lipsa }
  let fin = null;
  // un LP e „întreg” când fiecare nivel al lui are stația spusă (sau, la cele fără stație, e citit); se scrie o dată pe zi
  function lpIntreg(n) {
    const st = D.peNivel(n.deck); const ale = NIV.filter((x) => x.deck === n.deck);
    if (!ale.every((x) => st[x.id] && (!x.statie || citit || st[x.id].k === 'st'))) return;
    const azi = new Date().toDateString(); if (D.toate().some((e) => e.k === 'lp' && e.d === n.deck && new Date(e.t).toDateString() === azi)) return;
    D.adauga({ k: 'lp', d: n.deck, mat: n.mat });
  }

  const stareNiv = (n) => { const e = D.peNivel(n.deck)[n.id]; return e ? { stare: e.k === 'st' ? 'spus' : 'citit', t: e.t } : { stare: '', t: 0 }; };
  const gen = (o) => ({ noIntro: true, anim: false, spec: 'ecran de nivel', gen: true, hud: [], ...o });
  const slideNiv = (n, ni) => n.slides.map((s, j) => ({ ...s, _dk: n.dk, _niv: ni, _k: 'slide', _j: j, _nj: n.slides.length }));
  const statieSlide = (n, ni, extra = {}) => gen({
    _k: 'statie', _dk: n.dk, _niv: ni, ...(n.statie.scena || { scene: 'nvStatie' }), lat: !!n.statie.scena,
    kick: `${n.scurt} · ${multi || extra._runda ? n.titlu : 'Nivelul ' + (n.k + 1)} · Stația`, title: n.statie.titlu || 'Spune cu voce tare, ca la examen', extraText: n.statie.abrevieri || '', ...extra,
  });
  const finalSlide = () => gen({ _k: 'final', _dk: 0, scene: 'nvCufar', kick: (multi ? 'Runda de stații' : D0.scurt || D0.titlu) + ' · Final', title: 'Gata pe azi' });

  function faNiveluri() {
    const f = [gen({ _k: 'harta', _dk: 0, scene: 'nvHarta', kick: D0.materieNume || '', title: D0.titlu })];
    NIV.forEach((n, ni) => { f.push(...slideNiv(n, ni)); if (n.statie && !citit) f.push(statieSlide(n, ni)); });
    if (!citit) f.push(finalSlide());
    return f;
  }
  function faRunda() {
    const cu = NIV.map((n, ni) => [n, ni]).filter(([n]) => n.statie);
    for (let k = cu.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [cu[k], cu[j]] = [cu[j], cu[k]]; }
    R = { rez: [], n: cu.length };
    const f = cu.map(([n, ni], k) => statieSlide(n, ni, { _runda: true, kick: `Runda de stații · ${k + 1} din ${cu.length}`, hud: [] })); // fără numele nivelului: recunoașterea face parte din stație
    f.push(gen({ _k: 'rfinal', _dk: 0, scene: 'nvStatie', kick: 'Runda de stații', title: 'Ce a lipsit' }));
    return f;
  }
  function faRecitire() {
    const f = []; const vazut = new Set();
    for (const r of R.rez) { const n = NIV[r.niv]; for (const k of r.lipsa) { const it = n.statie.items[k]; const j = gasesteInNivel(n, it && it.la); if (j < 0 || vazut.has(r.niv + ':' + j)) continue; vazut.add(r.niv + ':' + j); f.push({ ...n.slides[j], _dk: n.dk, _niv: r.niv, _k: 'slide', _recit: true }); } }
    api.LISTA.forEach((d, di) => (d.DECK.final || []).forEach((s) => f.push({ ...s, _dk: di, _k: 'slide', _recit: true })));
    f.push(finalSlide());
    return f;
  }
  const idSlide = (s) => s.id || s.scene;
  const gasesteInNivel = (n, ref) => (ref ? n.slides.findIndex((s) => idSlide(s) === ref) : -1);
  const primul = (ni) => api.FLAT.findIndex((s) => s._niv === ni && (s._k === 'slide' || s._k === 'statie'));
  const urmatorulNefacut = () => { const k = NIV.findIndex((n) => (n.statie ? stareNiv(n).stare !== 'spus' : !stareNiv(n).stare)); return k < 0 ? 0 : k; };

  /* ---------- harta ---------- */
  function hartaCorp() {
    const b = $('body'); b.dataset.fix = '1';
    HARTA = { sel, niv: NIV.map((n) => ({ titlu: n.titlu, stare: stareNiv(n).stare })) };
    const cuf = !citit && cufarDeDeschis();
    b.innerHTML = `<div class="nvmap">
      <ol class="nvlev">${NIV.map((n, k) => { const st = stareNiv(n); const info = [n.minute ? `~${n.minute} min` : '', doi === 'bifez' ? (n.statie ? `${n.statie.items.length} noțiuni` : 'fără stație') : st.stare === 'spus' ? `stația spusă ${cand(st.t)}` : st.stare === 'citit' ? `citit ${cand(st.t)}` : ''].filter(Boolean).join(' · ');
        return `<li><button type="button" class="nvl nvtap${k === sel ? ' sel' : ''}${st.stare ? ' ' + st.stare : ''}" data-k="${k}"${doi === 'bifez' && !n.statie ? ' disabled' : ''}><span class="nr">${k + 1}</span><span class="t">${esc(multi ? n.scurt + ' · ' + n.titlu : n.titlu)}<small>${esc(info)}</small></span><span class="go">→</span></button></li>`; }).join('')}</ol>
      <div class="nvact">
        ${citit ? '' : `<button type="button" class="nvc" id="nvRunda">Runda de stații</button>
        <button type="button" class="nvc${doi ? ' on' : ''}" id="nvDoi">${doi === 'spun' ? 'În doi · spun eu' : doi === 'bifez' ? 'În doi · bifez eu' : 'În doi'}</button>`}
        <button type="button" class="nvc${citit ? ' on' : ''}" id="nvCitit" aria-pressed="${citit}">Doar citit</button>
        ${cuf ? '<button type="button" class="nvc cuf" id="nvCuf">Cufărul te așteaptă</button>' : ''}
      </div>
      <div class="nvduo" id="nvDuoBox" hidden>
        <button type="button" class="nvc" data-doi="spun">Spun eu, bifează colegul</button>
        <button type="button" class="nvc" data-doi="bifez">Bifez eu</button>
        <button type="button" class="nvc" data-doi="">Singur</button>
      </div>
    </div>`;
    b.querySelectorAll('.nvl').forEach((e) => e.addEventListener('click', () => { sel = +e.dataset.k; pornesteNivel(); }));
    const on = (id, f) => { const e = $(id); if (e) e.addEventListener('click', f); };
    on('nvRunda', () => runda());
    on('nvDoi', () => { $('nvDuoBox').hidden = !$('nvDuoBox').hidden; });
    on('nvCitit', () => { citit = !citit; D.set('citit', citit || undefined); doi = null; document.body.classList.toggle('citit', citit); api.pune(faNiveluri(), 0); });
    on('nvCuf', () => NV.laFinal());
    b.querySelectorAll('[data-doi]').forEach((e) => e.addEventListener('click', () => { doi = e.dataset.doi || null; if (doi === 'bifez' && !NIV[sel].statie) sel = Math.max(0, NIV.findIndex((n) => n.statie)); hartaCorp(); }));
  }
  function pornesteNivel() {
    const n = NIV[sel];
    if (doi === 'bifez') { if (!n.statie) return; const i = api.FLAT.findIndex((s) => s._niv === sel && s._k === 'statie'); if (i >= 0) api.show(i); return; }
    const i = primul(sel); if (i >= 0) api.show(i);
  }
  function alege(d) { const n = NIV.length; let k = sel; for (let p = 0; p < n; p++) { k = (k + d + n) % n; if (doi !== 'bifez' || NIV[k].statie) break; } sel = k; hartaCorp(); }

  /* ---------- stația ---------- */
  function statieNoua(spec) {
    const n = NIV[spec._niv];
    S = { n, ni: spec._niv, def: n.statie, ph: doi === 'bifez' ? 'lista' : 'spun', k: 0, ans: [], t0: performance.now(), secs: 0, ev: null, fel: spec._runda ? 'runda' : doi === 'spun' ? 'doi' : 'solo', runda: !!spec._runda, g: 0, gsel: [] };
    const me = S; clearInterval(statieNoua.tick);
    statieNoua.tick = setInterval(() => {
      if (S !== me) { clearInterval(statieNoua.tick); return; }
      if (me.ph === 'spun' || (me.ph === 'lista' && me.pornit)) { me.secs = (performance.now() - me.t0) / 1000; const c = $('nvClock'); if (c) { c.textContent = fmt(me.secs); const lim = me.def.secunde || 360; c.parentElement.classList.toggle('minut', me.secs > lim - 60 && me.secs <= lim); c.parentElement.classList.toggle('peste', me.secs > lim); } }
    }, 250);
  }
  const itemi = () => S.def.items;
  const urmEticheta = () => { const u = api.FLAT[api.cur.i + 1]; if (!u) return 'Gata'; if (u._k === 'slide') return u._recit ? 'Mai departe' : `Nivelul ${NIV[u._niv].k + 1}: ${NIV[u._niv].titlu}`; if (u._k === 'statie') return 'Stația următoare'; if (u._k === 'rfinal') return 'Sfârșitul rundei'; return 'Gata pe azi'; };
  function statieCorp() {
    const b = $('body'); b.dataset.fix = '1'; const st = S, items = itemi(), lim = st.def.secunde || 360;
    const ceas = `<div class="nvclock"><b id="nvClock">${fmt(st.secs)}</b><span>din ${fmt(lim)} de răspuns</span></div>`;
    let h = '';
    if (st.ph === 'spun') {
      h = `${ceas}${st.def.enunt ? `<p class="nvenunt">${md(st.def.enunt)}</p>` : ''}
        <ol class="nvord">${(st.def.ordine || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
        ${st.def.presupus ? `<p class="nvpres">${esc(st.def.presupus)}</p>` : ''}
        <div class="nvbtns"><button type="button" class="nvb go nvtap" id="nvGo">Am terminat <kbd>→</kbd></button></div>
        <button type="button" class="nvlink nvtap" id="nvSkip">Sari peste stație <kbd>S</kbd></button>`;
    } else if (st.ph === 'cod') {
      h = `<p class="nvlead">Colegul a bifat pe dispozitivul lui? Scrie codul pe care ți-l spune.</p>
        <input id="nvCod" class="nvcod" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="cod" aria-label="Codul de la coleg">
        <p class="nvwarn" id="nvCodErr" hidden>Codul nu se potrivește cu stația asta. Verifică literele.</p>
        <div class="nvbtns"><button type="button" class="nvb go nvtap" id="nvCodOk">Gata</button></div>
        <button type="button" class="nvlink nvtap" id="nvAici">Colegul bifează pe ecranul ăsta</button>
        <button type="button" class="nvlink nvtap" id="nvSingur">Bifez eu, singur</button>`;
    } else if (st.ph === 'bifez') {
      const it = items[st.k];
      h = `<div class="nvprog">${st.k + 1} / ${items.length} · ${esc(it.g || '')}${it.elim ? ' · <i>eliminatoriu</i>' : ''}${it.presupus ? ' · <i>presupus</i>' : ''}</div>
        <p class="nvitem">${esc(it.t)}</p>
        <div class="nvbtns"><button type="button" class="nvb yes nvtap" id="nvYes">Am spus-o <kbd>→</kbd></button><button type="button" class="nvb no nvtap" id="nvNo">N-am spus-o <kbd>↓</kbd></button></div>
        <div class="nvdots">${items.map((_, k) => `<span class="${k < st.k ? (st.ans[k] ? 'y' : 'n') : k === st.k ? 'c' : ''}"></span>`).join('')}</div>`;
    } else if (st.ph === 'lista') {
      h = `${ceas}<p class="nvlead">${doi === 'bifez' ? 'Atinge fiecare noțiune când o auzi.' : 'Colegul atinge fiecare noțiune auzită.'}</p>
        <ul class="nvlist">${items.map((it, k) => `<li><button type="button" class="nvli nvtap${st.ans[k] ? ' on' : ''}" data-k="${k}"><i></i><span><small>${esc(it.g || '')}${it.elim ? ' · eliminatoriu' : ''}</small>${esc(it.t)}</span></button></li>`).join('')}</ul>
        <div class="nvbtns">${doi === 'bifez' && !st.pornit ? '<button type="button" class="nvb go nvtap" id="nvStart">Pornește ceasul</button>' : '<button type="button" class="nvb go nvtap" id="nvListaOk">Gata</button>'}</div>`;
    } else if (st.ph === 'grila') {
      const q = st.def.grile[st.g], ver = st.gver;
      h = `<div class="nvprog">Grila ${st.g + 1} / ${st.def.grile.length}</div><p class="nvenunt">${md(q.q)}</p>
        <ul class="nvlist">${q.opts.map((o, k) => `<li><button type="button" class="nvli nvtap${st.gsel.includes(k) ? ' on' : ''}${ver ? (q.corecte.includes(k) ? ' bun' : st.gsel.includes(k) ? ' rau' : '') : ''}" data-g="${k}"><i></i><span>${md(o)}</span></button></li>`).join('')}</ul>
        ${ver && q.de ? `<p class="nvlead">${md(q.de)}</p>` : ''}
        <div class="nvbtns"><button type="button" class="nvb go nvtap" id="nvGrOk">${ver ? 'Mai departe' : 'Verifică'} <kbd>→</kbd></button></div>`;
    } else if (st.ph === 'cod-arata') {
      const spuse = items.filter((_, k) => st.ans[k]).length;
      h = `<p class="nvlead">Spune-i colegului codul:</p><div class="nvcodmare">${codFa(st.n.deck + st.n.id, st.n.k, items.map((_, k) => !!st.ans[k]))}</div>
        <div class="nvres"><b>${spuse}</b> din ${items.length} noțiuni auzite · ${fmt(st.secs)}</div>
        <div class="nvbtns"><button type="button" class="nvb go nvtap" id="nvInapoi">Altă stație <kbd>→</kbd></button></div>`;
    } else { // rezultatul
      const tot = st.tot, lipsa = st.lipsa;
      h = `<div class="nvres"><b>${tot - lipsa.length}</b> din ${tot} noțiuni spuse · ${fmt(st.secs)}</div>
        ${lipsa.length ? `<div class="nvmiss"><span>N-ai spus</span><ul>${lipsa.map((k) => `<li>${esc(st.nume[k])}</li>`).join('')}</ul></div>` : '<p class="nvlead">Le-ai spus pe toate.</p>'}
        ${lipsa.some((k) => items[k] && items[k].elim) ? '<p class="nvwarn">Noțiunea eliminatorie a lipsit: la examen, fără ea stația nu se punctează.</p>' : ''}
        <div class="nvbtns"><button type="button" class="nvb go nvtap" id="nvNext">${esc(urmEticheta())} <kbd>→</kbd></button></div>`;
    }
    b.innerHTML = `<div class="nvst ph-${st.ph}">${h}</div>`; b.scrollTop = 0;
    const on = (id, f) => { const e = $(id); if (e) e.addEventListener('click', f); };
    on('nvGo', () => statiePas(1)); on('nvSkip', sari); on('nvYes', () => raspuns(true)); on('nvNo', () => raspuns(false));
    on('nvNext', () => api.step(1)); on('nvListaOk', () => statiePas(1)); on('nvStart', () => { st.pornit = true; st.t0 = performance.now(); statieCorp(); });
    on('nvCodOk', codOk); on('nvAici', () => { st.ph = 'lista'; st.ans = []; statieCorp(); }); on('nvSingur', () => { st.ph = 'bifez'; st.k = 0; st.ans = []; st.fel = 'solo'; statieCorp(); });
    on('nvGrOk', () => statiePas(1)); on('nvInapoi', () => NV.laHarta());
    b.querySelectorAll('[data-k].nvli').forEach((e) => e.addEventListener('click', () => { const k = +e.dataset.k; st.ans[k] = !st.ans[k]; e.classList.toggle('on', !!st.ans[k]); }));
    b.querySelectorAll('[data-g]').forEach((e) => e.addEventListener('click', () => { if (st.gver) return; const k = +e.dataset.g; st.gsel = st.gsel.includes(k) ? st.gsel.filter((x) => x !== k) : [...st.gsel, k]; e.classList.toggle('on'); }));
    const c = $('nvCod'); if (c) { c.focus({ preventScroll: true }); }
    api.autoFit();
  }
  function sari() { const i = api.cur.i; S = null; api.show(Math.min(api.FLAT.length - 1, i + 1)); }
  function raspuns(da) { const st = S; if (!st || st.ph !== 'bifez') return; st.ans[st.k] = !!da; st.k++; if (st.k >= itemi().length) dupaBifat(); else statieCorp(); }
  function dupaBifat() { const st = S; if (st.def.grile && st.def.grile.length && doi !== 'bifez') { st.ph = 'grila'; st.g = 0; st.gsel = []; st.gver = false; st.gans = []; statieCorp(); } else incheie(); }
  function codOk() {
    const st = S; const a = codCiteste($('nvCod').value, st.n.deck + st.n.id, st.n.k, itemi().length);
    if (!a) { $('nvCodErr').hidden = false; return; }
    st.ans = a; dupaBifat();
  }
  // stația e spusă: se scrie în jurnal (o singură dată; dacă te întorci și rebifezi, același rând se corectează)
  function incheie() {
    const st = S, items = itemi(); const gr = (st.gans || []);
    st.nume = [...items.map((x) => x.t), ...gr.map((_, k) => `grila ${k + 1}`)];
    const toate = [...items.map((_, k) => !!st.ans[k]), ...gr];
    st.tot = toate.length; st.lipsa = toate.map((a, k) => (a ? -1 : k)).filter((k) => k >= 0); st.ph = 'gata';
    const ev = { k: 'st', d: st.n.deck, n: st.n.id, mat: st.n.mat, mod: st.n.mod, s: st.tot - st.lipsa.length, tot: st.tot, lipsa: st.lipsa, lt: st.lipsa.map((k) => st.nume[k]), sec: Math.round(st.secs), fel: st.fel };
    if (st.ev) D.schimba(st.ev, ev); else { st.ev = D.adauga(ev).id; sesiune.push({ ni: st.ni, st }); }
    lpIntreg(st.n);
    if (st.runda && R) { const r = R.rez.find((x) => x.st === st); const lip = st.lipsa.filter((k) => k < items.length); if (r) r.lipsa = lip; else R.rez.push({ st, niv: st.ni, lipsa: lip }); }
    statieCorp();
  }
  function statiePas(d) {
    const st = S; if (!st) return false;
    if (d > 0) {
      if (st.ph === 'spun') { st.secs = (performance.now() - st.t0) / 1000; st.ph = doi === 'spun' ? 'cod' : 'bifez'; st.k = 0; st.ans = []; statieCorp(); return true; }
      if (st.ph === 'cod') { codOk(); return true; }
      if (st.ph === 'bifez') { raspuns(true); return true; }
      if (st.ph === 'lista') { if (doi === 'bifez') { if (!st.pornit) { st.pornit = true; st.t0 = performance.now(); statieCorp(); return true; } st.secs = (performance.now() - st.t0) / 1000; st.ph = 'cod-arata'; D.adauga({ k: 'asc', d: st.n.deck, n: st.n.id, mat: st.n.mat }); statieCorp(); } else dupaBifat(); return true; }
      if (st.ph === 'grila') {
        const q = st.def.grile[st.g];
        if (!st.gver) { st.gver = true; st.gans[st.g] = q.corecte.length === st.gsel.length && q.corecte.every((k) => st.gsel.includes(k)); statieCorp(); return true; }
        st.g++; st.gsel = []; st.gver = false; if (st.g >= st.def.grile.length) incheie(); else statieCorp(); return true;
      }
      if (st.ph === 'cod-arata') { NV.laHarta(); return true; }
      return false; // rezultatul → o tastă și ești în nivelul următor
    }
    if (st.ph === 'bifez' && st.k > 0) { st.k--; st.ans.length = st.k; statieCorp(); return true; }
    if (st.ph === 'bifez' || st.ph === 'cod') { st.ph = 'spun'; st.t0 = performance.now() - st.secs * 1000; statieCorp(); return true; }
    if (st.ph === 'gata' && st.fel !== 'doi' && !(st.def.grile || []).length) { st.ph = 'bifez'; st.k = itemi().length - 1; st.ans.length = st.k; statieCorp(); return true; }
    if (st.ph === 'lista' && doi === 'bifez') { NV.laHarta(); return true; }
    return st.ph === 'grila' || st.ph === 'gata' || st.ph === 'cod-arata';
  }

  /* ---------- runda de stații ---------- */
  function runda() { if (!NIV.some((n) => n.statie)) return; mod = 'runda'; api.pune(faRunda(), 0); }
  function rfinalCorp() {
    const b = $('body'); b.dataset.fix = '1';
    const cu = R.rez.filter((r) => r.lipsa.length); const nsl = faRecitire().length - 1;
    if (!R.scris && R.rez.length) { R.scris = 1; D.adauga({ k: 'rd', n: R.rez.length, lipsa: R.rez.reduce((a, r) => a + r.lipsa.length, 0) }); }
    b.innerHTML = `<div class="nvst"><div class="nvres"><b>${R.rez.length}</b> ${R.rez.length === 1 ? 'stație spusă' : 'stații spuse'}</div>
      ${cu.length ? cu.map((r) => { const n = NIV[r.niv]; return `<div class="nvmiss"><span>${esc(multi ? n.scurt + ' · ' : '')}${esc(n.titlu)}</span><ul>${r.lipsa.map((k) => `<li>${esc(n.statie.items[k].t)}</li>`).join('')}</ul></div>`; }).join('') : '<p class="nvlead">Nicio noțiune nespusă.</p>'}
      <div class="nvbtns"><button type="button" class="nvb go nvtap" id="nvRecit">${nsl > 0 ? (cu.length ? `Recitește doar ce a lipsit · ${nsl} ${nsl === 1 ? 'slide' : 'slide-uri'}` : 'Mai departe') : 'Gata'} <kbd>→</kbd></button></div></div>`;
    $('nvRecit').addEventListener('click', () => api.step(1));
    api.autoFit();
  }

  /* ---------- finalul de repriză: aici se văd contorul și cuferele, nu între niveluri ---------- */
  const durata = (sec) => (sec < 3600 ? `${Math.max(1, Math.round(sec / 60))} min` : `${Math.floor(sec / 3600)} h ${Math.round((sec % 3600) / 60)} min`);
  function finalCorp() {
    const b = $('body'); b.dataset.fix = '1'; iaExtra();
    NV.laPlecare(); // timpul strâns până acum intră în cifre
    const rep = D.repriza(), nv = rep.filter((e) => e.k === 'niv').length, stn = rep.filter((e) => e.k === 'st').length, azi = D.azi(), ser = D.serie(), cuf = cufarDeDeschis();
    CUF.open = false; CUF.r = null; fin = { cuf, coada: null };
    const lip = sesiune.filter((x) => x.st.lipsa.some((k) => k < x.st.def.items.length));
    b.innerHTML = `<div class="nvfin">
      <div class="nvstats"><div><b>${nv}</b><span>${nv === 1 ? 'nivel acum' : 'niveluri acum'}${stn ? ` · ${stn} ${stn === 1 ? 'stație' : 'stații'}` : ''}</span></div><div><b>${durata(azi.sec).replace(' min', '')}</b><span>${azi.sec < 3600 ? 'minute active azi' : 'timp activ azi'}</span></div><div><b>${ser.zile}</b><span>${ser.zile === 1 ? 'zi la rând' : 'zile la rând'}</span></div></div>
      <div id="nvDrop" class="nvdrop">${cuf ? 'Deschide cufărul: <b>→</b>' : 'Cufărul se deschide după ce termini un nivel.'}</div>
      ${lip.length ? `<div class="nvmiss"><span>De reluat data viitoare</span><ul>${lip.map((x) => x.st.lipsa.filter((k) => k < x.st.def.items.length).map((k) => `<li>${esc(x.st.def.items[k].t)}</li>`).join('')).join('')}</ul></div>` : ''}
      <div class="nvact"><button type="button" class="nvc" id="nvF1">Harta</button><button type="button" class="nvc" id="nvF2">Runda de stații</button><button type="button" class="nvc" id="nvF3">Cifrele și albumul</button></div>
    </div>`;
    $('nvDrop').addEventListener('click', () => api.step(1));
    $('nvF1').addEventListener('click', () => NV.laHarta()); $('nvF2').addEventListener('click', () => runda());
    $('nvF3').addEventListener('click', () => { const u = new URL('../cifre.html', import.meta.url).href; if (api.solo) location.href = u; else parent.postMessage({ type: 'lp3d-cifre' }, '*'); });
    api.autoFit();
  }
  // cufărul: întâi se deschide, apoi fiecare realizare nouă vine pe rând, cu o tastă
  function finalPas(d) {
    if (d < 0) return false;
    if (!fin) return true;
    const box = $('nvDrop');
    if (fin.cuf) { fin.cuf = false; const r = deschideCufar(EXTRA); fin.coada = [...r.noi]; fin.rez = r; CUF.t0 = performance.now(); CUF.open = true; CUF.r = fin.coada[0] || null; box.classList.add('deschis'); }
    else if (fin.coada && fin.coada.length) { fin.coada.shift(); CUF.r = fin.coada[0] || null; if (CUF.r) CUF.t0 = performance.now() - 350; }
    else return true;
    const r = fin.coada[0], rez = fin.rez, ap = rez.aproape;
    const aproape = ap ? `<small>Cea mai aproape: <b>${esc(ap.nume)}</b> · ${esc(cat(ap))}</small>` : '';
    if (r) box.innerHTML = `<span class="nvrar ${r.rar}">${r.rar}</span><span class="nvgr">${esc(GRUPE[r.grup])}</span><b class="nvrz">${esc(r.nume)}</b><small>${esc(r.cum)}</small>${fin.coada.length > 1 ? `<small>încă ${fin.coada.length - 1}: <b>→</b></small>` : `<small>${rez.total} din ${LISTA.length} în album</small>`}`;
    else box.innerHTML = rez.noi.length ? `<b class="nvrz">${rez.noi.length === 1 ? 'O realizare nouă' : rez.noi.length + ' realizări noi'}</b><small>${rez.total} din ${LISTA.length} în album</small>${aproape}` : `<b class="nvrz">Nimic nou de data asta</b>${aproape}`;
    box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
    api.autoFit();
    return true;
  }

  const NV = {
    // corpul ecranelor de nivel + progresul nivelului pe slide-urile obișnuite
    text(s) {
      const b = $('body'); delete b.dataset.fix;
      const pg = $('pg'), pr = $('prog'); pr.innerHTML = ''; pg.textContent = '';
      if (s._k === 'slide' && s._niv != null && !s._recit) {
        const n = NIV[s._niv];
        pg.textContent = `N${n.k + 1} · ${s._j + 1}/${s._nj}`;
        pr.innerHTML = n.slides.map((_, j) => `<i class="${j < s._j ? 'd' : j === s._j ? 'c' : ''}"></i>`).join('') + (n.statie && !citit ? '<i class="s"></i>' : '');
      } else if (s._k === 'slide') pg.textContent = 'de recitit';
      if (s._k === 'harta') hartaCorp();
      else if (s._k === 'statie') statieCorp();
      else if (s._k === 'rfinal') rfinalCorp();
      else if (s._k === 'final') finalCorp();
    },
    inainte(cur, prev) {
      // nivelul citit până la capăt intră în jurnal când treci de ultimul lui slide
      if (prev && prev.spec._k === 'slide' && prev.spec._niv != null && !prev.spec._recit && prev.spec._j === prev.spec._nj - 1 && cur.i > prev.i && !citite.has(prev.spec._niv)) {
        const n = NIV[prev.spec._niv]; citite.add(prev.spec._niv);
        if ((secTot[prev.spec._niv] || 0) > 20) { D.adauga({ k: 'niv', d: n.deck, n: n.id, mat: n.mat, mod: n.mod, sec: Math.round(sec[prev.spec._niv] || 0) }); sec[prev.spec._niv] = 0; lpIntreg(n); }
      }
      const s = cur.spec;
      if (s._k === 'slide' && s._niv != null && s._j === 0 && !citite.size && Date.now() - T0 < 120000 && !D.toate().some((e) => e.k === 'f' && e.f === 'din-prima')) D.adauga({ k: 'f', f: 'din-prima' });
      if (s._k === 'statie') statieNoua(s); else S = null;
      if (s._k === 'harta') { sel = clamp(prev && prev.spec._niv != null ? prev.spec._niv : urmatorulNefacut(), 0, NIV.length - 1); }
    },
    pas(d, cur) {
      const k = cur.spec._k;
      if (k === 'harta') { if (d > 0) pornesteNivel(); return true; }
      if (k === 'statie') return statiePas(d);
      if (k === 'rfinal') { if (d > 0) { mod = 'recitire'; api.pune(faRecitire(), 0); return true; } return false; }
      if (k === 'final') return finalPas(d);
      return false;
    },
    tasta(e, cur) {
      if (!cur) return false; const k = cur.spec._k, key = e.key;
      if (k === 'harta') {
        if (key === 'ArrowDown') { alege(1); return true; } if (key === 'ArrowUp') { alege(-1); return true; }
        if (/^[1-9]$/.test(key) && NIV[+key - 1]) { sel = +key - 1; pornesteNivel(); return true; }
        if (key === 'Escape') { api.inchide(); return true; }
      }
      if (k === 'statie' && S) {
        if (S.ph === 'bifez' && (key === 'ArrowDown' || key === 'n' || key === 'N')) { raspuns(false); return true; }
        if (S.ph === 'spun' && (key === 's' || key === 'S')) { sari(); return true; }
        if (S.ph === 'cod' && key === 'Enter') { codOk(); return true; }
        if (S.ph === 'grila' && /^[1-9a-eA-E]$/.test(key) && !S.gver) { const i = /\d/.test(key) ? +key - 1 : key.toLowerCase().charCodeAt(0) - 97; const el = $('body').querySelector(`[data-g="${i}"]`); if (el) el.click(); return true; }
        if (key === 'ArrowDown' || key === 'ArrowUp') return true; // în stație, sus/jos nu schimbă slide-ul
      }
      return false;
    },
    timp(dt, cur) { const s = cur.spec; if (s._k === 'slide' && s._niv != null && !s._recit) { sec[s._niv] = (sec[s._niv] || 0) + dt; secTot[s._niv] = (secTot[s._niv] || 0) + dt; } },
    // la plecarea din pagină: timpul din nivelurile neterminate nu se pierde
    laPlecare() { for (const k in sec) { if (sec[k] > 30 && !citite.has(+k)) { const n = NIV[k]; D.adauga({ k: 'tm', d: n.deck, n: n.id, mat: n.mat, sec: Math.round(sec[k]) }); sec[k] = 0; } } },
    laHarta() { if (mod !== 'niveluri' || !api.FLAT.length) { mod = 'niveluri'; api.pune(faNiveluri(), 0); } else api.show(0); },
    laFinal() { if (citit) return; if (mod === 'niveluri') api.show(api.FLAT.length - 1); else { const i = api.FLAT.findIndex((s) => s._k === 'final'); if (i >= 0) api.show(i); else { mod = 'niveluri'; api.pune(faNiveluri(), 0); api.show(api.FLAT.length - 1); } } },
    grup(s) { return s._runda ? 'Runda de stații' : s._k === 'harta' ? 'Harta' : s._k === 'final' ? 'Final' : s._k === 'rfinal' ? 'Runda' : s._niv != null ? `${multi ? NIV[s._niv].scurt + ' · ' : `Nivelul ${NIV[s._niv].k + 1} · `}${NIV[s._niv].titlu}` : 'La final'; },
    // pentru data.json (calendar): nivelurile cu intervalele de slide-uri din lista de pe ecran
    rezumat() {
      const f = mod === 'niveluri' ? api.FLAT : faNiveluri();
      return NIV.map((n, ni) => { const idx = f.map((s, i) => (s._niv === ni && s._k === 'slide' ? i + 1 : 0)).filter(Boolean); return { id: n.id, titlu: n.titlu, minute: n.minute || null, slideuri: n.slides.length, de: idx[0], pana: idx[idx.length - 1], statie: n.statie ? n.statie.items.length : 0, link: '#n' + (ni + 1) }; });
    },
    start(hash) {
      document.body.classList.toggle('citit', citit);
      const h = hash.replace(/^#/, '');
      if (h === 'runda' || (opt.mod === 'runda' && !h)) { runda(); return; }
      mod = 'niveluri'; const f = faNiveluri(); let i = 0, m;
      if ((m = h.match(/^n(\d+)$/))) i = Math.max(0, f.findIndex((s) => s._niv === +m[1] - 1));
      else if ((m = h.match(/^s(\d+)$/))) i = +m[1] - 1;
      else if (h === 'final') i = f.length - 1;
      api.pune(f, i);
    },
  };
  return NV;
}
