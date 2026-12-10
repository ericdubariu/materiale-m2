// Scenele Fiziologie LP 4: electromiografia, viteza de conducere nervoasă, preparatul neuromuscular.
import { HOME, bg, guide, cards, ladder } from './zk.js';
import { cover4, motorUnit, nmjSignal, recruit, effort, contractions, emgDevice, emgTech, traces, fig36, biopac1, biopac2, fatigue2C } from './sz4a.js';
import { fibers, engSetup, engRecord, engCalc, nmjChain, frogPrep, twitch, thresh, superpos, tetanus, fatigueMyo } from './sz4b.js';

// aceeași scenă, înghețată în starea finală (fără badge-uri), pentru scripturi și recapitulare
const still = (fn, sceneOpts) => (o) => { const s = fn(sceneOpts ? { ...o, spec: { ...o.spec, sceneOpts } } : o); const d = s.draw; return { ...s, anchors: [], labels: s.labels || [], cams: undefined, draw: (g, t) => d(g, t, { i: -1, bt: 0, bd: 1, k: 0 }) }; };
function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }

export const SCENES = {
  cover4, guide, cards, ladder, motorUnit, nmjSignal, recruit, effort, contractions, emgDevice, emgTech, traces, fig36,
  biopac1, biopac2, fatigue2C, fibers, engSetup, engRecord, engCalc, nmjChain, frogPrep, twitch, thresh, superpos, tetanus, fatigueMyo,
  tracesStill: still(traces), fig36Still: still(fig36, { mode: 'trace' }), tetanusStill: still(tetanus), fatigueStill: still(fatigueMyo), fallback,
};
