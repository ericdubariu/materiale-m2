// Fiziologie LP 2 (Modulul 2): analizatorul vizual și electrooculografia. PE NIVELURI, pe motorul comun.
// Sursa: materialele oficiale de LP ale Disciplinei de Fiziologie („Explorarea funcției analizatorului vizual”, pag. 97–106;
// „Electrooculografia”, pag. 71–82). Tema OSPE acoperită: 5 (viciile de refracție și cataracta).
// Stațiile: noțiunile vin din baremele OSPE ale disciplinei (2025–2026) unde există; restul din LP, marcate presupus.
// `xtra` = avertisment scurt (chenarul albastru), nu materie.

export const GLOS = [
  ['LP', 'lucrarea practică'],
  ['OSPE', 'examen practic obiectiv structurat (EN: objective structured practical examination)'],
  ['EOG', 'electrooculografia (înregistrarea mișcărilor globilor oculari)'],
  ['LED', 'diodă luminoasă (EN: light-emitting diode)'],
  ['D', 'dioptrii (puterea de refracție a unei lentile)'],
  ['°/s', 'grade pe secundă (viteza angulară)'],
  ['mV', 'milivolți'], ['µV', 'microvolți'], ['ms', 'milisecunde'], ['mm', 'milimetri'], ['cm', 'centimetri'],
  ['m', 'metri'], ['s', 'secunde'], ['p', 'puncte'],
  ['ex.', 'exemplu'], ['aprox.', 'aproximativ'], ['cca', 'circa'],
];

export const TERMS = [
  ['refracți', 'refracția', 'devierea luminii când trece dintr-un mediu în altul'],
  ['emetrop', 'ochiul emetrop', 'ochiul normal: imaginea se formează pe retină'],
  ['antero-posterior', 'diametrul antero-posterior', 'lungimea globului ocular, din față în spate'],
  ['acomod', 'acomodarea', 'bombarea cristalinului pentru vederea de aproape'],
  ['midriază', 'midriaza', 'pupila dilatată'], ['mioză', 'mioza', 'pupila micșorată'],
  ['anizocorie', 'anizocoria', 'pupile inegale'],
  ['scotom', 'scotomul', 'zonă oarbă în câmpul vizual'],
  ['hemianopsi', 'hemianopsia', 'lipsa unei jumătăți din câmpul vizual'],
  ['discromatopsi', 'discromatopsia', 'tulburarea vederii culorilor'],
  ['sacad', 'sacada', 'saltul rapid al privirii de la un punct de fixare la altul'],
  ['dipol', 'dipolul', 'pereche de sarcini electrice, una pozitivă și una negativă'],
  ['optotip', 'optotipul', 'planșa standard pentru acuitatea vizuală'],
  ['keratoscop', 'keratoscopul', 'aparatul cu care examinezi suprafața corneei'],
];

const HV = (p, x = '') => ['LP „Analizatorul vizual”, pag. ' + p + (x ? ' · ' + x : '')];
const HE = (p, x = 'a picat') => ['LP „Electrooculografia”, pag. ' + p + (x ? ' · ' + x : '')];
const T5 = 'tema OSPE 5', NT = 'nu e în tematica OSPE', PIC = 'a picat în 2025–2026';
const FORMA = 'Forma stației e cea din baremele 2025–2026; pentru anul acesta nu e confirmată.';

