// Histo LP 1 · Modulul 2 · țesutul conjunctiv (III): cartilaj hialin, os compact, os spongios.
// Textul vine din LP 1 oficial (Disciplina de Histologie, UMFST, an II, modulul II, 2026–2027) și din tematica modulului.
// `xtra` = explicație proprie, nu e în LP (chenarul albastru).

export const GLOS = [
  ['LP', 'lucrarea practică'], ['HE', 'colorația hematoxilină-eozină'], ['OSPE', 'examen practic structurat pe stații'],
  ['DD', 'diagnostic diferențial'], ['SF', 'substanța fundamentală'], ['EN', 'termenul în engleză'], ['LA', 'termenul în latină'], ['ob.', 'obiectivul'], ['p', 'puncte'], ['M2', 'Modulul 2'], ['PDF', 'fișier de document, pentru printat'],
];
export const TERMS = [
  ['bazofil', 'bazofil', 'ia hematoxilina (albastru-violet)'],
  ['eozinofil', 'eozinofil', 'ia eozina (roz)'],
  ['acidofil', 'acidofil', 'ia coloranții acizi, ca eozina (roz)'],
  ['hipercrom', 'hipercrom', 'se colorează intens, apare închis'],
  ['hipocrom', 'hipocrom', 'se colorează slab, apare palid'],
  ['eucrom', 'eucrom', 'nucleu cu cromatina răsfirată, palid (celulă activă)'],
  ['lenticular', 'lenticular', 'în formă de lentilă: alungit, subțire la capete'],
  ['condroplast', 'condroplast', 'lacuna din SF în care stă condrocitul'],
  ['osteoplast', 'osteoplast', 'lacuna din SF în care stă osteocitul'],
  ['izogen', 'izogen', 'grup de celule provenite din aceeași celulă'],
  ['pericondr', 'pericondru', 'învelișul conjunctiv al cartilajului'],
  ['adventiț', 'adventiția', 'tunica externă, conjunctivă, a unui organ tubular'],
  ['travee', 'travee (trabeculă)', 'lamă osoasă subțire din osul spongios'],
  ['areol', 'areolă', 'cavitatea dintre travee, cu măduvă'],
  ['hematogen', 'hematogen', 'care produce celulele sângelui'],
  ['decalcifi', 'decalcifiere', 'scoaterea sărurilor minerale din os, ca să poată fi secționat'],
  ['demineraliz', 'demineralizat', 'fără sărurile minerale'],
  ['resorbți', 'resorbție osoasă', 'distrugerea țesutului osos de către osteoclaste'],
  ['remodel', 'remodelare osoasă', 'distrugere și refacere continuă a osului'],
  ['fișic', 'fișic', 'monede puse una peste alta, ca un sul'],
];

const T1 = 'HE · trahee', T2 = 'os uscat și șlefuit', T3 = 'HE · os spongios';

