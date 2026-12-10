// Conținutul slide-urilor Fiziologie LP 3 (Modulul 2): explorarea analizatorului auditiv.
// Sursa: îndreptarul Disciplinei de Fiziologie (Szilágyi, Habor), capitolul „Explorarea analizatorului auditiv”
// (Dr. Szilágyi Tibor, pag. 107–110, cu Figurile 73–76). La gr. 16, LP-ul a fost pe 02.12.
// Tema OSPE acoperită: 6 (hipoacuzia de transmisie, ex. otita medie, vs de percepție: Rinne, Weber, Schwabach, audiograma).

export const GLOS = [
  ['LP', 'lucrarea practică'], ['OSPE', 'examen practic obiectiv structurat (EN: objective structured practical examination)'],
  ['dB', 'decibeli (unitate logaritmică de comparație a intensității sonore)'], ['Hz', 'herți (vibrații pe secundă)'], ['kHz', 'kiloherți (1000 Hz)'],
  ['W/cm²', 'wați pe centimetru pătrat (intensitatea sonoră fizică)'], ['W/m²', 'wați pe metru pătrat (intensitatea sonoră fizică)'],
  ['VIII', 'perechea a VIII-a de nervi cranieni (nervul vestibulocohlear, porțiunea auditivă)'],
  ['lg', 'logaritmul zecimal'], ['I₀', 'intensitatea de referință (pragul minim auditiv la frecvența respectivă)'],
  ['m', 'metri'], ['cm', 'centimetri'], ['s', 'secunde'], ['sl.', 'slide-ul'], ['min', 'minute'], ['vs.', 'față de (versus)'], ['EN', 'engleză'], ['LA', 'latină'],
];

export const TERMS = [
  ['hipoacuzi', 'hipoacuzia', 'pierderea (scăderea) auzului'],
  ['labiolectur', 'labiolectura', 'cititul de pe buze'],
  ['diapazon', 'diapazonul', 'furculiță metalică ce vibrează la o frecvență fixă (aici 128 Hz)'],
  ['mastoid', 'mastoida', 'proeminența osoasă din spatele urechii (apofiza mastoidă a temporalului)'],
  ['vertex', 'vertexul', 'creștetul capului'],
  ['labirint', 'labirintul', 'urechea internă (cohleea + aparatul vestibular)'],
  ['audiogram', 'audiograma', 'graficul pragului auditiv pe frecvențe, pe cale aeriană și osoasă'],
  ['acumetri', 'acumetria fonetică', 'examinarea auzului cu vocea (șoptită / de conversație), la distanțe cunoscute'],
  ['octav', 'octava', 'dublarea frecvenței (ex. 1 → 2 kHz)'],
];

const SA = ['îndreptar, „Explorarea analizatorului auditiv”, pag. 107–110'];
const T6 = ['tematica OSPE, tema 6 · îndreptar pag. 107–110'];

