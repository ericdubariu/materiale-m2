// Scenele recapitulării Genetică LP 1–6: coperta fiecărui LP, fără badge-uri, ca fundal pentru tabelele de oral.
import { HOME } from './gk.js';
import * as SA from './sA.js';
const still = (f) => () => { const c = f(); return { home: HOME, anchors: [], draw: (g, t, b) => c.draw(g, t, { ...b, i: -1 }) }; };
export const recap1 = still(SA.cover);
