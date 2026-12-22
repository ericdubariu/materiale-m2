// STRATUL DE DATE: singurul loc care citește și scrie ce ține minte site-ul.
// Totul stă pe dispozitiv (localStorage, o singură cheie). Fără cont, fără nume, nimic trimis nicăieri.
// Forma e un jurnal de evenimente la care doar se adaugă; fiecare eveniment are un id unic.
// De aceea două dispozitive se pot uni fără conflicte (reuniune după id): sincronizarea cu un cod anonim,
// când se face, are de schimbat doar `incarca()` / `salveaza()` de aici. Restul site-ului nu știe unde stau datele.

import { CULORI, SANSE, SET_CULORI } from './tema.js';

const CHEIE = 'materiale.v1';
const DEMO = typeof location !== 'undefined' && /[?&]demo\b/.test(location.search);
const ZI = 864e5;
let mem = null;

const idNou = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function gol() { return { v: 1, disp: idNou(), set: {}, ev: [] }; }

function incarca() {
  if (mem) return mem;
  if (DEMO) { mem = demo(); return mem; }
  try { mem = JSON.parse(localStorage.getItem(CHEIE) || 'null'); } catch { mem = null; }
  if (!mem || typeof mem !== 'object' || !Array.isArray(mem.ev)) mem = gol();
  mem.set = mem.set || {};
  return mem;
}
function salveaza() {
  if (DEMO) return;
  try { localStorage.setItem(CHEIE, JSON.stringify(mem)); } catch { /* fără stocare (mod privat): ține doar cât e pagina deschisă */ }
}
// altă filă sau deck-ul din iframe a scris: recitim la următoarea cerere
if (typeof addEventListener !== 'undefined') addEventListener('storage', (e) => { if (e.key === CHEIE) { mem = null; ascultatori.forEach((f) => { try { f(); } catch {} }); } });
const ascultatori = new Set();

export const ziua = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const dinZi = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

/* Evenimentele (k):
   st  = o stație spusă cu voce tare      { d: deck, n: nivel, mat, mod, s: noțiuni spuse, tot, lipsa: [indici nespuși], lt: [textul lor], sec, fel: 'solo'|'doi'|'runda' }
   niv = un nivel citit până la capăt      { d, n, mat, mod, sec }
   cuf = un cufăr deschis                  { c: id culoare, set }
   asc = o stație ascultată (bifată altuia){ d, n, mat } */
export const D = {
  demo: DEMO,
  toate() { return incarca().ev; },
  adauga(ev) { const m = incarca(); const e = { id: idNou(), t: Date.now(), ...ev }; m.ev.push(e); salveaza(); return e; },
  schimba(id, ev) { const m = incarca(); const k = m.ev.findIndex((x) => x.id === id); if (k < 0) return null; m.ev[k] = { ...m.ev[k], ...ev }; salveaza(); return m.ev[k]; },
  sterge(id) { const m = incarca(); m.ev = m.ev.filter((x) => x.id !== id); salveaza(); },
  set(k, v) { const m = incarca(); if (v === undefined) delete m.set[k]; else m.set[k] = v; salveaza(); },
  get(k, lipsa) { const v = incarca().set[k]; return v === undefined ? lipsa : v; },
  laSchimbare(f) { ascultatori.add(f); },

  // copie de siguranță / mutat pe alt dispozitiv: reuniune după id, nimic nu se pierde
  exporta() { return JSON.stringify(incarca()); },
  importa(text) {
    const x = JSON.parse(text); if (!x || !Array.isArray(x.ev)) throw new Error('fișier nepotrivit');
    const m = incarca(); const am = new Set(m.ev.map((e) => e.id)); let noi = 0;
    for (const e of x.ev) if (e && e.id && !am.has(e.id)) { m.ev.push(e); noi++; }
    m.ev.sort((a, b) => a.t - b.t); m.set = { ...(x.set || {}), ...m.set }; salveaza(); return noi;
  },
  stergeTot() { mem = gol(); salveaza(); },

  /* ---------- ce se calculează din jurnal ---------- */
  statii(f) { return incarca().ev.filter((e) => e.k === 'st' && (!f || f(e))); },
  // ultima stație spusă pe fiecare nivel al unui deck: { nivel: eveniment }
  peNivel(deck) {
    const o = {};
    for (const e of incarca().ev) { if (e.d !== deck) continue; if (e.k === 'st') o[e.n] = e; else if (e.k === 'niv' && (!o[e.n] || o[e.n].k === 'niv')) o[e.n] = e; }
    return o;
  },
  peZi() { const o = {}; for (const e of this.statii()) { const z = ziua(e.t); o[z] = (o[z] || 0) + 1; } return o; },
  azi() { return this.peZi()[ziua()] || 0; },

  // zile la rând: duminica nu rupe seria; în fiecare săptămână (luni–duminică) o zi fără stații e iertată
  serie(pana = Date.now()) {
    const zile = this.peZi(); let n = 0, prima = null; const iertat = {}; const inghetate = [];
    const d = dinZi(ziua(pana));
    if (!zile[ziua(d)]) d.setDate(d.getDate() - 1); // ziua de azi abia a început: nu rupe nimic
    for (let pas = 0; pas < 4000; pas++) {
      const z = ziua(d);
      if (zile[z]) { n++; prima = z; }
      else if (d.getDay() !== 0) {
        const luni = new Date(d); luni.setDate(d.getDate() - ((d.getDay() + 6) % 7)); const s = ziua(luni);
        if (iertat[s]) break; iertat[s] = 1; inghetate.push(z);
      }
      d.setDate(d.getDate() - 1);
      if (!n && pas > 8) break;
    }
    return { zile: n, inghetate: inghetate.filter((z) => prima && z > prima) };
  },
  serieMaxima() {
    const zile = Object.keys(this.peZi()).sort(); let max = 0;
    for (const z of zile) { const s = this.serie(dinZi(z).getTime() + ZI / 2).zile; if (s > max) max = s; }
    return max;
  },
  // repriza curentă: evenimentele de la ultima pauză mai lungă de 40 de minute încoace
  repriza(pauza = 40 * 6e4) {
    const ev = incarca().ev.filter((e) => e.k === 'st' || e.k === 'niv'); const out = [];
    let t = Date.now();
    for (let k = ev.length - 1; k >= 0; k--) { if (t - ev[k].t > pauza) break; out.unshift(ev[k]); t = ev[k].t; }
    return out;
  },
  reprize(pauza = 40 * 6e4) {
    const ev = incarca().ev.filter((e) => e.k === 'st' || e.k === 'niv'); const out = []; let cur = null;
    for (const e of ev) { if (!cur || e.t - cur.t1 > pauza) { cur = { t0: e.t, t1: e.t, ev: [] }; out.push(cur); } cur.ev.push(e); cur.t1 = e.t; }
    return out;
  },

  /* ---------- cufărul ---------- */
  cufereInchise() { const ev = incarca().ev; return Math.max(0, ev.filter((e) => e.k === 'st').length - ev.filter((e) => e.k === 'cuf').length); },
  culori() { const o = {}; for (const e of incarca().ev) if (e.k === 'cuf' && (e.set || SET_CULORI) === SET_CULORI) o[e.c] = (o[e.c] || 0) + 1; return o; },
  deschideCufar() {
    if (!this.cufereInchise()) return null;
    let x = Math.random(), rar = 'comun';
    for (const [n, p] of SANSE) { if (x < p) { rar = n; break; } x -= p; }
    const pool = CULORI.filter((c) => c[2] === rar); const c = pool[Math.floor(Math.random() * pool.length)];
    const nou = !this.culori()[c[0]];
    this.adauga({ k: 'cuf', c: c[0], set: SET_CULORI });
    if (nou) this.set('culoare', c[0]); // o culoare nouă se pune singură; se schimbă oricând din pagina de cifre
    return { id: c[0], nume: c[1], rar: c[2], prev: c[3], nou };
  },
  culoare() { return this.get('culoare', 'materie'); },
};

