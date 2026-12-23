// Conținutul Farmacologie LP 5 (Modulul 2): analgezice opioide și miorelaxante, pe niveluri, în forma de barem.
// Sursa: prezentarea oficială de LP a disciplinei (12 pagini, citite pagină cu pagină, inclusiv figurile).
// Forma stațiilor: baremele OSPE ale Modulului 1 (tip → efect → mecanism în pași → indicație) + un caz din LP cu altă formulare.
// Pentru Modulul 2 forma fișei nu e confirmată: stațiile sunt marcate „presupus”.
// Tema OSPE acoperită: 7 (terapia durerii), partea de opioide. Miorelaxantele sunt în LP, dar nu în tematică: un nivel scurt.
// Cele 3 cazuri din LP au doar întrebări: răspunsurile sunt alcătuite din celelalte pagini și din materialul OSPE al Modulului 1 (marcat pe slide).
// Fișierul nu depinde de motor: lista plată de slide-uri are `lvl` (nivelul) și `id` (stabil); la final, DECK și NIVELE în forma motorului comun.

export const GLOS = [
  ['OSPE', 'examen practic obiectiv structurat (EN: objective structured practical examination)'], ['LP', 'lucrarea practică'],
  ['AMPc', 'adenozin-monofosfatul ciclic, mesager din interiorul celulei'], ['AC', 'adenilat-ciclaza, enzima care produce AMPc'],
  ['Gi', 'proteina G inhibitoare'], ['Go', 'proteină G care închide sau deschide canale ionice'],
  ['μ', 'receptorul opioid miu'], ['μ2', 'un subtip al receptorului miu'], ['κ', 'receptorul opioid kappa'], ['δ', 'receptorul opioid delta'],
  ['GABA', 'acidul gama-aminobutiric, principalul mediator inhibitor'], ['GABA-B', 'receptorul GABA cuplat cu o proteină G'],
  ['SNC', 'sistemul nervos central'], ['TA', 'tensiunea arterială'], ['UPU', 'unitatea de primiri urgențe'],
  ['Rp/', 'recipe („ia”): începutul prescripției'], ['D.S.', 'detur, signetur: cum se administrează'], ['s.c.', 'subcutanat'],
];
export const TERMS = [
  ['opioid', 'opioidele', 'substanțele care stimulează receptorii opioizi (morfina și rudele ei)'],
  ['supraspinal', 'analgezie supraspinală', 'oprirea durerii deasupra măduvei spinării, în creier'],
  ['peristaltism', 'peristaltismul', 'mișcările care împing conținutul intestinului'],
  ['disfori', 'disforia', 'stare neplăcută, de neliniște; opusul euforiei'],
  ['psihotomimetic', 'efecte psihotomimetice', 'efecte care seamănă cu psihoza (ex. halucinații)'],
  ['mioz', 'mioza', 'pupila micșorată'], ['midriaz', 'midriaza', 'pupila dilatată'],
  ['pneumotorax', 'pneumotoraxul', 'aer între plămân și peretele toracic'],
  ['subdural', 'hematomul subdural', 'sânge strâns sub dura mater, învelișul creierului'],
  ['morfinomimetic', 'morfinomimeticele', 'substanțele care acționează ca morfina'],
  ['locus coeruleus', 'locus coeruleus', 'nucleu din trunchiul cerebral, cu neuroni care eliberează noradrenalină'],
  ['down-regulation', 'down-regulation', 'scăderea numărului de receptori după stimulare excesivă'],
  ['curarizant', 'curarizantele', 'miorelaxantele periferice (blocantele neuromusculare)'],
  ['depolariz', 'depolarizarea', 'interiorul celulei devine mai puțin negativ; la mușchi pornește contracția'],
  ['desensibiliz', 'desensibilizarea', 'receptorul nu mai răspunde, deși substanța e legată de el'],
  ['pseudocolinesteraz', 'pseudocolinesteraza', 'enzimă din plasmă care degradează suxametoniul'],
  ['hipertermi', 'hipertermia malignă', 'febră foarte mare cu rigiditate musculară, după unele anestezice'],
  ['hiperkaliemi', 'hiperkaliemia', 'prea mult potasiu în sânge'],
  ['spasticitate', 'spasticitatea', 'tonus muscular crescut, susținut, din cauza unei boli a sistemului nervos central'],
  ['hiporeflexi', 'hiporeflexia', 'reflexe slabe'],
  ['reticul sarcoplasmic', 'reticulul sarcoplasmic', 'depozitul de calciu al fibrei musculare'],
];

const K = 'Farmacologie · LP 5';
const L1 = K + ' · Nivelul 1', L2 = K + ' · Nivelul 2', L3 = K + ' · Nivelul 3', L4 = K + ' · Nivelul 4';
const OFF = 'în LP, dar nu în tematica OSPE';

// fișa pacientului, desenată în scenă (cazurile din LP și cazurile stațiilor)
const fisa = (t, l, c = 'portocaliu') => ({ scene: 'cards', sceneOpts: { cols: 1, hmax: 560, bs: 30, ts: 34, cards: [{ t, l, c, k: -1 }] } });

