// STRATUL DE DATE: singurul loc care citește și scrie ce ține minte site-ul.
// Totul stă pe dispozitiv (localStorage, o singură cheie). Fără cont, fără nume, nimic trimis nicăieri.
// Forma e un jurnal de evenimente la care doar se adaugă; fiecare eveniment are un id unic.
// De aceea două dispozitive se pot uni fără conflicte (reuniune după id): sincronizarea cu un cod anonim,
// când se face, are de schimbat doar `incarca()` / `salveaza()` de aici. Restul site-ului nu știe unde stau datele.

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
   niv = un nivel terminat (citit până la capăt)   { d: deck, n: nivel, mat, mod, sec: timp activ }
   st  = o stație spusă cu voce tare               { d, n, mat, mod, s: noțiuni spuse, tot, lipsa: [indici], lt: [textul lor], sec, fel: 'solo'|'doi'|'runda' }
   tm  = timp activ într-un nivel neterminat       { d, n, mat, sec }
   lp  = un LP terminat cap-coadă                  { d, mat }
   rd  = o rundă de stații dusă la capăt           { n: stații, lipsa: noțiuni nespuse }
   asc = o stație ascultată (bifată altcuiva)      { d, n, mat }
   cuf = un cufăr deschis · rz = o realizare primită { a: id } · f = un fapt care se întâmplă o dată { f } */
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
  niveluri() { return incarca().ev.filter((e) => e.k === 'niv'); },
  // starea fiecărui nivel al unui deck: ultima stație spusă, altfel ultima citire  { nivel: eveniment }
  peNivel(deck) {
    const o = {};
    for (const e of incarca().ev) { if (e.d !== deck) continue; if (e.k === 'st') o[e.n] = e; else if (e.k === 'niv' && (!o[e.n] || o[e.n].k === 'niv')) o[e.n] = e; }
    return o;
  },
  // zilele de învățat: { 'AAAA-LL-ZZ': { niv, st, sec } }. O zi contează dacă s-a terminat un nivel sau s-a spus o stație.
  zile() {
    const o = {};
    for (const e of incarca().ev) { if (e.k !== 'niv' && e.k !== 'st' && e.k !== 'tm') continue; const z = (o[ziua(e.t)] ||= { niv: 0, st: 0, sec: 0 }); if (e.k !== 'tm') z[e.k]++; z.sec += e.sec || 0; }
    for (const k in o) if (!o[k].niv && !o[k].st) delete o[k];
    return o;
  },
  azi() { return this.zile()[ziua()] || { niv: 0, st: 0, sec: 0 }; },
  timp(f) { return incarca().ev.reduce((a, e) => a + ((e.k === 'niv' || e.k === 'st' || e.k === 'tm') && e.sec && (!f || f(e)) ? e.sec : 0), 0); },
  serie() { return serii(); },
  // reprizele: bucăți de învățat despărțite de pauze mai lungi de 40 de minute
  reprize(pauza = 40 * 6e4) {
    const ev = incarca().ev.filter((e) => e.k === 'st' || e.k === 'niv'); const out = []; let cur = null;
    for (const e of ev) { if (!cur || e.t - cur.t1 > pauza) { cur = { t0: e.t - (e.sec || 0) * 1000, t1: e.t, ev: [] }; out.push(cur); } cur.ev.push(e); cur.t1 = e.t; }
    return out;
  },
  repriza() { const r = this.reprize(); const u = r[r.length - 1]; return u && Date.now() - u.t1 < 40 * 6e4 ? u.ev : []; },
};

// Seria de zile, numărată pe învățat. Duminica nu rupe seria; în fiecare săptămână (luni–duminică) o zi liberă e iertată.
// → { zile: seria de acum, max: cea mai lungă, inghetate: zilele iertate din seria de acum }
export function serii() {
  const zile = D.zile(); const chei = Object.keys(zile).sort(); if (!chei.length) return { zile: 0, max: 0, inghetate: [] };
  const d = dinZi(chei[0]); const azi = ziua(); let run = 0, max = 0, ing = []; const iertat = {};
  for (let pas = 0; pas < 5000; pas++, d.setDate(d.getDate() + 1)) {
    const z = ziua(d); if (z > azi) break;
    if (zile[z]) { run++; if (run > max) max = run; }
    else if (z === azi) break;                       // ziua de azi abia a început: nu rupe nimic
    else if (d.getDay() !== 0) {
      const luni = new Date(d); luni.setDate(d.getDate() - ((d.getDay() + 6) % 7)); const s = ziua(luni);
      if (run && !iertat[s]) { iertat[s] = 1; ing.push(z); } else { run = 0; ing = []; }
    }
  }
  return { zile: run, max, inghetate: run ? ing : [] };
}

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
  for (let k = 0; k < 5; k++) m.ev.push({ id: 'l' + k, t: azi - (30 - k * 6) * ZI + 17 * 36e5, k: 'lp', d: decks[k][0], mat: decks[k][1] });
  for (let k = 0; k < 3; k++) m.ev.push({ id: 'r' + k, t: azi - (20 - k * 8) * ZI + 18 * 36e5, k: 'rd', n: 3, lipsa: k === 1 ? 0 : 2 });
  ['primul-pas', 'cu-voce-tare', 'ora-1', 'fara-rest', 'zile-3', 'prins', 'intreg', 'niv-10', 'st-10', 'prima-runda', 'doua-intr-o-zi', 'recuperat', 'in-doi', 'lipit', 'zile-7', 'st-50', 'noroc-chior', 'ore-10'].forEach((a, k) => m.ev.push({ id: 'z' + k, t: azi - (36 - k * 2) * ZI + 19 * 36e5, k: 'rz', a }));
  m.ev.push({ id: 'cf', t: azi - ZI, k: 'cuf' });
  m.ev.sort((a, b) => a.t - b.t);
  return m;
}