export const SLIDES = [
  {
    deckName: 'Histologie · LP 1 · Țesutul conjunctiv (III)',
    scene: 'cover', kick: 'Histologie · LP 1 · Modulul 2 · OSPE', title: 'Cartilaj și os: trei lame, trei semne-cheie',
    hud: ['LP 1', '3 lame'], anim: false, spec: 'Coperta fixă: cele trei câmpuri desenate; câmpul punctului se încercuiește.',
    points: [
      { h: 'Țesutul cartilaginos hialin', d: ['**HE, trahee**: SF palid albăstruie, condrocite izolate sau în !!grupuri izogene!!'] },
      { h: 'Osul haversian compact', d: ['**os uscat și șlefuit**: !!osteoane!! = canal Havers negru + lamele concentrice'] },
      { h: 'Osul spongios', d: ['**HE, os spongios**: travee roz + !!areole cu măduvă roșie!!'] },
    ],
    beatDur: 6,
  },
  {
    scene: 'basics', kick: 'LP 1 · Noțiuni de bază', title: 'Cartilaj = SF semidură; os = SF dură, văzută în două feluri',
    hud: ['țesut conjunctiv (III)'], anim: false, spec: 'Cele trei câmpuri fixe; câmpul punctului se încercuiește.',
    points: [
      { h: 'Cartilajul hialin', d: ['SF **semidură, abundentă** + puține fibre de colagen și/sau elastice, !!mascate de SF!!', 'celule: **condroblaste** (în activitate, produc cartilajul) și **condrocite** (în repaus)'] },
      { h: 'Țesutul osos', d: ['țesut conjunctiv cu !!SF dură!!', 'celule proprii: **osteoblaste, osteocite, osteoclaste**'] },
      { h: 'Două preparate de os', d: ['**uscat și șlefuit**: vezi !!componenta minerală!! (fără celule)', '**decalcifiat, HE**: vezi componenta organică (cu celule)'] },
    ],
    why: 'Osul compact e format din sisteme **haversiene (osteoane)** și **interhaversiene**. Osul spongios e tot os haversian, dar în el domină **spațiile medulare**, iar componenta osoasă e mai redusă.',
    beatDur: 7,
  },
  {
    scene: 'ospe', kick: 'LP 1 · Formatul OSPE', title: 'Fișa de la Histologie: 1 p + 6 p + 2 p, în ordinea asta',
    hud: ['Stația = 7 minute'], anim: false, spec: 'Cronometrul de 7 minute, fix: segmentul punctului se aprinde.',
    points: [
      { h: 'Recunoașterea · 1 p, eliminatoriu', d: ['!!țesutul / organul + colorația!!; fără el, restul nu se punctează'] },
      { h: 'Descrierea · max 6 p', d: ['noțiuni scurte de 0,5 sau 1 p: **ob. mic** (arhitectura), apoi **ob. mare** (celulele)'] },
      { h: 'DD · 2 p', d: ['**o singură lamă**: lama + colorația + organul (0,5 p) și !!3 trăsături × 0,5 p!!'] },
    ],
    why: 'Se punctează doar ce spui cu voce tare. Examinatorul tace, tu nu pui întrebări; ce ai scris pe ciornă = 0 puncte. Bonus: până la 0,5 p pentru noțiuni corecte în plus.',
    xtra: 'Fișa e cea oficială a disciplinei (Histologie, „O.S.P.E. – Fișa de evaluare”). Pentru Modulul 2 nu a apărut altă fișă pe Teams sau pe grupuri; înștiințarea M2 păstrează stația de 7 minute.',
    beatDur: 6,
  },
  // ---------------- LAMA 1 · CARTILAJ HIALIN ----------------
  {
    scene: 'cartRec', kick: 'Lama 1 · Cartilaj hialin · ' + T1, title: 'La ob. mic: cartilajul e tunica din mijloc a traheei',
    hud: ['Lama 1 din 3', '<b>HE</b> · trahee'], anim: false, spec: 'Secțiune fixă prin peretele traheei, din lumen spre exterior: mucoasa, submucoasa cu glande, cartilajul hialin, pericondrul, adventiția; tunica punctului se încercuiește.',
    points: [
      { h: 'Mucoasa', d: ['spre lumen'] },
      { h: 'Submucoasa', d: ['cu **glande**'] },
      { h: 'Cartilajul hialin', d: ['!!în tunica mijlocie a peretelui traheei!!', 'SF **omogenă, palid albăstruie**, cu condrocite izolate sau în grup'] },
      { h: 'Pericondrul', d: ['la periferia cartilajului, !!de o parte și de cealaltă!!: învelește cartilajul'] },
      { h: 'Adventiția', d: ['tunica externă, **conjunctivă**'] },
    ],
    why: 'Pe lamă cauți banda **albastru-pal** din mijlocul peretelui: SF omogenă, palid albăstruie, cu condrocite izolate sau în grup.',
    xtra: 'Pe lamă (din poze): mucoasa are un epiteliu spre lumen, submucoasa are glande violet-albăstrui, adventiția e roz. EN: hyaline cartilage · LA: cartilago hyalina; EN: perichondrium · LA: perichondrium.',
    beatDur: 6.5,
  },
  {
    scene: 'perich', kick: 'Lama 1 · Ob. mare · Pericondrul · ' + T1, title: 'Pericondrul: un strat de fibre afară, un strat de condroblaste înăuntru',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Câmp fix la ob. mare: pericondru fibro-vascular sus (fibre roz, fibrocite, vas), dedesubt pericondrul celular cu condroblaste lenticulare paralele, apoi cartilajul; stratul punctului se încercuiește.',
    points: [
      { h: 'Extern: fibro-vascular', d: ['mai ales **fibre de colagen**; puține celule (**fibrocite**); **vase sangvine**'] },
      { h: 'Intern: celular', d: ['**condroblaste**: celule diferențiate care !!sintetizează matricea extracelulară!!'] },
      { h: 'Condroblastele', d: ['!!aspect lenticular!!, cu axul lung **paralel cu suprafața** cartilajului', 'citoplasmă **bazofilă**; nucleu **ovalar alungit, eucrom**'] },
      { h: 'Pericondru → cartilaj', d: ['nu există o limită precisă: !!trecerea se face treptat!!'] },
    ],
    beatDur: 7,
  },
  {
    scene: 'cartMare', kick: 'Lama 1 · Ob. mare · Cartilajul · ' + T1, title: 'Condrocite în condroplaste, izolate sau în grupuri izogene',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Câmp fix de cartilaj hialin: SF albăstruie, condrocite izolate, un grup axial (3 celule una peste alta), un grup coronar (în inel), matrice teritorială mai închisă în jurul grupurilor; structura punctului se încercuiește.',
    points: [
      { h: 'SF', d: ['**abundentă, neomogenă, palid bazofilă**', 'fibrele de colagen !!nu se disting!!: sunt foarte fine, submicroscopice'] },
      { h: 'Condrocitele', d: ['în lacune ale SF = !!condroplaste!!', 'rotunde / ovalare (poligonale în grup); citoplasmă **bazofilă**; nucleu rotund / ovalar, **hipercrom**'] },
      { h: 'Grup izogen axial', d: ['celulele **una peste alta**, !!ca monedele într-un fișic!!', 'grupurile izogene au **3–8 celule**'] },
      { h: 'Grup izogen coronar', d: ['celulele așezate **în inel** (radiar) sau în coroană'] },
      { h: 'Matricea teritorială / interteritorială', d: ['în jurul celulelor și grupurilor, SF se condensează și se colorează !!mai intens bazofil!!, ca o **capsulă** a celulei / grupului = teritorială', 'între grupuri, mai palidă = **interteritorială**'] },
    ],
    beatDur: 7,
  },
  {
    scene: 'cartWhy', kick: 'Lama 1 · De ce arată așa?', title: 'Din condroblast în condrocit, apoi în grup izogen',
    hud: ['animație · 4 pași'], anim: true,
    spec: 'Punctul 1: un condroblast lenticular iese din pericondrul celular (sus) și în jurul lui crește un halou albastru de matrice (de la 60 la 180 px), apoi se oprește. Punctul 2: celula coboară în cartilaj și se rotunjește: devine condrocit într-un condroplast clar. Punctul 3: în stânga, condrocitul devine 2, apoi 3 celule așezate una peste alta pe axa verticală (grup axial), în aceeași matrice mai închisă. Punctul 4: în dreapta, 1 → 4 celule așezate în inel (grup coronar), cu matricea teritorială închisă în jur.',
    points: [
      { h: 'Condroblastul produce cartilajul', d: ['celulă **în activitate**, din pericondrul celular: !!sintetizează matricea extracelulară!!'] },
      { h: 'Condrocitul = celula în repaus', d: ['stă în lacuna lui din SF: **condroplastul**'] },
      { h: 'Grupul axial', d: ['celulele grupului stau **una peste alta**'] },
      { h: 'Grupul coronar + matricea teritorială', d: ['celulele stau **în inel**; în jur, SF condensată, !!mai intens bazofilă!!'] },
    ],
    xtra: 'De ce „izogen” (manual): celulele unui grup provin din diviziunile aceluiași condrocit, care se divide în condroplastul lui; de aceea stau strâns. Matricea e bazofilă pentru că e bogată în proteoglicani.',
    beatDur: 7.5,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'cart', b: 'spong', l: 'cartilaj hialin (lama ta)', r: 'os spongios HE (lama 3)' }, kick: 'Lama 1 · Diagnostic diferențial', title: 'Cartilaj hialin vs. os spongios: 1 asemănare, 3 diferențe',
    hud: ['stânga: cartilaj', 'dreapta: os spongios'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['ambele: țesut conjunctiv cu **SF abundentă**, celule în **lacune** (condroplaste / osteoplaste), colorație HE'] },
      { h: 'SF', d: ['cartilaj: **semidură, palid bazofilă** (albăstruie)', 'os spongios: !!demineralizată, eozinofilă, cu aspect lamelar!!'] },
      { h: 'Celulele', d: ['cartilaj: condrocite rotunde, **izolate sau în grupuri izogene**', 'os: **osteocite turtite** + osteoblaste în șiraguri + osteoclaste'] },
      { h: 'Organizarea', d: ['cartilaj: cu **pericondru**, în tunica mijlocie a traheei', 'os: travee neregulate + !!areole cu măduvă roșie!!'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'cart' }, layout: 'script', kick: 'Lama 1 · La OSPE · ' + T1, title: 'Ce spui cu voce tare: cartilajul hialin',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:20', tx: 'Preparatul este o secțiune prin !!trahee!!, colorată !!hematoxilină-eozină!!, pe care studiez **țesutul cartilaginos hialin**.' },
      { tm: 'Ob. mic', at: '0:20–1:00', tx: 'Cartilajul hialin se află în **tunica mijlocie** a peretelui traheei. Observ **substanța fundamentală omogenă, palid albăstruie**, în care sunt cuprinse **condrocitele**, izolate sau în grup. La periferie, de o parte și de cealaltă, se găsește **pericondrul**.' },
      { tm: 'Ob. mare', at: '1:00–2:10', tx: 'Pericondrul are două straturi: **extern, fibro-vascular** (fibre de colagen, puține fibrocite, vase) și **intern, celular**, cu **condroblaste** lenticulare, paralele cu suprafața, cu citoplasmă bazofilă și nucleu ovalar, eucrom; trecerea spre cartilaj e **treptată**. Cartilajul are **SF abundentă, neomogenă, palid bazofilă**; fibrele de colagen nu se disting. Condrocitele, **rotunde sau ovalare (poligonale în grup)**, stau în **condroplaste**, au citoplasmă bazofilă și nucleu **hipercrom**; sunt izolate sau în !!grupuri izogene!! de 3–8 celule, **axiale** (ca monedele într-un fișic) sau **coronare** (în inel). În jur, SF formează **matricea teritorială**, mai intens bazofilă; între grupuri, **matricea interteritorială**, mai palidă.' },
      { tm: 'DD', at: '2:10–2:50', tx: 'Îl diferențiez de **osul spongios, colorat HE**. Asemănare: țesut conjunctiv cu SF abundentă și celule în lacune. Diferențe: **SF** (semidură, bazofilă vs. dură, eozinofilă, lamelară), **celulele** (condrocite în grupuri izogene vs. osteocite turtite, osteoblaste și osteoclaste), **organizarea** (placă cu pericondru vs. travee și areole cu măduvă roșie).' },
      { tm: 'Concluzia', at: '2:50–3:00', tx: 'Deci: **țesut cartilaginos hialin, trahee, colorație HE**.' },
    ],
    durs: [8, 14, 32, 16, 5],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'trah', W: 1600, H: 916, marks: [
      { x: 734, y: 183, rx: 95, ry: 60, lab: 'mucoasa' },
      { x: 979, y: 366, rx: 95, ry: 70, lab: 'submucoasa (glande)' },
      { x: 627, y: 595, rx: 210, ry: 85, lab: 'cartilaj hialin' },
      { x: 215, y: 214, rx: 36, lab: 'pericondru', ly: 270 },
      { x: 1040, y: 794, rx: 160, ry: 50, lab: 'adventiția', ly: 872 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mic · HE', title: 'Traheea: unde e cartilajul și ce e în jurul lui',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală a lamei (LP 1 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Mucoasa', d: ['spre lumen'] },
      { h: 'Submucoasa', d: ['cu glande'] },
      { h: 'Cartilajul hialin', d: ['!!banda albăstruie din mijloc!!'] },
      { h: 'Pericondrul', d: ['la marginea cartilajului'] },
      { h: 'Adventiția', d: ['roz, la exterior'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'per', W: 1014, H: 904, marks: [
      { x: 211, y: 421, rx: 32, ry: 95, rot: 0.25, lab: 'pericondru fibro-vascular', lx: 200, ly: 545 },
      { x: 326, y: 640, rx: 32, lab: 'pericondru celular', lx: 360, ly: 702 },
      { x: 495, y: 527, rx: 105, lab: 'cartilaj', ly: 655 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mare · HE', title: 'Pericondrul pe lamă: roz afară, condroblaste înăuntru',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 1 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Pericondrul fibro-vascular', d: ['roz: **fibre de colagen**'] },
      { h: 'Pericondrul celular', d: ['!!condroblaste lenticulare!!, paralele cu suprafața'] },
      { h: 'Cartilajul', d: ['SF albastră + condrocite'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'carm', W: 1600, H: 916, marks: [
      { x: 179, y: 184, rx: 74, lab: 'grup izogen axial' },
      { x: 888, y: 528, rx: 72, lab: 'grup izogen coronar' },
      { x: 1036, y: 306, rx: 48, lab: 'matrice teritorială' },
      { x: 1224, y: 667, rx: 52, lab: 'matrice interteritorială' },
      { x: 1380, y: 438, rx: 38, lab: 'condrocit izolat' },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mare · HE', title: 'Grupurile izogene și matricea, pe micrografie',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 1 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Grup izogen axial', d: ['celule **una peste alta**'] },
      { h: 'Grup izogen coronar', d: ['celule **în inel**'] },
      { h: 'Matricea teritorială', d: ['!!mai închisă!!, în jurul grupului'] },
      { h: 'Matricea interteritorială', d: ['mai palidă, între grupuri'] },
      { h: 'Condrocit izolat', d: ['în condroplastul lui'] },
    ],
  },
  // ---------------- LAMA 2 · OS COMPACT ----------------
  {
    scene: 'compRec', kick: 'Lama 2 · Os compact · ' + T2, title: 'La ob. mic: osteonul = canal Havers negru + 8–15 lamele în jur',
    hud: ['Lama 2 din 3', '<b>os uscat și șlefuit</b>'], anim: false, spec: 'Câmp fix de os compact șlefuit (bej): osteoane cu canal central negru și lamele concentrice, canale Volkmann negre oblice între ele, lamele interhaversiene arcuate; structura punctului se încercuiește.',
    points: [
      { h: 'Canalul Havers', d: ['spațiu **rotund, central, negru**'] },
      { h: 'Lamelele concentrice', d: ['!!8–15 lamele osoase concentrice!! în jurul canalului'] },
      { h: 'Canalele Volkmann', d: ['**diametru mare**, oblice sau transversale, negre', 'leagă canalele haversiene; !!nu sunt înconjurate de lamele!!'] },
      { h: 'Sistemele interhaversiene', d: ['(intermediare): **lamele arcuate**, cu osteoplaste, care leagă osteoanele'] },
      { h: 'Osteonul', d: ['= sistemul haversian: canal Havers + lamelele lui'] },
    ],
    why: 'Preparatul se obține prin **uscarea și șlefuirea** osului până la câțiva milimetri, ca să încapă sub lamelă. Pe el se studiază !!componenta minerală!! a osului: nu vezi celule, doar lamele și goluri negre.',
    xtra: 'EN: compact bone, osteon (Haversian system) · LA: substantia compacta, osteonum.',
    beatDur: 7,
  },
  {
    scene: 'compMare', kick: 'Lama 2 · Ob. mare · ' + T2, title: 'Osteoplastele: lacune negre cu canalicule, ca un păianjen',
    hud: ['ob. mare'], anim: false, spec: 'Câmp fix la ob. mare: canal Havers negru în centru, lamele concentrice, osteoplaste lenticulare negre pe marginea lamelelor, cu canalicule fine în toate direcțiile; structura punctului se încercuiește.',
    points: [
      { h: 'Canalul Havers', d: ['în centru, negru'] },
      { h: 'Osteoplastele', d: ['**lacune (cavități lenticulare)** săpate în SF', 'dispuse !!pe marginea lamelelor osoase!!, colorate în negru'] },
      { h: 'Canaliculele', d: ['lungi, subțiri, ramificate, negre, pornesc în toate sensurile: !!aspect de păianjen!!', 'prin ele, osteoplastele vecine **comunică între ele**'] },
    ],
    beatDur: 7,
  },
  {
    scene: 'compWhy', kick: 'Lama 2 · De ce arată așa?', title: 'Inelele de pe lamă sunt cilindri tăiați de-a curmezișul',
    hud: ['animație · 4 pași'], anim: true,
    spec: 'Stânga: doi cilindri verticali bej (osteoane) cu un canal negru pe axul fiecăruia. Punctul 1: o linie galbenă de tăiere coboară de la y 150 la y 450 și se oprește. Punctul 2: în dreapta apar, crescând, două secțiuni rotunde cu inele concentrice și punct negru central (osteoanele tăiate transversal). Punctul 3: un canal negru oblic (Volkmann) unește cele două canale centrale, și în stânga, și în secțiunea din dreapta. Punctul 4: se încercuiesc canalul Havers și canalul Volkmann (golurile negre).',
    points: [
      { h: 'Osteonul e un cilindru', d: ['canalul Havers merge pe axul lui'] },
      { h: 'Tăiat transversal', d: ['apare ca un !!cerc negru central cu inele concentrice!!'] },
      { h: 'Canalele Volkmann', d: ['oblice sau transversale: **leagă canalele haversiene** între ele'] },
      { h: 'Golurile apar negre', d: ['canalele, osteoplastele și canaliculele sunt **negre** pe preparatul uscat și șlefuit'] },
    ],
    xtra: 'De ce sunt negre (manual): pe osul uscat, golurile rămân pline cu aer și resturi, care opresc lumina; de aceea apar negre în lumina transmisă. În os viu, în canalul Havers sunt vase și nervi.',
    beatDur: 7.5,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'comp', b: 'spong', l: 'os compact șlefuit (lama ta)', r: 'os spongios HE (lama 3)' }, kick: 'Lama 2 · Diagnostic diferențial', title: 'Os compact șlefuit vs. os spongios HE: 1 asemănare, 3 diferențe',
    hud: ['stânga: compact', 'dreapta: spongios'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **țesut osos haversian**, SF dură, dispusă în **lamele osoase**'] },
      { h: 'Preparatul', d: ['compact: **uscat și șlefuit**, !!componenta minerală!!, fără celule', 'spongios: **decalcifiat, HE**, componenta organică, cu celule'] },
      { h: 'Arhitectura', d: ['compact: **osteoane** (canal Havers + lamele concentrice) + Volkmann + interhaversiene', 'spongios: **travee scurte, neregulate**, care delimitează areole'] },
      { h: 'Ce e în goluri', d: ['compact: canale și osteoplaste **negre**, goale, cu canalicule', 'spongios: !!areole cu măduvă roșie hematogenă!!; osteocite în osteoplaste'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'comp' }, layout: 'script', kick: 'Lama 2 · La OSPE · ' + T2, title: 'Ce spui cu voce tare: osul compact',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:20', tx: 'Preparatul este !!os uscat și șlefuit!!, pe care studiez **țesutul osos haversian compact**, adică **componenta minerală** a osului.' },
      { tm: 'Ob. mic', at: '0:20–1:30', tx: 'Osul compact e format din **sisteme haversiene (osteoane)** și **interhaversiene**. Pe secțiune transversală, osteonul are în centru !!canalul Havers!!, un spațiu rotund, negru, înconjurat de **8–15 lamele osoase concentrice**. Observ și **canalele Volkmann**, cu diametru mare, oblice sau transversale, negre, care leagă canalele haversiene și **nu sunt înconjurate de lamele**, și **sistemele interhaversiene**, lamele arcuate cu osteoplaste, care leagă osteoanele.' },
      { tm: 'Ob. mare', at: '1:30–2:15', tx: 'Studiez **osteoplastele**: lacune lenticulare săpate în SF, dispuse pe marginea lamelelor, negre. Din ele pornesc în toate sensurile **canalicule** lungi, subțiri, ramificate, care realizează !!aspectul de păianjen!!; prin ele osteoplastele vecine comunică între ele.' },
      { tm: 'DD', at: '2:15–2:50', tx: 'Îl diferențiez de **osul spongios, colorat HE**. Asemănare: ambele sunt os haversian, cu lamele osoase. Diferențe: **preparatul** (uscat-șlefuit, mineral, fără celule vs. decalcifiat HE, cu celule), **arhitectura** (osteoane vs. travee neregulate), **golurile** (canale negre vs. areole cu măduvă roșie).' },
      { tm: 'Concluzia', at: '2:50–3:00', tx: 'Deci: **țesut osos haversian compact, os uscat și șlefuit**.' },
    ],
    durs: [7, 25, 16, 14, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'osc', W: 1600, H: 916, marks: [
      { x: 956, y: 535, rx: 26, lab: 'canal Havers', ly: 585 },
      { x: 956, y: 535, rx: 95, lab: 'lamele concentrice', ly: 655, dash: true },
      { x: 416, y: 315, rx: 75, ry: 20, rot: -0.45, lab: 'canal Volkmann' },
      { x: 1153, y: 144, rx: 38, lab: 'sistem interhaversian' },
      { x: 1412, y: 464, rx: 110, lab: 'osteon', ly: 600 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mic', title: 'Os compact pe lamă: ce încercuiești',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 1 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Canalul Havers', d: ['negru, central'] },
      { h: 'Lamelele concentrice', d: ['!!8–15!! în jurul canalului'] },
      { h: 'Canalul Volkmann', d: ['lung, oblic, **fără lamele** în jur'] },
      { h: 'Sistem interhaversian', d: ['lamele arcuate între osteoane'] },
      { h: 'Osteonul', d: ['un sistem haversian întreg'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'osp', W: 1600, H: 916, marks: [
      { x: 831, y: 80, rx: 75, lab: 'canal Havers', ly: 178 },
      { x: 374, y: 450, rx: 32, ry: 24, lab: 'osteoplast' },
      { x: 278, y: 643, rx: 46, lab: 'canalicule: „păianjen”', ly: 718 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mare', title: 'La ob. mare: osteoplastele cu canalicule',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 1 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Canalul Havers', d: ['sus, negru'] },
      { h: 'Osteoplast', d: ['lacună lenticulară, neagră'] },
      { h: 'Canaliculele', d: ['!!aspect de păianjen!!'] },
    ],
  },
  // ---------------- LAMA 3 · OS SPONGIOS ----------------
  {
    scene: 'spongRec', kick: 'Lama 3 · Os spongios · ' + T3, title: 'La ob. mic: travee roz care închid areole cu măduvă roșie',
    hud: ['Lama 3 din 3', '<b>HE</b> · os spongios'], anim: false, spec: 'Câmp fix de os spongios HE: rețea de travee roz, între ele areole cu măduvă roșie (puncte violet + vacuole albe de grăsime); structura punctului se încercuiește.',
    points: [
      { h: 'Areolele', d: ['cavitățile dintre travee; conțin !!măduvă roșie hematogenă!!'] },
      { h: 'Traveele (trabeculele) osoase', d: ['de **lungimi variabile** (de obicei scurte), cu **orientare neregulată**'] },
      { h: 'Aspectul de ansamblu', d: ['!!buretos (spongios)!!: spațiile medulare domină, osul e mai redus'] },
    ],
    why: 'Preparatul s-a obținut după !!decalcifierea!! fragmentului de os: vezi **componenta organică** a osului spongios, colorată HE (de aceea apar celulele).',
    xtra: 'EN: spongy (trabecular, cancellous) bone · LA: substantia spongiosa.',
    beatDur: 6.5,
  },
  {
    scene: 'spongMare', kick: 'Lama 3 · Ob. mare · ' + T3, title: 'Pe travee: osteocite înăuntru, osteoblaste pe margine, osteoclaste în lacune',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Câmp fix la ob. mare: o travee roz cu lamele, osteocite turtite în osteoplaste, un șirag de osteoblaste pe marginea de sus, un osteoclast gigant multinucleat într-o lacună Howship pe marginea de jos, măduvă roșie deasupra și dedesubt; celula punctului se încercuiește.',
    points: [
      { h: 'Traveele', d: ['SF **demineralizată, eozinofilă**, cu !!aspect lamelar!!'] },
      { h: 'Osteocitele', d: ['în **osteoplaste**; celule **turtite, lenticulare**', 'puțină citoplasmă **eozinofilă**; nuclei **hipercromi, ovalari** (uneori ratatinați)'] },
      { h: 'Osteoblastele', d: ['!!pe marginea traveelor, în șiraguri!!', 'cuboidale, ovalare sau triunghiulare; nuclei ovalari, **eucromi**; citoplasmă **bazofilă abundentă**'] },
      { h: 'Osteoclastele', d: ['puține, doar în zonele de **remodelare**; pe marginea areolelor, lipite de travee', '!!celule gigante, multinucleate!!: citoplasmă **acidofilă**, mulți nuclei hipocromi'] },
    ],
    why: 'Zona de contact dintre osteoclast și travee e **zona de resorbție osoasă**: e mai palid colorată și se numește !!lacuna Howship!!.',
    beatDur: 7.5,
  },
  {
    scene: 'spongWhy', kick: 'Lama 3 · De ce arată așa?', title: 'Osteoclastele sapă, osteoblastele construiesc',
    hud: ['animație · 3 pași'], anim: true,
    spec: 'O travee orizontală roz între două zone de măduvă. Punctul 1: osteoclastul gigant de pe marginea de jos coboară în travee și marginea se scobește (de la 0 la 90 px), lăsând o zonă palidă = lacuna Howship; se oprește. Punctul 2: pe marginea de sus, o bandă roz deschis (matrice nouă) crește în grosime cu 40 px sub șiragul de osteoblaste. Punctul 3: un osteoblast din șirag (al 6-lea) coboară 70 px în matricea nouă și devine osteocit turtit; locul lui din șirag rămâne gol.',
    points: [
      { h: 'Resorbția', d: ['osteoclastul distruge osul în contact cu el → !!lacuna Howship!!, mai palidă'] },
      { h: 'Osteoblastele', d: ['stau **în șiraguri pe marginea traveelor**'] },
      { h: 'Osteocitele', d: ['celule **în osteoplaste**, prinse în SF'] },
    ],
    xtra: 'Ce se întâmplă (manual): osteoblastele depun matrice nouă pe suprafața traveei; un osteoblast rămas închis în matricea lui devine osteocit. Osteoclastele resorb osul în zonele de remodelare. Așa se reface continuu osul.',
    beatDur: 7.5,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'spong', b: 'comp', l: 'os spongios HE (lama ta)', r: 'os compact șlefuit (lama 2)' }, kick: 'Lama 3 · Diagnostic diferențial', title: 'Os spongios HE vs. os compact șlefuit: 1 asemănare, 3 diferențe',
    hud: ['stânga: spongios', 'dreapta: compact'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **țesut osos haversian**, SF dură, în **lamele osoase**'] },
      { h: 'Preparatul', d: ['spongios: **decalcifiat, HE** → componenta organică, roz, cu celule', 'compact: !!uscat și șlefuit!! → componenta minerală, fără celule'] },
      { h: 'Arhitectura', d: ['spongios: **travee neregulate** + areole', 'compact: !!osteoane!! cu canal Havers și lamele concentrice'] },
      { h: 'Golurile', d: ['spongios: areole cu **măduvă roșie hematogenă**', 'compact: canale Havers / Volkmann și osteoplaste **negre**'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'spong' }, layout: 'script', kick: 'Lama 3 · La OSPE · ' + T3, title: 'Ce spui cu voce tare: osul spongios',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:20', tx: 'Preparatul este !!os spongios, colorat hematoxilină-eozină!!, obținut după **decalcifiere**; pe el studiez **componenta organică** a țesutului osos spongios.' },
      { tm: 'Ob. mic', at: '0:20–0:55', tx: 'Recunosc arhitectura osului spongios, cu aspect **buretos**: **trabecule (travee) osoase** de lungimi variabile, de obicei scurte, cu **orientare neregulată**, care delimitează cavități numite **areole**; areolele conțin !!măduvă roșie hematogenă!!.' },
      { tm: 'Ob. mare', at: '0:55–2:10', tx: 'Traveele au **SF demineralizată, eozinofilă**, cu aspect lamelar. Recunosc cele trei celule: **osteocitele**, în osteoplaste, turtite, lenticulare, cu puțină citoplasmă eozinofilă și nuclei hipercromi, ovalari; **osteoblastele**, dispuse **pe marginea traveelor în șiraguri**, cuboidale, ovalare sau triunghiulare, cu nuclei eucromi și citoplasmă bazofilă abundentă; și **osteoclastele**, puține, doar în zonele de remodelare, pe marginea areolelor: **celule gigante, multinucleate**, cu citoplasmă acidofilă și **numeroși nuclei hipocromi**. Zona lor de contact cu traveea, mai palidă, este !!lacuna Howship!!.' },
      { tm: 'DD', at: '2:10–2:50', tx: 'Îl diferențiez de **osul compact, uscat și șlefuit**. Asemănare: ambele sunt os haversian, în lamele. Diferențe: **preparatul** (decalcifiat HE, cu celule vs. șlefuit, mineral), **arhitectura** (travee vs. osteoane cu canal Havers), **golurile** (areole cu măduvă roșie vs. canale negre).' },
      { tm: 'Concluzia', at: '2:50–3:00', tx: 'Deci: **țesut osos spongios, colorație HE**.' },
    ],
    durs: [8, 12, 30, 14, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'spg2', W: 1149, H: 916, marks: [
      { x: 561, y: 443, rx: 140, ry: 160, lab: 'areolă cu măduvă roșie', ly: 628 },
      { x: 454, y: 229, rx: 60, ry: 30, lab: 'travee osoasă', ly: 282 },
      { x: 683, y: 618, rx: 45, lab: 'travee osoasă', ly: 684 },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mic · HE', title: 'Os spongios pe lamă: travee și areole',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 1 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Areolă', d: ['!!măduvă roșie!!: celule violet + vacuole albe'] },
      { h: 'Travee', d: ['roz, scurtă'] },
      { h: 'Travee', d: ['orientare neregulată'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'spgm', W: 1600, H: 916, marks: [
      { x: 1014, y: 265, rx: 48, lab: 'lamele osoase' },
      { x: 454, y: 718, rx: 26, lab: 'osteocit', ly: 768 },
      { x: 1075, y: 649, rx: 26, lab: 'osteocit', ly: 700 },
      { x: 1374, y: 764, rx: 45, ry: 32, lab: 'osteoblaste' },
      { x: 485, y: 380, rx: 115, lab: 'măduvă roșie' },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mare · HE', title: 'Osteocite și osteoblaste, pe micrografie',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 1 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Lamele osoase', d: ['în travee'] },
      { h: 'Osteocit', d: ['turtit, în osteoplast'] },
      { h: 'Osteocit', d: ['nucleu **hipercrom**'] },
      { h: 'Osteoblaste', d: ['!!șirag pe marginea traveei!!'] },
      { h: 'Măduvă roșie', d: ['în areolă'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'ocl', W: 1280, H: 960, marks: [
      { x: 642, y: 139, rx: 75, ry: 100, lab: 'osteoclast', ly: 268 },
      { x: 715, y: 562, rx: 70, ry: 92, lab: 'osteoclast', ly: 682 },
      { x: 960, y: 313, rx: 50, ry: 85, lab: 'lacuna Howship', ly: 425 },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mare · HE', title: 'Osteoclastele și lacuna Howship',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 1 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Osteoclast', d: ['!!gigant, multinucleat!!'] },
      { h: 'Osteoclast', d: ['citoplasmă **acidofilă**'] },
      { h: 'Lacuna Howship', d: ['zona de resorbție, mai palidă'] },
    ],
  },
  // ---------------- FINAL ----------------
  {
    scene: 'recap', kick: 'LP 1 · Recapitulare + capcane', title: 'Ce reții din fiecare lamă',
    hud: ['cele 3 lame'], anim: false, spec: 'Cele trei câmpuri desenate, fixe; rândul curent se încercuiește.',
    table: {
      head: ['Lama', 'Ob. mic', 'Ob. mare', 'DD'],
      rows: [
        ['Cartilaj hialin · **HE** · trahee', 'tunica mijlocie; SF **palid albăstruie**; pericondru', 'condrocite în condroplaste; !!grupuri izogene axiale / coronare!!; matrice teritorială', 'os spongios HE (lama 3)'],
        ['Os compact · **uscat și șlefuit**', '!!osteoane!!: canal Havers negru + 8–15 lamele; Volkmann; interhaversiene', 'osteoplaste cu canalicule: **păianjen**', 'os spongios HE (lama 3)'],
        ['Os spongios · **HE** · decalcifiat', 'travee neregulate + **areole cu măduvă roșie**', 'osteocite; osteoblaste în șiraguri; !!osteoclaste în lacuna Howship!!', 'os compact (lama 2)'],
      ],
    },
    warn: 'Capcane: **Volkmann nu are lamele concentrice** (Havers are). Pe osul șlefuit **nu există celule**, doar lacune negre; celulele **osoase** le vezi doar pe osul spongios HE. **Axial** = una peste alta, **coronar** = în inel. Între pericondru și cartilaj **nu e limită netă**.',
    beatDur: 6,
  },
  {
    scene: 'atlas', sceneOpts: { img: 'conspect', W: 1240, H: 1754, marks: [] },
    kick: 'LP 1 · Conspect pentru caiet', title: 'Ce scrii și ce desenezi în caiet',
    hud: ['conspect · fundal alb'], anim: false, spec: 'Pagina de conspect, fixă: textul sus și cele trei lame desenate simplu, cu legendă numerotată.',
    points: [
      { h: 'Textul (sub 100 de cuvinte)', d: ['îl copiezi sus, pe pagină'] },
      { h: 'Cele trei desene', d: ['cartilaj hialin (HE), os compact șlefuit, os spongios (HE), cu !!liniile spre numere!! și legenda alături'] },
    ],
    why: 'Pagina se poate printa: PDF-ul cu conspectul e lângă deck, pe site.',
    beatDur: 6,
  },
];

// Poza reală, încercuită, pentru fiecare punct (colțul animației)
const P = (img, cap) => ({ img, cap });
const INS = {
  cartRec: [P('z_trah_0', 'Mucoasa pe lamă'), P('z_trah_1', 'Submucoasa cu glande pe lamă'), P('z_trah_2', 'Cartilajul hialin pe lamă'), P('z_trah_3', 'Pericondrul pe lamă'), P('z_trah_4', 'Adventiția pe lamă')],
  perich: [P('z_per_0', 'Pericondrul fibro-vascular'), P('z_per_1', 'Pericondrul celular'), P('z_per_1', 'Condroblaste lenticulare'), P('per', 'Trecerea treptată spre cartilaj')],
  cartMare: [P('z_carm_3', 'SF palid bazofilă'), P('z_carm_4', 'Condrocit în condroplast'), P('z_carm_0', 'Grup izogen axial pe lamă'), P('z_carm_1', 'Grup izogen coronar pe lamă'), P('z_carm_2', 'Matricea teritorială pe lamă')],
  cartWhy: [P('z_per_1', 'Condroblaste în pericondru'), P('z_carm_4', 'Condrocit în condroplast'), P('z_carm_0', 'Grup axial pe lamă'), P('z_carm_1', 'Grup coronar pe lamă')],
  compRec: [P('z_osc_0', 'Canal Havers pe lamă'), P('z_osc_1', 'Lamele concentrice pe lamă'), P('z_osc_2', 'Canal Volkmann pe lamă'), P('z_osc_3', 'Sistem interhaversian pe lamă'), P('z_osc_4', 'Osteon pe lamă')],
  compMare: [P('z_osp_0', 'Canal Havers la ob. mare'), P('z_osp_1', 'Osteoplast pe lamă'), P('z_osp_2', 'Canalicule: „păianjen”')],
  compWhy: [P('osc', 'Osteoane pe lamă'), P('osc', 'Inelele pe secțiune'), P('z_osc_2', 'Volkmann pe lamă'), P('z_osp_2', 'Goluri negre pe lamă')],
  spongRec: [P('z_spg2_0', 'Areolă cu măduvă roșie'), P('z_spg2_1', 'Travee pe lamă'), P('spg2', 'Aspect buretos pe lamă')],
  spongMare: [P('z_spgm_0', 'Lamele osoase pe lamă'), P('z_spgm_1', 'Osteocit pe lamă'), P('z_spgm_3', 'Osteoblaste pe lamă'), P('z_ocl_0', 'Osteoclast pe lamă')],
  spongWhy: [P('z_ocl_2', 'Lacuna Howship pe lamă'), P('z_spgm_3', 'Osteoblaste în șirag'), P('z_spgm_2', 'Osteocit în osteoplast')],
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
    scene: 'ospe', kick: 'Recapitulare · LP 1 · Start', title: 'Recapitularea LP 1: trei stații, în ordinea fișei',
    hud: ['secțiunea de recapitulare'], anim: false, spec: 'Ceasul stației de 7 min, fix; faza punctului se aprinde (recunoaștere → descriere → DD).',
    points: [
      { h: 'Lama + colorația · 1 p, eliminatoriu', d: ['prima frază: !!organul + colorația!!', 'pe slide-ul fiecărei lame vezi întâi poza de la ob. mic, fără cercuri'] },
      { h: 'Descrierea · max 6 p', d: ['ob. mic (arhitectura), apoi ob. mare (celulele)', 'cercurile se aprind pe poza reală, în ordinea în care le spui'] },
      { h: 'DD · 2 p', d: ['!!o singură altă lamă!!: 1 asemănare + 3 diferențe', 'jos, cele două poze față în față'] },
    ],
    xtra: '',
    beatDur: 6,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 1 · Cartilaj hialin · HE · trahee', title: 'Stația pe scurt: cartilajul hialin',
    hud: [], anim: false, spec: 'Pozele reale, fixe: ob. mic (trahee), ob. mare (pericondru + cartilaj), apoi traheea față în față cu osul spongios; camera trece pe rândul punctului, cercurile de pe atlas se aprind la descriere.',
    sceneOpts: stat(ph('trah', 'ob. mic · HE · trahee'), [ph('per', 'ob. mare · pericondrul'), ph('carm', 'ob. mare · cartilajul')], [ph('trah', 'lama ta: cartilaj hialin', 1), ph('spg2', 'DD: os spongios HE', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['!!cartilaj hialin!!, secțiune prin **trahee**, colorație !!HE!!'] },
      { h: 'Ob. mic', d: ['**tunica mijlocie** a traheei; SF **omogenă, palid albăstruie**', 'condrocite izolate sau în grup; **pericondru** la periferie'] },
      { h: 'Ob. mare · pericondrul', d: ['**fibro-vascular** afară, **celular** înăuntru (condroblaste lenticulare, paralele cu suprafața); trecere treptată spre cartilaj'] },
      { h: 'Ob. mare · cartilajul', d: ['condrocite în **condroplaste**, nucleu hipercrom; !!grupuri izogene axiale / coronare!!', '**matricea teritorială**, mai închisă, în jurul grupului; interteritorială, mai palidă'] },
      { h: 'DD: os spongios HE', d: ['asemănare: SF abundentă, celule în **lacune**', 'SF **semidură, bazofilă** vs. dură, eozinofilă · condrocite în grupuri izogene vs. osteocite, osteoblaste, osteoclaste · pericondru vs. !!travee + areole cu măduvă roșie!!'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 2 · Os compact · uscat și șlefuit', title: 'Stația pe scurt: osul compact',
    hud: [], anim: false, spec: 'Pozele reale, fixe: osteoane la ob. mic, osteoplaste la ob. mare, apoi osul compact față în față cu osul spongios; camera trece pe rândul punctului.',
    sceneOpts: stat(ph('osc', 'ob. mic · os uscat și șlefuit'), [ph('osp', 'ob. mare · osteoplastele')], [ph('osc', 'lama ta: os compact șlefuit', 1), ph('spg2', 'DD: os spongios HE', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['!!os uscat și șlefuit!!: țesut osos haversian **compact**, componenta **minerală**'] },
      { h: 'Ob. mic', d: ['**osteoane**: !!canal Havers!! negru + **8–15 lamele concentrice**', '**Volkmann**: oblice sau transversale, fără lamele; **interhaversiene**: lamele arcuate'] },
      { h: 'Ob. mare', d: ['**osteoplaste** negre, lenticulare, pe marginea lamelelor', '**canalicule** ramificate, care le leagă: !!aspect de păianjen!!'] },
      { h: 'DD: os spongios HE', d: ['asemănare: **os haversian**, SF dură, în lamele', 'șlefuit, mineral, fără celule vs. decalcifiat HE, cu celule · osteoane vs. travee neregulate · !!canale negre vs. areole cu măduvă roșie!!'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 3 · Os spongios · HE', title: 'Stația pe scurt: osul spongios',
    hud: [], anim: false, spec: 'Pozele reale, fixe: travee și areole la ob. mic, celulele osoase la ob. mare, apoi osul spongios față în față cu osul compact; camera trece pe rândul punctului.',
    sceneOpts: stat(ph('spg2', 'ob. mic · HE · os spongios'), [ph('spgm', 'ob. mare · osteocite, osteoblaste'), ph('ocl', 'ob. mare · osteoclastele')], [ph('spg2', 'lama ta: os spongios HE', 1), ph('osc', 'DD: os compact șlefuit', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['!!os spongios, colorat HE!!, după **decalcifiere** (componenta organică)'] },
      { h: 'Ob. mic', d: ['aspect **buretos**: **travee** scurte, cu orientare neregulată', 'delimitează **areole** cu !!măduvă roșie hematogenă!!'] },
      { h: 'Ob. mare · traveea', d: ['SF **demineralizată, eozinofilă**, lamelară', '**osteocite** turtite în osteoplaste; **osteoblaste** în șiraguri pe margine'] },
      { h: 'Ob. mare · osteoclastele', d: ['**gigante, multinucleate**, nuclei hipocromi, pe marginea areolelor', 'zona de contact, mai palidă: !!lacuna Howship!!'] },
      { h: 'DD: os compact șlefuit', d: ['asemănare: os haversian, în lamele', 'decalcifiat HE, cu celule vs. șlefuit, mineral · !!travee vs. osteoane cu canal Havers!! · areole cu măduvă vs. canale negre'] },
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
  r0.xtra = `Cum o folosești (~25 min): pe fiecare lamă citești stația pe scurt, apoi spui scriptul cu voce tare, cu cronometrul. Unde te încurci: scriptul complet e pe sl. ${scr('cart')}, ${scr('comp')}, ${scr('spong')}; pozele încercuite, pe slide-urile „Pe lama reală”. La final: tabelul cu capcanele (sl. ${atRecap + REC.length + 1}) și conspectul (sl. ${last}).`;
  REC.slice(1).forEach((s, k) => { s.hud = [`scriptul complet: sl. ${scr(['cart', 'comp', 'spong'][k])}`]; });
}
GLOS.push(['sl.', 'slide-ul'], ['min', 'minute'], ['vs.', 'față de (versus)']);
