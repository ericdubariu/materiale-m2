# Predare: deck-urile animate de Histologie, Modulul 2 (LP 3 și LP 4)

Pentru sesiunile programate care fac Histo LP 3 și LP 4 pe site-ul https://ericdubariu.github.io/materiale-m2/ (repo `ericdubariu/materiale-m2`). LP 1 și LP 2 sunt deja făcute, verificate și publicate. **Modelul de urmat e `lp/histo-lp01-anim/` (și `lp/histo-lp02-anim/`)**: copiezi structura, stilul, tipurile de slide-uri și uneltele.

Încarci skill-urile `umfst-materiale`, `materiale-animate-site` și `calendar-studiu` (+ `chrome-browser` dacă intri pe Teams). Regulile lor se aplică integral. Aici sunt doar deciziile deja luate și pașii concreți.

## Ce s-a decis deja (nu mai întreba)

- Eric a spus (08.12): **nu-l mai întreba când nu știi**. Cauți întâi în fișa disciplinei / LP-ul oficial, WhatsApp (doar citit), Teams, Drive, Calendar, chat-urile vechi. Apoi decizi singur ce e rezonabil și îi spui în raport ce ai ales.
- Sursele oficiale M2 sunt pe Teams („Histologie - MGLR an 2 (2026-2027)” → Class Materials → `Modul 2_Neurostiinte și miscare/LP/`). Pe PC-ul lui Eric sunt descărcate în Downloads (căile exacte sunt în promptul sesiunii); se iau cu `device_stage_files`, iar dacă PC-ul nu răspunde, de pe SharePoint `umftgm.sharepoint.com/sites/Histologie-MGLRan2` → Class Materials (prin Chrome). Fișierele oficiale NU intră în repo-ul public, doar pozele extrase folosite în deck (ca la LP 1–2).
- **Tematica oficială (lamele):**
  - LP 3 = **măduva spinării HE**, **cerebel HE**, **ganglion vegetativ HE** (Sistemul nervos).
  - LP 4 = **țesut muscular neted HE** (PDF-ul spune jejun; tematica spune ileon; în LP apare și vezica urinară de broască etalată) și **țesut muscular striat scheletic HE, limbă** (în LP apar și imagini în Masson-Goldner și hematoxilină ferică).
- **Nu intră:** mușchiul cardiac (nu e în tematica M2) și materia de curs (degenerarea / regenerarea fibrelor nervoase etc.). Aspectele extra din LP (broască, Masson-Goldner, HF) se pun scurt, pentru că sunt în LP.
- **DD:** o singură lamă, din cele 10 lame M2, de preferință din același LP. LP 3: măduva ↔ cerebel (unde e cenușia și unde e albă), ganglionul ↔ măduva. LP 4: neted ↔ striat.
- **Conspectul pentru caiet:** ultimul slide al deck-ului (scena `atlas` cu `img: 'conspect'`, `W: 1240, H: 1754, marks: []`) + PDF de printat în folderul deck-ului (`Histo_LP0N_Conspect.pdf`). Textul are sub ~100 de cuvinte, în propoziții (nu bullet-uri). Dedesubt, fiecare lamă e desenată simplu, cu legendă numerotată și linii spre numere, pe fundal alb, colorată ca în îndrumător, fără celule repetate inutil. Model: `tools/histo_m2/conspect_lp1.html` și `conspect_lp2.html`. Le randezi cu `python3 tools/histo_m2/render_conspect.py <html> <deck>/img/conspect.jpg <deck>/Histo_LP0N_Conspect.pdf`.
  - Pe 23.11 a existat un conspect PDF pentru LP 2–4 (Histo_Modul2_Conspect_LP2-LP4.pdf, trimis pe WhatsApp în „grupele 15-16” / „mini g16”), făcut din îndrumătorul Borda. Poți să-l refolosești ca idee, dar desenele trebuie să corespundă LP-ului oficial M2.
  - LP 3 din 23.11: măduva (cu zoom pe canalul ependimar), cerebel cu 3 celule Purkinje, ganglion. LP 4: neted, plus striat cu o fibră pe lung și una transversal.
- **Fișa OSPE Histo** (rămâne cea din M1; pentru M2 nu a apărut alta): 1) lama/organul + colorația, 1 p, eliminatoriu; 2) descrierea, max 6 p; 3) DD = lama + colorația + organul 0,5 p + 3 trăsături × 0,5 p; bonus până la 0,5 p. În deck: 1 asemănare + 3 diferențe. Scriptul OSPE are 2–3 minute, în ordinea recunoaștere → ob. mic → ob. mare → DD → concluzie. În `tx` nu scrii „(lama N)”: la examen nu se spune.
- Data și locul OSPE-ului lui Eric: în promptul sesiunii.

## Pașii pentru fiecare LP

