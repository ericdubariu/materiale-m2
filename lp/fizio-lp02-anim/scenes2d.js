// Scenele Fiziologie LP 2: analizatorul vizual și electrooculografia.
import { HOME, bg, guide, cards, ladder } from './zk.js';
import { cover2, eyeAnat, fusion, accom, imageForm, refr, field, bench, optotype, purkinje, pupil, placido, perimeter, illusions, reading, saccade, dipole, eogLab, pendulum, ledSacc, refrMap } from './sz2.js';

// aceeași scenă, înghețată în starea finală (fără badge-uri), pentru scripturi și recapitulare
const still = (fn, sceneOpts) => (o) => { const s = fn(sceneOpts ? { ...o, spec: { ...o.spec, sceneOpts } } : o); const d = s.draw; return { ...s, anchors: [], labels: s.labels || [], cams: undefined, draw: (g, t) => d(g, 0, { i: -1, bt: 0, bd: 1, k: 0 }) }; };
function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }

export const SCENES = {
  cover2, guide, cards, ladder, eyeAnat, fusion, accom, imageForm, refr, field, bench, optotype, purkinje, pupil, placido, perimeter, illusions, reading, saccade, dipole, eogLab, pendulum, ledSacc, refrMap,
  refrStill: still(refr, { kind: 'miop' }), saccadeStill: still(saccade), fallback,
};
