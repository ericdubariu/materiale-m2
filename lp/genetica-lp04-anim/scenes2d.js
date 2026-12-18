// Scenele deck-ului Genetică LP 4: sD = harta, testul, listele (din LP 2), sE = corpul, coloanele (din LP 3), sF = anomaliile structurale.
import * as SD from './sD.js';
import * as SE from './sE.js';
import * as SF from './sF.js';
import * as SG from './sG.js';
import { bg, HOME } from './gk.js';
function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }
const pick = (M) => Object.fromEntries(Object.entries(M).filter(([k, v]) => typeof v === 'function'));
export const SCENES = { ...pick(SD), ...pick(SE), ...pick(SF), ...pick(SG), fallback };
