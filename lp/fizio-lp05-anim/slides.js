// Conținutul Fiziologie LP 5 (Modulul 2): electroencefalografia, pe niveluri.
// Sursa: materialul oficial de LP al disciplinei, „Electroencefalografia” (ediția 2026, 18 pagini).
// Stațiile: itemii de EEG din baremele OSPE ale anului trecut, unde există; restul după textul LP-ului (marcat „presupus”).
// Temele OSPE acoperite: 7 (epilepsia focală vs generalizată) și 8 (conștiența, moartea cerebrală, somnul, hiperventilația).
// Fișierul nu depinde de motor. Aceeași formă ca la conversia Fiziologie LP 3:
//   lvl: nivelul slide-ului; id: numele stabil al slide-ului;
//   station: { items: [[întrebarea, noțiunea, notă, id-ul slide-ului de recitit]], src, presupus } pe ultimul slide al nivelului;
//   întrebările stației stau în `points`, ca să se vadă cu orice motor;
//   la final, DECK și NIVELE în forma motorului comun (tools/GHID_motor_nivele.md): stația fiecărui nivel se face din slide-ul lui de stație.

export const GLOS = [
  ['EEG', 'electroencefalografia / electroencefalograma'], ['LP', 'lucrarea practică'], ['OSPE', 'examen practic obiectiv structurat (EN: objective structured practical examination)'],
  ['LCR', 'lichidul cefalorahidian'], ['PPSE', 'potențialul postsinaptic excitator'], ['PPSI', 'potențialul postsinaptic inhibitor'],
  ['Hz', 'herți (cicluri pe secundă)'], ['µV', 'microvolți (milionimi de volt)'], ['µm', 'micrometri'], ['s', 'secunde'],
  ['NREM', 'somnul fără mișcări rapide ale ochilor (EN: non-rapid eye movement)'], ['REM', 'somnul cu mișcări rapide ale ochilor (EN: rapid eye movements)'],
  ['N1', 'stadiul 1 al somnului NREM'], ['N2', 'stadiul 2 al somnului NREM'], ['N3', 'stadiul 3 al somnului NREM (somnul profund)'],
  ['ILAE', 'Liga Internațională împotriva Epilepsiei (EN: International League Against Epilepsy)'],
  ['BIOPAC', 'sistemul de achiziție de date folosit la LP'], ['MP36/35', 'unitatea de achiziție BIOPAC'], ['SS2L', 'cablul BIOPAC cu electrozi'], ['CH', 'canal (EN: channel)'],
  ['RMS', 'valoarea efectivă, rădăcina pătrată a mediei pătratelor (EN: root mean square)'], ['Stddev', 'abaterea standard (EN: standard deviation)'],
  ['Fp', 'prefrontal'],
];
export const TERMS = [
  ['sink', 'sink', 'zona prin care curentul intră din extracelular în neuron (EN: sink)'],
  ['source', 'source', 'zona prin care curentul iese din neuron în extracelular (EN: source)'],
  ['dipol', 'dipolul', 'două regiuni apropiate cu sarcini de semn opus, una negativă și una pozitivă'],
  ['conducție de volum', 'conducția de volum', 'răspândirea câmpului electric prin țesuturile conductoare din jur'],
  ['decremental', 'decremental', 'care scade pe măsură ce se îndepărtează de locul unde a apărut'],
  ['fus', 'fusul', 'grup scurt de unde a căror amplitudine crește și apoi scade'],
  ['complex K', 'complexul K', 'undă bifazică de amplitudine mare, din stadiul N2'],
  ['desincronizat', 'traseu desincronizat', 'traseu cu voltaj scăzut și frecvență mare'],
  ['izoelectric', 'traseu izoelectric', 'traseu plat, fără activitate'],
  ['nazion', 'nazionul', 'rădăcina nasului'], ['inion', 'inionul', 'protuberanța occipitală'], ['mastoid', 'regiunea mastoidiană', 'zona osului din spatele urechii'],
  ['atoni', 'atonia', 'lipsa tonusului muscular'],
  ['RMS', 'valoarea efectivă (RMS)', 'un singur număr care spune cât de amplu e un semnal care oscilează'],
];

const K = 'Fiziologie · LP 5';
const L1 = K + ' · Nivelul 1', L2 = K + ' · Nivelul 2', L3 = K + ' · Nivelul 3', L4 = K + ' · Nivelul 4';
const ST = 'Spune cu voce tare, ca la OSPE';
const q = (...a) => a.map((s, i) => ({ h: `Întrebarea ${i + 1}`, d: [s] }));