const SL = [
  /* ================= NIVELUL 1 · Opioidele: grupe și mecanism ================= */
  {
    lvl: 1, id: 'start', scene: 'ospe', sceneOpts: { acopera: 'LP 5 acoperă', teme: ['tema 7 · terapia durerii: opioidele', 'miorelaxantele: în LP, nu în tematică'] },
    anim: false, spec: 'Static: fișa cu 3 subiecte (2 p + 5 p + 2 p), regula +50%, ce acoperă LP-ul, bara de 7 minute; se aprinde panoul punctului.',
    kick: K + ' · Înainte să începi', title: 'La stație răspunzi scurt, pe noțiuni', hud: ['tematica OSPE Farmacologie · tema 7'],
    points: [
      { h: 'Trei subiecte scurte', d: ['2 p + 5 p + 2 p: 9 puncte + 1 din oficiu, în 7 minute (1 de citit, 6 de răspuns)'] },
      { h: 'Subiectul de 5 puncte', d: ['!!tipul substanței!! → efectul → !!mecanismul, în 4 pași!! → o indicație sau o consecință'] },
      { h: 'Cel mult 50% în plus', d: ['dacă se cer 4 noțiuni, se iau în seamă doar primele 6 spuse'] },
      { h: 'Ce acoperă LP 5', d: ['tema 7, terapia durerii: partea de opioide · miorelaxantele sunt în LP, dar nu în tematica OSPE'] },
    ],
    xtra: 'Forma fișei vine din baremele Modulului 1; pentru Modulul 2 nu e confirmată.',
  },
  {
    lvl: 1, id: 'clase', scene: 'cards', sceneOpts: { cols: 1, cards: [
      { t: 'alcaloizi din opiu natural', l: 'morfină · oxicodonă · dihidrocodeină', c: 'portocaliu' },
      { t: 'derivați de fenilpiperidină', l: 'petidină · fentanil', c: 'portocaliu' },
      { t: 'alte opioide', l: 'tramadol', c: 'portocaliu' },
      { t: 'ce au în comun', l: 'stimulează receptorii opioizi', c: 'alb' },
    ] },
    anim: false, spec: 'Static: patru panouri pe o coloană (cele trei grupe din clasificarea LP-ului, apoi ce au în comun); se aprinde panoul punctului.',
    kick: L1, title: 'Analgezicele opioide: trei grupe',
    points: [
      { h: 'Alcaloizi din opiu natural', d: ['**morfină**, oxicodonă, dihidrocodeină'] },
      { h: 'Derivați de fenilpiperidină', d: ['petidină, **fentanil**'] },
      { h: 'Alte opioide', d: ['tramadol'] },
      { h: 'Ce au în comun', d: ['sunt !!analgezice opioide!!: !!stimulează receptorii opioizi!! (agoniști); receptorii opioizi din LP sunt μ, κ și δ'] },
    ],
    xtra: '„Agonist” e cuvântul din baremele Modulului 1; în LP stimularea e notată cu săgeata ↑ din dreptul receptorului.',
  },
  {
    lvl: 1, id: 'rude', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'codeină', l: 'antitusiv', c: 'galben' },
      { t: 'naloxonă', l: 'antidot', c: 'verde' },
      { t: 'metadonă · buprenorfină + naloxonă', l: 'tratamentul dependenței de opioide', c: 'albastru' },
      { t: 'naltrexonă', l: 'tratamentul dependenței de etanol', c: 'violet' },
    ] },
    anim: false, spec: 'Static: patru panouri, câte unul pe medicamentul trecut în LP în altă grupă decât analgezicele; se aprinde panoul punctului.',
    kick: L1, title: 'Patru nume trecute în LP în alte grupe',
    points: [
      { h: 'Codeina', d: ['alcaloid de opiu, trecut la !!antitusive!!'] },
      { h: 'Naloxona', d: ['trecută la !!antidoturi!!'] },
      { h: 'Metadona; buprenorfina + naloxona', d: ['medicamente pentru !!tratamentul dependenței de opioide!!'] },
      { h: 'Naltrexona', d: ['trecută la tratamentul dependenței de etanol'] },
    ],
  },
  {
    lvl: 1, id: 'calea', scene: 'durere', anim: true, beatDur: 8,
    spec: 'Patru etaje, de jos în sus: măduva spinării, trunchiul cerebral, talamus, scoarța cerebrală. Pas 1: calea durerii (galben): neuronul senzitiv primar vine din dreapta-jos la sinapsa din măduvă; neuronul secundar urcă la talamus; neuronul terțiar urcă la scoarță; sinapsele căii ascendente se termină în furcă, cele inhibitoare în bară; puncte albe (semnalul) urcă pe ea. Pas 2: se aprind calea descendentă (albastru) care coboară din trunchiul cerebral, interneuronul cu opioide endogene din măduvă (violet, se termină cu bară pe prima sinapsă), interneuronul GABA-ergic (verde, cu bară pe calea descendentă) și neuronul cu opioide endogene care coboară din scoarță (violet, cu bară pe interneuronul GABA-ergic). Pas 3: două inele portocalii (opioidul): pe prima sinapsă din măduvă și pe interneuronul GABA-ergic din trunchi; punctele albe devin mici și șterse dincolo de prima sinapsă.',
    kick: L1, title: 'Durerea urcă pe trei neuroni; opioidul o oprește în două locuri',
    points: [
      { h: 'Calea durerii', d: ['neuronul senzitiv primar → neuronul secundar, din măduva spinării → talamus → neuronii terțiari → scoarța cerebrală'] },
      { h: 'Frâna proprie', d: ['din trunchiul cerebral coboară o cale descendentă; pe drum sunt neuroni care eliberează opioide endogene și un interneuron GABA-ergic'] },
      { h: 'Unde lucrează opioidul', d: ['în măduvă, la prima sinapsă: !!analgezie spinală!! · în trunchiul cerebral, pe interneuronul GABA-ergic care frânează calea descendentă: !!analgezie supraspinală!!'] },
    ],
    xtra: 'Figura din LP are doar etichete, în engleză; legăturile dintre neuroni și locurile unde e desenat receptorul opioid sunt citite de pe desen.',
  },
  {
    lvl: 1, id: 'sinapsa', scene: 'opiSin', anim: true, beatDur: 8, extraText: 'AMPc',
    spec: 'Terminația presinaptică sus, membrana postsinaptică jos. Pas 1: fără opioid: ionii de Ca2+ (albastru) intră din dreapta prin canalul din peretele terminației; multe particule de mediator (galben) coboară din vezicule spre receptorul lor postsinaptic. Pas 2: opioidul (portocaliu) vine din dreapta pe receptorul opioid presinaptic; apare „AMPc scade”; o bară portocalie închide canalul de Ca2+, ionii nu mai intră; rămân doar trei particule de mediator. Pas 3: opioidul coboară pe receptorul opioid postsinaptic; apare „AMPc scade”; ionii de K+ (roz) urcă prin canalul lor, din neuronul postsinaptic spre fantă. Pas 4: caseta de jos se aprinde: „cu opioid: transmisia semnalului e redusă”.',
    kick: L1, title: 'La sinapsă: intră mai puțin Ca2+, iese K+, semnalul scade',
    points: [
      { h: 'Fără opioid', d: ['potențialul de acțiune ajunge în terminație, intră Ca2+, veziculele eliberează mediatorul: transmisia continuă'] },
      { h: 'Presinaptic', d: ['opioidul activează receptorul opioid → !!scade AMPc!! și !!scade intrarea Ca2+!! → se eliberează mai puțin mediator'] },
      { h: 'Postsinaptic', d: ['receptorul opioid activat → scade AMPc și !!iese K+!! din neuron'] },
      { h: 'Rezultatul', d: ['!!transmisia semnalului e redusă!! → analgezie'] },
    ],
    xtra: 'Din Modulul 1, la receptorii cuplați cu Gi: adenilat-ciclaza e inhibată, canalele de potasiu se deschid → hiperpolarizare.',
  },

  /* ================= NIVELUL 2 · Receptorii opioizi și cazul 1 ================= */
  {
    lvl: 2, id: 'miu', scene: 'cards', sceneOpts: { cols: 2, top: 'receptorul μ · cuplat cu Gi', topc: 'portocaliu', cards: [
      { t: 'analgezie', l: 'supraspinală și spinală', c: 'galben' },
      { t: 'psihic', l: 'euforie · dependență fizică', c: 'violet' },
      { t: 'musculatura netedă circulară', l: 'tonus crescut → peristaltism diminuat', c: 'albastru' },
      { t: 'respirația', l: 'deprimare (μ2)', c: 'roz' },
    ] },
    anim: false, spec: 'Static: sus numele receptorului și proteina G; patru panouri cu efectele din LP; se aprinde panoul punctului.',
    kick: L2, title: 'Receptorul μ: analgezia, dar și reacțiile adverse',
    points: [
      { h: 'Analgezia', d: ['!!analgezie supraspinală și spinală!!'] },
      { h: 'Psihic', d: ['!!euforie!! și !!dependență fizică!!'] },
      { h: 'Musculatura netedă', d: ['crește tonusul musculaturii netede circulare → diminuarea peristaltismului'] },
      { h: 'Respirația', d: ['!!deprimare respiratorie!!, prin μ2'] },
    ],
  },
  {
    lvl: 2, id: 'receptori', scene: 'cards', sceneOpts: { cols: 1, cards: [
      { t: 'μ · Gi', l: 'analgezie · euforie · dependență fizică · deprimare respiratorie', c: 'portocaliu' },
      { t: 'κ · Go', l: 'analgezie spinală · mioză · sedare · disforie', c: 'galben' },
      { t: 'δ · Go', l: 'analgezie slabă · analgezie periferică', c: 'albastru' },
    ] },
    anim: false, spec: 'Static: trei panouri pe o coloană, câte unul pe receptor; se aprinde panoul rândului din tabel.',
    kick: L2, title: 'Cei trei receptori opioizi, față în față',
    table: { head: ['Receptorul', 'Analgezia', 'Alte efecte', 'Respirația'], rows: [
      ['μ (Gi)', 'supraspinală și spinală', 'euforie, dependență fizică, peristaltism diminuat', 'deprimare (μ2)'],
      ['κ (Go)', 'spinală', 'disforie sau efecte psihotomimetice, !!mioză!!, !!sedare!!', 'deprimare !!în platou!!'],
      ['δ (Go)', 'spinală și supraspinală slabe; periferică', '', 'deprimare slabă'],
    ] },
  },
  {
    lvl: 2, id: 'caz1', ...fisa('Cazul 1', ['21 de ani, accident de motocicletă', 'coaste fracturate → pneumotorax', 'numeroase contuzii și hematoame', 'Rp/ morfină, soluție injectabilă 20 mg/ml', 'D.S. 0,5 ml la 4 ore, s.c.']),
    anim: false, spec: 'Static: fișa pacientului din cazul 1 (vârsta, leziunile, rețeta).',
    kick: L2 + ' · Cazul 1', title: 'Cazul 1: morfină după un accident de motocicletă', hud: ['cazul oficial din LP'],
    points: [
      { h: 'Enunțul', d: ['pacient de 21 de ani, adus la urgențe după un accident de motocicletă: pneumotorax prin fracturarea coastelor, numeroase contuzii și hematoame'] },
      { h: 'Rețeta', d: ['morfină (!!analgezic opioid!!), soluție injectabilă 20 mg/ml; 0,5 ml la 4 ore, subcutanat'] },
      { h: 'Cerințele', d: ['1. concordanța cu diagnosticul și mecanismul de acțiune · 2. e corect tratamentul în acest caz? · 3. ce se schimbă dacă are și hematom subdural, după lovirea capului de asfalt?'] },
    ],
  },
  {
    lvl: 2, id: 'caz1-r', scene: 'lant', sceneOpts: { lw: 270, rows: [
      { a: '1 · concordanța', b: 'analgezic opioid, pentru durerea din traumatism', c: 'portocaliu' },
      { a: '1 · mecanismul', b: 'stimulează μ (Gi) → AMPc scade, intră mai puțin Ca2+, K+ iese → transmisia durerii redusă', c: 'galben' },
      { a: '2 · tratamentul', b: '10 mg la 4 ore, subcutanat · potrivit pentru durere, dar cu prudență: deprimare respiratorie la un pacient cu pneumotorax', c: 'roz' },
      { a: '3 · hematomul subdural', b: 'mioza și sedarea ascund evoluția · se adaugă deprimarea respiratorie', c: 'violet' },
    ] },
    anim: false, spec: 'Static: patru rânduri cerință → răspuns pe noțiuni (concordanța, mecanismul, tratamentul, hematomul subdural); se aprinde rândul punctului.',
    kick: L2 + ' · Cazul 1', title: 'Cazul 1: răspunsul, pe noțiuni',
    points: [
      { h: '1 · Concordanța', d: ['morfina e !!analgezic opioid!! (alcaloid din opiu natural): tratează durerea din traumatism'] },
      { h: '1 · Mecanismul', d: ['!!stimulează receptorii μ!! (Gi): scade AMPc, scade intrarea Ca2+, iese K+ → transmisia durerii e redusă'] },
      { h: '2 · Tratamentul', d: ['0,5 ml din soluția de 20 mg/ml înseamnă 10 mg la 4 ore, subcutanat · morfina dă !!deprimare respiratorie!!, iar pacientul are pneumotorax: potrivit pentru durere, dar cu prudență, cu respirația urmărită (presupus)'] },
      { h: '3 · Hematomul subdural', d: ['morfina dă și !!mioză și sedare!! (în LP, la receptorul κ), semne după care se urmărește un traumatism cranian, plus deprimare respiratorie: de evitat (presupus)'] },
    ],
    xtra: 'LP-ul pune întrebările fără răspunsuri: răspunsul e alcătuit din efectele de pe receptori. Verdictul de la 2 și tot rândul 3 (de ce contează mioza și sedarea, „de evitat”) sunt presupuse.',
  },

  /* ================= NIVELUL 3 · Dependența, sevrajul, supradoza ================= */
  {
    lvl: 3, id: 'caz2', ...fisa('Cazul 2', ['femeie, 34 de ani · 67 kg · 175 cm', 'TA 135/85 mm Hg · 85 de bătăi pe minut', 'fără adăpost, grup social vulnerabil', 'droguri injectabile: heroină'], 'roz'),
    anim: false, spec: 'Static: fișa pacientei din cazul 2 (datele, contextul social, consumul de heroină).',
    kick: L3 + ' · Cazul 2', title: 'Cazul 2: intoxicația acută și cronică cu opioide', hud: ['cazul oficial din LP'],
    points: [
      { h: 'Enunțul', d: ['A.T., 34 de ani, 67 kg, 175 cm, TA 135/85 mm Hg, frecvența cardiacă 85/min; familie dezorganizată, fără adăpost; consum de droguri injectabile: heroină'] },
      { h: 'Sevrajul', d: ['1. oprește brusc heroina: care sunt simptomele !!sindromului de abstinență!! la morfinomimetice? · 2. ce medicație se poate folosi și ce analgezice opioide pot agrava situația?'] },
      { h: 'Supradoza', d: ['3. dacă ar fi fost adusă la UPU după o supradoză de heroină: care sunt manifestările intoxicației acute? · 4. ce măsuri de intervenție sunt posibile?'] },
    ],
  },
  {
    lvl: 3, id: 'recompensa', scene: 'lant', sceneOpts: { lw: 320, rows: [
      { a: 'aria tegmentală ventrală', b: 'neuron dopaminergic → nucleus accumbens', c: 'roz' },
      { a: 'frâna lui', b: 'un interneuron GABA-ergic', c: 'verde' },
      { a: 'opioidul', b: 'oprește frâna GABA-ergică → dopamină în nucleus accumbens', c: 'portocaliu' },
    ] },
    anim: false, spec: 'Static: trei rânduri (neuronul dopaminergic din aria tegmentală ventrală, interneuronul GABA-ergic, locul unde acționează opioidul); se aprinde rândul punctului.',
    kick: L3, title: 'De unde vine dependența: circuitul din figura LP-ului',
    points: [
      { h: 'Neuronul dopaminergic', d: ['pleacă din aria tegmentală ventrală și se termină în nucleus accumbens'] },
      { h: 'Frâna lui', d: ['un interneuron GABA-ergic, tot în aria tegmentală ventrală'] },
      { h: 'Opioidul', d: ['în figură, receptorul opioid e pe acest interneuron: opioidul îi oprește frâna → dopamină în nucleus accumbens; de receptorul μ țin !!euforia!! și dependența fizică'] },
    ],
    xtra: 'Figura din LP („Opioid Use Disorder”) are doar etichete; legătura dintre ele, inclusiv oprirea frânei, e citită de pe desen.',
  },
  {
    lvl: 3, id: 'toleranta', scene: 'lant', sceneOpts: { lw: 290, rows: [
      { a: 'toleranță cronică', b: 'receptori mai puțini (down-regulation) → doza trebuie crescută', c: 'portocaliu' },
      { a: 'dependență psihică', b: 'dorința de a consuma, pentru euforie', c: 'violet' },
      { a: 'dependență fizică', b: 'oprire bruscă → sindrom de abstinență', c: 'roz' },
      { a: 'simptomele', b: 'opuse efectelor medicamentului', c: 'alb' },
    ] },
    anim: false, spec: 'Static: patru rânduri noțiune → ce înseamnă (toleranța cronică, dependența psihică, dependența fizică, regula simptomelor); se aprinde rândul punctului.',
    kick: L3, title: 'Toleranța și dependența, cu cuvintele din Modulul 1',
    points: [
      { h: 'Toleranța', d: ['heroina stimulează excesiv receptorii opioizi → numărul lor scade (down-regulation) → efectul scade treptat: !!toleranță cronică!!; doza trebuie crescută'] },
      { h: 'Dependența psihică', d: ['dorința crescută de a consuma, pentru satisfacția emoțională (euforia)'] },
      { h: 'Dependența fizică', d: ['apare după administrare cronică; la întreruperea bruscă: !!sindrom de abstinență!!'] },
      { h: 'Regula simptomelor', d: ['de obicei sunt !!opuse!! efectelor medicamentului'] },
    ],
    xtra: 'Rândurile vin din materialul OSPE al Modulului 1 (heroina e exemplul de acolo). În LP 5, dependența fizică e la efectele receptorului μ.',
  },
  {
    lvl: 3, id: 'sevraj-mec', scene: 'lc', anim: true, beatDur: 8, extraText: 'AMPc AC',
    spec: 'Trei neuroni adrenergici din locus coeruleus, unul lângă altul: expunere acută, expunere cronică, oprire bruscă. Fiecare are sus receptorul μ, în interior AC, o săgeată spre coloana de AMPc (cu linia „normal”), iar sub el punctele albastre de noradrenalină eliberată. Pas 1: se aprind receptorii μ la toți trei. Pas 2 (acut): morfina (portocaliu) pe receptor, bară de inhibiție spre AC, coloana de AMPc coboară sub normal, puțină noradrenalină. Pas 3 (cronic): morfina tot pe receptor, coloana de AMPc revine la linia normală („adaptare”), noradrenalină normală. Pas 4 (oprire): fără morfină și fără bară, adaptarea rămâne, coloana de AMPc urcă mult peste normal, multă noradrenalină; se aprinde caseta „sindrom de abstinență”.',
    kick: L3, title: 'Sevrajul se naște în neuronii adrenergici din locus coeruleus',
    points: [
      { h: 'Unde', d: ['receptorii μ sunt exprimați la niveluri ridicate în neuronii adrenergici din locus coeruleus'] },
      { h: 'Expunerea acută', d: ['morfina stimulează μ → !!inhibă adenilat-ciclaza!! → scade AMPc'] },
      { h: 'Expunerea cronică', d: ['neuronii se adaptează: nivelul de AMPc se !!normalizează!!'] },
      { h: 'Oprirea bruscă', d: ['inhibiția dispare → !!producție excesivă de AMPc!! și !!eliberare de noradrenalină!! → sindromul de sevraj'] },
    ],
  },
  {
    lvl: 3, id: 'sevraj', scene: 'lant', sceneOpts: { lw: 290, rows: [
      { a: '1 · de unde vin', b: 'noradrenalină în exces · opusul efectelor opioidului', c: 'albastru' },
      { a: '1 · simptomele', b: 'dureri · disforie · agitație · midriază · diaree', c: 'roz' },
      { a: '2 · medicația', b: 'metadonă · buprenorfină + naloxonă', c: 'verde' },
      { a: '2 · poate agrava', b: 'un agonist parțial dat peste heroină, ex. buprenorfina', c: 'portocaliu' },
    ] },
    anim: false, spec: 'Static: patru rânduri întrebare → răspuns (de unde vin simptomele, simptomele, medicația, ce poate agrava); se aprinde rândul punctului.',
    kick: L3 + ' · Cazul 2', title: 'Cazul 2 · sevrajul: simptome și medicație',
    points: [
      { h: '1 · De unde vin simptomele', d: ['din !!noradrenalina eliberată în exces!! și din regula „opuse efectelor”'] },
      { h: '1 · Simptomele', d: ['în loc de analgezie, euforie, sedare, mioză și peristaltism diminuat: dureri, disforie, agitație, midriază, diaree'] },
      { h: '2 · Medicația', d: ['!!metadonă!! sau !!buprenorfină + naloxonă!!: medicamentele pentru tratamentul dependenței de opioide'] },
      { h: '2 · Ce poate agrava', d: ['un agonist parțial (ex. buprenorfina) dat cât heroina e încă pe receptori: are efect mai slab și îi ia locul (presupus, nu e în LP)'] },
    ],
    xtra: 'LP-ul pune întrebările fără răspunsuri. Lista simptomelor e dedusă din regula Modulului 1 și din efectele de pe receptori. Că buprenorfina e agonist parțial nu scrie în LP.',
  },
  {
    lvl: 3, id: 'supradoza', scene: 'lant', sceneOpts: { lw: 290, rows: [
      { a: '3 · manifestările', b: 'deprimare respiratorie · mioză · sedare, până la comă', c: 'roz' },
      { a: '4 · antidotul', b: 'naloxonă', c: 'verde' },
      { a: '4 · tipul ei', b: 'antagonist al receptorilor opioizi', c: 'verde' },
      { a: '4 · în plus', b: 'susținerea respirației', c: 'alb' },
    ] },
    anim: false, spec: 'Static: patru rânduri întrebare → răspuns (manifestările, antidotul, tipul antidotului, măsura de susținere); se aprinde rândul punctului.',
    kick: L3 + ' · Cazul 2', title: 'Cazul 2 · supradoza: semne și antidot',
    points: [
      { h: '3 · Manifestările', d: ['!!deprimare respiratorie!! (μ), !!mioză!! și sedare (κ); la doze mari, comă (presupus)'] },
      { h: '4 · Antidotul', d: ['!!naloxona!!, trecută în LP la antidoturi'] },
      { h: '4 · Tipul ei', d: ['!!antagonist!! al receptorilor opioizi: intră în competiție cu agonistul pentru receptor'] },
      { h: '4 · În plus', d: ['susținerea respirației'] },
    ],
    xtra: 'LP-ul pune întrebările fără răspunsuri: semnele sunt alcătuite din efectele de pe receptori. Coma, tipul naloxonei (în LP e doar la antidoturi) și susținerea respirației sunt presupuse.',
  },

  /* ================= NIVELUL 4 · Miorelaxantele (în LP, dar nu în tematica OSPE) ================= */
  {
    lvl: 4, id: 'mio-clase', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'periferic · depolarizant', l: 'suxametoniu (succinilcolină)', c: 'portocaliu' },
      { t: 'periferice · non-depolarizante', l: 'atracuriu · cisatracuriu · rocuroniu', c: 'galben' },
      { t: 'centrale', l: 'clorzoxazonă · baclofen · tolperisonă', c: 'albastru' },
      { t: 'cu acțiune directă', l: 'dantrolen', c: 'violet' },
    ] },
    anim: false, spec: 'Static: patru panouri, câte unul pe grupă din clasificarea LP-ului; se aprinde panoul punctului.',
    kick: L4, title: 'Miorelaxantele: periferice, centrale, cu acțiune directă', hud: [OFF],
    points: [
      { h: 'Periferic, depolarizant', d: ['suxametoniul (succinilcolina): !!blocant neuromuscular depolarizant!!'] },
      { h: 'Periferice, non-depolarizante', d: ['atracuriu, cisatracuriu, rocuroniu'] },
      { h: 'Centrale', d: ['clorzoxazonă, baclofen, tolperisonă'] },
      { h: 'Cu acțiune directă', d: ['dantrolen'] },
    ],
    xtra: 'Miorelaxantele periferice se mai numesc curarizante sau blocante neuromusculare.',
  },
  {
    lvl: 4, id: 'mio-nondep', scene: 'placa', sceneOpts: { mode: 'nondep' }, anim: true, beatDur: 8,
    spec: 'Placa motorie: sus terminația nervului motor cu vezicule de acetilcolină (galben), jos membrana fibrei musculare cu trei receptori nicotinici (fiecare cu un canal la mijloc), dedesubt fibra musculară. Pas 1: acetilcolina stă pe receptori, canalele sunt deschise, ionii de Na+ (albastru) intră; fibra e scurtă și groasă („mușchi contractat”). Pas 2: blocantul (dreptunghi portocaliu) stă pe situsul de legare, canalele sunt închise (bară), fibra e lungă și subțire („mușchi relaxat”). Pas 3: aceeași stare, cu indicațiile în caseta de jos. Pas 4: neostigmina, cu bară de inhibiție pe colinesterază, mai multe particule de acetilcolină în fantă; blocantul pleacă de pe receptori, acetilcolina îi ia locul, canalele se deschid din nou.',
    kick: L4, title: 'Non-depolarizantele ocupă receptorul și nu deschid canalul', hud: [OFF],
    points: [
      { h: 'Normal', d: ['acetilcolina se leagă de receptorul nicotinic al mușchiului scheletic → canalul se deschide → depolarizare → contracție'] },
      { h: 'Blocantul', d: ['intră în !!competiție!! cu acetilcolina pentru situsul de legare și nu deschide canalul → depolarizare mai mică, contracție mai slabă'] },
      { h: 'La ce se folosesc', d: ['relaxare musculară înainte de operație și la intubație, pentru ventilația mecanică; intravenos; revenire în 40–90 de minute'] },
      { h: 'Antagonizarea', d: ['inhibitorii colinesterazei (ex. neostigmina) opresc degradarea acetilcolinei, care scoate blocantul prin competiție'] },
    ],
  },
  {
    lvl: 4, id: 'mio-dep', scene: 'placa', sceneOpts: { mode: 'dep' }, anim: true, beatDur: 8,
    spec: 'Aceeași placă motorie, fără acetilcolină în fantă. Pas 1: suxametoniul (două discuri portocalii) stă pe receptori, canalele sunt deschise, ionii de Na+ intră; fibra tremură („contracții trecătoare”); caseta: faza I. Pas 2: suxametoniul rămâne pe receptori, dar canalele sunt închise; fibra e relaxată; caseta: faza II. Pas 3: aceeași stare, cu timpii în casetă. Pas 4: suxametoniul pleacă de pe receptori și se șterge; se aprinde caseta pseudocolinesterazei din plasmă.',
    kick: L4, title: 'Suxametoniul deschide canalul și rămâne pe receptor', hud: [OFF],
    points: [
      { h: 'Faza I', d: ['se leagă de receptor și îl deschide: !!depolarizare prelungită!!, cu contracții musculare trecătoare'] },
      { h: 'Faza II', d: ['repolarizare și desensibilizare: receptorul nu mai răspunde → mușchiul se relaxează'] },
      { h: 'Când se folosește', d: ['în urgență (intubație) și la proceduri chirurgicale scurte; intravenos; efect în sub 1 minut, durează sub 10 minute'] },
      { h: 'De ce ține puțin', d: ['trece în plasmă, unde îl degradează pseudocolinesteraza'] },
    ],
  },
  {
    lvl: 4, id: 'mio-ra', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'atracuriu', l: 'eliberează histamină: bronhoconstricție · vasodilatație', c: 'galben' },
      { t: 'laudanozina', l: 'neurotoxică: convulsii', c: 'galben' },
      { t: 'suxametoniu', l: 'deficit de pseudocolinesterază: paralizie de ore întregi', c: 'portocaliu' },
      { t: 'suxametoniu', l: 'hipertermie malignă · hiperkaliemie', c: 'portocaliu' },
    ] },
    anim: false, spec: 'Static: patru panouri (două pentru atracuriu, două pentru suxametoniu); se aprinde panoul punctului.',
    kick: L4, title: 'Reacțiile adverse ale curarizantelor', hud: [OFF],
    points: [
      { h: 'Atracuriul', d: ['eliberează histamină: bronhoconstricție, vasodilatație (hipotensiune, tahicardie reflexă, roșeață)'] },
      { h: 'Laudanozina', d: ['se formează din atracuriu; neurotoxică, declanșează convulsii; se acumulează în insuficiența renală'] },
      { h: 'Suxametoniul · pseudocolinesteraza', d: ['deficit sau activitate scăzută → se acumulează: pacientul nu se poate mișca și nu poate respira ore întregi'] },
      { h: 'Suxametoniul · alte două', d: ['!!hipertermia malignă!! (febră foarte mare, rigiditate musculară severă) · hiperkaliemie → aritmii cardiace severe'] },
    ],
    xtra: 'Apneea la deficitul de pseudocolinesterază e, în materialul Modulului 1, exemplul de reacție idiosincrazică.',
  },
  {
    lvl: 4, id: 'mio-centrale', scene: 'lant', sceneOpts: { lw: 250, rows: [
      { a: 'centralele', b: 'scad tonusul · spasm muscular și spasticitate', c: 'albastru' },
      { a: 'baclofen', b: 'activează GABA-B în măduvă · toleranță, dependență, sevraj', c: 'albastru' },
      { a: 'clorzoxazonă', b: 'formația reticulată descendentă · urină portocalie sau roșu-purpurie', c: 'albastru' },
      { a: 'dantrolen', b: 'blochează eliberarea Ca2+ în mușchi · hipertermia malignă · hepatotoxic la doze mari', c: 'violet' },
      { a: 'de evitat', b: 'cu deprimante ale SNC: deprimare respiratorie, comă, deces', c: 'roz' },
    ] },
    anim: false, spec: 'Static: cinci rânduri (centralele în general, baclofenul, clorzoxazona, dantrolenul, asocierea de evitat); se aprinde rândul punctului.',
    kick: L4, title: 'Centralele și dantrolenul', hud: [OFF],
    points: [
      { h: 'Centralele', d: ['interferă cu reflexele musculare și scad tonusul mușchilor scheletici: pentru spasm muscular și spasticitate'] },
      { h: 'Baclofenul', d: ['activează receptorii GABA-B din măduva spinării; hiporeflexie, hipotermie, bradicardie; pe termen lung: toleranță, dependență, sevraj'] },
      { h: 'Clorzoxazona', d: ['blochează conducerea în formația reticulată descendentă; colorează urina în portocaliu sau roșu-purpuriu'] },
      { h: 'Dantrolenul', d: ['acționează direct pe mușchi: blochează eliberarea Ca2+ din reticulul sarcoplasmic; tratează !!hipertermia malignă!!; dozele mari: hepatotoxicitate severă'] },
      { h: 'De evitat', d: ['la cei care iau deprimante ale SNC (barbiturice, opioide, antidepresive triciclice, alcool): deprimare respiratorie, comă, deces'] },
    ],
  },
  {
    lvl: 4, id: 'caz3', scene: 'lant', sceneOpts: { lw: 290, rows: [
      { a: 'cazul 3', b: 'operație: anestezic + miorelaxant periferic', c: 'alb' },
      { a: '1 · non-depolarizante', b: 'competiție cu acetilcolina, canalul rămâne închis', c: 'galben' },
      { a: '1 · depolarizante', b: 'deschid canalul și rămân legate: depolarizare prelungită, apoi desensibilizare', c: 'portocaliu' },
      { a: '2 · supradoză de non-depolarizant', b: 'neostigmină', c: 'verde' },
      { a: '2 · supradoză de depolarizant', b: 'fără antidot · respirație susținută până e degradat', c: 'roz' },
    ] },
    anim: false, spec: 'Static: cinci rânduri (enunțul, apoi cele două întrebări cu răspunsul pe noțiuni); se aprinde rândul punctului.',
    kick: L4 + ' · Cazul 3', title: 'Cazul 3: miorelaxant periferic la o operație', hud: ['cazul oficial din LP'],
    points: [
      { h: 'Enunțul', d: ['pentru o intervenție chirurgicală, pe lângă anestezic, pacientul are nevoie de un medicament cu efect miorelaxant periferic'] },
      { h: '1 · Non-depolarizantele', d: ['ocupă receptorul nicotinic prin competiție cu acetilcolina, fără să deschidă canalul'] },
      { h: '1 · Depolarizantele', d: ['deschid canalul și rămân legate: depolarizare prelungită, apoi repolarizare și desensibilizare'] },
      { h: '2 · Supradoza de non-depolarizant', d: ['!!neostigmină!!, inhibitor al colinesterazei'] },
      { h: '2 · Supradoza de depolarizant', d: ['nu are antidot; respirația se susține până îl degradează pseudocolinesteraza (presupus)'] },
    ],
    xtra: 'LP-ul pune întrebările fără răspunsuri: răspunsul e alcătuit din paginile de mecanism. Pentru depolarizante, LP-ul nu numește niciun antidot; susținerea respirației e presupusă.',
  },
];

