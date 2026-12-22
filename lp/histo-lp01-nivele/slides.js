// Histo LP 1 · Modulul 2 · țesutul conjunctiv (III): cartilaj hialin, os compact, os spongios. PE NIVELURI.
// Textul vine din LP 1 oficial (Disciplina de Histologie, UMFST, an II, modulul II, 2026–2027) și din tematica modulului;
// e textul deck-ului histo-lp01-anim, neschimbat. Aici e doar împărțirea pe niveluri și stațiile (jos, la NIVELE).
// `xtra` = avertisment scurt (chenarul albastru), nu materie.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['HE', 'colorația hematoxilină-eozină'], ['OSPE', 'examen practic structurat pe stații'],
  ['DD', 'diagnostic diferențial'], ['SF', 'substanța fundamentală'], ['EN', 'termenul în engleză'], ['LA', 'termenul în latină'], ['ob.', 'obiectivul'], ['p', 'puncte'], ['M2', 'Modulul 2'], ['PDF', 'fișier de document, pentru printat'], ['min', 'minute'], ['vs.', 'față de (versus)'],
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

const S = [
  {
    scene: 'basics', kick: 'LP 1 · Noțiuni de bază', title: 'Cartilaj = SF semidură; os = SF dură, văzută în două feluri',
    hud: ['țesut conjunctiv (III)'], anim: false, spec: 'Cele trei câmpuri fixe; câmpul punctului se încercuiește.',
    points: [
      { h: 'Cartilajul hialin', d: ['SF **semidură, abundentă** + puține fibre de colagen și/sau elastice, !!mascate de SF!!', 'celule: **condroblaste** (în activitate, produc cartilajul) și **condrocite** (în repaus)'] },
      { h: 'Țesutul osos', d: ['țesut conjunctiv cu !!SF dură!!', 'celule proprii: **osteoblaste, osteocite, osteoclaste**'] },
      { h: 'Două preparate de os', d: ['**uscat și șlefuit**: se vede doar !!componenta minerală!!', '**decalcifiat, HE**: vezi componenta organică (cu celule)'] },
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
    xtra: 'Presupus: fișa e cea oficială a disciplinei (Histologie, „O.S.P.E. – Fișa de evaluare”); pentru M2 nu a apărut una nouă.',
    beatDur: 6,
  },
  // ---------------- LAMA 1 · CARTILAJ HIALIN ----------------
  {
    scene: 'cartRec', kick: 'Lama 1 · Cartilaj hialin · ' + T1, title: 'La ob. mic: cartilajul e tunica din mijloc a traheei',
    hud: ['Lama 1 din 3', '<b>HE</b> · trahee'], anim: false, spec: 'Secțiune fixă prin peretele traheei, din lumen spre exterior: mucoasa, submucoasa, cartilajul hialin, pericondrul, adventiția; tunica punctului se încercuiește.',
    points: [
      { h: 'Mucoasa', d: [] },
      { h: 'Submucoasa', d: [] },
      { h: 'Cartilajul hialin', d: ['!!în tunica mijlocie a peretelui traheei!!', 'SF **omogenă, palid albăstruie**, cu condrocite izolate sau în grup'] },
      { h: 'Pericondrul', d: ['la periferia cartilajului, !!de o parte și de cealaltă!!: învelește cartilajul'] },
      { h: 'Adventiția', d: [] },
    ],
    why: 'Pe lamă cauți banda **albastru-pal** din mijlocul peretelui: SF omogenă, palid albăstruie, cu condrocite izolate sau în grup.',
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
    scene: 'cartWhy', kick: 'Lama 1 · Unde stă fiecare celulă · ' + T1, title: 'Condroblaste, condrocite și grupuri izogene',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Desen fix: pericondrul celular cu condroblaste (sus), un condrocit în condroplast, un grup axial (una peste alta), un grup coronar (în inel) cu matrice teritorială; structura punctului se încercuiește.',
    points: [
      { h: 'Condroblastul produce cartilajul', d: ['celulă **în activitate**, din pericondrul celular: !!sintetizează matricea extracelulară!!'] },
      { h: 'Condrocitul = celula în repaus', d: ['stă în lacuna lui din SF: **condroplastul**'] },
      { h: 'Grupul axial', d: ['celulele grupului stau **una peste alta**'] },
      { h: 'Grupul coronar + matricea teritorială', d: ['celulele stau **în inel**; în jur, SF condensată, !!mai intens bazofilă!!'] },
    ],
    beatDur: 7.5,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'cart', b: 'spong', l: 'cartilaj hialin (lama ta)', r: 'os spongios HE (lama 3)' }, kick: 'Lama 1 · Diagnostic diferențial', title: 'Cartilaj hialin vs. os spongios: 1 asemănare, 3 diferențe',
    hud: ['stânga: cartilaj', 'dreapta: os spongios'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['ambele: țesut conjunctiv cu celule în **lacune** (condroplaste / osteoplaste), colorație HE'] },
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
      { tm: 'Ob. mare', at: '1:00–2:10', tx: 'Pericondrul are două straturi: **extern, fibro-vascular** (fibre de colagen, puține fibrocite, vase) și **intern, celular**, cu **condroblaste** lenticulare, paralele cu suprafața, cu citoplasmă bazofilă și nucleu ovalar, eucrom; trecerea spre cartilaj e **treptată**. Cartilajul are **SF abundentă, neomogenă, palid bazofilă**; fibrele de colagen nu se disting. Celulele sunt **condroblastele**, în activitate, care produc cartilajul, și **condrocitele**, în repaus. Condrocitele, **rotunde sau ovalare (poligonale în grup)**, stau în **condroplaste**, au citoplasmă bazofilă și nucleu **hipercrom**; sunt izolate sau în !!grupuri izogene!! de 3–8 celule, **axiale** (ca monedele într-un fișic) sau **coronare** (în inel). În jur, SF formează **matricea teritorială**, mai intens bazofilă; între grupuri, **matricea interteritorială**, mai palidă.' },
      { tm: 'DD', at: '2:10–2:50', tx: 'Îl diferențiez de **osul spongios, colorat HE**. Asemănare: țesut conjunctiv cu celule în lacune (condroplaste / osteoplaste), colorație HE. Diferențe: **SF** (semidură, bazofilă vs. dură, eozinofilă, lamelară), **celulele** (condrocite în grupuri izogene vs. osteocite turtite, osteoblaste și osteoclaste), **organizarea** (placă cu pericondru vs. travee și areole cu măduvă roșie).' },
      { tm: 'Concluzia', at: '2:50–3:00', tx: 'Deci: **țesut cartilaginos hialin, trahee, colorație HE**.' },
    ],
    durs: [8, 14, 32, 16, 5],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'trah', W: 1600, H: 916, marks: [
      { x: 734, y: 183, rx: 95, ry: 60, lab: 'mucoasa', lx: 734, ly: 265 },
      { x: 979, y: 366, rx: 95, ry: 70, lab: 'submucoasa', lx: 979, ly: 448 },
      { x: 627, y: 595, rx: 210, ry: 85, lab: 'cartilaj hialin', lx: 627, ly: 705 },
      { x: 215, y: 214, rx: 36, lab: 'pericondru', lx: 215, ly: 296, also: [{ x: 57, y: 590, rx: 36 }] },
      { x: 1040, y: 794, rx: 160, ry: 50, lab: 'adventiția', lx: 1040, ly: 876 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mic · HE', title: 'Traheea: unde e cartilajul și ce e în jurul lui',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală a lamei (LP 1 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Mucoasa', d: [] },
      { h: 'Submucoasa', d: [] },
      { h: 'Cartilajul hialin', d: ['!!banda albăstruie din mijloc!!'] },
      { h: 'Pericondrul', d: ['la marginea cartilajului'] },
      { h: 'Adventiția', d: ['roz'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'per', W: 1014, H: 904, marks: [
      { x: 211, y: 421, rx: 32, ry: 95, rot: 0.25, lab: 'pericondru fibro-vascular', lx: 211, ly: 502 },
      { x: 326, y: 640, rx: 32, lab: 'pericondru celular', lx: 326, ly: 694 },
      { x: 495, y: 527, rx: 105, lab: 'cartilaj', lx: 495, ly: 635 },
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
      { x: 179, y: 184, rx: 74, lab: 'grup izogen axial', lx: 179, ly: 266 },
      { x: 888, y: 528, rx: 72, lab: 'grup izogen coronar', lx: 888, ly: 610 },
      { x: 1036, y: 306, rx: 48, lab: 'matrice teritorială', lx: 1036, ly: 114 },
      { x: 1224, y: 667, rx: 52, lab: 'matrice interteritorială', lx: 1224, ly: 749 },
      { x: 1475, y: 322, rx: 38, lab: 'condrocit izolat', lx: 1475, ly: 420 },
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
    why: 'Preparatul se obține prin **uscarea și șlefuirea** osului până la câțiva milimetri, ca să încapă sub lamelă. Pe el se studiază !!componenta minerală!! a osului.',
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
    scene: 'compWhy', kick: 'Lama 2 · Osteonul · ' + T2, title: 'Osteonul pe secțiune transversală: canal, lamele, osteoplaste',
    hud: ['ob. mic'], anim: false, spec: 'Desen fix: două osteoane pe secțiune transversală, unite de un canal Volkmann; structura punctului se încercuiește.',
    points: [
      { h: 'Canalul Havers', d: ['spațiu rotund, central, **negru**'] },
      { h: 'Lamelele osoase', d: ['!!8–15 lamele osoase concentrice!! în jurul canalului'] },
      { h: 'Osteoplastele', d: ['lacune pe marginea lamelelor, **negre**, cu canalicule'] },
      { h: 'Canalele Volkmann', d: ['oblice sau transversale: **leagă canalele haversiene** între ele'] },
    ],
    beatDur: 7.5,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'comp', b: 'spong', l: 'os compact șlefuit (lama ta)', r: 'os spongios HE (lama 3)' }, kick: 'Lama 2 · Diagnostic diferențial', title: 'Os compact șlefuit vs. os spongios HE: 1 asemănare, 3 diferențe',
    hud: ['stânga: compact', 'dreapta: spongios'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **țesut osos haversian**, SF dură, dispusă în **lamele osoase**'] },
      { h: 'Preparatul', d: ['compact: **uscat și șlefuit**, !!doar componenta minerală!!', 'spongios: **decalcifiat, HE**, componenta organică, cu celule'] },
      { h: 'Arhitectura', d: ['compact: **osteoane** (canal Havers + lamele concentrice) + Volkmann + interhaversiene', 'spongios: **travee scurte, neregulate**, care delimitează areole'] },
      { h: 'Ce e în goluri', d: ['compact: canale și osteoplaste **negre**, cu canalicule', 'spongios: !!areole cu măduvă roșie hematogenă!!; osteocite în osteoplaste'] },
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
      { tm: 'DD', at: '2:15–2:50', tx: 'Îl diferențiez de **osul spongios, colorat HE**. Asemănare: ambele sunt os haversian, cu lamele osoase. Diferențe: **preparatul** (uscat-șlefuit, se vede componenta minerală vs. decalcifiat HE, cu celule), **arhitectura** (osteoane vs. travee neregulate), **golurile** (canale negre vs. areole cu măduvă roșie).' },
      { tm: 'Concluzia', at: '2:50–3:00', tx: 'Deci: **țesut osos haversian compact, os uscat și șlefuit**.' },
    ],
    durs: [7, 25, 16, 14, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'osc', W: 1600, H: 916, marks: [
      { x: 956, y: 535, rx: 26, lab: 'canal Havers', lx: 956, ly: 617 },
      { x: 956, y: 535, rx: 95, lab: 'lamele concentrice', dash: true, lx: 956, ly: 727 },
      { x: 355, y: 355, rx: 110, ry: 32, rot: -0.5, lab: 'canal Volkmann', lx: 355, ly: 450 },
      { x: 1153, y: 144, rx: 38, lab: 'sistem interhaversian', lx: 1033, ly: 226 },
      { x: 1412, y: 464, rx: 110, lab: 'osteon', lx: 1412, ly: 601 },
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
      { x: 831, y: 80, rx: 75, lab: 'canal Havers', lx: 831, ly: 190 },
      { x: 374, y: 450, rx: 32, ry: 24, lab: 'osteoplast', lx: 420, ly: 515 },
      { x: 278, y: 643, rx: 46, lab: 'canalicule: „păianjen”', bx: -80, by: 30, lx: 278, ly: 725 },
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
    scene: 'spongWhy', kick: 'Lama 3 · Unde stă fiecare celulă · ' + T3, title: 'Osteoclaste, osteoblaste, osteocite: unde stă fiecare',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Desen fix: o travee roz, un osteoclast pe marginea areolei în lacuna Howship, osteoblaste în șirag pe margine, osteocite în osteoplaste; celula punctului se încercuiește.',
    points: [
      { h: 'Osteoclastele', d: ['pe marginea areolelor, în contact cu traveea: !!zonă de resorbție osoasă = lacuna Howship!!, mai palidă'] },
      { h: 'Osteoblastele', d: ['stau **în șiraguri pe marginea traveelor**'] },
      { h: 'Osteocitele', d: ['celule **dispuse în osteoplaste**'] },
    ],
    beatDur: 7.5,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'spong', b: 'comp', l: 'os spongios HE (lama ta)', r: 'os compact șlefuit (lama 2)' }, kick: 'Lama 3 · Diagnostic diferențial', title: 'Os spongios HE vs. os compact șlefuit: 1 asemănare, 3 diferențe',
    hud: ['stânga: spongios', 'dreapta: compact'], anim: false, spec: 'Două câmpuri fixe față în față; criteriul punctului se încercuiește.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **țesut osos haversian**, SF dură, în **lamele osoase**'] },
      { h: 'Preparatul', d: ['spongios: **decalcifiat, HE** → componenta organică, roz, cu celule', 'compact: !!uscat și șlefuit!! → se vede doar componenta minerală'] },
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
      { x: 561, y: 443, rx: 140, ry: 160, lab: 'areolă cu măduvă roșie', lx: 561, ly: 663 },
      { x: 454, y: 229, rx: 60, ry: 30, lab: 'travee osoasă', lx: 368, ly: 284 },
      { x: 683, y: 618, rx: 45, lab: 'travee osoasă', lx: 683, ly: 755 },
    ] },
    kick: 'Lama 3 · Pe lama reală · Ob. mic · HE', title: 'Os spongios pe lamă: travee și areole',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 1 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Areolă', d: ['!!măduvă roșie!!'] },
      { h: 'Travee', d: ['roz, scurtă'] },
      { h: 'Travee', d: ['orientare neregulată'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'spgm', W: 1600, H: 916, marks: [
      { x: 1014, y: 265, rx: 48, lab: 'lamele osoase', lx: 1014, ly: 347 },
      { x: 454, y: 718, rx: 26, lab: 'osteocit', lx: 454, ly: 800 },
      { x: 1075, y: 649, rx: 26, lab: 'osteocit', lx: 1075, ly: 731 },
      { x: 1374, y: 764, rx: 45, ry: 32, lab: 'osteoblaste', lx: 1374, ly: 846 },
      { x: 485, y: 380, rx: 115, lab: 'măduvă roșie', lx: 485, ly: 517 },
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
      { x: 642, y: 139, rx: 75, ry: 100, lab: 'osteoclast', lx: 642, ly: 254 },
      { x: 715, y: 562, rx: 70, ry: 92, lab: 'osteoclast', lx: 715, ly: 677 },
      { x: 960, y: 313, rx: 50, ry: 85, lab: 'lacuna Howship', lx: 960, ly: 428 },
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
    warn: 'Capcane: **Volkmann nu are lamele concentrice** (Havers are). Pe osul șlefuit se vede **doar componenta minerală** (lacune negre); celulele **osoase** le studiezi pe osul spongios HE. **Axial** = una peste alta, **coronar** = în inel. Între pericondru și cartilaj **nu e limită netă**.',
    beatDur: 6,
  },
  {
    scene: 'atlas', sceneOpts: { img: 'conspect', W: 1240, H: 1754, marks: [] },
    kick: 'LP 1 · Conspect pentru caiet', title: 'Ce scrii și ce desenezi în caiet',
    hud: ['conspect · fundal alb'], anim: false, spec: 'Pagina de conspect, fixă: textul sus și cele trei lame desenate simplu, cu legendă numerotată.',
    points: [
      { h: 'Textul', d: ['îl copiezi sus, pe pagină'] },
      { h: 'Cele trei desene', d: ['!!cartilaj hialin (HE), os compact șlefuit, os spongios (HE)!!, cu liniile spre numere și legenda alături'] },
    ],
    why: 'Pagina se poate printa: PDF-ul cu conspectul e lângă deck, pe site.',
    beatDur: 6,
  },
];

// Poza reală, încercuită, pentru fiecare punct (colțul animației)
const P = (img, cap) => ({ img, cap });
const INS = {
  cartRec: [P('z_trah_0', 'Mucoasa pe lamă'), P('z_trah_1', 'Submucoasa pe lamă'), P('z_trah_2', 'Cartilajul hialin pe lamă'), P('z_trah_3', 'Pericondrul pe lamă'), P('z_trah_4', 'Adventiția pe lamă')],
  perich: [P('z_per_0', 'Pericondrul fibro-vascular'), P('z_per_1', 'Pericondrul celular'), P('z_per_1', 'Condroblaste lenticulare'), P('per', 'Trecerea treptată spre cartilaj')],
  cartMare: [P('z_carm_3', 'SF palid bazofilă'), P('z_carm_4', 'Condrocit în condroplast'), P('z_carm_0', 'Grup izogen axial pe lamă'), P('z_carm_1', 'Grup izogen coronar pe lamă'), P('z_carm_2', 'Matricea teritorială pe lamă')],
  cartWhy: [P('z_per_1', 'Condroblaste în pericondru'), P('z_carm_4', 'Condrocit în condroplast'), P('z_carm_0', 'Grup axial pe lamă'), P('z_carm_1', 'Grup coronar pe lamă')],
  compRec: [P('z_osc_0', 'Canal Havers pe lamă'), P('z_osc_1', 'Lamele concentrice pe lamă'), P('z_osc_2', 'Canal Volkmann pe lamă'), P('z_osc_3', 'Sistem interhaversian pe lamă'), P('z_osc_4', 'Osteon pe lamă')],
  compMare: [P('z_osp_0', 'Canal Havers la ob. mare'), P('z_osp_1', 'Osteoplast pe lamă'), P('z_osp_2', 'Canalicule: „păianjen”')],
  compWhy: [P('z_osc_0', 'Canal Havers pe lamă'), P('z_osc_1', 'Lamele concentrice pe lamă'), P('z_osp_1', 'Osteoplast pe lamă'), P('z_osc_2', 'Canal Volkmann pe lamă')],
  spongRec: [P('z_spg2_0', 'Areolă cu măduvă roșie'), P('z_spg2_1', 'Travee pe lamă'), P('spg2', 'Aspect buretos pe lamă')],
  spongMare: [P('z_spgm_0', 'Lamele osoase pe lamă'), P('z_spgm_1', 'Osteocit pe lamă'), P('z_spgm_3', 'Osteoblaste pe lamă'), P('z_ocl_0', 'Osteoclast pe lamă')],
  spongWhy: [P('z_ocl_2', 'Lacuna Howship pe lamă'), P('z_spgm_3', 'Osteoblaste în șirag'), P('z_spgm_2', 'Osteocit în osteoplast')],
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
  id: 'histo-lp01', materie: 'histo', materieNume: 'Histologie', modul: 2, scurt: 'LP 1',
  titlu: 'LP 1 · Țesutul conjunctiv (III): cartilaj și os',
  final: sl('recap'), // după runda de stații: tabelul cu toate lamele și capcanele
};

export const NIVELE = [
  { id: 'baza', titlu: 'Baza: cartilaj și os', minute: 5, slides: sl('basics', 'ospe', 'at-conspect'), statie: null },
  {
    id: 'cartilaj', titlu: 'Cartilajul hialin', minute: 17,
    slides: sl('cartRec', 'perich', 'cartMare', 'cartWhy', 'at-trah', 'at-per', 'at-carm', 'dd-cart', 'script-cart'),
    statie: statie('at-trah', [
      I('Recunoașterea', 'țesut cartilaginos hialin, trahee, colorație hematoxilină-eozină', 'script-cart', { elim: true }),
      I('Ob. mic', 'peretele traheei: mucoasa, submucoasa, cartilajul hialin în tunica mijlocie, adventiția', 'cartRec'),
      I('Ob. mic', 'substanța fundamentală a cartilajului la obiectivul mic: omogenă, palid albăstruie, cu condrocite izolate sau în grup', 'cartRec'),
      I('Ob. mic', 'pericondrul: la periferia cartilajului, de o parte și de cealaltă, îl învelește', 'cartRec'),
      I('Ob. mare', 'pericondrul extern, fibro-vascular: fibre de colagen, puține fibrocite, vase sangvine', 'perich'),
      I('Ob. mare', 'pericondrul intern, celular: condroblaste, care sintetizează matricea extracelulară; de la pericondru la cartilaj trecerea e treptată, fără limită precisă', 'perich'),
      I('Ob. mare', 'condroblastele: lenticulare, paralele cu suprafața cartilajului, citoplasmă bazofilă, nucleu ovalar alungit, eucrom', 'perich'),
      I('Ob. mare', 'condroblaste: celule în activitate, care produc cartilajul; condrocite: celule în repaus', 'cartWhy'),
      I('Ob. mare', 'substanța fundamentală a cartilajului la obiectivul mare: abundentă, neomogenă, palid bazofilă; fibrele de colagen nu se disting, sunt foarte fine', 'cartMare'),
      I('Ob. mare', 'condrocitele: în condroplaste, rotunde sau ovalare (poligonale în grup), citoplasmă bazofilă, nucleu rotund sau ovalar, hipercrom', 'cartMare'),
      I('Ob. mare', 'grupurile izogene: 3–8 celule, axiale (una peste alta) sau coronare (în inel)', 'cartMare'),
      I('Ob. mare', 'matricea teritorială, în jurul condrocitelor izolate și al grupurilor, mai intens bazofilă; cea interteritorială, între grupuri, mai palidă', 'cartMare'),
      I('DD', 'lama de comparat cu cartilajul hialin: osul spongios, colorat cu hematoxilină-eozină', 'script-cart'),
      I('DD', 'asemănarea dintre cartilaj și os spongios: ambele sunt țesut conjunctiv cu celule în lacune (condroplaste / osteoplaste), colorație hematoxilină-eozină', 'dd-cart'),
      I('DD', 'diferența de substanță fundamentală: cartilaj semidură, palid bazofilă; os spongios demineralizată, eozinofilă, lamelară', 'dd-cart'),
      I('DD', 'diferența de celule: cartilaj, condrocite izolate sau în grupuri izogene; os, osteocite turtite, osteoblaste, osteoclaste', 'dd-cart'),
      I('DD', 'diferența de organizare: cartilaj cu pericondru; os spongios cu travee și areole cu măduvă roșie', 'dd-cart'),
    ]),
  },
  {
    id: 'compact', titlu: 'Osul compact', minute: 13,
    slides: sl('compRec', 'compMare', 'compWhy', 'at-osc', 'at-osp', 'dd-comp', 'script-comp'),
    statie: statie('at-osc', [
      I('Recunoașterea', 'țesut osos haversian compact, os uscat și șlefuit', 'script-comp', { elim: true }),
      I('Ob. mic', 'osul compact e format din sisteme haversiene (osteoane) și interhaversiene', 'script-comp'),
      I('Ob. mic', 'preparatul uscat și șlefuit de os compact arată componenta minerală a osului', 'compRec'),
      I('Ob. mic', 'osteonul: în centru, canalul Havers, un spațiu rotund, negru', 'compRec'),
      I('Ob. mic', 'osteonul: 8–15 lamele osoase concentrice în jurul canalului Havers', 'compRec'),
      I('Ob. mic', 'canalele Volkmann: diametru mare, oblice sau transversale, negre; leagă canalele haversiene și nu au lamele în jur', 'compRec'),
      I('Ob. mic', 'sistemele interhaversiene: lamele arcuate, cu osteoplaste, care leagă osteoanele', 'compRec'),
      I('Ob. mare', 'osteoplastele: lacune lenticulare negre, săpate în substanța fundamentală, pe marginea lamelelor', 'compMare'),
      I('Ob. mare', 'canaliculele osteoplastelor: lungi, subțiri, ramificate, negre, în toate sensurile: aspect de păianjen', 'compMare'),
      I('Ob. mare', 'prin canalicule, osteoplastele vecine comunică între ele', 'compMare'),
      I('DD', 'lama de comparat cu osul compact: osul spongios, colorat cu hematoxilină-eozină', 'script-comp'),
      I('DD', 'asemănarea dintre osul compact și cel spongios: ambele sunt os haversian, cu lamele osoase', 'dd-comp'),
      I('DD', 'diferența de preparat: compactul e uscat și șlefuit, se vede doar componenta minerală; spongiosul e decalcifiat și colorat, cu celule', 'dd-comp'),
      I('DD', 'diferența de arhitectură: compactul are osteoane; spongiosul are travee neregulate', 'dd-comp'),
      I('DD', 'diferența din goluri: compactul are canale și osteoplaste negre; spongiosul are areole cu măduvă roșie', 'dd-comp'),
    ]),
  },
  {
    id: 'spongios', titlu: 'Osul spongios', minute: 18,
    slides: sl('spongRec', 'spongMare', 'spongWhy', 'at-spg2', 'at-spgm', 'at-ocl', 'dd-spong', 'script-spong', 'recap'),
    statie: statie('at-spg2', [
      I('Recunoașterea', 'țesut osos spongios, colorație hematoxilină-eozină', 'script-spong', { elim: true }),
      I('Ob. mic', 'preparatul de os spongios e obținut prin decalcifiere: se vede componenta organică', 'spongRec'),
      I('Ob. mic', 'traveele osoase: de lungimi variabile, de obicei scurte, cu orientare neregulată', 'spongRec'),
      I('Ob. mic', 'areolele, cavitățile dintre travee: conțin măduvă roșie hematogenă', 'spongRec'),
      I('Ob. mic', 'aspectul de ansamblu al osului spongios: buretos, domină spațiile medulare, osul e mai redus', 'spongRec'),
      I('Ob. mare', 'substanța fundamentală a traveelor: demineralizată, eozinofilă, cu aspect lamelar', 'spongMare'),
      I('Ob. mare', 'osteocitele: în osteoplaste, turtite, lenticulare, puțină citoplasmă eozinofilă, nuclei hipercromi, ovalari', 'spongMare'),
      I('Ob. mare', 'osteoblastele: pe marginea traveelor, în șiraguri', 'spongMare'),
      I('Ob. mare', 'osteoblastele: cuboidale, ovalare sau triunghiulare, nuclei ovalari eucromi, citoplasmă bazofilă abundentă', 'spongMare'),
      I('Ob. mare', 'osteoclastele: puține, doar în zonele de remodelare, pe marginea areolelor, lipite de travee', 'spongMare'),
      I('Ob. mare', 'osteoclastele: celule gigante, multinucleate, citoplasmă acidofilă, mulți nuclei hipocromi', 'spongMare'),
      I('Ob. mare', 'lacuna Howship: zona de contact dintre osteoclast și travee, de resorbție osoasă, mai palidă', 'spongMare'),
      I('DD', 'lama de comparat cu osul spongios: osul compact, uscat și șlefuit', 'script-spong'),
      I('DD', 'asemănarea dintre osul spongios și cel compact: ambele sunt os haversian, cu lamele osoase', 'dd-spong'),
      I('DD', 'diferența de preparat: spongiosul e decalcifiat și colorat, cu celule; compactul e uscat și șlefuit, se vede doar componenta minerală', 'dd-spong'),
      I('DD', 'diferența de arhitectură: spongiosul are travee neregulate; compactul are osteoane', 'dd-spong'),
      I('DD', 'diferența din goluri: spongiosul are areole cu măduvă roșie; compactul are canale și osteoplaste negre', 'dd-spong'),
    ]),
  },
];
