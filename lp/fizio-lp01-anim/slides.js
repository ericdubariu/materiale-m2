// Conținutul slide-urilor Fiziologie LP 1 (Modulul 2): reflexele și timpul de reacție.
// Sursa: îndreptarul Disciplinei de Fiziologie (Szilágyi, Habor), capitolele „Examinarea reflexelor la om și broască” (pag. 29–30, 35–39)
// și „Determinarea timpului de reacție” (pag. 41–47). La gr. 16, LP-ul a fost pe 18.11 (repartizarea de pe fizioms.ro).
// Teme OSPE acoperite: 3 (leziunea căii piramidale: reflexe exagerate, Babinski) și 4 (hipo/hipertiroidia pe reflexograma achileană).

export const GLOS = [
  ['LP', 'lucrarea practică'], ['OSPE', 'examen practic obiectiv structurat (EN: objective structured practical examination)'],
  ['SNC', 'sistemul nervos central'], ['AVC', 'accidentul vascular cerebral'], ['RA', 'reflexograma achileană'],
  ['ms', 'milisecunde'], ['cm', 'centimetri'], ['s', 'secunde'], ['T', 'semitimpul de relaxare'],
  ['C5', 'al 5-lea segment medular cervical'], ['C6', 'al 6-lea segment medular cervical'], ['C8', 'al 8-lea segment medular cervical'],
  ['Th7', 'al 7-lea segment medular toracal'], ['Th8', 'al 8-lea segment medular toracal'], ['Th9', 'al 9-lea segment medular toracal'], ['Th10', 'al 10-lea segment medular toracal'], ['Th11', 'al 11-lea segment medular toracal'], ['Th12', 'al 12-lea segment medular toracal'],
  ['L2', 'al 2-lea segment medular lombar'], ['L4', 'al 4-lea segment medular lombar'], ['L5', 'al 5-lea segment medular lombar'], ['S1', 'primul segment medular sacrat'],
  
  ['VO', 'perpendiculara din vârf pe linia de bază'], ['MQ', 'paralela cu linia de bază prin M'], ['SP', 'distanța de la stimul la P = semitimpul'],
  ['BIOPAC', 'sistemul de achiziție a datelor folosit la LP'], ['13A', 'înregistrarea BIOPAC cu stimuli la intervale neregulate'], ['13B', 'înregistrarea BIOPAC cu stimuli la intervale regulate'],
  ['p', 'probabilitatea calculată de testul t Student'], ['g', 'accelerația gravitațională, 9,81 m/s²'], ['d', 'distanța parcursă de linear'], ['m', 'metri'],
  ['sl.', 'slide-ul'], ['min', 'minute'], ['vs.', 'față de (versus)'], ['EN', 'engleză'], ['LA', 'latină'],
];

export const TERMS = [
  ['arc reflex', 'arcul reflex', 'substratul anatomic al reflexului: receptor, cale aferentă, centru, cale eferentă, efector'],
  ['monosinaptic', 'monosinaptic', 'o singură sinapsă: fibra aferentă direct pe motoneuron'],
  ['polisinaptic', 'polisinaptic', 'cu unul sau mai mulți interneuroni între aferent și motoneuron'],
  ['iradiere', 'iradierea', 'răspunsul cuprinde tot mai multe grupe musculare când crește stimulul'],
  ['fus neuromuscular', 'fusul neuromuscular', 'receptorul din mușchi care simte alungirea'],
  ['osteotendinos', 'osteotendinos', 'reflex declanșat prin percuția tendonului (miotatic)'],
  ['decubit dorsal', 'decubit dorsal', 'culcat pe spate'],
  ['Babinski', 'semnul Babinski', 'extensia halucelui cu degetele în evantai la excitarea plantei'],
  ['calea piramidală', 'calea piramidală', 'calea motorie voluntară, de la cortex la motoneuronii medulari'],
  ['semitimp', 'semitimpul de relaxare', 'timpul de la stimul până la jumătatea relaxării, pe RA'],
  ['contrabalansare', 'contrabalansarea', 'inversezi ordinea probelor la o parte din subiecți, ca să scoți efectul exersării'],
  ['halucele', 'halucele', 'degetul mare de la picior'],
];

const SURSA = ['îndreptar, „Examinarea reflexelor la om și broască”, pag. 29–39'];
const SRT = ['îndreptar, „Determinarea timpului de reacție”, pag. 41–47'];