/* ---------- date de probă (adresa cu ?demo): nu se salvează nimic ---------- */
const DEMO_N = ['cele 3 straturi: molecular, Purkinje, granular', 'nucleu rotund, central, veziculos, bine nucleolat', 'diferența 2: 3 straturi vs. coarne + canal ependimar', 'rând incomplet de celule satelite + capsulă fibroasă foarte subțire', 'mecanismul: pasul al treilea', 'o indicație', 'teaca de mielină: spațiu inelar, incolor'];
function demo() {
  const m = gol(); let s = 7; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const decks = [['histo-lp01-anim', 'histo', 3], ['histo-lp02-anim', 'histo', 3], ['histo-lp03', 'histo', 3], ['farma-lp01-anim', 'farma', 4], ['farma-lp02-anim', 'farma', 5], ['fizio-lp01-anim', 'fizio', 3], ['genetica-lp03-anim', 'genetica', 4], ['genetica-lp04-anim', 'genetica', 5]];
  const niv = { 'histo-lp03': ['maduva', 'cerebel', 'ganglion'] };
  const azi = dinZi(ziua()).getTime(); let nr = 0;
  for (let z = 38; z >= 0; z--) {
    const d = new Date(azi - z * ZI); const wd = d.getDay();
    if (wd === 0 && r() < 0.8) continue; if (r() < 0.22) continue;
    const cate = 1 + Math.floor(r() * (z < 9 ? 6 : 4)); let t = d.getTime() + (13 + Math.floor(r() * 7)) * 36e5 + Math.floor(r() * 50) * 6e4;
    for (let k = 0; k < cate; k++) {
      const dk = decks[Math.floor(r() * decks.length)]; const n = niv[dk[0]] ? niv[dk[0]][Math.floor(r() * 3)] : 'n' + (1 + Math.floor(r() * dk[2]));
      const tot = 10 + Math.floor(r() * 6); const lipsa = []; for (let i = 0; i < tot; i++) if (r() < 0.16) lipsa.push(i);
      m.ev.push({ id: 'd' + nr++, t: t - 3e5, k: 'niv', d: dk[0], n, mat: dk[1], mod: 2, sec: 480 + Math.floor(r() * 500) });
      m.ev.push({ id: 'd' + nr++, t, k: 'st', d: dk[0], n, mat: dk[1], mod: 2, s: tot - lipsa.length, tot, lipsa, lt: lipsa.map((i) => DEMO_N[(i + nr) % DEMO_N.length]), sec: 110 + Math.floor(r() * 120), fel: r() < 0.14 ? 'doi' : r() < 0.2 ? 'runda' : 'solo' });
      t += (9 + Math.floor(r() * 9)) * 6e4;
    }
  }
  const st = m.ev.filter((e) => e.k === 'st').length; const ids = ['roz', 'albastru', 'verde', 'galben', 'albastru', 'violet', 'turcoaz', 'portocaliu', 'roz', 'lime', 'verde', 'alb', 'magenta', 'galben', 'auriu'];
  for (let k = 0; k < st - 3; k++) m.ev.push({ id: 'c' + k, t: azi - (38 - (k % 38)) * ZI, k: 'cuf', c: ids[k % ids.length], set: SET_CULORI });
  m.ev.sort((a, b) => a.t - b.t); m.set.culoare = 'materie';
  return m;
}
