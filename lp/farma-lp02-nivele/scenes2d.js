// Scenele Farmacologie LP 2 (anestezice locale și generale, Parkinson, Alzheimer), pe motorul comun.
// n2.js = desenele proprii ale LP-ului; fk, fx, mini, sm, sF, sC = kitul comun al materiei (aceeași copie în toate deck-urile de Farmacologie pe niveluri).
import { cuLoc } from './fk.js';
import { cards } from './sC.js';
import { board, rx } from './sm.js';
import { ospeOff, fisa, recapT } from './sF.js';
import { spine, molec, nachan, phdiff, gabaa, redist, nigra, ldopa, alz, achsyn, nmdar } from './n2.js';

// cuLoc = loc liber deasupra desenului, pentru etichetele din colțuri (se văd peste scenă pe telefon)
const sus = (o) => Object.fromEntries(Object.entries(o).map(([k, f]) => [k, cuLoc(f)]));
export const SCENES = { cards, board, fisa, recapT, ...sus({ rx, ospeOff, spine, molec, nachan, phdiff, gabaa, redist, nigra, ldopa, alz, achsyn, nmdar }) };
