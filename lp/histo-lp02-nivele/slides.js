// Histo LP 2 · Modulul 2 · țesutul nervos: neuronul piramidal (HE și impregnație argentică), astrocitul protoplasmatic. PE NIVELURI.
// Textul vine din LP 2 oficial (Disciplina de Histologie, UMFST, an II, modulul II, 2026–2027) și din tematica modulului;
// e textul deck-ului histo-lp02-anim, neschimbat. Aici e doar împărțirea pe niveluri și stațiile (jos, la NIVELE).
// `xtra` = avertisment scurt (chenarul albastru), nu materie.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['HE', 'colorația hematoxilină-eozină'], ['OSPE', 'examen practic structurat pe stații'],
  ['DD', 'diagnostic diferențial'], ['SNC', 'sistemul nervos central'], ['SNP', 'sistemul nervos periferic'],
  ['Ag', 'argint'], ['Au', 'aur'], ['EN', 'termenul în engleză'], ['LA', 'termenul în latină'], ['ob.', 'obiectivul'], ['p', 'puncte'], ['PDF', 'fișier de document, pentru printat'], ['M2', 'Modulul 2'], ['min', 'minute'], ['vs.', 'față de (versus)'],
];
export const TERMS = [
  ['pericarion', 'pericarion', 'corpul celular al neuronului'],
  ['dendrit', 'dendrite', 'prelungiri citoplasmatice ale neuronului'],
  ['axon', 'axon', 'prelungirea unică a neuronului'],
  ['arbore dendritic', 'arbore dendritic', 'dendritele ramificate, ca o coroană de copac'],
  ['eozinofil', 'eozinofil', 'ia eozina (roz)'],
  ['impregnați', 'impregnație argentică', 'metodă cu săruri de argint care colorează celula și prelungirile în negru'],
  ['meninge', 'meninge', 'învelișurile creierului'],
  ['arahnoid', 'arahnoida', 'una dintre foițele meningelui'],
  ['pia mater', 'pia mater', 'una dintre foițele meningelui'],
  ['nevrogli', 'nevroglii', 'celulele gliale, de suport, ale țesutului nervos'],
  ['astrocit', 'astrocit', 'celulă glială în formă de stea'],
  ['asperităț', 'asperități', 'mici ridicături pe suprafața prelungirilor'],
  ['multipolar', 'multipolar', 'cu multe prelungiri'],
  ['scoarț', 'scoarța cerebrală', 'stratul de la suprafața creierului'],
];

const T1 = 'HE · scoarța cerebrală', T2 = 'impregnație argentică · scoarța cerebrală', T3 = 'impregnație argentică · scoarța cerebrală';

