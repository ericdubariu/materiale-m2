// Fiziologie LP 1 (Modulul 2): reflexele, reflexograma achileană, timpul de reacție. PE NIVELURI, pe motorul comun.
// Sursa: materialul oficial de LP al Disciplinei de Fiziologie („Examinarea reflexelor la om și broască”, pag. 29–30 și 35–39;
// „Determinarea timpului de reacție”, pag. 41 și 47). Temele OSPE acoperite: 3 (leziunea căii piramidale) și 4 (tiroida pe reflexogramă).
// Stațiile: noțiunile vin din baremele OSPE ale disciplinei (2025–2026) unde există; restul din LP sau din tematică, marcate presupus.
// `xtra` = avertisment scurt (chenarul albastru), nu materie.

export const GLOS = [
  ['LP', 'lucrarea practică'],
  ['OSPE', 'examen practic obiectiv structurat (EN: objective structured practical examination)'],
  ['AVC', 'accidentul vascular cerebral'],
  ['RA', 'reflexograma achileană'],
  ['ms', 'milisecunde'],
  ['cm', 'centimetri'],
  ['C5', 'al 5-lea segment medular cervical'], ['C6', 'al 6-lea segment medular cervical'], ['C8', 'al 8-lea segment medular cervical'],
  ['Th7–8', 'segmentele medulare toracale 7–8'], ['Th9–10', 'segmentele medulare toracale 9–10'], ['Th11–12', 'segmentele medulare toracale 11–12'],
  ['L2', 'al 2-lea segment medular lombar'], ['L4', 'al 4-lea segment medular lombar'], ['L5', 'al 5-lea segment medular lombar'], ['S1', 'primul segment medular sacrat'],
  ['VO', 'perpendiculara din vârful curbei pe linia de bază'], ['MQ', 'paralela cu linia de bază, prin mijlocul M'], ['SP', 'distanța de la stimul la punctul P'],
  ['m/s²', 'metri pe secundă la pătrat'],
  ['vs.', 'față de (versus)'],
  ['ex.', 'exemplu'],
];

export const TERMS = [
  ['monosinaptic', 'monosinaptic', 'cu o singură sinapsă: fibra aferentă face sinapsă direct cu motoneuronul'],
  ['polisinaptic', 'polisinaptic', 'cu unul sau mai mulți neuroni intercalari între aferent și motoneuron'],
  ['intercalar', 'neuronii intercalari', 'interneuronii dintre neuronul aferent și cel eferent'],
  ['iradi', 'iradierea', 'la un stimul mai puternic răspund tot mai multe grupe musculare'],
  ['fusul', 'fusul neuromuscular', 'receptorul din mușchi, stimulat de alungire'],
  ['osteotendin', 'reflexul osteotendinos', 'reflexul declanșat prin lovirea tendonului (miotatic)'],
  ['Babinski', 'semnul Babinski', 'extensia halucelui, cu degetele răsfirate în evantai, la excitarea plantei'],
  ['piramidal', 'calea piramidală', 'calea motorie de la cortex la motoneuronii din măduvă'],
  ['haluce', 'halucele', 'degetul mare de la picior'],
  ['semitimp', 'semitimpul de relaxare', 'timpul de la percuție până la jumătatea relaxării'],
  ['olecran', 'olecranul', 'vârful osos al cotului'],
];

const HR = (p, x = '') => ['LP „Examinarea reflexelor”, pag. ' + p + (x ? ' · ' + x : '')];
const HT = (p) => ['LP „Timpul de reacție”, pag. ' + p + ' · nu e în tematica OSPE'];
const FORMA = 'Forma stației e cea din baremele 2025–2026; pentru anul acesta nu e confirmată.';

