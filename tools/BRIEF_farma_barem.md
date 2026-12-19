# Brief: deck-urile de Farmacologie în „forma de barem” (din 19.12.2026)

Regula vine de la Eric (19.12.2026), după comparația dintre baremele oficiale OSPE de la Modulul 1 și materialele de LP. Se aplică la TOATE deck-urile de Farmacologie de pe site-ul M2 (LP 1–6), noi și existente. Modelele gata făcute: `lp/farma-lp01-anim/` (o temă OSPE, 24 de slide-uri) și `lp/farma-lp02-anim/` (trei teme OSPE, 41 de slide-uri) — te uiți în `slides.js`. Restul regulilor (stil, motor, GLOS/TERMS, verificare, „doar ce e în LP”, „esențialul, nu toceala”) rămân cele din `BRIEF_deck.md`, `BRIEF_reguli_16dec.md` și din skill-ul `materiale-animate-site`; unde se bat cap în cap, câștigă brief-ul ăsta.

## De ce
Baremele oficiale ale celor 9 variante de la Modulul 1 (fișierul „Bareme de corectare OSPE M1 MED2 V1-V9 2026-2027.pdf”, în Downloads pe PC-ul lui Eric) arată că:
- fiecare fișă are 3 subiecte scurte (2 p + 5 p + 2 p), fiecare de regulă un caz din LP cu altă formulare (alt organ, antagonist în loc de agonist, acid în loc de bază);
- subiectul de 5 p are mereu aceeași ordine: tipul substanței (1 p) → efectul (1 p) → mecanismul în 4 pași a câte 0,5 p (2 p) → o indicație sau o consecință clinică (1 p);
- un subiect are 3–7 noțiuni scurte; nu s-au cerut calcule, rețete sau nume de medicamente;
- toate cele 27 de subiecte se rezolvă din materialul OSPE al disciplinei.
Pentru Modulul 2 forma nu e confirmată (materia cere în plus nume de medicamente, reacții adverse și comentarea unei rețete), dar deck-urile se construiesc pe această formă până apare un barem sau „Materialul sintetic pentru OSPE” al Modulului 2. Când apare, el devine sursa nr. 1 și deck-urile se aliniază la el.

## Structura unui deck
1. **Coperta**: ce temă din tematica OSPE acoperă LP-ul și ce e „bază” (în afara tematicii).
2. **Formatul OSPE**: scena `ospeOff` cu `sceneOpts.sub` = punctajul din baremele M1 și `xtra` = „forma din M2 nu e confirmată”.
3. **Baza** (ce e în LP, dar nu e temă de OSPE: sinapsa, mediatorii, fiziopatologia bolii): maximum 2–3 slide-uri, de preferat un tabel; kicker `Baza · …`; un singur roșu pe slide, pe noțiunea care ține de un mecanism.
4. **Clasele**: un slide „cine pentru ce” (clasa + indicația), nu lista ATC întreagă. Din fiecare clasă rămân numele din tematică, din cazurile LP-ului și 1–2 reprezentanți; restul numelor nu apar.
5. **Mecanismele**: câte un slide pe substanță sau clasă, animat doar dacă e proces; punctele = pașii mecanismului, scurți, cu roșu pe pas (un pas = o noțiune de barem).
6. **Reacțiile adverse**: un slide, cu 3 „de ținut minte” pe clasă în roșu și restul în text normal.
7. **Cazurile din LP**: enunțul oficial (cu cifrele lui), ce trebuie știut pentru el, apoi slide-ul „La OSPE · Cazul N” = scena `fisa` cu răspunsul pe noțiuni.
8. **Recapitularea** (kicker `Recapitulare · …`, ultimele slide-uri): Start → câte o **fișă de barem** pe fiecare substanță/clasă din tematică → „Cum poate fi întors subiectul” → Capcane → Tabel. Calendarul trimite la slide-ul „Start”.

## Fișa de barem (scena `fisa`, layout `script`)
Rândurile, mereu în ordinea asta:
- a · Ce tip e (clasa și pe ce acționează: agonist, antagonist, modulator alosteric, inhibitor de recaptare, inhibitor enzimatic, blocant de canal)
- b · Efectul
- c · Mecanismul (3–4 pași despărțiți cu „·”)
- d · Indicații (una e de ajuns; la medicamentele ilicite: utilizarea sau „neaprobat”)
- e · Reacții adverse (2–3; la intoxicații: tratamentul și antidotul)
Fiecare rând: maximum ~25 de cuvinte, fără introducere; `at` = numărul de noțiuni; `hud` = „mecanismul animat: sl. N” (calculat în cod).

## Răspunsurile-model
- 60–90 de cuvinte pe caz, nu 300–500. Un subpunct = lista noțiunilor, în ordinea în care le-ar bifa un examinator.
- Nu se pun explicații, cifre de detaliu sau variante „dacă examinatorul insistă”.
- Ce cere enunțul și nu e în LP se marchează „(presupus, nu e în LP)” și se explică într-un `xtra` scurt.