// ---------- slide-urile arătate după runda de stații ----------
const FINAL = [
  {
    id: 'capcane', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'μ sau κ', l: 'în tabelul LP-ului: mioza și sedarea la κ · euforia și dependența fizică la μ', c: 'portocaliu' },
      { t: 'deprimarea respiratorie', l: 'μ (μ2) · κ: în platou · δ: slabă', c: 'roz' },
      { t: 'naloxona · naltrexona', l: 'antidot · dependența de etanol', c: 'verde' },
      { t: 'codeina', l: 'alcaloid de opiu, dar la antitusive', c: 'galben' },
      { t: 'sevrajul', l: 'AMPc și noradrenalina: în exces', c: 'albastru' },
      { t: 'neostigmina', l: 'în LP: doar la non-depolarizante', c: 'violet' },
    ] },
    anim: false, spec: 'Static: șase panouri, câte unul pe capcană; se aprinde panoul punctului.',
    kick: K + ' · Capcane', title: 'Șase lucruri care se încurcă ușor',
    points: [
      { h: 'μ sau κ', d: ['în tabelul LP-ului, !!mioza și sedarea!! sunt trecute la κ; euforia și dependența fizică, la μ'] },
      { h: 'Deprimarea respiratorie', d: ['la μ prin μ2; la κ e în platou; la δ e slabă'] },
      { h: 'Naloxona și naltrexona', d: ['naloxona e la !!antidoturi!!; naltrexona, la tratamentul dependenței de etanol'] },
      { h: 'Codeina', d: ['e alcaloid de opiu, dar în LP stă la antitusive'] },
      { h: 'Sevrajul', d: ['la oprire, AMPc și noradrenalina sunt !!în exces!!, nu scăzute'] },
      { h: 'Neostigmina', d: ['în LP antagonizează non-depolarizantele; pentru suxametoniu, care e depolarizant, LP-ul nu dă niciun antidot'] },
    ],
  },
  {
    id: 'tabel', layout: 'script', scene: 'cards', sceneOpts: { W: 600, H: 897, cols: 1, cards: [
      { t: 'opioidele', c: 'portocaliu' }, { t: 'naloxona', c: 'verde' }, { t: 'metadona · buprenorfina', c: 'albastru' }, { t: 'non-depolarizantele', c: 'galben' }, { t: 'suxametoniul', c: 'portocaliu' }, { t: 'baclofenul', c: 'albastru' }, { t: 'dantrolenul', c: 'violet' },
    ] },
    anim: false, spec: 'Static: șapte panouri pe o coloană îngustă, câte unul pe rândul tabelului; se aprinde panoul rândului.',
    kick: K + ' · Tabel', title: 'LP 5 pe un ecran',
    table: { head: ['Substanța', 'Mecanismul', 'La ce', 'De ținut minte'], rows: [
      ['opioidele (morfină, fentanil, tramadol)', '!!stimulează receptorii opioizi!!: AMPc scade, intră mai puțin Ca2+, K+ iese', 'analgezie spinală și supraspinală', 'deprimare respiratorie, mioză, sedare, dependență fizică; la oprire: sindrom de abstinență'],
      ['naloxona', 'antagonist al receptorilor opioizi', '!!antidot!! în supradoză', ''],
      ['metadona; buprenorfina + naloxona', '', 'tratamentul dependenței de opioide', ''],
      ['atracuriu, cisatracuriu, rocuroniu', 'competiție cu acetilcolina, canalul rămâne închis', 'operații, intubație', 'antagonizate de neostigmină'],
      ['suxametoniu', 'depolarizare prelungită, apoi desensibilizare', 'intubație de urgență, proceduri scurte', 'pseudocolinesteraza; !!hipertermie malignă!!; hiperkaliemie'],
      ['baclofen', 'activează GABA-B în măduvă', 'spasm muscular, spasticitate', 'toleranță, dependență, sevraj'],
      ['dantrolen', 'blochează eliberarea Ca2+ din reticulul sarcoplasmic', 'hipertermia malignă', 'hepatotoxic la doze mari'],
    ] },
  },
];

