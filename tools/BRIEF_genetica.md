# Brief: deck-urile animate de Genetică (Modulul 2)

Completează `tools/BRIEF_deck.md` (regulile comune) și skill-ul `materiale-animate-site`. Site: https://ericdubariu.github.io/materiale-m2/ (Modulul 2 nu se mai publică pe materiale-animate). Modele: `lp/genetica-lp01-anim/` și `lp/genetica-lp02-anim/`.

## Sursele (în repo-ul PRIVAT `ericdubariu/umfst-surse-anul2`, folderul `surse_suplimentare/Genetica/`)
- `git clone --depth 1 --filter=blob:none --sparse https://github.com/ericdubariu/umfst-surse-anul2 <dir>`, apoi `git -C <dir> sparse-checkout add surse_suplimentare/Genetica`. Sursele NU se copiază în repo-ul public.
- Cartea 1 = Pașcanu, Csép, Mureșan, „Aplicații practice în genetica umană” (`Carte_LP_OCR.txt`; o pagină PDF = 2 pagini de carte).
- Cartea 2 = caietul Csép et al., „Genetică medicală pentru studenți – lucrări practice”, 2021 (`caiet_2021_OCR/pag_NN.txt`, pagina = pagina caietului).
- `README_caiet.md` = capitolele caietului și tematica; `teste/teste_genetica.md` = testele vechi și Test 1 (V1/V2, 2.12.2026); `notite_Theo/` = ce a învățat un coleg.
- Materia = DOAR paginile din tematica oficială; ce e din alte pagini merge în `xtra` („cartea 1, pag. …, nu e în tematică”).

## Tematica și deck-urile
| LP | Tematica | id |
|---|---|---|
| 1 | cartea 1 pag. 7–10, 15–18, 31–32 + caiet 3–16 | `genetica-lp01-anim` (36 sl.) |
| 2 | cartea 1 pag. 33, 39–40 + caiet 17–32 | `genetica-lp02-anim` (24 sl.) |
| 3 | caiet 33–42 (Mutațiile de număr) + cartea 1 cap. IV–V | `genetica-lp03-anim` (30 sl.) |
| 4 | PRESUPUS: caiet 43–50 (Anomalii structurale) + cartea 1 cap. VI pag. 58–78, de confirmat după LP 4 (15.12) | `genetica-lp04-anim` (29 sl.) |
| 5 | presupus: capitolul următor din caiet (Tehnici de diagnostic molecular p52, eventual Arborele genealogic p60) | `genetica-lp05-anim` (23 sl., făcut 9.12 pe capitolul presupus: caiet 52–58 + cartea 1 pag. 130–144) |
| 6 | presupus: ce rămâne (Ereditatea monogenică p64, ABO și Rh p74 …) | `genetica-lp06-anim` (27 sl., făcut 9.12 pe capitolul presupus: caiet 59–78 arbore + ereditate + ABO/Rh, cartea 1 cap. IX–X) |
| recap | LP 1–6 pentru oral | `genetica-recap-anim` (16 sl.; trimite la slide-urile deck-urilor: dacă se schimbă numerotarea unui deck, se actualizează) |

## Cum se dă
- Test-surpriză la începutul LP-ului: foaie tipărită, 9 grile, 4 variante (A–D), 1–2 corecte, ~10 min, totul sau nimic, V1/V2.
- Examenul final de LP e oral.

## Structura fiecărui deck
1. Coperta. 2. Harta (scena `guide2`). 3. „Așa arată testul” (scena `testFmt`) + 4. capcanele din grile (tabel). 5–10. „Test-surpriză · baza”. Apoi tot LP-ul, pe părți, cu „La oral spui așa”. La final: Capcane + Recapitulare. Fără autoteste. Eric vrea materia „nu prea în detaliu”: tot ce e în pagini, scurt.

## Motorul și kitul
- `sF.js` (din LP 4): cromozomi „pe segmente” cu litere ca schemele din caiet (`TILES` + scena `tiles`), scene animate prin morfare între stări (`delAnim`, `ringAnim`, `invAnim`, `isoAnim`, `rcpAnim`, `robAnim`), `pwas` (Prader-Willi / Angelman), `rob1421`, `brkTab`, `cover4`.
- `gk.js` (cromozomi, celule, fus), `sA.js` (anatomia cromozomului, tipuri, cariotip), `sD.js` (scenele din 06.12: `guide2`, `testFmt`, `fragile`, `criteria`, `bandGen`, `cytoMap`, `prep`, `gband`, `lists`, `fish`, `cgh`, `groups`, `bandTypes`, `kflow`, `cover2`, `recap2`). `sD.js` e identic în LP 1 și LP 2: o schimbare se copiază în ambele.
- Verificare: `python3 tools/check_deck.py lp/<id> --src <sursa.txt> [--sheet out.png] [--only 3,4]`.
