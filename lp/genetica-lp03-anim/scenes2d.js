// Scenele deck-ului Genetică LP 3: sA = cromozomii (din LP 1), sD = harta, testul (din LP 2), sE = mutațiile de număr și sindroamele.
import * as SA from './sA.js';
import * as SD from './sD.js';
import * as SE from './sE.js';
import { bg, HOME } from './gk.js';
function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }
const pick = (M) => Object.fromEntries(Object.entries(M).filter(([k, v]) => typeof v === 'function'));
export const SCENES = { ...pick(SA), ...pick(SD), ...pick(SE), fallback };
