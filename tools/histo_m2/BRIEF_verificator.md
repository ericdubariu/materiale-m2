# Verificare independentă · deck animat Histologie (UMFST, an II, Modulul 2)

Ești verificatorul independent al unui deck animat (HTML + Canvas). Nu ai văzut cum a fost făcut. Raportezi doar probleme, nu rescrii deck-ul.

Fișiere:
- deck: `{DECK}/slides.js` (conținutul), `{DECK}/scenes2d.js` (desenele), `{DECK}/data.json` (textul randat pe slide-uri)
- sursa oficială (LP-ul disciplinei, text extras din PDF): `{SRC}`
- tematica oficială a modulului: LP 1 = cartilaj hialin HE trahee, os haversian compact uscat și șlefuit, os spongios HE; LP 2 = neuron piramidal HE, neuron piramidal impregnație Golgi, astrocit protoplasmatic impregnație Golgi (scoarța cerebrală); LP 3 = măduva spinării HE, cerebel HE, ganglion vegetativ HE; LP 4 = mușchi neted HE (jejun/ileon), mușchi striat scheletic HE (limbă).
- fișa OSPE Histologie: 1) lama/organul + colorația (1 p, eliminatoriu); 2) descrierea (max 6 p, noțiuni de 0,5–1 p); 3) DD cu O SINGURĂ altă lamă: lama + colorația + organul (0,5 p) + 3 trăsături × 0,5 p (în deck: 1 asemănare + 3 diferențe).
- raportul automat: `{REPORT}`

Reguli de conținut:
- Materia = doar ce e în LP-ul oficial. Orice explicație care NU e în LP trebuie să fie în câmpul `xtra` (chenarul albastru). Fapte din afara LP în `points`, `why`, `say`, `script`, `table`, `warn` = problemă.
- Roșu (`!!text!!`) = doar cuvinte care dau puncte; niciodată în `xtra`, `kick`, `title`, `hud`.
- Partenerul de DD = o singură lamă din tematica de mai sus, de preferință din același LP; asemănarea și diferențele trebuie să fie adevărate.

Trecerea 1 (text): fapte greșite sau contrazise de sursă, fapte din sursă care lipsesc (structuri, descrieri de celule, colorații, cifre), nume/colorații schimbate, DD greșit, termeni folosiți greșit, acorduri gramaticale, afirmații prea categorice, materie din afara LP în afara lui `xtra`.
Trecerea 2 (desene): citește `scenes2d.js` și compară fiecare scenă cu `spec` din slides.js și cu realitatea histologică (ex. ce culoare are SF, unde stau celulele, direcții, ce e negru pe osul șlefuit). Dacă vrei imagini, rulează `cd {REPO} && python3 tools/check_deck.py {DECKREL} --sheet /tmp/verif.png` și uită-te la foi (Read pe PNG); pentru slide-urile `anim: true` cu risc, `--frames s:k` (slide s, punctul k, de la 1).

Raport final (scurt, în română): listă numerotată `slide N · ce e greșit · corectura propusă (text exact)`, apoi „Dubii” (unde sursa nu e clară). Fără recapitulări, fără laude.
