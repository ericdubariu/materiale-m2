// Scenele Fiziologie LP 1: reflexele și timpul de reacție.
import { HOME, bg, guide, cards, ladder } from './zk.js';
import { cover1, arc, monoPoly, pfluger, stretch, otMap, abdo, plantar, pyramid, raSetup, raTrace, halfT, thyro, rtChain, rtLab, ruler, recapMap } from './sz1.js';

// aceeași scenă, înghețată în starea finală (fără badge-uri), pentru scripturi și recapitulare
const still = (fn) => (o) => { const s = fn(o); const d = s.draw; return { ...s, anchors: [], labels: s.labels || [], cams: undefined, draw: (g, t) => d(g, 0, { i: -1, bt: 0, bd: 1, k: 0 }) }; };
function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }

export const SCENES = {
  cover1, guide, cards, ladder, arc, monoPoly, pfluger, stretch, otMap, abdo, plantar, pyramid, raSetup, raTrace, halfT, thyro, rtChain, rtLab, ruler, recapMap,
  pyramidStill: still(pyramid), thyroStill: still(thyro), fallback,
};
