// Scenele Farmacologie LP 3 (antipsihotice, antiepileptice), pe motorul comun.
// n3.js = desenele proprii ale LP-ului; fk, fx, mini, sm, sF, sC = kitul comun al materiei (aceeași copie în toate deck-urile de Farmacologie pe niveluri).
import { cuLoc } from './fk.js';
import { cards } from './sC.js';
import { board, rx } from './sm.js';
import { ospeOff, fisa, recapT } from './sF.js';
import { paths, serot, eps, nmsdd, metab, crize, aemech, cyp, preg } from './n3.js';

// badge-urile mutate de pe text: la benzile tabelelor în dreapta (cercul din stânga ține litera subgrupei), la fișa OSPE în colțul de jos al regulii +50%
const benzi = (a) => { const sc = recapT(a), n = a.spec.sceneOpts.rows.length, bh = Math.min(118, 873 / n - 8); return { ...sc, anchors: sc.anchors.map((_, k) => [566, 12 + k * (bh + 8) + bh / 2]) }; };
const format = (a) => { const sc = ospeOff(a); return { ...sc, anchors: [sc.anchors[0], sc.anchors[1], [584, 700], sc.anchors[3]] }; };
// cuLoc = loc liber deasupra desenului, pentru etichetele din colțuri (se văd peste scenă pe telefon)
const sus = (o) => Object.fromEntries(Object.entries(o).map(([k, f]) => [k, cuLoc(f)]));
export const SCENES = { cards, board, rx, fisa, recapT: benzi, ...sus({ ospeOff: format, paths, serot, eps, nmsdd, metab, crize, aemech, cyp, preg }) };