export const SLIDES = [
  // ---------------- COPERTA + HARTA ----------------
  {
    deckName: 'Fiziologie · LP 1 · Reflexele și timpul de reacție',
    scene: 'cover1', anim: false, spec: 'Static (doar ciocanul lovește în buclă): omul așezat cu ciocanul la tendonul rotulian și reflexograma achileană pe hârtie.',
    kick: 'Fiziologie · LP 1 · Modulul 2', title: 'Ciocanul lovește, mușchiul răspunde: reflexele și timpul de reacție',
    hud: ['îndreptarul de LP (Szilágyi, Habor) · gr. 16: LP din 18.11'],
    points: [
      { h: 'Arcul reflex', d: ['5 componente, mono- vs. polisinaptic, legile lui Pflüger'] },
      { h: 'Reflexele la om', d: ['osteotendinoase, cutanate, plantar și semnul Babinski'] },
      { h: 'Reflexograma achileană', d: ['semitimpul de relaxare și tiroida'] },
      { h: 'Timpul de reacție', d: ['ce îl compune, ce îl schimbă, cum îl măsori'] },
    ],
  },
  {
    scene: 'guide', anim: false, spec: 'Static: benzile cu părțile deck-ului și intervalele de slide-uri; temele OSPE cu galben.',
    sceneOpts: { rows: [], hot: [], groups: [] }, // completat mai jos, după numerotare
    kick: 'Înainte să începi', title: 'Două teme OSPE stau în LP-ul ăsta',
    hud: ['tematica OSPE Fiziologie, Modulul 2 (2026–2027)'],
    points: [
      { h: 'Tema 3: leziunea căii piramidale', d: ['AVC, scleroză multiplă → !!reflexe exagerate!! și !!semnul Babinski!!'] },
      { h: 'Tema 4: tiroida pe reflexogramă', d: ['semitimpul de relaxare !!alungit în hipotiroidie!!, scurtat în hipertiroidie'] },
      { h: 'Cum răspunzi', d: ['boala → proba → ce iese anormal → de ce; scripturile sunt la finalul părților B și C'] },
      { h: 'Recapitularea', d: ['ultimele slide-uri: din ele repeți în zilele de recap'] },
    ],
    xtra: 'Formatul stației OSPE de Fiziologie (fișa, baremul) nu l-am găsit încă, deci scripturile urmează tematica: boala, proba care o arată, ce iese anormal și de ce. Când apare baremul, scripturile se aliniază la el. Experimentele pe broască din LP (pag. 31–34) nu sunt în sursa pe care o am; se adaugă când am materialul de LP actualizat.',
  },

  // ---------------- A · REFLEXUL ----------------
  {
    scene: 'arc', anim: true, beatDur: 5,
    spec: 'Punctul 1: săgeata roșie (stimulul) lovește receptorul din piele. Punctul 2: impulsul galben urcă pe calea aferentă (galbenă) prin ganglionul spinal până în cornul posterior. Punctul 3: impulsul trece prin substanța cenușie, care se aprinde (centrul). Punctul 4: impulsul coboară pe calea eferentă (albastră) din cornul anterior spre mușchi. Punctul 5: mușchiul se scurtează și se îngroașă (efectorul răspunde). Punctul 6: X roșu pe calea aferentă; impulsul se oprește la X, mușchiul rămâne relaxat, apare „arc întrerupt → răspuns abolit”.',
    kick: 'A · Arcul reflex', title: 'Cinci verigi în lanț: dacă una se rupe, reflexul se schimbă',
    hud: SURSA,
    points: [
      { h: 'Receptorul', d: ['exteroceptori, interoceptori etc.; aici primește stimulul'] },
      { h: 'Calea aferentă', d: ['nervul senzitiv, care duce impulsul spre SNC'] },
      { h: 'Centrul reflex', d: ['la diferite niveluri ale SNC (aici: măduva)'] },
      { h: 'Calea eferentă', d: ['de obicei nervul motor'] },
      { h: 'Efectorul', d: ['mușchi sau glandă'] },
      { h: 'Integritatea arcului', d: ['reflexul cere !!integritatea arcului reflex!!; lezarea oricărei verigi dă modificări calitative și cantitative'] },
    ],
    why: 'Actul reflex e răspunsul la un stimul care acționează pe un câmp receptor. Substratul lui anatomic e !!arcul reflex!!, deci orice reflex modificat te trimite să cauți veriga lezată.',
  },
  {
    scene: 'cards', anim: false, spec: 'Static: două carduri (necondiționate, condiționate), cu exemplele; se aprinde cardul punctului.',
    sceneOpts: { cards: [['necondiționate', 'înnăscute, la toți indivizii speciei\nsimple: clipit, tuse, strănut\ncomplexe: alimentar, de apărare'], ['condiționate', 'elaborate în cursul vieții\nexcitant indiferent + excitant necondiționat\nse sting când nu mai sunt necesare']], cols: 1, map: [[0], [1], [1]], head: 'după mecanismul de producere' },
    kick: 'A · Clasificarea după mecanism', title: 'Înnăscute sau învățate: reflexele necondiționate și condiționate',
    hud: SURSA,
    points: [
      { h: 'Necondiționate', d: ['!!înnăscute!!, esențiale pentru viață', 'simple (clipit, tuse, strănut) sau complexe (alimentar, de apărare)'] },
      { h: 'Condiționate', d: ['!!se elaborează în cursul vieții!!: un excitant indiferent care coincide de mai multe ori cu unul necondiționat ajunge să declanșeze răspunsul'] },
      { h: 'Stingerea', d: ['reflexele condiționate care nu mai sunt necesare se pierd'] },
    ],
  },
  {
    scene: 'monoPoly', anim: true, beatDur: 6,
    spec: 'Stânga (monosinaptic): impulsul galben urcă pe aferent și trece direct pe motoneuron, coboară pe eferent; cronometrul ajunge la ~1,5 ms; mușchiul se contractă. Dreapta (polisinaptic): același drum, dar trece prin doi interneuroni violet; cronometrul ajunge la ~10 ms, apoi mușchiul se contractă. Punctul 3 (stimul mai puternic): ambele pornesc deodată; la mono același mușchi se contractă mai gros, la poli eferentul trimite impulsul și spre un al doilea mușchi, care se contractă și el (iradiere).',
    kick: 'A · Clasificarea după numărul de sinapse', title: 'O sinapsă e rapidă și fixă; mai multe sinapse înseamnă întârziere și iradiere',
    hud: SURSA,
    points: [
      { h: 'Monosinaptice', d: ['miotatice, osteotendinoase: aferentul face sinapsă !!direct cu motoneuronul!!', 'timp de latență !!sub 1–2 ms!!; strict limitate, nu iradiază'] },
      { h: 'Polisinaptice', d: ['unul sau mai mulți interneuroni; timp reflex !!8–12 ms!!', 'răspunsul e proporțional cu stimulul; tipice: reflexele de flexie (îndepărtarea de agentul nociv)'] },
      { h: 'Stimul mai puternic', d: ['mono: doar o contracție mai puternică; poli: tot mai multe grupe musculare (iradiere)'] },
    ],
  },
  {
    scene: 'pfluger', anim: true, beatDur: 4,
    spec: 'Broasca spinală atârnată, privită din spate; bara de intensitate crește la fiecare punct. Punctul 1: doar un mușchi al labei drepte devine roșu. Punctul 2: tot membrul posterior drept. Punctul 3: și membrul posterior stâng. Punctul 4: și un membru anterior. Punctul 5: tot corpul roșu.',
    kick: 'A · Legile lui Pflüger', title: 'Crești stimulul, crește teritoriul: cele 5 legi pe broasca spinală',
    hud: SURSA,
    points: [
      { h: 'Legea localizării', d: ['excitant slab → contracția unui singur mușchi'] },
      { h: 'Legea unilateralității', d: ['mai puternic → mușchii membrului respectiv'] },
      { h: 'Legea simetriei', d: ['iradierea excitației la !!membrul de partea opusă!!'] },
      { h: 'Legea iradierii', d: ['tot mai multe grupe musculare'] },
      { h: 'Legea generalizării', d: ['excitant extrem de puternic → !!toți mușchii corpului!!'] },
    ],
    why: 'Legile au fost descrise de Eduard Pflüger (1829–1910) pe broasca spinală. Iradierea e caracteristică !!reflexelor polisinaptice!!.',
    xtra: 'Interneuronii distribuie excitația spre tot mai mulți motoneuroni pe măsură ce stimulul crește, de aceea răspunsul cuprinde tot mai multe grupe musculare.',
  },

  // ---------------- B · REFLEXELE LA OM ----------------
  {
    scene: 'stretch', anim: true, beatDur: 5,
    spec: 'Punctul 1: ciocanul lovește tendonul rotulian; cvadricepsul e întins scurt, fusul (galben) din el pulsează. Punctul 2: impulsul galben urcă pe nervul aferent, prin ganglion, în măduva L2–L4. Punctul 3: trece direct (linia punctată) pe motoneuronul din cornul anterior; apare „o singură sinapsă”. Punctul 4: impulsul coboară pe eferent (albastru), cvadricepsul se scurtează și gamba se extinde.',
    kick: 'B · Reflexul osteotendinos', title: 'Lovești tendonul, întinzi mușchiul: fusul declanșează contracția',
    hud: SURSA,
    points: [
      { h: 'Alungirea scurtă a mușchiului', d: ['percuția tendonului cu ciocanul de reflexe întinde mușchiul și stimulează !!fusul neuromuscular!!'] },
      { h: 'Impulsul aferent', d: ['merge până la măduva spinării'] },
      { h: 'Direct pe motoneuron', d: ['neuronul senzitiv face sinapsă și cu un interneuron, dar important e că !!stimulează direct motoneuronii!!'] },
      { h: 'Contracția', d: ['motoneuronii inițiază contracția mușchiului; explorezi !!bilateral, comparativ și simetric!!', 'răspunsuri motorii rapide, predictibile: normale, accentuate, diminuate / abolite'] },
    ],
  },
  {
    scene: 'otMap', anim: false, spec: 'Static: om în picioare, din față; se aprinde pe rând punctul de percuție: plica cotului (bicipital), deasupra olecranului (tricipital), sub rotulă (rotulian), călcâiul (achilean); sus, notația 0 / + / ++.',
    kick: 'B · Cele 4 reflexe osteotendinoase', title: 'Patru tendoane, patru niveluri medulare',
    hud: SURSA,
    points: [
      { h: 'Bicipital (C5–C6)', d: ['decubit dorsal, antebraț flectat, mână în supinație; percuți policele tău pus pe tendonul bicepsului, la plica cotului', 'contracție discretă a bicepsului'] },
      { h: 'Tricipital (C6–C8)', d: ['brațul relaxat, ridicat la orizontală, cotul flectat, susținut la plica cotului; percuți tendonul deasupra olecranului'] },
      { h: 'Rotulian (L2–L4)', d: ['culcat (sau pe scaun cu picioarele încrucișate); îți pui mâna sub genunchi și ridici ușor piciorul (la subiectul relaxat apare flexia spontană a gambei), apoi percuți tendonul rotulian'] },
      { h: 'Achilean (L5–S1)', d: ['într-un picior, celălalt flectat din genunchi cu gamba sprijinită pe scaun, laba atârnă liber; percuți tendonul lui Achile', 'mușchiul care se contractă: !!tricepsul sural!! (vezi reflexograma)'] },
      { h: 'Notația pe fișă', d: ['0 = absent · + = prezent · !!++ = foarte exagerat (amplu)!!'] },
    ],
    xtra: 'Mușchii și mișcările (cvadriceps → extensia gambei, triceps sural → flexia plantară, triceps brahial → extensia antebrațului) sunt întrebările de pe fișa de lucru; răspunsurile vin din anatomie. Mușchiul de la reflexul achilean apare în LP la reflexogramă.',
  },
  {
    scene: 'abdo', anim: false, spec: 'Static: abdomenul din față; liniile roșii de excitare (de la lateral spre median) la trei niveluri, cu etichetele Th7–8, Th9–10, Th11–12; jos-dreapta caseta „abolite”.',
    kick: 'B · Reflexele cutanate abdominale', title: 'Zgârii pielea, se contractă mușchiul de dedesubt: trei etaje',
    hud: SURSA,
    points: [
      { h: 'Ce sunt și cum le cauți', d: ['reflexe !!polisinaptice!!, de îndepărtare: contracția mușchiului subiacent la stimularea superficială a pielii', 'decubit dorsal, membrele inferioare în semiflexie, excitare cu un ac'] },
      { h: 'Cele trei niveluri', d: ['superior Th7–8 (paralel cu rebordul costal)', 'mijlociu Th9–10 (în dreptul ombilicului) · inferior Th11–12 (paralel cu arcada inghinală)'] },
      { h: 'Când lipsesc', d: ['abolite în leziunile arcului reflex medular: polinevrite, radiculite, poliomielită', 'mai greu de explorat la obezi și la musculatura foarte dezvoltată', 'notare pe fișă: 0 sau + (fără ++)'] },
    ],
  },
  {
    scene: 'plantar', anim: true, beatDur: 5,
    spec: 'Sus, piciorul normal din profil: acul (punct roșu) alunecă pe marginea externă a plantei de la călcâi spre degete, apoi halucele și degetele se flectează în jos (flexie plantară). Jos, același stimul, dar halucele se ridică (extensie) și celelalte degete se răsfiră în evantai. Punctul 3: eticheta verde „fiziologic < 2 ani”; punctul 4: eticheta roșie „după 2 ani: leziune piramidală”.',
    kick: 'B · Reflexul cutanat plantar', title: 'Normal degetele se strâng; Babinski: halucele urcă',
    hud: SURSA,
    points: [
      { h: 'Reflexul plantar normal (L5–S1)', d: ['excitarea pielii de pe fața externă a plantei, de la călcâi spre degete → !!flexia plantară a degetelor!!'] },
      { h: 'Semnul Babinski', d: ['!!extensia halucelui!! cu răsfirarea degetelor în evantai, la excitarea cu un ac a feței plantare'] },
      { h: 'Fiziologic', d: ['poate apărea normal !!până la vârsta de 2 ani!!'] },
      { h: 'Patologic', d: ['după 2 ani apare în leziunile căilor piramidale'] },
    ],
  },
  {
    scene: 'pyramid', anim: false, spec: 'Static: creierul, calea piramidală albastră de la cortexul motor, prin decusația din bulb (trece linia mediană), la motoneuronul din măduvă; punctul 1: X roșu pe cale (AVC, scleroză multiplă); punctul 2: un impuls parcurge calea până la motoneuron și se aprinde caseta „reflexe exagerate (++)”; punctul 3: caseta „semnul Babinski”.',
    kick: 'B · Tema OSPE 3', title: 'Leziunea căii piramidale: reflexele cresc și apare Babinski',
    hud: ['tematica OSPE, tema 3 · îndreptar pag. 35–37'],
    points: [
      { h: 'Boala', d: ['leziunea căii piramidale: !!AVC, scleroză multiplă!!'] },
      { h: 'Proba 1: reflexele osteotendinoase', d: ['bilateral, comparativ, simetric → !!reflexe exagerate (++)!!'] },
      { h: 'Proba 2: reflexul plantar', d: ['în loc de flexia degetelor → !!semnul Babinski!!'] },
    ],
    xtra: 'Calea piramidală merge de la cortexul motor la motoneuronii din coarnele anterioare ale măduvei. De ce cresc reflexele: calea piramidală controlează în mod normal și frânează arcul reflex medular; când e lezată, arcul monosinaptic rămâne fără control de sus și răspunde amplu (manual). În LP scrie doar că Babinski apare în leziunile piramidale; „reflexe exagerate” vine din tematica OSPE.',
  },
  {
    scene: 'pyramidStill', layout: 'script', anim: false, spec: 'Desenul căii piramidale, fix, lângă scriptul cronometrat.',
    kick: 'B · La OSPE · Tema 3', title: 'Ce spui cu voce tare: leziunea căii piramidale',
    hud: ['script de ~2 minute · formatul stației nu e încă publicat'],
    script: [
      { tm: 'Boala', at: '0:00–0:20', tx: 'Leziunea !!căii piramidale!!, de exemplu într-un **AVC** sau în **scleroza multiplă**, o evidențiez prin examinarea reflexelor osteotendinoase și a reflexului cutanat plantar.' },
      { tm: 'Proba 1', at: '0:20–1:00', tx: 'Reflexele osteotendinoase sunt **monosinaptice**: percuția tendonului alungește scurt mușchiul, stimulează **fusul neuromuscular**, iar impulsul ajunge în măduvă direct pe motoneuron. Le explorez **bilateral, comparativ și simetric**: bicipital C5–C6, tricipital C6–C8, rotulian L2–L4, achilean L5–S1, și le notez 0, + sau ++.' },
      { tm: 'Ce iese', at: '1:00–1:30', tx: 'În leziunea căii piramidale reflexele osteotendinoase sunt !!exagerate (++)!!.' },
      { tm: 'Proba 2', at: '1:30–2:00', tx: 'Excit cu un ac fața externă a plantei, de la călcâi spre degete. Normal apare **flexia plantară a degetelor**; în leziunea piramidală apare !!semnul Babinski!!: **extensia halucelui** cu răsfirarea degetelor în evantai. Până la 2 ani poate fi fiziologic, după 2 ani e patologic.' },
    ],
    durs: [8, 22, 8, 18],
  },

  // ---------------- C · REFLEXOGRAMA ACHILEANĂ ----------------
  {
    scene: 'raSetup', anim: false, spec: 'Static: pacientul în genunchi pe scaun, mâinile pe spătar, laba atârnă liber; ciocanul la tendonul lui Achile (lovește în buclă pe punctul 3); reflexograful cu fotocelula sub plante.',
    kick: 'C · Reflexograma achileană', title: 'Înregistrezi contracția tricepsului sural, ca să citești tiroida',
    hud: SURSA,
    points: [
      { h: 'Ce este', d: ['înscrierea grafică a contracției și relaxării !!tricepsului sural!! la percuția tendonului lui Achile', 'aparatura: reflexograf + ciocan de reflexe'] },
      { h: 'Poziția', d: ['picioarele goale, !!în genunchi pe un scaun!!, trunchiul drept, mâinile sprijinite pe spătar', 'plantele relaxate în zona de înregistrare a reflexografului'] },
      { h: 'Traseul', d: ['înregistrat cu o fotocelulă electrică: aspect !!monofazic!!'] },
    ],
    why: 'Durata contracției și a relaxării mușchilor striați e influențată de !!nivelul hormonilor tiroidieni!! circulanți, de aceea RA se modifică în hipo- și hipertiroidie.',
  },
  {
    scene: 'raTrace', anim: true, beatDur: 4,
    spec: 'Pe hârtie milimetrică, cerneala desenează traseul pe bucăți, câte una pe punct: S = artefactul percuției (linia punctată roșie); N = scurta porțiune până la începutul curbei, artefactată de lovitură; C = unda amplă ascendentă; R = coborârea (relaxarea); A = oscilațiile mici de la sfârșit care taie linia de bază.',
    kick: 'C · Cum citești traseul', title: 'S, N, C, R, A: cinci litere pe o curbă',
    hud: SURSA,
    points: [
      { h: 'S = stimulul', d: ['percuția tendonului lui Achile'] },
      { h: 'N = conducerea', d: ['influxul de la receptori la măduvă și înapoi la mușchi; e artefactat de mișcarea creată de lovitura de ciocan'] },
      { h: 'C = contracția', d: ['!!unda amplă ascendentă!!'] },
      { h: 'R = relaxarea', d: ['coborârea curbei: relaxarea tricepsului sural'] },
      { h: 'A = artefactele', d: ['oscilațiile piciorului la sfârșitul reflexului; !!încurcă sfârșitul relaxării!!'] },
    ],
  },
  {
    scene: 'halfT', anim: true, beatDur: 4,
    spec: 'Pe traseul RA (gri), construcția roșie apare pas cu pas: punctul 1 vârful V și perpendiculara VO pe linia de bază; punctul 2 mijlocul M; punctul 3 paralela MQ până pe panta descendentă (Q); punctul 4 din Q o paralelă cu VO până la linia de bază (P); punctul 5 segmentul galben SP etichetat „T = SP”.',
    kick: 'C · Semitimpul de relaxare (T)', title: 'Folosești doar prima jumătate a coborârii, unde traseul e curat',
    hud: SURSA,
    points: [
      { h: 'Din vârf', d: ['din vârful curbei (V) cobori perpendiculara !!VO!! pe linia de bază'] },
      { h: 'Jumătatea', d: ['împarți VO în două părți egale: punctul M'] },
      { h: 'Paralela', d: ['din M tragi MQ paralel cu linia de bază, până pe panta descendentă (Q)'] },
      { h: 'Înapoi la bază', d: ['din Q tragi o paralelă cu VO până la linia de bază: punctul P'] },
      { h: 'Rezultatul', d: ['!!distanța SP = semitimpul relaxării (T)!!'] },
      { h: 'La LP', d: ['înregistrezi RA !!bilateral, de cel puțin 3 ori!!; treci t1, t2, t3 afișați de aparat, calculezi T pentru fiecare și media'] },
    ],
    why: 'Artefactele (A) de la sfârșitul relaxării fac imposibil de citit precis unde se termină relaxarea. De aceea s-a convenit să se folosească !!doar prima jumătate a versantului descendent!!, de unde și numele de „măsurarea semitimpului de relaxare”.',
  },
  {
    scene: 'thyro', anim: true, beatDur: 5,
    spec: 'Pe aceeași hârtie: punctul 1 se desenează curba normală (albastră) și apar valorile normale; punctul 2 o curbă roșie mai scurtă (hipertiroidie: contracție și relaxare mai rapide); punctul 3 o curbă violet mai lată (hipotiroidie: relaxare lentă); punctul 4 apare legătura hormonii tiroidieni → durata contracției și relaxării.',
    kick: 'C · Tema OSPE 4', title: 'Tiroida scurtează sau lungește semitimpul',
    hud: ['tematica OSPE, tema 4 · îndreptar pag. 38–39'],
    points: [
      { h: 'Valorile normale ale T', d: ['sub 40 de ani: !!260–340 ms!!', 'peste 40 de ani: 280–360 ms'] },
      { h: 'Hipertiroidie', d: ['durata RA e !!scurtată!!'] },
      { h: 'Hipotiroidie', d: ['durata RA e !!alungită!!'] },
      { h: 'De ce', d: ['durata contracției și relaxării mușchilor striați depinde de nivelul hormonilor tiroidieni circulanți'] },
    ],
    xtra: 'Hormonii tiroidieni cresc metabolismul și viteza ciclurilor de contracție-relaxare; în hipotiroidie relaxarea e lentă, „reflexul leneș”, care se vede chiar și la percuția obișnuită (manual).',
  },
  {
    scene: 'thyroStill', layout: 'script', anim: false, spec: 'Cele trei curbe, fixe, lângă scriptul cronometrat.',
    kick: 'C · La OSPE · Tema 4', title: 'Ce spui cu voce tare: tiroida pe reflexograma achileană',
    hud: ['script de ~2 minute · formatul stației nu e încă publicat'],
    script: [
      { tm: 'Boala', at: '0:00–0:15', tx: 'Hipotiroidia și hipertiroidia le pot evidenția prin !!reflexograma achileană!!, pentru că durata contracției și a relaxării mușchilor striați depinde de **nivelul hormonilor tiroidieni** circulanți.' },
      { tm: 'Proba', at: '0:15–0:50', tx: 'RA înscrie grafic contracția și relaxarea **tricepsului sural** la percuția tendonului lui Achile. Pacientul stă cu picioarele goale, **în genunchi pe un scaun**, cu trunchiul drept și mâinile pe spătar; plantele relaxate sunt în zona de înregistrare a reflexografului. Cu fotocelula, traseul e **monofazic**: S stimulul, N conducerea, C contracția, R relaxarea, A artefactele.' },
      { tm: 'Măsurarea', at: '0:50–1:30', tx: 'Pentru că artefactele încurcă sfârșitul relaxării, măsor !!semitimpul de relaxare!!: din vârf trag perpendiculara VO, iau mijlocul M, trag paralela MQ până pe panta descendentă, apoi din Q o paralelă cu VO până la linia de bază, în P. **SP este semitimpul.**' },
      { tm: 'Ce iese', at: '1:30–2:00', tx: 'Normal, T este **260–340 ms sub 40 de ani** și 280–360 ms peste 40 de ani. În !!hipertiroidie e scurtat!!, iar în !!hipotiroidie e alungit!!.' },
    ],
    durs: [7, 20, 22, 12],
  },

  // ---------------- D · TIMPUL DE REACȚIE ----------------
  {
    scene: 'rtChain', anim: true, beatDur: 4,
    spec: 'Becul se aprinde (stimul vizual) și lumina intră în ochi (punctul 1); impulsul galben urcă pe calea aferentă spre cortex (punctul 2); între zona senzitivă și cea motorie impulsul trece pe linia punctată, cortexul se aprinde (punctul 3, latența corticală); impulsul albastru coboară spre mână (punctul 4); degetul apasă butonul roșu (punctul 5). Cronometrul adună timpul pe fiecare etapă.',
    kick: 'D · Ce este timpul de reacție', title: 'Timpul de reacție e o sumă: de la stimul la mișcarea voluntară',
    hud: SRT,
    points: [
      { h: 'Percepția', d: ['stimulul extern e detectat de receptori'] },
      { h: 'Transmisia pe căile aferente', d: ['informația senzitivă-senzorială ajunge la SNC, prin mai mulți neuroni'] },
      { h: 'Latența corticală', d: ['răspunsul se inițiază în creier'] },
      { h: 'Transmisia motorie', d: ['impulsurile motorii coboară spre mușchi'] },
      { h: 'Execuția', d: ['contracția și mișcarea: apeși butonul'] },
    ],
    why: 'Reflexul miotatic se închide în măduvă, într-o singură sinapsă, deci e foarte rapid. În reacția voluntară informația urcă până la creier: !!cu cât sunt mai mulți neuroni și sinapse, cu atât timpul de reacție e mai lung!!.',
    xtra: 'Cifrele de pe cronometru sunt doar ca să vezi că timpul se adună pe etape; LP-ul nu dă durata fiecărei etape.',
  },
  {
    scene: 'cards', anim: false, spec: 'Static: trei carduri (stimulul, condițiile, subiectul) cu factorii; se aprinde cardul punctului.',
    sceneOpts: { cards: [['stimulul', 'puternic → mai rapid (până la o limită)\nvizual mai rapid decât auditiv / tactil'], ['condițiile', 'antrenamentul (sportivi) scurtează\noboseala, bolile, frigul, altitudinea,\nalcoolul, diazepam, fenobarbital,\ncocaina încetinesc'], ['subiectul', 'vârsta: lung la copii, scade până la 20 de ani,\nstabil la adult, crește la vârstnic\nbărbații mai rapizi decât femeile\natenția, distracția, emoțiile']], cols: 1, map: [[0], [1], [2], [0, 1, 2]] },
    kick: 'D · Ce schimbă timpul de reacție', title: 'Trei grupe de factori: stimulul, condițiile, omul',
    hud: SRT,
    points: [
      { h: 'Stimulul', d: ['stimul mai puternic → reacție mai promptă, !!până la o anumită limită!!', 'reacții mai rapide la stimuli vizuali decât auditivi sau tactili'] },
      { h: 'Condițiile', d: ['antrenamentul sistematic îl scurtează', 'oboseala, bolile, frigul, altitudinea, alcoolul, diazepamul, fenobarbitalul, cocaina îl lungesc'] },
      { h: 'Subiectul', d: ['vârsta: lung la copii, scade până la !!20 de ani!!, stabil la adult, crește cu vârsta', 'bărbații reacționează mai rapid decât femeile; atenția, distracția, emoțiile'] },
      { h: 'Variabilitatea', d: ['și la același individ reactivitatea variază'] },
    ],
  },
  {
    scene: 'rtLab', sceneOpts: { side: 'L' }, anim: false, spec: 'Static: stânga cronomatul (afișaj 0 213, butonul de start ascuns al examinatorului, butonul roșu de stop al subiectului) și cele 4 probe; dreapta estompat BIOPAC.',
    kick: 'D · Stimul vizual: cronomatul', title: 'Examinatorul pornește cifrele, tu le oprești cât de repede poți',
    hud: SRT,
    points: [
      { h: 'A · Brațul dominant', d: ['examinatorul pornește cronometrul cu un buton ascuns; subiectul relaxat îl oprește cu mâna dominantă; valoarea afișată = timpul de reacție în ms', 'proba se face de !!10 ori!!'] },
      { h: 'B · Cele două brațe', d: ['încă 10 probe cu mâna nedominantă; în GraphPad InStat compari grupele (medie, deviație standard) cu !!testul t Student!!, valoarea p'] },
      { h: 'C · Factorii psihici', d: ['10 probe cu muzică la volum maxim (Winamp): „condiții normale” vs. „factori perturbanți”'] },
      { h: 'D · Între sexe', d: ['10 probe la mai multe persoane: masculin vs. feminin'] },
    ],
  },
  {
    scene: 'rtLab', sceneOpts: { side: 'R' }, anim: false, spec: 'Static: dreapta traseul BIOPAC cu markerii (liniile punctate roșii = clacmentele) și deflexiunile în sus (apăsările), ΔT marcat; stânga estompat cronomatul.',
    kick: 'D · Stimul auditiv: BIOPAC', title: 'Auzi clacmentul, apeși butonul: softul măsoară distanța',
    hud: SRT,
    points: [
      { h: 'E · Intervale neregulate (13A)', d: ['10 clacmente la intervale variabile, !!între 2 și 5 secunde!!; la fiecare zgomot apare un marker, la fiecare apăsare o deflexiune în sus', 'timpul = de la marker la deflexiune; „Find times” calculează cei 10 timpi și media'] },
      { h: 'F · Intervale regulate (13B)', d: ['10 clacmente la intervale fixe; compari cu 13A prin testul t'] },
      { h: 'G · Efectul exersării', d: ['repeți 13B, în total de 3 ori'] },
      { h: 'H · Contrabalansarea', d: ['la unii subiecți întâi neregulat apoi regulat, la alții invers: arată dacă diferența e reală sau !!doar efectul exersării!!'] },
    ],
  },
  {
    scene: 'ruler', anim: true, beatDur: 5,
    spec: 'Punctul 1: linearul atârnă, degetele celui care prinde sunt la cifra 0, fără să-l atingă. Punctul 2: linearul cade accelerat și e prins la 15 cm (inel galben la degete). Punctul 3: se aprinde caseta cu formula t = √(2d/g) și calculul pentru 15 cm ≈ 175 ms. Punctul 4: se aprinde tabelul de referință, cu rândul „peste medie” galben.',
    kick: 'D · Cât de rapizi sunteți?', title: 'Linearul care cade îți dă timpul de reacție în centimetri',
    hud: SRT,
    points: [
      { h: 'Montajul', d: ['în perechi, față în față: unul ține linearul de capăt, celălalt ține policele și arătătorul la !!cifra 0!!, fără să-l atingă'] },
      { h: 'Proba', d: ['linearul e lăsat să cadă în cel mult 5 secunde; îl prinzi cât mai repede și citești distanța (cm); de 5 ori (cel care dă drumul variază intervalul), apoi schimbați locurile'] },
      { h: 'Calculul', d: ['d = v₀t + ½gt², cu v₀ = 0 → !!t = √(2d / g)!!, g = 9,81 m/s²', 'ex.: 15 cm → t ≈ 0,175 s'] },
      { h: 'Valorile de referință (16–19 ani)', d: ['excelent: sub 7,5 cm (sub 124 ms) · peste medie 7,5–15,9 cm (124–180 ms) · medie 15,9–20,4 cm (180–204 ms)', 'sub medie 20,4–28 cm (204–238 ms) · slab: peste 28 cm (peste 238 ms)'] },
    ],
    warn: 'În formulă distanța intră în metri dacă g e în m/s²: 15 cm = 0,15 m. Dacă pui 15 în loc de 0,15, ieși cu un timp de 10 ori prea mare.',
  },
];

