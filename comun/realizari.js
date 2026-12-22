// REALIZĂRILE din cufăr. Se câștigă prin ce faci pe site (timp, niveluri, stații, zile), niciuna prin note.
// Cufărul e momentul în care le primești: se deschide când te oprești din învățat, nu între niveluri.
// Nimic care răsplătește nesomnul sau zilele-maraton. Lista se poate lungi în același spirit: adaugi un rând în LISTA.
// Totul se calculează din jurnalul din comun/date.js; ce ai primit se scrie tot acolo (evenimentul `rz`).
import { D, ziua, serii } from './date.js';

export const RARITATI = { comun: 'comun', rar: 'rar', epic: 'epic', legendar: 'legendar' };
export const GRUPE = { pasi: 'Primii pași', timp: 'Timp învățat', niveluri: 'Niveluri', statii: 'Stații', zile: 'Zile la rând', ritm: 'Ritm', materii: 'Materii', repetat: 'Repetat', noroc: 'De noroc', ascunse: 'Ascunse' };
const prag = (acum, tinta) => ({ ok: acum >= tinta, acum: Math.min(acum, tinta), tinta });
const da = (x) => ({ ok: !!x });
const ORA = 3600, ZI = 864e5, LEGAT = 35 * 6e4; // două niveluri sunt „legate” dacă al doilea se termină la cel mult 35 de minute după primul

