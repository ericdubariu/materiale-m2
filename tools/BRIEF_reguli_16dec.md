# Brief: deck-urile M2 aduse la regulile lui Eric din 16.12.2026

Regulile vin de la Eric (16.12.2026) și se aplică pe TOATE deck-urile de pe site-ul M2. Restul regulilor (stil, roșu, GLOS/TERMS, motorul nu se modifică, ș/ț, verificare) sunt în `tools/BRIEF_deck.md`, `tools/BRIEF_comparare_oficial.md` și skill-urile `materiale-animate-site` + `umfst-materiale`. Unde acelea vorbesc de „chenarul albastru pentru explicații în plus”, câștigă brief-ul ăsta.

## Regula 1 · Doar ce e în LP
- Materia din deck = DOAR ce e în materialele oficiale ale disciplinei (prezentarea de LP + materialul suport/caietul/îndrumătorul din tematică). Fără informații în plus „pentru o înțelegere mai bună”: mecanisme detaliate, context, analogii, nume sau valori din manual/internet, termenii EN/LA care nu apar în LP, sfaturi „din poze”, „(manual)”.
- Chenarul albastru (`xtra`, eticheta e acum „De știut”) rămâne DOAR pentru: (a) ceva din material pare greșit, (b) două surse oficiale se contrazic, (c) o presupunere pe care Eric trebuie s-o știe (ex. format de examen neconfirmat, lamă/temă presupusă), (d) notele de folosire de la începutul secțiunii de recapitulare. 1–2 fraze, fără roșu. Restul `xtra`-urilor se șterg.
- `why` („De ce?”), `say`, `warn`, punctele: rămân doar dacă explicația/faptul e în LP. O explicație proprie (inclusiv „De ce?” scris de noi, care nu e în sursă) se taie, nu se mută în `xtra`. Dacă un `why` rămâne gol, îl scoți; slide-ul rămâne valid fără el.
- Verifici pe sursă: pentru fiecare `why`/`xtra`/punct suspect cauți ideea în textul sursei (grep pe cuvinte-cheie). Nu tai ce e în sursă doar pentru că sună a explicație.

## Regula 2 · Esențialul, nu toceala
- Deck-ul prezintă clar tema și LP-ul, dar fără detalii greu de învățat care foarte probabil nu pică. Mai puțin, dar reținut, bate mai mult și uitat.
- Rămâne ÎNTREG: tot ce e în tematica OSPE (secțiunea din skill-ul `materiale-animate-site`), noțiunile din bareme/fișe, cazurile clinice din LP cu răspunsurile-model, ce se repetă între LP-uri și cursuri, capcanele clasice, ce are relevanță clinică.
- Se taie: liste lungi (păstrezi 1–2 reprezentanți pe clasă, cei din tematică/barem/cazuri), subtipuri numerotate de transportori/enzime/receptori care nu contează (păstrezi receptorii care se repetă și au ținte de medicamente), liste lungi de origini/proiecții anatomice (păstrezi 1–2 cheie), cofactori și intermediari secundari, cifre izolate fără miză.
- La dubiu: păstrezi dacă e în tematică/barem/caz sau se repetă în surse; altfel tai. Dubiile reale le treci în raport.
- Roșul (`!!`) rămâne pe ce dă puncte; după tăieri, 1–4 pe slide.

## Mecanica
- Lucrezi DOAR în `lp/<id>/` (de regulă doar `slides.js`). Nu faci commit/push, nu atingi `decks.json`, `index.html`, motorul sau alte deck-uri.
- De preferat: NU ștergi slide-uri întregi și nu le reordonezi (calendarul și secțiunile de recap trimit la numere de slide). Dacă un slide chiar rămâne gol și îl scoți, actualizezi trimiterile interne (recap, hărți, `xtra` de folosire) și raportezi numerotarea nouă (ce slide vechi → ce slide nou).
- Scena din dreapta: dacă tai un punct, verifici că scena nu are badge/etichetă legată de el (punctele aprind badge-uri în ordine). Dacă scena are mai multe badge-uri decât puncte, fie păstrezi punctul (scurtat), fie ajustezi `sceneOpts` (nu codul scenei). Cel mai sigur: scurtezi conținutul punctelor, nu le scoți.
- Abrevierile rămase fără folosire în GLOS pot rămâne.

## Verificare
1. `cd /home/claude/materiale-m2 && python3 tools/check_deck.py lp/<id> --src <sursa.txt>` → repari tot ce raportează (consolă, text tăiat, roșu 1–4, marcaje, ș/ț, abrevieri lipsă). „Cifre din sursă care lipsesc” sunt de așteptat după tăieri intenționate; verifici doar că n-ai tăiat ceva din tematică/caz/barem.
2. Pe slide-urile atinse: `--only <lista> --sheet /tmp/<id>_sheet.png` și te uiți la foaie (Read pe PNG): nimic tăiat/suprapus, badge-uri potrivite cu punctele.
3. La final o rulare completă fără `--only` (scrie `data.json`). Ștergi `lp/<id>/_frames`.

## Raport (scurt, în română)
- Pe tipuri, nu rând cu rând: ce ai tăiat (ex. „subtipurile de transportori, originile anatomice secundare, 9 «De ce?» proprii, EN/LA”), câte `xtra` au rămas și ce sunt.
- Slide-urile: număr final; dacă s-a schimbat numerotarea, maparea veche → nouă.
- Dubii: detaliile unde nu ești sigur dacă pică (câte un rând).