/* ---------------- RECAPITULAREA (ultimele slide-uri) ---------------- */
const at = (k) => SLIDES.findIndex((s) => s.kick === k) + 1;
const slPyr = at('B · Tema OSPE 3'), slPyrS = at('B · La OSPE · Tema 3'), slThy = at('C · Tema OSPE 4'), slThyS = at('C · La OSPE · Tema 4');
const REC = [
  {
    scene: 'ladder', anim: false, spec: 'Static: scara răspunsului (boala → proba → ce iese anormal → de ce); se aprinde treapta punctului.',
    sceneOpts: { title: 'la fiecare temă OSPE de Fiziologie', steps: [['boala', 'ce leziune / ce boală'], ['proba', 'ce examinezi și cum'], ['ce iese', 'ce e anormal pe probă'], ['de ce', 'mecanismul, într-o frază']] },
    kick: 'Recapitulare · LP 1 · Start', title: 'Recapitularea LP 1: două teme OSPE și restul pe o pagină',
    points: [
      { h: 'Boala', d: ['o numești exact: leziunea căii piramidale (AVC, scleroză multiplă) / hipo- și hipertiroidia'] },
      { h: 'Proba', d: ['reflexele osteotendinoase + plantar / !!reflexograma achileană!!'] },
      { h: 'Ce iese anormal', d: ['!!reflexe ++ și Babinski!! / semitimpul scurtat sau alungit'] },
      { h: 'De ce', d: ['Babinski apare în leziunile căilor piramidale / hormonii tiroidieni schimbă durata contracției și a relaxării'] },
    ],
  },
  {
    scene: 'pyramidStill', anim: false, spec: 'Static: desenul căii piramidale cu leziunea și cele două consecințe, fără animație.',
    kick: 'Recapitulare · Tema 3', title: 'Leziunea căii piramidale, pe scurt',
    points: [
      { h: 'Boala', d: ['leziunea căii piramidale: AVC, scleroză multiplă'] },
      { h: 'Proba', d: ['reflexele osteotendinoase bilateral, comparativ, simetric (bicipital C5–C6, tricipital C6–C8, rotulian L2–L4, achilean L5–S1) + reflexul cutanat plantar'] },
      { h: 'Ce iese anormal', d: ['!!reflexe exagerate (++)!!', '!!semnul Babinski!!: extensia halucelui + degetele în evantai (patologic după 2 ani)'] },
      { h: 'De ce', d: ['reflexul osteotendinos e un arc monosinaptic (fus → motoneuron); Babinski apare în leziunile căilor piramidale'] },
    ],
  },
  {
    scene: 'thyroStill', anim: false, spec: 'Static: cele trei curbe RA (normal, hipertiroidie scurtată, hipotiroidie alungită), fără animație.',
    kick: 'Recapitulare · Tema 4', title: 'Tiroida pe reflexograma achileană, pe scurt',
    points: [
      { h: 'Boala', d: ['hipotiroidia și hipertiroidia'] },
      { h: 'Proba', d: ['RA: tricepsul sural la percuția tendonului lui Achile, pacientul în genunchi pe scaun; traseu monofazic S–N–C–R–A'] },
      { h: 'Ce iese anormal', d: ['T normal 260–340 ms sub 40 de ani, 280–360 ms peste 40 de ani', '!!hipertiroidie: scurtat!! · !!hipotiroidie: alungit!!'] },
      { h: 'De ce', d: ['durata contracției și a relaxării depinde de hormonii tiroidieni; măsori doar semitimpul (SP), fiindcă artefactele A încurcă sfârșitul relaxării'] },
    ],
  },
  {
    scene: 'recapMap', anim: false, spec: 'Static: omul cu cele 4 puncte de percuție și lista nivelurilor medulare; caseta cu cifrele (mono/poli, T).',
    kick: 'Recapitulare · Restul LP-ului', title: 'Arcul reflex, nivelurile și timpul de reacție pe o pagină',
    points: [
      { h: 'Arcul reflex', d: ['receptor → aferent → centru → eferent → efector; lezarea oricărei verigi schimbă reflexul'] },
      { h: 'Mono vs. poli', d: ['mono: direct pe motoneuron, !!sub 1–2 ms!!, nu iradiază · poli: interneuroni, 8–12 ms, iradiază (Pflüger)'] },
      { h: 'Nivelurile', d: ['C5–C6 · C6–C8 · L2–L4 · L5–S1 · abdominale Th7–8, Th9–10, Th11–12'] },
      { h: 'Timpul de reacție', d: ['sumă: percepție + aferent + latență corticală + motor + execuție; linear: !!t = √(2d/g)!!'] },
    ],
  },
  {
    scene: 'cards', anim: false, spec: 'Static: patru carduri cu capcanele; se aprinde cardul punctului.',
    sceneOpts: { cards: [['Babinski', 'normal până la 2 ani'], ['semitimpul', 'hiper = scurtat\nhipo = alungit'], ['mono / poli', 'iradiază doar poli'], ['linearul', 'd în metri: 15 cm = 0,15 m']], cols: 2 },
    kick: 'Recapitulare · Capcane', title: 'Unde se greșește la LP 1',
    points: [
      { h: 'Babinski nu e mereu patologic', d: ['!!fiziologic până la 2 ani!!; după, înseamnă leziune piramidală'] },
      { h: 'Nu inversa tiroida', d: ['hipertiroidie = semitimp !!scurtat!!; hipotiroidie = alungit'] },
      { h: 'Iradierea', d: ['doar reflexele polisinaptice iradiază; la cele monosinaptice un stimul mai puternic dă doar o contracție mai puternică'] },
      { h: 'Unitățile', d: ['la linear: d în metri când g = 9,81 m/s²'] },
    ],
  },
  {
    scene: 'recapMap', anim: false, spec: 'Static: același desen recapitulativ, fără badge-uri.',
    kick: 'Recapitulare · Tabelul', title: 'Tot LP-ul într-un tabel',
    table: {
      head: ['Ce', 'Ce ții minte'],
      rows: [
        ['Arcul reflex', 'receptor, cale aferentă, centru, cale eferentă, efector; integritatea e obligatorie'],
        ['Mono / poli', 'mono sub 1–2 ms, nu iradiază; poli 8–12 ms, răspuns proporțional, iradiere (5 legi Pflüger)'],
        ['Osteotendinoase', 'bicipital C5–C6, tricipital C6–C8, rotulian L2–L4, achilean L5–S1; notare 0 / + / ++'],
        ['Cutanate', 'abdominale Th7–8, Th9–10, Th11–12; plantar L5–S1: flexia degetelor; Babinski = extensia halucelui'],
        ['Tema 3', 'leziune piramidală (AVC, scleroză multiplă): !!reflexe ++, Babinski!!'],
        ['RA + tema 4', 'T = SP; normal 260–340 ms sub 40 de ani, 280–360 ms peste 40 de ani; hiper scurtat, hipo alungit'],
        ['Timpul de reacție', 'sumă de 5 etape; vizual mai rapid; cronomat, BIOPAC (13A/13B, contrabalansare); linear t = √(2d/g)'],
      ],
    },
  },
];
SLIDES.push(...REC);
{
  const r0 = SLIDES.length - REC.length + 1, last = SLIDES.length;
  const r = REC[0];
  r.hud = [`secțiunea de recapitulare · sl. ${r0}–${last}`];
  r.xtra = `Cum o folosești (~30 min): pe fiecare temă citești slide-ul pe scurt, apoi spui scriptul cu voce tare, cu cronometrul. Unde te încurci: tema 3 e explicată pe sl. ${slPyr} (scriptul pe sl. ${slPyrS}), tema 4 pe sl. ${slThy} (scriptul pe sl. ${slThyS}). La final: capcanele și tabelul.`;
  REC[1].hud = [`slide-ul complet: sl. ${slPyr} · scriptul: sl. ${slPyrS}`];
  REC[2].hud = [`slide-ul complet: sl. ${slThy} · scriptul: sl. ${slThyS}`];
  REC[3].hud = [`detaliile: sl. ${at('A · Arcul reflex')}–${at('D · Cât de rapizi sunteți?')}`];
  // harta din „Înainte să începi”
  const g = SLIDES[1].sceneOpts, A = at('A · Arcul reflex'), B = at('B · Reflexul osteotendinos'), Cc = at('C · Reflexograma achileană'), D = at('D · Ce este timpul de reacție');
  g.rows = [['A · Arcul reflex', `sl. ${A}–${B - 1}`], ['B · Reflexele la om + tema 3', `sl. ${B}–${Cc - 1}`], ['C · Reflexograma + tema 4', `sl. ${Cc}–${D - 1}`], ['D · Timpul de reacție', `sl. ${D}–${r0 - 1}`], ['Recapitulare', `sl. ${r0}–${last}`]];
  g.hot = [1, 2]; g.groups = [[1], [2], [1, 2], [4]];
}