## Roșul
- Doar noțiuni de tip barem: tipul substanței, pasul de mecanism, indicația, reacția adversă-cheie, antidotul, fenomenul (toleranță, tahifilaxie, sindrom de abstinență).
- Niciodată pe enzime, cofactori, origini anatomice, coduri ATC, cifre de detaliu.
- 1–3 pe slide (tehnic 1–4); aceeași noțiune poate fi roșie pe slide-ul de mecanism, în fișă și în tabel.

## „Cum poate fi întors subiectul”
Un slide în recapitulare, scena `board`: 4–6 formulări posibile ale enunțului (descrierea mecanismului fără nume, fenomenul fără nume) și la ce duc. Răspunsul stă lângă întrebare (nu e autotest). `xtra`: „Variantele sunt făcute după felul în care au fost întoarse cazurile la Modulul 1; nu sunt subiecte oficiale.”

## Ce se taie
- Explicațiile proprii („De ce?” scris de noi), analogiile, chenarele albastre cu informații în plus.
- Listele ATC întregi, subtipurile de receptori/transportori care nu sunt ținta unui medicament din LP, enzimele de sinteză, originile anatomice, cifrele izolate (coeficienți, procente, niveluri vertebrale, doze, valori de laborator), poveștile istorice (doar ideea, într-un rând).
- Calculele: rămâne concluzia (ex. „mediul acid → mai multă formă ionizată → anestezie mai slabă”), nu aritmetica.
- Ce nu e în tematica OSPE (ex. miorelaxantele din LP 5): un slide, două, în „Baza” sau la final, fără roșu în plus.

## Legăturile cu Modulul 1
Unde un caz din M2 cere o noțiune din M1 (autoinducție, inductor + contraceptiv, toleranță, tahifilaxie, dependență, sindrom de abstinență, antagonist ca antidot, pH și ionizare, GABA-A cu Cl⁻, receptorul N2), se scrie cu cuvintele din baremele M1 și se spune într-un `xtra` de un rând că vine din M1.

## Verificare
La fel ca la orice deck (`check_deck.py` + un verificator independent). Verificatorul primește în plus baremele M1 și tematica OSPE și verifică: fișele și răspunsurile-model nu contrazic slide-urile de bază; nimic din tematică nu a dispărut; roșul e doar pe noțiuni de barem.

## Raport către Eric
Slide-uri înainte → după, cuvinte de conținut înainte → după (%), roșu înainte → după, numerotarea nouă a secțiunii de recapitulare (pentru calendar).

## Practic (învățat la LP 1 și LP 2)
- `sF.js` se copiază din `lp/farma-lp01-anim/` (acolo `ospeOff` primește punctajul prin `sceneOpts.sub` și `np`). GLOS și TERMS se păstrează din deck-ul vechi; abrevierile nefolosite nu strică.
- Scena `fisa`: `sub` poate avea două rânduri (`\n`); acolo intră datele cazului (vârstă, valori), ca să nu mai fie nevoie de un slide separat de enunț la cazurile scurte. Etichetele `tm` din stânga sunt scurte (sub ~20 de caractere), altfel se suprapun peste text.
- La un LP cu mai multe teme OSPE, fișele de barem pot fi comparative (ex. „tiopentalul și midazolamul”, „donepezilul și memantina”), cu rânduri numite după ce conțin, nu neapărat a–e standard. Ținta: cel mult 7–8 fișe pe LP.
- Scenele animate au un număr fix de pași: păstrezi numărul de puncte al slide-ului vechi și aliniezi fiecare punct la pasul lui din `spec`.
- Etichetele desenate în scene (`n1.js`, `n2.js`, `n3.js`) pot conține explicații sau cifre care nu mai sunt în text: le cauți cu grep și le aliniezi la textul nou.
- Un lanț de 5 panouri cu săgeți (`board` + `arrows`) se pune pe o singură coloană, cu poziții explicite (`x, y, w, h2`) și minimum 30 px între panouri; pe 3 coloane săgeata dintre rânduri traversează toată tabla. Model: „Cazul 3 · MPTP” din LP 2.
- Verificatorul de la LP 2 a prins: titluri care spun altceva decât mecanismul („scad acetilcolina” în loc de „reduc hiperactivitatea colinergică”), numărul de noțiuni (`at`, `n`) nepotrivit cu textul, nume din tematică fără loc în fișe (cocaina, procaina), o indicație pierdută la scurtare. Le verifici singur înainte să-l pornești.
- Ce s-a măsurat: LP 1 de la 34 la 24 de slide-uri și −41% text; LP 2 de la 48 la 41 de slide-uri și −54% text. Numărul de slide-uri scade puțin când LP-ul are multe substanțe în tematică; textul scade mult.
- Sursele oficiale (PDF + text extras) sunt și în repo-ul privat `ericdubariu/umfst-surse-anul2`, în `surse_suplimentare/Farmacologie/M2_2026-2027/`. Nu se copiază în repo-ul public.