const S = [
  /* ---------- 1 · arcul reflex ---------- */
  {
    id: 'start',
    scene: 'start1',
    anim: false,
    spec: 'Static (doar ciocanul lovește în buclă): omul așezat cu ciocanul la tendonul rotulian și o reflexogramă achileană.',
    kick: 'LP 1 · Înainte să începi',
    title: 'Două teme OSPE într-un LP',
    hud: ['tematica OSPE Fiziologie, Modulul 2 (2026–2027)'],
    xtra: 'Forma stației e luată din baremele OSPE ale disciplinei din 2025–2026, când materia se făcea în anul III. Pentru anul acesta nu e confirmată.',
    points: [
      { h: 'Tema 3', d: ['leziunea căii piramidale: !!reflexe exagerate, semnul Babinski!!'] },
      { h: 'Tema 4', d: ['hipo- și hipertiroidia pe !!reflexograma achileană!!; temă nouă, fără barem vechi'] },
      { h: 'Arcul reflex', d: ['nu e trecut în tematică, dar a picat anul trecut: mono- vs. polisinaptic'] },
      { h: 'Timpul de reacție', d: ['nu e în tematică și n-a picat: e scurt, în ultimul nivel'] },
    ],
  },
  {
    id: 'arcul',
    scene: 'arc', anim: true, beatDur: 5,
    spec: 'Punctul 1: săgeata portocalie (stimulul) lovește receptorul din piele. Punctul 2: impulsul galben merge pe calea aferentă (galbenă), prin ganglionul spinal, până în cornul posterior. Punctul 3: impulsul trece prin substanța cenușie (centrul), din cornul posterior spre cel anterior. Punctul 4: impulsul merge pe calea eferentă (albastră) din cornul anterior spre mușchi. Punctul 5: mușchiul se scurtează și se îngroașă. Punctul 6: X pe calea aferentă; impulsul se oprește la X, mușchiul rămâne relaxat.',
    kick: 'LP 1 · Arcul reflex', title: 'Cinci verigi, de la stimul la răspuns',
    hud: HR('29, Figura 11'),
    points: [
      { h: 'Receptorul', d: ['primește stimulul: exteroceptori, interoceptori etc.'] },
      { h: 'Calea aferentă', d: ['nervul senzitiv'] },
      { h: 'Centrul reflex', d: ['la diferite niveluri ale sistemului nervos central'] },
      { h: 'Calea eferentă', d: ['de obicei nervul motor'] },
      { h: 'Organul efector', d: ['mușchi sau glandă'] },
      { h: 'Integritatea arcului', d: ['reflexul cere !!arcul reflex întreg!!: lezarea oricărei verigi modifică răspunsul, calitativ și cantitativ'] },
    ],
  },
  {
    id: 'innascute',
    scene: 'cards', anim: false, spec: 'Static: două carduri (necondiționate, condiționate), cu exemplele; se aprinde cardul punctului.',
    sceneOpts: { cards: [['necondiționate', 'înnăscute\nsimple: clipit, tuse, strănut\ncomplexe: alimentar, de apărare'], ['condiționate', 'elaborate în cursul vieții\nse sting când nu mai sunt necesare']], cols: 1, map: [[0], [1]] },
    kick: 'LP 1 · Necondiționate și condiționate', title: 'Cu unele te naști, pe altele le înveți',
    hud: HR('29'),
    points: [
      { h: 'Reflexele necondiționate', d: ['!!înnăscute!!: !!prezente la toți indivizii unei specii!!, !!esențiale pentru viața individului!!', 'simple (clipit, tuse, strănut) sau complexe (alimentar, de apărare)'] },
      { h: 'Reflexele condiționate', d: ['se elaborează în cursul vieții: un excitant indiferent coincide de mai multe ori cu unul necondiționat și ajunge să declanșeze răspunsul', 'cele care nu mai sunt necesare se pierd (stingerea)'] },
    ],
  },
  {
    id: 'desenul',
    scene: 'arcs2', anim: false,
    spec: 'Static: două arcuri reflexe pe măduva în secțiune (cornul posterior sus). Sus, monosinaptic: fibra galbenă din fusul mușchiului intră prin cornul posterior și face sinapsă direct pe motoneuronul albastru. Jos, polisinaptic: fibra galbenă din piele, doi neuroni intercalari violet, apoi motoneuronul. Se aprinde arcul punctului.',
    kick: 'LP 1 · Mono- sau polisinaptic, pe desen', title: 'Te uiți în centru și numeri sinapsele',
    hud: HR('29–30'),
    points: [
      { h: 'Monosinaptic', d: ['în centrul reflex vezi !!sinapsă directă între neuronul aferent și cel eferent!!: nu există neuroni intercalari', 'ex.: reflexele miotatice, osteotendinoase'] },
      { h: 'Polisinaptic', d: ['în centrul reflex vezi !!unul sau mai mulți neuroni intercalari!!, deci mai multe sinapse', 'ex.: reflexele de flexie: îndepărtarea de un agent nociv (înțepătură, obiect fierbinte)'] },
    ],
  },
  {
    id: 'monopoli',
    scene: 'monoPoly', anim: true, beatDur: 6,
    spec: 'Stânga (monosinaptic): impulsul pleacă din mușchi, urcă pe aferent, trece direct pe motoneuron și coboară pe eferent; cronometrul arată „sub 1–2 ms”; același mușchi se contractă. Dreapta (polisinaptic): impulsul pleacă din piele și trece prin doi interneuroni violet; cronometrul ajunge la ~10 ms, apoi mușchiul se contractă. Punctul 3 (stimul mai puternic): la mono același mușchi se contractă mai gros, al doilea rămâne relaxat; la poli impulsul merge și pe a doua fibră eferentă și se contractă și al doilea mușchi.',
    kick: 'LP 1 · Mono- vs. polisinaptic', title: 'O sinapsă e rapidă; mai multe întârzie și iradiază',
    hud: HR('29–30'),
    points: [
      { h: 'Monosinaptice', d: ['!!viteză mare de conducere, timp de latență foarte scurt!! (sub 1–2 ms)', '!!strict limitate, nu iradiază!!'] },
      { h: 'Polisinaptice', d: ['neuroni intercalari; !!timp reflex mai lung!! (8–12 ms)', '!!răspuns proporțional cu intensitatea stimulului; iradiază!!'] },
      { h: 'La un stimul mai puternic', d: ['monosinaptic: doar o contracție mai puternică', 'polisinaptic: tot mai multe grupe musculare (iradierea)'] },
    ],
  },
  /* ---------- 2 · reflexele osteotendinoase ---------- */
  {
    id: 'intinderea',
    scene: 'stretch', anim: true, beatDur: 5,
    spec: 'Punctul 1: ciocanul lovește tendonul rotulian; mușchiul de pe fața anterioară a coapsei e întins scurt, fusul galben din el pulsează. Punctul 2: impulsul galben merge pe nervul aferent, prin ganglion, în măduvă. Punctul 3: trece direct pe motoneuronul din cornul anterior. Punctul 4: impulsul merge pe eferent (albastru) înapoi la același mușchi, care se scurtează, iar gamba se ridică.',
    kick: 'LP 1 · Reflexul osteotendinos', title: 'Lovești tendonul, întinzi mușchiul, el se contractă',
    hud: HR('35', 'tema 3'),
    points: [
      { h: 'Alungirea mușchiului', d: ['lovirea tendonului alungește scurt mușchiul și !!stimulează fusul neuromuscular!!'] },
      { h: 'Spre măduvă', d: ['impulsul electric e condus până la măduva spinării'] },
      { h: 'Direct pe motoneuron', d: ['neuronul senzitiv face în general sinapsă și cu un interneuron, dar aici contează că !!stimulează direct motoneuronii!!'] },
      { h: 'Contracția', d: ['motoneuronii inițiază contracția: un răspuns motor rapid, predictibil'] },
    ],
  },
  {
    id: 'niveluri',
    scene: 'otMap', anim: false, spec: 'Static: om în picioare, din față; se aprinde pe rând locul percuției: plica cotului (bicipital), deasupra olecranului (tricipital), sub rotulă (rotulian), deasupra călcâiului (achilean), fiecare cu segmentele medulare.',
    kick: 'LP 1 · Cele 4 reflexe osteotendinoase', title: 'Patru tendoane, patru niveluri medulare',
    hud: HR('35–36', 'tema 3'),
    xtra: 'LP-ul întreabă ce mișcare rezultă (la rotulian și achilean și ce mușchi), dar nu scrie răspunsul; la tricipital scrie „biceps”.',
    points: [
      { h: 'Bicipital', d: ['centrul în !!C5–C6!!', 'percuți policele tău, pus pe tendonul bicepsului, la plica cotului', 'contracție discretă a bicepsului brahial, de obicei fără mișcare evidentă'] },
      { h: 'Tricipital', d: ['centrul în !!C6–C8!!', 'percuți tendonul tricipital, deasupra olecranului'] },
      { h: 'Rotulian', d: ['centrul în !!L2–L4!!', 'percuți tendonul rotulian'] },
      { h: 'Achilean', d: ['centrul în !!L5–S1!!', 'percuți tendonul lui Achile'] },
    ],
  },
  {
    id: 'notarea',
    scene: 'otNote', anim: false, spec: 'Static: sus, banda „dreapta ↔ stânga”; dedesubt trei rânduri cu omul așezat: 0 (gamba nu se mișcă), + (se ridică puțin), ++ (se ridică mult). Se aprinde rândul punctului.',
    kick: 'LP 1 · Cum notezi reflexul', title: '0, + sau ++, mereu pe ambele părți',
    hud: HR('35–36', 'tema 3'),
    points: [
      { h: 'Cum explorezi', d: ['!!bilateral, comparativ și simetric!!', 'răspunsul poate fi normal, accentuat, diminuat sau abolit'] },
      { h: 'Notat cu 0', d: ['reflexul e !!absent!!: nu l-ai putut declanșa'] },
      { h: 'Notat cu +', d: ['reflexul e !!prezent!!'] },
      { h: 'Notat cu ++', d: ['reflexul e prezent, dar !!exagerat!! (accentuat, foarte amplu)'] },
    ],
  },
  {
    id: 'comparatia',
    scene: 'otCut', anim: false, spec: 'Static: tabel cu 3 rânduri (numărul de sinapse, viteza și latența, stimulul mai puternic) × 2 coloane (osteotendinos, cutanat); se aprinde rândul punctului.',
    kick: 'LP 1 · Osteotendinos vs. cutanat', title: 'Tendonul: o sinapsă. Pielea: mai multe',
    hud: HR('29–30 și 37', 'tema 3'),
    points: [
      { h: 'Tipul', d: ['osteotendinos: !!monosinaptic!! · cutanat: !!polisinaptic!!'] },
      { h: 'Viteza și latența', d: ['osteotendinos: viteză mare de conducere, latență foarte scurtă · cutanat: !!timp reflex mai lung!!'] },
      { h: 'Limitarea și iradierea', d: ['osteotendinos: strict limitat, nu iradiază · cutanat: !!iradiază!! la stimuli mai puternici'] },
    ],
  },
  /* ---------- 3 · reflexele cutanate, Babinski, calea piramidală ---------- */
  {
    id: 'abdominale',
    scene: 'abdo', anim: false, spec: 'Static: abdomenul din față; săgețile de excitare la trei niveluri: paralel cu rebordul costal (Th7–8), în dreptul ombilicului (Th9–10), paralel cu arcada inghinală (Th11–12); jos caseta „abolite”.',
    kick: 'LP 1 · Reflexele cutanate abdominale', title: 'Exciți pielea, se contractă mușchiul de sub ea',
    hud: HR('37'),
    points: [
      { h: 'Reflexele cutanate', d: ['sunt !!polisinaptice!!, de îndepărtare: contracția mușchiului subiacent la stimularea superficială a pielii', 'abdominalele: excitare cu un ac; notezi 0 sau +'] },
      { h: 'Cele trei abdominale', d: ['superior !!Th7–8!!: paralel cu rebordul costal', 'mijlociu !!Th9–10!!: în dreptul ombilicului', 'inferior !!Th11–12!!: paralel cu arcada inghinală'] },
      { h: 'Când lipsesc', d: ['abolite în leziunile arcului reflex medular: polinevrite, radiculite, poliomielită', 'mai greu de explorat la obezi și la musculatura foarte dezvoltată'] },
    ],
  },
  {
    id: 'plantar',
    scene: 'plantar', anim: true, beatDur: 5,
    spec: 'Sus, piciorul normal din profil: acul merge pe plantă de la călcâi spre degete, iar degetele se flectează în jos. Jos, același stimul, dar halucele se ridică (extensie) și celelalte degete se răsfiră în evantai. Punctul 3: pastila verde „până la 2 ani: fiziologic”; punctul 4: pastila roz „după 2 ani: leziune piramidală”.',
    kick: 'LP 1 · Reflexul cutanat plantar', title: 'Normal degetele coboară; la Babinski halucele urcă',
    hud: HR('37, Figura 14', 'tema 3'),
    xtra: 'LP: sub 2 ani semnul poate apărea fiziologic. În barem, la 1 an, răspunsul punctat e extensia halucelui cu răsfirarea în evantai.',
    points: [
      { h: 'Reflexul plantar normal (L5–S1)', d: ['exciți fața externă a plantei, de la călcâi spre degete → !!flexia plantară a degetelor!!', 'așa răspunde un adult sănătos'] },
      { h: 'Semnul Babinski', d: ['la aceeași excitare: !!extensia halucelui și răsfirarea celorlalte degete în evantai!!'] },
      { h: 'Până la 2 ani', d: ['semnul Babinski poate apărea !!fiziologic!!'] },
      { h: 'După 2 ani', d: ['e !!patologic!!: apare în leziuni ale căilor piramidale'] },
    ],
  },
  {
    id: 'piramidala',
    scene: 'pyramid', anim: false, spec: 'Static: creierul, calea piramidală albastră de la cortexul motor, care trece linia mediană și ajunge la motoneuronul din măduvă, apoi la mușchi; punctul 1: X pe cale (AVC, scleroză multiplă); punctul 2: caseta „reflexe osteotendinoase exagerate (++)”; punctul 3: caseta „semnul Babinski”.',
    kick: 'LP 1 · Leziunea căii piramidale', title: 'Reflexele cresc și apare Babinski',
    hud: ['tematica OSPE, tema 3 · LP pag. 35–37'],
    xtra: '„Reflexe exagerate”, AVC și scleroza multiplă vin din tematica OSPE. LP-ul scrie doar că Babinski apare în leziunile căilor piramidale.',
    points: [
      { h: 'Boala', d: ['leziunea căii piramidale: !!AVC, scleroză multiplă!!'] },
      { h: 'Reflexele osteotendinoase', d: ['le explorezi bilateral, comparativ, simetric → !!exagerate (++)!!'] },
      { h: 'Reflexul plantar', d: ['în loc de flexia degetelor → !!semnul Babinski!!'] },
    ],
  },
  /* ---------- 4 · reflexograma achileană ---------- */
  {
    id: 'reflexograma',
    scene: 'raSetup', anim: false, spec: 'Static: pacientul în genunchi pe scaun, mâinile pe spătar, laba atârnă liber; ciocanul la tendonul lui Achile; reflexograful cu fotocelula sub plante.',
    kick: 'LP 1 · Reflexograma achileană', title: 'Tricepsul sural, desenat pe hârtie',
    hud: HR('38', 'tema 4'),
    points: [
      { h: 'Ce este RA', d: ['înscrierea grafică a !!contracției și relaxării mușchiului triceps sural!!, după percuția tendonului lui Achile'] },
      { h: 'Cum stă pacientul', d: ['în genunchi pe un scaun, cu plantele relaxate în zona de înregistrare a reflexografului'] },
      { h: 'Traseul', d: ['cu fotocelulă electrică are aspect !!monofazic!!: o singură undă'] },
      { h: 'Legătura cu tiroida', d: ['durata contracției și relaxării mușchilor striați e influențată de !!nivelul hormonilor tiroidieni circulanți!!'] },
    ],
  },
  {
    id: 'traseul',
    scene: 'raTrace', anim: true, beatDur: 4,
    spec: 'Traseul se desenează pe bucăți, câte una pe punct: S = percuția (linia punctată portocalie); N = porțiunea scurtă cu artefactul loviturii; C = unda amplă ascendentă; R = coborârea; A = oscilațiile mici de la sfârșit, în jurul liniei de bază.',
    kick: 'LP 1 · Cum citești traseul', title: 'S, N, C, R, A: cinci litere pe o curbă',
    hud: HR('38, Figura 15', 'tema 4'),
    points: [
      { h: 'S · stimulul', d: ['!!percuția tendonului lui Achile!!'] },
      { h: 'N · conducerea', d: ['influxul nervos merge de la receptori la măduvă și înapoi la mușchi; lovitura de ciocan îl artefactează'] },
      { h: 'C · contracția', d: ['!!unda amplă ascendentă!!'] },
      { h: 'R · relaxarea', d: ['a tricepsului sural: !!versantul descendent!!'] },
      { h: 'A · artefactele', d: ['oscilațiile piciorului la sfârșitul relaxării'] },
    ],
  },
  {
    id: 'semitimpul',
    scene: 'halfT', anim: true, beatDur: 4,
    spec: 'Pe traseul RA (alb), construcția portocalie apare pas cu pas: punctul 1 vârful V și perpendiculara VO pe linia de bază; punctul 2 mijlocul M; punctul 3 paralela MQ până pe panta descendentă (Q); punctul 4 din Q o paralelă cu VO până la linia de bază (P); punctul 5 segmentul galben SP, etichetat „T = SP”.',
    kick: 'LP 1 · Semitimpul de relaxare (T)', title: 'De la percuție la jumătatea coborârii',
    hud: HR('38–39', 'tema 4'),
    why: 'Artefactele (A) fac greu de stabilit sfârșitul relaxării, deci se folosește !!numai prima jumătate a versantului descendent!!.',
    points: [
      { h: 'Din vârf', d: ['din vârful curbei (V) cobori VO, perpendicular pe linia de bază'] },
      { h: 'Jumătatea', d: ['M = mijlocul lui VO'] },
      { h: 'Paralela', d: ['din M tragi MQ, paralel cu linia de bază, până pe versantul descendent'] },
      { h: 'Înapoi la bază', d: ['din Q cobori paralel cu VO, până în P'] },
      { h: 'Rezultatul', d: ['!!distanța SP = semitimpul relaxării (T)!!', 'faci media a cel puțin 3 înregistrări, pe ambele părți'] },
    ],
  },
  {
    id: 'tiroida',
    scene: 'thyro', anim: true, beatDur: 5,
    spec: 'Pe aceeași axă: punctul 1 se desenează curba normală (albă) și apar valorile normale; punctul 2 o curbă roz continuă, mai scurtă (hipertiroidie); punctul 3 o curbă roz întreruptă, mai lungă (hipotiroidie). Toate trei pornesc de la aceeași percuție.',
    kick: 'LP 1 · Tiroida pe reflexogramă', title: 'Hiper scurtează, hipo alungește',
    hud: HR('38–39', 'tema 4'),
    points: [
      { h: 'Semitimpul normal (T)', d: ['sub 40 de ani: !!260–340 ms!!', 'peste 40 de ani: !!280–360 ms!!'] },
      { h: 'Hipertiroidie', d: ['durata RA e !!scurtată!!: T sub limita de jos'] },
      { h: 'Hipotiroidie', d: ['durata RA e !!alungită!!: T peste limita de sus'] },
    ],
  },
  /* ---------- 5 · timpul de reacție ---------- */
  {
    id: 'suma',
    scene: 'rtChain', anim: true, beatDur: 4,
    spec: 'Becul se aprinde și lumina ajunge la ochi (punctul 1); impulsul merge pe calea aferentă galbenă spre cortex (punctul 2); trece între cele două zone corticale (punctul 3); coboară pe calea albastră spre mână (punctul 4); degetul apasă butonul (punctul 5). Jos, câte un segment al sumei se umple la fiecare punct.',
    kick: 'LP 1 · Timpul de reacție', title: 'De la stimul la mișcarea voluntară: o sumă',
    hud: HT('41'),
    xtra: 'La impulsurile motorii LP-ul scrie „pe căile aferente”; corect e „eferente”.',
    why: 'Timpul de reacție = !!intervalul dintre stimul și reacția voluntară!!. Reflexul miotatic are o singură sinapsă, în măduvă, deci e foarte rapid; reacția voluntară trece prin creier: mai mulți neuroni și sinapse, timp mai lung.',
    points: [
      { h: 'Percepția', d: ['stimulul e detectat de receptori'] },
      { h: 'Căile aferente', d: ['transmit impulsurile senzoriale'] },
      { h: 'Latența corticală', d: ['în creier'] },
      { h: 'Impulsurile motorii', d: ['pe căile eferente, spre mușchi'] },
      { h: 'Execuția', d: ['mișcarea'] },
    ],
  },
  {
    id: 'factorii',
    scene: 'cards', anim: false, spec: 'Static: trei carduri (stimulul, condițiile, subiectul) cu factorii; se aprinde cardul punctului.',
    sceneOpts: { cards: [['stimulul', 'puternic: reacție mai promptă, până la o limită\nvizual: mai rapid decât auditiv sau tactil'], ['condițiile', 'antrenamentul scurtează timpul\noboseala, bolile, frigul, altitudinea, alcoolul,\nunele medicamente, drogurile îl lungesc'], ['subiectul', 'vârsta, sexul\natenția, distracția, emoțiile']], cols: 1, map: [[0], [1], [2]] },
    kick: 'LP 1 · Ce schimbă timpul de reacție', title: 'Stimulul, condițiile, omul',
    hud: HT('41'),
    points: [
      { h: 'Stimulul', d: ['mai puternic → reacție mai promptă, până la o limită', '!!vizual mai rapid decât auditiv sau tactil!!'] },
      { h: 'Condițiile', d: ['antrenamentul scurtează timpul', 'oboseala, bolile, frigul, altitudinea, alcoolul, unele medicamente (diazepam, fenobarbital) sau droguri (cocaină) îl lungesc'] },
      { h: 'Subiectul', d: ['vârsta: lung la copii, scade până la 20 de ani, stabil la adult, apoi crește', 'bărbații reacționează mai rapid decât femeile; contează atenția, distracția, emoțiile'] },
    ],
  },
  {
    id: 'linearul',
    scene: 'ruler', anim: true, beatDur: 5,
    spec: 'Punctul 1: linearul atârnă cu cifra 0 între degete, apoi cade accelerat și e prins la 20,4 cm (inel galben la degete). Punctul 2: caseta cu formula și calculul pentru 20,4 cm = 204 ms. Punctul 3: tabelul de referință, cu rândul „medie” galben (20,4 cm e limita lui de sus).',
    kick: 'LP 1 · Proba cu linearul', title: 'Din centimetri în milisecunde',
    hud: HT('47'),
    warn: 'În formulă pui distanța în metri: 20,4 cm = 0,204 m.',
    points: [
      { h: 'Proba', d: ['linearul cade, îl prinzi cât mai repede și citești distanța în cm'] },
      { h: 'Calculul', d: ['!!t = √(2d / g)!!, cu g = 9,81 m/s²', 'ex.: 20,4 cm → 0,204 s = 204 ms'] },
      { h: 'Referința (16–19 ani)', d: ['medie: 15,9–20,4 cm, adică 180–204 ms', 'excelent: sub 124 ms · slab: peste 238 ms'] },
    ],
  },
];
const sl = (...ids) => ids.map((id) => { const s = S.find((x) => x.id === id); if (!s) throw new Error('slide lipsă: ' + id); return s; });

