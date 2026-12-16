// Histo LP 2 · Modulul 2 · țesutul nervos: neuronul piramidal (HE și impregnație Golgi), astrocitul protoplasmatic.
// Textul vine din LP 2 oficial (Disciplina de Histologie, UMFST, an II, modulul II, 2026–2027) și din tematica modulului.
// `xtra` = explicație proprie, nu e în LP (chenarul albastru).

export const GLOS = [
  ['LP', 'lucrarea practică'], ['HE', 'colorația hematoxilină-eozină'], ['OSPE', 'examen practic structurat pe stații'],
  ['DD', 'diagnostic diferențial'], ['SNC', 'sistemul nervos central'], ['SNP', 'sistemul nervos periferic'],
  ['Ag', 'argint'], ['Au', 'aur'], ['EN', 'termenul în engleză'], ['LA', 'termenul în latină'], ['ob.', 'obiectivul'], ['p', 'puncte'], ['PDF', 'fișier de document, pentru printat'], ['M2', 'Modulul 2'],
];
export const TERMS = [
  ['pericarion', 'pericarion', 'corpul celular al neuronului'],
  ['dendrit', 'dendrite', 'prelungirile neuronului care primesc informația'],
  ['axon', 'axon', 'prelungirea unică a neuronului care transmite informația'],
  ['arbore dendritic', 'arbore dendritic', 'dendritele ramificate, ca o coroană de copac'],
  ['eozinofil', 'eozinofil', 'ia eozina (roz)'],
  ['impregnați', 'impregnație argentică', 'metodă cu săruri de argint care colorează celula și prelungirile în negru'],
  ['meninge', 'meninge', 'învelișurile creierului'],
  ['arahnoid', 'arahnoida', 'meningele din mijloc, subțire, ca o pânză'],
  ['pia mater', 'pia mater', 'meningele lipit de suprafața creierului'],
  ['nevrogli', 'nevroglii', 'celulele gliale, de suport, ale țesutului nervos'],
  ['astrocit', 'astrocit', 'celulă glială în formă de stea'],
  ['asperităț', 'asperități', 'mici ridicături pe suprafața prelungirilor'],
  ['multipolar', 'multipolar', 'cu multe prelungiri'],
  ['scoarț', 'scoarța cerebrală', 'stratul de substanță cenușie de la suprafața creierului'],
];

const T1 = 'HE · scoarța cerebrală', T2 = 'impregnație Golgi · scoarța cerebrală', T3 = 'impregnație argentică · scoarța cerebrală';

