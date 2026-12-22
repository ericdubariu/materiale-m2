# Brief: deck-uri „pe niveluri”

Model funcțional (un singur nivel): `lp/proba-nivel-histo/`. Regulile de conținut și de stil rămân cele din `tools/BRIEF_deck.md`; aici e doar ce e specific nivelurilor.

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

## Finalul nivelului
- Contorul: stații spuse în total, azi, zile la rând. Numără stațiile spuse, nu rezultatul.
- Cufărul: se deschide o dată după o stație spusă și dă o culoare la întâmplare pentru niveluri (comun, rar, epic, legendar).
- „De reluat data viitoare”: noțiunile nespuse.
- Totul stă în `localStorage` (cheia `nv.v1`), pe dispozitivul celui care învață. Nimic nu se trimite nicăieri.

## Tehnic (cum e făcut modelul)
- `slides_base.js` = slide-urile LP-ului; `slides.js` alege slide-urile nivelului și adaugă slide-ul de stație (`station: { items: [[grup, noțiune, notă?], …] }`, `extraText` cu abrevierile folosite) și slide-ul final (`finish: true`, scena `nvChest`).
- `nivel.js` = stația, contorul, cufărul. `nvscenes.js` = scenele `nvPath` (traseul) și `nvChest`.
- Motorul are 5 cârlige față de cel obișnuit: importul `NV`/`NVSCENES`, `NV.show` după `buildOverlay`, `NV.step` la începutul lui `step`, `NV.active` în `setActive`, `NV.key` în `keydown`, `NV.init` la pornire. Nivelul pornește mereu de la primul slide.
- Verificare: `python3 tools/check_deck.py lp/<id> --fast` (slide-urile de stație și final n-au roșu: e normal) și o trecere cap-coadă în browser, pe PC și pe ecran de telefon.

## Ce nu e construit încă (se face la prima conversie a unui LP întreg)
- Harta nivelurilor: primul ecran al LP-ului arată toate nivelurile, care sunt făcute și când, și lasă alegerea nivelului.
- Mai multe niveluri într-un deck, cu link direct la fiecare (`#n2`) și cu intervalele de slide-uri în `data.json` (`levels: [{id, titlu, de la, până la, minute}]`), ca să poată fi citite din afară.
- Runda de stații: doar stațiile nivelurilor unui LP (sau ale mai multor LP-uri), una după alta, amestecate; după fiecare se văd noțiunile nespuse și linkul la slide-urile lor. Ține loc de secțiunea de recapitulare citită.
- Modul în doi: același nivel, unul spune stația, celălalt bifează noțiunile.
