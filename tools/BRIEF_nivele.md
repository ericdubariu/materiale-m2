# Brief: deck-uri „pe niveluri”

Model funcțional: `lp/histo-lp03-nivele/` (LP întreg, pe motorul comun). Regulile de conținut și de stil rămân cele din `tools/BRIEF_deck.md`; aici e doar ce e specific nivelurilor.

Pe site nu apare nimic personal (nume, grupă, calendar) și nicio explicație despre de ce e făcut materialul așa. Textele de interfață sunt scurte și neutre.

## Ce e un nivel
- O bucată întreagă din LP, de 10–15 minute: o lamă, o clasă de medicamente, un experiment, un tip de problemă.
- Ordinea într-un nivel: slide-urile de învățat (citite normal) → o singură sarcină spusă cu voce tare → finalul (contorul și cufărul).
- Un LP = 2–6 niveluri. Slide-urile comune LP-ului (formatul examenului, noțiunile de bază) intră în primul nivel sau într-un nivel scurt „Baza”.

## Slide-urile de învățat
- Ca în orice deck: text în stânga, scena în dreapta, animație doar unde ajută, roșu pe ce dă puncte, GLOS și TERMS jos.
- Nimic ascuns și nimic de ghicit: fără întrebări înainte de text, fără text blurat, fără „ce crezi că e?”.
- Text puțin: rămâne ce se punctează și ce se repetă în surse. Ținta e sub ~100 de cuvinte pe slide.

## Sarcina de la finalul nivelului (o singură dată pe nivel)
Se spune cu voce tare, în formatul examenului materiei, apoi se bifează noțiunile una câte una (→ „am spus-o”, ↓ „n-am spus-o”; pe ecran tactil, două butoane).
- Histologie: stația pe poza reală, fără etichete: organul + colorația → ob. mic → ob. mare → DD cu o singură lamă.
- Farmacologie: fișa de barem a clasei (tip → efect → mecanism → indicație → reacții adverse) și un caz din LP cu altă formulare.
- Fiziologie: un traseu sau un calcul nou de interpretat, de același tip cu exemplul rezolvat din nivel.
- Genetică: o problemă de același tip cu exemplul rezolvat (arbore genealogic, formulă citogenetică cu risc) și 2–3 grile din testele vechi.
- Alte materii: formatul real al examenului; dacă nu e cunoscut, un script oral pe temă, marcat „presupus”.

Noțiunile de bifat vin doar din materialul oficial (fișa, baremul, secțiunea de recapitulare a LP-ului). Nu se dau puncte și nu se calculează notă: se arată câte noțiuni s-au spus și care au lipsit.

## Finalul nivelului și finalul de repriză
- După stație se văd noțiunile spuse și cele nespuse, apoi o tastă duce direct în nivelul următor. Nimic altceva între niveluri.
- „Gata pe azi” (finalul de repriză): cât ai învățat (niveluri, timp activ, zile la rând), cufărul și „De reluat data viitoare”.
- Cufărul dă realizări, nu culori: ce ai deblocat de la ultimul cufăr încoace (timp, niveluri, stații, zile, ritm, materii, repetat), plus câteva de noroc. Dacă n-ai deblocat nimic, arată cea mai apropiată. Albumul e pe pagina de cifre. Niciuna nu e despre note.
- Totul stă pe dispozitivul celui care învață, printr-un singur strat de date (`comun/date.js`). Nimic nu se trimite nicăieri.

## Tehnic
Motorul, tema, harta, stația, runda de stații, modul în doi, contorul și cufărul sunt o singură dată în `comun/` (din 22.12.2026). Deck-urile nu le copiază. Cum scrii un deck pe niveluri, câmp cu câmp: **`tools/GHID_motor_nivele.md`**. Modelul complet: `lp/histo-lp03-nivele/`. `lp/proba-nivel-histo/` a fost doar proba de format cu un singur nivel; nu porni de la el.
