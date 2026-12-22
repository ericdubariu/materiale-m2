// Scenele Farmacologie LP 1 (neurotransmițători, stimulante centrale), pe motorul comun.
// n1.js = desenele proprii ale LP-ului; fk, fx, mini, sm, sF, sC = kitul comun al materiei (aceeași copie în toate deck-urile de Farmacologie pe niveluri).
import { cuLoc } from './fk.js';
import { cards } from './sC.js';
import { board, rx, vm } from './sm.js';
import { ospeOff, fisa, recapT } from './sF.js';
import { viata, amph, coca, caf } from './n1.js';

// badge-urile mutate de pe text: la benzile tabelelor în dreapta, la fișa OSPE în colțul de jos al regulii +50%
const benzi = (a) => { const sc = recapT(a), n = a.spec.sceneOpts.rows.length, bh = Math.min(118, 873 / n - 8); return { ...sc, anchors: sc.anchors.map((_, k) => [566, 12 + k * (bh + 8) + bh / 2]) }; };
const format = (a) => { const sc = ospeOff(a); return { ...sc, anchors: [sc.anchors[0], sc.anchors[1], [584, 700], sc.anchors[3]] }; };
// cuLoc = loc liber deasupra desenului, pentru etichetele din colțuri (se văd peste scenă pe telefon)
const sus = (o) => Object.fromEntries(Object.entries(o).map(([k, f]) => [k, cuLoc(f)]));
export const SCENES = { cards, board, fisa, recapT: benzi, ...sus({ rx, ospeOff: format, viata, vm, amph, coca, caf }) };