const SL = [
  /* ================= NIVELUL 1 · De unde vine semnalul ================= */
  {
    lvl: 1, scene: 'stops', sceneOpts: { stops: [['Două etape', 'din două lucrări diferite'], ['Un traseu sau o figură', 'și întrebări scurte'], ['Unitatea de măsură', 'Hz, µV']] },
    anim: false, spec: 'Static: trei opriri pe o linie (două etape, un traseu sau o figură, unitatea de măsură); se aprinde oprirea punctului.',
    kick: K + ' · Înainte să începi', title: 'La stație răspunzi scurt, pe un traseu sau pe o figură', hud: ['tematica OSPE Fiziologie · temele 7 și 8'],
    points: [
      { h: 'Două etape', d: ['stația are două etape, din două lucrări practice diferite: 9 puncte + 1 din oficiu'] },
      { h: 'Un traseu sau o figură', d: ['și câteva întrebări scurte; electroencefalografia acoperă temele 7 și 8 din tematica OSPE'] },
      { h: 'Unitatea de măsură', d: ['!!unitatea de măsură!! (Hz, µV) se spune mereu, lângă fiecare valoare'] },
    ],
    xtra: 'Forma stației vine din baremele anului trecut; pentru anul acesta nu e confirmată.',
  },
  {
    lvl: 1, scene: 'scalp', sceneOpts: { mode: 'what' }, anim: false, spec: 'Static: secțiune prin cap (scalp, craniu, LCR, scoarță) cu un electrod sus și un rând de neuroni piramidali paraleli; se aprind pe rând electrodul, straturile, grupul de neuroni, un singur neuron încercuit.',
    kick: L1 + ' · Ce măsoară', title: 'EEG măsoară diferențe de potențial între electrozii de pe scalp', hud: ['material LP · pag. 1, 5'],
    points: [
      { h: 'Metodă neinvazivă', d: ['electrozi pe scalp; aparatul măsoară !!diferențe de potențial!! între ei'] },
      { h: 'Prin tot capul', d: ['curenții trec prin țesutul cerebral, LCR, craniu și scalp'] },
      { h: 'Sursa', d: ['curenții ionici din !!activitatea postsinaptică!! a populațiilor de !!neuroni piramidali corticali!!'] },
      { h: 'Ce nu este', d: ['nu e potențialul de membrană al unui neuron și nici simpla însumare a potențialelor de acțiune'] },
    ],
  },
  {
    lvl: 1, scene: 'vm', anim: false, spec: 'Static: graficul potențialului de membrană cu pragul punctat; se aprind pe rând PPSE (mic, în sus), PPSI (mic, în jos), potențialul de acțiune (înalt, scurt).',
    kick: L1 + ' · Potențialul de membrană', title: 'Două feluri de modificări ale potențialului de membrană', hud: ['material LP · Figura 1'],
    points: [
      { h: 'PPSE', d: ['potențial postsinaptic excitator: !!depolarizare!!, potențialul se apropie de pragul de excitare'] },
      { h: 'PPSI', d: ['potențial postsinaptic inhibitor: !!hiperpolarizare!!, cauzează inhibiție'] },
      { h: 'Potențialul de acțiune', d: ['depolarizare totală, de scurtă durată; se propagă nealterat de-a lungul axonului'] },
      { h: 'Potențialele postsinaptice', d: ['se formează subsinaptic și se propagă !!decremental!! (electrotonic) în dendrite'] },
    ],
  },
  {
    lvl: 1, scene: 'loop', anim: true, beatDur: 6,
    spec: 'Sarcinile pozitive (buline roșii) intră din extracelular în dendrita apicală la sinapsa excitatorie (sink activ) → curg prin interior spre somă → ies la somă (source pasiv) → se întorc prin extracelular de la source la sink (linie punctată, buline albe). Se oprește cu tot circuitul vizibil și cu semnele: minus lângă dendrită, plus lângă somă.',
    kick: L1 + ' · Sink și source', title: 'Sink și source: pe unde intră și pe unde iese curentul', hud: ['material LP · Figura 2'],
    points: [
      { h: 'Sink activ', d: ['la sinapsa excitatorie, curentul convențional (sarcinile pozitive) !!intră!! din extracelular în neuron'] },
      { h: 'Prin interior', d: ['curentul circulă intracelular către regiunile de ieșire'] },
      { h: 'Source pasiv', d: ['regiunea în care curentul !!iese!! din neuron în extracelular'] },
      { h: 'Circuit local', d: ['curentul de retur se întoarce prin extracelular de la source la sink; lângă sink extracelularul e !!negativ!!'] },
    ],
    warn: 'Sink și source descriu sensul curentului văzut din spațiul extracelular, nu dacă sinapsa e excitatorie sau inhibitorie.',
  },
  {
    lvl: 1, scene: 'dipole', anim: false, spec: 'Static: doi neuroni piramidali; stânga sinapsă excitatorie pe dendrita apicală (sink activ sus, source pasiv jos), dreapta sinapsă inhibitorie pe somă (source activ jos, sink pasiv sus); la ambii minus sus și plus jos; la mijloc vectorul dipolului de la minus la plus.',
    kick: L1 + ' · Dipolul neuronal', title: 'Excitație sus sau inhibiție jos: același dipol', hud: ['material LP · Figura 3'],
    points: [
      { h: 'Excitație pe dendrita apicală', d: ['sink activ pe dendrită, source pasiv la somă'] },
      { h: 'Inhibiție pe somă', d: ['pe somă sinapsele sunt exclusiv inhibitorii: !!source activ!! la somă, sink pasiv pe dendrite'] },
      { h: 'Același rezultat', d: ['în mod tipic, extracelular !!negativ la dendrite!!, pozitiv la somă'] },
      { h: 'Dipolul', d: ['un vector orientat de la polul negativ (sink) către polul pozitiv (source)'] },
    ],
    warn: 'O negativitate pe EEG nu înseamnă automat excitație, iar o pozitivitate nu înseamnă automat inhibiție.',
  },
  {
    lvl: 1, scene: 'elec', anim: false, spec: 'Static: un dipol (minus albastru, plus roșu) cu câmpul lui și trei electrozi: lângă minus, lângă plus, pe linia de la mijloc; jos, două casete: săgeți paralele care se însumează și săgeți opuse care se compensează.',
    kick: L1 + ' · Poziția electrodului', title: 'Ce înregistrează electrodul depinde de unde stă față de dipol', hud: ['material LP · Figurile 4–6'],
    points: [
      { h: 'Aproape de polul negativ', d: ['se înregistrează un potențial !!negativ!!'] },
      { h: 'Aproape de polul pozitiv', d: ['se înregistrează un potențial pozitiv'] },
      { h: 'La distanță egală de poli', d: ['perpendicular pe vectorul dipolului: potențial !!nul!!'] },
      { h: 'Sumare vectorială', d: ['dipolii paraleli, activați simultan, se însumează; cei cu orientări opuse se !!compensează!!, parțial sau complet'] },
    ],
  },
  {
    lvl: 1, scene: 'scalp', sceneOpts: { mode: 'why' }, anim: false, spec: 'Static: aceeași secțiune prin cap; se aprind pe rând neuronii piramidali paraleli, săgețile lor (toate în același sens), celulele stelate fără orientare, săgeata mare spre electrod.',
    kick: L1 + ' · De ce piramidalii', title: 'De ce neuronii piramidali și de ce potențialele postsinaptice', hud: ['material LP · Figurile 7–8'],
    points: [
      { h: 'Dendrite apicale lungi, paralele', d: ['orientate perpendicular spre suprafața scoarței'] },
      { h: 'Activi sincron', d: ['contribuțiile se !!însumează!!; electrodul înregistrează suma a milioane de neuroni de sub el'] },
      { h: 'Celelalte celule', d: ['fără orientare specifică: nu contribuie la undele EEG'] },
      { h: 'Potențialele postsinaptice', d: ['!!durează mai mult!! decât potențialele de acțiune, deci se pot însuma; potențialele de acțiune, scurte, cauzează un transfer mic de sarcini', 'curenții ajung la electrod prin !!conducție de volum!!, nu ca impuls nervos'] },
    ],
  },
  {
    lvl: 1, scene: 'dipole', sceneOpts: { mode: 'station' }, anim: false, spec: 'Static, fără etichete de răspuns: un neuron piramidal cu sinapsă excitatorie pe dendrita apicală și trei electrozi: A lângă dendrită, B lângă somă, C la distanță egală.',
    kick: L1 + ' · Stația', title: ST, hud: ['stația · figura fără răspunsuri'],
    points: q('Ce măsoară EEG și din ce activitate provine semnalul?', 'Unde e sink-ul și unde e source-ul? Ce semn are spațiul extracelular lângă fiecare?', 'Ce polaritate înregistrează electrozii A, B și C?', 'De ce contribuie potențialele postsinaptice mai mult decât potențialele de acțiune?'),
    station: { presupus: true, items: [
      ['1', 'diferențe de potențial între electrozii de pe scalp'], ['1', 'activitatea postsinaptică a neuronilor piramidali corticali'],
      ['2', 'sink activ la sinapsă, pe dendrită: curentul intră în neuron'], ['2', 'source pasiv la somă: curentul iese'], ['2', 'extracelular negativ la dendrită, pozitiv la somă'],
      ['3', 'A: potențial negativ'], ['3', 'B: potențial pozitiv'], ['3', 'C: nul, e la distanță egală de poli'],
      ['4', 'durează mai mult, deci se însumează'], ['4', 'potențialele de acțiune sunt scurte: transfer mic de sarcini'],
    ] },
    xtra: 'Partea aceasta nu apare în baremele anului trecut. Întrebările sunt făcute după textul LP-ului, nu după un subiect oficial.',
  },

  /* ================= NIVELUL 2 · Ritmurile și aparatul ================= */
  {
    lvl: 2, scene: 'rows', sceneOpts: { rows: [{ k: 'f2', lab: '2 Hz', col: 'albastru' }, { k: 'f4', lab: '4 Hz', col: 'verde' }, { k: 'f16', lab: '16 Hz', col: 'galben' }, { k: 'fsum', lab: 'suma lor', col: 'alb', uv: 140 }], secs: 1, uv: 60, bars: false, map: [[0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2], [3]], anch: [[60, 40], [940, 40], [60, 330], [60, 720]] },
    anim: false, spec: 'Static: patru trasee de 1 secundă: unde sinusoidale de 2, 4 și 16 Hz cu aceeași amplitudine și, jos, suma lor (traseu neregulat).',
    kick: L2 + ' · Traseul', title: 'Traseul EEG e neregulat pentru că e o sumă de unde', hud: ['material LP · Figura 9'],
    points: [
      { h: 'Frecvența', d: ['în mod normal între !!1 și 70 Hz!! (de obicei 1–30 Hz)'] },
      { h: 'Amplitudinea', d: ['în general între !!20 și 100 µV!!'] },
      { h: 'Trei unde simple', d: ['aceeași amplitudine, frecvențe diferite: 2, 4 și 16 Hz; fiecare traseu durează 1 secundă'] },
      { h: 'Traseul complex', d: ['a luat naștere prin simpla sumare a celor trei'] },
    ],
  },
  {
    lvl: 2, scene: 'rows', sceneOpts: { rows: [{ k: 'beta', lab: 'Beta' }, { k: 'alpha', lab: 'Alfa' }], secs: 3 }, anim: false, spec: 'Static: două trasee de 3 secunde, cu etalon de 1 s și 50 µV: beta (rapid, foarte mic) și alfa (10 Hz, în fusuri).',
    kick: L2 + ' · Ritmurile · 1', title: 'Beta și alfa: ritmurile stării de veghe', hud: ['material LP · Figura 10'],
    points: [
      { h: 'Beta', d: ['>13–30 Hz, amplitudine foarte mică: 5–10 µV', 'regiunea frontală; pe o arie mai extinsă doar în activitatea mentală intensă'] },
      { h: 'Alfa', d: ['!!8–13 Hz!!, !!20–100 µV!!, în !!fusuri!! cu durata de 1–3 s', 'veghe relaxată; se atenuează sau !!dispare la deschiderea ochilor!!; mai mult parietal și occipital'] },
    ],
    xtra: 'În baremul OSPE al anului trecut, alfa apare cu 7–13 Hz. Materialul actual scrie 8–13 Hz: la examen dai varianta din LP.',
  },
  {
    lvl: 2, scene: 'rows', sceneOpts: { rows: [{ k: 'theta', lab: 'Teta' }, { k: 'delta', lab: 'Delta' }, { k: 'gamma', lab: 'Gamma' }], secs: 3 }, anim: false, spec: 'Static: trei trasee de 3 secunde, cu etalon: teta (6 Hz), delta (2 Hz, cel mai amplu), gamma (40 Hz, foarte mic).',
    kick: L2 + ' · Ritmurile · 2', title: 'Teta și delta sunt undele lente; gamma e cel mai rapid', hud: ['material LP · Figura 10'],
    points: [
      { h: 'Teta', d: ['!!4 – <8 Hz!!, 30–70 µV; temporal și frontal', 'ritmul dominant la copiii de 2–5 ani și la adulți în primele faze ale somnului'] },
      { h: 'Delta', d: ['frecvența minimă, !!0,1 – <4 Hz!!, și amplitudinea maximă, !!50–200 µV!!', 'în mod normal doar în somnul profund și la copii până la 2–3 ani'] },
      { h: 'Gamma', d: ['>30 Hz, tipic până la 70 Hz; 5–20 µV', 'pe EEG-ul standard de obicei nu se înregistrează, din cauza filtrării aparatului'] },
    ],
  },
  {
    lvl: 2, scene: 'eyes', anim: true, beatDur: 6,
    spec: 'Traseul se desenează de la stânga la dreapta în trei segmente: ochi închiși = fusuri alfa (10 Hz, ample) → ochi deschiși = alfa dispare, rămâne un ritm rapid, de amplitudine mică → ochi închiși = alfa revine. Se oprește cu toate cele trei segmente vizibile.',
    kick: L2 + ' · Reacția alfa', title: 'Ritmul alfa dispare când deschizi ochii', hud: ['material LP · Figura 16'],
    points: [
      { h: 'Ochi închiși, relaxat', d: ['!!veghe relaxată!!: ritm alfa, în fusuri'] },
      { h: 'Ochi deschiși', d: ['alfa se atenuează sau !!dispare!!'] },
      { h: 'Ochi închiși din nou', d: ['alfa revine'] },
    ],
    xtra: 'Baremul anului trecut accepta și: alfa dispare la activitate mentală, la atenție crescută sau la stimulare senzorială. În materialul de LP, la ritmul alfa scrie doar deschiderea ochilor.',
  },
  {
    lvl: 2, scene: 'rows', sceneOpts: { rows: [{ k: 'alpha1', lab: 'traseu' }], secs: 2, count: { row: 0, n: 10, from: 0.5, at: 0 }, anch: [[330, 300], [790, 300], [820, 760], [180, 300]] }, anim: false, spec: 'Static: un traseu de 2 secunde; între două linii punctate, 1 secundă cu vârfurile numerotate de la 1 la 10; jos etalonul de 1 s și 50 µV.',
    kick: L2 + ' · Cum citești traseul', title: 'Cum citești un traseu: numeri ciclurile dintr-o secundă', hud: ['exemplu rezolvat'],
    points: [
      { h: 'Numeri', d: ['vârfurile dintr-o secundă: aici 10, deci !!10 cicluri pe secundă = 10 Hz!!'] },
      { h: 'Încadrezi', d: ['10 Hz e între 8 și 13 Hz: !!ritm alfa!!'] },
      { h: 'Amplitudinea', d: ['o compari cu etalonul de 50 µV și o spui cu unitate'] },
      { h: 'Pe BIOPAC', d: ['pentru frecvență selectezi o zonă de !!un singur ciclu!!, de la un vârf la următorul'] },
    ],
  },
  {
    lvl: 2, scene: 'head', sceneOpts: { mode: '1020' }, anim: false, spec: 'Static: capul văzut de sus (nazion sus, inion jos), electrozi în punctele de intersecție, pe rândurile Fp, F, C, P, O; procentele 10–20–20–20–20–10 pe linia mediană; dreapta: doi electrozi activi legați la „bipolar”, un electrod activ + urechea legați la „unipolar”.',
    kick: L2 + ' · Electroencefalograful', title: 'Electrozii se pun simetric, după sistemul 10–20', hud: ['material LP · Figura 13'],
    points: [
      { h: 'Electrozii', d: ['în punctele de intersecție ale unui sistem de linii; simetric, la distanțe egale; cel puțin !!8 canale!!'] },
      { h: '10–20%', d: ['distanța nazion–inion și cea dintre cele două meaturi auditive se consideră 100%'] },
      { h: 'Literele', d: ['Fp prefrontal, F frontal, C central, T temporal, P parietal, O occipital'] },
      { h: 'Bipolar sau unipolar', d: ['!!bipolar!!: doi electrozi activi; !!unipolar!!: un electrod activ și electrodul indiferent (ex. lobul urechii, potențial 0)'] },
    ],
  },
  {
    lvl: 2, scene: 'head', sceneOpts: { mode: 'biopac' }, anim: false, spec: 'Static: capul văzut de sus cu doi electrozi pe aceeași parte și unul de împământare în spatele urechii, legați la unitatea MP36/35 (CH 1); din ea, patru casete: CH 40 alfa, CH 41 beta, CH 42 delta, CH 43 teta.',
    kick: L2 + ' · Baza · Înregistrarea la LP', title: 'La LP: trei electrozi și un canal, filtrat în patru benzi', hud: ['material LP · pag. 11–14'],
    points: [
      { h: 'Doi electrozi', d: ['pe aceeași parte a capului, cu gel; cască sau bandă pentru un contact bun'] },
      { h: 'Al treilea', d: ['electrodul de împământare, în regiunea mastoidiană'] },
      { h: 'Înregistrarea', d: ['calibrare 8 s; apoi 20 s ochi închiși, 20 s deschiși, 20 s închiși', 'subiectul stă nemișcat: !!clipitul și mișcările!! afectează toate ritmurile'] },
      { h: 'Benzile', d: ['alfa, beta, delta și teta se obțin prin filtrarea EEG-ului brut; Stddev măsoară variabilitatea amplitudinilor'] },
    ],
  },
  {
    lvl: 2, scene: 'rows', sceneOpts: { rows: [{ k: 'alpha', col: 'alb' }], secs: 2, anch: [] }, anim: false, spec: 'Static, fără etichete: un traseu de 2 secunde cu fusuri de 10 Hz, cu etalonul de 1 s și 50 µV.',
    kick: L2 + ' · Stația', title: ST, hud: ['stația · traseul fără răspunsuri'],
    points: q('Determină frecvența undelor și numește ritmul.', 'Între ce valori de frecvență și de amplitudine se încadrează acest ritm?', 'În ce stare e subiectul? Are ochii închiși sau deschiși?', 'Ce se întâmplă cu traseul când deschide ochii?', 'Cum ar arăta, față de acesta, un traseu cu ritm delta?'),
    station: { items: [
      ['1', '10 cicluri pe secundă (între 9 și 11)'], ['1', 'ritm alfa', 'totul sau nimic'],
      ['2', '8–13 Hz, cu unitatea de măsură'], ['2', '20–100 µV, cu unitatea de măsură'], ['2', 'se prezintă în fusuri'],
      ['3', 'veghe relaxată'], ['3', 'ochi închiși', 'totul sau nimic'],
      ['4', 'alfa se atenuează sau dispare'],
      ['5', 'delta: amplitudine mai mare'], ['5', 'delta: frecvență mai mică'],
    ] },
  },

  /* ================= NIVELUL 3 · Conștiența, somnul, moartea cerebrală ================= */
  {
    lvl: 3, scene: 'sync', anim: true, beatDur: 7,
    spec: 'Sus, 21 de unități modulare (cercuri). La punctul 1 se aprind pe rând, defazat, iar traseul de jos e rapid și mic. De la punctul 2 se aprind toate deodată, rar, iar traseul devine lent și amplu. La punctul 3 apare axa de frecvență, cu zona de sub 4–5 Hz colorată. Se oprește pe starea sincronă, cu axa vizibilă.',
    kick: L3 + ' · Conștiența', title: 'Conștiența cere asincronism: sub 4–5 Hz se pierde', hud: ['material LP · pag. 7 · tema OSPE 8'],
    points: [
      { h: 'Asincron', d: ['unități modulare (~100 µm) care se activează și se dezactivează în continuu, nu deodată: ritmuri rapide, alfa și beta, și !!conștiență păstrată!!'] },
      { h: 'Sincron', d: ['activitatea neuronală se !!sincronizează!!: unde lente, cu amplitudine mare (teta, delta)'] },
      { h: 'Pragul', d: ['sub !!4–5 Hz!! conștiența se pierde; urmărirea ritmului cortical permite monitorizarea profunzimii anesteziei'] },
    ],
    xtra: 'În baremul anului trecut pragul apare ca „sub 4 Hz”. Materialul de LP scrie „sub 4–5 Hz”: la examen dai varianta din LP.',
  },
  {
    lvl: 3, scene: 'rows', sceneOpts: { rows: [{ k: 'n1', lab: 'N1', col: 'galben' }, { k: 'n2', lab: 'N2', col: 'galben', tags: [[1.25, 'fus de somn'], [2.72, 'complex K']] }, { k: 'n3', lab: 'N3', col: 'violet' }], secs: 4, uv: 120, map: [[0], [1], [2], [0, 1, 2]], anch: [[60, 130], [60, 380], [60, 630], [950, 60]] },
    anim: false, spec: 'Static: trei trasee de 4 secunde: N1 (teta), N2 (fond teta cu un fus de somn și un complex K, etichetate), N3 (delta amplu).',
    kick: L3 + ' · Somnul NREM', title: 'Somnul cu unde lente: trei stadii, tot mai adânc', hud: ['material LP · Figura 11 A'],
    points: [
      { h: 'N1', d: ['tranziția de la veghe la somn: alfa e înlocuit progresiv de !!teta!! (4–7 Hz); trezire ușoară'] },
      { h: 'N2', d: ['!!fusuri de somn!! (11–16 Hz, 0,5–3 s) și !!complexe K!! (unde bifazice ample), pe fond teta'] },
      { h: 'N3', d: ['somnul profund: unde !!delta!! lente, ample, cel puțin 20% din interval; prag de trezire ridicat'] },
      { h: 'În tot somnul NREM', d: ['tonus muscular redus, dar prezent; predomină parasimpaticul: scad frecvența cardiacă, tensiunea arterială și frecvența respiratorie'] },
    ],
  },
  {
    lvl: 3, scene: 'hypno', anim: false, spec: 'Static: hipnograma unei nopți de 7 ore (treaz, N1, N2, N3 pe verticală), cu episoadele REM ca bare roz deasupra nivelului N1; somnul profund încadrat în primele ore; barele REM tot mai lungi spre dreapta.',
    kick: L3 + ' · Somnul REM', title: 'Somnul REM: EEG ca în veghe, mușchi fără tonus', hud: ['material LP · Figura 11 B'],
    points: [
      { h: 'Somnul profund', d: ['predomină în prima parte a nopții'] },
      { h: 'REM, somnul paradoxal', d: ['EEG !!desincronizat!! (voltaj scăzut, frecvență mare), ca în veghe, deși somnul persistă; episoadele se lungesc spre dimineață'] },
      { h: 'Corpul în REM', d: ['!!atonie!! a musculaturii posturale; rămân mușchii ochilor și cei respiratori; predomină simpaticul; visele cele mai vii'] },
      { h: 'Cifre', d: ['20–25% din durata somnului, de !!4–6 ori!! pe noapte, alternând cu somnul NREM'] },
    ],
  },
  {
    lvl: 3, scene: 'rows', sceneOpts: { rows: [{ k: 'alpha', lab: 'veghe relaxată' }, { k: 'n1', lab: 'N1', col: 'galben' }, { k: 'n3', lab: 'N3', col: 'violet' }, { k: 'rem', lab: 'REM', col: 'roz' }, { k: 'flat', lab: 'moarte cerebrală', col: 'alb' }], secs: 3, uv: 120, x0: 300 },
    anim: false, spec: 'Static: cinci trasee de 3 secunde, unul sub altul: veghe relaxată (alfa), N1 (teta), N3 (delta), REM (rapid, mic), moarte cerebrală (linie dreaptă).',
    kick: L3 + ' · Stare și traseu', title: 'Fiecare stare are traseul ei', hud: ['recapitularea nivelului · tema OSPE 8'],
    points: [
      { h: 'Veghe relaxată', d: ['alfa'] },
      { h: 'N1', d: ['teta'] },
      { h: 'N3', d: ['!!delta!!'] },
      { h: 'REM', d: ['desincronizat, ca în veghe'] },
      { h: 'Moartea cerebrală', d: ['nicio activitate nervoasă corticală: !!traseu EEG nul!! (izoelectric)'] },
    ],
  },
  {
    lvl: 3, scene: 'rows', sceneOpts: { rows: [{ k: 'awake', lab: 'A', col: 'alb' }, { k: 'n3', lab: 'B', col: 'alb' }, { k: 'n2', lab: 'C', col: 'alb' }], secs: 4, uv: 120, x0: 130, anch: [] },
    anim: false, spec: 'Static, fără etichete de răspuns: trei trasee de 4 secunde notate A (rapid, mic), B (lent, amplu), C (fond lent cu un fus și un complex bifazic), cu etalon.',
    kick: L3 + ' · Stația', title: ST, hud: ['stația · traseele fără răspunsuri'],
    points: q('Compară traseul B cu traseul A: frecvența și amplitudinea.', 'Ce spun cele două trasee despre activitatea neuronală și despre conștiență? Subiectul cu traseul A e conștient? Sub ce frecvență se pierde conștiența?', 'Traseul C e din somn: ce stadiu e și după ce elemente îl recunoști?', 'De ce se numește somnul REM „paradoxal”?', 'Ce arată EEG-ul în moartea cerebrală?'),
    station: { items: [
      ['1', 'B: frecvență mai mică'], ['1', 'B: amplitudine mai mare'],
      ['2', 'scăderea frecvenței și creșterea amplitudinii = sincronizare neuronală'], ['2', 'activitate sincronizată → nivel de conștiență redus'], ['2', 'frecvență mare, amplitudine mică → stare de veghe'], ['2', 'A: conștient, treaz'], ['2', 'conștiența se pierde sub 4–5 Hz'],
      ['3', 'stadiul N2', 'presupus'], ['3', 'fus de somn', 'presupus'], ['3', 'complex K', 'presupus'],
      ['4', 'EEG ca în veghe (desincronizat), deși somnul persistă', 'presupus'], ['4', 'atonia musculaturii posturale', 'presupus'],
      ['5', 'traseu nul (izoelectric): nicio activitate corticală', 'presupus'],
    ] },
  },

  /* ================= NIVELUL 4 · Epilepsia și probele din LP ================= */
  {
    lvl: 4, scene: 'rows', sceneOpts: { rows: [{ k: 'sharp', lab: 'undă ascuțită', size: 19 }, { k: 'spike', lab: 'vârfuri', size: 19 }, { k: 'sw1', lab: 'complex vârf-', sub: 'undă lentă', size: 19 }, { k: 'poly', lab: 'polivârfuri', size: 19 }, { k: 'polysw', lab: 'complex polivârfuri-', sub: 'undă lentă', size: 19 }].map((r) => ({ ...r, col: 'portocaliu' })), secs: 3, uv: 130, x0: 320, map: [[0, 1, 2, 3, 4], [0, 1], [2, 4], [0, 1, 2, 3, 4]], anch: [[50, 36], [50, 180], [50, 480], [950, 36]] },
    anim: false, spec: 'Static: cinci trasee de 3 secunde cu tiparele din figura LP-ului: undă ascuțită, vârfuri, complex vârf-undă lentă, polivârfuri, complex polivârfuri-undă lentă.',
    kick: L4 + ' · Epilepsia pe EEG', title: 'Epilepsia pe EEG: vârful și complexul vârf-undă', hud: ['material LP · Figura 12 · tema OSPE 7'],
    points: [
      { h: 'Ce este', d: ['afectează aproximativ 1% din populație; o populație largă de neuroni se descarcă cu un !!sincronism anormal!!'] },
      { h: 'Semnul EEG', d: ['o undă ascuțită cu amplitudine mare: !!vârf!! sau undă ascuțită, în funcție de durată'] },
      { h: 'Complexul vârf-undă', d: ['vârful poate fi urmat de o !!undă lentă!!'] },
      { h: 'Între crize', d: ['EEG-ul poate fi !!normal!!'] },
    ],
  },
  {
    lvl: 4, scene: 'ilae', anim: false, spec: 'Static: două capete văzute de sus: stânga, o zonă portocalie într-o singură emisferă, cu săgeți de propagare; dreapta, ambele emisfere portocalii; sub cel din dreapta caseta „motorii · non-motorii (absențe)”; jos, caseta punctată „debut necunoscut”.',
    kick: L4 + ' · Clasificarea crizelor', title: 'Focal sau generalizat: unde începe criza', hud: ['clasificarea ILAE 2025 · tema OSPE 7'],
    points: [
      { h: 'Debut focal', d: ['într-o regiune circumscrisă a unei emisfere; se poate propaga, chiar bilateral; conștiența !!păstrată, diminuată sau abolită!!'] },
      { h: 'Debut generalizat', d: ['!!ambele emisfere de la debut!!; aproape întotdeauna alterarea conștienței, până la pierderea ei'] },
      { h: 'Crizele generalizate', d: ['motorii: !!tonico-clonice (grand mal)!!, mioclonice, tonice, atone', 'non-motorii, !!absențe!!: câteva secunde de întrerupere a conștienței, oprirea activității în curs, privire fixă'] },
      { h: 'Debut necunoscut', d: ['nu se poate stabili dacă debutul e focal sau generalizat'] },
    ],
    xtra: 'Tematica OSPE leagă absența de complexele vârf-undă. Materialul de LP arată complexul în figură, dar nu scrie la ce tip de criză apare.',
  },
  {
    lvl: 4, scene: 'conds', anim: false, spec: 'Static: patru casete cu cele patru condiții de înregistrare: relaxat cu ochii închiși (control), calcul mental cu ochii închiși, după 2 minute de hiperventilație cu ochii închiși, relaxat cu ochii deschiși.',
    kick: L4 + ' · Probele din LP', title: 'Probele din LP: ce face ritmul alfa în patru condiții', hud: ['material LP · pag. 15–18 · tema OSPE 8'],
    points: [
      { h: 'Control', d: ['relaxat, cu ochii închiși; în prima înregistrare: 10 s ochi deschiși, 10 s închiși, 10 s deschiși'] },
      { h: 'Calcul mental', d: ['cu ochii închiși, 20 s'] },
      { h: 'Hiperventilație', d: ['2 minute, apoi 10 s de înregistrare; poate provoca !!amețeală și stare de leșin!!: subiect așezat și supravegheat'] },
      { h: 'Ochi deschiși', d: ['relaxat, fără să clipească'] },
      { h: 'Ce măsori', d: ['!!alfa RMS!!: valoarea efectivă a ritmului alfa, un indice al nivelului lui de activitate'] },
    ],
    xtra: 'Materialul descrie proba, dar nu scrie ce se vede după hiperventilație, deși e temă de OSPE (tema 8). Rezultatul: ce s-a măsurat la oră.',
  },
  {
    lvl: 4, scene: 'stops', sceneOpts: { stops: [['Starea de conștiență'], ['Somnul și visul'], ['Epilepsia'], ['Moartea cerebrală']] }, anim: false, spec: 'Static: cele patru utilizări ale EEG ca opriri pe o linie; se aprinde oprirea punctului.',
    kick: L4 + ' · Utilizările', title: 'La ce folosește EEG: patru utilizări', hud: ['material LP · pag. 7–9'],
    points: [
      { h: 'Conștiența', d: ['studiul !!stării de conștiență!!: ritmul cortical, profunzimea anesteziei'] },
      { h: 'Somnul', d: ['studiul !!somnului!! și al visului: stadiile N1–N3 și REM'] },
      { h: 'Epilepsia', d: ['diagnosticul !!epilepsiei!!: vârfuri, complexe vârf-undă'] },
      { h: 'Moartea cerebrală', d: ['declararea !!morții cerebrale!!: traseu EEG nul'] },
    ],
  },
  {
    lvl: 4, scene: 'rows', sceneOpts: { rows: [{ k: 'sw4', lab: 'stânga', sub: 'frontal', col: 'alb' }, { k: 'sw4', lab: 'stânga', sub: 'parietal', col: 'alb' }, { k: 'sw4', lab: 'dreapta', sub: 'frontal', col: 'alb' }, { k: 'sw4', lab: 'dreapta', sub: 'parietal', col: 'alb' }], secs: 4, uv: 140, anch: [] },
    anim: false, spec: 'Static, fără etichete de răspuns: patru canale (stânga frontal și parietal, dreapta frontal și parietal), 4 secunde: fond normal, apoi aceeași descărcare repetată de complexe vârf-undă în toate canalele în același timp, apoi fond normal.',
    kick: L4 + ' · Stația', title: ST, hud: ['stația · traseul fără răspunsuri'],
    points: q('Ce element patologic apare pe traseu și ce afecțiune sugerează?', 'Ce se întâmplă cu neuronii când apare?', 'Debutul e focal sau generalizat? Argumentează. Ce se întâmplă cu conștiența?', 'Numește tipurile de crize generalizate și descrie absența.', 'Cum poate fi EEG-ul între crize?', 'Numește alte două utilizări ale EEG.'),
    station: { items: [
      ['1', 'vârf (descărcare epileptiformă)', 'totul sau nimic'], ['1', 'complex vârf-undă: vârf urmat de undă lentă', 'presupus'], ['1', 'epilepsie'],
      ['2', 'o populație largă de neuroni se descarcă sincron, anormal', 'presupus'],
      ['3', 'generalizat: apare în ambele emisfere de la debut', 'presupus'], ['3', 'alterarea conștienței, până la pierderea ei', 'presupus'],
      ['4', 'motorii: tonico-clonice (grand mal), mioclonice, tonice, atone', 'presupus'], ['4', 'non-motorii: absențe', 'presupus'], ['4', 'absența: câteva secunde, oprirea activității, privire fixă', 'presupus'],
      ['5', 'poate fi normal', 'presupus'],
      ['6', 'două din: starea de conștiență, somnul, moartea cerebrală'],
    ] },
  },
];