const S = [
  /* ---------- 1 · baza ---------- */
  {
    id: 'start', scene: 'cover2', anim: false,
    spec: 'Static: ochiul în secțiune, cu razele adunate pe retină, și dedesubt un traseu de electrooculogramă.',
    kick: 'LP 2 · Înainte să începi', title: 'Analizatorul vizual: tema OSPE 5 și ce a mai picat',
    hud: ['tematica OSPE Fiziologie, Modulul 2 (2026–2027)'],
    xtra: 'Forma stației e luată din baremele OSPE ale disciplinei din 2025–2026, când materia se făcea în anul III. Pentru anul acesta nu e confirmată.',
    points: [
      { h: 'Tema 5', d: ['viciile de refracție și cataracta: !!miopia, hipermetropia, astigmatismul, prezbitismul, cataracta!!'] },
      { h: 'Ce a mai picat', d: ['câmpul vizual și electrooculografia: au fost în baremele 2025–2026, dar nu sunt în tematica OSPE de acum'] },
      { h: 'Cum arată stația', d: ['2 etape, din 2 LP-uri diferite; la fiecare primești o figură sau niște rezultate și 2–5 întrebări scurte', '9 p + 1 din oficiu'] },
    ],
  },
  {
    id: 'ochiul', scene: 'eyeFoto', anim: false,
    spec: 'Static: globul ocular în secțiune, lumina vine din stânga; se aprind pe rând corneea, irisul cu pupila, cristalinul, umoarea apoasă (camera anterioară) și vitrosul, retina.',
    kick: 'LP 2 · Sistemul optic', title: 'Ochiul, piesă cu piesă, ca un aparat de fotografiat',
    hud: HV('97–99', NT),
    points: [
      { h: 'Corneea', d: ['partea din față a scleroticii, transparentă și avasculară', '!!cea mai mare putere de refracție!!: aprox. 42 de dioptrii'] },
      { h: 'Irisul', d: ['partea anterioară a coroidei; reglează lumina, ca diafragma', 'pupila crește (midriază) la întuneric, la stres, cu atropină; scade (mioză) la lumină intensă și în intoxicații cu inhibitori ai acetilcolinesterazei'] },
      { h: 'Cristalinul', d: ['lentilă biconvexă elastică, ca obiectivul: reglează claritatea imaginii pe retină'] },
      { h: 'Umoarea apoasă și vitrosul', d: ['umoarea apoasă hrănește corneea și cristalinul; canalul Schlemm, care o drenează, blocat sau insuficient → crește presiunea din camera anterioară: glaucom', 'vitrosul umple camera posterioară: rol mecanic și nutritiv pentru cristalin'] },
      { h: 'Retina', d: ['receptorul propriu-zis, ca filmul aparatului'] },
    ],
  },
  {
    id: 'retina', scene: 'eyeRetina', anim: false,
    spec: 'Static: fundul ochiului în secțiune (retina, fovea pe axul optic, nervul optic cu pata oarbă) și caseta cu cele 3 tipuri de conuri și bastonașele; se aprinde structura punctului.',
    kick: 'LP 2 · Retina', title: 'Conurile văd detalii și culori; bastonașele văd pe întuneric',
    hud: HV('98', NT),
    points: [
      { h: 'Conurile', d: ['3 tipuri, pentru roșu, verde și albastru; dense în centrul retinei: imagine fină și colorată', 'lipsa unui pigment → discromatopsii (ex. daltonismul), căutate cu planșe din nuanțe de roșu și verde'] },
      { h: 'Bastonașele', d: ['mai ales spre periferie: vederea crepusculară și nocturnă; mult mai sensibile, dar fără culori și fără detalii'] },
      { h: 'Fovea centrală', d: ['în mijlocul petei galbene, pe axul optic: !!numai conuri!!, imaginea cu cea mai bună rezoluție'] },
      { h: 'Pata oarbă', d: ['locul unde nervul optic intră în globul ocular: fără receptori'] },
    ],
  },
  {
    id: 'pupila', scene: 'pupil', anim: true, beatDur: 5,
    spec: 'Doi ochi din față. Punctul 1: un fascicul galben cade pe ochiul din stânga, apoi ambele pupile se micșorează deodată, cea luminată puțin mai mult. Punctul 2: pupilele rămân mici, textul verde „diferența ≤ 2 mm”. Punctul 3, caseta din stânga jos: lumina albă se stinge, cronometrul pornește, lumina verde slabă devine vizibilă și cronometrul se oprește. Punctul 4, caseta din dreapta jos: un LED pâlpâie tot mai repede până pare aprins continuu.',
    kick: 'LP 2 · Adaptarea la lumină', title: 'Lumina într-un ochi strânge ambele pupile',
    hud: HV('98, 103', NT),
    points: [
      { h: 'Reflexul pupilar', d: ['luminezi un singur ochi: !!ambele pupile se micșorează sincron!!, mai mult la ochiul luminat'] },
      { h: 'Normal', d: ['inegalitatea dintre pupile nu depășește 2 mm: nu e anizocorie'] },
      { h: 'Recuperarea pigmentului', d: ['în cutia întunecată stingi lumina albă puternică și pornești cronometrul; îl oprești când subiectul vede lumina colorată slabă', 'normal: nu depășește 10 s'] },
      { h: 'Persistența', d: ['senzația rămâne aprox. 0,15 s după ce stimulul încetează: LED-ul care pâlpâie tot mai repede pare, la un moment dat, aprins continuu'] },
    ],
  },
  {
    id: 'purkinje', scene: 'purkinje', anim: true, beatDur: 5,
    spec: 'Sus: perdeaua și copacul de afară. Jos: ochiul din față cu 3 imagini ale flăcării (cornee, fața anterioară a cristalinului: drepte; fața posterioară: răsturnată). Punctul 3: cele două imagini drepte se deplasează, cea răsturnată stă pe loc.',
    kick: 'LP 2 · Experimentul Purkinje-Sanson', title: 'Trei imagini ale flăcării în același ochi',
    hud: HV('102–103', NT),
    points: [
      { h: 'O lentilă nu are două distanțe focale', d: ['de aceea nu vezi clar în același timp perdeaua și obiectele de afară'] },
      { h: 'Purkinje-Sanson', d: ['în camera obscură, subiectul privește o lumânare de la aprox. 1 m; examinatorul vede în ochi !!2 imagini drepte și una răsturnată!!', 'drepte: pe cornee și pe fața anterioară a cristalinului; răsturnată: pe fața posterioară, ca o oglindă concavă'] },
      { h: 'Când privește dincolo de lumânare', d: ['cu capul nemișcat, imaginile drepte se mișcă, fiindcă se mișcă suprafețele cristalinului și corneei'] },
    ],
  },
  /* ---------- 2 · miopia și hipermetropia ---------- */
  {
    id: 'imaginea', scene: 'imageForm', anim: true, beatDur: 5,
    spec: 'Obiectul (săgeată albă în sus) departe, în stânga, cu axa întreruptă. Punctul 1: două raze galbene pleacă din vârful obiectului, una paralelă cu axa, frântă de cristalin, una prin centrul lentilei, nedeviată. Punctul 2: cercul arată locul unde se întâlnesc, pe retină. Punctul 3: pe retină apare săgeata albă, întoarsă în jos și mai mică.',
    kick: 'LP 2 · Formarea imaginii', title: 'Cum se formează imaginea pe retina normală',
    hud: HV('99', T5),
    points: [
      { h: 'Lentila convergentă', d: ['sistemul optic al ochiului adună razele; în ochiul emetrop imaginea se formează !!pe retină!!'] },
      { h: 'Reală', d: ['se formează la intersecția razelor care trec prin lentilă și poate fi prinsă pe un ecran (retina)'] },
      { h: 'Răsturnată și mai mică', d: ['mai mică decât obiectul: vezi clădiri de zeci de metri cu o retină de câțiva milimetri'] },
    ],
  },
  {
    id: 'miopia', scene: 'refr', sceneOpts: { kind: 'miop' }, anim: true, beatDur: 5,
    spec: 'Ochi schematic, cristalin albastru prea gros. Punctul 1: raze galbene paralele, adunate într-un punct roz în fața retinei, apoi despărțite până la retină. Punctul 2: săgeata lungimii globului și cristalinul bombat. Punctul 3: apare o lentilă biconcavă în fața ochiului; razele se depărtează puțin, iar focarul se mută pe retină (punct verde).',
    kick: 'LP 2 · Miopia', title: 'Miopia: imaginea se formează în fața retinei',
    hud: HV('99, 102', T5),
    points: [
      { h: 'Ce se întâmplă', d: ['imaginea se formează prea aproape de cristalin, !!în fața retinei!!'] },
      { h: 'De ce', d: ['!!diametrul antero-posterior al globului ocular e crescut!!', '!!sau cristalinul e prea bombat!!, congenital sau dobândit (ex. la diabetici, prin hiperhidratare)'] },
      { h: 'Corecția', d: ['!!lentile biconcave (divergente)!!: scad puterea de refracție a sistemului optic și „împing” imaginea până pe retină'] },
    ],
  },
  {
    id: 'hipermetropia', scene: 'refr', sceneOpts: { kind: 'hiper' }, anim: true, beatDur: 5,
    spec: 'Ochi schematic, cristalin albastru prea subțire. Punctul 1: razele galbene ajung la retină înainte să se adune; prelungirile punctate se întâlnesc în spatele retinei (punct roz). Punctul 2: săgeata lungimii globului și cristalinul aplatizat. Punctul 3: apare o lentilă biconvexă în fața ochiului; razele se apropie, iar focarul vine pe retină (punct verde).',
    kick: 'LP 2 · Hipermetropia', title: 'Hipermetropia: imaginea se formează în spatele retinei',
    hud: HV('99, 102', T5),
    points: [
      { h: 'Ce se întâmplă', d: ['imaginea se formează !!în spatele retinei!!'] },
      { h: 'De ce', d: ['!!diametrul antero-posterior al globului ocular e scurtat!!', '!!sau cristalinul e aplatizat!!'] },
      { h: 'Corecția', d: ['!!lentile biconvexe (convergente)!!: cresc puterea de convergență a sistemului optic și aduc imaginea pe retină'] },
    ],
  },
  {
    id: 'acuitatea', scene: 'optotype', anim: false,
    spec: 'Static: optotipul cu 11 rânduri (50 m … 5 m) și casetele cu cele două rezultate, 5/5 și 5/50; se aprinde rândul sau caseta punctului.',
    kick: 'LP 2 · Acuitatea vizuală', title: 'Optotipul: citești de la 5 m, cu un singur ochi',
    hud: HV('100, 102'),
    points: [
      { h: 'Optotipul', d: ['imprimat standard: primul rând se citește normal de la 50 m, ultimul de la 5 m'] },
      { h: 'Proba', d: ['de la 5 m, cu un singur ochi; se notează ultimul rând citit corect'] },
      { h: 'Exprimarea', d: ['distanța de citire (5 m) / distanța de la care ar trebui citit acel rând', 'doar primul rând: 5/50 · acuitatea normală: !!5/5!!, dată de densitatea celulelor receptoare din zona centrală a retinei'] },
      { h: 'Corecția', d: ['lentile tot mai puternice, până cât mai aproape de 5/5; dacă bănuiești miopie, începi cu divergente', 'dacă nu ajută, încerci convergente (hipermetropie); rezultat slab: poate fi și astigmatism'] },
    ],
  },
  {
    id: 'bancul', scene: 'bench', anim: true, beatDur: 5,
    spec: 'Bancul optic cu riglă în cm, flacăra la stânga, lentila la 0. Punctul 1: lentila +7 D, ecranul la 14 cm (linia punctată „retina”). Punctul 2: +12 D, ecranul alunecă la 8 cm. Punctul 3: apare în față −5 D, ecranul revine la 14 cm. Punctul 4: +4 D, ecranul alunecă la 25 cm. Punctul 5: se adaugă +3 D, ecranul revine la 14 cm.',
    kick: 'LP 2 · Bancul optic', title: 'Miopia și hipermetropia, făcute din lentile',
    hud: HV('102', T5),
    points: [
      { h: 'Ochiul normal', d: ['lentilă convergentă de aprox. 7 D: imaginea clară pe ecran la aprox. 14 cm, axul acestui „ochi experimental”'] },
      { h: 'Ochiul miop', d: ['12 D (cristalin prea bombat): imaginea clară la aprox. 8 cm, !!în fața retinei!!'] },
      { h: 'Miopia corectată', d: ['pui în față o lentilă !!divergentă!! de −5 D: imaginea se formează clară pe ecran'] },
      { h: 'Ochiul hipermetrop', d: ['+4 D (cristalin prea aplatizat): imaginea clară la aprox. 25 cm, !!în spatele retinei!!'] },
      { h: 'Hipermetropia corectată', d: ['adaugi o lentilă !!convergentă!! de +3 D: imaginea clară vine pe retină'] },
    ],
  },
  /* ---------- 3 · astigmatism, prezbitism, cataractă ---------- */
  {
    id: 'acomodarea', scene: 'accom', anim: true, beatDur: 5,
    spec: 'Ochi schematic. Punctul 1: textul e departe, razele vin paralele, cristalinul e subțire, focarul pe retină (verde). Punctul 2: textul se apropie, razele vin răsfirate, cristalinul se îngroașă, focarul rămâne pe retină. Punctul 3: textul e aproape, dar cristalinul rămâne subțire: razele ajung la retină înainte să se adune, focarul (roz) e în spatele ei.',
    kick: 'LP 2 · Acomodarea și prezbitismul', title: 'Cristalinul se bombează pentru aproape; la vârstnic nu mai poate',
    hud: HV('99', T5),
    xtra: 'LP-ul nu spune ce lentilă corectează prezbitismul.',
    points: [
      { h: 'Cristalinul e elastic', d: ['își poate modifica raza de curbură, adică puterea de refracție'] },
      { h: 'Acomodarea la aproape', d: ['obiect aproape: cristalinul își crește curbura → crește puterea de refracție → imaginea e adusă pe retină'] },
      { h: 'Prezbitismul', d: ['la persoanele în vârstă !!scade elasticitatea cristalinului!!: nu se mai poate bomba', 'deci !!ochiul nu se mai poate acomoda la vederea de aproape!!'] },
    ],
  },
  {
    id: 'cataracta', scene: 'lensPair', anim: false,
    spec: 'Static: două casete cu cristalinul mărit. Stânga: cristalin limpede (albastru), cu forma bombată punctată la care nu mai ajunge. Dreapta: cristalin gri, opac, cu depuneri albe de calciu, prin care raza galbenă nu mai trece.',
    kick: 'LP 2 · Cataracta', title: 'Cataracta: cristalinul devine opac',
    hud: HV('99', T5),
    points: [
      { h: 'Ce e', d: ['!!opacifierea cristalinului!!'] },
      { h: 'De ce', d: ['!!calciul se acumulează în cristalin!! odată cu înaintarea în vârstă'] },
      { h: 'Nu o confunda cu prezbitismul', d: ['ambele țin de vârstă și de cristalin; în prezbitism scade elasticitatea, în cataractă cristalinul se opacifiază'] },
    ],
  },
  {
    id: 'astigmatismul', scene: 'astig', anim: false,
    spec: 'Static: ochi schematic cu corneea denivelată și trei perechi de raze, fiecare cu focarul ei (roz: în fața, pe și în spatele retinei). Punctul 3: apare lentila cilindrică, iar toate razele se adună într-un singur punct verde pe retină.',
    kick: 'LP 2 · Astigmatismul', title: 'Astigmatismul: corneea are denivelări',
    hud: HV('100', T5 + ', a picat'),
    xtra: 'Baremul 2025–2026 acceptă și „lentile torice”, și „neregularități”. În LP scrie „lentile cilindrice” și „denivelări”.',
    points: [
      { h: 'Ce e', d: ['!!denivelări pe suprafața corneei!!'] },
      { h: 'Ce urmează', d: ['razele nu se mai adună într-un singur punct: există !!focare multiple!!'] },
      { h: 'Corecția', d: ['!!lentile cilindrice!!'] },
    ],
  },
  {
    id: 'placido', scene: 'placido', anim: false,
    spec: 'Static: stânga, planșa Placido cu cercuri concentrice; dreapta, doi ochi din față: sus reflexia pe corneea normală (cercuri), jos pe corneea cu denivelări (cercuri deformate); se aprinde partea punctului.',
    kick: 'LP 2 · Keratoscopul Placido', title: 'Cercurile reflectate pe cornee arată astigmatismul',
    hud: HV('104', T5 + ', a picat'),
    xtra: 'Baremul 2025–2026 acceptă și metode mai moderne (refractometrie, topografie corneană, keratometrie). Metoda din LP e keratoscopul Placido.',
    points: [
      { h: 'Aparatul', d: ['!!keratoscopul Placido!!: o planșă cu cercuri concentrice, întunecate și luminoase'] },
      { h: 'Cum îl folosești', d: ['subiectul privește cercurile, iar !!examinatorul privește reflexia lor pe cornee!!'] },
      { h: 'Normal', d: ['reflexia arată tot cercuri concentrice'] },
      { h: 'Cornee cu denivelări', d: ['!!cercurile apar deformate!!'] },
    ],
  },
  {
    id: 'fatainfata', scene: 'refrMap', anim: false,
    spec: 'Static: cinci rânduri (viciul · ce e schimbat · ce urmează sau lentila); se aprinde rândul punctului.',
    kick: 'LP 2 · Față în față', title: 'Cele patru vicii de refracție și cataracta, una lângă alta',
    hud: HV('99–100', T5),
    points: [
      { h: 'Miopia', d: ['în fața retinei → lentile !!biconcave (divergente)!!'] },
      { h: 'Hipermetropia', d: ['în spatele retinei → lentile !!biconvexe (convergente)!!'] },
      { h: 'Astigmatismul', d: ['cornee denivelată, focare multiple → lentile !!cilindrice!!'] },
      { h: 'Prezbitismul', d: ['cristalinul nu se mai bombează: vederea de aproape'] },
      { h: 'Cataracta', d: ['calciu în cristalin → !!cristalin opac!!'] },
    ],
  },
  /* ---------- 4 · câmpul vizual ---------- */
  {
    id: 'campul', scene: 'field', anim: false,
    spec: 'Static: câmpul vizual al ochiului drept, ca în Figura 66: aria văzută (albă) pe cercul gradat, nazal în stânga, temporal în dreapta, pata oarbă pe partea temporală; se aprind limitele sau cele 3 culori.',
    kick: 'LP 2 · Câmpul vizual', title: 'Cât cuprinde ochiul când privește fix înainte',
    hud: HV('100–101', PIC),
    points: [
      { h: 'Ce e', d: ['!!aria care poate fi cuprinsă de ochi când acesta privește fix înainte!!'] },
      { h: 'Limitele', d: ['sus: arcada sprâncenoasă · medial: piramida nazală · jos: pomeții obrajilor', 'lateral e deschis și poate trece de 110°; diferă de la om la om, după facies'] },
      { h: 'Pe culori', d: ['diferit pentru cele 3 culori fundamentale: conurile sunt dispuse diferit pe retină'] },
    ],
  },
  {
    id: 'tulburarile', scene: 'fieldDef', anim: false,
    spec: 'Static: patru casete cu câmpuri vizuale (alb = se vede, gri închis = nu se vede): un scotom, pata oarbă normală, o hemianopsie la ambii ochi, un câmp îngustat; se aprinde caseta punctului.',
    kick: 'LP 2 · Tulburările câmpului vizual', title: 'Scotom, hemianopsie, îngustare',
    hud: HV('101', PIC),
    points: [
      { h: 'Scotoamele', d: ['!!defecte de câmp vizual, „zone oarbe” în care subiectul nu percepe lumina!!'] },
      { h: 'Scotomul fiziologic', d: ['există la orice om: !!e dat de pata oarbă a retinei!!'] },
      { h: 'Hemianopsiile', d: ['!!hemianopsie = lipsește o jumătate din câmpul vizual!!', 'întotdeauna bilaterale (la ambii ochi); depind de localizarea leziunii'] },
      { h: 'Îngustările', d: ['reduceri ale ariei câmpului vizual'] },
    ],
  },
  {
    id: 'pataoarba', scene: 'mariotte', anim: true, beatDur: 6,
    spec: 'Sus coala (pătrat în stânga, cerc în dreapta), jos aceeași coală văzută de sus, cu ochiul în dreptul cercului. Punctul 1: ochiul stâng, departe, privește cercul. Punctul 2: ochiul se apropie; linia petei oarbe alunecă pe coală, iar pătratul dispare cât timp linia cade pe el, apoi reapare. Punctul 3: ochiul oprit la distanța la care linia cade pe pătrat. Punctul 4: ochiul drept în dreptul pătratului, linia cade pe cerc: dispare cercul.',
    kick: 'LP 2 · Experimentul Mariotte', title: 'Pata oarbă: pătratul dispare, apoi reapare',
    hud: HV('104', 'scotomul fiziologic'),
    points: [
      { h: 'Pregătirea', d: ['acoperi ochiul drept; cu stângul privești fix cercul, de la aprox. 2 m, fără să miști ochiul'] },
      { h: 'Te apropii încet', d: ['la un moment dat !!pătratul dispare!!, apoi apare din nou'] },
      { h: 'De ce', d: ['la acele distanțe imaginea pătratului cade pe !!pata oarbă!!, unde retina nu are receptori'] },
      { h: 'Ochiul drept', d: ['acoperi stângul și privești pătratul: dispare cercul'] },
    ],
  },
  {
    id: 'perimetrul', scene: 'perimeter', anim: true, beatDur: 5,
    spec: 'Perimetrul văzut de sus: semicercul, bila albă la mijloc, capul în centru. Punctul 1: privirea fixă spre bilă. Punctul 2: obiectul portocaliu pornește de la capătul semicercului și se apropie de bilă; se oprește unde îl vede subiectul. Punctul 3: pe grafic apar pe rând punctele, câte unul la fiecare rotire, și se închide conturul.',
    kick: 'LP 2 · Perimetrul', title: 'Perimetrul desenează câmpul vizual, punct cu punct',
    hud: HV('104–105'),
    points: [
      { h: 'Poziția', d: ['bărbia pe suport, un ochi acoperit; cu celălalt privești fix bila albă din centrul semicercului'] },
      { h: 'Obiectul', d: ['alb sau colorat, adus treptat !!dinspre periferie spre centru!!; notezi unghiul în momentul în care subiectul îl vede'] },
      { h: 'Graficul', d: ['rotești semicercul cu 10° și repeți', 'după rotația completă, totalitatea punctelor văzute = câmpul vizual'] },
    ],
  },
  /* ---------- 5 · sacadele ---------- */
  {
    id: 'cititul', scene: 'reading', anim: false,
    spec: 'Static: propoziția din LP cu săriturile privirii (portocaliu) de la cuvânt la cuvânt; bara 90% fixare (alb) / 10% mișcare (portocaliu); traseul în trepte de la citit; caseta citire atentă / neatentă.',
    kick: 'LP 2 · Mișcarea sacadată', title: 'Când citești, privirea sare din cuvânt în cuvânt',
    hud: HE('71'),
    points: [
      { h: 'Mișcarea sacadată', d: ['!!la citit, mișcarea e sacadată!!: !!alternează mișcări rapide ale globilor oculari cu perioade de fixare!!'] },
      { h: 'Timpul', d: ['!!mișcarea ocupă cca 10%, fixarea cca 90%!!', 'cuvântul se prelucrează !!în timpul fixării!!'] },
      { h: 'De ce pare lină', d: ['creierul suprimă imaginile din timpul mișcării globilor oculari'] },
      { h: 'Atent sau neatent', d: ['atent: mai multe sacade, privirea pe începutul cuvântului · neatent: mai puține, pe mijlocul lui'] },
    ],
  },
  {
    id: 'sacada', scene: 'saccade', anim: true, beatDur: 5,
    spec: 'Graficul poziției ochiului în timp: după linia stimulului urmează ~200 ms fără mișcare (latența), apoi un salt în formă de S de ~80 ms până la ~20°. Traseul se desenează la punctul 1, apoi apar cotele. Jos, tabelul 5; la punctul 3 se aprinde rândul duratei.',
    kick: 'LP 2 · Parametrii sacadei', title: 'O sacadă: 200 ms de așteptare, 80 ms de mișcare',
    hud: HE('71–72'),
    xtra: 'Valorile medii (20° în 80 ms) nu se potrivesc cu tabelul 5 (20° în 60 ms): sunt din locuri diferite ale LP-ului. Le dai așa cum sunt scrise.',
    points: [
      { h: 'Valorile medii', d: ['viteza angulară 400°/s (poate ajunge la 700°/s) · amplitudinea 20°', 'durata 80 ms · latența 200 ms'] },
      { h: 'Nu le controlezi', d: ['nu pot fi modificate voluntar, dar sunt influențate de atitudine și de nivelul de atenție'] },
      { h: 'Durata', d: ['!!durata sacadei depinde de unghiul de mișcare!!', 'pentru un anumit unghi e constantă: 10° → 40 ms, 20° → 60 ms, 30° → 80 ms … 60° → 140 ms'] },
    ],
  },
  {
    id: 'urmarirea', scene: 'pendulum', anim: true, beatDur: 5,
    spec: 'Două grafice. Punctul 1: se desenează traseul pendulei reale, o oscilație lină, amortizată. Punctul 2: se desenează traseul pendulei imaginate, în trepte neregulate. Punctul 3: ambele rămân, apare rândul despre schizofrenie.',
    kick: 'LP 2 · Urmărirea unui obiect', title: 'Fără obiect real, privirea sare în loc să alunece',
    hud: HE('73, 78', NT),
    points: [
      { h: 'Pendula reală', d: ['la un stimul mobil, mișcarea globilor oculari e !!continuă, lină!!'] },
      { h: 'Pendula imaginată', d: ['fără stimul nu există feed-back corect: mișcarea devine sacadată, neregulată, deși subiectul își imaginează o mișcare lină'] },
      { h: 'Patologic', d: ['urmărirea lină poate fi alterată în unele boli, ex. schizofrenia'] },
    ],
  },
  /* ---------- 6 · electrooculograma ---------- */
  {
    id: 'dipolul', scene: 'dipole', anim: true, beatDur: 5,
    spec: 'Ochiul văzut de sus, cu + la cornee și − în spate; electrodul alb (−) la stânga, cel roșu (+) la dreapta. Punctul 2: ochiul se rotește spre dreapta, iar traseul de jos urcă de la 0 la pozitiv. Punctele 3 și 4: ochiul stă drept, apar textele.',
    kick: 'LP 2 · Principiul electrooculografiei', title: 'Ochiul e un dipol care se rotește',
    hud: HE('73–74'),
    xtra: 'Textul LP-ului dă amplitudini tipice de 5–20 µV, dar Figura 45 arată peste 100 µV la 30°. Dai valoarea din text.',
    points: [
      { h: 'Dipolul', d: ['!!corneea e polul pozitiv al globului ocular!!, spatele lui e polul negativ'] },
      { h: 'Semnalul', d: ['corneea orientată spre un electrod: acesta măsoară un potențial pozitiv', 'privirea drept înainte: semnalul e 0'] },
      { h: 'Cifrele', d: ['potențialul variază continuu, 0,4–1,0 mV; amplitudini tipice 5–20 µV; acuratețe aprox. 2°'] },
      { h: 'Avantaje, dezavantaje', d: ['disconfort minim; merge și pe întuneric sau cu ochii închiși', 'potențialul variază (ex. cu oboseala); multe artefacte musculare'] },
    ],
  },
  {
    id: 'montajul', scene: 'eogFace', anim: false,
    spec: 'Static, după Figura 47: două fețe văzute din față. A (orizontal): electrodul roșu lângă ochiul drept al subiectului (stânga imaginii), cel alb lângă ochiul stâng, cel negru pe frunte. B (vertical): roșu deasupra ochiului drept, alb sub el, negru pe frunte.',
    kick: 'LP 2 · Montajul electrozilor', title: 'Roșu e pozitiv, alb e negativ',
    hud: HE('75–76'),
    xtra: 'Figura 47 dă culorile și locul firelor, nu polaritatea; semnul + / − e din baremul 2025–2026 (vertical) și din Figura 45.',
    points: [
      { h: 'Orizontal', d: ['electrodul roșu, pozitiv: lângă ochiul drept', 'electrodul alb, negativ: lângă ochiul stâng'] },
      { h: 'Vertical', d: ['!!electrodul roșu, pozitiv: sus!! (deasupra ochiului)', '!!electrodul alb, negativ: jos!! (sub ochi)'] },
      { h: 'Firul negru', d: ['pe frunte, la ambele montaje'] },
      { h: 'La înregistrare', d: ['subiectul stă relaxat, exact în fața monitorului; nu mișcă deloc capul, nu vorbește, nu râde'] },
    ],
  },
  {
    id: 'traseul', scene: 'eogTrace', anim: true, beatDur: 7,
    spec: 'Sus, fața cu ambele perechi de electrozi; privirea se mișcă; jos, două trasee (orizontal, vertical) care se desenează odată cu privirea. Punctul 1: dreapta, stânga (unde doar pe traseul orizontal), apoi sus, jos (doar pe cel vertical). Punctul 2: dreapta și sus: unde în sus. Punctul 3: stânga și jos: unde în jos. Punctul 4: jos puțin, apoi jos mult: a doua undă e mai adâncă.',
    kick: 'LP 2 · Citirea traseului', title: 'Încotro a privit și cât de mult',
    hud: HE('74, 76–77'),
    xtra: 'Semnul undei negative și legătura dintre privire și amplitudine sunt scrise ca în baremele 2025–2026; în LP se văd în Figura 45.',
    points: [
      { h: 'Pe care traseu', d: ['stânga–dreapta: !!pe traseul care înregistrează mișcarea pe orizontală!! · sus–jos: pe cel vertical'] },
      { h: 'Spre electrodul pozitiv', d: ['la dreapta sau în sus: undă pozitivă'] },
      { h: 'Spre electrodul negativ', d: ['la stânga sau în jos: globul ocular se mișcă cu corneea, polul pozitiv, spre electrodul negativ → !!se înregistrează un potențial negativ!! (undă negativă)'] },
      { h: 'Cât de mult', d: ['!!cu cât privește mai mult într-o direcție, cu atât unda e mai amplă!!'] },
    ],
  },
];
const sl = (...ids) => ids.map((id) => { const s = S.find((x) => x.id === id); if (!s) throw new Error('slide lipsă: ' + id); return s; });
const P = { presupus: true };

