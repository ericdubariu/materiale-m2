// NIVEL DE PROBĂ · Histologie LP 3 · o singură lamă (cerebelul), de la zero până la stație.
// Conținutul medical vine NESCHIMBAT din deck-ul LP 3 (slides_base.js); aici e doar ordinea nouă:
// înveți lama normal → spui stația o singură dată, la final, și bifezi noțiunile → contorul + cufărul.
import { SLIDES as BASE, GLOS, TERMS } from './slides_base.js';

const by = (f) => { const s = BASE.find(f); if (!s) throw new Error('slide lipsă în slides_base.js'); return s; };
const scene = (n) => by((s) => s.scene === n);
const cb1 = by((s) => s.scene === 'atlas' && s.sceneOpts.img === 'cb1');
const dd = by((s) => s.scene === 'ddPair' && s.sceneOpts.a === 'cb');

const K = 'Histologie · LP 3 · Nivelul 2';

// noțiunile stației, în ordinea fișei (recunoaștere → descriere → DD); textul e cel din secțiunea de recapitulare a LP 3
const ITEMS = [
  ['Recunoașterea', 'cerebel, colorație HE', 'eliminatoriu'],
  ['Ob. mic', 'substanța cenușie la exterior (scoarța), substanța albă în interior'],
  ['Ob. mic', 'cele 3 straturi: molecular, Purkinje, granular'],
  ['Ob. mare', 'stratul molecular: fibrilar, cu puține celule stelate'],
  ['Ob. mare', 'celulele Purkinje: un singur rând, în formă de pară'],
  ['Ob. mare', '1–3 dendrite groase din vârf; axonul din bază, spre substanța albă'],
  ['Ob. mare', 'Purkinje: nucleu mare, hipocrom, central'],
  ['Ob. mare', 'stratul granular: cel mai gros, se văd doar nucleii neuronilor mici'],
  ['Ob. mare', 'substanța albă: ax central fibrilar, fibre mielinice și amielinice'],
  ['DD', 'lama de comparat: măduva spinării, HE'],
  ['DD', 'asemănarea: ambele au substanță cenușie și substanță albă'],
  ['DD', 'diferența 1: cenușia la exterior vs. în interior, în H'],
  ['DD', 'diferența 2: 3 straturi vs. coarne + canal ependimar'],
  ['DD', 'diferența 3: Purkinje în pară vs. neuroni multipolari stelați'],
];

export const LEVEL = { id: 'histo-lp3-cerebel', name: 'Histologie · LP 3 · Nivelul 2' };

export const SLIDES = [
  {
    deckName: 'Nivel de probă · Histologie LP 3',
    scene: 'nvPath', kick: 'Nivel de probă · ~12 minute', title: 'Un nivel = o lamă, de la zero până la stația spusă cu voce tare',
    hud: ['nivel de probă'], anim: false, spec: 'Traseul nivelului, fix: 3 opriri legate cu o linie; oprirea punctului se aprinde.',
    points: [
      { h: 'Înveți lama', d: ['slide-urile din deck-ul LP 3, citite normal, fără ghicit'] },
      { h: 'Spui stația', d: ['o singură dată, la final: ca la OSPE, cu voce tare; apoi bifezi ce noțiuni ai spus'] },
      { h: 'Contorul și cufărul', d: ['contorul numără stațiile spuse, nu nota; la final deschizi un cufăr'] },
    ],
    xtra: 'Probă de format: textul medical e cel din deck-ul LP 3, neschimbat. Navighezi tot cu săgeata dreapta sau swipe.',
    beatDur: 5,
  },
  { ...scene('cbLow'), kick: K + ' · Ob. mic · HE' },
  { ...scene('cbLayers'), kick: K + ' · Ob. mare · Straturile · HE' },
  { ...scene('cbPurk'), kick: K + ' · Ob. mare · Celula Purkinje · HE' },
  { ...scene('cbWhy'), kick: K + ' · De ce arată așa?' },
  { ...cb1, kick: K + ' · Pe lama reală · Ob. mic · HE' },
  { ...dd, kick: K + ' · Diagnostic diferențial' },
  {
    scene: 'atlas', sceneOpts: { ...cb1.sceneOpts, marks: [] },
    kick: K + ' · Stația', title: 'Spune stația cu voce tare, ca la OSPE',
    hud: ['stația · fără etichete'], anim: false, spec: 'Poza reală (LP 3 oficial), fixă, fără cercuri, ca la examen.',
    station: { items: ITEMS }, extraText: 'ob. DD HE OSPE',
  },
  {
    scene: 'nvChest', kick: K + ' · Final', title: 'Nivel terminat',
    hud: [], anim: true, spec: 'Cufăr închis, fix; la deschidere capacul se ridică o dată, iese lumină în culoarea câștigată și rămâne deschis.',
    finish: true,
  },
];

export { GLOS, TERMS };