// [id, grupă, nume, cum o iei, raritate, test(s), ascunsă?]
export const LISTA = [
  ['primul-pas', 'pasi', 'Primul pas', 'primul nivel terminat', 'comun', (s) => da(s.nniv >= 1)],
  ['cu-voce-tare', 'pasi', 'Cu voce tare', 'prima stație spusă', 'comun', (s) => da(s.nst >= 1)],
  ['intreg', 'pasi', 'Întreg', 'primul LP terminat cap-coadă', 'comun', (s) => da(s.nlp >= 1)],
  ['prima-runda', 'pasi', 'Prima rundă', 'prima rundă de stații', 'comun', (s) => da(s.nrd >= 1)],
  ['in-doi', 'pasi', 'În doi', 'prima stație spusă în modul în doi', 'comun', (s) => da(s.ndoi >= 1)],
  ['bine-ai-revenit', 'pasi', 'Bine ai revenit', 'înveți din nou după cel puțin 3 zile de pauză', 'comun', (s) => da(s.revenit)],

  ['ora-1', 'timp', 'Prima oră', 'o oră învățată în total', 'comun', (s) => prag(s.sec / ORA, 1)],
  ['ore-10', 'timp', 'Zece ore', '10 ore învățate', 'rar', (s) => prag(s.sec / ORA, 10)],
  ['ore-24', 'timp', 'O zi întreagă', '24 de ore în total', 'rar', (s) => prag(s.sec / ORA, 24)],
  ['ore-50', 'timp', 'Cincizeci', '50 de ore învățate', 'epic', (s) => prag(s.sec / ORA, 50)],
  ['ore-100', 'timp', 'O sută de ore', '100 de ore învățate', 'legendar', (s) => prag(s.sec / ORA, 100)],

  ['niv-10', 'niveluri', 'Zece niveluri', '10 niveluri terminate', 'comun', (s) => prag(s.nniv, 10)],
  ['niv-50', 'niveluri', 'Cincizeci de niveluri', '50 de niveluri terminate', 'rar', (s) => prag(s.nniv, 50)],
  ['niv-100', 'niveluri', 'O sută de niveluri', '100 de niveluri terminate', 'epic', (s) => prag(s.nniv, 100)],
  ['niv-250', 'niveluri', 'Două sute cincizeci', '250 de niveluri terminate', 'legendar', (s) => prag(s.nniv, 250)],

  ['st-10', 'statii', 'Zece stații', '10 stații spuse', 'comun', (s) => prag(s.nst, 10)],
  ['st-50', 'statii', 'Cincizeci de stații', '50 de stații spuse', 'rar', (s) => prag(s.nst, 50)],
  ['st-100', 'statii', 'O sută de stații', '100 de stații spuse', 'epic', (s) => prag(s.nst, 100)],
  ['st-300', 'statii', 'Trei sute', '300 de stații spuse', 'legendar', (s) => prag(s.nst, 300)],
  ['fara-rest', 'statii', 'Fără rest', 'o stație cu toate noțiunile spuse', 'comun', (s) => da(s.curate >= 1)],
  ['cinci-fara-rest', 'statii', 'Cinci fără rest', 'cinci stații la rând cu toate noțiunile', 'epic', (s) => prag(s.curateLaRand, 5)],
  ['recuperat', 'statii', 'Recuperat', 'o noțiune ratată data trecută, spusă acum', 'comun', (s) => da(s.recuperat)],
  ['runda-curata', 'statii', 'Rundă curată', 'o rundă de stații fără nicio noțiune ratată', 'epic', (s) => da(s.rundaCurata)],

  ['zile-3', 'zile', 'Trei la rând', '3 zile la rând', 'comun', (s) => prag(s.serieMax, 3)],
  ['zile-7', 'zile', 'O săptămână', '7 zile la rând', 'rar', (s) => prag(s.serieMax, 7)],
  ['zile-14', 'zile', 'Două săptămâni', '14 zile la rând', 'epic', (s) => prag(s.serieMax, 14)],
  ['zile-30', 'zile', 'O lună', '30 de zile la rând', 'legendar', (s) => prag(s.serieMax, 30)],

  ['din-prima', 'ritm', 'Din prima', 'primul nivel pornit în mai puțin de 2 minute de la deschiderea site-ului', 'comun', (s) => da(s.fapte['din-prima'])],
  ['prins', 'ritm', 'Prins', '3 niveluri legate, fără pauză', 'comun', (s) => prag(s.lantMax, 3)],
  ['lipit', 'ritm', 'Lipit', '5 niveluri legate', 'rar', (s) => prag(s.lantMax, 5)],
  ['sase', 'ritm', 'Șase la rând', '6 niveluri legate', 'epic', (s) => prag(s.lantMax, 6)],
  ['inainte-de-pranz', 'ritm', 'Înainte de prânz', 'un nivel terminat înainte de ora 12', 'comun', (s) => da(s.inaintePranz)],

  ['doua-intr-o-zi', 'materii', 'Două într-o zi', 'niveluri la două materii în aceeași zi', 'comun', (s) => da(s.douaMaterii)],
  ['tur-complet', 'materii', 'Tur complet', 'cel puțin un nivel la fiecare materie din modul', 'rar', (s) => (s.materiiTot > 1 ? prag(s.materiiAtinse, s.materiiTot) : da(false))],
  ['greul-intai', 'materii', 'Greul întâi', 'ai început ziua cu materia la care ai cele mai puține niveluri făcute', 'rar', (s) => da(s.greulIntai)],
  ['materie-intreaga', 'materii', 'O materie întreagă', 'toate nivelurile unei materii', 'epic', (s) => da(s.materieIntreaga)],
  ['modul-intreg', 'materii', 'Modulul întreg', 'toate nivelurile din modul', 'legendar', (s) => da(s.modulIntreg)],

  ['a-doua-oara', 'repetat', 'A doua oară', 'un nivel reluat după cel puțin 3 zile', 'comun', (s) => da(s.aDouaOara)],
  ['a-treia-trecere', 'repetat', 'A treia trecere', 'același LP trecut de trei ori, în zile diferite', 'rar', (s) => prag(s.treceriMax, 3)],
  ['nimic-uitat', 'repetat', 'Nimic uitat', 'toate stațiile unui LP spuse în ultimele 7 zile', 'epic', (s) => da(s.nimicUitat)],
  ['cu-o-zi-inainte', 'repetat', 'Cu o zi înainte', 'o rundă de stații în ziua dinaintea unui examen din calendar', 'rar', (s) => da(s.cuOZiInainte)],

  ['noroc-chior', 'noroc', 'Noroc chior', 'cade din cufăr: 1 din 20', 'rar', null],
  ['lovitura', 'noroc', 'Lovitura', 'cade din cufăr: 1 din 100', 'epic', null],
  ['unu-la-mie', 'noroc', 'Unu la mie', 'cade din cufăr: 1 din 1000', 'legendar', null],

  ['de-partea-cealalta', 'ascunse', 'De partea cealaltă', 'ai bifat stația spusă de altcineva', 'rar', (s) => da(s.nasc >= 1), true],
  ['ca-la-carte', 'ascunse', 'Ca la carte', 'o stație de 2–3 minute, cu toate noțiunile spuse', 'epic', (s) => da(s.caLaCarte), true],
  ['jumatate-de-album', 'ascunse', 'Jumătate de album', 'jumătate din realizări, găsite', 'epic', (s) => da(s.album * 2 >= LISTA.length), true],
].map(([id, grup, nume, cum, rar, test, ascuns]) => ({ id, grup, nume, cum, rar, test, ascuns: !!ascuns }));
const NOROC = [['unu-la-mie', 1 / 1000], ['lovitura', 1 / 100], ['noroc-chior', 1 / 20]];
export const dupaId = (id) => LISTA.find((x) => x.id === id);