1. `add_repo` ericdubariu/materiale-m2 (push) + clone. `git pull --rebase origin main` înainte de orice commit. Pe același repo lucrează în paralel și alte chat-uri (Genetică, Farma, Fizio): atingi DOAR `lp/histo-lp0N-anim/` și rândul tău din `decks.json`. La conflict păstrezi rândurile tuturor.
2. Sursa: textul cu `pdftotext -layout`. Pozele le extragi cu `pdfimages -j -p` (sunt curate, fără etichete). Poziția fiecărei poze pe pagină o iei cu `pymupdf` (`page.get_image_rects`) și randezi paginile adnotate la 80 dpi. Coordonatele cercurilor le calculezi din săgețile/etichetele disciplinei (vezi `tools/histo_m2/marks_lp1.py`: imagine în pixeli = (punct pe pagină − colțul imaginii) × scară). Nu încercui nimic nesigur.
3. Folderul nou: copiezi `engine.js`, `kit2d.js`, `atlas.js`, `index.html` din `lp/histo-lp01-anim/` (schimbi doar `<title>`). Scrii `slides.js` + `scenes2d.js` după modelul LP 1–2. Ordinea e aceeași: copertă → noțiuni de bază → formatul OSPE → pentru fiecare lamă (ob. mic → ob. mare → „De ce?” animat doar unde ajută → DD → script → 2–3 slide-uri atlas cu poza reală) → recapitulare + capcane → conspect. Insets `z_<img>_<k>.jpg` (decupaje din poze în jurul cercurilor, max 520×400) pe punctele scenelor desenate.
4. Animații (`anim: true`, cu `spec` scris înainte de cod) doar unde mișcarea explică ceva. Exemple bune:
   - LP 3: secțiunea transversală prin măduvă (cenușia în H în interior vs. cerebelul cu cenușia afară); fibra mielinică (axon central + teaca de mielină dizolvată → inel gol).
   - LP 4: fibra netedă (fusiformă) tăiată longitudinal vs. transversal în cele două straturi (circular intern = tăiat longitudinal, longitudinal extern = tăiat transversal); striat = discuri clare / întunecate + nuclei periferici.
5. `python3 tools/check_deck.py lp/<id> --src <sursa.txt> --sheet /tmp/x.png`: repari tot ce raportează și te uiți la foi. Apoi **un singur verificator independent** (subagent, model opus) cu `tools/histo_m2/BRIEF_verificator.md` (înlocuiești {DECK}, {SRC}, {REPORT}, {REPO}, {DECKREL}). Aplici corecturile justificate, apoi rulezi `check_deck` pe slide-urile atinse și o rulare completă finală (scrie `data.json`). Ștergi `_frames/`.
6. Publicare: rândul în `decks.json` (`subj: "histo"`, `tip: "lp"`, `modul: 2`, `ord`: LP 3 = 30, LP 4 = 40; titlul pentru colegi, fără date personale; `added`/`updated` = azi). `git add` doar folderul tău + `decks.json`, commit în română, apoi `git pull --rebase origin main` și `git push origin main`. După ~2 min verifici live că se deschide.
7. Calendarul (skill `calendar-studiu`): **doar** completezi linkul direct, intervalul de slide-uri și durata măsurată (deck animat Histo ≈ 3 min/slide; a doua trecere ≈ 0,7×) în zilele care folosesc deck-ul. Nu muți nimic. Dacă durata măsurată diferă mult de cea din calendar, scrii asta în raport.
   - LP 3: ziua de învățat = **luni 14.12** (all-day `m9af6afb7hs70jm7oftlh323m4`, bloc `3a2080041c3rrtm1go097v0blc`).
   - LP 4: **marți 15.12** (all-day `4gbhimggifgng7to4dbm0bshj8`, bloc `qvoi70ihsuplgnb8idfte1ecog`).
   - **Sesiunea LP 4** completează și **toate zilele de recapitulare Histo de după** (19.12, 23.12, 29.12, 04.01, 06.01, 08.01, 11.01, 23–26.01), cu linkurile tuturor celor 4 deck-uri. Pentru recapitulare dai intervalele scripturilor + recapitularea + atlasurile, nu tot deck-ul (vezi LP 1: scripturile sl. 9, 17, 24 · recap sl. 28 · atlas 10–12, 18–19, 25–27; LP 2: scripturile sl. 8, 15, 23 · recap sl. 27 · atlas 9–10, 16–18, 24–26). Linkurile: `https://ericdubariu.github.io/materiale-m2/lp/histo-lp0N-anim/index.html`.
   - Formatul descrierilor e identic cu ce există (vezi 11.12). Folosești `notificationLevel: NONE` și adaugi la final „Actualizat dd.mm: …”.
8. Raport către Eric, scurt (prin SendUserMessage, el citește pe telefon): ce e nou pe site, câte slide-uri (câte animate), ce a corectat verificarea, ce ai schimbat în calendar. Îi trimiți și PDF-ul de conspect (SendUserFile). Nu-i recapitula pașii.

## Stilul (pe scurt; detaliile sunt în skill-uri)

- Text în stânga, scena în dreapta. Cartoon cu contur gros, Canvas 2D. Fără imagini generate.
- `!!roșu!!` = 1–4 pe slide, doar ce dă puncte, doar în stânga. Niciodată în `xtra`, `kick`, `title`, `hud`.
- Orice nu e în LP-ul oficial merge în `xtra` (chenarul albastru): EN/LA, mecanisme din manual, observații din poze.
- Jos: GLOS (toate abrevierile) + TERMS (doar termenii grei).
- ș/ț cu virgulă. Ton: persoana a II-a, scurt, fără emoji.
