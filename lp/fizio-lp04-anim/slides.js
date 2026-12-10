// Conținutul slide-urilor Fiziologie LP 4 (Modulul 2): electromiografia, viteza de conducere nervoasă, preparatul neuromuscular.
// Sursa: îndreptarul Disciplinei de Fiziologie (Szilágyi, Habor): „Electromiografia” (Dr. Orbán-Kis Károly, pag. 61–70, Figurile 34–42),
// „Măsurarea vitezei de conducere nervoasă” (Dr. Orbán-Kis Károly, pag. 15–19, Figurile 6–8),
// „Experiențe pe preparat neuromuscular” (Dr. Metz Júlia, Dr. Szilágyi Tibor, pag. 7–13, Figurile 1–5). La gr. 16, LP-ul a fost pe 09.12.
// Temele OSPE acoperite: 1 (electromiografia), 2 (boala neuronului motor vs miopatia), 9 (oboseala, sumația, tetanosul).

export const GLOS = [
  ['LP', 'lucrarea practică'], ['OSPE', 'examen practic obiectiv structurat (EN: objective structured practical examination)'],
  ['EMG', 'electromiografia / electromiograma (EN: electromyography)'], ['ENG', 'electroneurografia: măsurarea conducerii nervoase'],
  ['UM', 'unitatea motorie (EN: motor unit)'], ['PUM', 'potențialul de unitate motorie (EN: motor unit potential)'],
  ['PA', 'potențialul de acțiune'], ['ACh', 'acetilcolina'], ['α', 'alfa (α-motoneuronii inervează fibrele musculare scheletice)'],
  ['Na⁺', 'ionul de sodiu'], ['Ca²⁺', 'ionul de calciu'], ['Ag/AgCl', 'argint / clorură de argint (materialul electrozilor)'],
  ['µV', 'microvolți (milionimi de volt)'], ['mV', 'milivolți'], ['V', 'volți'], ['p-p', 'vârf la vârf (EN: peak to peak): amplitudinea de la minim la maxim'],
  ['ms', 'milisecunde'], ['µs', 'microsecunde'], ['s', 'secunde'], ['Hz', 'herți (cicli pe secundă)'], ['c/s', 'cicli pe secundă'],
  ['m/s', 'metri pe secundă'], ['cm', 'centimetri'], ['m', 'metri'], ['°C', 'grade Celsius'], ['ΔT', 'intervalul de timp măsurat (delta T)'],
  ['BIOPAC', 'sistemul de achiziție de date folosit la LP'], ['MP30', 'unitatea de achiziție BIOPAC pentru lecțiile EMG'], ['MP150', 'unitatea de achiziție BIOPAC pentru conducerea nervoasă'],
  ['SS2L', 'cablul BIOPAC cu electrozi pentru EMG'], ['UIM100C', 'interfața universală a sistemului MP150'], ['STM100C', 'modulul de stimulare BIOPAC'],
  ['STMISOC', 'adaptorul care izolează stimulul (siguranța subiectului)'], ['EMG100C', 'amplificatorul EMG BIOPAC'], ['EL351', 'electrodul dual de stimulare'],
  ['GND', 'masa (împământarea), EN: ground'], ['DAU', 'unitatea de achiziție de date (EN: data acquisition unit)'], ['F9', 'tasta F9: pune un semn pe traseu'],
  ['L', 'lucrul mecanic'], ['g', 'accelerația gravitațională (9,8 m/s²)'], ['h', 'înălțimea la care e ridicată greutatea'],
  ['sl.', 'slide-ul'], ['min', 'minute'], ['vs.', 'față de (versus)'], ['ex.', 'de exemplu'], ['EN', 'engleză'], ['LA', 'latină'],
];

export const TERMS = [
  ['recrut', 'recrutarea', 'activarea de UM noi (spațială) sau creșterea frecvenței lor de descărcare (temporală)'],
  ['sumați', 'sumația', 'adunarea a două contracții când al doilea stimul vine înainte de relaxare'],
  ['izometric', 'contracția izometrică', 'mușchiul se contractă fără să-și schimbe lungimea'],
  ['izotonic', 'contracția izotonică', 'mușchiul se scurtează sau se alungește contra unei rezistențe constante'],
  ['interferențial', 'traseul interferențial', 'traseu EMG atât de dens încât PUM nu se mai disting și nu rămâne linie de bază'],
  ['fibrilați', 'fibrilația', 'descărcarea spontană a unei fibre musculare denervate (se vede doar pe EMG)'],
  ['fasciculați', 'fasciculația', 'descărcarea spontană a unei UM întregi (axon supraviețuitor); se vede clinic'],
  ['polifazic', 'potențialul polifazic', 'PUM cu multe faze (schimbări de sens)'],
  ['miopati', 'miopatia', 'boala fibrei musculare (EN: myopathy)'],
  ['reinerv', 'reinervarea', 'preluarea fibrelor denervate de ramuri noi ale axonilor sănătoși'],
  ['mielin', 'teaca de mielină', 'învelișul izolant al axonului, care grăbește conducerea'],
  ['artefact', 'artefactul de stimulare', 'semnalul produs direct de stimulul electric, nu de nerv'],
  ['secus', 'secusa', 'contracția unică a mușchiului la un singur stimul (EN: twitch)'],
  ['superpozi', 'superpoziția', 'a doua secusă pornește înainte de relaxarea primei și se suprapune peste ea'],
  ['tetano', 'tetanosul', 'contracția susținută la stimuli repetați, rapizi (EN: tetanus)'],
  ['subtetanic', 'frecvența subtetanică', 'frecvență prea mică pentru tetanos'],
  ['gastrocnemian', 'mușchiul gastrocnemian', 'mușchiul gambei (LA: musculus gastrocnemius)'],
  ['sciatic', 'nervul sciatic', 'nervul mare al membrului inferior (LA: nervus ischiadicus)'],
  ['Ringer', 'soluția Ringer', 'soluție salină cu compoziție apropiată de lichidul extracelular'],
  ['brahioradial', 'mușchiul brahioradial', 'flexor al antebrațului, pe partea laterală (LA: musculus brachioradialis)'],
  ['joncțiun', 'joncțiunea neuromusculară', 'sinapsa dintre axonul motor și fibra musculară (placa motorie)'],
];

const SE = ['îndreptar, „Electromiografia”, pag. 61–65'];
const SB = ['îndreptar, „Electromiografia”, pag. 66–70 (lucrarea cu BIOPAC)'];
const SV = ['îndreptar, „Măsurarea vitezei de conducere nervoasă”, pag. 15–19'];
const SN = ['îndreptar, „Experiențe pe preparat neuromuscular”, pag. 7–13'];
const T1 = ['tematica OSPE, tema 1 (în tematică: materialul LP 2026, pag. 1–5) · aici îndreptarul, pag. 61–65'];
const T2 = ['tematica OSPE, tema 2 (îndreptar p. 35–37 în ediția din tematică) · aici pag. 64, Figura 36'];
const T9 = ['tematica OSPE, tema 9 · îndreptar, „Experiențe pe preparat neuromuscular”, pag. 7–13'];

