// Scenele Genetică LP 4 pe motorul comun. gk.js = kitul materiei, gs.js = scenele generice (liste, carduri, pași, tabel),
// s4.js = cromozomii pe segmente (plăcuțe, morfări animate, Prader-Willi / Angelman, purtătorul 14/21), s4x.js = exercițiul cu formulă.
import { lists, cards, steps, segTab } from './gs.js';
import { tiles, cover4, recap4, brkTab, delAnim, ringAnim, invAnim, isoAnim, rcpAnim, robAnim, pwas, rob1421 } from './s4.js';
import { solve5, formula4, robSolve, rcpSolve, riskBars } from './s4x.js';

export const SCENES = { lists, cards, steps, segTab, tiles, cover4, recap4, brkTab, delAnim, ringAnim, invAnim, isoAnim, rcpAnim, robAnim, pwas, rob1421, solve5, formula4, robSolve, rcpSolve, riskBars };
