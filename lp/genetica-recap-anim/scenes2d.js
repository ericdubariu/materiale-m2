// Scenele recapitulării Genetică LP 1–6: copertele tuturor LP-urilor (sA, sD, sE, sF, sG, sH) + harta.
import * as SA from './sA.js';
import * as SD from './sD.js';
import * as SE from './sE.js';
import * as SF from './sF.js';
import * as SG from './sG.js';
import * as SH from './sH.js';
import * as SR from './sR.js';
import { bg, HOME } from './gk.js';
function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }
const pick = (M) => Object.fromEntries(Object.entries(M).filter(([k, v]) => typeof v === 'function'));
export const SCENES = { ...pick(SA), ...pick(SD), ...pick(SE), ...pick(SF), ...pick(SG), ...pick(SH), ...pick(SR), fallback };