export const SLIDES = [
  {
    deckName: 'Fiziologie · LP 3 · Analizatorul auditiv',
    scene: 'cover3', anim: false, spec: 'Static: capul din profil cu diapazonul pe mastoidă și o audiogramă de hipoacuzie de transmisie.',
    kick: 'Fiziologie · LP 3 · Modulul 2', title: 'Cât de bine auzi și unde e problema',
    hud: ['îndreptarul de LP (Szilágyi, Habor) · gr. 16: LP din 02.12'],
    points: [
      { h: 'Hipoacuziile', d: ['de transmisie, de percepție, mixtă: unde e leziunea'] },
      { h: 'Acumetria fonetică', d: ['vocea șoptită de la 6 m'] },
      { h: 'Probele cu diapazoane', d: ['Schwabach, Rinne, Weber'] },
      { h: 'Audiometria', d: ['pragul auditiv, audiograma și cele 4 audiograme tipice'] },
    ],
  },
  {
    scene: 'guide', anim: false, spec: 'Static: benzile cu părțile deck-ului și intervalele de slide-uri; partea cu tema OSPE cu galben.',
    sceneOpts: { rows: [], hot: [], groups: [] },
    kick: 'Înainte să începi', title: 'Aproape tot LP-ul e tema OSPE 6',
    hud: ['tematica OSPE Fiziologie, Modulul 2 (2026–2027)'],
    points: [
      { h: 'Tema 6: transmisie vs percepție', d: ['hipoacuzia de transmisie (otita medie) vs de percepție: !!probele Rinne, Weber, Schwabach și audiograma!!'] },
      { h: 'Cum răspunzi', d: ['boala → proba → ce iese anormal → de ce; scriptul e la finalul părții D'] },
      { h: 'Recapitularea', d: ['ultimele slide-uri: din ele repeți în zilele de recap'] },
    ],
    xtra: 'Formatul stației OSPE de Fiziologie (fișa, baremul) nu l-am găsit încă, deci scriptul urmează tematica: boala, proba care o arată, ce iese anormal și de ce. Când apare baremul, scriptul se aliniază la el.',
  },

  // ---------------- A · HIPOACUZIILE ----------------
  {
    scene: 'earTypes', anim: false, spec: 'Static: urechea în secțiune (pavilion, conduct, timpan, oscioare, cohlee, nervul VIII, creier); pe punctul 2 se colorează aparatul de transmisie, pe 3 cel de percepție, pe 4 amândouă.',
    kick: 'A · Hipoacuziile', title: 'Unde e leziunea: în transmisie sau în percepție',
    hud: T6,
    points: [
      { h: 'Ce explorăm', d: ['pierderea de auz (!!hipoacuzia!!; EN: hearing loss)', 'cantitativ: gradul pierderii; calitativ: localizarea și natura leziunii'] },
      { h: 'Hipoacuzia de transmisie', d: ['obstacolul e în !!conductul auditiv extern, timpan, lanțul osicular sau casa medie!!'] },
      { h: 'Hipoacuzia de percepție', d: ['afectate: !!urechea internă, nervul auditiv sau căile auditive centrale!!'] },
      { h: 'Hipoacuzia mixtă', d: ['leziuni atât în aparatul de transmisie, cât și în cel de percepție'] },
    ],
    xtra: 'Exemplul din tematica OSPE: otita medie (inflamația casei medii) dă hipoacuzie de transmisie, pentru că sunetul nu mai trece bine prin casa medie spre urechea internă.',
  },
  {
    scene: 'paths', anim: true, beatDur: 5,
    spec: 'Urechea în secțiune, cu osul craniului deasupra. Punctul 1: un punct galben pleacă din aer, intră pe conduct, trece de timpan și oscioare și ajunge la cohlee (calea aeriană). Punctul 2: diapazonul vibrează pe os; un punct verde coboară prin os direct la cohlee (calea osoasă). Punctul 3: ambele căi fixe + căștile (aerian) și vibratorul pe mastoidă (osos).',
    kick: 'A · Cele două căi', title: 'Sunetul ajunge la urechea internă pe două căi',
    hud: SA,
    points: [
      { h: 'Calea aeriană', d: ['sunetul din aer, prin aparatul de transmisie, până la urechea internă', 'la LP: diapazonul !!în fața pavilionului!! sau căștile pe pavilion'] },
      { h: 'Calea osoasă', d: ['vibrațiile se transmit craniului, direct la labirint', 'la LP: diapazonul sau emițătorul !!pe mastoidă!!'] },
      { h: 'De ce contează', d: ['Rinne și audiograma compară calea aeriană cu cea osoasă; Schwabach măsoară calea osoasă, Weber compară cele două urechi: așa deosebești transmisia de percepție'] },
    ],
    xtra: 'Ideea din spatele probelor: calea osoasă ocolește aparatul de transmisie. Dacă obstacolul e în transmisie, osul tot duce sunetul la labirint; dacă labirintul sau nervul sunt lezate, scad ambele căi.',
  },

  // ---------------- B · ACUMETRIA ----------------
  {
    scene: 'acumetrie', anim: true, beatDur: 5,
    spec: 'Camera văzută de sus, cu o riglă de 0–6 m. Pacientul în dreapta, examinatorul lateral, la 6 m, cu unde galbene (șoaptă). Punctul 2: urechea de sus a pacientului e gri (obturată). Punctul 3: examinatorul se apropie câte 1 m (6 → 5 → 4). Punctul 4: examinatorul la ~0,2 m, unde roșii (voce de conversație) și caseta „auzită doar sub 25 cm → hipoacuzie gravă”.',
    kick: 'B · Acumetria fonetică', title: 'Vocea șoptită de la 6 metri',
    hud: SA,
    points: [
      { h: 'Ce e', d: ['metodă !!cantitativă!!: într-o cameră ferită de zgomote, examinatorul șoptește cuvinte de la !!6 m!!', 'normal: auzi cuvintele șoptite de la 6 m'] },
      { h: 'Cum o faci corect', d: ['fiecare ureche separat: !!cealaltă e obturată!!', 'examinatorul stă lateral, ca pacientul să nu citească de pe buze (labiolectură)'] },
      { h: 'Dacă nu aude', d: ['repeți de la o distanță cu 1 m mai mică', 'gradul hipoacuziei se stabilește după distanța de la care aude'] },
      { h: 'Voce de conversație', d: ['dacă nu aude șoapta nici de aproape, treci la vocea de conversație', 'auzită doar de la !!mai puțin de 25 cm!! → hipoacuzie gravă'] },
    ],
  },

  // ---------------- C · DIAPAZOANELE ----------------
  {
    scene: 'schwabach', anim: true, beatDur: 5,
    spec: 'Capul din profil, diapazonul de 128 Hz vibrând pe mastoidă. Punctul 2: cronometrul urcă de la 0 la 20 s; bara „normal” de 20 s. Punctul 3: bara albastră „transmisie”, mai lungă (prelungit). Punctul 4: bara roșie „percepție”, mai scurtă (scurtat). O linie galbenă punctată marchează 20 s.',
    kick: 'C · Proba Schwabach', title: 'Schwabach: cât timp auzi pe cale osoasă',
    hud: T6,
    points: [
      { h: 'Probele cu diapazoane', d: ['metode calitative: deosebesc transmisia de percepție; diapazon de !!128 Hz!!'] },
      { h: 'Schwabach', d: ['măsoară durata conducerii osoase: diapazonul pe regiunea antero-superioară a mastoidei', 'normal: !!20 s!!'] },
      { h: 'Transmisie', d: ['durata se !!prelungește!!'] },
      { h: 'Percepție', d: ['durata se !!scurtează!!'] },
    ],
  },
  {
    scene: 'rinne', anim: true, beatDur: 5,
    spec: 'Capul din profil. Punctul 1: diapazonul stă pe mastoidă, apoi se mută în fața pavilionului (peste ureche, eticheta „în fața pavilionului”). Trei perechi de bare (verde = os, galben = aer), scala 0–40 s. Punctul 2: normal, aer 35 s ≈ dublul osului 20 s. Punctul 3: transmisie, aerul scurt, osul crescut (Rinne negativ). Punctul 4: percepție, ambele scurtate, aerul tot mai lung decât osul (pozitiv patologic).',
    kick: 'C · Proba Rinne', title: 'Rinne: aerul față de os, la aceeași ureche',
    hud: T6,
    points: [
      { h: 'Cum o faci', d: ['diapazonul pe mastoidă; !!când nu-l mai aude, îl pui în fața pavilionului!!: sunetul se aude din nou (pe cale aeriană)'] },
      { h: 'Normal: Rinne pozitiv', d: ['aerian !!30–40 s!!, adică dublul duratei osoase'] },
      { h: 'Transmisie: Rinne negativ', d: ['aerianul scade, osul crește sau rămâne neschimbat → !!Rinne negativ!!'] },
      { h: 'Percepție: pozitiv patologic', d: ['aerianul tot depășește osul, dar !!cu valori prescurtate!! → Rinne pozitiv patologic'] },
    ],
  },
  {
    scene: 'weber', anim: true, beatDur: 5,
    spec: 'Capul din față, diapazonul vibrând pe vertex. Punctele 1–2: undele galbene ies egal din ambele urechi (indiferent). Punctul 3: urechea stângă cu X albastru (transmisie): inelele rămân în interiorul urechii bolnave („auzit mai tare aici”), din cea sănătoasă ies unde mici; lateralizat la partea bolnavă. Punctul 4: urechea stângă cu X roșu (percepție): nimic pe stânga, unde normale pe dreapta („auzit doar aici”); lateralizat la partea sănătoasă.',
    kick: 'C · Proba Weber', title: 'Weber: unde auzi diapazonul pus pe creștet',
    hud: T6,
    points: [
      { h: 'Cum o faci', d: ['compari cele două urechi: diapazonul !!perpendicular pe vertex!!', 'vibrațiile ajung pe cale osoasă egal la ambele labirinte'] },
      { h: 'Normal: Weber indiferent', d: ['senzația sonoră e egală de ambele părți'] },
      { h: 'Transmisie unilaterală', d: ['!!lateralizat la partea bolnavă!!: acolo vibrațiile nu se exteriorizează, deci energia care excită receptorul e mai mare'] },
      { h: 'Percepție unilaterală', d: ['!!lateralizat la partea sănătoasă!!: labirintul lezat nu percepe vibrațiile'] },
    ],
    why: 'Vibrațiile de pe vertex ajung egal la ambele labirinte și apoi ies prin urechea medie și externă. Un obstacol de transmisie le ține înăuntru (sunet mai tare pe partea bolnavă); un labirint lezat nu le simte deloc (sunet doar pe partea sănătoasă).',
  },
  {
    scene: 'matrix', anim: false, spec: 'Static: tabel cu 4 rânduri (Schwabach, Rinne, Weber, audiograma) × 3 coloane (normal, transmisie, percepție); se aprinde rândul punctului.',
    kick: 'C · Probele față în față', title: 'Probele la normal, transmisie și percepție',
    hud: T6,
    points: [
      { h: 'Schwabach', d: ['normal 20 s · transmisie !!prelungit!! · percepție scurtat'] },
      { h: 'Rinne', d: ['normal pozitiv · transmisie !!negativ!! · percepție pozitiv patologic'] },
      { h: 'Weber', d: ['normal indiferent · transmisie !!spre partea bolnavă!! · percepție spre partea sănătoasă'] },
      { h: 'Audiograma', d: ['transmisie: aerian scăzut, osos normal · percepție: ambele scăzute, suprapuse (detalii în partea D)'] },
    ],
  },

  // ---------------- D · AUDIOMETRIA ----------------
  {
    scene: 'audiometer', anim: false, spec: 'Static: schema bloc a audiometrului (generator → amplificator → reglaj intensitate → reglaj frecvență → emițător); căștile (aerian) și emițătorul pe mastoidă (osos); caseta cu gama 125 Hz – 8 kHz.',
    kick: 'D · Audiometrul', title: 'Audiometrul: sunete pure, la intensitate controlată',
    hud: SA,
    points: [
      { h: 'Audiometria tonală', d: ['procedeu electro-acustic: determină !!pragul minim auditiv la diferite frecvențe!!, la ambele urechi', 'audiometrul: generator de sunete, amplificator, reglaj al intensității, reglaj al frecvenței, emițător'] },
      { h: 'Aerian și osos', d: ['calea aeriană: !!căști pe pavilion!!', 'calea osoasă: emițător special fixat pe apofiza mastoidă (vibrațiile trec în craniu)'] },
      { h: 'Gama', d: ['pragul se caracterizează în pași de octavă, de la !!125 Hz la 8 kHz!!; rezultatele în decibeli (dB)'] },
    ],
  },
  {
    scene: 'threshold', anim: false, spec: 'Static: Figura 75 redesenată: curba pragului auditiv în U pe axa frecvenței (log), cu minimul la 1–5 kHz (verde) și zonele neauzite sub 20 Hz și peste 20 kHz (roșu); punctul de la 1024 Hz; formula în dB.',
    kick: 'D · Pragul auditiv', title: 'Pragul auditiv depinde de frecvență',
    hud: SA,
    points: [
      { h: 'Ce auzim', d: ['!!sub 20 Hz și peste 20 kHz!! vibrațiile nu sunt auzite', 'intensitatea fizică = energia sonoră care traversează perpendicular unitatea de suprafață în unitatea de timp (W/m²); cea percepută subiectiv nu e identică cu ea', 'dB = unitate de comparație logaritmică'] },
      { h: 'Sensibilitatea maximă', d: ['între !!1 și 5 kHz!!'] },
      { h: 'Un prag de reținut', d: ['la 1024 Hz pragul minim auditiv e 10⁻¹⁶ W/cm²'] },
      { h: 'Decibelii', d: ['I (dB) = 20 lg (I / I₀); I₀ = pragul minim auditiv al fiecărei frecvențe', 'deci auzul normal are !!0 dB la orice frecvență!!'] },
    ],
    xtra: 'În LP formula e scrisă 20 lg (I / I₀). În manualele de fizică, pentru intensitate (W/m²) se folosește 10 lg, iar 20 lg e pentru presiunea sonoră. La examen dai varianta din LP.',
  },
  {
    scene: 'audioProc', anim: true, beatDur: 5,
    spec: 'Grila audiogramei (0,125–8 kHz orizontal, −20…120 dB în jos). Punctul 1: la 1 kHz apar pe rând puncte la 0, 5, 10… dB, ultimul roșu (pragul). Punctul 2: punctele de prag apar numerotate în ordinea 1 kHz, 2, 4, 8, 0,5, 0,25, 0,125 kHz. Punctul 3: punctele se unesc: aerian (cerculețe, linie plină) și osos (paranteze, linie punctată).',
    kick: 'D · Înregistrarea audiogramei', title: 'Audiograma: pragul, frecvență cu frecvență',
    hud: SA,
    points: [
      { h: 'Pragul la o frecvență', d: ['crești intensitatea !!de la 0 dB în trepte de 5 dB!!, până când subiectul începe să audă; marchezi pe audiogramă'] },
      { h: 'Ordinea frecvențelor', d: ['începi la !!1 kHz!!, apoi frecvențele mai mari (2, 4 kHz…), apoi cele mai mici (0,5; 0,25 kHz…)'] },
      { h: 'Curbele', d: ['unești punctele: pe cale aeriană și pe cale osoasă', 'în hipoacuzie îți trebuie o intensitate mai mare: !!pragul în dB descrie cantitativ pierderea de auz!!', 'la LP: audiograma la cel puțin 2 persoane'] },
    ],
  },
  {
    scene: 'audioTypes', anim: false, spec: 'Static: cele 4 audiograme din Figura 76: normală (ambele ~0 dB), transmisie (aerian ~50 dB, osos ~0), percepție (ambele ~50 dB, suprapuse), mixtă (aerian ~90 dB, osos ~50); se aprinde audiograma punctului.',
    kick: 'D · Audiogramele tipice', title: 'Patru audiograme de recunoscut',
    hud: T6,
    points: [
      { h: 'Normală', d: ['aerian și osos în jurul a 0 dB'] },
      { h: 'Transmisie', d: ['!!aerianul coborât!! (~50 dB), osul normal (~0 dB): între curbe rămâne o distanță'] },
      { h: 'Percepție', d: ['!!aerianul și osul coborâte împreună!! (~50 dB), curbele suprapuse'] },
      { h: 'Mixtă', d: ['ambele coborâte, aerianul și mai jos (~90 dB) decât osul (~50 dB)'] },
    ],
    xtra: 'Calea osoasă arată starea urechii interne; calea aeriană, tot drumul. Osul normal cu aerul scăzut înseamnă că drumul e blocat înainte de urechea internă (transmisie).',
  },
  {
    scene: 'typesStill', layout: 'script', anim: false, spec: 'Cele 4 audiograme, fixe, lângă scriptul cronometrat.',
    kick: 'D · La OSPE · Tema 6', title: 'Ce spui cu voce tare: hipoacuzia de transmisie vs de percepție',
    hud: ['script de ~2–3 minute · formatul stației nu e încă publicat'],
    script: [
      { tm: 'Boala', at: '0:00–0:25', tx: 'Hipoacuzia e pierderea auzului. În cea de **transmisie** obstacolul e în conductul auditiv extern, timpan, lanțul osicular sau casa medie (de exemplu **otita medie**); în cea de **percepție** sunt afectate urechea internă, nervul auditiv sau căile auditive centrale.' },
      { tm: 'Schwabach', at: '0:25–0:50', tx: 'Proba **Schwabach** măsoară conducerea osoasă: diapazonul de 128 Hz pe mastoidă, normal 20 de secunde. În transmisie durata e **prelungită**, în percepție **scurtată**.' },
      { tm: 'Rinne', at: '0:50–1:25', tx: 'Proba **Rinne** compară la aceeași ureche osul cu aerul: când pacientul nu mai aude diapazonul pe mastoidă, îl pun în fața pavilionului. Normal Rinne e pozitiv: aerian 30–40 s, dublul osului. În transmisie aerul scade, iar osul crește sau rămâne neschimbat: !!Rinne negativ!!. În percepție rămâne pozitiv, dar cu valori scurtate: **pozitiv patologic**.' },
      { tm: 'Weber', at: '1:25–2:00', tx: 'La **Weber** pun diapazonul pe vertex; normal e indiferent. În transmisia unilaterală e !!lateralizat la partea bolnavă!!, pentru că acolo vibrațiile nu se exteriorizează și receptorul primește mai multă energie. În percepția unilaterală e !!lateralizat la partea sănătoasă!!, pentru că labirintul lezat nu le percepe.' },
      { tm: 'Audiograma', at: '2:00–2:35', tx: 'La **audiogramă** caut pragul de la 0 dB în trepte de 5 dB, în gama 125 Hz – 8 kHz, începând cu 1 kHz, pe cale aeriană și osoasă. În transmisie curba aeriană e coborâtă, iar cea osoasă normală, cu distanță între ele. În percepție !!ambele curbe sunt coborâte și suprapuse!!.' },
    ],
    durs: [10, 10, 14, 13, 13],
  },
];

