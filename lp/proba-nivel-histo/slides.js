// NIVEL DE PROBĂ · Histologie LP 3 · o singură lamă (cerebelul), de la zero până la stație.
// Conținutul medical vine NESCHIMBAT din deck-ul LP 3 (slides_base.js); aici e doar ordinea nouă:
// ghicești → înveți cu „spui întâi” → spui stația și bifezi noțiunile → contorul + cufărul.
import { SLIDES as BASE, GLOS, TERMS } from './slides_base.js';

const by = (f) => { const s = BASE.find(f); if (!s) throw new Error('slide lipsă în slides_base.js'); return s; };
const scene = (n) => by((s) => s.scene === n);
const cb1 = by((s) => s.scene === 'atlas' && s.sceneOpts.img === 'cb1');
const dd = by((s) => s.scene === 'ddPair' && s.sceneOpts.a === 'cb');

const K = 'Histologie · LP 3 · Nivelul 2';

// „spui întâi”: ask = apare titlul punctului, spui ce știi, apoi → arată textul.
const ask = (s, kick) => ({ ...s, kick: kick || s.kick, ask: true });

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
    hud: ['nivel de probă'], anim: false, spec: 'Traseul nivelului, fix: 4 opriri legate cu o linie; oprirea punctului se aprinde.',
    points: [
      { h: 'Ghicești', d: ['vezi lama fără etichete și spui ce crezi că e'] },
      { h: 'Înveți cu „spui întâi”', d: ['apare titlul punctului și structura; spui ce știi, apoi **→** arată textul'] },
      { h: 'Spui stația', d: ['ca la OSPE, cu voce tare; apoi bifezi ce noțiuni ai spus'] },
      { h: 'Contorul și cufărul', d: ['contorul numără stațiile spuse, nu nota; la final deschizi un cufăr'] },
    ],
    xtra: 'Probă de format: textul medical e cel din deck-ul LP 3, neschimbat. Navighezi tot cu săgeata dreapta sau swipe.',
    beatDur: 5,
  },
  {
    scene: 'atlas', sceneOpts: { ...cb1.sceneOpts, marks: [] }, ask: true,
    kick: K + ' · Ghicește întâi', title: 'Ce lamă e asta?',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 3 oficial), fixă, fără cercuri și fără etichete.',
    points: [
      { h: 'Ce organ e și ce colorație?', d: ['!!cerebel!!, colorație **HE**'] },
      { h: 'După ce îl recunoști la ob. mic?', d: ['substanța cenușie !!la exterior!!, în 3 straturi; substanța albă în interior'] },
    ],
  },
  ask(scene('cbLow'), K + ' · Ob. mic · HE'),
  ask(scene('cbLayers'), K + ' · Ob. mare · Straturile · HE'),
  ask(scene('cbPurk'), K + ' · Ob. mare · Celula Purkinje · HE'),
  ask(scene('cbWhy'), K + ' · De ce arată așa?'),
  { ...cb1, ask: 'blind', kick: K + ' · Pe lama reală · Ob. mic · HE', title: 'Ce e în fiecare cerc?', hud: ['poză reală · ob. mic'] },
  ask(dd, K + ' · Diagnostic diferențial'),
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