// ---------- stațiile: fișa de barem a clasei + un caz din LP cu altă formulare ----------
const PRES = 'Forma fișei e cea din baremele Modulului 1, neconfirmată pentru Modulul 2. Cazul e făcut după cel din LP, nu e subiect oficial.';
const ST = {
  1: {
    scena: fisa('Fișa pacientului', ['pacient cu durere intensă după o operație', 'primește fentanil']),
    ordine: ['a · ce tip de substanță e fentanilul și din ce grupă face parte', 'b · mecanismul la sinapsă, în pași', 'c · în ce două locuri oprește durerea', 'd · celelalte două grupe, cu câte un reprezentant', 'e · cele patru nume trecute în alte grupe și la ce servesc'],
    secunde: 240, abrevieri: 'AMPc OSPE',
    items: [
      { g: 'a · Tipul', t: 'analgezic opioid: stimulează receptorii opioizi (agonist)', la: 'clase', elim: true },
      { g: 'a · Tipul', t: 'derivat de fenilpiperidină, ca petidina', la: 'clase' },
      { g: 'b · Mecanismul', t: 'activează receptorul opioid presinaptic → scade AMPc', la: 'sinapsa' },
      { g: 'b · Mecanismul', t: 'scade intrarea Ca2+ → se eliberează mai puțin mediator', la: 'sinapsa' },
      { g: 'b · Mecanismul', t: 'postsinaptic: iese K+ din neuron', la: 'sinapsa' },
      { g: 'b · Mecanismul', t: 'transmisia semnalului e redusă → analgezie', la: 'sinapsa' },
      { g: 'c · Unde', t: 'în măduva spinării, la sinapsa dintre neuronul senzitiv primar și cel secundar: analgezie spinală', la: 'calea' },
      { g: 'c · Unde', t: 'în trunchiul cerebral: analgezie supraspinală', la: 'calea' },
      { g: 'd · Grupele', t: 'alcaloizi din opiu natural: morfină (oxicodonă, dihidrocodeină)', la: 'clase' },
      { g: 'd · Grupele', t: 'alte opioide: tramadol', la: 'clase' },
      { g: 'e · Alte grupe', t: 'codeina: antitusiv', la: 'rude' },
      { g: 'e · Alte grupe', t: 'naloxona: antidot', la: 'rude' },
      { g: 'e · Alte grupe', t: 'metadona, buprenorfina + naloxona: tratamentul dependenței de opioide', la: 'rude' },
      { g: 'e · Alte grupe', t: 'naltrexona: tratamentul dependenței de etanol', la: 'rude' },
    ],
  },
  2: {
    scena: fisa('Fișa pacientului', ['bărbat, 35 de ani, accident de mașină', 'fracturi costale, pneumotorax', 'primește morfină injectabil, la 4 ore', 'a doua zi: se găsește și un hematom subdural']),
    ordine: ['a · pe ce receptor se bazează analgezia și cu ce proteină e cuplat', 'b · efectele acestui receptor', 'c · ceilalți doi receptori și efectele lor', 'd · mecanismul analgeziei, pe scurt', 'e · riscul tratamentului la acest pacient și verdictul', 'f · ce se schimbă cu hematomul subdural'],
    secunde: 240, abrevieri: 'AMPc OSPE',
    items: [
      { g: 'a · Receptorul', t: 'receptorul μ, cuplat cu proteina Gi', la: 'miu', elim: true },
      { g: 'b · Efectele μ', t: 'analgezie supraspinală și spinală', la: 'miu' },
      { g: 'b · Efectele μ', t: 'euforie, dependență fizică', la: 'miu' },
      { g: 'b · Efectele μ', t: 'tonus crescut al musculaturii netede circulare → peristaltism diminuat', la: 'miu' },
      { g: 'b · Efectele μ', t: 'deprimare respiratorie (μ2)', la: 'miu' },
      { g: 'c · κ și δ', t: 'κ (Go): analgezie spinală, disforie sau efecte psihotomimetice', la: 'receptori' },
      { g: 'c · κ și δ', t: 'κ: mioză, sedare, deprimare respiratorie în platou', la: 'receptori' },
      { g: 'c · κ și δ', t: 'δ (Go): analgezie slabă, analgezie periferică, deprimare respiratorie slabă', la: 'receptori' },
      { g: 'd · Mecanismul', t: 'scade AMPc, intră mai puțin Ca2+, iese K+ → transmisia durerii e redusă', la: 'caz1-r' },
      { g: 'e · Riscul', t: 'deprimare respiratorie, la un pacient care are deja pneumotorax', la: 'caz1-r' },
      { g: 'e · Riscul', t: 'verdictul: potrivit pentru durere, dar cu prudență, cu respirația urmărită', la: 'caz1-r', presupus: true },
      { g: 'f · Hematomul subdural', t: 'mioza și sedarea: semne după care se urmărește un traumatism cranian', la: 'caz1-r', presupus: true },
      { g: 'f · Hematomul subdural', t: 'se adaugă deprimarea respiratorie: morfina e de evitat', la: 'caz1-r', presupus: true },
    ],
  },
  3: {
    scena: fisa('Fișa pacientului', ['bărbat, 28 de ani, heroină injectabilă de 3 ani', 'are nevoie de doze tot mai mari', 'a oprit brusc de 2 zile și se simte foarte rău', 'prietenul lui: adus după o supradoză'], 'roz'),
    ordine: ['a · de ce are nevoie de doze tot mai mari', 'b · ce are acum, ce fel de dependență arată și din ce circuit vine euforia', 'c · mecanismul din locus coeruleus, în pași', 'd · regula simptomelor și exemple', 'e · medicația și ce poate agrava', 'f · prietenul: semnele supradozei, antidotul și tipul lui'],
    secunde: 240, abrevieri: 'AMPc OSPE',
    items: [
      { g: 'a · Dozele', t: 'toleranță cronică', la: 'toleranta' },
      { g: 'a · Dozele', t: 'scade numărul de receptori (down-regulation)', la: 'toleranta' },
      { g: 'b · Acum', t: 'sindrom de abstinență', la: 'toleranta', elim: true },
      { g: 'b · Acum', t: 'dependență fizică', la: 'toleranta' },
      { g: 'b · Acum', t: 'euforia: opioidul oprește frâna GABA-ergică din aria tegmentală ventrală → dopamină în nucleus accumbens', la: 'recompensa' },
      { g: 'c · Mecanismul', t: 'receptorii μ: numeroși în neuronii adrenergici din locus coeruleus', la: 'sevraj-mec' },
      { g: 'c · Mecanismul', t: 'acut: opioidul inhibă adenilat-ciclaza → scade AMPc', la: 'sevraj-mec' },
      { g: 'c · Mecanismul', t: 'cronic: neuronii se adaptează, AMPc se normalizează', la: 'sevraj-mec' },
      { g: 'c · Mecanismul', t: 'la oprire: producție excesivă de AMPc și eliberare de noradrenalină', la: 'sevraj-mec' },
      { g: 'd · Simptomele', t: 'sunt opuse efectelor medicamentului', la: 'toleranta' },
      { g: 'd · Simptomele', t: 'dureri, disforie, agitație, midriază, diaree', la: 'sevraj', presupus: true },
      { g: 'e · Medicația', t: 'metadonă sau buprenorfină + naloxonă', la: 'sevraj' },
      { g: 'e · Medicația', t: 'poate agrava: un agonist parțial (ex. buprenorfina) dat peste heroină', la: 'sevraj', presupus: true },
      { g: 'f · Supradoza', t: 'deprimare respiratorie, mioză, sedare (până la comă)', la: 'supradoza' },
      { g: 'f · Supradoza', t: 'naloxonă, antidotul', la: 'supradoza' },
      { g: 'f · Supradoza', t: 'antagonist al receptorilor opioizi', la: 'supradoza', presupus: true },
    ],
  },
  4: {
    scena: fisa('Fișa pacientului', ['intubație de urgență', 'primește suxametoniu', 'după 2 ore tot nu respiră singur']),
    ordine: ['a · ce tip de miorelaxant e', 'b · mecanismul, în două faze', 'c · de ce nu și-a revenit', 'd · cum lucrează un non-depolarizant și cu ce se antagonizează', 'e · alte două reacții adverse ale suxametoniului și tratamentul uneia'],
    secunde: 240, abrevieri: 'OSPE',
    items: [
      { g: 'a · Tipul', t: 'miorelaxant periferic (curarizant): blocant neuromuscular depolarizant', la: 'mio-clase', elim: true },
      { g: 'b · Mecanismul', t: 'faza I: deschide canalul receptorului nicotinic → depolarizare prelungită, contracții trecătoare', la: 'mio-dep' },
      { g: 'b · Mecanismul', t: 'faza II: repolarizare și desensibilizare → relaxare', la: 'mio-dep' },
      { g: 'c · De ce', t: 'e degradat în plasmă de pseudocolinesterază', la: 'mio-dep' },
      { g: 'c · De ce', t: 'deficit sau activitate scăzută a pseudocolinesterazei → se acumulează', la: 'mio-ra' },
      { g: 'd · Non-depolarizantul', t: 'competiție cu acetilcolina, fără să deschidă canalul', la: 'mio-nondep' },
      { g: 'd · Non-depolarizantul', t: 'antagonizat de neostigmină, inhibitor al colinesterazei', la: 'mio-nondep' },
      { g: 'e · Reacții adverse', t: 'hipertermia malignă', la: 'mio-ra' },
      { g: 'e · Reacții adverse', t: 'hiperkaliemie → aritmii cardiace severe', la: 'mio-ra' },
      { g: 'e · Reacții adverse', t: 'dantrolen în hipertermia malignă', la: 'mio-centrale' },
    ],
  },
};

// ---------- forma cerută de motorul comun (tools/GHID_motor_nivele.md) ----------
export const DECK = { id: 'farma-lp05', materie: 'farma', materieNume: 'Farmacologie', modul: 2, scurt: 'LP 5', titlu: 'LP 5 · Analgezice opioide. Miorelaxante', final: FINAL };

const LT = [['opioide-mecanism', 'Opioidele: grupe și mecanism', 12], ['receptori-caz1', 'Receptorii opioizi și cazul 1', 11], ['dependenta-supradoza', 'Dependența, sevrajul, supradoza', 14], ['miorelaxante', 'Miorelaxantele', 12]];
export const NIVELE = LT.map(([id, titlu, minute], k) => {
  const slides = SL.filter((s) => s.lvl === k + 1); const st = ST[k + 1]; const ids = new Set(slides.map((s) => s.id));
  st.items.forEach((it) => { if (!ids.has(it.la)) throw new Error(`stația ${k + 1}: „${it.la}” nu e slide al nivelului`); });
  return { id, titlu, minute, slides, statie: { ...st, presupus: k === 3 ? PRES + ' Miorelaxantele nu sunt în tematica OSPE.' : PRES } };
});