/* ---------------- RECAPITULAREA (ultimele slide-uri) ---------------- */
const at = (k) => SLIDES.findIndex((s) => s.kick === k) + 1;
const sS = at('D · La OSPE · Tema 6'), sSc = at('C · Proba Schwabach'), sW = at('C · Proba Weber'), sTy = at('D · Audiogramele tipice');
const REC = [
  {
    scene: 'ladder', anim: false, spec: 'Static: scara răspunsului (boala → proba → ce iese anormal → de ce); se aprinde treapta punctului.',
    sceneOpts: { title: 'la tema OSPE 6', steps: [['boala', 'transmisie sau percepție'], ['proba', 'Schwabach, Rinne, Weber, audiograma'], ['ce iese', 'prelungit, negativ, lateralizat'], ['de ce', 'exteriorizare vs labirint lezat']] },
    kick: 'Recapitulare · LP 3 · Start', title: 'Recapitularea LP 3: tema OSPE 6 pe o pagină',
    points: [
      { h: 'Boala', d: ['transmisie (conduct, timpan, oscioare, casa medie; ex. otita medie) vs percepție (urechea internă, nervul, căile centrale)'] },
      { h: 'Proba', d: ['Schwabach, Rinne, Weber (diapazon 128 Hz), audiograma'] },
      { h: 'Ce iese anormal', d: ['transmisie: Schwabach prelungit, !!Rinne negativ!!, Weber spre partea bolnavă', 'percepție: Schwabach scurtat, Rinne pozitiv patologic, Weber spre partea sănătoasă'] },
      { h: 'De ce', d: ['transmisie: pe partea bolnavă vibrațiile nu se exteriorizează (Weber spre ea); percepție: labirintul lezat nu percepe vibrațiile (Weber spre partea sănătoasă)'] },
    ],
  },
  {
    scene: 'matrixStill', anim: false, spec: 'Static: tabelul probelor × normal / transmisie / percepție.',
    kick: 'Recapitulare · Tema 6', title: 'Cele patru probe, pe un singur tabel',
    points: [
      { h: 'Schwabach', d: ['osos, pe mastoidă: normal !!20 s!!; transmisie prelungit; percepție scurtat'] },
      { h: 'Rinne', d: ['os, apoi aer în fața pavilionului: normal aer 30–40 s = 2 × os; transmisie negativ; percepție pozitiv patologic'] },
      { h: 'Weber', d: ['pe vertex: normal indiferent; transmisie !!spre partea bolnavă!!; percepție spre partea sănătoasă'] },
      { h: 'Audiograma', d: ['transmisie: aer jos, os normal; percepție: ambele jos, suprapuse; mixtă: ambele jos, aerul mai jos'] },
    ],
  },
  {
    scene: 'cards', anim: false, spec: 'Static: patru carduri cu cifrele LP-ului; se aprinde cardul punctului.',
    sceneOpts: { cards: [['acumetria', '6 m șoaptă · −1 m\nsub 25 cm = gravă'], ['diapazoanele', '128 Hz\nSchwabach 20 s · Rinne 30–40 s'], ['audiometria', '125 Hz – 8 kHz, octave\nde la 0 dB, trepte de 5 dB'], ['pragul', 'auzim 20 Hz – 20 kHz\nmaxim 1–5 kHz · normal 0 dB']], cols: 2 },
    kick: 'Recapitulare · Cifrele', title: 'Cifrele LP-ului pe o pagină',
    points: [
      { h: 'Acumetria fonetică', d: ['șoaptă de la !!6 m!!, cealaltă ureche obturată, examinatorul lateral; nu aude → cu 1 m mai aproape; vocea de conversație auzită doar sub 25 cm → gravă'] },
      { h: 'Diapazoanele', d: ['128 Hz; Schwabach normal 20 s; Rinne aerian 30–40 s'] },
      { h: 'Audiometria', d: ['125 Hz – 8 kHz în pași de octavă; de la 0 dB în trepte de 5 dB; începi la 1 kHz, urci, apoi cobori'] },
      { h: 'Pragul', d: ['auzim între 20 Hz și 20 kHz; maxim 1–5 kHz; 1024 Hz: 10⁻¹⁶ W/cm²; normal 0 dB la orice frecvență'] },
    ],
  },
  {
    scene: 'typesStill', anim: false, spec: 'Static: cele 4 audiograme tipice.',
    kick: 'Recapitulare · Audiogramele', title: 'Patru audiograme, o singură întrebare: unde e osul?',
    points: [
      { h: 'Normală', d: ['ambele în jurul a 0 dB'] },
      { h: 'Transmisie', d: ['!!aer jos, os normal!!: distanță între curbe'] },
      { h: 'Percepție', d: ['aer și os jos, suprapuse'] },
      { h: 'Mixtă', d: ['ambele jos, aerul mai jos decât osul'] },
    ],
  },
  {
    scene: 'cards', anim: false, spec: 'Static: patru carduri cu capcanele; se aprinde cardul punctului.',
    sceneOpts: { cards: [['Weber', 'transmisie → bolnavă\npercepție → sănătoasă'], ['Rinne', 'negativ = transmisie\npercepție: tot pozitiv'], ['Schwabach', 'transmisie: prelungit\n(nu scurtat)'], ['dB', 'în LP: 20 lg (I / I₀)']], cols: 2 },
    kick: 'Recapitulare · Capcane', title: 'Unde se greșește la LP 3',
    points: [
      { h: 'Weber', d: ['în transmisie se lateralizează !!la partea bolnavă!!, nu la cea sănătoasă'] },
      { h: 'Rinne', d: ['negativ înseamnă transmisie; în percepție rămâne pozitiv (patologic, cu valori scurtate)'] },
      { h: 'Schwabach', d: ['în transmisie osul durează mai mult (prelungit), deși pacientul aude mai prost'] },
      { h: 'Formula', d: ['în LP: I (dB) = 20 lg (I / I₀), cu I₀ = pragul fiecărei frecvențe'] },
    ],
  },
  {
    scene: 'matrixStill', anim: false, spec: 'Static: același tabel al probelor.',
    kick: 'Recapitulare · Tabelul', title: 'Tot LP-ul într-un tabel',
    table: {
      head: ['Ce', 'Ce ții minte'],
      rows: [
        ['Hipoacuziile', 'transmisie: conduct, timpan, oscioare, casa medie (otita medie) · percepție: urechea internă, nervul, căile centrale · mixtă'],
        ['Acumetria', 'cantitativă; șoaptă de la 6 m; o ureche obturată; examinatorul lateral; −1 m; voce de conversație sub 25 cm = gravă'],
        ['Diapazoanele', '128 Hz, calitative · !!Schwabach prelungit, Rinne negativ, Weber spre partea bolnavă = transmisie!!'],
        ['Audiometria', 'prag minim pe frecvențe, aerian (căști) și osos (mastoidă); 125 Hz – 8 kHz; 0 dB, trepte de 5; 1 kHz întâi'],
        ['Pragul', '20 Hz – 20 kHz; maxim 1–5 kHz; 1024 Hz: 10⁻¹⁶ W/cm²; I (dB) = 20 lg (I / I₀)'],
        ['Audiogramele', 'transmisie: aer jos, os normal · percepție: ambele jos, suprapuse · mixtă: ambele jos, aerul mai jos'],
      ],
    },
  },
];
SLIDES.push(...REC);
{
  const r0 = SLIDES.length - REC.length + 1, last = SLIDES.length;
  REC[0].hud = [`secțiunea de recapitulare · sl. ${r0}–${last}`];
  REC[0].xtra = `Cum o folosești (~30 min): spui scriptul temei 6 cu voce tare, cu cronometrul (sl. ${sS}). Unde te încurci: probele cu diapazoane pe sl. ${sSc}–${sW}, audiogramele pe sl. ${sTy}. La final: capcanele și tabelul.`;
  REC[1].hud = [`slide-urile complete: sl. ${sSc}–${at('C · Probele față în față')} · scriptul: sl. ${sS}`];
  REC[2].hud = [`detaliile: sl. ${at('B · Acumetria fonetică')}–${at('D · Înregistrarea audiogramei')}`];
  REC[3].hud = [`detaliile: sl. ${sTy}`];
  const g = SLIDES[1].sceneOpts, A = at('A · Hipoacuziile'), B = at('B · Acumetria fonetică'), Cc = at('C · Proba Schwabach'), D = at('D · Audiometrul');
  g.rows = [['A · Hipoacuziile + cele două căi', `sl. ${A}–${B - 1}`], ['B · Acumetria fonetică', `sl. ${B}`], ['C · Schwabach, Rinne, Weber', `sl. ${Cc}–${D - 1}`], ['D · Audiometria + scriptul', `sl. ${D}–${r0 - 1}`], ['Recapitulare', `sl. ${r0}–${last}`]];
  g.hot = [0, 2, 3]; g.groups = [[0, 2, 3], [3], [4]];
}