export const DECK = { id: 'fizio-lp01', materie: 'fizio', materieNume: 'Fiziologie', modul: 2, scurt: 'LP 1', titlu: 'LP 1 · Reflexele și timpul de reacție' };

export const NIVELE = [
  {
    id: 'arcul', titlu: 'Arcul reflex, mono- și polisinaptic', minute: 14,
    slides: sl('start', 'arcul', 'innascute', 'desenul', 'monopoli'),
    statie: {
      scena: { scene: 'stArcs' },
      ordine: ['Ce tip de reflex e în A? Argumentează cu ce vezi pe desen.', 'Spune două caracteristici ale reflexului din A.', 'Ce tip de reflex e în B? Argumentează și spune două caracteristici.', 'Ce sunt reflexele necondiționate?', 'Numește componentele arcului reflex.'],
      secunde: 180,
      presupus: FORMA + ' Ultima întrebare e din LP, nu dintr-un barem.',
      items: [
        { g: 'A', t: 'polisinaptic', la: 'desenul' },
        { g: 'A', t: 'în centru sunt neuroni intercalari: mai multe sinapse în arcul reflex', la: 'desenul' },
        { g: 'A · două din patru', t: 'neuroni intercalari / timp reflex mai lung / răspuns proporțional cu intensitatea stimulului / iradiere', la: 'monopoli' },
        { g: 'B', t: 'monosinaptic', la: 'desenul' },
        { g: 'B', t: 'sinapsă directă între neuronul aferent și cel eferent, fără neuroni intercalari', la: 'desenul' },
        { g: 'B · două din patru', t: 'viteză mare de conducere / latență foarte scurtă / strict limitat / nu iradiază', la: 'monopoli' },
        { g: 'Necondiționate', t: 'înnăscute', la: 'innascute' },
        { g: 'Necondiționate', t: 'prezente la toți indivizii unei specii', la: 'innascute' },
        { g: 'Necondiționate', t: 'esențiale pentru viața individului', la: 'innascute' },
        { g: 'Arcul reflex', t: 'receptor, cale aferentă, centru, cale eferentă, organ efector', la: 'arcul', presupus: true },
      ],
    },
  },
  {
    id: 'osteotendinoase', titlu: 'Reflexele osteotendinoase', minute: 12,
    slides: sl('intinderea', 'niveluri', 'notarea', 'comparatia'),
    statie: {
      scena: { scene: 'stFisa' },
      enunt: 'Fișa cu reflexele osteotendinoase ale unui pacient.',
      ordine: ['Ce reflex lipsește și unde îi e centrul?', 'Cum e reflexul rotulian și unde îi e centrul?', 'Unde sunt centrele celorlalte două reflexe?', 'Ce tip de reflexe sunt osteotendinoasele și cutanatele, după numărul de sinapse? Spune o diferență.', 'Cum declanșează lovitura de ciocan contracția? Cum explorezi reflexele?'],
      secunde: 180,
      presupus: 'Forma stației e din baremele 2025–2026 și nu e confirmată pentru anul acesta. Din barem: tricipitalul, rotulianul, tipul de reflex și diferența; restul e din LP.',
      items: [
        { g: 'Tricipital', t: 'reflexul tricipital e absent', la: 'notarea' },
        { g: 'Tricipital', t: 'centrul lui e în segmentele C6–C8', la: 'niveluri' },
        { g: 'Rotulian', t: 'reflexul rotulian e prezent', la: 'notarea' },
        { g: 'Rotulian', t: 'e exagerat (accentuat)', la: 'notarea' },
        { g: 'Rotulian', t: 'centrul lui e în segmentele L2–L4', la: 'niveluri' },
        { g: 'Celelalte două', t: 'bicipital: C5–C6', la: 'niveluri', presupus: true },
        { g: 'Celelalte două', t: 'achilean: L5–S1', la: 'niveluri', presupus: true },
        { g: 'Tipul', t: 'osteotendinos: monosinaptic', la: 'comparatia' },
        { g: 'Tipul', t: 'cutanat: polisinaptic', la: 'comparatia' },
        { g: 'O diferență', t: 'latența, viteza de conducere, limitarea sau iradierea', la: 'comparatia' },
        { g: 'Mecanismul', t: 'mușchiul e alungit, fusul neuromuscular e stimulat, motoneuronul e stimulat direct', la: 'intinderea', presupus: true },
        { g: 'Explorarea', t: 'bilateral, comparativ și simetric', la: 'notarea', presupus: true },
      ],
    },
  },
  {
    id: 'babinski', titlu: 'Babinski și calea piramidală', minute: 11,
    slides: sl('abdominale', 'plantar', 'piramidala'),
    statie: {
      scena: { scene: 'stPlantar' },
      enunt: 'Exciți cu un ac fața externă a plantei, de la călcâi spre degete, la trei persoane.',
      ordine: ['Ce răspuns aștepți la A? E normal?', 'Ce răspuns aștepți la B?', 'Ce răspuns aștepți la C, cum se numește și ce cale e lezată? În ce altă boală poate fi lezată aceeași cale?', 'Cum sunt reflexele osteotendinoase la C?', 'Ce tip de reflexe sunt cele cutanate, după numărul de sinapse? Unde sunt centrele plantarului și ale abdominalelor?'],
      secunde: 180, abrevieri: 'AVC',
      presupus: FORMA + ' Baremul vechi are doar vârstele de 1 an și 23 de ani și tipul reflexului cutanat.',
      items: [
        { g: 'A · 1 an', t: 'extensia halucelui și răsfirarea în evantai a celorlalte degete', la: 'plantar' },
        { g: 'A · 1 an', t: 'poate apărea fiziologic până la vârsta de 2 ani', la: 'plantar', presupus: true },
        { g: 'B · 23 de ani', t: 'flexia plantară a degetelor', la: 'plantar' },
        { g: 'C · după AVC', t: 'semnul Babinski, patologic după vârsta de 2 ani', la: 'plantar', presupus: true },
        { g: 'C · după AVC', t: 'leziunea căii piramidale', la: 'piramidala', presupus: true },
        { g: 'C · după AVC', t: 'aceeași leziune apare și în scleroza multiplă', la: 'piramidala', presupus: true },
        { g: 'C · după AVC', t: 'reflexele osteotendinoase sunt exagerate', la: 'piramidala', presupus: true },
        { g: 'Reflexele cutanate', t: 'sunt polisinaptice', la: 'abdominale' },
        { g: 'Reflexele cutanate', t: 'plantarul: L5–S1', la: 'plantar', presupus: true },
        { g: 'Reflexele cutanate', t: 'abdominalele: Th7–8, Th9–10, Th11–12', la: 'abdominale', presupus: true },
      ],
    },
  },
  {
    id: 'reflexograma', titlu: 'Reflexograma achileană și tiroida', minute: 13,
    slides: sl('reflexograma', 'traseul', 'semitimpul', 'tiroida'),
    statie: {
      scena: { scene: 'stRA' },
      enunt: 'Percuția e la 0 ms la ambii pacienți.',
      ordine: ['Ce înregistrare e asta și ce reprezintă?', 'Ce sunt porțiunile 1–5 de pe traseul A?', 'Ce este semitimpul de relaxare și de ce nu măsori toată relaxarea?', 'Citește semitimpul la A și la B. Sunt normale pentru vârsta lor?', 'Ce boală sugerează fiecare și de ce se vede pe acest traseu?'],
      secunde: 180, abrevieri: 'ms',
      presupus: 'Reflexograma e temă nouă în tematica OSPE și nu are barem vechi: întrebările și noțiunile sunt făcute din LP.',
      items: [
        { g: 'Înregistrarea', t: 'reflexograma achileană: contracția și relaxarea tricepsului sural', la: 'reflexograma', presupus: true },
        { g: 'Înregistrarea', t: 'după percuția tendonului lui Achile', la: 'reflexograma', presupus: true },
        { g: 'Traseul', t: '1 stimulul, 2 conducerea influxului nervos', la: 'traseul', presupus: true },
        { g: 'Traseul', t: '3 contracția, 4 relaxarea, 5 artefactele', la: 'traseul', presupus: true },
        { g: 'Semitimpul', t: 'de la percuție până la jumătatea versantului descendent (distanța SP)', la: 'semitimpul', presupus: true },
        { g: 'Semitimpul', t: 'artefactele fac greu de stabilit sfârșitul relaxării', la: 'semitimpul', presupus: true },
        { g: 'Pacientul A', t: 'aproximativ 450 ms, față de 280–360 ms normal peste 40 de ani', la: 'tiroida', presupus: true },
        { g: 'Pacientul A', t: 'alungit: hipotiroidie', la: 'tiroida', presupus: true },
        { g: 'Pacientul B', t: 'aproximativ 200 ms, față de 260–340 ms normal sub 40 de ani', la: 'tiroida', presupus: true },
        { g: 'Pacientul B', t: 'scurtat: hipertiroidie', la: 'tiroida', presupus: true },
        { g: 'De ce', t: 'hormonii tiroidieni influențează durata contracției și relaxării mușchilor striați', la: 'reflexograma', presupus: true },
      ],
    },
  },
  {
    id: 'reactia', titlu: 'Timpul de reacție', minute: 6,
    slides: sl('suma', 'factorii', 'linearul'),
    statie: null,
  },
];
