// Scenele deck-ului Genetică LP 6: sD = harta, testul, listele (din LP 2), sG = cardurile și pașii (din LP 5), sH = arborele genealogic, ereditatea, ABO.
import * as SD from './sD.js';
import * as SG from './sG.js';
import * as SH from './sH.js';
import { bg, HOME } from './gk.js';
function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }
const pick = (M) => Object.fromEntries(Object.entries(M).filter(([k, v]) => typeof v === 'function'));
export const SCENES = { ...pick(SD), ...pick(SG), ...pick(SH), fallback };
