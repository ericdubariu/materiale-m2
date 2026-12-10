// Scenele Fiziologie LP 3: explorarea analizatorului auditiv.
import { HOME, bg, guide, cards, ladder } from './zk.js';
import { cover3, earTypes, paths, acumetrie, schwabach, rinne, weber, matrix, audiometer, threshold, audioProc, audioTypes } from './sz3.js';

// aceeași scenă, înghețată în starea finală (fără badge-uri), pentru scripturi și recapitulare
const still = (fn, sceneOpts) => (o) => { const s = fn(sceneOpts ? { ...o, spec: { ...o.spec, sceneOpts } } : o); const d = s.draw; return { ...s, anchors: [], labels: s.labels || [], cams: undefined, draw: (g, t) => d(g, t, { i: -1, bt: 0, bd: 1, k: 0 }) }; };
function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }

export const SCENES = {
  cover3, guide, cards, ladder, earTypes, paths, acumetrie, schwabach, rinne, weber, matrix, audiometer, threshold, audioProc, audioTypes,
  matrixStill: still(matrix), typesStill: still(audioTypes), fallback,
};