// id-urile slide-urilor (stabile, pentru linkuri și pentru „recitește doar ce n-ai spus”)
const IDS = ['start', 'masoara', 'membrana', 'sink', 'dipol', 'electrod', 'piramidali', 'statia1',
  'traseu', 'betaalfa', 'tetadelta', 'ochi', 'numarat', 'sistem1020', 'biopac', 'statia2',
  'constienta', 'nrem', 'rem', 'stari', 'statia3',
  'epilepsia', 'crize', 'probe', 'utilizari', 'statia4'];
if (IDS.length !== SL.length) throw new Error('IDS nu se potrivește cu numărul de slide-uri');
SL.forEach((s, i) => { s.id = IDS[i]; });
// pentru fiecare noțiune de stație: slide-ul de recitit dacă n-a fost spusă (în ordinea din items)
const REFS = {
  statia1: ['masoara', 'masoara', 'sink', 'sink', 'dipol', 'electrod', 'electrod', 'electrod', 'piramidali', 'piramidali'],
  statia2: ['numarat', 'numarat', 'betaalfa', 'betaalfa', 'betaalfa', 'ochi', 'ochi', 'ochi', 'tetadelta', 'tetadelta'],
  statia3: ['constienta', 'constienta', 'constienta', 'constienta', 'constienta', 'constienta', 'constienta', 'nrem', 'nrem', 'nrem', 'rem', 'rem', 'stari'],
  statia4: ['epilepsia', 'epilepsia', 'epilepsia', 'epilepsia', 'crize', 'crize', 'crize', 'crize', 'crize', 'epilepsia', 'utilizari'],
};
const SRC = {
  statia1: 'materialul de LP, pag. 1–5; fără barem (parte nouă în 2026)',
  statia2: 'baremele OSPE 2025–2026, etapele „EEG”',
  statia3: 'baremele OSPE 2025–2026 (întrebările 1–2) și materialul de LP (întrebările 3–5)',
  statia4: 'baremele OSPE 2025–2026 (vârful, utilizările) și materialul de LP',
};
SL.forEach((s) => {
  if (!s.station) return; const r = REFS[s.id];
  if (!r || r.length !== s.station.items.length) throw new Error('REFS nepotrivit la ' + s.id);
  s.station.items = s.station.items.map((it, k) => [it[0], it[1], it[2] || '', r[k]]); s.station.src = SRC[s.id];
});

