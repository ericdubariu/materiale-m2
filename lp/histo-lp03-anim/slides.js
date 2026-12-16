// Histo LP 3 · Modulul 2 · sistemul nervos: măduva spinării HE, cerebelul HE, ganglionul vegetativ HE.
// Textul vine din LP 3 oficial (Disciplina de Histologie, UMFST, an II, modulul II, 2026–2027) și din tematica modulului.
// `xtra` = explicație proprie, nu e în LP (chenarul albastru).

export const GLOS = [
  ['LP', 'lucrarea practică'], ['HE', 'colorația hematoxilină-eozină'], ['OSPE', 'examen practic structurat pe stații'],
  ['DD', 'diagnostic diferențial'], ['SNC', 'sistemul nervos central'], ['SNP', 'sistemul nervos periferic'],
  ['EN', 'termenul în engleză'], ['LA', 'termenul în latină'], ['ob.', 'obiectivul'], ['p', 'puncte'], ['PDF', 'fișier de document, pentru printat'], ['M2', 'Modulul 2'],
];
export const TERMS = [
  ['ependim', 'celule ependimare', 'celule gliale care căptușesc canalul ependimar'],
  ['multipolar', 'neuron multipolar', 'neuron cu multe prelungiri'],
  ['hipercrom', 'hipercrom', 'colorat închis (multă cromatină)'],
  ['hipocrom', 'hipocrom', 'colorat palid'],
  ['veziculos', 'nucleu veziculos', 'nucleu clar, cu cromatina fină, ca o veziculă'],
  ['eozinofil', 'eozinofil', 'ia eozina (roz)'],
  ['pseudoepitel', 'dispoziție pseudoepitelială', 'celule lipite ca un epiteliu, dar fără membrană bazală'],
  ['microvilozit', 'microvilozități', 'mici prelungiri ale membranei de la polul apical'],
  ['mielin', 'teaca de mielină', 'învelișul gras din jurul axonului, făcut de o celulă glială'],
  ['filamentul axial', 'filament axial', 'axonul văzut în secțiune transversală'],
  ['amielinic', 'fibre amielinice', 'fibre nervoase fără teacă de mielină'],
  ['Purkinje', 'celulele Purkinje', 'neuronii mari, în formă de pară, din scoarța cerebelului'],
  ['comisur', 'comisura cenușie', 'puntea de substanță cenușie care unește cele două jumătăți ale H-ului'],
  ['satelit', 'celule satelite', 'celule gliale ale SNP, așezate în jurul neuronilor din ganglioni'],
  ['lipofuscin', 'lipofuscină', 'pigment brun de uzură, din citoplasma neuronilor'],
  ['meninge', 'meninge', 'învelișurile sistemului nervos central'],
  ['impregnați', 'impregnație argentică', 'metodă cu săruri de argint care colorează fibrele nervoase în negru'],
];

const T1 = 'HE · măduva spinării', T2 = 'HE · cerebel', T3 = 'HE · ganglion vegetativ';