export const DECK = { id: 'fizio-lp02', materie: 'fizio', materieNume: 'Fiziologie', modul: 2, scurt: 'LP 2', titlu: 'LP 2 · Analizatorul vizual și electrooculografia' };

export const NIVELE = [
  { id: 'baza', titlu: 'Baza: ochiul, retina, pupila', minute: 10, slides: sl('start', 'ochiul', 'retina', 'pupila', 'purkinje'), statie: null },
  {
    id: 'miopie-hipermetropie', titlu: 'Miopia și hipermetropia', minute: 15,
    slides: sl('imaginea', 'miopia', 'hipermetropia', 'acuitatea', 'bancul'),
    statie: {
      scena: { scene: 'stFocar' },
      enunt: 'Doi pacienți privesc un obiect aflat departe. A citește de la 5 m, cu un singur ochi, cel mult rândul care se citește normal de la 25 m.',
      ordine: ['A: unde se formează imaginea și ce viciu e?', 'A: din ce cauze apare? Ce lentile îl corectează și cum?', 'A: ce acuitate vizuală are? Cât e normal?', 'B: unde se formează imaginea și ce viciu e?', 'B: din ce cauze apare? Ce lentile îl corectează și cum?'],
      secunde: 180, abrevieri: 'm',
      presupus: FORMA + ' Locul imaginii la A, cauzele, efectul lentilelor și acuitatea sunt din LP, nu dintr-un barem.',
      items: [
        { g: 'A', t: 'imaginea se formează în fața retinei', la: 'miopia', ...P },
        { g: 'A', t: 'miopie', la: 'miopia' },
        { g: 'A · cauza', t: 'diametrul antero-posterior al globului ocular crescut', la: 'miopia', ...P },
        { g: 'A · cauza', t: 'sau cristalinul prea bombat', la: 'miopia', ...P },
        { g: 'A · corecția', t: 'lentile biconcave (divergente)', la: 'miopia' },
        { g: 'A · corecția', t: 'scad puterea de refracție și „împing” imaginea până pe retină', la: 'miopia', ...P },
        { g: 'A · acuitatea', t: '5/25; normal e 5/5', la: 'acuitatea', ...P },
        { g: 'B', t: 'imaginea se formează în spatele retinei', la: 'hipermetropia' },
        { g: 'B', t: 'hipermetropie', la: 'hipermetropia' },
        { g: 'B · cauza', t: 'diametrul antero-posterior scurtat sau cristalinul aplatizat', la: 'hipermetropia', ...P },
        { g: 'B · corecția', t: 'lentile biconvexe (convergente)', la: 'hipermetropia' },
        { g: 'B · corecția', t: 'cresc puterea de convergență și aduc imaginea pe retină', la: 'hipermetropia', ...P },
      ],
    },
  },
  {
    id: 'astigmatism-prezbitism-cataracta', titlu: 'Astigmatism, prezbitism, cataractă', minute: 15,
    slides: sl('acomodarea', 'cataracta', 'astigmatismul', 'placido', 'fatainfata'),
    statie: {
      scena: { scene: 'stTrei' },
      enunt: 'A: ce vede examinatorul pe corneea unui pacient. B: om de 68 de ani, se uită la un text ținut aproape; departe vede clar. C: om de 75 de ani; te uiți la cristalinul lui.',
      ordine: ['A: ce viciu e și ce s-a schimbat la ochi?', 'A: cum s-a făcut proba și ce vezi la un ochi normal?', 'A: ce lentile îl corectează?', 'B: cum se numește problema și de ce apare?', 'C: ce boală e și de ce apare?'],
      secunde: 180,
      presupus: FORMA + ' B și C sunt din tematică și din LP: nu au barem vechi.',
      items: [
        { g: 'A', t: 'astigmatism', la: 'astigmatismul' },
        { g: 'A', t: 'denivelări pe suprafața corneei', la: 'astigmatismul' },
        { g: 'A', t: 'există focare multiple', la: 'astigmatismul', ...P },
        { g: 'A · proba', t: 'keratoscopul Placido: o planșă cu cercuri concentrice', la: 'placido' },
        { g: 'A · proba', t: 'subiectul privește cercurile, examinatorul privește reflexia lor pe cornee', la: 'placido' },
        { g: 'A · proba', t: 'la ochiul normal reflexia arată tot cercuri concentrice; aici cercurile sunt deformate', la: 'placido', ...P },
        { g: 'A · corecția', t: 'lentile cilindrice', la: 'astigmatismul' },
        { g: 'B', t: 'prezbitism', la: 'acomodarea', ...P },
        { g: 'B', t: 'ochiul nu se mai poate acomoda la vederea de aproape', la: 'acomodarea', ...P },
        { g: 'B', t: 'scade elasticitatea cristalinului: nu se mai poate bomba', la: 'acomodarea', ...P },
        { g: 'C', t: 'cataractă: cristalinul s-a opacifiat', la: 'cataracta', ...P },
        { g: 'C', t: 'calciul se acumulează în cristalin odată cu înaintarea în vârstă', la: 'cataracta', ...P },
      ],
    },
  },
  {
    id: 'camp-vizual', titlu: 'Câmpul vizual', minute: 12,
    slides: sl('campul', 'tulburarile', 'pataoarba', 'perimetrul'),
    statie: {
      scena: { scene: 'stCamp' },
      enunt: 'Câmpul vizual al celor doi ochi ai unui pacient. Alb = vede, gri = nu vede.',
      ordine: ['Definește câmpul vizual. Ce îl limitează?', 'Câmpul din figură este normal? Cum se numește ce vezi și de ce depinde?', 'Ce sunt scotoamele? Care scotom există la orice om?', 'Ce altă tulburare a câmpului vizual mai cunoști?', 'Cum determini câmpul vizual?'],
      secunde: 180,
      presupus: FORMA + ' Din barem: definiția, primele răspunsuri la figură și întrebarea 3; restul e din LP.',
      items: [
        { g: 'Definiția', t: 'aria care poate fi cuprinsă de ochi când acesta privește fix înainte', la: 'campul' },
        { g: 'Limitele', t: 'sus arcada sprâncenoasă, medial piramida nazală, jos pomeții obrajilor', la: 'campul', ...P },
        { g: 'Limitele', t: 'lateral e deschis: poate trece de 110°', la: 'campul', ...P },
        { g: 'Figura', t: 'câmpul din figură nu e normal', la: 'tulburarile' },
        { g: 'Figura', t: 'hemianopsie', la: 'tulburarile' },
        { g: 'Figura', t: 'lipsește o jumătate din câmp, la ambii ochi; depinde de localizarea leziunii', la: 'tulburarile', ...P },
        { g: 'Scotoamele', t: 'defecte de câmp vizual, „zone oarbe” în care subiectul nu percepe lumina', la: 'tulburarile' },
        { g: 'Scotoamele', t: 'scotomul fiziologic: dat de pata oarbă a retinei', la: 'tulburarile' },
        { g: 'Altă tulburare', t: 'îngustările: reduceri ale ariei câmpului vizual', la: 'tulburarile', ...P },
        { g: 'Perimetrul', t: 'un ochi acoperit, cu celălalt privește fix bila albă din centru', la: 'perimetrul', ...P },
        { g: 'Perimetrul', t: 'obiectul vine dinspre periferie spre centru; notezi unghiul la care îl vede', la: 'perimetrul', ...P },
        { g: 'Perimetrul', t: 'rotești semicercul cu 10° și repeți, până la rotația completă', la: 'perimetrul', ...P },
      ],
    },
  },
  {
    id: 'sacadele', titlu: 'Mișcările sacadate', minute: 11,
    slides: sl('cititul', 'sacada', 'urmarirea'),
    statie: {
      scena: { scene: 'stSacade' },
      enunt: 'Traseul arată poziția privirii pe orizontală, în timp.',
      ordine: ['Ce tip de mișcare a globilor oculari vezi? Din ce e făcută și cât din timp ocupă fiecare parte?', 'În ce activitate apare?', 'Când se prelucrează ce vede subiectul?', 'De ce mișcarea i se pare lină subiectului?', 'De ce depinde durata unei sacade? Ce valori medii au parametrii ei?'],
      secunde: 180, abrevieri: '°/s ms',
      presupus: FORMA + ' Din barem: primele trei întrebări și de ce depinde durata; restul e din LP.',
      items: [
        { g: 'Mișcarea', t: 'mișcare sacadată', la: 'cititul' },
        { g: 'Mișcarea', t: 'alternează perioade de mișcări rapide cu perioade de fixare', la: 'cititul' },
        { g: 'Mișcarea', t: 'mișcarea ocupă cca 10% din timp', la: 'cititul' },
        { g: 'Mișcarea', t: 'fixarea ocupă cca 90% din timp', la: 'cititul' },
        { g: 'Activitatea', t: 'cititul', la: 'cititul' },
        { g: 'Prelucrarea', t: 'cuvântul se prelucrează în timpul fixării', la: 'cititul' },
        { g: 'Pare lină', t: 'creierul suprimă imaginile din timpul mișcării', la: 'cititul', ...P },
        { g: 'Durata', t: 'durata sacadei depinde de unghiul de mișcare', la: 'sacada' },
        { g: 'Durata', t: 'pentru un anumit unghi, durata e constantă', la: 'sacada', ...P },
        { g: 'Valorile medii', t: 'viteza angulară 400°/s, amplitudinea 20°', la: 'sacada', ...P },
        { g: 'Valorile medii', t: 'durata 80 ms, latența 200 ms, cu unitatea de măsură', la: 'sacada', ...P },
      ],
    },
  },
  {
    id: 'electrooculograma', titlu: 'Electrooculograma', minute: 11,
    slides: sl('dipolul', 'montajul', 'traseul'),
    statie: {
      scena: { scene: 'stEog' },
      enunt: 'Pacientul își mișcă doar ochii. Pe traseul vertical apar trei unde.',
      ordine: ['Pentru traseul vertical: unde pui electrodul roșu și unde pe cel alb? Spune și polaritatea.', 'Încotro a privit pacientul la unda 1? Explică.', 'De câte ori a privit în jos și de câte ori în sus?', 'La care undă a privit cel mai mult într-o direcție? Explică.', 'Dacă privește o dată la stânga, pe care traseu apare unda și ce semn are? Explică.'],
      secunde: 180,
      presupus: FORMA + ' Întrebările sunt reconstituite din răspunsurile din barem, care nu dă direcția din ultima întrebare.',
      items: [
        { g: 'Electrozii', t: 'electrodul roșu, pozitiv: sus', la: 'montajul' },
        { g: 'Electrozii', t: 'electrodul alb, negativ: jos', la: 'montajul' },
        { g: 'Unda 1', t: 'a privit în jos', la: 'traseul' },
        { g: 'Unda 1', t: 'globul ocular se mișcă spre electrodul negativ: se înregistrează un potențial negativ', la: 'traseul' },
        { g: 'De câte ori', t: 'de două ori în jos', la: 'traseul' },
        { g: 'De câte ori', t: 'o dată în sus', la: 'traseul' },
        { g: 'Cel mai mult', t: 'la a treia undă', la: 'traseul' },
        { g: 'Cel mai mult', t: 'cu cât privește mai mult într-o direcție, cu atât unda e mai amplă', la: 'traseul' },
        { g: 'La stânga', t: 'pe traseul care înregistrează mișcarea pe orizontală', la: 'traseul' },
        { g: 'La stânga', t: 'undă negativă: polul pozitiv se mișcă spre electrodul negativ', la: 'traseul' },
        { g: 'La stânga', t: 'corneea reprezintă polul pozitiv al globului ocular', la: 'dipolul' },
      ],
    },
  },
];
