import { cards } from './sC.js';
import * as SM from './sm.js';
import * as N2 from './n2.js';
import * as SF from './sF.js';
import { bg, HOME } from './fk.js';

function fallback() { return { home: HOME, anchors: [], draw(g) { bg(g); } }; }
const pick = (M) => Object.fromEntries(Object.entries(M).filter(([, v]) => typeof v === 'function'));
export const SCENES = { cards, ...pick(SM), ...pick(N2), ...pick(SF), fallback };