export const SLIDES = [
  {
    deckName: 'Histologie · LP 2 · Țesutul nervos',
    scene: 'cover', kick: 'Histologie · LP 2 · Modulul 2 · OSPE', title: 'Țesutul nervos: aceeași celulă în două colorații + astrocitul',
    hud: ['LP 2', '3 lame'], anim: false, spec: 'Coperta fixă: cele trei câmpuri desenate; câmpul punctului se încercuiește.',
    points: [
      { h: 'Neuronul piramidal · HE', d: ['**scoarța cerebrală**: !!pericarion triunghiular!!, eozinofil, nucleu rotund'] },
      { h: 'Neuronul piramidal · impregnație Golgi', d: ['aceeași celulă, dar !!neagră, cu toate prelungirile!!'] },
      { h: 'Astrocitul protoplasmatic · impregnație argentică', d: ['corp **foarte mic** + !!foarte multe prelungiri scurte, groase, ramificate!!'] },
    ],
    xtra: 'Lista vine din tematica oficială a Modulului 2 (3 lame la LP 2). În PDF-ul de LP, neuronul în impregnație argentică apare doar în poze, lângă neuronul HE.',
    beatDur: 6,
  },
  {
    scene: 'classif', kick: 'LP 2 · Noțiuni de bază', title: 'Țesutul nervos = neuroni + celule gliale',
    hud: ['SNC · SNP'], anim: false, spec: 'Schema fixă din LP: țesut nervos → SNC și SNP; neuronii în ambele; gliile SNC și SNP în căsuțe; căsuța punctului se aprinde.',
    points: [
      { h: 'Țesutul nervos', d: ['**neuroni** (celule nervoase) + !!celule gliale!!'] },
      { h: 'Gliile din SNC', d: ['**astrocite, oligodendrocite, celule ependimare, microglii**'] },
      { h: 'Gliile din SNP', d: ['**celule satelite, celule Schwann**'] },
      { h: 'Neuronul', d: ['!!unitatea morfologică și funcțională!! a țesutului și sistemului nervos', '= **pericarion** + un număr variabil de prelungiri (**dendrite și axon**)'] },
    ],
    why: 'Forma neuronului depinde de **mărimea pericarionului** și de **numărul prelungirilor**: există neuroni stelați, ovalari, !!piramidali!!, piriformi și rotunzi.',
    xtra: 'EN: pyramidal neuron, perikaryon · LA: neuron pyramidale, perikaryon.',
    beatDur: 7,
  },
  {
    scene: 'stains', kick: 'LP 2 · Colorațiile', title: 'HE și impregnația argentică: a doua colorează celula și prelungirile în negru',
    hud: ['HE · Golgi · Cajal'], anim: false, spec: 'Trei câmpuri fixe: stânga neuron piramidal HE (pericarion eozinofil, nucleu rotund, începutul prelungirilor); dreapta același neuron în impregnație argentică, negru, cu prelungirile; jos, mic, un astrocit negru pe fond portocaliu (pentru gliile din punctul 3); câmpul punctului se încercuiește.',
    points: [
      { h: 'Colorațiile uzuale: HE', d: ['neuronul poate fi vizualizat prin **colorații uzuale, cu HE**: citoplasmă eozinofilă, nucleu rotund'] },
      { h: 'Impregnațiile argentice', d: ['**metoda Golgi, Cajal** etc.: colorează !!atât celula, cât și prelungirile ei, în negru!!'] },
      { h: 'Celulele gliale', d: ['se pun în evidență prin impregnații cu **săruri de Ag și/sau Au** (Golgi, Cajal, Del Rio Hortega)', 'apar ca celule cu !!corp foarte mic și numeroase prelungiri!! (stea de mare)'] },
    ],
    beatDur: 7,
  },
  {
    scene: 'ospe', kick: 'LP 2 · Formatul OSPE', title: 'Fișa de la Histologie: 1 p + 6 p + 2 p, în ordinea asta',
    hud: ['Stația = 7 minute'], anim: false, spec: 'Cronometrul de 7 minute, fix: segmentul punctului se aprinde.',
    points: [
      { h: 'Recunoașterea · 1 p, eliminatoriu', d: ['!!celula / organul + colorația!!: „neuron piramidal, scoarța cerebrală, HE”'] },
      { h: 'Descrierea · max 6 p', d: ['**ob. mic** (unde e celula), apoi **ob. mare** (pericarionul, nucleul, prelungirile)'] },
      { h: 'DD · 2 p', d: ['**o singură lamă**: lama + colorația + organul (0,5 p) și !!3 trăsături × 0,5 p!!'] },
    ],
    why: 'La LP 2 colorația face diferența: același neuron piramidal apare și în HE, și în impregnație Golgi. Dacă greșești colorația, pierzi punctul eliminatoriu.',
    xtra: 'Fișa e cea oficială a disciplinei (Histologie, „O.S.P.E. – Fișa de evaluare”); pentru Modulul 2 nu a apărut altă fișă pe Teams sau pe grupuri.',
    beatDur: 6,
  },
  // ---------------- LAMA 1 · NEURON PIRAMIDAL HE ----------------
  {
    scene: 'heRec', kick: 'Lama 1 · Neuron piramidal · ' + T1, title: 'La ob. mic: scoarța cerebrală, acoperită de meninge',
    hud: ['Lama 1 din 3', '<b>HE</b> · scoarța cerebrală'], anim: false, spec: 'Câmp fix la ob. mic: sus arahnoida ondulată (separată de un spațiu clar) și pia mater lipită de scoarță; dedesubt scoarța roz pal cu mulți nuclei mici și neuroni piramidali mici; zona punctului se încercuiește.',
    points: [
      { h: 'Meningele: arahnoida', d: ['la suprafață, membrană subțire, ondulată'] },
      { h: 'Meningele: pia mater', d: ['lipită de suprafața scoarței'] },
      { h: 'Scoarța cerebrală', d: ['sub meninge: roz pal, cu mulți nuclei mici'] },
      { h: 'Celula piramidală', d: ['la ob. mic !!identifici celula piramidală din scoarța cerebrală!!'] },
    ],
    xtra: 'Nucleii mici, închiși, din scoarță sunt în mare parte celule gliale (manual). Pe lamă cauți triunghiurile roz-violet (eozinofile), cu vârful în sus.',
    beatDur: 6.5,
  },
  {
    scene: 'heMare', kick: 'Lama 1 · Ob. mare · ' + T1, title: 'Pericarion triunghiular, eozinofil, cu nucleu rotund',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Câmp fix la ob. mare: un neuron piramidal mare (triunghi eozinofil, nucleu rotund cu nucleol, începutul dendritelor din cele 3 vârfuri și al axonului din mijlocul bazei), nuclei de glie în jur; structura punctului se încercuiește; pe punctul 5 o săgeată arată spre suprafața scoarței.',
    points: [
      { h: 'Pericarionul', d: ['!!formă triunghiulară!!, citoplasmă **eozinofilă**'] },
      { h: 'Nucleul', d: ['**rotund**'] },
      { h: 'Dendritele', d: ['din **vârfurile triunghiului** pleacă una sau mai multe dendrite, bogat ramificate (**arbore dendritic**)'] },
      { h: 'Axonul', d: ['!!din mijlocul bazei!!, un axon'] },
      { h: 'Orientarea', d: ['!!vârful spre suprafața scoarței!!, baza spre profunzimea ei'] },
    ],
    xtra: 'În HE vezi mai ales pericarionul și începutul prelungirilor; prelungirile întregi le vezi pe impregnația argentică (lama 2).',
    beatDur: 7,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'he', b: 'ag', l: 'neuron piramidal HE (lama ta)', r: 'neuron piramidal Golgi (lama 2)' }, kick: 'Lama 1 · Diagnostic diferențial', title: 'Neuron piramidal HE vs. Golgi: 1 asemănare, 3 diferențe',
    hud: ['stânga: HE', 'dreapta: Golgi'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['aceeași celulă: **neuronul piramidal din scoarța cerebrală**, pericarion triunghiular, vârful spre suprafață'] },
      { h: 'Citoplasma', d: ['HE: !!eozinofilă!!', 'Golgi: **neagră**'] },
      { h: 'Nucleul', d: ['HE: **rotund**, vizibil', 'Golgi: celula e toată neagră'] },
      { h: 'Prelungirile', d: ['HE: pornesc din pericarion, **necolorate în negru**', 'Golgi: !!colorate în negru, ca și celula!!'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'he' }, layout: 'script', kick: 'Lama 1 · La OSPE · ' + T1, title: 'Ce spui cu voce tare: neuronul piramidal HE',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:20', tx: 'Preparatul este o secțiune prin !!scoarța cerebrală!!, colorată !!hematoxilină-eozină!!, pe care studiez **neuronul piramidal**.' },
      { tm: 'Ob. mic', at: '0:20–0:50', tx: 'La suprafață observ **meningele**: arahnoida și pia mater; dedesubt, **scoarța cerebrală**, în care identific **celula piramidală**.' },
      { tm: 'Ob. mare', at: '0:50–1:50', tx: 'Neuronul are **pericarionul de formă triunghiulară**, cu **citoplasmă eozinofilă** și **nucleu rotund**. Din **vârfurile triunghiului** pleacă una sau mai multe **dendrite**, bogat ramificate, care formează arborele dendritic, iar din **mijlocul bazei** pleacă **un axon**. Celula e așezată cu !!vârful spre suprafața scoarței!! și baza spre profunzimea ei.' },
      { tm: 'DD', at: '1:50–2:40', tx: 'Îl diferențiez de **neuronul piramidal din scoarța cerebrală, în impregnație Golgi**. Asemănare: aceeași celulă, cu pericarion triunghiular. Diferențe: **citoplasma** (eozinofilă vs. neagră), **nucleul** (rotund, vizibil vs. celula toată neagră), **prelungirile** (necolorate în negru vs. negre, ca și celula).' },
      { tm: 'Concluzia', at: '2:40–2:50', tx: 'Deci: **neuron piramidal, scoarța cerebrală, colorație HE**.' },
    ],
    durs: [8, 10, 22, 18, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'scoarta', W: 1037, H: 742, marks: [
      { x: 257, y: 85, rx: 60, ry: 25, lab: 'meninge (arahnoida)' },
      { x: 751, y: 132, rx: 35, lab: 'meninge (pia mater)' },
      { x: 780, y: 418, rx: 170, ry: 150, lab: 'scoarța cerebrală' },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mic · HE', title: 'Scoarța cerebrală pe lamă: meningele și scoarța',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 2 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Arahnoida', d: ['membrana ondulată de sus'] },
      { h: 'Pia mater', d: ['lipită de scoarță'] },
      { h: 'Scoarța cerebrală', d: ['!!aici cauți celula piramidală!!'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'hepir', W: 728, H: 520, marks: [
      { x: 528, y: 72, rx: 26, lab: 'neuron piramidal' },
      { x: 632, y: 363, rx: 30, lab: 'neuron piramidal' },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mare · HE', title: 'Neuronii piramidali în HE: triunghiuri roz-violet, cu vârful în sus',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 2 oficial), fixă, cu 2 cercuri aprinse pe rând.',
    points: [
      { h: 'Neuron piramidal', d: ['!!pericarion triunghiular!!, vârful spre suprafață'] },
      { h: 'Neuron piramidal', d: ['citoplasmă eozinofilă, nucleu rotund'] },
    ],
  },
  // ---------------- LAMA 2 · NEURON PIRAMIDAL GOLGI ----------------
  {
    scene: 'agRec', kick: 'Lama 2 · Neuron piramidal · ' + T2, title: 'Celule negre, triunghiulare, cu vârful spre suprafață',
    hud: ['Lama 2 din 3', '<b>impregnație Golgi</b>'], anim: false, spec: 'Câmp fix: fond deschis, galben-bej, cu neuroni piramidali negri, cu prelungiri lungi; structura punctului se încercuiește; pe punctul 3, o săgeată spre suprafață.',
    points: [
      { h: 'Impregnația argentică', d: ['celula și prelungirile apar !!negre!!'] },
      { h: 'Pericarionul', d: ['**triunghiular**'] },
      { h: 'Orientarea', d: ['**vârful spre suprafața scoarței**, baza spre profunzime'] },
    ],
    xtra: 'Fondul diferă de la o lamă la alta: în pozele din LP e galben-brun sau violet-brun. Ce contează e că neuronii și prelungirile lor sunt negre. EN: Golgi stain.',
    beatDur: 6.5,
  },
  {
    scene: 'agMare', kick: 'Lama 2 · Ob. mare · ' + T2, title: 'Dendrite din vârfuri, un singur axon din mijlocul bazei',
    hud: ['impregnație Golgi · ob. mare'], anim: false, spec: 'Un neuron piramidal negru mare: pericarion triunghiular, dendrita din vârf urcă și se ramifică, dendrite din colțurile bazei coboară lateral, un axon subțire coboară drept din mijlocul bazei; structura punctului se încercuiește.',
    points: [
      { h: 'Pericarionul', d: ['!!formă triunghiulară!!'] },
      { h: 'Dendrita din vârf', d: ['din **vârful** îndreptat spre suprafață pleacă o dendrită bogat ramificată: **arbore dendritic**'] },
      { h: 'Dendritele din celelalte vârfuri', d: ['din **colțurile bazei**, bogat ramificate'] },
      { h: 'Axonul', d: ['!!un singur axon, din mijlocul bazei!!'] },
    ],
    beatDur: 7,
  },
  {
    scene: 'agWhy', kick: 'Lama 2 · De ce arată așa?', title: 'Aceeași celulă: HE arată pericarionul, argintul o umple de negru',
    hud: ['animație · 3 pași'], anim: true,
    spec: 'Același neuron piramidal, în centru. Punctul 1: în HE (fond roz): triunghi eozinofil cu nucleu rotund și doar începutul prelungirilor. Punctul 2: fondul trece de la roz la galben-bej, iar celula devine neagră (cross-fade). Punctul 3: prelungirile negre cresc din vârfuri (dendritele se ramifică) și din mijlocul bazei (axonul coboară drept) până la lungimea completă, apoi se opresc.',
    points: [
      { h: 'În HE', d: ['vezi **pericarionul eozinofil** și **nucleul rotund**'] },
      { h: 'În impregnația argentică', d: ['celula devine !!neagră!!'] },
      { h: 'Prelungirile apar întregi', d: ['impregnația colorează !!și prelungirile!!: arborele dendritic + axonul'] },
    ],
    xtra: 'De ce se folosește (manual): metoda Golgi impregnează doar o parte din neuroni, dar pe aceia complet, cu toate prelungirile; de aceea forma celulei se vede clar pe fond deschis.',
    beatDur: 7.5,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'ag', b: 'as', l: 'neuron piramidal Golgi (lama ta)', r: 'astrocit protoplasmatic (lama 3)' }, kick: 'Lama 2 · Diagnostic diferențial', title: 'Neuron piramidal vs. astrocit, ambele în argint: 1 asemănare, 3 diferențe',
    hud: ['stânga: neuron', 'dreapta: astrocit'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **impregnație argentică**, scoarța cerebrală, celule **negre** cu prelungiri'] },
      { h: 'Corpul celular', d: ['neuron: **pericarion mare, triunghiular**', 'astrocit: !!corp foarte mic!!'] },
      { h: 'Prelungirile', d: ['neuron: dendrite bogat ramificate din vârfuri + !!un singur axon!!', 'astrocit: **foarte multe prelungiri scurte, groase**, bogat ramificate, cu asperități'] },
      { h: 'Așezarea', d: ['neuron: !!vârful spre suprafața scoarței!!', 'astrocit: **în jurul neuronilor piramidali**'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'ag' }, layout: 'script', kick: 'Lama 2 · La OSPE · ' + T2, title: 'Ce spui cu voce tare: neuronul piramidal Golgi',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:20', tx: 'Preparatul este o secțiune prin !!scoarța cerebrală!!, colorată prin !!impregnație argentică, metoda Golgi!!, pe care studiez **neuronul piramidal**.' },
      { tm: 'Ob. mic', at: '0:20–0:45', tx: 'Impregnația argentică colorează **atât celula, cât și prelungirile ei, în negru**. Observ celule negre, triunghiulare, cu **vârful spre suprafața scoarței**.' },
      { tm: 'Ob. mare', at: '0:45–1:45', tx: 'Neuronul are **pericarionul triunghiular**. Din **vârfurile triunghiului** pleacă una sau mai multe **dendrite**, bogat ramificate, care formează **arborele dendritic**, iar din **mijlocul bazei** pleacă !!un singur axon!!. Celula e așezată cu vârful spre suprafața scoarței și baza spre profunzimea ei.' },
      { tm: 'DD', at: '1:45–2:35', tx: 'Îl diferențiez de **astrocitul protoplasmatic din scoarța cerebrală**, tot în impregnație argentică. Asemănare: ambele sunt celule negre, cu prelungiri. Diferențe: **corpul** (pericarion mare, triunghiular vs. corp foarte mic), **prelungirile** (dendrite + un axon vs. foarte multe prelungiri scurte, groase, cu asperități), **așezarea** (vârful spre suprafață vs. în jurul neuronilor).' },
      { tm: 'Concluzia', at: '2:35–2:45', tx: 'Deci: **neuron piramidal, scoarța cerebrală, impregnație Golgi**.' },
    ],
    durs: [8, 9, 22, 18, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'ag1', W: 1600, H: 916, marks: [
      { x: 800, y: 365, rx: 40, lab: 'pericarion triunghiular' },
      { x: 680, y: 560, rx: 40, lab: 'pericarion triunghiular' },
      { x: 1095, y: 660, rx: 40, lab: 'pericarion triunghiular' },
    ] },
    kick: 'Lama 2 · Pe lama reală · Impregnație argentică', title: 'Neuroni piramidali pe lamă: triunghiuri negre, cu prelungiri',
    hud: ['poză reală'], anim: false, spec: 'Poza reală (LP 2 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Pericarion', d: ['!!triunghiular!!, vârful spre suprafața scoarței (în poza asta, în jos)'] },
      { h: 'Pericarion', d: ['din vârf pleacă dendrita groasă'] },
      { h: 'Pericarion', d: ['negru, cu prelungiri'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'ag2', W: 1600, H: 916, marks: [
      { x: 1080, y: 378, rx: 32, lab: 'pericarion', ly: 330 },
      { x: 1065, y: 455, rx: 30, ry: 45, lab: 'dendrita din vârf', ly: 525 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Impregnație argentică', title: 'Pericarionul și dendrita din vârf, pe micrografie',
    hud: ['poză reală'], anim: false, spec: 'Poza reală (LP 2 oficial), fixă, cu 2 cercuri aprinse pe rând (axonul nu se vede sigur în poza asta).',
    points: [
      { h: 'Pericarion', d: ['**triunghiular**, negru'] },
      { h: 'Dendrita', d: ['!!pleacă din vârful triunghiului!!, groasă, ramificată'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'golgi', W: 1040, H: 584, marks: [
      { x: 500, y: 343, rx: 45, lab: 'pericarion' },
      { x: 458, y: 267, rx: 30, lab: 'dendrită' },
      { x: 380, y: 395, rx: 30, lab: 'dendrită' },
      { x: 479, y: 448, rx: 25, lab: 'axon', ly: 492 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mare', title: 'Un neuron piramidal întreg, în impregnație argentică',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza din LP 2 oficial (sursa: histologyguide.com), fixă, cu 4 cercuri aprinse pe rând.',
    points: [
      { h: 'Pericarion', d: ['triunghiular, negru'] },
      { h: 'Dendrită', d: ['din vârf, ramificată'] },
      { h: 'Dendrită', d: ['din colțul bazei'] },
      { h: 'Axon', d: ['!!din mijlocul bazei!!'] },
    ],
  },
  // ---------------- LAMA 3 · ASTROCIT PROTOPLASMATIC ----------------
  {
    scene: 'asRec', kick: 'Lama 3 · Astrocit protoplasmatic · ' + T3, title: 'La ob. mic: steluțe negre în jurul neuronilor piramidali',
    hud: ['Lama 3 din 3', '<b>impregnație argentică</b>'], anim: false, spec: 'Câmp fix pe fond portocaliu: astrocite negre, mici, cu multe prelungiri, împrăștiate în jurul unui neuron piramidal negru; structura punctului se încercuiește.',
    points: [
      { h: 'Impregnație argentică', d: ['celulele apar !!colorate în negru!!'] },
      { h: 'Neuronii piramidali', d: ['reperul: astrocitul îl cauți lângă ei'] },
      { h: 'Astrocitul protoplasmatic', d: ['!!în jurul neuronilor piramidali din scoarța cerebrală!!'] },
    ],
    xtra: 'Fondul portocaliu e cel din pozele din LP. EN: protoplasmic astrocyte · LA: astrocytus protoplasmaticus.',
    beatDur: 6.5,
  },
  {
    scene: 'asMare', kick: 'Lama 3 · Ob. mare · ' + T3, title: 'Corp foarte mic, foarte multe prelungiri scurte și groase',
    hud: ['impregnație argentică · ob. mare'], anim: false, spec: 'Un astrocit negru mare, fix: corp foarte mic în centru, din care pleacă ~18 prelungiri scurte, groase, ramificate, cu mici ridicături (asperități); structura punctului se încercuiește.',
    points: [
      { h: 'Corpul celular', d: ['!!foarte mic!!'] },
      { h: 'Prelungirile', d: ['**foarte multe**'] },
      { h: 'Cum sunt prelungirile', d: ['!!scurte, groase și bogat ramificate!!'] },
      { h: 'Asperitățile', d: ['uneori, pe suprafața prelungirilor sunt prezente **asperități**'] },
    ],
    why: 'Celulele gliale apar sub forma unor celule cu un corp foarte mic și numeroase prelungiri: aspect de !!stea de mare!!.',
    beatDur: 7,
  },
  {
    scene: 'gliaWhere', kick: 'Lama 3 · Unde stau gliile', title: 'În substanța cenușie: astrocitul protoplasmatic',
    hud: ['substanța cenușie · substanța albă'], anim: false, spec: 'Două coloane fixe: substanța cenușie (astrocit protoplasmatic, microglia, oligodendroglia) și substanța albă (astrocit fibros, oligodendroglia, microglia); coloana punctului se aprinde.',
    points: [
      { h: 'Substanța cenușie', d: ['!!astrocitul protoplasmatic!!, microglia, oligodendroglia'] },
      { h: 'Substanța albă', d: ['**astrocitul fibros**, oligodendroglia, microglia'] },
      { h: 'Celulele gliale', d: ['= celule **de suport** sau auxiliare ale sistemului nervos'] },
    ],
    xtra: 'Din manual: pedicelele astrocitelor ajung pe capilare (bariera hematoencefalică).',
    beatDur: 6.5,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'as', b: 'ag', l: 'astrocit protoplasmatic (lama ta)', r: 'neuron piramidal Golgi (lama 2)' }, kick: 'Lama 3 · Diagnostic diferențial', title: 'Astrocit vs. neuron piramidal, ambele în argint: 1 asemănare, 3 diferențe',
    hud: ['stânga: astrocit', 'dreapta: neuron'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **impregnație argentică**, scoarța cerebrală, celule **negre** cu prelungiri'] },
      { h: 'Corpul celular', d: ['astrocit: !!corp foarte mic!!', 'neuron: **pericarion mare, triunghiular**'] },
      { h: 'Prelungirile', d: ['astrocit: !!foarte multe, scurte, groase!!, bogat ramificate, cu asperități', 'neuron: **dendrite** din vârfuri + **un singur axon** din mijlocul bazei'] },
      { h: 'Așezarea', d: ['astrocit: **în jurul neuronilor piramidali**', 'neuron: **vârful spre suprafața scoarței**'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'as' }, layout: 'script', kick: 'Lama 3 · La OSPE · ' + T3, title: 'Ce spui cu voce tare: astrocitul protoplasmatic',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:20', tx: 'Preparatul este o secțiune prin !!scoarța cerebrală!!, colorată prin !!impregnație argentică (metoda Golgi)!!, pe care studiez **astrocitul protoplasmatic**, o celulă glială.' },
      { tm: 'Ob. mic', at: '0:20–0:50', tx: 'Celulele gliale se pun în evidență prin **impregnații cu săruri de argint sau aur**; fiind vorba de o impregnație argentică, celulele apar **negre**. Astrocitul protoplasmatic îl caut **în jurul neuronilor piramidali** din scoarța cerebrală.' },
      { tm: 'Ob. mare', at: '0:50–1:40', tx: 'Astrocitul protoplasmatic apare ca o celulă cu un **corp foarte mic**, cu **foarte multe prelungiri scurte, groase și bogat ramificate**, ca o stea de mare; uneori, pe suprafața prelungirilor sunt prezente **asperități**. Se găsește în **substanța cenușie**.' },
      { tm: 'DD', at: '1:40–2:30', tx: 'Îl diferențiez de **neuronul piramidal din scoarța cerebrală, în impregnație Golgi**. Asemănare: ambele sunt celule negre, cu prelungiri. Diferențe: **corpul** (foarte mic vs. pericarion mare, triunghiular), **prelungirile** (foarte multe, scurte, groase vs. dendrite din vârfuri și un singur axon), **așezarea** (în jurul neuronilor vs. cu vârful spre suprafața scoarței).' },
      { tm: 'Concluzia', at: '2:30–2:40', tx: 'Deci: **astrocit protoplasmatic, scoarța cerebrală, impregnație argentică**.' },
    ],
    durs: [8, 12, 18, 18, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'astro', W: 1600, H: 916, marks: [
      { x: 188, y: 498, rx: 60, lab: 'astrocit' },
      { x: 701, y: 539, rx: 55, lab: 'astrocit' },
      { x: 800, y: 455, rx: 55, lab: 'astrocit' },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mic', title: 'Astrocitele pe lamă: steluțe negre pe fond portocaliu',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 2 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Astrocit', d: ['**negru**, mic'] },
      { h: 'Astrocit', d: ['!!multe prelungiri!!'] },
      { h: 'Astrocit', d: ['printre neuroni'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'astro2', W: 1600, H: 916, marks: [
      { x: 482, y: 354, rx: 95, lab: 'corp mic + prelungiri scurte, groase', ly: 240 },
      { x: 799, y: 371, rx: 85, lab: 'astrocit protoplasmatic' },
      { x: 585, y: 575, rx: 95, lab: 'astrocit protoplasmatic', ly: 692 },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mare', title: 'La ob. mare: corp mic, prelungiri scurte și groase',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 2 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Astrocit', d: ['!!corp foarte mic!!'] },
      { h: 'Astrocit', d: ['prelungiri **scurte, groase**'] },
      { h: 'Astrocit', d: ['**puternic ramificate**'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'astro3', W: 1600, H: 916, marks: [
      { x: 571, y: 383, rx: 60, lab: 'asperități' },
      { x: 849, y: 293, rx: 60, lab: 'asperități' },
      { x: 1008, y: 524, rx: 70, lab: 'asperități' },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mare', title: 'Asperitățile de pe prelungiri',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 2 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Asperități', d: ['!!pe suprafața prelungirilor!!'] },
      { h: 'Asperități', d: ['prelungiri „aspre”, nu netede'] },
      { h: 'Asperități', d: ['apar **doar uneori**, nu pe toate prelungirile'] },
    ],
  },
  // ---------------- FINAL ----------------
  {
    scene: 'recap', kick: 'LP 2 · Recapitulare + capcane', title: 'Ce reții din fiecare lamă',
    hud: ['cele 3 lame'], anim: false, spec: 'Cele trei câmpuri desenate, fixe.',
    table: {
      head: ['Lama', 'Ob. mic', 'Ob. mare', 'DD'],
      rows: [
        ['Neuron piramidal · **HE** · scoarța cerebrală', 'meninge + scoarță; identifici celula piramidală', '!!pericarion triunghiular, eozinofil, nucleu rotund!!; vârful spre suprafață', 'neuron piramidal Golgi (lama 2)'],
        ['Neuron piramidal · **Golgi** · scoarța cerebrală', 'celule **negre**, triunghiulare', 'dendrite din vârfuri + !!un singur axon din mijlocul bazei!!', 'astrocit protoplasmatic (lama 3)'],
        ['Astrocit protoplasmatic · **argentic** · scoarța cerebrală', 'în jurul neuronilor piramidali', '!!corp foarte mic, prelungiri scurte, groase, ramificate!!, asperități', 'neuron piramidal Golgi (lama 2)'],
      ],
    },
    warn: 'Capcane: **colorația** e punctul eliminatoriu: același neuron piramidal e și în HE, și în Golgi. **Axonul pleacă din mijlocul bazei**, nu din vârf. Astrocitul **protoplasmatic** e în substanța **cenușie**; cel **fibros**, în substanța albă.',
    beatDur: 6,
  },
  {
    scene: 'atlas', sceneOpts: { img: 'conspect', W: 1240, H: 1754, marks: [] },
    kick: 'LP 2 · Conspect pentru caiet', title: 'Ce scrii și ce desenezi în caiet',
    hud: ['conspect · fundal alb'], anim: false, spec: 'Pagina de conspect, fixă: textul sus și cele trei lame desenate simplu, cu legendă numerotată.',
    points: [
      { h: 'Textul (sub 100 de cuvinte)', d: ['îl copiezi sus, pe pagină'] },
      { h: 'Cele trei desene', d: ['neuron piramidal HE, neuron piramidal Golgi, astrocit, cu liniile spre numere și legenda alături, ca să le !!recunoști pe lamă!!'] },
    ],
    why: 'Pagina se poate printa: PDF-ul cu conspectul e în același folder cu deck-ul.',
    beatDur: 6,
  },
];

const P = (img, cap) => ({ img, cap });
const INS = {
  heRec: [P('z_scoarta_0', 'Arahnoida pe lamă'), P('z_scoarta_1', 'Pia mater pe lamă'), P('z_scoarta_2', 'Scoarța cerebrală pe lamă'), P('z_hepir_1', 'Celulă piramidală pe lamă')],
  heMare: [P('z_hepir_1', 'Pericarion triunghiular în HE'), P('z_hepir_0', 'Nucleu rotund în HE'), P('z_golgi_1', 'Dendrite (în argint)'), P('z_golgi_3', 'Axon (în argint)'), P('hepir', 'Vârful spre suprafață')],
  agRec: [P('z_ag1_0', 'Neuron negru pe lamă'), P('z_ag1_1', 'Pericarion triunghiular'), P('z_ag1_2', 'Vârful spre suprafață')],
  agMare: [P('z_golgi_0', 'Pericarion pe lamă'), P('z_golgi_1', 'Dendrita din vârf'), P('z_golgi_2', 'Dendrită din colțul bazei'), P('z_golgi_3', 'Axonul pe lamă')],
  agWhy: [P('z_hepir_1', 'Același neuron în HE'), P('z_ag1_0', 'Același neuron în argint'), P('golgi', 'Prelungirile întregi')],
  asRec: [P('z_astro_0', 'Astrocit negru pe lamă'), P('astro', 'Neuron piramidal printre astrocite'), P('z_astro_1', 'Astrocit printre neuroni')],
  asMare: [P('z_astro2_0', 'Corp foarte mic'), P('z_astro2_1', 'Foarte multe prelungiri'), P('z_astro2_2', 'Prelungiri scurte, groase'), P('z_astro3_0', 'Asperități pe lamă')],
};
SLIDES.forEach((s) => { if (INS[s.scene]) s.insets = INS[s.scene]; });

// ================= SECȚIUNEA DE RECAPITULARE (adăugată 10.12.2026) =================
// Din ea înveți singur în zilele de recap din calendar (linkul duce direct la primul ei slide).
// Pozele și cercurile vin din slide-urile atlas de mai sus; textul e condensat din slide-urile ob. mic / ob. mare / DD / script.
const AT = Object.fromEntries(SLIDES.filter((s) => s.scene === 'atlas').map((s) => [s.sceneOpts.img, s.sceneOpts]));
const ph = (img, cap, noMarks) => ({ ...AT[img], img, cap, marks: noMarks ? [] : AT[img].marks });
const nr = (f) => SLIDES.findIndex(f) + 1;
const scr = (f) => nr((s) => s.scene === 'script' && s.sceneOpts.f === f);
// rândurile scenei recLama: ob. mic (punctele 0–1), fiecare poză de ob. mare pe rândul ei, apoi DD
const stat = (mic, mare, dd) => {
  const rows = [{ ims: [mic], pts: [0, 1], lit: 1 }];
  mare.forEach((m, k) => rows.push({ ims: [m], pts: [2 + k], lit: 2 + k }));
  rows.push({ ims: dd, pts: [2 + mare.length] });
  return { rows, phases: ['Recunoașterea · 1 p', 'Descrierea · ob. mic', ...mare.map(() => 'Descrierea · ob. mare'), 'DD · 2 p'] };
};
const REC = [
  {
    scene: 'ospe', kick: 'Recapitulare · LP 2 · Start', title: 'Recapitularea LP 2: trei stații, în ordinea fișei',
    hud: ['secțiunea de recapitulare'], anim: false, spec: 'Ceasul stației de 7 min, fix; faza punctului se aprinde (recunoaștere → descriere → DD).',
    points: [
      { h: 'Lama + colorația · 1 p, eliminatoriu', d: ['prima frază: !!celula + organul + colorația!! (HE sau impregnație argentică)', 'pe slide-ul fiecărei lame vezi întâi poza de la ob. mic, fără cercuri'] },
      { h: 'Descrierea · max 6 p', d: ['ob. mic (unde e celula), apoi ob. mare (pericarionul, nucleul, prelungirile)', 'cercurile se aprind pe poza reală, în ordinea în care le spui'] },
      { h: 'DD · 2 p', d: ['!!o singură altă lamă!!: 1 asemănare + 3 diferențe', 'jos, cele două poze față în față'] },
    ],
    xtra: '',
    beatDur: 6,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 1 · Neuron piramidal · HE', title: 'Stația pe scurt: neuronul piramidal HE',
    hud: [], anim: false, spec: 'Pozele reale, fixe: scoarța cu meningele la ob. mic, neuronii piramidali HE la ob. mare, apoi HE față în față cu Golgi; camera trece pe rândul punctului, cercurile de pe atlas se aprind la descriere.',
    sceneOpts: stat(ph('scoarta', 'ob. mic · HE · scoarța cerebrală'), [ph('hepir', 'ob. mare · neuroni piramidali HE')], [ph('hepir', 'lama ta: neuron piramidal HE', 1), ph('ag1', 'DD: neuron piramidal Golgi', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['scoarța cerebrală, colorație !!HE!!: !!neuronul piramidal!!'] },
      { h: 'Ob. mic', d: ['la suprafață, **meningele**: arahnoida și pia mater', 'dedesubt, **scoarța cerebrală**, cu celulele piramidale'] },
      { h: 'Ob. mare', d: ['pericarion **triunghiular**, citoplasmă **eozinofilă**, nucleu **rotund**', 'dendrite din vârfuri, **un axon** din mijlocul bazei; !!vârful spre suprafața scoarței!!'] },
      { h: 'DD: neuronul piramidal Golgi', d: ['asemănare: aceeași celulă, cu pericarion triunghiular', 'citoplasmă eozinofilă vs. **neagră** · nucleu rotund, vizibil vs. celula toată neagră · prelungiri necolorate vs. !!negre, ca și celula!!'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 2 · Neuron piramidal · Golgi', title: 'Stația pe scurt: neuronul piramidal Golgi',
    hud: [], anim: false, spec: 'Pozele reale, fixe: neuroni negri, triunghiulari, la ob. mic, un neuron întreg la ob. mare, apoi Golgi față în față cu astrocitul; camera trece pe rândul punctului.',
    sceneOpts: stat(ph('ag1', 'ob. mic · impregnație argentică'), [ph('golgi', 'ob. mare · un neuron piramidal întreg')], [ph('ag1', 'lama ta: neuron piramidal Golgi', 1), ph('astro', 'DD: astrocit protoplasmatic', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['scoarța cerebrală, !!impregnație argentică (Golgi)!!: !!neuronul piramidal!!'] },
      { h: 'Ob. mic', d: ['celula **și prelungirile ei** colorate în **negru**', 'celule triunghiulare, cu **vârful spre suprafața scoarței**'] },
      { h: 'Ob. mare', d: ['pericarion **triunghiular**; **dendrite** bogat ramificate din vârfuri: arborele dendritic', 'din mijlocul bazei: !!un singur axon!!'] },
      { h: 'DD: astrocitul protoplasmatic', d: ['asemănare: celule **negre**, cu prelungiri, tot în impregnație argentică', 'pericarion mare, triunghiular vs. !!corp foarte mic!! · dendrite + un axon vs. foarte multe prelungiri scurte, groase · vârful spre suprafață vs. în jurul neuronilor'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 3 · Astrocit · argint', title: 'Stația pe scurt: astrocitul',
    hud: [], anim: false, spec: 'Pozele reale, fixe: steluțe negre la ob. mic, astrocitul și asperitățile la ob. mare, apoi astrocitul față în față cu neuronul piramidal Golgi; camera trece pe rândul punctului.',
    sceneOpts: stat(ph('astro', 'ob. mic · impregnație argentică'), [ph('astro2', 'ob. mare · corp mic, prelungiri scurte'), ph('astro3', 'ob. mare · asperitățile')], [ph('astro', 'lama ta: astrocit protoplasmatic', 1), ph('ag1', 'DD: neuron piramidal Golgi', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['!!astrocit protoplasmatic!!, scoarța cerebrală, **impregnație argentică (Golgi)**'] },
      { h: 'Ob. mic', d: ['celule **negre** (impregnație cu săruri de argint)', 'le cauți **în jurul neuronilor piramidali**'] },
      { h: 'Ob. mare · astrocitul', d: ['**corp foarte mic**, !!foarte multe prelungiri scurte, groase!!, bogat ramificate: o stea de mare', 'îl găsești în **substanța cenușie**'] },
      { h: 'Ob. mare · prelungirile', d: ['uneori, pe suprafața prelungirilor: **asperități**'] },
      { h: 'DD: neuronul piramidal Golgi', d: ['asemănare: celule negre, cu prelungiri, tot în argint', 'corp foarte mic vs. **pericarion mare, triunghiular** · multe prelungiri scurte, groase vs. dendrite + !!un singur axon!! · în jurul neuronilor vs. vârful spre suprafață'] },
    ],
    beatDur: 8,
  },
];
const atRecap = SLIDES.findIndex((s) => s.scene === 'recap');
SLIDES.splice(atRecap, 0, ...REC);
SLIDES[atRecap + REC.length].kick = 'Recapitulare · Toate lamele + capcane';
{
  const r0 = SLIDES[atRecap], last = SLIDES.length;
  r0.hud = [`secțiunea de recapitulare · sl. ${atRecap + 1}–${last}`];
  r0.xtra = `Cum o folosești (~25 min): pe fiecare lamă citești stația pe scurt, apoi spui scriptul cu voce tare, cu cronometrul. Unde te încurci: scriptul complet e pe sl. ${scr('he')}, ${scr('ag')}, ${scr('as')}; pozele încercuite, pe slide-urile „Pe lama reală”. La final: tabelul cu capcanele (sl. ${atRecap + REC.length + 1}) și conspectul (sl. ${last}).`;
  REC.slice(1).forEach((s, k) => { s.hud = [`scriptul complet: sl. ${scr(['he', 'ag', 'as'][k])}`]; });
}
GLOS.push(['sl.', 'slide-ul'], ['min', 'minute'], ['vs.', 'față de (versus)']);