const S = [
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
    why: 'La LP 2 colorația face diferența: același neuron piramidal apare și în HE, și în impregnație argentică. Dacă greșești colorația, pierzi punctul eliminatoriu.',
    xtra: 'Presupus: fișa e cea oficială a disciplinei; pentru M2 nu am găsit una nouă. Materialul de LP scrie «scoarța cerebrală» și «impregnație argentică» și are 2 lame; tematica scrie «creier» și «impregnație Golgi» și are 3 (și neuronul în impregnație).',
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
    beatDur: 7,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'he', b: 'ag', l: 'neuron piramidal HE (lama ta)', r: 'neuron piramidal în impregnație (lama 2)' }, kick: 'Lama 1 · Diagnostic diferențial', title: 'Neuron piramidal: HE vs. impregnație argentică, 1 asemănare, 3 diferențe',
    hud: ['stânga: HE', 'dreapta: impregnație argentică'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['aceeași celulă: **neuronul piramidal din scoarța cerebrală**, pericarion triunghiular, vârful spre suprafață'] },
      { h: 'Citoplasma', d: ['HE: !!eozinofilă!!', 'impregnație: **neagră**'] },
      { h: 'Nucleul', d: ['HE: **rotund**, vizibil', 'impregnație: celula e toată neagră'] },
      { h: 'Prelungirile', d: ['HE: pornesc din pericarion, **necolorate în negru**', 'impregnație: !!colorate în negru, ca și celula!!'] },
    ],
    xtra: 'Diferența de nucleu e dedusă: LP-ul scrie doar că impregnațiile colorează celula și prelungirile în negru.',
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'he' }, layout: 'script', kick: 'Lama 1 · La OSPE · ' + T1, title: 'Ce spui cu voce tare: neuronul piramidal HE',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:20', tx: 'Preparatul este o secțiune prin !!scoarța cerebrală!! (în tematică: creier), colorată !!hematoxilină-eozină!!, pe care studiez **neuronul piramidal**.' },
      { tm: 'Ob. mic', at: '0:20–0:50', tx: 'La suprafață observ **meningele**: arahnoida și pia mater; dedesubt, **scoarța cerebrală**, în care identific **celula piramidală**.' },
      { tm: 'Ob. mare', at: '0:50–1:50', tx: 'Neuronul are **pericarionul de formă triunghiulară**, cu **citoplasmă eozinofilă** și **nucleu rotund**. Din **vârfurile triunghiului** pleacă una sau mai multe **dendrite**, bogat ramificate, care formează arborele dendritic, iar din **mijlocul bazei** pleacă **un axon**. Celula e așezată cu !!vârful spre suprafața scoarței!! și baza spre profunzimea ei.' },
      { tm: 'DD', at: '1:50–2:40', tx: 'Îl diferențiez de **neuronul piramidal din scoarța cerebrală, în impregnație argentică** (în tematică: impregnație Golgi). Asemănare: aceeași celulă, cu pericarion triunghiular. Diferențe: **citoplasma** (eozinofilă vs. neagră), **nucleul** (rotund, vizibil vs. celula toată neagră), **prelungirile** (necolorate în negru vs. negre, ca și celula).' },
      { tm: 'Concluzia', at: '2:40–2:50', tx: 'Deci: **neuron piramidal, scoarța cerebrală** (în tematică: creier), **colorație HE**.' },
    ],
    durs: [8, 10, 22, 18, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'scoarta', W: 1037, H: 742, marks: [
      { x: 257, y: 85, rx: 60, ry: 25, lab: 'meninge (arahnoida)', lx: 257, ly: 130 },
      { x: 751, y: 132, rx: 35, lab: 'meninge (pia mater)', lx: 900, ly: 185 },
      { x: 780, y: 418, rx: 170, ry: 150, by: 75, lab: 'scoarța cerebrală', lx: 780, ly: 596 },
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
      { x: 528, y: 72, rx: 26, lab: 'neuron piramidal', lx: 528, ly: 119 },
      { x: 632, y: 363, rx: 30, lab: 'neuron piramidal', lx: 632, ly: 410 },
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
    hud: ['Lama 2 din 3', '<b>impregnație argentică</b>'], anim: false, spec: 'Câmp fix: fond deschis, galben-bej, cu neuroni piramidali negri, cu prelungiri lungi; structura punctului se încercuiește; pe punctul 3, o săgeată spre suprafață.',
    points: [
      { h: 'Impregnația argentică', d: ['celula și prelungirile apar !!negre!!'] },
      { h: 'Pericarionul', d: ['**triunghiular**'] },
      { h: 'Orientarea', d: ['**vârful spre suprafața scoarței**, baza spre profunzime'] },
    ],
    xtra: 'În PDF-ul de LP, neuronul în impregnație argentică apare doar în poze, lângă neuronul HE.',
    beatDur: 6.5,
  },
  {
    scene: 'agMare', kick: 'Lama 2 · Ob. mare · ' + T2, title: 'Dendrite din vârfuri, un singur axon din mijlocul bazei',
    hud: ['impregnație argentică · ob. mare'], anim: false, spec: 'Un neuron piramidal negru mare: pericarion triunghiular, dendrita din vârf urcă și se ramifică, dendrite din colțurile bazei coboară lateral, un axon subțire coboară drept din mijlocul bazei; structura punctului se încercuiește.',
    points: [
      { h: 'Pericarionul', d: ['!!formă triunghiulară!!'] },
      { h: 'Dendrita din vârf (principală)', d: ['din **vârful** îndreptat spre suprafață pleacă o dendrită bogat ramificată: **arbore dendritic**'] },
      { h: 'Dendritele din celelalte vârfuri (secundare)', d: ['din **colțurile bazei**, bogat ramificate'] },
      { h: 'Axonul', d: ['!!un singur axon, din mijlocul bazei!!'] },
    ],
    beatDur: 7,
  },
  {
    scene: 'agWhy', kick: 'Lama 2 · De ce arată așa?', title: 'Același tip de celulă: în HE vezi pericarionul, în impregnație toată celula e neagră',
    hud: ['HE · impregnație argentică'], anim: false,
    spec: 'Desen fix, două câmpuri alăturate cu aceeași celulă: stânga în HE (pericarionul eozinofil și nucleul rotund), dreapta în impregnație argentică (celula și prelungirile negre). Câmpul punctului se încercuiește.',
    points: [
      { h: 'În HE', d: ['vezi **pericarionul eozinofil** și **nucleul rotund**'] },
      { h: 'În impregnația argentică', d: ['celula devine !!neagră!!'] },
      { h: 'Prelungirile apar întregi', d: ['impregnația colorează !!și prelungirile!!: arborele dendritic + axonul'] },
    ],
    beatDur: 7.5,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'ag', b: 'as', l: 'neuron piramidal în impregnație (lama ta)', r: 'astrocit protoplasmatic (lama 3)' }, kick: 'Lama 2 · Diagnostic diferențial', title: 'Neuron piramidal vs. astrocit, ambele în argint: 1 asemănare, 3 diferențe',
    hud: ['stânga: neuron', 'dreapta: astrocit'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **impregnație argentică**, scoarța cerebrală, celule **negre** cu prelungiri'] },
      { h: 'Corpul celular', d: ['neuron: **pericarion triunghiular**', 'astrocit: !!corp foarte mic!!'] },
      { h: 'Prelungirile', d: ['neuron: dendrite bogat ramificate din vârfuri + !!un singur axon!!', 'astrocit: **foarte multe prelungiri scurte, groase**, bogat ramificate, uneori cu asperități'] },
      { h: 'Așezarea', d: ['neuron: !!vârful spre suprafața scoarței!!', 'astrocit: **în jurul neuronilor piramidali**'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'ag' }, layout: 'script', kick: 'Lama 2 · La OSPE · ' + T2, title: 'Ce spui cu voce tare: neuronul piramidal în impregnație argentică',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:20', tx: 'Preparatul este o secțiune prin !!scoarța cerebrală!! (în tematică: creier), colorată prin !!impregnație argentică!! (în tematică: impregnație Golgi), pe care studiez **neuronul piramidal**.' },
      { tm: 'Ob. mic', at: '0:20–0:45', tx: 'Impregnația argentică colorează **atât celula, cât și prelungirile ei, în negru**. Observ celule negre, triunghiulare, cu **vârful spre suprafața scoarței**.' },
      { tm: 'Ob. mare', at: '0:45–1:45', tx: 'Neuronul are **pericarionul triunghiular**. Din **vârfurile triunghiului** pleacă una sau mai multe **dendrite**, bogat ramificate, care formează **arborele dendritic**, iar din **mijlocul bazei** pleacă !!un singur axon!!. Celula e așezată cu vârful spre suprafața scoarței și baza spre profunzimea ei.' },
      { tm: 'DD', at: '1:45–2:35', tx: 'Îl diferențiez de **astrocitul protoplasmatic din scoarța cerebrală**, tot în impregnație argentică. Asemănare: ambele sunt celule negre, cu prelungiri. Diferențe: **corpul** (pericarion triunghiular vs. corp foarte mic), **prelungirile** (dendrite + un axon vs. foarte multe prelungiri scurte, groase, uneori cu asperități), **așezarea** (vârful spre suprafață vs. în jurul neuronilor).' },
      { tm: 'Concluzia', at: '2:35–2:45', tx: 'Deci: **neuron piramidal, scoarța cerebrală, impregnație argentică** (în tematică: impregnație Golgi).' },
    ],
    durs: [8, 9, 22, 18, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'ag1', W: 1600, H: 916, marks: [
      { x: 800, y: 551, rx: 40, lab: 'pericarion triunghiular', lx: 800, ly: 633 },
      { x: 1312, y: 185, rx: 40, lab: 'pericarion triunghiular', lx: 1312, ly: 267 },
      { x: 505, y: 256, rx: 40, lab: 'pericarion triunghiular', lx: 505, ly: 338 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Impregnație argentică', title: 'Neuroni piramidali pe lamă: triunghiuri negre, cu prelungiri',
    hud: ['poză reală'], anim: false, spec: 'Poza reală (LP 2 oficial, în orientarea din LP), fixă, cu 3 cercuri aprinse pe rând, pe cei trei neuroni arătați de săgețile disciplinei.',
    points: [
      { h: 'Pericarion', d: ['!!triunghiular!!, vârful spre suprafața scoarței'] },
      { h: 'Pericarion', d: ['din vârf pleacă dendrita'] },
      { h: 'Pericarion', d: ['negru, cu prelungiri'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'ag2', W: 1600, H: 916, marks: [
      { x: 1156, y: 325, rx: 32, lab: 'pericarion', lx: 1010, ly: 325 },
      { x: 1160, y: 232, rx: 25, ry: 50, lab: 'dendrita din vârf', lx: 1330, ly: 232 },
      { x: 1182, y: 382, rx: 22, lab: 'axon', lx: 1290, ly: 400 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Impregnație argentică', title: 'Pericarionul, dendrita din vârf și axonul, pe micrografie',
    hud: ['poză reală'], anim: false, spec: 'Poza reală (LP 2 oficial), fixă, cu 3 cercuri aprinse pe rând, pe neuronul arătat de săgețile disciplinei.',
    points: [
      { h: 'Pericarion', d: ['**triunghiular**, negru'] },
      { h: 'Dendrita', d: ['!!pleacă din vârful triunghiului!!'] },
      { h: 'Axon', d: ['!!din mijlocul bazei!!, unul singur'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'golgi', W: 1040, H: 584, marks: [
      { x: 500, y: 343, rx: 45, lab: 'pericarion', lx: 630, ly: 413 },
      { x: 458, y: 267, rx: 30, lab: 'dendrită', lx: 328, ly: 267 },
      { x: 380, y: 395, rx: 30, lab: 'dendrită', lx: 328, ly: 448 },
      { x: 479, y: 448, rx: 25, lab: 'axon', lx: 479, ly: 501 },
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
    beatDur: 6.5,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'as', b: 'ag', l: 'astrocit protoplasmatic (lama ta)', r: 'neuron piramidal în impregnație (lama 2)' }, kick: 'Lama 3 · Diagnostic diferențial', title: 'Astrocit vs. neuron piramidal, ambele în argint: 1 asemănare, 3 diferențe',
    hud: ['stânga: astrocit', 'dreapta: neuron'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **impregnație argentică**, scoarța cerebrală, celule **negre** cu prelungiri'] },
      { h: 'Corpul celular', d: ['astrocit: !!corp foarte mic!!', 'neuron: **pericarion triunghiular**'] },
      { h: 'Prelungirile', d: ['astrocit: !!foarte multe, scurte, groase!!, bogat ramificate, uneori cu asperități', 'neuron: **dendrite** din vârfuri + **un singur axon** din mijlocul bazei'] },
      { h: 'Așezarea', d: ['astrocit: **în jurul neuronilor piramidali**', 'neuron: **vârful spre suprafața scoarței**'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'as' }, layout: 'script', kick: 'Lama 3 · La OSPE · ' + T3, title: 'Ce spui cu voce tare: astrocitul protoplasmatic',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:20', tx: 'Preparatul este o secțiune prin !!scoarța cerebrală!! (în tematică: creier), colorată prin !!impregnație argentică!! (în tematică: impregnație Golgi), pe care studiez **astrocitul protoplasmatic**, o celulă glială.' },
      { tm: 'Ob. mic', at: '0:20–0:50', tx: 'Celulele gliale se pun în evidență prin **impregnații cu săruri de argint sau aur**; fiind vorba de o impregnație argentică, celulele apar **negre**. Astrocitul protoplasmatic îl caut **în jurul neuronilor piramidali** din scoarța cerebrală.' },
      { tm: 'Ob. mare', at: '0:50–1:40', tx: 'Astrocitul protoplasmatic apare ca o celulă cu un **corp foarte mic**, cu **foarte multe prelungiri scurte, groase și bogat ramificate**, ca o stea de mare; uneori, pe suprafața prelungirilor sunt prezente **asperități**. Se găsește în **substanța cenușie**.' },
      { tm: 'DD', at: '1:40–2:30', tx: 'Îl diferențiez de **neuronul piramidal din scoarța cerebrală, în impregnație argentică** (în tematică: impregnație Golgi). Asemănare: ambele sunt celule negre, cu prelungiri. Diferențe: **corpul** (foarte mic vs. pericarion triunghiular), **prelungirile** (foarte multe, scurte, groase vs. dendrite din vârfuri și un singur axon), **așezarea** (în jurul neuronilor vs. cu vârful spre suprafața scoarței).' },
      { tm: 'Concluzia', at: '2:30–2:40', tx: 'Deci: **astrocit protoplasmatic, scoarța cerebrală, impregnație argentică** (în tematică: impregnație Golgi).' },
    ],
    durs: [8, 12, 18, 18, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'astro', W: 1600, H: 916, marks: [
      { x: 188, y: 498, rx: 60, lab: 'astrocit', lx: 188, ly: 580 },
      { x: 701, y: 539, rx: 55, lab: 'astrocit', lx: 701, ly: 621 },
      { x: 800, y: 455, rx: 55, lab: 'astrocit', lx: 960, ly: 537 },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mic', title: 'Astrocitele pe lamă: steluțe negre pe fond portocaliu',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 2 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Astrocit', d: ['**negru**, mic'] },
      { h: 'Astrocit', d: ['!!multe prelungiri!!'] },
      { h: 'Astrocit', d: ['aspect de **stea de mare**'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'astro2', W: 1600, H: 916, marks: [
      { x: 482, y: 354, rx: 95, lab: 'corp mic + prelungiri scurte, groase', lx: 482, ly: 656 },
      { x: 815, y: 420, rx: 85, lab: 'astrocit protoplasmatic', lx: 990, ly: 520 },
      { x: 585, y: 575, rx: 95, lab: 'astrocit protoplasmatic', lx: 585, ly: 767 },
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
      { x: 571, y: 383, rx: 60, lab: 'asperități', lx: 491, ly: 520 },
      { x: 849, y: 293, rx: 60, lab: 'asperități', lx: 769, ly: 430 },
      { x: 1008, y: 524, rx: 70, lab: 'asperități', lx: 1008, ly: 606 },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mare', title: 'Asperitățile de pe prelungiri',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 2 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Asperități', d: ['!!uneori, pe suprafața prelungirilor!!: asperități'] },
      { h: 'Asperități', d: ['pe suprafața prelungirilor'] },
      { h: 'Asperități', d: ['pe suprafața prelungirilor'] },
    ],
  },
  // ---------------- FINAL ----------------
  {
    scene: 'recap', kick: 'LP 2 · Recapitulare + capcane', title: 'Ce reții din fiecare lamă',
    hud: ['cele 3 lame'], anim: false, spec: 'Cele trei câmpuri desenate, fixe.',
    table: {
      head: ['Lama', 'Ob. mic', 'Ob. mare', 'DD'],
      rows: [
        ['Neuron piramidal · **HE** · scoarța cerebrală', 'meninge + scoarță; identifici celula piramidală', '!!pericarion triunghiular, eozinofil, nucleu rotund!!; vârful spre suprafață', 'neuron piramidal în impregnație argentică (lama 2)'],
        ['Neuron piramidal · **impregnație argentică** · scoarța cerebrală', 'celule **negre**, triunghiulare', 'dendrite din vârfuri + !!un singur axon din mijlocul bazei!!', 'astrocit protoplasmatic (lama 3)'],
        ['Astrocit protoplasmatic · **argentic** · scoarța cerebrală', 'în jurul neuronilor piramidali', '!!corp foarte mic, prelungiri scurte, groase, ramificate!!, uneori asperități', 'neuron piramidal în impregnație argentică (lama 2)'],
      ],
    },
    warn: 'Capcane: **colorația** e punctul eliminatoriu: același neuron piramidal e și în HE, și în impregnație argentică. **Axonul pleacă din mijlocul bazei**, nu din vârf. Astrocitul **protoplasmatic** e în substanța **cenușie**; cel **fibros**, în substanța albă.',
    beatDur: 6,
  },
  {
    scene: 'atlas', sceneOpts: { img: 'conspect', W: 1240, H: 1754, marks: [] },
    kick: 'LP 2 · Conspect pentru caiet', title: 'Ce scrii și ce desenezi în caiet',
    hud: ['conspect · fundal alb'], anim: false, spec: 'Pagina de conspect, fixă: textul sus și cele trei lame desenate simplu, cu legendă numerotată.',
    points: [
      { h: 'Textul (sub 100 de cuvinte)', d: ['îl copiezi sus, pe pagină'] },
      { h: 'Cele trei desene', d: ['!!neuron piramidal HE, neuron piramidal în impregnație, astrocit!!, cu liniile spre numere și legenda alături, ca să le recunoști pe lamă'] },
    ],
    why: 'Pagina se poate printa: PDF-ul cu conspectul e lângă deck, pe site.',
    beatDur: 6,
  },
];

const P = (img, cap) => ({ img, cap });
const INS = {
  heRec: [P('z_scoarta_0', 'Arahnoida pe lamă'), P('z_scoarta_1', 'Pia mater pe lamă'), P('z_scoarta_2', 'Scoarța cerebrală pe lamă'), P('z_hepir_1', 'Celulă piramidală pe lamă')],
  heMare: [P('z_hepir_1', 'Pericarion triunghiular în HE'), P('z_hepir_0', 'Neuroni piramidali în HE'), P('z_golgi_1', 'Dendrite (în argint)'), P('z_golgi_3', 'Axon (în argint)'), P('hepir', 'Vârful spre suprafață')],
  agRec: [P('z_ag1_0', 'Neuron negru pe lamă'), P('z_ag1_1', 'Pericarion triunghiular'), P('z_ag1_2', 'Vârful spre suprafață')],
  agMare: [P('z_golgi_0', 'Pericarion pe lamă'), P('z_golgi_1', 'Dendrita din vârf'), P('z_golgi_2', 'Dendrită din colțul bazei'), P('z_golgi_3', 'Axonul pe lamă')],
  agWhy: [P('z_hepir_1', 'Neuron piramidal în HE'), P('z_ag1_0', 'Neuron piramidal în argint'), P('golgi', 'Prelungirile întregi')],
  asRec: [P('z_astro_0', 'Astrocit negru pe lamă'), P('astro', 'Astrocite pe lamă, la ob. mic'), P('z_astro_1', 'Astrocit pe lamă')],
  asMare: [P('z_astro2_0', 'Corp foarte mic'), P('z_astro2_1', 'Foarte multe prelungiri'), P('z_astro2_2', 'Prelungiri scurte, groase'), P('z_astro3_0', 'Asperități pe lamă')],
};
S.forEach((s) => { if (INS[s.scene]) s.insets = INS[s.scene]; });


// ================= NIVELURILE =================
// Un nivel = o lamă, citită normal, apoi stația ei spusă cu voce tare. Slide-urile se aleg din lista de mai sus, după scenă.
S.forEach((s) => { s.id = s.scene === 'atlas' ? 'at-' + s.sceneOpts.img : s.scene === 'ddPair' ? 'dd-' + s.sceneOpts.a : s.scene === 'script' ? 'script-' + s.sceneOpts.f : s.scene; });
const sl = (...ids) => ids.map((id) => { const s = S.find((x) => x.id === id); if (!s) throw new Error('slide lipsă: ' + id); return s; });
const poza = (id) => ({ scene: 'atlas', sceneOpts: { ...sl(id)[0].sceneOpts, marks: [] } }); // poza reală, fără cercuri, ca la examen
const I = (g, t, la, o = {}) => ({ g, t, la, ...o });
// stația de Histologie: ordinea fișei. Noțiunile sunt cele din slide-urile lamei (ob. mic, ob. mare, DD, script).
const ORDINE = ['organul + colorația', 'ce vezi la ob. mic', 'ce vezi la ob. mare', 'DD: o singură lamă, 1 asemănare + 3 diferențe'];
const statie = (foto, items) => ({ scena: poza(foto), ordine: ORDINE, secunde: 360, abrevieri: 'ob. DD', items });

export const DECK = {
  id: 'histo-lp02', materie: 'histo', materieNume: 'Histologie', modul: 2, scurt: 'LP 2',
  titlu: 'LP 2 · Țesutul nervos: neuronul piramidal și astrocitul',
  final: sl('recap'), // după runda de stații: tabelul cu toate lamele și capcanele
};

export const NIVELE = [
  { id: 'baza', titlu: 'Baza: neuroni, glii, colorații', minute: 6, slides: sl('classif', 'stains', 'ospe', 'at-conspect'), statie: null },
  {
    id: 'piramidal-he', titlu: 'Neuronul piramidal în HE', minute: 13,
    slides: sl('heRec', 'heMare', 'at-scoarta', 'at-hepir', 'dd-he', 'script-he'),
    statie: statie('at-hepir', [
      I('Recunoașterea', 'neuron piramidal, scoarța cerebrală (în tematică: creier), colorație hematoxilină-eozină', 'script-he', { elim: true }),
      I('Ob. mic', 'la ob. mic, la suprafață, meningele: arahnoida', 'heRec'),
      I('Ob. mic', 'la ob. mic, meningele: pia mater', 'heRec'),
      I('Ob. mic', 'la ob. mic, sub meninge: scoarța cerebrală', 'heRec'),
      I('Ob. mic', 'la ob. mic identifici celula piramidală din scoarța cerebrală', 'heRec'),
      I('Ob. mare', 'pericarionul: formă triunghiulară, citoplasmă eozinofilă', 'heMare'),
      I('Ob. mare', 'nucleul neuronului în HE: rotund', 'heMare'),
      I('Ob. mare', 'dendritele: din vârfurile triunghiului, una sau mai multe, bogat ramificate (arbore dendritic)', 'heMare'),
      I('Ob. mare', 'axonul: unul, din mijlocul bazei', 'heMare'),
      I('Ob. mare', 'orientarea celulei: vârful spre suprafața scoarței, baza spre profunzimea ei', 'heMare'),
      I('DD', 'lama de comparat cu neuronul în HE: neuronul piramidal din scoarța cerebrală, în impregnație argentică (în tematică: impregnație Golgi)', 'script-he'),
      I('DD', 'asemănarea HE – impregnație: aceeași celulă, cu pericarion triunghiular, vârful spre suprafață', 'dd-he'),
      I('DD', 'diferența de citoplasmă: HE eozinofilă; în impregnație, neagră', 'dd-he'),
      I('DD', 'diferența de nucleu: HE rotund, vizibil; în impregnație, celula toată neagră', 'dd-he'),
      I('DD', 'diferența de prelungiri: HE necolorate în negru; în impregnație, negre, ca și celula', 'dd-he'),
    ]),
  },
  {
    id: 'piramidal-golgi', titlu: 'Neuronul piramidal în impregnație argentică', minute: 15,
    slides: sl('agRec', 'agMare', 'agWhy', 'at-ag1', 'at-ag2', 'at-golgi', 'dd-ag', 'script-ag'),
    statie: statie('at-golgi', [
      I('Recunoașterea', 'neuron piramidal, scoarța cerebrală (în tematică: creier), impregnație argentică (în tematică: impregnație Golgi)', 'script-ag', { elim: true }),
      I('Ob. mic', 'impregnația argentică colorează atât celula, cât și prelungirile ei, în negru', 'script-ag'),
      I('Ob. mic', 'orientarea: vârful spre suprafața scoarței, baza spre profunzime', 'agRec'),
      I('Ob. mare', 'pericarionul la ob. mare: formă triunghiulară', 'agMare'),
      I('Ob. mare', 'dendrita din vârf: pleacă din vârful îndreptat spre suprafață, bogat ramificată (arbore dendritic)', 'agMare'),
      I('Ob. mare', 'dendrite și din colțurile bazei, bogat ramificate', 'agMare'),
      I('Ob. mare', 'axonul: un singur axon, din mijlocul bazei', 'agMare'),
      I('DD', 'lama de comparat cu neuronul în impregnație: astrocitul protoplasmatic din scoarța cerebrală, în impregnație argentică', 'script-ag'),
      I('DD', 'asemănarea neuron – astrocit: impregnație argentică, celule negre cu prelungiri', 'dd-ag'),
      I('DD', 'diferența de corp celular: neuron, pericarion triunghiular; astrocit, corp foarte mic', 'dd-ag'),
      I('DD', 'diferența de prelungiri: neuron, dendrite din vârfuri și un singur axon; astrocit, foarte multe, scurte, groase, uneori cu asperități', 'dd-ag'),
      I('DD', 'diferența de așezare: neuron, vârful spre suprafața scoarței; astrocit, în jurul neuronilor piramidali', 'dd-ag'),
    ]),
  },
  {
    id: 'astrocit', titlu: 'Astrocitul protoplasmatic', minute: 15,
    slides: sl('asRec', 'asMare', 'gliaWhere', 'at-astro', 'at-astro2', 'at-astro3', 'dd-as', 'script-as'),
    statie: statie('at-astro2', [
      I('Recunoașterea', 'astrocit protoplasmatic, scoarța cerebrală (în tematică: creier), impregnație argentică (în tematică: impregnație Golgi)', 'script-as', { elim: true }),
      I('Ob. mic', 'celulele gliale se pun în evidență prin impregnații cu săruri de argint sau aur', 'script-as'),
      I('Ob. mic', 'impregnație argentică: celulele apar colorate în negru', 'asRec'),
      I('Ob. mic', 'astrocitul protoplasmatic îl cauți în jurul neuronilor piramidali din scoarța cerebrală', 'asRec'),
      I('Ob. mare', 'corpul celular al astrocitului: foarte mic', 'asMare'),
      I('Ob. mare', 'prelungirile astrocitului: foarte multe', 'asMare'),
      I('Ob. mare', 'prelungirile astrocitului: scurte, groase și bogat ramificate', 'asMare'),
      I('Ob. mare', 'aspectul astrocitului: stea de mare', 'asMare'),
      I('Ob. mare', 'uneori, asperități pe suprafața prelungirilor', 'asMare'),
      I('Ob. mare', 'astrocitul protoplasmatic stă în substanța cenușie (cel fibros, în substanța albă)', 'gliaWhere'),
      I('DD', 'lama de comparat cu astrocitul: neuronul piramidal din scoarța cerebrală, în impregnație argentică (în tematică: impregnație Golgi)', 'script-as'),
      I('DD', 'asemănarea astrocit – neuron: impregnație argentică, celule negre cu prelungiri', 'dd-as'),
      I('DD', 'diferența de corp celular: astrocit, corp foarte mic; neuron, pericarion triunghiular', 'dd-as'),
      I('DD', 'diferența de prelungiri: astrocit, foarte multe, scurte, groase; neuron, dendrite din vârfuri și un singur axon', 'dd-as'),
      I('DD', 'diferența de așezare: astrocit, în jurul neuronilor piramidali; neuron, vârful spre suprafața scoarței', 'dd-as'),
    ]),
  },
];