// ---------- forma cerută de motorul comun (tools/GHID_motor_nivele.md) ----------
export const DECK = { id: 'fizio-lp05', materie: 'fizio', materieNume: 'Fiziologie', modul: 2, scurt: 'LP 5', titlu: 'LP 5 · Electroencefalografia' };

const LT = [['semnalul', 'De unde vine semnalul', 14], ['ritmurile', 'Ritmurile și aparatul', 14], ['constienta-somnul', 'Conștiența, somnul, moartea cerebrală', 10], ['epilepsia', 'Epilepsia și probele din LP', 10]];
const PRES = 'Forma stației vine din baremele anului trecut; pentru anul acesta nu e confirmată.';
export const NIVELE = LT.map(([id, titlu, minute], k) => {
  const all = SL.filter((s) => s.lvl === k + 1), st = all.find((s) => s.station);
  return {
    id, titlu, minute, slides: all.filter((s) => !s.station),
    statie: {
      scena: { scene: st.scene, sceneOpts: st.sceneOpts },
      ordine: st.points.map((p) => p.d[0]),
      secunde: 180, // o etapă din cele două ale stației de 6 minute
      abrevieri: 'EEG OSPE LP Hz µV',
      presupus: st.station.presupus ? 'Întrebări făcute după textul LP-ului; partea aceasta nu apare în baremele anului trecut.' : PRES,
      items: st.station.items.map(([g, t, nota, la]) => ({ g: 'Întrebarea ' + g, t: nota === 'totul sau nimic' ? t + ' (totul sau nimic)' : t, la, ...(nota === 'presupus' || st.station.presupus ? { presupus: true } : {}) })),
    },
  };
});
