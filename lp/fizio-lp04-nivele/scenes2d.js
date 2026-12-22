// Scenele Fiziologie LP 4 (electromiografia, preparatul neuromuscular, viteza de conducere), pe motorul comun.
// Desenele sunt în sz4a.js (EMG), sz4b.js (nervul, preparatul) și sz4c.js (desenele noi și figurile stațiilor); kitul materiei e zk.js.
import { cover4, motorUnit, nmjSignal, recruit, effort, contractions, emgDevice, emgTech, traces, fig36 } from './sz4a.js';
import { fibers, nmjChain, frogPrep, twitch, thresh, superpos, tetanus, fatigueMyo } from './sz4b.js';
import { emgMatrix, freqCalc, engArm, engCalc, stContr, stPiper, stFig3, fig3Trasee, stSecusa, stMio, stEng } from './sz4c.js';

export const SCENES = {
  cover4, motorUnit, nmjSignal, recruit, effort, contractions, emgDevice, emgTech, traces, fig36,
  fibers, nmjChain, frogPrep, twitch, thresh, superpos, tetanus, fatigueMyo,
  emgMatrix, freqCalc, engArm, engCalc, stContr, stPiper, stFig3, fig3Trasee, stSecusa, stMio, stEng,
};