/* ---------- ce se știe din jurnal ---------- */
// extra = { decks: decks.json (pentru materii și nivelurile fiecărui LP), examene: examene.json }; fără ele, realizările care depind de ele așteaptă
export function stare(extra = {}) {
  const ev = D.toate(); const de = (k) => ev.filter((e) => e.k === k);
  const st = de('st'), niv = de('niv'), lp = de('lp'), rd = de('rd'), asc = de('asc');
  const acte = ev.filter((e) => e.k === 'st' || e.k === 'niv');
  const s = { nst: st.length, nniv: niv.length, nlp: lp.length, nrd: rd.length, nasc: asc.length, ndoi: st.filter((e) => e.fel === 'doi').length };
  s.sec = ev.reduce((a, e) => a + ((e.k === 'st' || e.k === 'niv' || e.k === 'tm') && e.sec ? e.sec : 0), 0);
  s.fapte = {}; for (const e of de('f')) s.fapte[e.f] = 1;
  s.album = de('rz').length;
  const sr = serii(); s.serieMax = sr.max;
  // pauză de cel puțin 3 zile între două zile de învățat
  const zl = Object.keys(D.zile()).sort(); s.revenit = zl.some((z, k) => k && (new Date(z) - new Date(zl[k - 1])) / ZI >= 4);
  // stații
  s.curate = st.filter((e) => !(e.lipsa || []).length).length;
  let run = 0; s.curateLaRand = 0; for (const e of st) { run = (e.lipsa || []).length ? 0 : run + 1; if (run > s.curateLaRand) s.curateLaRand = run; }
  const ult = {}; s.recuperat = false; s.aDouaOara = false;
  for (const e of st) { const k = e.d + '|' + e.n, p = ult[k]; if (p && (p.lipsa || []).some((i) => !(e.lipsa || []).includes(i))) s.recuperat = true; ult[k] = e; }
  const prima = {}; for (const e of acte) { const k = e.d + '|' + e.n; if (prima[k] == null) prima[k] = e.t; else if (e.t - prima[k] >= 3 * ZI) s.aDouaOara = true; }
  s.rundaCurata = rd.some((e) => e.n >= 2 && !e.lipsa);
  s.caLaCarte = st.some((e) => !(e.lipsa || []).length && e.sec >= 120 && e.sec <= 180);
  // niveluri legate
  let lant = 0, tp = 0; s.lantMax = 0; for (const e of niv) { lant = tp && e.t - tp <= LEGAT ? lant + 1 : 1; tp = e.t; if (lant > s.lantMax) s.lantMax = lant; }
  s.inaintePranz = niv.some((e) => { const h = new Date(e.t).getHours(); return h >= 5 && h < 12; });
  // materii
  const peZi = {}; for (const e of niv) (peZi[ziua(e.t)] ||= []).push(e);
  s.douaMaterii = Object.values(peZi).some((l) => new Set(l.map((e) => e.mat)).size >= 2);
  const decks = (extra.decks && extra.decks.decks) || [];
  const materii = [...new Set(decks.map((d) => d.subj))]; const atinse = new Set(niv.map((e) => e.mat));
  s.materiiTot = materii.length; s.materiiAtinse = materii.filter((m) => atinse.has(m)).length;
  s.greulIntai = false;
  if (materii.length > 1) { const cnt = Object.fromEntries(materii.map((m) => [m, 0])); let zi = '';
    for (const e of niv) { const z = ziua(e.t); if (z !== zi) { zi = z; const tot = Object.values(cnt).reduce((a, b) => a + b, 0); if (tot >= 3 && cnt[e.mat] != null && cnt[e.mat] === Math.min(...Object.values(cnt)) && Math.max(...Object.values(cnt)) > cnt[e.mat]) s.greulIntai = true; } if (cnt[e.mat] != null) cnt[e.mat]++; } }
  // LP-uri întregi și materii întregi (din nivelurile trecute în decks.json)
  const facut = new Set(acte.map((e) => e.d + '|' + e.n)); const cuNiv = decks.filter((d) => d.nivele && d.nivele.lista);
  const intreg = (d) => d.nivele.lista.every((n) => facut.has(d.nivele.id + '|' + n[0]));
  s.materieIntreaga = materii.some((m) => { const dm = decks.filter((d) => d.subj === m); return dm.length && dm.every((d) => d.nivele && d.nivele.lista && intreg(d)); });
  s.modulIntreg = decks.length > 0 && decks.every((d) => d.nivele && d.nivele.lista && intreg(d));
  const acum = Date.now(); s.nimicUitat = cuNiv.some((d) => { const cu = d.nivele.lista.filter((n) => n[3]); return cu.length && cu.every((n) => st.some((e) => e.d === d.nivele.id && e.n === n[0] && acum - e.t < 7 * ZI)); });
  const treceri = {}; for (const e of lp) (treceri[e.d] ||= new Set()).add(ziua(e.t)); s.treceriMax = Math.max(0, ...Object.values(treceri).map((x) => x.size));
  const ex = ((extra.examene && extra.examene.examene) || []).map((e) => e.data).filter(Boolean);
  s.cuOZiInainte = rd.some((e) => ex.includes(ziua(e.t + ZI)));
  return s;
}
export const primite = () => { const o = {}; for (const e of D.toate()) if (e.k === 'rz' && !o[e.a]) o[e.a] = e.t; return o; };
// albumul: fiecare realizare cu starea ei (primită la data…, sau cât mai e până la ea)
export function album(extra) {
  const s = stare(extra), am = primite();
  return LISTA.map((r) => { const t = r.test ? r.test(s) : { ok: false }; return { ...r, primita: am[r.id] || 0, acum: t.acum, tinta: t.tinta, merita: t.ok && !am[r.id] }; });
}
// la deschiderea cufărului: scrie în jurnal ce s-a deblocat de la ultimul cufăr încoace (+ norocul) și spune ce e cel mai aproape
export function deschideCufar(extra) {
  D.adauga({ k: 'cuf' });
  const noi = [];
  for (let tura = 0; tura < 2; tura++) for (const r of album(extra)) if (r.merita) { D.adauga({ k: 'rz', a: r.id }); noi.push(r); } // a doua tură: „Jumătate de album” depinde de cele abia primite
  const am = primite(); const x = Math.random(); let prg = 0;
  for (const [id, p] of NOROC) { prg += p; if (x < prg) { if (!am[id]) { D.adauga({ k: 'rz', a: id }); noi.push(dupaId(id)); } break; } }
  const rang = ['comun', 'rar', 'epic', 'legendar']; noi.sort((a, b) => rang.indexOf(a.rar) - rang.indexOf(b.rar));
  const aproape = album(extra).filter((r) => !r.primita && r.tinta && !r.ascuns).sort((a, b) => b.acum / b.tinta - a.acum / a.tinta)[0] || null;
  return { noi, aproape, total: Object.keys(primite()).length };
}
export const cufarDeDeschis = () => { const ev = D.toate(); let t = 0; for (const e of ev) if (e.k === 'cuf') t = e.t; return ev.some((e) => (e.k === 'st' || e.k === 'niv') && e.t > t); };
export function cat(r) { // „7 din 10”, „3 h 20 min din 10 h”
  if (!r.tinta) return '';
  if (r.grup === 'timp') { const f = (h) => (h < 1 ? `${Math.round(h * 60)} min` : `${Math.floor(h)} h${Math.round((h % 1) * 60) ? ' ' + Math.round((h % 1) * 60) + ' min' : ''}`); return `${f(r.acum)} din ${f(r.tinta)}`; }
  return `${Math.floor(r.acum)} din ${r.tinta}`;
}
