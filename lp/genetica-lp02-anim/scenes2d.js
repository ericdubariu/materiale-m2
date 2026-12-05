// Scenele deck-ului Genetică LP 2: sA = cromozomii (din LP 1), sD = tehnicile, bandarea, FISH, CGH, cariotipul.
import * as SA from './sA.js';
import * as SD from './sD.js';
import { bg, HOME } from './gk.js';
function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }
const pick = (M) => Object.fromEntries(Object.entries(M).filter(([k, v]) => typeof v === 'function'));
export const SCENES = { ...pick(SA), ...pick(SD), fallback };
