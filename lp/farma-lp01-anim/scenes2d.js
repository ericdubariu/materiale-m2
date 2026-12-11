// Scenele deck-ului Farmacologie · Modulul 2 · LP 1 (Neurotransmițători. Stimulante centrale).
// sm: kitul comun M2 Farma (coperta, panourile, coloanele de mediatori, sinapsa animată, rețeta);
// n1: scenele proprii LP 1 (glutamatul, cafeina); sF: harta, formatul OSPE, fișa, recapitularea; sC: cardurile de capcane.
import { cards } from './sC.js';
import * as SM from './sm.js';
import * as N1 from './n1.js';
import * as SF from './sF.js';
import { bg, HOME } from './fk.js';
function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }
const pick = (M) => Object.fromEntries(Object.entries(M).filter(([, v]) => typeof v === 'function'));
export const SCENES = { cards, ...pick(SM), ...pick(N1), ...pick(SF), fallback };