export const SLIDES = [
  {
    deckName: 'Histologie · LP 3 · Sistemul nervos',
    scene: 'cover', kick: 'Histologie · LP 3 · Modulul 2 · OSPE', title: 'Sistemul nervos: măduva, cerebelul și ganglionul vegetativ',
    hud: ['LP 3', '3 lame · toate HE'], anim: false, spec: 'Coperta fixă: cele trei câmpuri desenate (secțiune prin măduvă, lamelă de cerebel, ganglion); câmpul punctului se încercuiește.',
    points: [
      { h: 'Măduva spinării · HE', d: ['secțiune transversală: !!cenușia în formă de H, în interior!!, canalul ependimar în centru'] },
      { h: 'Cerebelul · HE', d: ['invers: !!cenușia la exterior, în 3 straturi!!, albă în interior'] },
      { h: 'Ganglionul vegetativ · HE', d: ['SNP: neuroni mici, dezordonați, fiecare cu !!celule satelite!! în jur'] },
    ],
    xtra: 'Lista vine din tematica oficială a Modulului 2 (3 lame la LP 3). Toate trei sunt colorate HE, deci colorația nu te ajută să le deosebești: te ajută arhitectura de la ob. mic.',
    beatDur: 6,
  },
  {
    scene: 'cnsMap', kick: 'LP 3 · Noțiuni de bază', title: 'Unde e substanța cenușie: în interior la măduvă, la exterior la cerebel',
    hud: ['animație · 3 pași'], anim: true,
    spec: 'Punctul 1: secțiunea transversală prin măduvă se construiește din centru spre margine: canalul ependimar (cerc mic albastru) apare în centru, cenușia în formă de H crește din jurul lui (violet închis), apoi substanța albă (violet foarte pal) se umple în jur până la margine, iar meningele se trasează la final ca un contur. Punctul 2: în dreapta, o lamelă de cerebel se construiește invers: întâi axul alb central (roz fibrilar), apoi straturile cenușii se așază în jur, la exterior: granular (albastru închis) lângă albă, rândul celulelor Purkinje, stratul molecular (roz pal) la suprafață; cele două desene rămân față în față și „cenușiu” se aprinde pe amândouă. Punctul 3: jos apare ganglionul (SNP): capsula, apoi neuronii dezordonați înăuntru. Totul se oprește pe cadrul final.',
    points: [
      { h: 'Măduva spinării', d: ['substanța cenușie !!în interior, în formă de H!!, în jurul **canalului ependimar**', 'substanța albă la exterior, acoperită de meninge'] },
      { h: 'Cerebelul', d: ['invers: substanța cenușie !!la exterior!! (**scoarța cerebeloasă**, 3 straturi)', 'substanța albă în interior (**arborele vieții**)'] },
      { h: 'Sistemul nervos periferic', d: ['= **ganglioni nervoși** (spinali și vegetativi) + **nervi periferici** (expansiuni ale neuronilor motori sau senzitivi)'] },
    ],
    why: 'Substanța **cenușie** = neuroni + celule gliale + o masă eozinofilă fibrilară din prelungirile celulelor nervoase. Substanța **albă** = fibre nervoase (la măduvă: !!fibre mielinice!!).',
    xtra: 'EN: spinal cord, cerebellum, autonomic ganglion · LA: medulla spinalis, cerebellum, ganglion autonomicum. Fibrele mielinice dau culoarea „albă” pe creierul proaspăt (manual).',
    beatDur: 8,
  },
  {
    scene: 'ospe', kick: 'LP 3 · Formatul OSPE', title: 'Fișa de la Histologie: 1 p + 6 p + 2 p, în ordinea asta',
    hud: ['Stația = 7 minute'], anim: false, spec: 'Cronometrul de 7 minute, fix: segmentul punctului se aprinde.',
    points: [
      { h: 'Recunoașterea · 1 p, eliminatoriu', d: ['!!organul + colorația!!: „măduva spinării, secțiune transversală, HE”'] },
      { h: 'Descrierea · max 6 p', d: ['**ob. mic** (unde e cenușia, unde e albă, straturile), apoi **ob. mare** (celulele)'] },
      { h: 'DD · 2 p', d: ['**o singură lamă**: lama + colorația + organul (0,5 p) și **3 trăsături × 0,5 p**'] },
    ],
    why: 'La LP 3 toate lamele sunt HE, deci punctul eliminatoriu îl iei pe **organ**: îl recunoști după unde stă substanța cenușie (în interior, la exterior) sau după capsula ganglionului.',
    xtra: 'Fișa e cea oficială a disciplinei (Histologie, „O.S.P.E. – Fișa de evaluare”); pentru Modulul 2 nu a apărut altă fișă pe Teams sau pe grupuri.',
    beatDur: 6,
  },
  // ---------------- LAMA 1 · MĂDUVA SPINĂRII ----------------
  {
    scene: 'mdLow', kick: 'Lama 1 · ' + T1, title: 'La ob. mic: H-ul cenușiu în centru, substanța albă în jur',
    hud: ['Lama 1 din 3', '<b>HE</b> · secțiune transversală'], anim: false, spec: 'Secțiune transversală prin măduvă, fixă: canal ependimar central, cenușia în H (coarnele posterioare sus, înguste; coarnele anterioare jos, late, cu neuroni mari), substanța albă palidă în jur, meningele ca margine; structura punctului se încercuiește.',
    points: [
      { h: 'Canalul ependimar', d: ['!!situat central!!'] },
      { h: 'Substanța cenușie', d: ['înconjoară canalul, !!în forma literei H!!'] },
      { h: 'Coarnele cenușii', d: ['**anterioare**: neuroni multipolari de **talie mare**', '**posterioare**: neuroni mai mici'] },
      { h: 'Substanța albă', d: ['!!la exterior!!, acoperită de **meninge**'] },
    ],
    xtra: 'Coarnele anterioare sunt mai late decât cele posterioare (manual); după ele îți orientezi secțiunea. EN: central canal, grey matter, white matter, anterior / posterior horn.',
    beatDur: 6.5,
  },
  {
    scene: 'mdGray', kick: 'Lama 1 · Ob. mic · Substanța cenușie · ' + T1, title: 'În cenușie: neuroni mari, mulți nuclei mici și o masă roz fibrilară',
    hud: ['<b>HE</b> · substanța cenușie'], anim: false, spec: 'Câmp fix din cornul anterior: 5 neuroni multipolari mari, violeți, stelați; zeci de nuclei mici, închiși; fond violet-roz cu fibrile fine; structura punctului se încercuiește.',
    points: [
      { h: 'Neuronii multipolari', d: ['de **talie mare** în coarnele anterioare, mai mici în cele posterioare'] },
      { h: 'Nucleii mici, hipercromi', d: ['numeroși: !!celule gliale + neuroni de talie mică (neuroni de asociație)!!'] },
      { h: 'Masa eozinofilă fibrilară', d: ['printre celule: o masă eozinofilă cu aspect fibrilar, din !!prelungirile celulelor nervoase!!'] },
    ],
    xtra: 'Masa fibrilară dintre celule se numește neuropil (manual). EN: neuropil, interneurons.',
    beatDur: 6.5,
  },
  {
    scene: 'mdNeuron', kick: 'Lama 1 · Ob. mare · Neuronul din cornul anterior · ' + T1, title: 'Neuronul multipolar: mare, stelat, cu nucleu veziculos și nucleol',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Un neuron multipolar mare, fix: corp violet-roz, 6 prelungiri groase care se subțiază, nucleu rotund, central, clar, cu nucleol închis; nuclei gliali mici în jur; structura punctului se încercuiește.',
    points: [
      { h: 'Celula', d: ['!!mare, stelată!!'] },
      { h: 'Citoplasma', d: ['**bogată, eozinofilă**'] },
      { h: 'Nucleul', d: ['!!rotund, central, veziculos și bine nucleolat!!'] },
      { h: 'De ce e stelată', d: ['forma stelată e dată de **numărul mare de prelungiri** care pornesc din celulă'] },
    ],
    xtra: 'În citoplasma neuronilor mari se văd uneori granule bazofile (corpii Nissl, manual). EN: motor neuron · LA: neuron multipolare.',
    beatDur: 7,
  },
  {
    scene: 'mdEpend', kick: 'Lama 1 · Ob. mare · Canalul ependimar · ' + T1, title: 'Canalul ependimar: un rând de celule ependimare, fără membrană bazală',
    hud: ['<b>HE</b> · comisura cenușie'], anim: false, spec: 'Canalul ependimar în comisura cenușie, fix: lumen alb, ovalar; un singur rând de celule înalte, prismatice, lipite, cu nucleii ovalari, închiși, spre exterior (spre cenușie); microvilozități fine spre lumen; structura punctului se încercuiește.',
    points: [
      { h: 'Unde e', d: ['în **comisura cenușie**'] },
      { h: 'Celulele ependimare', d: ['un rând de **celule gliale cilindrice**: înalte, prismatice', '!!dispoziție pseudoepitelială!!: strâns unite, !!fără membrană bazală!!'] },
      { h: 'Nucleul', d: ['**ovalar**, cu cromatina grunjoasă, situat !!înspre substanța cenușie!!'] },
      { h: 'Polul apical', d: ['spre lumen: **microvilozități**'] },
    ],
    xtra: 'Canalul ependimar continuă ventriculii cerebrali și conține lichid cefalorahidian (manual). EN: ependymal cells · LA: canalis centralis, ependyma.',
    beatDur: 7,
  },
  {
    scene: 'mdWhite', kick: 'Lama 1 · Ob. mare · Substanța albă · ' + T1, title: 'Substanța albă: fibre mielinice, ca niște inele goale cu punct roz în centru',
    hud: ['<b>HE</b> · substanța albă'], anim: false, spec: 'Câmp fix de fibre mielinice în secțiune transversală: inele albe (teaca de mielină) cu un punct roz în centru (axonul), delimitate de o lamă subțire violetă; câțiva nuclei hipercromi lipiți de inele; structura punctului se încercuiește.',
    points: [
      { h: 'Filamentul axial', d: ['axonul: prelungire neuronală, ca un !!punct central eozinofil!!'] },
      { h: 'Teaca de mielină', d: ['!!spațiu inelar, incolor!!, în jurul axonului'] },
      { h: 'Celulele gliale', d: ['**lamă subțire circulară de citoplasmă** + un **nucleu hipercrom** (oligodendrocit)'] },
    ],
    xtra: 'EN: myelinated nerve fibres, oligodendrocyte · LA: neurofibra myelinata.',
    beatDur: 6.5,
  },
  {
    scene: 'mdWhy', kick: 'Lama 1 · De ce arată așa?', title: 'De ce mielina apare ca un inel gol',
    hud: ['animație · 3 pași'], anim: true,
    spec: 'O fibră mielinică în secțiune transversală, în centrul scenei, fixă ca poziție. Punctul 1: axonul (punct roz) apare în centru. Punctul 2: o prelungire a celulei gliale (violet), al cărei corp cu nucleul hipercrom stă lipit de fibră, sus-dreapta, și se înfășoară în spirală în jurul axonului, 5 ture, în sens antiorar, formând un inel gros gri-gălbui (mielina), apoi inelul se golește treptat de la gri la alb (lipidele se dizolvă la prelucrare); se oprește cu inelul alb. Punctul 3: rămâne la exterior lama subțire, circulară, de citoplasmă glială + nucleul hipercrom lipit de ea, care se încercuiesc.',
    points: [
      { h: 'Axonul', d: ['rămâne în centru: **punctul eozinofil**'] },
      { h: 'Teaca de mielină', d: ['pe lamă: !!spațiul inelar, incolor!!'] },
      { h: 'Celula glială', d: ['la exterior: lama subțire de citoplasmă + **nucleul hipercrom**'] },
    ],
    xtra: 'De ce e goală (manual): mielina e făcută din membranele celulei gliale înfășurate de multe ori în jurul axonului, adică mai ales din lipide. Alcoolul și xilenul din prelucrarea preparatului dizolvă lipidele, iar în HE rămâne un inel incolor.',
    beatDur: 8,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'md', b: 'cb', l: 'măduva spinării HE (lama ta)', r: 'cerebel HE (lama 2)' }, kick: 'Lama 1 · Diagnostic diferențial', title: 'Măduva vs. cerebel: 1 asemănare, 3 diferențe',
    hud: ['stânga: măduva', 'dreapta: cerebel'], anim: false, spec: 'Două câmpuri fixe față în față (secțiunea prin măduvă, lamela de cerebel); ambele câmpuri se încercuiesc la fiecare punct.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **SNC, colorație HE**, cu substanță cenușie + substanță albă'] },
      { h: 'Unde e cenușia', d: ['măduva: !!în interior, în formă de H!!', 'cerebel: **la exterior** (scoarța), albă în interior'] },
      { h: 'Organizarea cenușiei', d: ['măduva: **coarne** anterioare și posterioare + **canal ependimar** central', 'cerebel: **3 straturi** (molecular, Purkinje, granular)'] },
      { h: 'Neuronii mari', d: ['măduva: **multipolari, stelați**, în coarnele anterioare', 'cerebel: !!celule Purkinje, în formă de pară, într-un singur rând!!'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'md' }, layout: 'script', kick: 'Lama 1 · La OSPE · ' + T1, title: 'Ce spui cu voce tare: măduva spinării',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:15', tx: 'Preparatul este o secțiune transversală prin !!măduva spinării!!, colorată !!hematoxilină-eozină!!.' },
      { tm: 'Ob. mic', at: '0:15–1:00', tx: 'Central se află **canalul ependimar**, înconjurat de **substanța cenușie în forma literei H**. În substanța cenușie observ **neuroni multipolari de talie mare în coarnele anterioare** și mai mici în cele posterioare, numeroși **nuclei mici, hipercromi**, ai celulelor gliale și ai neuronilor de asociație, iar printre ei o **masă eozinofilă fibrilară**, din prelungirile celulelor nervoase. La exterior se află **substanța albă**, acoperită de meninge.' },
      { tm: 'Ob. mare', at: '1:00–2:00', tx: 'Neuronii din coarnele anterioare sunt **celule mari, stelate**, cu **citoplasmă bogată, eozinofilă** și **nucleu rotund, central, veziculos, bine nucleolat**. În comisura cenușie, **canalul ependimar** e delimitat de un rând de **celule ependimare** înalte, prismatice, cu **dispoziție pseudoepitelială**, fără membrană bazală, cu nucleul ovalar, **cu cromatina grunjoasă**, spre substanța cenușie și **microvilozități** la polul apical. În substanța albă văd **fibre mielinice**: **filamentul axial** ca punct central eozinofil, **teaca de mielină** ca spațiu inelar incolor și **celulele gliale**, cu o lamă subțire, circulară, de citoplasmă și un **nucleu hipercrom**.' },
      { tm: 'DD', at: '2:00–2:40', tx: 'O diferențiez de **cerebel, colorat HE**. Asemănare: ambele au substanță cenușie și albă. Diferențe: **poziția cenușiei** (în interior, în H vs. la exterior), **organizarea** (coarne și canal ependimar vs. trei straturi), **neuronii mari** (multipolari stelați vs. celule Purkinje în formă de pară).' },
      { tm: 'Concluzia', at: '2:40–2:50', tx: 'Deci: **măduva spinării, secțiune transversală, colorație HE**.' },
    ],
    durs: [6, 18, 24, 16, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'md1', W: 1040, H: 652, marks: [
      { x: 532, y: 326, rx: 24, lab: 'canal ependimar', ly: 290, lx: 430 },
      { x: 640, y: 350, rx: 55, lab: 'substanța cenușie', ly: 430 },
      { x: 770, y: 460, rx: 45, lab: 'substanța albă', ly: 530 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mic · HE', title: 'Toată secțiunea prin măduvă: canalul, substanța cenușie și substanța albă',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 3 oficial, sursa: histologyguide.com), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Canal ependimar', d: ['!!situat central!!'] },
      { h: 'Substanța cenușie', d: ['mai închisă, în jurul canalului, **în H**'] },
      { h: 'Substanța albă', d: ['palidă, !!la exterior!!, spre meninge'] },
    ],
    xtra: 'Pe poza asta se văd și oasele vertebrei din jur (sus și pe laterale). Contururile H-ului nu sunt la fel de clare ca în desen: îl recunoști după culoarea mai închisă.',
  },
  {
    scene: 'atlas', sceneOpts: { img: 'md3', W: 1600, H: 916, marks: [
      { x: 395, y: 492, rx: 85, ry: 58, lab: 'canal ependimar', ly: 590 },
      { x: 1169, y: 120, rx: 45, lab: 'neuron multipolar', ly: 190 },
      { x: 1014, y: 128, rx: 42, lab: 'neuron multipolar', ly: 50 },
      { x: 1109, y: 577, rx: 45, lab: 'neuron multipolar', ly: 650 },
      { x: 1403, y: 612, rx: 42, lab: 'neuron multipolar', ly: 690 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mic · HE', title: 'Comisura cu canalul ependimar și neuronii mari din coarnele anterioare',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 3 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Canal ependimar', d: ['în **comisura cenușie**, cu marginea albastră (celulele ependimare)'] },
      { h: 'Neuron multipolar', d: ['!!de talie mare!!'] },
      { h: 'Neuron multipolar', d: ['stelat, cu prelungiri'] },
      { h: 'Neuron multipolar', d: ['în cornul anterior'] },
      { h: 'Neuron multipolar', d: ['citoplasmă eozinofilă'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'md4', W: 1600, H: 916, marks: [
      { x: 650, y: 713, rx: 178, ry: 108, lab: 'canal ependimar', ly: 860 },
      { x: 482, y: 707, rx: 34, ry: 60, lab: 'celule ependimare (un rând)', ly: 600, lx: 300 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mare · HE', title: 'Canalul ependimar: un singur rând de celule înalte, albastre',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 3 oficial), fixă, cu 2 cercuri aprinse pe rând.',
    points: [
      { h: 'Canal ependimar', d: ['lumen ovalar, gol'] },
      { h: 'Celule ependimare', d: ['!!un rând!! de celule înalte, prismatice, **strâns unite**', 'nucleii ovalari, spre substanța cenușie'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'md5', W: 1600, H: 916, marks: [
      { x: 1229, y: 266, rx: 62, lab: 'neuron multipolar mare', ly: 360 },
      { x: 938, y: 550, rx: 55, lab: 'neuron multipolar mare', ly: 640 },
      { x: 619, y: 764, rx: 55, lab: 'neuron multipolar mare', ly: 850 },
      { x: 828, y: 173, rx: 18, lab: 'nucleu mic, hipercrom', ly: 230, lx: 700 },
      { x: 744, y: 106, rx: 18, lab: 'nucleu mic, hipercrom', ly: 50 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mare · HE', title: 'Neuronii mari, stelați, printre nucleii mici ai gliei',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 3 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Neuron multipolar', d: ['!!mare, stelat!!'] },
      { h: 'Neuron multipolar', d: ['nucleu **rotund, central, veziculos**, cu nucleol'] },
      { h: 'Neuron multipolar', d: ['citoplasmă **bogată, eozinofilă**'] },
      { h: 'Nucleu mic, hipercrom', d: ['!!celulă glială sau neuron de asociație!!'] },
      { h: 'Nucleu mic, hipercrom', d: ['mulți, printre neuroni'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'md6', W: 1040, H: 584, marks: [
      { x: 137, y: 357, rx: 20, lab: 'nucleul celulei gliale (oligodendrocit)', ly: 310, lx: 300 },
      { x: 226, y: 455, rx: 11, lab: 'filament axial (axon)', ly: 420, lx: 400 },
      { x: 270, y: 340, rx: 26, lab: 'teaca de mielină (spațiu incolor)', ly: 270, lx: 420 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mare · HE', title: 'Fibrele mielinice din substanța albă, pe lamă',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 3 oficial, sursa: histologyguide.com), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Celula glială', d: ['**nucleu hipercrom**'] },
      { h: 'Filament axial', d: ['!!punct central eozinofil!!'] },
      { h: 'Teaca de mielină', d: ['!!spațiu inelar, incolor!!'] },
    ],
  },
  // ---------------- LAMA 2 · CEREBELUL ----------------
  {
    scene: 'cbLow', kick: 'Lama 2 · ' + T2, title: 'La ob. mic: scoarța cenușie afară, în 3 straturi, albă înăuntru',
    hud: ['Lama 2 din 3', '<b>HE</b> · ob. mic'], anim: false, spec: 'Lamele de cerebel, fixe: ax alb roz fibrilar în interior, strat granular albastru închis în jur, rândul de celule Purkinje, strat molecular roz pal la suprafață, meningele în șanțurile dintre lamele; structura punctului se încercuiește.',
    points: [
      { h: 'Substanța cenușie', d: ['!!la exterior!!: **scoarța cerebeloasă**'] },
      { h: 'Substanța albă', d: ['în interior: **arborele vieții**'] },
      { h: 'Cele 3 straturi ale scoarței', d: ['**stratul molecular**, la suprafață', '**stratul celulelor Purkinje**', '!!stratul granular!!, adiacent substanței albe'] },
      { h: 'Meningele', d: ['acoperă suprafața scoarței'] },
    ],
    xtra: 'Pe lamă, stratul granular e banda albastru-închis (mulți nuclei); stratul molecular, banda roz palidă de deasupra. EN: cerebellar cortex, molecular / Purkinje / granular layer · LA: cortex cerebelli, arbor vitae.',
    beatDur: 6.5,
  },
  {
    scene: 'cbLayers', kick: 'Lama 2 · Ob. mare · Straturile · ' + T2, title: 'Stratul molecular: fibrilar, sărac în celule; stratul granular: cel mai gros, plin de nuclei',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Bandă fixă, de sus în jos: meninge; strat molecular roz pal, fibrilar, cu câteva celule stelate mici; rândul de celule Purkinje; strat granular gros, cu sute de nuclei mici, închiși; substanța albă roz, fibrilară, jos; stratul punctului se încercuiește.',
    points: [
      { h: 'Stratul molecular', d: ['imediat sub meninge, !!aspect fibrilar!!', 'alcătuit preponderent din **prelungirile citoplasmatice** ale neuronilor din straturile subiacente'] },
      { h: 'Celulele stratului molecular', d: ['**puține, stelate**: unele mici, superficiale, altele mai mari, profunde'] },
      { h: 'Stratul granular', d: ['adiacent substanței albe, !!cel mai gros și cel mai bogat în neuroni de talie mică!!', 'vezi doar **nucleii** neuronilor și ai celulelor gliale'] },
      { h: 'Substanța albă', d: ['sub scoarță, ca un **ax central, fibrilar**', 'fibre nervoase **mielinice și amielinice**'] },
    ],
    xtra: 'Neuronii mici din stratul granular se numesc celule granulare (manual). Substanța albă e arătată în LP și în impregnație argentică, unde fibrele apar negre.',
    beatDur: 7,
  },
  {
    scene: 'cbPurk', kick: 'Lama 2 · Ob. mare · Celula Purkinje · ' + T2, title: 'Celula Purkinje: pară cu dendritele în sus și axonul în jos',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'O celulă Purkinje mare, fixă, între stratul molecular (sus, roz pal) și cel granular (jos, nuclei albaștri): corp în formă de pară cu porțiunea bombată jos, nucleu mare, palid, central, în porțiunea bombată; din vârf 2 dendrite groase urcă și se ramifică bogat; din bază, axonul coboară spre albă; structura punctului se încercuiește.',
    points: [
      { h: 'Stratul celulelor Purkinje', d: ['**stratul intermediar**: !!un singur rând de neuroni în formă de pară!!', 'cu baza spre stratul granular'] },
      { h: 'Dendritele', d: ['din **vârful** fiecărei celule: !!1–3 prelungiri dendritice groase!!, care se ramifică bogat în stratul molecular'] },
      { h: 'Axonul', d: ['pornește din **baza** celulei, cu traiect **descendent spre substanța albă**'] },
      { h: 'Citoplasma și nucleul', d: ['citoplasmă **eozinofilă**; nucleu **mare, hipocrom, central**, în porțiunea mai bombată'] },
    ],
    xtra: 'EN: Purkinje cell · LA: neuron piriforme (celula piriformă). Pe secțiunea HE vezi de obicei doar începutul dendritelor; arborele dendritic întreg se vede pe impregnații.',
    beatDur: 7,
  },
  {
    scene: 'cbWhy', kick: 'Lama 2 · De ce arată așa?', title: 'De ce stratul molecular e fibrilar și sărac în celule',
    hud: ['animație · 3 pași'], anim: true,
    spec: 'Bandă de scoarță cerebeloasă, fixă: molecular sus (roz pal), Purkinje la mijloc, granular jos (nuclei albaștri), albă dedesubt. Punctul 1: corpurile celulelor Purkinje apar în rândul lor, unul lângă altul. Punctul 2: din vârful fiecăreia, 1–3 dendrite groase cresc în sus și se ramifică bogat, până aproape de suprafață, umplând stratul molecular cu fibrile; se opresc acolo. Punctul 3: din baza fiecăreia, axonul coboară drept prin stratul granular până în substanța albă și se oprește; fibrele din albă se aprind.',
    points: [
      { h: 'Celulele Purkinje', d: ['**un singur rând**, între stratul molecular și cel granular'] },
      { h: 'Dendritele urcă', d: ['se ramifică bogat în stratul molecular; împreună cu celelalte prelungiri ale neuronilor din straturile subiacente, îi dau !!aspect fibrilar!!'] },
      { h: 'Axonii coboară', d: ['**descendent, spre substanța albă**'] },
    ],
    xtra: 'Și axonii celulelor granulare urcă în stratul molecular (fibrele paralele, manual); de aceea stratul e format aproape numai din prelungiri.',
    beatDur: 8,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'cb', b: 'md', l: 'cerebel HE (lama ta)', r: 'măduva spinării HE (lama 1)' }, kick: 'Lama 2 · Diagnostic diferențial', title: 'Cerebel vs. măduva: 1 asemănare, 3 diferențe',
    hud: ['stânga: cerebel', 'dreapta: măduva'], anim: false, spec: 'Două câmpuri fixe față în față (lamela de cerebel, secțiunea prin măduvă); ambele câmpuri se încercuiesc la fiecare punct.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **SNC, colorație HE**, cu substanță cenușie + substanță albă'] },
      { h: 'Unde e cenușia', d: ['cerebel: !!la exterior (scoarța)!!, albă în interior', 'măduva: **în interior, în formă de H**'] },
      { h: 'Organizarea cenușiei', d: ['cerebel: **3 straturi** (molecular, Purkinje, granular)', 'măduva: **coarne** + canal ependimar central'] },
      { h: 'Neuronii mari', d: ['cerebel: !!celule Purkinje, în pară, într-un singur rând!!', 'măduva: **multipolari, stelați**, în coarnele anterioare'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'cb' }, layout: 'script', kick: 'Lama 2 · La OSPE · ' + T2, title: 'Ce spui cu voce tare: cerebelul',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:15', tx: 'Preparatul este o secțiune prin !!cerebel!!, colorată !!hematoxilină-eozină!!.' },
      { tm: 'Ob. mic', at: '0:15–0:55', tx: 'Observ **substanța cenușie la exterior**, adică scoarța cerebeloasă, și **substanța albă în interior**, arborele vieții. În scoarță recunosc **cele trei straturi**: **stratul molecular** la suprafață, **stratul celulelor Purkinje** și **stratul granular**, adiacent substanței albe.' },
      { tm: 'Ob. mare', at: '0:55–2:00', tx: '**Stratul molecular**, imediat sub meninge, are **aspect fibrilar**, fiind format mai ales din prelungirile neuronilor din straturile subiacente, cu puține celule stelate. **Stratul celulelor Purkinje** e format dintr-un **singur rând de neuroni în formă de pară**, cu baza spre stratul granular; din vârf pleacă **1–3 dendrite groase**, care se ramifică în stratul molecular, iar **axonul** pornește din bază, descendent, spre substanța albă; au citoplasmă eozinofilă și **nucleu mare, hipocrom, central**. **Stratul granular** e **cel mai gros**, cel mai bogat în neuroni mici, din care vezi doar nucleii. **Substanța albă** e un ax central, fibrilar, din fibre mielinice și amielinice.' },
      { tm: 'DD', at: '2:00–2:40', tx: 'Îl diferențiez de **măduva spinării, colorată HE**. Asemănare: ambele au substanță cenușie și albă. Diferențe: **poziția cenușiei** (la exterior vs. în interior, în H), **organizarea** (trei straturi vs. coarne și canal ependimar), **neuronii mari** (celule Purkinje în formă de pară vs. neuroni multipolari stelați).' },
      { tm: 'Concluzia', at: '2:40–2:50', tx: 'Deci: **cerebel, colorație HE**.' },
    ],
    durs: [6, 14, 28, 16, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'cb1', W: 1390, H: 916, marks: [
      { x: 1147, y: 159, rx: 45, lab: 'meninge', ly: 240 },
      { x: 820, y: 330, rx: 65, lab: 'strat molecular', ly: 430 },
      { x: 651, y: 607, rx: 24, lab: 'celulă Purkinje', ly: 560, lx: 760 },
      { x: 575, y: 692, rx: 55, lab: 'strat granular', ly: 785 },
      { x: 396, y: 467, rx: 34, ry: 90, lab: 'substanța albă', ly: 590 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mic · HE', title: 'Lamelele cerebelului: albă în ax, granular, Purkinje, molecular',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 3 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Meninge', d: ['la suprafață, între lamele'] },
      { h: 'Strat molecular', d: ['roz pal, **puțini nuclei**'] },
      { h: 'Celulă Purkinje', d: ['!!la granița molecular–granular!!'] },
      { h: 'Strat granular', d: ['banda **albastru-închis**'] },
      { h: 'Substanța albă', d: ['!!în interior!!, axul roz din mijlocul lamelei'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'cb3', W: 1600, H: 916, marks: [
      { x: 440, y: 590, rx: 22, lab: 'celulă stelată (strat molecular)', ly: 650 },
      { x: 733, y: 500, rx: 24, lab: 'celulă stelată (strat molecular)', ly: 440 },
      { x: 992, y: 270, rx: 38, lab: 'celulă Purkinje', ly: 200 },
      { x: 1101, y: 576, rx: 38, lab: 'celulă Purkinje', ly: 500, lx: 1230 },
      { x: 1183, y: 670, rx: 42, lab: 'celulă Purkinje', ly: 750 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mare · HE', title: 'Stratul molecular și rândul de celule Purkinje',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 3 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Celulă stelată', d: ['puține, în stratul **fibrilar**'] },
      { h: 'Celulă stelată', d: ['mai mare, mai profundă'] },
      { h: 'Celulă Purkinje', d: ['!!în formă de pară!!'] },
      { h: 'Celulă Purkinje', d: ['dendrita urcă în stratul molecular'] },
      { h: 'Celulă Purkinje', d: ['**nucleu mare, hipocrom**'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'cb4', W: 1600, H: 916, marks: [
      { x: 235, y: 407, rx: 40, lab: 'celulă Purkinje', ly: 330 },
      { x: 337, y: 710, rx: 42, lab: 'celulă Purkinje', ly: 800 },
      { x: 1300, y: 740, rx: 70, lab: 'strat granular', ly: 850 },
      { x: 1459, y: 70, rx: 45, lab: 'substanța albă', ly: 150 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mare · HE', title: 'Purkinje, stratul granular și începutul substanței albe',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 3 oficial), fixă, cu 4 cercuri aprinse pe rând.',
    points: [
      { h: 'Celulă Purkinje', d: ['din **vârf**: dendrite groase'] },
      { h: 'Celulă Purkinje', d: ['cu **baza** spre stratul granular'] },
      { h: 'Strat granular', d: ['!!doar nuclei!! de neuroni mici și de celule gliale'] },
      { h: 'Substanța albă', d: ['sub stratul granular'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'cb5', W: 1600, H: 916, marks: [
      { x: 1480, y: 280, rx: 80, lab: 'substanța albă: fibre negre', ly: 390 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Impregnație argentică', title: 'Substanța albă în impregnație argentică: ax central de fibre',
    hud: ['poză reală · argint'], anim: false, spec: 'Poza reală (LP 3 oficial), fixă, cu 1 cerc.',
    points: [
      { h: 'Substanța albă', d: ['sub scoarța cerebeloasă: **ax central**, aspect fibrilar, din !!fibre mielinice și amielinice!!'] },
    ],
    xtra: 'Poza e în impregnație argentică, nu în HE: în LP apare ca să vezi fibrele albei. La OSPE lama de cerebel e HE.',
  },
  // ---------------- LAMA 3 · GANGLIONUL VEGETATIV ----------------
  {
    scene: 'gvLow', kick: 'Lama 3 · ' + T3, title: 'La ob. mic: o capsulă subțire, neuroni dezordonați înăuntru',
    hud: ['Lama 3 din 3', '<b>HE</b> · ob. mic'], anim: false, spec: 'Ganglion ovalar, fix: capsulă conjunctivă subțire, roz, la periferie; 12 neuroni rotund-stelați, violet-roz, împrăștiați fără ordine, fiecare cu un inel subțire; printre ei filamente roz ondulate; structura punctului se încercuiește.',
    points: [
      { h: 'Capsula', d: ['o **capsulă conjunctivă subțire**, la periferie'] },
      { h: 'Neuronii', d: ['!!dispuși dezordonat în întreg ganglionul!!', 'fiecare înconjurat de o **capsulă subțire proprie**'] },
      { h: 'Fibrele', d: ['printre neuroni: !!fibre nervoase amielinice!!'] },
    ],
    xtra: 'EN: autonomic (sympathetic / parasympathetic) ganglion · LA: ganglion autonomicum. Ganglionii vegetativi țin de sistemul nervos vegetativ (manual).',
    beatDur: 6.5,
  },
  {
    scene: 'gvHigh', kick: 'Lama 3 · Ob. mare · ' + T3, title: 'Neuroni mici, cu nucleul excentric, înconjurați de celule satelite',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Câmp fix la ob. mare: 3 neuroni multipolari mici, roz-violet, cu nucleul rotund, excentric (unul cu 2 nuclei), granule brune de lipofuscină; în jurul fiecăruia un rând incomplet de nuclei mici, ovalari (celule satelite) și o capsulă fibroasă subțire; printre ei filamente roz fine, dezordonate; structura punctului se încercuiește.',
    points: [
      { h: 'Neuronii', d: ['**formă stelată**, prin numeroasele prelungiri (**neuroni multipolari**), de !!talie mică!!'] },
      { h: 'Nucleii', d: ['!!1–2 nuclei, situați excentric!! în celulă'] },
      { h: 'Celulele satelite', d: ['fiecare neuron: un !!rând incomplet de celule satelite!! + o **capsulă fibroasă foarte subțire**'] },
      { h: 'Fibrele amielinice', d: ['**fine filamente eozinofile**, dispuse dezordonat, printre neuroni'] },
      { h: 'Lipofuscina', d: ['granule brune în citoplasma neuronilor (pe poza din LP)'] },
    ],
    xtra: 'Lipofuscina e un pigment de uzură, care se adună cu vârsta în neuroni (manual). Schema din LP numerotează: 1 = neuron, 2 = celulă satelită, 3 = fibre amielinice.',
    beatDur: 7,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'gv', b: 'mdz', l: 'ganglion vegetativ HE (lama ta)', r: 'măduva spinării HE (lama 1)' }, kick: 'Lama 3 · Diagnostic diferențial', title: 'Ganglion vegetativ vs. măduva: 1 asemănare, 3 diferențe',
    hud: ['stânga: ganglion', 'dreapta: măduva (cornul anterior)'], anim: false, spec: 'Două câmpuri fixe față în față (ganglionul; cornul anterior al măduvei la ob. mare); ambele câmpuri se încercuiesc la fiecare punct.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **HE**, **neuroni multipolari**, de formă stelată'] },
      { h: 'Talia neuronilor', d: ['ganglion: !!talie mică!!', 'măduva: **talie mare** (coarnele anterioare)'] },
      { h: 'Nucleul', d: ['ganglion: **1–2 nuclei, excentrici**', 'măduva: **un nucleu rotund, central**, veziculos'] },
      { h: 'Ce e în jurul neuronului', d: ['ganglion: !!celule satelite + capsulă fibroasă!!, iar organul are capsulă conjunctivă', 'măduva: **nuclei gliali și masă eozinofilă fibrilară**, în substanța cenușie în H'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'gv' }, layout: 'script', kick: 'Lama 3 · La OSPE · ' + T3, title: 'Ce spui cu voce tare: ganglionul vegetativ',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:15', tx: 'Preparatul este o secțiune prin !!ganglionul vegetativ!!, colorată !!hematoxilină-eozină!!. Ganglionul face parte din sistemul nervos periferic.' },
      { tm: 'Ob. mic', at: '0:15–0:50', tx: 'La periferie observ o **capsulă conjunctivă subțire**. **Neuronii sunt dispuși dezordonat** în întreg ganglionul, fiecare înconjurat de o **capsulă subțire proprie**, iar printre neuroni se văd **fibre nervoase amielinice**.' },
      { tm: 'Ob. mare', at: '0:50–1:45', tx: 'Neuronii au **formă stelată**, datorită numeroaselor prelungiri, deci sunt **neuroni multipolari**, de **talie mică**, cu **1–2 nuclei situați excentric**. Fiecare neuron este înconjurat de un **rând incomplet de celule satelite** și de o **capsulă fibroasă foarte subțire**. Printre neuroni, **fibrele amielinice** apar ca **fine filamente eozinofile**, dispuse dezordonat. În citoplasmă se poate vedea **lipofuscină**.' },
      { tm: 'DD', at: '1:45–2:30', tx: 'Îl diferențiez de **măduva spinării, colorată HE**. Asemănare: ambele au neuroni multipolari, stelați. Diferențe: **talia** (mică vs. mare, în coarnele anterioare), **nucleul** (1–2, excentric vs. unul rotund, central), **ce înconjoară neuronul** (celule satelite și capsulă vs. nuclei gliali și masă fibrilară, în cenușia în H).' },
      { tm: 'Concluzia', at: '2:30–2:40', tx: 'Deci: **ganglion vegetativ, colorație HE**.' },
    ],
    durs: [7, 14, 22, 16, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'gv1', W: 1040, H: 652, marks: [
      { x: 948, y: 96, rx: 38, lab: 'capsulă conjunctivă', ly: 170 },
      { x: 410, y: 150, rx: 45, lab: 'neuroni dezordonați', ly: 60 },
      { x: 469, y: 326, rx: 45, lab: 'neuroni dezordonați', ly: 400 },
      { x: 520, y: 487, rx: 45, lab: 'neuroni dezordonați', ly: 560 },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mic · HE', title: 'Ganglionul pe lamă: capsula și neuronii împrăștiați',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 3 oficial, sursa: histologyguide.com), fixă, cu 4 cercuri aprinse pe rând.',
    points: [
      { h: 'Capsulă conjunctivă', d: ['**subțire**, la periferie'] },
      { h: 'Neuroni', d: ['!!dispuși dezordonat!!'] },
      { h: 'Neuroni', d: ['puncte violet-roz, mici, peste tot'] },
      { h: 'Neuroni', d: ['fără straturi, fără H'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'gv2', W: 1040, H: 652, marks: [
      { x: 775, y: 82, rx: 42, lab: 'neuron multipolar', ly: 150, lx: 900 },
      { x: 656, y: 278, rx: 42, lab: 'neuron, nucleu excentric', ly: 355 },
      { x: 589, y: 178, rx: 24, lab: 'fibre amielinice', ly: 125, lx: 470 },
      { x: 347, y: 433, rx: 26, lab: 'fibre amielinice', ly: 495 },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mare · HE', title: 'Neuronii mici, cu nucleul excentric, și fibrele amielinice',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 3 oficial, sursa: histologyguide.com), fixă, cu 4 cercuri aprinse pe rând.',
    points: [
      { h: 'Neuron multipolar', d: ['**talie mică**'] },
      { h: 'Neuron', d: ['!!nucleu proeminent, excentric!!'] },
      { h: 'Fibre amielinice', d: ['fine filamente **eozinofile**'] },
      { h: 'Fibre amielinice', d: ['dispuse **dezordonat**'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'gv3', W: 1040, H: 652, marks: [
      { x: 525, y: 194, rx: 16, lab: 'celulă satelită', ly: 250, lx: 450 },
      { x: 669, y: 159, rx: 18, lab: 'celulă satelită / capsulă fibroasă', ly: 100, lx: 760 },
      { x: 632, y: 465, rx: 28, lab: 'lipofuscină', ly: 530 },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mare · HE', title: 'Celulele satelite din jurul neuronului și lipofuscina',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 3 oficial, sursa: histologyguide.com), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Celulă satelită', d: ['nucleu mic, lipit de neuron: !!rând incomplet!!'] },
      { h: 'Capsula fibroasă', d: ['**foarte subțire**, în jurul neuronului'] },
      { h: 'Lipofuscină', d: ['granule **brune** în citoplasmă'] },
    ],
  },
  // ---------------- FINAL ----------------
  {
    scene: 'recap', kick: 'LP 3 · Recapitulare + capcane', title: 'Ce reții din fiecare lamă',
    hud: ['cele 3 lame'], anim: false, spec: 'Cele trei câmpuri desenate, fixe.',
    table: {
      head: ['Lama', 'Ob. mic', 'Ob. mare', 'DD'],
      rows: [
        ['Măduva spinării · **HE**', '!!cenușia în H, în interior!!; canal ependimar central; albă la exterior', 'neuroni multipolari mari, stelați, nucleu veziculos; celule ependimare; fibre mielinice', 'cerebel HE (lama 2)'],
        ['Cerebel · **HE**', '!!cenușia la exterior, în 3 straturi!!; albă în interior', 'Purkinje în pară, un rând; molecular fibrilar; granular cel mai gros', 'măduva spinării HE (lama 1)'],
        ['Ganglion vegetativ · **HE**', 'capsulă subțire; neuroni dezordonați; fibre amielinice', 'neuroni mici, 1–2 nuclei excentrici; !!celule satelite!!', 'măduva spinării HE (lama 1)'],
      ],
    },
    warn: 'Capcane: toate trei sunt **HE**, deci organul îl spui după arhitectură. La măduvă cenușia e **în interior**, la cerebel **la exterior**. Celulele ependimare **nu au membrană bazală**. Neuronii ganglionului sunt **mici**, cu nucleul **excentric**; cei din cornul anterior, **mari**, cu nucleul **central**. Stratul granular e **cel mai gros** (așa scrie în LP).',
    beatDur: 6,
  },
  {
    scene: 'atlas', sceneOpts: { img: 'conspect', W: 1240, H: 1754, marks: [] },
    kick: 'LP 3 · Conspect pentru caiet', title: 'Ce scrii și ce desenezi în caiet',
    hud: ['conspect · fundal alb'], anim: false, spec: 'Pagina de conspect, fixă: textul sus și cele trei lame desenate simplu, cu legendă numerotată.',
    points: [
      { h: 'Textul (sub 100 de cuvinte)', d: ['îl copiezi sus, pe pagină'] },
      { h: 'Cele trei desene', d: ['măduva (cu zoom pe canalul ependimar), cerebelul cu celulele Purkinje, ganglionul, cu liniile spre numere și legenda alături, ca să le !!recunoști pe lamă!!'] },
    ],
    why: 'Pagina se poate printa: PDF-ul cu conspectul e lângă deck, pe site.',
    beatDur: 6,
  },
];

// Poza reală, încercuită, pentru fiecare punct (colțul animației)
const P = (img, cap) => ({ img, cap });
const INS = {
  mdLow: [P('z_md1_0', 'Canalul ependimar pe lamă'), P('z_md1_1', 'Cenușia pe lamă'), P('z_md3_1', 'Neuron mare, corn anterior'), P('z_md1_2', 'Substanța albă pe lamă')],
  mdGray: [P('z_md5_0', 'Neuron multipolar pe lamă'), P('z_md5_3', 'Nucleu mic, hipercrom'), P('md5', 'Masa fibrilară dintre celule')],
  mdNeuron: [P('z_md5_0', 'Neuron mare, stelat'), P('z_md5_2', 'Citoplasmă eozinofilă'), P('z_md5_1', 'Nucleu veziculos, cu nucleol'), P('z_md3_3', 'Prelungirile pe lamă')],
  mdEpend: [P('z_md3_0', 'Canalul în comisură'), P('z_md4_1', 'Celule ependimare pe lamă'), P('z_md4_1', 'Nucleii spre cenușie'), P('z_md4_0', 'Lumenul canalului')],
  mdWhite: [P('z_md6_1', 'Filament axial pe lamă'), P('z_md6_2', 'Teaca de mielină pe lamă'), P('z_md6_0', 'Nucleul celulei gliale')],
  mdWhy: [P('z_md6_1', 'Axonul pe lamă'), P('z_md6_2', 'Inelul incolor pe lamă'), P('z_md6_0', 'Nucleul glial pe lamă')],
  cbLow: [P('z_cb1_3', 'Cenușia (granular) pe lamă'), P('z_cb1_4', 'Substanța albă pe lamă'), P('z_cb1_1', 'Stratul molecular pe lamă'), P('z_cb1_0', 'Meningele pe lamă')],
  cbLayers: [P('z_cb1_1', 'Stratul molecular pe lamă'), P('z_cb3_0', 'Celulă stelată pe lamă'), P('z_cb4_2', 'Stratul granular pe lamă'), P('z_cb5_0', 'Substanța albă (argint)')],
  cbPurk: [P('z_cb3_2', 'Celulă Purkinje pe lamă'), P('z_cb3_3', 'Dendrita din vârf'), P('z_cb4_1', 'Baza celulei, spre stratul granular'), P('z_cb3_4', 'Nucleu mare, hipocrom')],
  cbWhy: [P('z_cb3_2', 'Purkinje pe lamă'), P('z_cb1_1', 'Stratul molecular, fibrilar'), P('z_cb5_0', 'Fibrele din albă')],
  gvLow: [P('z_gv1_0', 'Capsula pe lamă'), P('z_gv1_1', 'Neuroni dezordonați'), P('z_gv2_2', 'Fibre amielinice pe lamă')],
  gvHigh: [P('z_gv2_0', 'Neuron mic, stelat'), P('z_gv2_1', 'Nucleu excentric'), P('z_gv3_0', 'Celulă satelită pe lamă'), P('z_gv2_3', 'Fibre amielinice pe lamă'), P('z_gv3_2', 'Lipofuscină pe lamă')],
};
SLIDES.forEach((s) => { if (INS[s.scene]) s.insets = INS[s.scene]; });

// ================= SECȚIUNEA DE RECAPITULARE =================
// Din ea înveți singur în zilele de recap din calendar (linkul duce direct la primul ei slide).
// Pozele și cercurile vin din slide-urile atlas de mai sus; textul e condensat din slide-urile ob. mic / ob. mare / DD / script.
const AT = Object.fromEntries(SLIDES.filter((s) => s.scene === 'atlas').map((s) => [s.sceneOpts.img, s.sceneOpts]));
const ph = (img, cap, noMarks) => ({ ...AT[img], img, cap, marks: noMarks ? [] : AT[img].marks });
const nr = (f) => SLIDES.findIndex(f) + 1;
const scr = (f) => nr((s) => s.scene === 'script' && s.sceneOpts.f === f);
const stat = (mic, mare, dd) => {
  const rows = [{ ims: [mic], pts: [0, 1], lit: 1 }];
  mare.forEach((m, k) => rows.push({ ims: [m], pts: [2 + k], lit: 2 + k }));
  rows.push({ ims: dd, pts: [2 + mare.length] });
  return { rows, phases: ['Recunoașterea · 1 p', 'Descrierea · ob. mic', ...mare.map(() => 'Descrierea · ob. mare'), 'DD · 2 p'] };
};
const REC = [
  {
    scene: 'ospe', kick: 'Recapitulare · LP 3 · Start', title: 'Recapitularea LP 3: trei stații, în ordinea fișei',
    hud: ['secțiunea de recapitulare'], anim: false, spec: 'Ceasul stației de 7 min, fix; faza punctului se aprinde (recunoaștere → descriere → DD).',
    points: [
      { h: 'Lama + colorația · 1 p, eliminatoriu', d: ['prima frază: !!organul + colorația!! (toate trei sunt HE)', 'pe slide-ul fiecărei lame vezi întâi poza de la ob. mic, fără cercuri'] },
      { h: 'Descrierea · max 6 p', d: ['ob. mic (unde e cenușia, straturile, capsula), apoi ob. mare (celulele)', 'cercurile se aprind pe poza reală, în ordinea în care le spui'] },
      { h: 'DD · 2 p', d: ['**o singură altă lamă**: 1 asemănare + 3 diferențe', 'jos, cele două poze față în față'] },
    ],
    xtra: '',
    beatDur: 6,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 1 · Măduva spinării · HE', title: 'Stația pe scurt: măduva spinării',
    hud: [], anim: false, spec: 'Pozele reale, fixe: secțiunea întreagă (ob. mic), neuronii + glia, canalul ependimar, fibrele mielinice (ob. mare), apoi măduva față în față cu cerebelul; camera trece pe rândul punctului, cercurile de pe atlas se aprind la descriere.',
    sceneOpts: stat(ph('md1', 'ob. mic · HE · secțiune transversală'), [ph('md5', 'ob. mare · neuronii din cornul anterior'), ph('md4', 'ob. mare · canalul ependimar'), ph('md6', 'ob. mare · substanța albă')], [ph('md1', 'lama ta: măduva spinării', 1), ph('cb1', 'DD: cerebel HE', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['!!măduva spinării!!, secțiune transversală, colorație **HE**'] },
      { h: 'Ob. mic', d: ['**canal ependimar** central; !!cenușia în H!! în jur; albă la exterior, acoperită de meninge', 'cenușia: neuroni multipolari mari (coarne anterioare), nuclei mici hipercromi, masă eozinofilă fibrilară'] },
      { h: 'Ob. mare · neuronii', d: ['**mari, stelați**, citoplasmă bogată, eozinofilă; nucleu **rotund, central, veziculos, bine nucleolat**'] },
      { h: 'Ob. mare · canalul ependimar', d: ['un rând de **celule ependimare** înalte, prismatice, **pseudoepiteliale**, fără membrană bazală; nucleu ovalar spre cenușie; microvilozități'] },
      { h: 'Ob. mare · substanța albă', d: ['**fibre mielinice**: filament axial = punct eozinofil; mielina = spațiu inelar incolor; celula glială = lamă subțire + nucleu hipercrom'] },
      { h: 'DD: cerebel HE', d: ['asemănare: SNC, HE, cenușie + albă', 'cenușia în interior, H vs. !!la exterior!! · coarne + canal vs. 3 straturi · multipolari stelați vs. Purkinje în pară'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 2 · Cerebel · HE', title: 'Stația pe scurt: cerebelul',
    hud: [], anim: false, spec: 'Pozele reale, fixe: lamelele (ob. mic), stratul molecular + Purkinje, Purkinje + granular (ob. mare), apoi cerebelul față în față cu măduva; camera trece pe rândul punctului.',
    sceneOpts: stat(ph('cb1', 'ob. mic · HE · cerebel'), [ph('cb3', 'ob. mare · molecular + Purkinje'), ph('cb4', 'ob. mare · Purkinje + granular')], [ph('cb1', 'lama ta: cerebel', 1), ph('md1', 'DD: măduva spinării HE', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['!!cerebel!!, colorație **HE**'] },
      { h: 'Ob. mic', d: ['cenușia **la exterior** (scoarța), albă în interior (arborele vieții)', '3 straturi: **molecular** (suprafață), **Purkinje**, !!granular!! (lângă albă)'] },
      { h: 'Ob. mare · molecular + Purkinje', d: ['molecular: **fibrilar**, puține celule stelate', 'Purkinje: **un rând**, celule în pară, 1–3 dendrite groase din vârf, axon din bază spre albă; nucleu mare, hipocrom'] },
      { h: 'Ob. mare · granular + albă', d: ['granular: **cel mai gros**, doar nuclei de neuroni mici și glie', 'albă: ax central fibrilar, fibre mielinice și amielinice'] },
      { h: 'DD: măduva spinării HE', d: ['asemănare: SNC, HE, cenușie + albă', 'cenușia la exterior vs. în H · 3 straturi vs. coarne + canal · !!Purkinje în pară!! vs. multipolari stelați'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 3 · Ganglion vegetativ · HE', title: 'Stația pe scurt: ganglionul vegetativ',
    hud: [], anim: false, spec: 'Pozele reale, fixe: ganglionul (ob. mic), neuronii + fibrele, celulele satelite (ob. mare), apoi ganglionul față în față cu neuronii mari ai măduvei; camera trece pe rândul punctului.',
    sceneOpts: stat(ph('gv1', 'ob. mic · HE · ganglion vegetativ'), [ph('gv2', 'ob. mare · neuronii și fibrele'), ph('gv3', 'ob. mare · celulele satelite')], [ph('gv2', 'lama ta: ganglion vegetativ', 1), ph('md5', 'DD: măduva spinării HE', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['!!ganglion vegetativ!! (SNP), colorație **HE**'] },
      { h: 'Ob. mic', d: ['**capsulă conjunctivă subțire**; neuroni **dispuși dezordonat**, fiecare cu capsulă proprie; fibre amielinice printre ei'] },
      { h: 'Ob. mare · neuronii', d: ['multipolari, stelați, de **talie mică**; !!1–2 nuclei excentrici!!', 'fibre amielinice: fine filamente eozinofile, dezordonate'] },
      { h: 'Ob. mare · celulele satelite', d: ['**rând incomplet de celule satelite** + capsulă fibroasă foarte subțire; lipofuscină'] },
      { h: 'DD: măduva spinării HE', d: ['asemănare: HE, neuroni multipolari stelați', 'talie mică vs. mare · 1–2 nuclei excentrici vs. unul central · !!celule satelite!! vs. glie și masă fibrilară'] },
    ],
    beatDur: 8,
  },
];
const atRecap = SLIDES.findIndex((s) => s.scene === 'recap');
SLIDES.splice(atRecap, 0, ...REC);
SLIDES[atRecap + REC.length].kick = 'Recapitulare · Toate lamele + capcane';
SLIDES[SLIDES.length - 1].kick = 'Recapitulare · Conspect pentru caiet';
{
  const r0 = SLIDES[atRecap], last = SLIDES.length;
  r0.hud = [`secțiunea de recapitulare · sl. ${atRecap + 1}–${last}`];
  r0.xtra = `Cum o folosești (~30 min): pe fiecare lamă citești stația pe scurt, apoi spui scriptul cu voce tare, cu cronometrul. Unde te încurci: scriptul complet e pe sl. ${scr('md')}, ${scr('cb')}, ${scr('gv')}; pozele încercuite, pe slide-urile „Pe lama reală”. La final: tabelul cu capcanele (sl. ${atRecap + REC.length + 1}) și conspectul (sl. ${last}).`;
  REC.slice(1).forEach((s, k) => { s.hud = [`scriptul complet: sl. ${scr(['md', 'cb', 'gv'][k])}`]; });
}
GLOS.push(['sl.', 'slide-ul'], ['min', 'minute'], ['vs.', 'față de (versus)']);