export const SLIDES = [
  {
    deckName: 'Fiziologie · LP 4 · EMG, conducerea nervoasă, preparatul neuromuscular',
    scene: 'cover4', anim: false, spec: 'Static: un traseu EMG interferențial, antebrațul cu stimularea pe nervul ulnar și o miogramă cu sumație.',
    kick: 'Fiziologie · LP 4 · Modulul 2', title: 'Cum comandă nervul mușchiul și cum o măsori',
    hud: ['îndreptarul de LP (Szilágyi, Habor) · gr. 16: LP din 09.12'],
    points: [
      { h: 'Electromiografia', d: ['unitatea motorie, aparatul, cele 3 trasee + ritmul Piper'] },
      { h: 'Neuropatie vs miopatie', d: ['ce arată EMG-ul în fiecare'] },
      { h: 'Viteza de conducere nervoasă', d: ['nervul ulnar, v = d / ΔT'] },
      { h: 'Preparatul neuromuscular', d: ['secusa, sumația, tetanosul, oboseala'] },
    ],
  },
  {
    scene: 'guide', anim: false, spec: 'Static: benzile cu părțile deck-ului și intervalele de slide-uri; părțile cu teme OSPE cu galben.',
    sceneOpts: { rows: [], hot: [], groups: [] },
    kick: 'Înainte să începi', title: 'Trei teme OSPE într-un singur LP',
    hud: ['tematica OSPE Fiziologie, Modulul 2 (2026–2027)'],
    points: [
      { h: 'Tema 1: electromiografia', d: ['!!aparatul, tehnica și traseele EMG!!; scriptul e la finalul părții A'] },
      { h: 'Tema 2: neuron motor vs miopatie', d: ['fibrilații, fasciculații, PUM ample vs mici și scurte, traseu interferențial redus'] },
      { h: 'Tema 9: oboseala, sumația, tetanosul', d: ['preparatul neuromuscular (partea E) + recrutarea din partea A'] },
      { h: 'Restul LP-ului', d: ['lucrarea cu BIOPAC (C) și viteza de conducere nervoasă (D)'] },
      { h: 'Recapitularea', d: ['ultimele slide-uri: din ele repeți în zilele de recap'] },
    ],
    xtra: 'Formatul stației OSPE de Fiziologie (fișa, baremul) nu l-am găsit încă, deci scripturile urmează tematica: boala, proba care o arată, ce iese anormal și de ce. Materialul LP 2026 citat la tema 1 e pe fizioms.ro (cu parolă); aici e capitolul din îndreptar. Când apar, deck-ul se aliniază la ele.',
  },

  // ---------------- A · UNITATEA MOTORIE ȘI EMG ----------------
  {
    scene: 'motorUnit', anim: false, spec: 'Static: măduva în secțiune cu doi α-motoneuroni (A portocaliu, B roz); axonii lor se ramifică spre fibre amestecate în același fascicul. Punctul 1 aprinde UM A; 2 pastila cu 600 fibre / UM; 3 pastilele 2000 vs ~10; 4 chenarul pe zona unde fibrele se amestecă.',
    kick: 'A · Unitatea motorie', title: 'Un motoneuron și toate fibrele lui',
    hud: T1,
    points: [
      { h: 'Unitatea motorie (UM; EN: motor unit)', d: ['!!un α-motoneuron + toate fibrele musculare inervate de el!!', 'axonul se ramifică de mai multe ori și inervează mai multe fibre'] },
      { h: 'Câte fibre are o UM', d: ['~250 milioane fibre musculare, dar doar ~420 000 motoneuroni → în medie ~600 fibre / UM'] },
      { h: 'Mărimea UM ține de funcție', d: ['mușchi mari, forță mare, coordonare mai puțin fină: până la !!2000 fibre / UM!!', 'mișcări foarte fine (mușchii oculari): ~10 fibre / UM'] },
      { h: 'UM se suprapun', d: ['fibrele unei UM stau aproape, dar întotdeauna se amestecă cu ale altor UM (Figura 34)'] },
    ],
  },
  {
    scene: 'nmjSignal', anim: true, beatDur: 6,
    spec: 'Piele sus cu doi electrozi de suprafață, un ac până între fibre, 5 fibre (UM 1 portocaliu, UM 2 roz), ecran jos. Punctul 1: impulsul (cometă) urcă pe axonul UM 1 până la plăci, punctele de ACh coboară pe fibră, depolarizarea (galben) se întinde de la placă spre ambele capete. Punctul 2: activarea se repetă în buclă, arcuri punctate pleacă spre piele, pe ecran se desenează un traseu simplu. Punctul 3: toate fibrele UM 1 aprinse deodată, UM 2 estompată. Punctul 4: UM 1 și UM 2 descarcă alternativ, pe ecran un traseu mai bogat.',
    kick: 'A · De la impuls la semnalul EMG', title: 'Ce prinde, de fapt, electrodul',
    hud: SE,
    points: [
      { h: 'De la nerv la mușchi', d: ['PA al neuronului → !!acetilcolină!! la placa neuromotorie → receptori nicotinici → depolarizarea fibrelor → contracția'] },
      { h: 'Ce înregistrezi', d: ['!!câmpul electric al depolarizării!!: cu electrozi pe piele sau, mult mai sensibil, cu electrozi inserați în mușchi'] },
      { h: 'UM: cea mai mică unitate comandată', d: ['activarea UM contractă toate fibrele ei; e cea mai mică unitate funcțională pe care sistemul nervos o mai comandă separat'] },
      { h: 'Semnalul mioelectric', d: ['suma activității electrice a tuturor UM activate'] },
    ],
  },
  {
    scene: 'recruit', anim: true, beatDur: 7,
    spec: '6 UM, de la mică (sus, teal) la mare (jos, roșu), fiecare cu rândul ei de descărcări; bara de forță în dreapta. Punctul 1: un cursor merge de la stânga la dreapta; UM intră pe rând, de la mică la mare, și forța crește în trepte. Punctul 2: aceeași imagine, UM mici încadrate. Punctul 3: toate UM active, cursorul merge din nou și descărcările se îndesesc spre dreapta; forța mai crește puțin. Punctul 4: jos, miograma cu doi stimuli: al doilea vine înainte de relaxare și contracțiile se adună (o secusă simplă punctată, pentru comparație).',
    kick: 'A · Recrutarea', title: 'Mai multă forță: mai multe UM, apoi mai des',
    hud: SE,
    points: [
      { h: 'Recrutarea spațială', d: ['!!crește numărul de UM active!!: principalul mecanism de creștere a forței', 'UM nu intră la întâmplare, ci după „principiul de mărime”: întâi cele mici'] },
      { h: 'De ce intră întâi cele mici', d: ['motoneuronul lor are pragul mai apropiat de potențialul de repaus', 'așa sunt posibile mișcările cu forță mică și coordonare fină (scris, pian)'] },
      { h: 'Recrutarea temporală', d: ['!!crește frecvența de descărcare!!; apare de obicei când aproape toate UM au fost recrutate', 'UM lente (de obicei mici) lucrează la frecvențe mai joase'] },
      { h: 'Sumația', d: ['un nou PA stimulează fibra !!înainte ca ea să se relaxeze!! → forța fiecărei UM crește cu frecvența'] },
    ],
  },
  {
    scene: 'effort', anim: true, beatDur: 6,
    spec: '3 UM mici, lente (teal) și 3 UM mari, rapide (roșu), cu rânduri de descărcări care se desenează de la stânga la dreapta. Punctul 1 (mers): doar UM mici. Punctul 2 (alergare): intră și UM mari. Punctul 3 (mușchi obosit): descărcările UM mici scad în înălțime și intră pe rând UM mari. Punctul 4: stânga, toate UM descarcă deodată (sprint); dreapta, UM descarcă pe rând (maraton).',
    kick: 'A · UM la efort', title: 'Ce UM lucrează la mers, la alergare și la oboseală',
    hud: SE,
    points: [
      { h: 'Efort mic (mers)', d: ['frecvența de descărcare a motoneuronilor depinde de intensitatea efortului (forța pe contracție, apoi contracțiile pe minut)', 'la efort mic, UM lente sunt folosite preferențial: au pragul mic'] },
      { h: 'Efort mare (alergare)', d: ['se recrutează și UM mari, rapide'] },
      { h: 'Mușchiul obosit', d: ['neobosit: lucrează numărul minim de UM care ajunge pentru forța cerută', 'UM mici obosesc → se racolează tot mai multe UM mari → !!pentru aceeași forță, mai multe UM active!!'] },
      { h: 'Atleții', d: ['forță explozivă (sprint, haltere): recrutează aproape simultan toate UM', 'efort susținut (maraton): recrutare asincronă; unele UM lucrează, altele se refac'] },
    ],
  },
  {
    scene: 'contractions', anim: false, spec: 'Static: patru panouri cu brațul și bicepsul: izometrică (pumn strâns, unghi fix), izotonică (gantera, săgeți de lungime), concentrică (bicepsul scurtat, săgeată în sus), excentrică (bicepsul alungit, săgeată în jos); se aprinde panoul punctului.',
    kick: 'A · Tipurile de contracție', title: 'Patru feluri de contracție, din tabelul LP-ului',
    hud: ['îndreptar, „Electromiografia”, pag. 62 (Definiții)'],
    points: [
      { h: 'Izometrică', d: ['lungimea mușchiului și unghiul articulației !!nu se modifică!! · ex. strângerea pumnului'] },
      { h: 'Izotonică', d: ['rezistență constantă, se modifică lungimea mușchiului · ex. ridicarea unei greutăți'] },
      { h: 'Concentrică', d: ['mușchiul !!se scurtează activ!! · ridicarea greutății'] },
      { h: 'Excentrică', d: ['mușchiul !!se alungește activ!! · coborârea greutății'] },
    ],
  },
  {
    scene: 'emgDevice', anim: false, spec: 'Static: piele + mușchi cu doi electrozi de suprafață la 4–5 cm și un ac; fire spre amplificator (triunghi); de acolo spre ecran și difuzor; jos, stimulatorul cu fulger. Se aprinde blocul punctului.',
    kick: 'A · Electromiograful', title: 'Cinci părți: electrozi, amplificare, afișare, difuzor, stimulare',
    hud: T1,
    why: 'EMG-ul studiază activitatea bioelectrică a mușchiului striat, în repaus și în contracție, în condiții normale și patologice.',
    points: [
      { h: 'Electrozii de culegere (Ag/AgCl)', d: ['de suprafață: plăcuțe de argint, două, la !!4–5 cm!! una de alta, de obicei la capătul proximal și distal al mușchiului', 'de profunzime: ace sterile, inserate în mușchi după dezinfecție'] },
      { h: 'Amplificarea', d: ['mărește biocurenții; contează mai ales la cei spontani, foarte mici (~100 µV)'] },
      { h: 'Afișarea', d: ['monitor sau hârtie'] },
      { h: 'Difuzorul', d: ['redă semnalele bioelectrice musculare ca sunete'] },
      { h: 'Stimularea (stimulodetecția)', d: ['parametrii UM, excitabilitatea și conductibilitatea nervoasă', 'impulsuri de 100–200 ms, 60–100 V, după subiect'] },
    ],
    xtra: 'În LP, la stimulare scrie 100–200 ms. Stimulii pentru nervi durează de obicei zecimi de milisecundă (chiar la LP-ul de conducere nervoasă: 200 µs). La examen dai varianta din LP.',
  },
  {
    scene: 'emgTech', anim: false, spec: 'Static: cușca Faraday cu pacientul așezat și electrozii pe braț, termometrul cu 21–24 °C, ecranul și difuzorul alături; jos, planul repaus → gradat → maxim cu opoziție. Se aprinde partea punctului; la punctul 4 ecranul arată traseul interferențial.',
    kick: 'A · Tehnica de examinare', title: 'Cum decurge examenul EMG',
    hud: T1,
    points: [
      { h: 'Condițiile', d: ['camera la !!21–24 °C!!: mai rece, frisoanele modifică traseul', 'înregistrarea într-o cameră Faraday, fără zgomot electromagnetic'] },
      { h: 'Pacientul și examinatorul', d: ['i se explică examenul, să nu intre cu frică; poziție comodă, șezând sau culcat, ca să se relaxeze', 'examinatorul: calm, cu tact, dar ferm; își face un plan al mușchilor'] },
      { h: 'În repaus', d: ['deschide difuzorul și urmărește difuzorul și afișajul: există sau nu activitate electrică?'] },
      { h: 'În contracție', d: ['cu electrodul de profunzime urmărește !!durata, forma, amplitudinea și frecvența PUM!!', 'forța crește gradat până la maximum; la final, contracție maximă la care examinatorul se opune'] },
    ],
  },
  {
    scene: 'traces', anim: true, beatDur: 6,
    spec: 'Patru rânduri de hârtie, fiecare cu pumnul și bara de forță în stânga: la punctul k se desenează traseul k de la stânga la dreapta. 1 simplu: PUM rare, separate; 2 intermediar: mai dese, mai mari; 3 interferențial: atât de dens că nu mai rămâne linie de bază; 4 Piper: oscilații mari, regulate (tind spre sincron). Rândurile viitoare sunt estompate.',
    kick: 'A · Traseele EMG', title: 'Trei trasee + ritmul Piper, după cât de tare strângi',
    hud: T1,
    why: 'Cu cât forța crește, cu atât traseul se îmbogățește: întâi vezi PUM separate, apoi activitatea mai multor UM se adună, până nu mai rămâne linie izoelectrică.',
    points: [
      { h: 'Traseul simplu (contracție ușoară)', d: ['potențiale mono- sau bifazice: !!200–400 µV, 3–4 ms, 4–10 cicli/s!!', 'mare importanță clinică: pe el analizezi durata, forma, amplitudinea și frecvența'] },
      { h: 'Intermediar (simplu accelerat; contracție medie)', d: ['15–25 cicli/s, 500–600 µV: traseul se îmbogățește prin sumația activității mai multor UM'] },
      { h: 'Interferențial (contracție maximă)', d: ['descărcări atât de dese încât !!nu rămân porțiuni izoelectrice!!; amplitudine 1000–1200 µV, chiar 2000 µV'] },
      { h: 'Ritmul Piper (varianta interferențialului: maximă, cu contrapresiune)', d: ['la efortul limită motoneuronii periferici !!tind să descarce sincron!!, 45–60 cicli/s'] },
    ],
  },
  {
    scene: 'tracesStill', layout: 'script', anim: false, spec: 'Cele trei trasee EMG + ritmul Piper, fixe, lângă scriptul cronometrat.',
    kick: 'A · La OSPE · Tema 1', title: 'Ce spui cu voce tare: electromiografia',
    hud: ['script de ~2–3 minute · formatul stației nu e încă publicat'],
    script: [
      { tm: 'Ce e', at: '0:00–0:30', tx: '**Electromiografia** studiază activitatea bioelectrică a mușchiului striat, în repaus și în contracție, normal și patologic. Unitatea motorie e un **α-motoneuron cu toate fibrele lui**; acetilcolina acționează pe receptorii nicotinici și depolarizează fibrele. EMG-ul culege !!câmpul electric al depolarizării!!; suma UM active e semnalul mioelectric.' },
      { tm: 'Aparatul', at: '0:30–1:00', tx: 'Electromiograful are **electrozi de culegere** Ag/AgCl, de suprafață (doi, la 4–5 cm) sau de profunzime (ace sterile), un sistem de **amplificare** (biocurenții spontani au ~100 µV), **afișare**, **difuzor** și un sistem de **stimulare**.' },
      { tm: 'Tehnica', at: '1:00–1:25', tx: 'Camera are **21–24 °C**, ca frisoanele să nu modifice traseul, și e o cameră Faraday. Pacientul e relaxat, șezând sau culcat. Ascult și privesc întâi în repaus, apoi cer o contracție crescută gradat până la maximum, la final cu opoziția mea.' },
      { tm: 'Traseele', at: '1:25–2:20', tx: 'În contracție ușoară apare **traseul simplu**: potențiale mono- sau bifazice de !!200–400 µV, 3–4 ms, 4–10 cicli/s!!. În contracție medie, **traseul intermediar**: 15–25 cicli/s, 500–600 µV. La contracție maximă, **traseul interferențial**, fără porțiuni izoelectrice, 1000–1200 µV. Cu contrapresiune apare **ritmul Piper**, o variantă a interferențialului: descărcări care tind să fie sincrone, 45–60 cicli/s.' },
      { tm: 'De ce', at: '2:20–2:45', tx: 'Traseul se îmbogățește pentru că forța crește prin **recrutare spațială** (intră tot mai multe UM, întâi cele mici, după principiul de mărime) și prin **recrutare temporală** (crește frecvența de descărcare).' },
    ],
    durs: [12, 10, 10, 16, 9],
  },

  // ---------------- B · BOALA NEURONULUI MOTOR VS MIOPATIA ----------------
  {
    scene: 'fig36', sceneOpts: { mode: 'struct' }, anim: false,
    spec: 'Static (Figura 36): trei coloane cu măduva, doi motoneuroni (A maro, B roz) și fibrele lor. A normal: fibrele amestecate. B denervat: neuronul A tăiat cu X, axonul lui punctat, două fibre subțiri, palide (atrofiate), una reinervată de B (ramură roșie). C miopatie: neuronii normali, trei fibre subțiri, palide. Sub ele, estompate, traseele din figură. Se aprinde coloana punctului.',
    kick: 'B · Normal, denervat, miopatie', title: 'Unde e boala: în motoneuron sau în fibră',
    hud: T2,
    points: [
      { h: 'Mușchiul normal', d: ['fiecare motoneuron are fibrele lui, amestecate cu ale celuilalt'] },
      { h: 'Boala neuronului motor (denervare)', d: ['fibrele neuronului afectat !!se atrofiază!!', 'neuronii rămași reinervează unele dintre ele → !!UM mai mari!!: un motoneuron activează mai multe fibre deodată'] },
      { h: 'Boala musculară (miopatia)', d: ['!!scade numărul fibrelor din fiecare UM!!; numărul PUM, în general, nu scade'] },
    ],
  },
  {
    scene: 'fig36', sceneOpts: { mode: 'trace' }, anim: false,
    spec: 'Static (Figura 36, jos): 3 rânduri (repaus, contracție ușoară, contracție maximă) × 3 coloane (normal, denervat, miopatie). Normal: linie; PUM bifazice; interferențial dens. Denervat: fibrilații mici; o undă gigantă; câteva PUM mari, separate (interferențial redus). Miopatie: o fibrilație; PUM mici, polifazice; traseu dens, cu amplitudine mică (interferențial prezent). Se aprinde rândul punctului.',
    kick: 'B · Ce arată EMG-ul', title: 'Același mușchi, trei trasee, trei povești',
    hud: T2,
    points: [
      { h: 'În repaus', d: ['normal: fără activitate', 'denervat: !!fibrilații!! (fibrele denervate se descarcă spontan); axonii supraviețuitori pot descărca spontan → fasciculații (fenomen clinic)'] },
      { h: 'Contracție ușoară', d: ['neuropatie: !!unde gigante!! (PUM ample: UM mărite prin reinervare)', 'miopatie: !!PUM mici, scurte!!, polifazice'] },
      { h: 'Contracție maximă', d: ['neuropatie: !!traseul interferențial e mult redus!!', 'miopatie: traseul interferențial rămâne prezent, dar cu amplitudine mică'] },
    ],
    xtra: 'Interferențialul e redus în neuropatie pentru că au rămas mai puțini motoneuroni care pot descărca. Pe Figura 36 apare o fibrilație și la miopatie (textul LP nu o comentează); diferența-cheie rămâne PUM-ul: amplu în neuropatie, mic și scurt în miopatie.',
  },
  {
    scene: 'fig36Still', layout: 'script', anim: false, spec: 'Figura 36 (structura + trasee), fixă, lângă scriptul cronometrat.',
    kick: 'B · La OSPE · Tema 2', title: 'Ce spui cu voce tare: boala neuronului motor vs miopatia',
    hud: ['script de ~2–3 minute · formatul stației nu e încă publicat'],
    script: [
      { tm: 'Bolile', at: '0:00–0:30', tx: 'În **boala neuronului motor** e afectat α-motoneuronul: fibrele lui se atrofiază, iar neuronii rămași reinervează unele dintre ele, deci !!UM devin mai mari!!. În **miopatie** boala e în fibră: scade numărul fibrelor din fiecare UM, dar numărul PUM, în general, nu scade.' },
      { tm: 'Proba', at: '0:30–0:50', tx: 'Le deosebesc prin **electromiografie cu electrod de profunzime**: urmăresc mușchiul în repaus, în contracție ușoară și în contracție maximă.' },
      { tm: 'Neuropatia', at: '0:50–1:40', tx: 'În repaus apar **fibrilații**, pentru că fibrele denervate se descarcă spontan; axonii supraviețuitori pot descărca spontan și dau **fasciculații**. În contracție ușoară apar **unde gigante**, adică PUM ample, pentru că un motoneuron activează acum mai multe fibre deodată. La contracție maximă !!traseul interferențial e mult redus!!.' },
      { tm: 'Miopatia', at: '1:40–2:20', tx: 'În miopatie, în contracție ușoară, PUM sunt !!mici, scurte și polifazice!!, pentru că fiecare UM are mai puține fibre. Numărul PUM nu scade, așa că la contracție maximă **traseul interferențial rămâne prezent**, dar cu amplitudine mică.' },
      { tm: 'Concluzia', at: '2:20–2:40', tx: 'Pe scurt: PUM **ample** și interferențial **redus** înseamnă neuropatie; PUM **mici și scurte**, cu interferențial prezent, înseamnă miopatie.' },
    ],
    durs: [11, 7, 15, 12, 8],
  },

  // ---------------- C · LUCRAREA CU BIOPAC ----------------
  {
    scene: 'biopac1', anim: true, beatDur: 6,
    spec: 'Stânga: brațul cu bicepsul, doi electrozi pe biceps și electrodul de masă pe antebraț, cablurile spre MP30. Dreapta: ecranul. Punctul 1: montajul aprins. Punctul 2: EMG-ul brut se desenează în 4 salve tot mai înalte, cu un cronometru de 30 s. Punctul 3: sub el se desenează curba integrată (4 cocoașe tot mai mari); aria sub ultima e hașurată. Punctul 4: jos, trei gantere tot mai mari și difuzorul.',
    kick: 'C · BIOPAC · Bicepsul', title: 'Lesson 1: bicepsul, de la repaus la maxim',
    hud: SB,
    why: 'Obiectivele lucrării: vezi tonusul (activitatea bazală în repaus), compari brațul dominant cu cel nedominant, urmărești recrutarea, compari contracția izotonică cu cea izometrică și asculți „sunetele” EMG.',
    points: [
      { h: 'Montajul', d: ['MP30 + cablul SS2L, electrozi de unică folosință cu gel, pe bicepsul mâinii dominante (Figura 38)', 'șezând, mâna relaxată, sprijinită; nu privește monitorul, nu se mișcă, fără ceas sau brățară'] },
      { h: 'Setup și Record 1A', d: ['Setup: 15 s, câteva strângeri de pumn', '1A: 30 s, !!4 strângeri izometrice, tot mai puternice, ultima maximă!!'] },
      { h: 'Compute 1B', d: ['sub traseu apare curba integrată EMG (Figura 39)', 'notezi min, max, p-p și aria de sub curbă; repeți pe brațul celălalt (Redo 1A)'] },
      { h: 'Record 1C și 1D', d: ['1C: greutăți tot mai mari, flexia antebrațului până la 90°; notezi p-p și aria, calculezi lucrul mecanic L = m·g·h', '1D: asculți EMG-ul la difuzor'] },
    ],
  },
  {
    scene: 'biopac2', anim: false, spec: 'Static: brațul cu doi electrozi pe biceps și doi pe triceps; ecranul cu 4 canale (EMG biceps, EMG triceps, cele două curbe integrate, 4 salve, tricepsul mai mic); jos, masa cu săgeata în jos (apeși) și în sus (ridici) și antebrațul cu electrozii pe brahioradial. Se aprinde partea punctului.',
    kick: 'C · BIOPAC · Antagoniștii', title: 'Lesson 2: bicepsul și tricepsul împreună',
    hud: SB,
    points: [
      { h: 'Montajul (Lesson 2)', d: ['electrozi pe biceps și pe triceps, la mâna dominantă (Figura 40); Setup: 15 s'] },
      { h: 'Record 2A', d: ['4 strângeri de pumn, tot mai puternice: !!EMG biceps, EMG triceps și curbele lor integrate!! (Figura 41)'] },
      { h: 'Setup și Record 2B', d: ['mâinile pe masă: apeși în jos cu palmele, apoi pui mâinile sub masă și încerci s-o ridici; câteva repetări'] },
      { h: 'Mușchi de mărime diferită', d: ['muți electrozii de pe triceps pe brahioradial și repeți (Redo 2B) cu strângeri de pumn'] },
    ],
    xtra: 'Pe Figura 41, la strângerea pumnului apare activitate pe ambii mușchi. La 2B lucrează pe rând extensorul (când apeși) și flexorul (când ridici masa): așa se vede antagonismul.',
  },
  {
    scene: 'fatigue2C', anim: true, beatDur: 6,
    spec: 'Ecranul cu EMG-ul tricepsului (verde) și curba integrată (galben), 30 s. Punctul 1: traseele se desenează de la stânga la dreapta; amplitudinea crește lent. Punctul 2: o săgeată roșie arată creșterea. Punctul 3: o linie punctată roșie la ~70% din timp, cu eticheta F9.',
    kick: 'C · BIOPAC · Oboseala', title: 'Record 2C: ții greutatea până obosești',
    hud: SB,
    points: [
      { h: 'Record 2C', d: ['electrozii din nou pe triceps; în picioare, cu greutatea cea mai mare, brațul la orizontală, 30 s'] },
      { h: 'Ce urmărești', d: ['teoria din LP: în mușchiul obosit, aceeași forță cere !!tot mai multe UM!!'] },
      { h: 'Semnul F9', d: ['când simți oboseala subiectivă, apeși F9: apare un semn deasupra traseului; apoi analizezi traseul în fișa de lucru'] },
    ],
    xtra: 'LP-ul nu descrie ce traseu ar trebui să iasă la 2C. Din teoria despre recrutare rezultă că activitatea EMG crește pe măsură ce obosești: asta arată desenul.',
  },

  // ---------------- D · VITEZA DE CONDUCERE NERVOASĂ ----------------
  {
    scene: 'fibers', anim: true, beatDur: 6,
    spec: 'Sus: un axon gros, mielinizat (manșoane albe, noduri între ele); dedesubt: un axon subțire, nemielinizat; linia de sosire în dreapta. Punctul 1: o formă de PA merge pe axonul gros cu aceeași înălțime. Punctul 2: impulsul sare din nod în nod pe axonul gros și ajunge, în timp ce pe cel subțire înaintează încet, continuu. Punctul 3: jos, secțiunea prin nerv (fibre de mărimi diferite) și PA-urile fibrelor (gri, la latențe diferite) care se adună în PA compus (albastru). Punctul 4: două manșoane de mielină roșii (lezate): impulsul încetinește acolo.',
    kick: 'D · Viteza de conducere', title: 'Cât de repede merge impulsul și de ce',
    hud: SV,
    why: 'Viteza potențialului de acțiune compus arată starea de sănătate a nervului.',
    points: [
      { h: 'Potențialul de acțiune', d: ['curentul intră în neuron dinspre electrodul pozitiv și iese la cel negativ; dacă aduce membrana la prag → PA', 'odată pornit, !!se propagă nealterat!!: viteză și amplitudine constante'] },
      { h: 'De ce depinde viteza', d: ['de !!diametrul fibrei și de mielină!!: groase, mielinizate = rapide (fibrele motorii ale mușchilor scheletici); subțiri, nemielinizate = lente (filetele viscerosenzitive)'] },
      { h: 'Potențialul de acțiune compus', d: ['nervul periferic e mixt: suma PA ale tuturor fibrelor lui', 'viteza lui depinde în primul rând de fibrele rapide (de obicei ale motoneuronilor)'] },
      { h: 'Bolile nervului', d: ['leziunea mielinei, distrugerea neuronilor sau compresia nervului !!scad viteza!!', 'dar viteza rămâne aproape normală până la o distrugere masivă'] },
    ],
  },
  {
    scene: 'engSetup', anim: false, spec: 'Static: brațul stâng întins (cotul, antebrațul, mâna) cu nervul ulnar galben; electrodul dual de stimulare deasupra cotului (punct roșu = +), masa lângă cot, electrodul dublu de înregistrare la încheietură (și unul punctat sub cot); săgeata distanței între mijlocul electrozilor; jos, panoul de siguranță cu un om, drumul curentului prin piept tăiat cu X. Se aprinde partea punctului.',
    kick: 'D · Montajul pe nervul ulnar', title: 'Unde pui electrozii și ce nu faci niciodată',
    hud: SV,
    points: [
      { h: 'De ce nervul ulnar', d: ['nerv relativ mare, acces ușor la antebraț, ideal pentru stimulare', 'viteza medie: !!45–60 m/s!!'] },
      { h: 'Stimularea', d: ['electrodul dual deasupra cotului, în șanțul ulnar; !!roșu = pozitiv!!; de preferat brațul stâng; gel, bandă adezivă'] },
      { h: 'Înregistrarea și masa', d: ['electrod autoadeziv dublu la încheietură (opțional încă unul sub cot, pentru două puncte); masa (GND) lângă cot, de preferat deasupra'] },
      { h: 'Siguranța', d: ['stimulatorul STMISOC dă până la 200 V p-p: !!niciodată electrozi pe ambele părți ale corpului!!', 'aproape unul de altul, departe de cord, de aceeași parte; începi cu amplitudinea cea mai mică și o crești treptat'] },
    ],
  },
  {
    scene: 'engRecord', anim: true, beatDur: 7,
    spec: 'Stânga: butonul de intensitate cu acul. Dreapta: hârtia cu 0–20 ms. Jos: stimulul (1 ms întârziere, pulsul de 10 V, 200 µs). Punctul 1: panoul stimulului aprins, butonul la 0%, pe hârtie doar artefactul. Punctul 2: acul urcă în trepte 0 → 10 → 20 → 30 → 40%; la fiecare treaptă apare o înregistrare nouă (cele vechi estompate); de la 30% apar deflexiunile, la 40% răspunsul e complet. Punctul 3: zona de la ~5 ms încercuită.',
    kick: 'D · Setările și pragul', title: 'Crești intensitatea până răspunde nervul',
    hud: SV,
    points: [
      { h: 'Setările (Nerve_conduction.gtl)', d: ['canalul 1, 10 000 Hz, înregistrare de 20 ms', 'la Start: stimul dreptunghiular de 10 V, 200 µs (0,2 ms), după o întârziere de 1 ms'] },
      { h: 'Pragul', d: ['intensitatea STM100C pornește de la 0% și crește între înregistrări până la prag: de obicei !!20–50%!!, la unii chiar 90%'] },
      { h: 'Cum recunoști pragul', d: ['apar deflexiuni față de linia 0 la !!~5 ms după stimulare!! (Figura 8)'] },
    ],
  },
  {
    scene: 'engCalc', anim: true, beatDur: 6,
    spec: 'Hârtia cu traseul tipic (Figura 8): artefactul bifazic la 1 ms, prima undă pozitivă la ~5–7 ms, apoi deflexiunea mare negativă 7–17 ms. Punctul 1: artefactul încercuit. Punctul 2: prima undă pozitivă încercuită (verde) + eticheta deflexiunii mari. Punctul 3: o săgeată roșie crește de la vârful artefactului (1 ms) la începutul undei pozitive (5,6 ms): ΔT = 4,6 ms. Punctul 4: formula și calculul de jos aprinse.',
    kick: 'D · Calculul vitezei', title: 'v = distanța / ΔT',
    hud: SV,
    points: [
      { h: 'Artefactul de stimulare', d: ['undă bifazică, ascuțită, la 1 ms de la începutul înregistrării'] },
      { h: 'PA compus al nervului ulnar', d: ['!!prima undă pozitivă după artefact!! (~5 ms)', 'deflexiunea mare negativă (7–17 ms pe Figura 8) vine din mișcarea degetelor, lângă electrod'] },
      { h: 'ΔT și distanța', d: ['ΔT: de la vârful pozitiv al artefactului la începutul undei pozitive', 'distanța: cu metrul, pe piele, între mijlocul electrodului de stimulare și mijlocul celui de înregistrare'] },
      { h: 'Viteza', d: ['!!v = distanța / ΔT!!; repeți de 3–5 ori și faci media', 'compari mediile mai multor subiecți și explici diferențele'] },
    ],
    xtra: 'Exemplul de pe desen (d = 25 cm) e ales de noi, ca să vezi unitățile: cm în m, ms în s. ΔT = 4,6 ms e citit de pe Figura 8 din LP. LP-ul spune doar că viteza depinde de mai mulți factori; de obicei se discută temperatura membrului, vârsta și înălțimea.',
  },

  // ---------------- E · PREPARATUL NEUROMUSCULAR ----------------
  {
    scene: 'nmjChain', anim: true, beatDur: 7,
    spec: 'Terminația axonului (galbenă) sus, cu vezicule și două canale de Ca²⁺ (mov); fanta; membrana mușchiului cu 4 receptori nicotinici (perechi albastre); jos, 4 sarcomere. Punctul 1: static, eticheta „fără activitate spontană”. Punctul 2: impulsul coboară pe axon, Ca²⁺ intră prin canale, 4 vezicule coboară la membrană și ACh (puncte galbene) iese în fantă. Punctul 3: ACh ajunge la receptori, canalele se deschid, Na⁺ (portocaliu) intră. Punctul 4: o bandă galbenă (PA) se întinde pe membrană, apare Ca²⁺ în fibră și sarcomerele se scurtează (liniile Z se apropie).',
    kick: 'E · Joncțiunea neuromusculară', title: 'Lanțul de la impulsul nervos la contracție',
    hud: SN,
    points: [
      { h: 'Mușchiul scheletic', d: ['!!nu are activitate spontană!!: se contractă fiziologic doar prin nervii motori', 'celulele unei UM se contractă sincron'] },
      { h: 'În terminația axonului', d: ['PA (propagare autoregenerativă, neatenuată) deschide !!canale de calciu voltaj-dependente!! → Ca²⁺ intră → veziculele eliberează acetilcolina'] },
      { h: 'Pe membrana musculară', d: ['ACh se leagă de !!receptorii nicotinici!!: canale ionice dependente de liganzi → curent cationic mixt, mai ales Na⁺ → depolarizare'] },
      { h: 'Până la contracție', d: ['la prag → PA muscular → canale de calciu → crește Ca²⁺ în citosol → contracția', 'cuplarea electro-contractilă e aceeași ca la inimă'] },
    ],
  },
  {
    scene: 'frogPrep', anim: false, spec: 'Static: preparatul in vitro de sus în jos (bontul coloanei, nervul sciatic galben, bontul femurului, genunchiul, gastrocnemianul, tendonul lui Achile cu ața); electrozii indirecți sub nerv și directi pe mușchi; în dreapta sus panoul „in situ”; jos pastila cu stimulii. Se aprinde partea punctului.',
    kick: 'E · Preparatul neuromuscular', title: 'Nervul sciatic și gastrocnemianul de broască',
    hud: SN,
    points: [
      { h: 'In vitro', d: ['după anestezie și decapitare se prepară: bontul coloanei, !!nervul sciatic!!, bontul femurului (2 cm), genunchiul și !!gastrocnemianul!!, cu ață pe tendonul lui Achile', 'nervul se udă cu soluție Ringer, să nu se usuce'] },
      { h: 'In situ', d: ['după anestezie și decapitare, măduva spinării distrusă; ață pe tendonul lui Achile; o pereche de electrozi sub nervul sciatic'] },
      { h: 'Două căi de stimulare', d: ['!!directă!!: electrozii pe mușchi; !!indirectă!!: electrozii sub nervul sciatic'] },
      { h: 'Stimulii', d: ['impulsuri rectangulare de curent, cu intensitate și durată reglabile'] },
    ],
  },
  {
    scene: 'twitch', anim: true, beatDur: 6,
    spec: 'Hârtia cu benzile latenței (roșu), contracției (galben) și relaxării (albastru). Punctul 1: secusa se desenează de la stimul, cu un cronometru în ms. Punctul 2: o a doua secusă, roșie, mai lungă și puțin mai joasă. Punctul 3: jos, lanțul nervul → joncțiunea → PA muscular → Ca²⁺ → contracția.',
    kick: 'E · Secusa', title: 'Un stimul, o secusă de ~100 ms',
    hud: T9,
    why: 'Latența ține de la aplicarea stimulului până la începutul contracției.',
    xtra: 'Un răspuns la întrebarea din LP: în latență se petrece lanțul de la începutul capitolului: propagarea pe nerv (la stimularea indirectă), transmisia prin joncțiune (ACh, receptorii nicotinici), PA muscular și creșterea Ca²⁺ în citosol. Abia apoi începe contracția.',
    points: [
      { h: 'Secusa (stimul unic)', d: ['!!latența 5–10 ms!! (de la stimul la începutul contracției), contracția ~40 ms, relaxarea ~50 ms', 'aceeași formă la stimularea directă sau indirectă'] },
      { h: 'Durata', d: ['!!~100 ms la broască, la 20 °C!!', 'depinde de temperatură, de starea mușchiului (la oboseală e mai lungă) și de dezvoltarea filogenetică'] },
      { h: 'Întrebarea din LP: latența', d: ['„explicați fenomenele care contribuie la perioada de latență”: un răspuns e în chenarul albastru'] },
    ],
  },
  {
    scene: 'thresh', anim: true, beatDur: 6,
    spec: 'Zece stimuli tot mai intenși (bare jos) și răspunsurile deasupra: primele două fără secusă, al treilea (pragul, linie roșie punctată) dă o secusă mică, apoi tot mai mari, de la al optulea constante. Jos, 8 fibre care se aprind pe măsură ce își ating pragul. Punctul 1: răspunsurile apar pe rând. Punctul 2: săgeata „tot mai multe fibre”. Punctul 3: platoul încadrat verde.',
    kick: 'E · Pragul de excitație', title: 'Peste prag, mușchiul răspunde gradat',
    hud: T9,
    points: [
      { h: 'Pragul de excitație', d: ['!!intensitatea minimă a curentului care produce o secusă!!'] },
      { h: 'Peste prag', d: ['răspunsuri tot mai ample, până la un maxim, apoi constante', 'fibrele mușchiului (și ale nervului) au !!praguri diferite!!: la curent slab răspund doar câteva; la o anumită intensitate toate'] },
      { h: 'Legea „totul sau nimic”', d: ['valabilă la miocard și la o singură fibră musculară, !!nu la mușchiul scheletic întreg!!'] },
    ],
  },
  {
    scene: 'superpos', anim: true, beatDur: 6,
    spec: 'Hârtia cu stimulii (liniuțe roșii). Punctul 1: doi stimuli la 150 ms distanță, două secuse separate. Punctul 2: doi stimuli la 50 ms; a doua secusă pornește din prima și urcă mai sus (secusa simplă punctată, gri, pentru comparație). Punctul 3: jos, două panouri: mușchi scheletic (PA scurt, contracție lungă) vs miocard (PA lung, cât contracția).',
    kick: 'E · Superpoziția', title: 'Al doilea stimul, înainte de relaxare',
    hud: T9,
    points: [
      { h: 'Interval mare', d: ['doi stimuli la distanță mare → două secuse separate'] },
      { h: 'Superpoziția', d: ['interval !!sub 0,1 s!!: mușchiul nu e încă relaxat, noua secusă se suprapune peste prima → o secusă dublată, cu amplitudine mai mare'] },
      { h: 'Întrebările din LP', d: ['de ce a doua contracție are amplitudine mai mare', 'de ce nu se poate obține superpoziție la miocard'] },
    ],
    xtra: 'A doua e mai mare pentru că pornește dintr-un mușchi încă contractat, cu Ca²⁺ încă crescut în citosol. La miocard, PA și perioada refractară durează aproape cât contracția, așa că un stimul nou nu poate porni o contracție înainte de relaxare.',
  },
  {
    scene: 'tetanus', anim: true, beatDur: 7,
    spec: 'Hârtia cu stimulii jos și trei zone: secuse separate (gri), tetanos incomplet (dințat), tetanos complet (neted, mai sus). Punctul 1: se desenează tetanosul incomplet. Punctul 2: se desenează tetanosul complet. Punctul 3: jos, graficul amplitudine vs frecvență, care urcă până la un platou („optim”).',
    kick: 'E · Tetanosul', title: 'Stimuli tot mai deși: de la dinți la platou',
    hud: T9,
    points: [
      { h: 'Tetanos incomplet', d: ['frecvență nu prea mare: mușchiul tinde să se relaxeze, dar !!relaxarea completă nu are loc!!, pentru că vine contracția următoare'] },
      { h: 'Tetanos complet', d: ['frecvență mare: contracție !!neurmată de relaxare!! (contracția tetanică)', 'frecvența necesară depinde de excitabilitatea preparatului, temperatură și intensitatea curentului'] },
      { h: 'Forma naturală a contracției', d: ['amplitudinea tetanosului crește cu frecvența până la o valoare optimă', '!!mișcările normale sunt contracții tetanice ale UM!!'] },
    ],
  },
  {
    scene: 'fatigueMyo', anim: true, beatDur: 7,
    spec: 'Hârtia: o secusă inițială, apoi un șir de secuse la frecvență subtetanică, tot mai joase și mai late; linia de bază urcă. Punctul 1: traseul se desenează. Punctul 2: săgeata roșie „amplitudinea scade, durata crește”. Punctul 3: linia punctată a bazei (pornirea fiecărei secuse) și eticheta relaxării incomplete.',
    kick: 'E · Oboseala musculară', title: 'Mușchiul obosit: secuse mai mici și mai lungi',
    hud: T9,
    points: [
      { h: 'Experimentul', d: ['o secusă, apoi stimulare cu frecvență subtetanică'] },
      { h: 'Ce observi', d: ['după un timp: !!amplitudinea secuselor scade, durata lor crește!!'] },
      { h: 'De ce', d: ['scăderea amplitudinii vine din !!relaxarea incompletă!!: contracția următoare pornește dintr-o stare semicontractată'] },
    ],
  },
  {
    scene: 'cards', anim: false, spec: 'Static: patru carduri, câte unul pe fișierul din fișa de lucru; se aprinde cardul punctului.',
    sceneOpts: { cards: [['secusa.dat', 'amplitudine, latență,\ncontracție, relaxare\n(media a 5)'], ['superpos.dat', 'max. frecvență fără\nsuperpoziție; min. fără\nrelaxare după prima'], ['tetanus.dat', 'secusa (media a 3);\ntetanosul vs frecvența\n+ graficul'], ['oboseala.dat', 'secusa (media a 3);\ncum se schimbă\nla oboseală']], cols: 2 },
    kick: 'E · Fișa de lucru', title: 'Ce măsori pe calculator',
    hud: ['îndreptar, „Instrucțiuni pentru completarea fișei de lucru”, pag. 12–13'],
    points: [
      { h: 'secusa.dat', d: ['amplitudinea față de linia de bază, latența, durata contracției și a relaxării; media a 5 măsurători'] },
      { h: 'superpos.dat', d: ['!!cea mai mare frecvență fără superpoziție!!; !!cea mai mică frecvență la care nu există relaxare după prima contracție!!', 'frecvența o calculezi din intervalul dintre cele două potențiale de acțiune'] },
      { h: 'tetanus.dat', d: ['amplitudinea secusei (media a 3); amplitudinea tetanosului la mai multe frecvențe; graficul amplitudinii relative față de frecvență'] },
      { h: 'oboseala.dat', d: ['amplitudinea secusei, contracția și relaxarea (media a 3); apoi cum se schimbă după stimularea subtetanică'] },
    ],
    xtra: 'Frecvența = 1 / interval. Exemplu: interval 0,05 s → 20 Hz. Cu o secusă de ~100 ms, intervale mai lungi de 0,1 s (sub ~10 Hz) dau secuse separate.',
  },
  {
    scene: 'tetanusStill', layout: 'script', anim: false, spec: 'Miograma cu secuse separate, tetanos incomplet și complet, fixă, lângă scriptul cronometrat.',
    kick: 'E · La OSPE · Tema 9', title: 'Ce spui cu voce tare: oboseala, sumația, tetanosul',
    hud: ['script de ~2–3 minute · formatul stației nu e încă publicat'],
    script: [
      { tm: 'Baza', at: '0:00–0:25', tx: 'Mușchiul scheletic **nu are activitate spontană**: se contractă doar prin nervul motor. Un α-motoneuron cu fibrele lui formează **unitatea motorie**, iar fibrele ei se contractă sincron. Pe preparatul neuromuscular de broască stimulez nervul sciatic (indirect) sau mușchiul (direct).' },
      { tm: 'Secusa', at: '0:25–0:55', tx: 'La un stimul unic apare **secusa**: latența de 5–10 ms, contracția ~40 ms, relaxarea ~50 ms, în total !!~100 ms la 20 °C!!. Peste prag, răspunsul crește gradat, pentru că fibrele au praguri diferite; totul sau nimic e valabil doar pentru o fibră.' },
      { tm: 'Sumația', at: '0:55–1:25', tx: 'Dacă al doilea stimul vine la !!sub 0,1 s!!, mușchiul nu s-a relaxat și secusa nouă se suprapune peste prima: **superpoziție**, cu amplitudine mai mare. În organism, același lucru e **recrutarea temporală**: UM descarcă mai des și forța crește.' },
      { tm: 'Tetanosul', at: '1:25–2:05', tx: 'La stimuli repetați, cu frecvență nu prea mare, apare **tetanosul incomplet**, cu tendință de relaxare; la frecvență mare, **tetanosul complet**, fără relaxare. Amplitudinea crește cu frecvența până la un optim. !!Mișcările normale sunt contracții tetanice ale UM!!.' },
      { tm: 'Oboseala', at: '2:05–2:40', tx: 'La stimulare subtetanică prelungită, **amplitudinea secuselor scade și durata crește**, pentru că relaxarea e incompletă și contracția următoare pornește dintr-o stare semicontractată. În organism, în mușchiul obosit, **aceeași forță cere mai multe UM**: se recrutează și UM mari.' },
    ],
    durs: [9, 11, 11, 13, 12],
  },
];

