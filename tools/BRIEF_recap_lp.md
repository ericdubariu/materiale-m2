# Secțiunea de recapitulare de la finalul fiecărui LP (Modulul 2, din 10.12.2026)

Eric învață singur din ea în zilele de recap din calendar, fără să mai treacă prin tot LP-ul. Calendarul trimite direct la primul ei slide. Formatul e același la toate materiile; se schimbă doar ce e pe slide-urile din mijloc. Model: `lp/histo-lp01-anim/` (sfârșitul lui `slides.js` + `rec.js`).

## Reguli comune
- **Poziția:** ultimele slide-uri ale deck-ului. La Histo, conspectul pentru caiet rămâne ultimul slide și face parte din secțiune.
- **Kicker:** toate slide-urile secțiunii încep cu `Recapitulare · …` (în `data.json` apare `RECAPITULARE · …`; așa găsesc calendarul și uneltele începutul secțiunii).
- **Primul slide = „Start”:** kick `Recapitulare · LP N · Start`, titlul „Recapitularea LP N: …”, `hud` = `secțiunea de recapitulare · sl. X–Y` (calculat în cod, nu scris de mână), punctele = ordinea de punctaj a examenului materiei, `xtra` = cum o folosești (~durata), unde te întorci dacă te încurci (numerele slide-urilor, calculate în cod), ce e la final.
- **Fără fapte noi:** totul se condensează din slide-urile deja verificate ale deck-ului (puncte, scripturi, DD, tabele). Roșu 1–4 pe slide, pe cuvintele de punctaj. `anim: false`; scenele se refolosesc (poze reale, desenele deck-ului).
- **Fără autotest:** nimic ascuns, nicio întrebare fără răspuns lângă ea.
- **Lungime:** ~4–8 slide-uri; ~5 min pe slide (citești + spui cu voce tare).
- Slide-urile se adaugă la sfârșitul lui `slides.js` cu `SLIDES.splice(...)`, iar trimiterile la slide-uri („scriptul complet: sl. 9”) se calculează după splice, ca să rămână corecte dacă deck-ul se schimbă.

## Ce e în mijloc, pe materii
- **Histologie (OSPE):** câte un slide „Stația pe scurt: <lama>” pe fiecare lamă, scena `recLama` (copiezi `rec.js` din `lp/histo-lp01-anim/` și îl imporți în `scenes2d.js`). Pozele și cercurile se iau prin cod din slide-urile atlas (helperii `AT`, `ph`, `stat` din `histo-lp01-anim/slides.js`). Punctele, în ordinea fișei: Lama + colorația → Ob. mic → Ob. mare (un punct pentru fiecare poză de ob. mare) → DD cu o singură lamă (1 asemănare + 3 diferențe). Camera trece pe poza punctului; la recunoaștere poza e fără cercuri. `hud` = `scriptul complet: sl. N`. După lame: tabelul „Toate lamele + capcane” (kick `Recapitulare · Toate lamele + capcane`), apoi conspectul.
- **Farmacologie (OSPE):** câte un slide „Pe scurt: <tema>” pe fiecare temă din tematica OSPE acoperită de LP: noțiunile din barem în ordinea răspunsului-model (roșu pe ele), scena = desenul static al mecanismului din deck, `hud` = `răspunsul-model: sl. N`. La final: capcanele + tabelul de recapitulare.
- **Fiziologie (OSPE):** câte un slide pe temă din tematica OSPE: boala → proba → ce iese anormal și de ce, cu traseul/desenul din deck (static), `hud` = trimiterea la slide-ul complet. La final: capcanele + tabelul.
- **Genetică (test-surpriză + oral):** cele 2 slide-uri ale LP-ului din `genetica-recap-anim` (subiectele de oral și ce spui, cu trimiteri la slide-uri), apoi „Capcane” și „Recapitulare · tot LP-ul pe o pagină”. În `xtra`: înainte de un test-surpriză, și slide-urile „Test-surpriză · baza”.
- **Alte materii (Fiziopat, Anatopat):** aceeași structură; în mijloc, câte un slide pe subiectul de examen, în ordinea de punctaj a examenului lor.

## Calendarul
Zilele de recap primesc linkul direct la slide-ul „Start”: `https://ericdubariu.github.io/materiale-m2/lp/<id>/index.html#s<X>` (motorul deschide slide-ul X din hash), plus „Recapitularea LP N (sl. X–Y, ~M min)”. Durata = slide-urile secțiunii × ~5 min (a doua trecere prin același recap ≈ 0,7×).