/* ---------------- RECAPITULAREA (ultimele slide-uri) ---------------- */
const at = (k) => SLIDES.findIndex((s) => s.kick === k) + 1;
const s1 = at('A · La OSPE · Tema 1'), s2 = at('B · La OSPE · Tema 2'), s9 = at('E · La OSPE · Tema 9');
const REC = [
  {
    scene: 'ladder', anim: false, spec: 'Static: scara celor trei teme OSPE + conducerea nervoasă; se aprinde treapta punctului.',
    sceneOpts: { title: 'trei teme OSPE + conducerea nervoasă', steps: [['tema 1', 'EMG: aparatul, tehnica, traseele'], ['tema 2', 'neuropatie vs miopatie'], ['tema 9', 'secusă, sumație, tetanos, oboseală'], ['ENG', 'nervul ulnar, v = d / ΔT']] },
    kick: 'Recapitulare · LP 4 · Start', title: 'Recapitularea LP 4: trei teme OSPE',
    points: [
      { h: 'Tema 1: electromiografia', d: ['UM, electrozi la 4–5 cm, 21–24 °C, cameră Faraday; !!simplu → intermediar → interferențial (+ ritmul Piper)!!'] },
      { h: 'Tema 2: neuron motor vs miopatie', d: ['neuropatie: fibrilații, fasciculații, PUM ample, interferențial redus · miopatie: PUM mici, scurte, interferențial prezent'] },
      { h: 'Tema 9: preparatul neuromuscular', d: ['secusa ~100 ms (broască, 20 °C); superpoziție sub 0,1 s; tetanos incomplet / complet; oboseala: amplitudine mai mică, durată mai mare'] },
      { h: 'Conducerea nervoasă', d: ['nervul ulnar 45–60 m/s; PA compus = prima undă pozitivă; v = d / ΔT'] },
    ],
  },
  {
    scene: 'tracesStill', anim: false, spec: 'Static: cele trei trasee EMG + ritmul Piper.',
    kick: 'Recapitulare · Traseele EMG', title: 'Trei trasee + ritmul Piper, cu cifrele lor',
    points: [
      { h: 'Simplu (ușoară)', d: ['mono- sau bifazice, !!200–400 µV, 3–4 ms, 4–10 c/s!!'] },
      { h: 'Intermediar (medie)', d: ['15–25 c/s, 500–600 µV; sumația mai multor UM'] },
      { h: 'Interferențial (maximă)', d: ['fără linie izoelectrică; 1000–1200 µV, până la 2000'] },
      { h: 'Piper (varianta interferențialului)', d: ['maximă + contrapresiune: descărcări care tind să fie sincrone, 45–60 c/s'] },
    ],
  },
  {
    scene: 'fig36Still', anim: false, spec: 'Static: Figura 36 (structura + trasee).',
    kick: 'Recapitulare · Neuropatie vs miopatie', title: 'PUM mare sau PUM mic: asta decide',
    points: [
      { h: 'Neuropatia (boala neuronului motor)', d: ['atrofie + reinervare → UM mai mari: !!unde gigante!!; repaus: fibrilații, fasciculații; interferențial mult redus'] },
      { h: 'Miopatia', d: ['mai puține fibre / UM: !!PUM mici, scurte, polifazice!!; numărul PUM nu scade: interferențial prezent'] },
      { h: 'Proba', d: ['EMG cu electrod de profunzime: repaus, contracție ușoară, contracție maximă'] },
    ],
  },
  {
    scene: 'cards', anim: false, spec: 'Static: patru carduri cu cifrele LP-ului; se aprinde cardul punctului.',
    sceneOpts: { cards: [['UM', '~600 fibre / UM\n2000 la mușchi mari\n~10 la oculari'], ['EMG', 'electrozi la 4–5 cm\n21–24 °C · ~100 µV'], ['ENG', 'ulnar 45–60 m/s\n10 V · 200 µs · 1 ms\nprag 20–50%'], ['secusa', 'latență 5–10 ms\n40 + 50 ms\ntotal 100 ms (20 °C)']], cols: 2 },
    kick: 'Recapitulare · Cifrele', title: 'Cifrele LP-ului pe o pagină',
    points: [
      { h: 'UM', d: ['250 milioane fibre ÷ 420 000 motoneuroni ≈ 600 fibre / UM; mușchi mari până la 2000, oculari ~10'] },
      { h: 'EMG', d: ['electrozi de suprafață la 4–5 cm; camera 21–24 °C; biocurenți spontani ~100 µV; stimulare 100–200 ms, 60–100 V'] },
      { h: 'Conducerea nervoasă', d: ['ulnar !!45–60 m/s!!; 10 V, 200 µs, după 1 ms; 20 ms la 10 000 Hz; prag 20–50% (până la 90%); răspuns la ~5 ms; max. 200 V p-p'] },
      { h: 'Secusa', d: ['latență 5–10 ms, contracție ~40 ms, relaxare ~50 ms, total ~100 ms (broască, 20 °C); superpoziție sub 0,1 s'] },
    ],
  },
  {
    scene: 'fatigueStill', anim: false, spec: 'Static: miograma oboselii (secuse tot mai mici și mai lungi, baza urcă).',
    kick: 'Recapitulare · Tema 9', title: 'De la o secusă la tetanos și oboseală',
    points: [
      { h: 'Superpoziția', d: ['al doilea stimul sub 0,1 s → secusă dublată, mai înaltă (în organism: recrutarea temporală)'] },
      { h: 'Tetanosul', d: ['incomplet: tendință de relaxare; complet: !!fără relaxare!!; amplitudinea crește până la optim; mișcările normale = tetanos al UM'] },
      { h: 'Oboseala', d: ['stimulare subtetanică: amplitudinea scade, durata crește, din cauza relaxării incomplete; în organism: mai multe UM pentru aceeași forță'] },
    ],
  },
  {
    scene: 'cards', anim: false, spec: 'Static: patru carduri cu capcanele; se aprinde cardul punctului.',
    sceneOpts: { cards: [['totul sau nimic', 'o fibră: da\nmușchiul întreg: nu'], ['interferențial', 'redus = neuropatie\nprezent = miopatie'], ['PA nervului', 'prima undă pozitivă,\nnu deflexiunea mare'], ['ΔT', 'de la vârful artefactului\nla începutul undei']], cols: 2 },
    kick: 'Recapitulare · Capcane', title: 'Unde se greșește la LP 4',
    points: [
      { h: 'Totul sau nimic', d: ['valabilă la miocard și la o fibră; !!mușchiul scheletic întreg răspunde gradat!!'] },
      { h: 'Interferențialul', d: ['redus în boala neuronului motor; prezent (cu amplitudine mică) în miopatie'] },
      { h: 'PA nervului ulnar', d: ['prima undă pozitivă după artefact; deflexiunea mare negativă e mișcarea degetelor'] },
      { h: 'ΔT și d', d: ['ΔT de la vârful artefactului la începutul undei pozitive; d între mijloacele electrozilor; transformi în m și s'] },
    ],
  },
  {
    scene: 'tracesStill', anim: false, spec: 'Static: cele trei trasee EMG + ritmul Piper.',
    kick: 'Recapitulare · Tabelul', title: 'Tot LP-ul într-un tabel',
    table: {
      head: ['Ce', 'Ce ții minte'],
      rows: [
        ['UM + recrutarea', 'α-motoneuron + fibrele lui · spațială (principiul de mărime, întâi UM mici) · temporală (frecvența) · oboseală: mai multe UM'],
        ['Electromiograful', 'electrozi Ag/AgCl (suprafață 4–5 cm, ac) · amplificare · afișare · difuzor · stimulare · 21–24 °C, cameră Faraday'],
        ['Traseele', '!!simplu 200–400 µV, 4–10 c/s · intermediar 15–25 c/s · interferențial fără linie izoelectrică · Piper (tinde spre sincron) 45–60 c/s!!'],
        ['Neuropatie vs miopatie', 'fibrilații, fasciculații, PUM ample, interferențial redus · PUM mici, scurte, polifazice, interferențial prezent'],
        ['Conducerea nervoasă', 'ulnar 45–60 m/s · PA compus = prima undă pozitivă · v = d / ΔT · 3–5 repetări · niciodată pe ambele părți ale corpului'],
        ['Preparatul', 'secusa 5–10 + 40 + 50 ms · prag, răspuns gradat · superpoziție sub 0,1 s · tetanos incomplet / complet · oboseală'],
      ],
    },
  },
];
SLIDES.push(...REC);
{
  const r0 = SLIDES.length - REC.length + 1, last = SLIDES.length;
  REC[0].hud = [`secțiunea de recapitulare · sl. ${r0}–${last}`];
  REC[0].xtra = `Cum o folosești (~35 min): spui cele trei scripturi cu voce tare, cu cronometrul (sl. ${s1}, ${s2}, ${s9}). Unde te încurci: traseele pe sl. ${at('A · Traseele EMG')}, Figura 36 pe sl. ${at('B · Normal, denervat, miopatie')}–${at('B · Ce arată EMG-ul')}, secusa și tetanosul pe sl. ${at('E · Secusa')}–${at('E · Oboseala musculară')}. La final: cifrele, capcanele și tabelul.`;
  REC[1].hud = [`detaliile: sl. ${at('A · Traseele EMG')} · scriptul temei 1: sl. ${s1}`];
  REC[2].hud = [`detaliile: sl. ${at('B · Normal, denervat, miopatie')}–${at('B · Ce arată EMG-ul')} · scriptul temei 2: sl. ${s2}`];
  REC[3].hud = [`detaliile: sl. ${at('A · Unitatea motorie')}–${at('E · Secusa')}`];
  REC[4].hud = [`detaliile: sl. ${at('E · Superpoziția')}–${at('E · Oboseala musculară')} · scriptul temei 9: sl. ${s9}`];
  const g = SLIDES[1].sceneOpts, A = at('A · Unitatea motorie'), B = at('B · Normal, denervat, miopatie'), Cc = at('C · BIOPAC · Bicepsul'), D = at('D · Viteza de conducere'), E = at('E · Joncțiunea neuromusculară');
  g.rows = [['A · Unitatea motorie + EMG', `sl. ${A}–${B - 1}`], ['B · Neuropatie vs miopatie', `sl. ${B}–${Cc - 1}`], ['C · Lucrarea cu BIOPAC', `sl. ${Cc}–${D - 1}`], ['D · Conducerea nervoasă', `sl. ${D}–${E - 1}`], ['E · Preparatul neuromuscular', `sl. ${E}–${r0 - 1}`], ['Recapitulare', `sl. ${r0}–${last}`]];
  g.hot = [0, 1, 4]; g.groups = [[0], [1], [4], [2, 3], [5]];
}
