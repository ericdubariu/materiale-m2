// Conținutul slide-urilor Fiziologie LP 2 (Modulul 2): explorarea analizatorului vizual + electrooculografia.
// Sursa: îndreptarul Disciplinei de Fiziologie (Szilágyi, Habor), capitolele „Explorarea funcției analizatorului vizual”
// (Dr. Perian Marcel, pag. 97–106) și „Electrooculografia” (Dr. Orbán-Kis Károly, pag. 71–82). La gr. 16, LP-ul a fost pe 25.11.
// Tema OSPE acoperită: 5 (viciile de refracție: miopie, hipermetropie, astigmatism, prezbitism; cataracta).

export const GLOS = [
  ['LP', 'lucrarea practică'], ['OSPE', 'examen practic obiectiv structurat (EN: objective structured practical examination)'],
  ['MP30', 'unitatea de achiziție BIOPAC (EN: data acquisition unit)'], ['SS2L', 'cablul cu electrozi BIOPAC pentru înregistrare'], ['EOG', 'electrooculografia / electrooculograma'], ['LED', 'diodă luminoasă (EN: light-emitting diode)'], ['UV', 'radiația ultravioletă'],
  ['D', 'dioptrii (puterea de refracție a unei lentile)'], ['nm', 'nanometri'], ['mV', 'milivolți'], ['µV', 'microvolți'], ['ms', 'milisecunde'], ['mm', 'milimetri'], ['cm', 'centimetri'], ['m', 'metri'], ['s', 'secunde'],
  ['BIOPAC', 'sistemul de achiziție a datelor folosit la LP'], ['10A', 'înregistrarea BIOPAC a privirii pe orizontală'], ['10B', 'înregistrarea BIOPAC a privirii pe verticală'], ['10C', 'înregistrarea BIOPAC combinată, în coordonate X-Y'],
  ['X-Y', 'X = mișcarea pe orizontală, Y = mișcarea pe verticală'],
  ['sl.', 'slide-ul'], ['min', 'minute'], ['vs.', 'față de (versus)'], ['EN', 'engleză'], ['LA', 'latină'],
];

export const TERMS = [
  ['refracți', 'refracția', 'devierea luminii când trece dintr-un mediu în altul; puterea de refracție se măsoară în dioptrii'],
  ['emetrop', 'ochiul emetrop', 'ochiul normal: imaginea se formează exact pe retină'],
  ['acomodare', 'acomodarea', 'bombarea cristalinului pentru vederea clară de aproape'],
  ['midriază', 'midriaza', 'pupila dilatată'], ['mioză', 'mioza', 'pupila micșorată'],
  ['anizocorie', 'anizocoria', 'pupile inegale'],
  ['scotom', 'scotomul', 'zonă oarbă în câmpul vizual'], ['hemianopsi', 'hemianopsia', 'lipsa unei jumătăți din câmpul vizual'],
  ['discromatopsi', 'discromatopsia', 'tulburarea vederii culorilor (ex. daltonismul)'],
  ['sacad', 'sacada', 'salt rapid al privirii de la un punct de fixare la altul'],
  ['dipol', 'dipolul', 'pereche de sarcini: + la cornee, − în spatele globului ocular'],
  ['optotip', 'optotipul', 'planșa standard cu litere/cifre pentru acuitatea vizuală'],
];

const SV = ['îndreptar, „Explorarea funcției analizatorului vizual”, pag. 97–106'];
const SE = ['îndreptar, „Electrooculografia”, pag. 71–82'];

export const SLIDES = [
  {
    deckName: 'Fiziologie · LP 2 · Analizatorul vizual și electrooculografia',
    scene: 'cover2', anim: false, spec: 'Static: ochiul în secțiune cu razele care converg pe retină și o electrooculogramă (privirea dreapta – stânga).',
    kick: 'Fiziologie · LP 2 · Modulul 2', title: 'Cum vede ochiul și cum îi înregistrăm mișcările',
    hud: ['îndreptarul de LP (Szilágyi, Habor) · gr. 16: LP din 25.11'],
    points: [
      { h: 'Globul ocular', d: ['tunicile, retina, sistemul optic ca un aparat foto'] },
      { h: 'Viciile de refracție', d: ['miopia, hipermetropia, astigmatismul, prezbitismul, cataracta'] },
      { h: 'Probele practice', d: ['bancul optic, optotipul, acomodarea, pupila, pata oarbă, câmpul vizual'] },
      { h: 'Electrooculografia', d: ['sacadele, dipolul corneo-retinian, înregistrarea cu BIOPAC'] },
    ],
  },
  {
    scene: 'guide', anim: false, spec: 'Static: benzile cu părțile deck-ului și intervalele de slide-uri; partea cu tema OSPE cu galben.',
    sceneOpts: { rows: [], hot: [], groups: [] },
    kick: 'Înainte să începi', title: 'Tema OSPE 5: teoria în partea A, probele și scriptul în B',
    hud: ['tematica OSPE Fiziologie, Modulul 2 (2026–2027)'],
    points: [
      { h: 'Tema 5: viciile de refracție + cataracta', d: ['miopie, hipermetropie, astigmatism, prezbitism; !!unde cade focarul!! și ce lentilă corectează'] },
      { h: 'Cum răspunzi', d: ['boala → proba → ce iese anormal → de ce; scriptul e la finalul părții B'] },
      { h: 'Electrooculografia', d: ['partea C: nu e în tematica OSPE, dar e din LP'] },
      { h: 'Recapitularea', d: ['ultimele slide-uri: din ele repeți în zilele de recap'] },
    ],
    xtra: 'Formatul stației OSPE de Fiziologie (fișa, baremul) nu l-am găsit încă, deci scriptul urmează tematica: boala, proba care o arată, ce iese anormal și de ce. Când apare baremul, scriptul se aliniază la el.',
  },

  // ---------------- A · ANALIZATORUL VIZUAL ----------------
  {
    scene: 'eyeAnat', sceneOpts: { mode: 'tunici' }, anim: false, spec: 'Static: globul ocular în secțiune (lumina din stânga); se aprind pe rând sclerotica, corneea, limbusul cu canalul Schlemm și glaucomul, coroida + retina.',
    kick: 'A · Globul ocular', title: 'Trei segmente, trei tunici: sclerotica, coroida, retina',
    hud: SV,
    points: [
      { h: 'Analizatorul vizual', d: ['3 segmente: !!receptor (globul ocular), intermediar (căile), central (centri subcorticali + arii corticale)!!'] },
      { h: 'Corneea', d: ['partea anterioară, avasculară și transparentă, a scleroticii; !!cea mai mare putere de refracție (~42 dioptrii)!!', 'foarte bine inervată senzitiv; lasă să treacă 300–2500 nm; hrănită prin imbibiție (lacrimi, umoarea apoasă); prelevată pentru transplant în primele 7 ore după moarte'] },
      { h: 'Limbusul', d: ['trecerea sclerotică – cornee; aici e canalul Schlemm, care drenează umoarea apoasă'] },
      { h: 'Glaucomul', d: ['canalul Schlemm blocat sau insuficient → crește presiunea în camera anterioară'] },
      { h: 'Celelalte tunici', d: ['sclerotica: alb-mat, protecție, inserția mușchilor globului', 'coroida (cu melanină) reduce reflexiile; retina = receptorul propriu-zis'] },
    ],
    why: 'Corneea stă la interfața !!aer – umoarea apoasă!!, două medii cu densități foarte diferite, de aceea refractă lumina cel mai mult dintre toate mediile ochiului.',
  },
  {
    scene: 'eyeAnat', sceneOpts: { mode: 'iris' }, anim: false, spec: 'Static: ochiul în secțiune; pe punctul 3 pupila se lărgește (midriază), pe punctul 4 se strânge (mioză).',
    kick: 'A · Irisul și pupila', title: 'Irisul e diafragma: lărgește sau strânge pupila',
    hud: SV,
    points: [
      { h: 'Irisul', d: ['partea anterioară a coroidei; dă „culoarea ochilor” și !!reglează cantitatea de lumină!! care intră'] },
      { h: 'Pupila', d: ['deschiderea din mijlocul irisului, prin care intră lumina'] },
      { h: 'Midriaza', d: ['diametru pupilar crescut: întuneric, stres, !!atropină!!'] },
      { h: 'Mioza', d: ['diametru redus: fiziologic la lumină intensă', 'patologic în intoxicații cu inhibitori de acetilcolinesterază (metation, paration, verde de Paris)'] },
    ],
  },
  {
    scene: 'eyeAnat', sceneOpts: { mode: 'retina' }, anim: false, spec: 'Static: ochiul în secțiune; caseta cu bastonașe și cele 3 tipuri de conuri; se încercuiesc fovea și pata oarbă.',
    kick: 'A · Retina', title: 'Conurile văd detalii și culori; bastonașele văd pe întuneric',
    hud: SV,
    points: [
      { h: 'Conurile (~7 milioane)', d: ['3 tipuri: !!roșu, verde, albastru!!; mai puțin sensibile, dense în centrul retinei: imagine fină, colorată', 'lipsa unui pigment → discromatopsii (daltonismul)'] },
      { h: 'Bastonașele (~130 milioane)', d: ['vederea crepusculară și nocturnă; spre periferie, mult mai sensibile, fără culori și fără detalii'] },
      { h: 'Fovea centrală', d: ['în mijlocul petei galbene (macula lutea), pe axul optic: !!numai conuri!!, imaginea cu cea mai bună rezoluție'] },
      { h: 'Pata oarbă', d: ['locul unde intră nervul optic: fără receptori, obiectele de aici nu se văd'] },
      { h: 'Sensibilitatea spectrală', d: ['maximă la verde (560 nm), mică la albastru și roșu', 'nu e stimulată de infraroșu și UV; UV în doze mari și razele Roentgen o distrug'] },
    ],
  },
  {
    scene: 'fusion', anim: true, beatDur: 5,
    spec: 'Trei benzi. Punctul 1: lumina (punct galben) și, după o săgeată, impulsul în nervul optic (latența ~1/10 s). Punctul 2: o bară de stimul galbenă urmată de o bară mai palidă (senzația persistă ~0,15 s). Punctul 3: patru LED-uri roșii la 5, 15, 30, 50/s; cele de sub 40/s pâlpâie vizibil, cel de 50/s pare aprins continuu.',
    kick: 'A · Latența, persistența, fuziunea', title: 'Pigmenții au nevoie de timp, de aceea vezi filmele continuu',
    hud: SV,
    points: [
      { h: 'Latența', d: ['de la stimul până la influxul din nervul optic: !!~1/10 s!!'] },
      { h: 'Persistența', d: ['senzația luminoasă rămâne !!~0,15 s!! după ce stimulul încetează'] },
      { h: 'Fuziunea', d: ['lumină care pâlpâie: sub 15/s flash-uri neplăcute; peste 40/s licărirea abia se mai percepe', 'pe asta se bazează cinematograful: imagini statice proiectate în lanț'] },
    ],
    why: 'Descompunerea și refacerea pigmenților vizuali sunt procese biochimice care !!necesită timp!!: de aici latența, persistența și fuziunea.',
  },
  {
    scene: 'eyeAnat', sceneOpts: { mode: 'foto' }, anim: false, spec: 'Static: ochiul în secțiune cu etichetele mediilor optice; se aprinde pe rând fiecare componentă, ca la un aparat foto.',
    kick: 'A · Sistemul optic', title: 'Ochiul e un aparat de fotografiat cu șase piese',
    hud: SV,
    points: [
      { h: 'Corneea', d: ['avasculară, transparentă, cea mai mare putere de refracție'] },
      { h: 'Umoarea apoasă', d: ['umple compartimentul anterior; hrănește corneea și cristalinul'] },
      { h: 'Irisul', d: ['reglează lumina: !!diafragma!! aparatului'] },
      { h: 'Cristalinul', d: ['lentilă biconvexă elastică (fibre + substanță interfibrilară, capsula = cristaloida); avascular', '!!obiectivul!! aparatului: reglează claritatea imaginii pe retină'] },
      { h: 'Corpul vitros', d: ['umple camera posterioară; rol mecanic (menține postura globului ocular) și nutritiv pentru cristalin'] },
      { h: 'Retina', d: ['bine vascularizată, „senzorul luminos”: !!filmul!! aparatului'] },
    ],
  },
  {
    scene: 'accom', anim: true, beatDur: 5,
    spec: 'Ochi schematic cu cristalinul la stânga și retina la dreapta. Punctul 1: obiectul (săgeata roșie) e departe, cristalinul plat, razele converg pe retină. Punctul 2: obiectul se apropie, cristalinul se bombează, focarul rămâne pe retină. Punctul 3 (prezbitism): obiectul aproape, cristalinul rămâne plat, razele nu se mai adună pe retină. Punctul 4 (cataracta): cristalinul devine gri, opac.',
    kick: 'A · Cristalinul', title: 'Aproape, cristalinul se bombează; la vârstnic nu mai poate',
    hud: SV,
    points: [
      { h: 'Departe', d: ['cristalinul e plat, imaginea cade pe retină'] },
      { h: 'Aproape: acomodarea', d: ['fiind elastic, cristalinul !!își crește curbura!! → crește puterea de refracție → imaginea vine pe retină'] },
      { h: 'Prezbitismul', d: ['la vârstnici !!scade elasticitatea cristalinului!!: nu se mai bombează, ochiul nu se mai acomodează la aproape'] },
      { h: 'Cataracta', d: ['cu vârsta se acumulează calciu în cristalin → !!opacifiere!!', 'la pești acomodarea se face prin deplasarea cristalinului, ca la un aparat foto'] },
    ],
  },
  {
    scene: 'imageForm', anim: true, beatDur: 5,
    spec: 'Obiectul (săgeata verde în sus) departe în stânga, axa întreruptă //. Punctul 2: două raze din vârful obiectului: una paralelă cu axa, frântă de cristalin spre vârful imaginii, una prin centrul optic, nedeviată; se întâlnesc pe retină, sub ax. Punctul 3: pe retină apare săgeata verde întoarsă în jos și mai mică.',
    kick: 'A · Formarea imaginii', title: 'Pe retină imaginea e reală, răsturnată și mai mică',
    hud: SV,
    points: [
      { h: 'Reală', d: ['se formează la !!intersecția razelor!! care trec prin lentilă și poate fi prinsă pe un ecran (retina)'] },
      { h: 'Lentila convergentă', d: ['sistemul optic al ochiului adună razele într-un focar'] },
      { h: 'Răsturnată și mai mică', d: ['de aceea vezi o clădire de zeci de metri cu o retină de câțiva milimetri'] },
    ],
  },
  {
    scene: 'refr', sceneOpts: { kind: 'miop' }, anim: true, beatDur: 5,
    spec: 'Ochi schematic. Punctul 1: trei raze paralele intră, trec prin cristalin și se adună în fața retinei (punct roșu), apoi se despart până pe retină. Punctul 3: apare o lentilă biconcavă în fața ochiului și focarul se mută pe retină (punct verde). Punctul 4: textul „corectat”.',
    kick: 'A · Tema OSPE 5 · Miopia', title: 'Miopia: focarul cade în fața retinei',
    hud: ['tematica OSPE, tema 5 (p. 107–110 în ediția din tematică) · aici pag. 99–100'],
    points: [
      { h: 'Ce se întâmplă', d: ['imaginea se formează prea aproape de cristalin, !!în fața retinei!!'] },
      { h: 'De ce', d: ['diametrul antero-posterior al globului crescut sau cristalin prea bombat (congenital sau dobândit, ex. la diabetici prin hiperhidratare)'] },
      { h: 'Corecția', d: ['scazi puterea de refracție cu o !!lentilă biconcavă (divergentă)!!, care „împinge” imaginea pe retină'] },
      { h: 'Rezultatul', d: ['focarul ajunge pe retină, imaginea e clară'] },
    ],
  },
  {
    scene: 'refr', sceneOpts: { kind: 'hiper' }, anim: true, beatDur: 5,
    spec: 'Ochi schematic. Punctul 1: razele ajung la retină înainte să se adune; prelungirile punctate se întâlnesc în spatele retinei (punct roșu). Punctul 3: apare o lentilă biconvexă în fața ochiului, focarul vine pe retină (punct verde).',
    kick: 'A · Tema OSPE 5 · Hipermetropia', title: 'Hipermetropia: focarul cade în spatele retinei',
    hud: ['tematica OSPE, tema 5 (p. 107–110 în ediția din tematică) · aici pag. 99–100'],
    points: [
      { h: 'Ce se întâmplă', d: ['imaginea se formează !!în spatele retinei!!'] },
      { h: 'De ce', d: ['diametrul antero-posterior scurtat sau cristalin aplatizat'] },
      { h: 'Corecția', d: ['!!lentile biconvexe (convergente)!!, care cresc puterea de convergență'] },
      { h: 'Rezultatul', d: ['imaginea vine pe retină'] },
    ],
  },
  {
    scene: 'cards', anim: false, spec: 'Static: patru carduri (astigmatism, prezbitism, cataractă, acuitate 5/5); se aprinde cardul punctului.',
    sceneOpts: { cards: [['astigmatism', 'denivelări pe cornee\nfocare multiple\nlentile cilindrice'], ['prezbitism', 'cristalinul pierde\nelasticitatea\nnu mai vezi aproape'], ['cataractă', 'calciu în cristalin\ncristalin opac'], ['acuitate', 'normal 5/5\ndensitatea receptorilor\ndin centrul retinei']], cols: 2 },
    kick: 'A · Tema OSPE 5 · Restul', title: 'Astigmatism, prezbitism, cataractă: ce e stricat la fiecare',
    hud: ['tematica OSPE, tema 5 (p. 107–110 în ediția din tematică) · aici pag. 99–100'],
    points: [
      { h: 'Astigmatismul', d: ['!!denivelări pe suprafața corneei!! → focare multiple', 'corecția: !!lentile cilindrice!!'] },
      { h: 'Prezbitismul', d: ['cristalinul îmbătrânit nu se mai bombează: nu se mai acomodează la aproape'] },
      { h: 'Cataracta', d: ['calciul acumulat cu vârsta opacifiază cristalinul'] },
      { h: 'Acuitatea vizuală', d: ['depinde de densitatea receptorilor din zona centrală a retinei; normal !!5/5!!'] },
    ],
    xtra: 'Prezbitismul se corectează cu ochelari convergenți pentru aproape (manual); LP-ul nu spune ce lentilă se folosește.',
  },
  {
    scene: 'field', anim: false, spec: 'Static: graficul câmpului vizual (perimetru) pentru un ochi, cu conturul pentru alb și, pe punctul 3, conturele pentru culori; pe punctul 4 un scotom.',
    kick: 'A · Câmpul vizual', title: 'Cât vezi când privești fix înainte',
    hud: SV,
    points: [
      { h: 'Ce e', d: ['aria cuprinsă de ochi când privește fix înainte; limitat sus de arcada sprâncenoasă, medial de nas, jos de pomeți; diferă fiziologic după facies'] },
      { h: 'Lateral', d: ['deschis: poate trece de !!110°!!'] },
      { h: 'Pe culori', d: ['diferit pentru cele 3 culori fundamentale, din cauza dispunerii diferite a conurilor'] },
      { h: 'Tulburările', d: ['!!scotoame!! (zone oarbe; pata oarbă = scotom fiziologic)', 'hemianopsii: lipsește o jumătate, întotdeauna bilaterale, depind de localizarea leziunii · îngustări ale câmpului vizual'] },
    ],
    xtra: 'Ordinea de pe grafic (alb cel mai larg, apoi albastru, roșu, verde) e cea din manuale; LP-ul spune doar că e diferit pe culori.',
  },

  // ---------------- B · PROBELE PRACTICE ----------------
  {
    scene: 'bench', anim: true, beatDur: 5,
    spec: 'Bancul optic cu riglă în cm, flacăra la stânga, lentila la 0. Punctul 1: lentila +7 D, ecranul la 14 cm (linia verde „retina normală”). Punctul 2: lentila +12 D, ecranul alunecă la 8 cm. Punctul 3: apare în față lentila −5 D, ecranul revine la 14 cm. Punctul 4: lentila +4 D, ecranul alunecă la 25 cm. Punctul 5: se adaugă +3 D, ecranul revine la 14 cm.',
    kick: 'B · A · Formarea imaginii pe banc', title: 'Un ochi din lentile: miopia și hipermetropia pe banc',
    hud: SV,
    points: [
      { h: 'Ochiul normal', d: ['lentilă convergentă de ~7 D: imaginea clară pe ecran (hârtie de calc) la !!~14 cm!! = axul „ochiului experimental”'] },
      { h: 'Ochiul miop', d: ['lentilă de 12 D (cristalin prea bombat): imaginea clară la ~8 cm, în fața „retinei”'] },
      { h: 'Corecția miopiei', d: ['pui în față o lentilă !!divergentă de −5 D!!: imaginea revine pe ecran'] },
      { h: 'Ochiul hipermetrop', d: ['lentilă de +4 D (cristalin prea plat): imaginea clară la ~25 cm, în spatele „retinei”'] },
      { h: 'Corecția hipermetropiei', d: ['adaugi o lentilă de +3 D: imaginea revine pe ecran'] },
    ],
    xtra: 'Puterile se adună: 12 − 5 = 7 D și 4 + 3 = 7 D, adică exact puterea ochiului „normal”; distanța clară ≈ 100 / dioptrii (cm): 100/7 ≈ 14, 100/12 ≈ 8, 100/4 = 25.',
  },
  {
    scene: 'optotype', anim: false, spec: 'Static: optotipul cu rândurile (50 m … 5 m); caseta 5/5 și exemplul 5/50; se aprinde pe rând ce spune punctul.',
    kick: 'B · B · Acuitatea vizuală', title: 'Citești de la 5 m: ultimul rând înseamnă 5/5',
    hud: SV,
    points: [
      { h: 'Optotipul', d: ['primul rând se citește normal de la 50 m, apoi 40, 30, 25, 20, 15, 12, 10, 8, 6, ultimul de la 5 m'] },
      { h: 'Proba', d: ['de la 5 m, cu un singur ochi; notezi ultimul rând citit corect'] },
      { h: 'Exprimarea', d: ['raport: !!distanța de citire (5 m) / distanța de la care ar trebui citit ultimul rând văzut!!'] },
      { h: 'Exemplu', d: ['vezi de la 5 m doar primul rând (normal de la 50 m) → acuitate !!5/50!!'] },
      { h: 'Corecția la LP', d: ['pui lentile tot mai puternice până la ~5/5: dacă bănuiești miopie, începi cu divergente; dacă acuitatea nu se îmbunătățește, încerci convergente (hipermetropie); dacă rezultatul rămâne slab, poate fi și astigmatism (lentile cilindrice)'] },
    ],
  },
  {
    scene: 'purkinje', anim: false, spec: 'Static: sus perdeaua și copacul de afară; jos ochiul cu trei imagini ale flăcării (două drepte, una răsturnată); pe punctul 3 imaginea dreaptă de pe cristalin se mișcă.',
    kick: 'B · C · Acomodarea', title: 'O lentilă nu poate avea două focare: perdeaua și Purkinje-Sanson',
    hud: SV,
    points: [
      { h: 'Perdeaua', d: ['nu vezi clar simultan ochiurile perdelei și obiectele de afară: o lentilă nu are 2 distanțe focale'] },
      { h: 'Purkinje-Sanson', d: ['în camera obscură, subiectul privește o lumânare la ~1 m; examinatorul vede !!3 imagini!! ale flăcării', '2 drepte (pe cornee și pe fața anterioară a cristalinului) + 1 !!răsturnată!! (fața posterioară, oglindă concavă)'] },
      { h: 'Când focalizează dincolo de lumânare', d: ['capul nemișcat: !!imaginile drepte se mișcă!!, datorită mișcării suprafețelor cristalinului și corneei'] },
    ],
  },
  {
    scene: 'pupil', anim: true, beatDur: 5,
    spec: 'Doi ochi din față. Punctul 1: o lanternă luminează ochiul din stânga (fascicul galben). Punctul 2: ambele pupile se micșorează deodată, cea iluminată puțin mai mult. Punctul 3: textul verde „diferența ≤ 2 mm: nu e anizocorie”. Punctul 4: cutia întunecată: lumina albă se stinge, cronometrul pornește, lumina colorată slabă apare treptat (oprești cronometrul). Punctul 5: LED-ul roșu pâlpâie la frecvență mică; frecvența crește și pare aprins continuu.',
    kick: 'B · D · Adaptarea la lumină', title: 'Lumina într-un ochi strânge ambele pupile',
    hud: SV,
    points: [
      { h: 'Reflexul pupilar', d: ['proiectezi lumina spre un ochi'] },
      { h: 'Ce vezi', d: ['!!micșorarea sincronă a ambelor pupile!!, mai accentuată la ochiul iluminat'] },
      { h: 'Normal', d: ['inegalitatea dintre pupile !!nu depășește 2 mm!!: nu e anizocorie'] },
      { h: 'Timpul de recuperare al pigmentului', d: ['cutie întunecată: lumină albă puternică, se stinge (pornești cronometrul), apoi lumină colorată slabă (oprești când o vezi); normal !!nu depășește 10 s!!'] },
      { h: 'Persistența', d: ['LED colorat + generator de impulsuri: la frecvență mică pâlpâie, crescând-o pare aprins continuu'] },
    ],
  },
  {
    scene: 'placido', anim: false, spec: 'Static: stânga, reflexia cercurilor Placido pe o cornee normală (cercuri) și pe una cu astigmatism (deformate); dreapta, coala cu cerc și pătrat pentru pata oarbă (pe punctul 2 pătratul dispare și reapare).',
    kick: 'B · E–F · Astigmatismul și pata oarbă', title: 'Cercuri strâmbe pe cornee; un pătrat care dispare',
    hud: SV,
    points: [
      { h: 'Keratoscopul Placido', d: ['planșă cu cercuri concentrice; examinatorul privește reflexia lor pe cornee', 'normal: cercuri concentrice; !!corneea denivelată (astigmatism) → cercuri deformate!!'] },
      { h: 'Pata oarbă (Mariotte)', d: ['acoperi ochiul drept, cu stângul privești fix cercul de la ~2 m și te apropii', 'la un moment dat !!pătratul dispare!!, apoi reapare: imaginea lui cade pe pata oarbă (pentru ochiul drept: privești pătratul, dispare cercul)'] },
    ],
  },
  {
    scene: 'perimeter', anim: false, spec: 'Static: perimetrul (semicerc, bila albă la centru, obiectul roșu venind dinspre periferie) și o planșă cu puncte verzi și o cifră roșie pentru discromatopsii.',
    kick: 'B · G–H · Câmpul vizual și culorile', title: 'Perimetrul desenează câmpul vizual; planșele prind daltonismul',
    hud: SV,
    points: [
      { h: 'Perimetrul', d: ['bărbia în suport, un ochi acoperit, privești fix bila albă din centru', 'obiectul alb (sau colorat) vine !!dinspre periferie spre centru!!; notezi unghiul unde îl vezi, rotești semicercul cu 10°', 'la LP: alb + cele 3 culori, ambii ochi, la cel puțin 3 studenți'] },
      { h: 'Discromatopsiile', d: ['planșe din nuanțe de !!roșu și verde!! pe care subiectul nu le poate deosebi; cifre tot mai intense arată gradul afectării'] },
    ],
  },
  {
    scene: 'illusions', anim: false, spec: 'Static: trei panouri: Ponzo (șine + două bare egale), grila Hermann (pete gri), figura Rubin (vază / fețe).',
    kick: 'B · I · Iluziile optice', title: 'Trei feluri de a păcăli creierul',
    hud: SV,
    points: [
      { h: 'Propriu-zise', d: ['imaginea de pe retină diferă de obiect: perspectiva (Ponzo, șinele care par să se apropie); două lumini în întuneric: cea mai intensă pare cea mai apropiată'] },
      { h: 'Fiziologice', d: ['diferențe mari de stimulare (contrast): grila Hermann'] },
      { h: 'Cognitive', d: ['!!cele mai complexe!!, asocieri în subconștient: figurile Rubin (vază sau fețe), „The spinning dancer”'] },
      { h: 'De ce apar', d: ['imaginile sunt mixate la chiasma optică și prelucrate cortical; interpretarea poate diferi de mărimile fizice reale'] },
    ],
  },
  {
    scene: 'refrStill', layout: 'script', anim: false, spec: 'Desenul miopiei corectate, fix, lângă scriptul cronometrat.',
    kick: 'B · La OSPE · Tema 5', title: 'Ce spui cu voce tare: viciile de refracție și cataracta',
    hud: ['script de ~2–3 minute · formatul stației nu e încă publicat'],
    script: [
      { tm: 'Principiul', at: '0:00–0:25', tx: 'Ochiul formează pe retină o imagine **reală, răsturnată și mai mică**. Corneea are cea mai mare putere de refracție (~42 dioptrii), iar **cristalinul**, fiind elastic, își schimbă curbura și reglează claritatea imaginii.' },
      { tm: 'Miopia', at: '0:25–0:55', tx: 'În !!miopie!!, la optotip (5 m, un ochi), acuitatea e sub 5/5 și se îmbunătățește cu **lentile biconcave (divergente)**. Pe banc, ochiul miop (lentila de 12 D) formează imaginea la 8 cm în loc de 14, adică **în fața retinei**; cu −5 D imaginea revine pe ecran. De ce: globul e prea lung sau cristalinul prea bombat.' },
      { tm: 'Hipermetropia', at: '0:55–1:25', tx: 'În !!hipermetropie!!, dacă divergentele nu ajută, acuitatea se îmbunătățește cu **lentile biconvexe (convergente)**. Pe banc, ochiul hipermetrop (+4 D) formează imaginea la 25 cm, adică **în spatele retinei**; cu +3 D revine la 14 cm. De ce: globul e scurt sau cristalinul aplatizat.' },
      { tm: 'Astigmatism', at: '1:25–1:50', tx: 'În **astigmatism**, la **keratoscopul Placido** cercurile reflectate pe cornee apar deformate; corecția cere **lentile cilindrice**. De ce: corneea are denivelări, deci apar focare multiple.' },
      { tm: 'Prezbitism, cataractă', at: '1:50–2:20', tx: 'În !!prezbitism!! ochiul nu se mai acomodează la aproape, pentru că cristalinul își pierde elasticitatea și nu se mai bombează. În !!cataractă!! cristalinul devine opac: calciul acumulat cu vârsta **opacifiază cristalinul**.' },
    ],
    durs: [10, 14, 13, 10, 11],
  },

  // ---------------- C · ELECTROOCULOGRAFIA ----------------
  {
    scene: 'reading', anim: false, spec: 'Static: propoziția „MIȘCAREA SACADATĂ: …” cu săriturile privirii de la cuvânt la cuvânt; bara 90% fixare / 10% mișcare; traseul EOG în trepte la citit; caseta citire atentă / neatentă.',
    kick: 'C · Mișcările ochilor', title: 'La citit privirea sare din cuvânt în cuvânt',
    hud: SE,
    points: [
      { h: 'Fixarea', d: ['voluntară (îndrepți privirea unde vrei) și involuntară (urmărești automat obiectul găsit); de obicei se suprapun', 'fiecare glob e mișcat de 3 seturi de mușchi: sus-jos, dreapta-stânga, rotație'] },
      { h: 'Mișcarea sacadată', d: ['la citit: fixări rapide alternând cu mișcări rapide, de amplitudine mică', '!!~10% din timp mișcare, ~90% fixare!!; propoziția se citește în ~2 s, doar ~¼ s e mișcare'] },
      { h: 'Pare lină', d: ['pentru că !!creierul suprimă imaginile din timpul mișcării!! globilor oculari'] },
      { h: 'Atent vs. neatent', d: ['citire neatentă: mai puține sacade, privirea pe mijlocul cuvântului', 'citire atentă: mai multe sacade, privirea pe începutul cuvântului'] },
    ],
  },
  {
    scene: 'saccade', anim: true, beatDur: 5,
    spec: 'Pe hârtie se desenează poziția ochiului în timp: după linia roșie a stimulului urmează ~200 ms fără mișcare (latența), apoi un salt sigmoid de ~80 ms până la ~20°. Apar cotele latență, durată, amplitudine. Jos tabelul 5 (unghi – durată – viteză).',
    kick: 'C · Parametrii sacadei', title: 'O sacadă: 200 ms de așteptare, 80 ms de zbor',
    hud: SE,
    points: [
      { h: 'Valorile medii', d: ['viteza angulară !!~400°/s!! (poate ajunge la 700°/s) · amplitudinea ~20° · durata ~80 ms · latența ~200 ms'] },
      { h: 'Nu le controlezi', d: ['parametrii nu pot fi modificați voluntar, dar pot fi influențați de atitudinea și atenția celui examinat'] },
      { h: 'Viteza maximă', d: ['de obicei la jumătatea drumului; la sacade mari (peste 25°) mai devreme, urmată de o decelerare mai lungă', 'de obicei o subfixare + o mică corecție; apoi micro-sacade de menținere'] },
      { h: 'Durata depinde de unghi', d: ['!!pentru un anumit unghi, durata sacadei e constantă!!: 10° → 40 ms (250°/s), 20° → 60 ms (333°/s), 30° → 80 ms (375°/s), 40° → 100 ms (400°/s), 50° → 120 ms (417°/s), 60° → 140 ms (429°/s)'] },
    ],
    xtra: 'Valorile medii (~20°, ~80 ms, ~400°/s) și tabelul 5 (20° → 60 ms) vin din locuri diferite ale LP-ului și nu se potrivesc exact; la examen le dai pe amândouă așa cum sunt scrise.',
  },
  {
    scene: 'dipole', anim: true, beatDur: 5,
    spec: 'Ochiul văzut de sus, cu + la cornee și − în spate, electrozii stânga/dreapta. Punctul 2: ochiul se rotește spre dreapta și traseul de jos urcă (pozitiv). Punctul 3: ochiul se mișcă stânga-dreapta și traseul oscilează în oglindă. Punctul 4: textul cu valorile.',
    kick: 'C · Principiul EOG', title: 'Ochiul e o mică baterie care se rotește',
    hud: SE,
    points: [
      { h: 'Dipolul corneo-retinian', d: ['!!corneea e electropozitivă față de spatele globului!!: polul + în față, polul − în spate (observat încă din 1840)'] },
      { h: 'Electrodul spre care privești', d: ['dacă corneea se orientează spre un electrod, acesta măsoară un !!potențial pozitiv!!; privind drept înainte, semnalul e 0'] },
      { h: 'Mișcarea = semnal', d: ['mișcarea globilor rotește dipolul; electrozii din jurul ochilor înregistrează asta: electrooculografia (EOG)'] },
      { h: 'Cifrele', d: ['potențialul variază continuu: 0,4–1,0 mV · precizie ~2° · rotația maximă a dipolului 70° · amplitudini tipice 5–20 µV'] },
      { h: 'Avantaje și dezavantaje', d: ['dezavantaje: potențialul variază (ex. cu oboseala), multe artefacte musculare', 'avantaje: disconfort minim, merge și pe întuneric sau cu ochii închiși → examinare de rutină a sistemului oculomotor'] },
    ],
  },
  {
    scene: 'eogLab', anim: false, spec: 'Static: trei înregistrări: 10A orizontal (trepte sus/jos), 10B vertical, 10C X-Y cu „Dots”; caseta cu regulile înregistrării.',
    kick: 'C · A · Înregistrarea cu BIOPAC', title: 'Lesson 10: orizontal, vertical și X-Y',
    hud: SE,
    points: [
      { h: '10A · orizontal', d: ['30 s, privești dreapta-stânga de mai multe ori, începând spre dreapta; numeri de câte ori a privit în fiecare parte'] },
      { h: '10B · vertical', d: ['30 s, sus-jos, mișcare maximă, începând în sus'] },
      { h: '10C · X-Y + „Dots”', d: ['X = orizontal, Y = vertical: un punct arată unde privește subiectul', '„Dots”: toate punctele; !!puncte dese = mișcare lentă, rare = mișcare bruscă!!'] },
      { h: 'Reguli', d: ['subiectul relaxat, exact în fața monitorului; !!nu mișcă deloc capul!!, nu vorbește, nu râde', 'aparatura: MP30, cabluri SS2L, electrozi + gel; la „Setup” urmărești punctul albastru de pe ecran'] },
    ],
  },
  {
    scene: 'pendulum', anim: true, beatDur: 5,
    spec: 'Două hârtii. Punctul 1: se desenează traseul albastru al pendulei reale: o oscilație lină, amortizată. Punctul 2: se desenează traseul roșu al pendulei imaginate: trepte neregulate, sacadate. Punctul 3: textul despre schizofrenie.',
    kick: 'C · B · Urmărirea unui obiect', title: 'Fără obiect real, ochiul sare în loc să alunece',
    hud: SE,
    points: [
      { h: 'Pendula reală', d: ['la stimul mobil, urmărirea e !!continuă, lină!!'] },
      { h: 'Pendula imaginată', d: ['cu ochii închiși, fără stimul, nu există feed-back corect: mișcarea devine !!sacadată, neregulată!!, deși subiectul își imaginează o mișcare lină'] },
      { h: 'Patologic', d: ['urmărirea lină poate fi alterată în unele boli, ex. !!schizofrenia!!'] },
    ],
  },
  {
    scene: 'ledSacc', anim: false, spec: 'Static: panoul cu LED-uri la 10–50° stânga/dreapta, subiectul în fața lui; traseul cu sacade tot mai mari; pe punctul 3 textul despre durata constantă.',
    kick: 'C · C–E · Sacadele, cititul, imaginile', title: 'LED-uri la unghiuri diferite, texte și imagini',
    hud: SE,
    points: [
      { h: 'C · Sacadele la LED', d: ['privești centrul panoului, apoi LED-ul aprins, apoi iar centrul, fără să miști capul', 'LED-ul la 10°, 20°, 30°, 40°, 50°, alternativ dreapta – stânga; se repetă (cel puțin media a două măsurători)', 'mai sunt necesare cel puțin 2 persoane (una mută LED-ul, una notează); sacada o măsori de la markerul aprinderii LED-ului'] },
      { h: 'D · Cititul', d: ['primul text, în gând: numeri sacadele și cuvintele de pe rând', 'al doilea text: în gând, șoptit, apoi cu voce tare'] },
      { h: 'Ce demonstrezi', d: ['!!durata constantă a sacadelor pentru același unghi!!', 'E · imaginea: calibrare cu cifrele 1–5, apoi două imagini (câte cel mult 5 s): ce elemente captează privirea'] },
    ],
  },
];

/* ---------------- RECAPITULAREA (ultimele slide-uri) ---------------- */
const at = (k) => SLIDES.findIndex((s) => s.kick === k) + 1;
const sM = at('A · Tema OSPE 5 · Miopia'), sH = at('A · Tema OSPE 5 · Hipermetropia'), sR = at('A · Tema OSPE 5 · Restul'), sS = at('B · La OSPE · Tema 5');
const REC = [
  {
    scene: 'ladder', anim: false, spec: 'Static: scara răspunsului (boala → proba → ce iese anormal → de ce); se aprinde treapta punctului.',
    sceneOpts: { title: 'la tema OSPE 5', steps: [['boala', 'ce viciu de refracție'], ['proba', 'optotip, banc, Placido'], ['ce iese', 'unde cade focarul'], ['de ce', 'glob, cristalin, cornee']] },
    kick: 'Recapitulare · LP 2 · Start', title: 'Recapitularea LP 2: tema OSPE 5 și restul pe două pagini',
    points: [
      { h: 'Boala', d: ['miopie, hipermetropie, astigmatism, prezbitism, cataractă'] },
      { h: 'Proba', d: ['!!optotipul de la 5 m!! (acuitatea), bancul optic, keratoscopul Placido'] },
      { h: 'Ce iese anormal', d: ['!!focarul în fața / în spatele retinei!!, cercuri deformate, acuitate sub 5/5'] },
      { h: 'De ce', d: ['globul prea lung / scurt, cristalinul prea bombat / plat sau neelastic, corneea denivelată'] },
    ],
  },
  {
    scene: 'refrMap', anim: false, spec: 'Static: cinci benzi colorate: viciul, ce e stricat, ce lentilă corectează.',
    kick: 'Recapitulare · Tema 5', title: 'Viciile de refracție și cataracta, pe scurt',
    points: [
      { h: 'Miopie', d: ['glob lung / cristalin prea bombat → focar !!în fața retinei!! → lentile biconcave (divergente)'] },
      { h: 'Hipermetropie', d: ['glob scurt / cristalin aplatizat → focar !!în spatele retinei!! → lentile biconvexe (convergente)'] },
      { h: 'Astigmatism', d: ['denivelări pe cornee → focare multiple → lentile cilindrice; se vede cu keratoscopul Placido'] },
      { h: 'Prezbitism și cataractă', d: ['prezbitism: cristalinul nu se mai bombează (nu mai vezi aproape)', 'cataractă: calciu → !!cristalin opac!!'] },
    ],
  },
  {
    scene: 'cards', anim: false, spec: 'Static: cinci carduri, câte unul pe punct; se aprinde cardul punctului.',
    sceneOpts: { cards: [['tunicile', 'cornee ~42 D\nSchlemm → glaucom'], ['retina', 'fovea: numai conuri\n560 nm'], ['probele', 'banc 7 / 12 / 4 D\nPurkinje: 2 + 1'], ['câmpul vizual', 'lateral peste 110°\nscotoame'], ['timpi · pupilă', 'latență 1/10 s · persistență 0,15 s\npupile ≤ 2 mm · pigment ≤ 10 s']], cols: 2 },
    kick: 'Recapitulare · Analizatorul vizual', title: 'Cifrele analizatorului vizual pe o pagină',
    points: [
      { h: 'Tunicile', d: ['sclerotica (+ corneea, limbusul cu canalul Schlemm → glaucom), coroida (iris, pupilă), retina'] },
      { h: 'Retina', d: ['!!fovea: numai conuri!!; pata oarbă: fără receptori; sensibilitate maximă la verde (560 nm)'] },
      { h: 'Probele', d: ['banc: 7 D → 14 cm; 12 D → 8 cm (+ −5 D); 4 D → 25 cm (+ +3 D)', 'Purkinje-Sanson: 2 imagini drepte + 1 răsturnată; reflexul pupilar sincron'] },
      { h: 'Câmpul vizual', d: ['lateral peste 110°; scotoame, hemianopsii (bilaterale), îngustări'] },
      { h: 'Timpii și pupila', d: ['latență ~1/10 s, persistență ~0,15 s; fuziune: sub 15/s flash-uri, peste 40/s licărirea abia se percepe', 'pupile: diferență ≤ 2 mm; recuperarea pigmentului nu depășește 10 s'] },
    ],
  },
  {
    scene: 'saccadeStill', anim: false, spec: 'Static: sacada cu latență, durată, amplitudine și tabelul 5.',
    kick: 'Recapitulare · Electrooculografia', title: 'EOG pe o pagină',
    points: [
      { h: 'Principiul', d: ['!!corneea + față de spatele globului!! (dipol); electrodul spre care privești → pozitiv; drept înainte → 0'] },
      { h: 'Sacada', d: ['~400°/s · ~20° · ~80 ms · latență ~200 ms; !!durata constantă pentru același unghi!!'] },
      { h: 'Cititul', d: ['~10% mișcare, ~90% fixare; creierul suprimă imaginile din timpul mișcării'] },
      { h: 'Urmărirea', d: ['reală: lină; imaginată: sacadată; alterată în schizofrenie'] },
    ],
  },
  {
    scene: 'cards', anim: false, spec: 'Static: cinci carduri cu capcanele; se aprinde cardul punctului.',
    sceneOpts: { cards: [['lentilele', 'miop: biconcavă\nhipermetrop: biconvexă'], ['corneea', 'refractă cel mai mult\nnu cristalinul'], ['fovea', 'numai conuri\nfără bastonașe'], ['EOG', 'corneea e +\nspatele e −'], ['prezbitism', 'cristalin neelastic\n≠ glob scurt']], cols: 2 },
    kick: 'Recapitulare · Capcane', title: 'Unde se greșește la LP 2',
    points: [
      { h: 'Nu inversa lentilele', d: ['miopia: !!divergentă (biconcavă)!!; hipermetropia: convergentă (biconvexă)'] },
      { h: 'Cine refractă cel mai mult', d: ['corneea (~42 dioptrii), nu cristalinul; cristalinul reglează claritatea'] },
      { h: 'Fovea', d: ['numai conuri; bastonașele sunt spre periferie'] },
      { h: 'Semnul EOG', d: ['corneea e polul pozitiv, spatele globului negativ'] },
      { h: 'Prezbitism ≠ hipermetropie', d: ['prezbitism: cristalinul își pierde elasticitatea (nu se mai bombează la aproape); hipermetropie: glob scurt sau cristalin aplatizat'] },
    ],
  },
  {
    scene: 'refrMap', anim: false, spec: 'Static: același desen recapitulativ.',
    kick: 'Recapitulare · Tabelul', title: 'Tot LP-ul într-un tabel',
    table: {
      head: ['Ce', 'Ce ții minte'],
      rows: [
        ['Globul ocular', '3 tunici; corneea ~42 D; canalul Schlemm → glaucom; iris = diafragma; midriază (atropină) / mioză'],
        ['Retina', 'conuri ~7 mil. (R, V, A), bastonașe ~130 mil.; fovea numai conuri; pata oarbă; latență 1/10 s, persistență 0,15 s'],
        ['Tema 5', '!!miopie: în fața retinei, biconcavă; hipermetropie: în spate, biconvexă!!; astigmatism: cilindrice; prezbitism; cataractă'],
        ['Probele vizuale', 'banc 7/12/4 D; optotip 5/5, 5/50; Purkinje-Sanson; pupilă ≤ 2 mm; Placido; Mariotte; perimetru; planșe roșu-verde'],
        ['EOG', 'dipol cornee +; sacada 400°/s, 20°, 80 ms, latență 200 ms; durată constantă pe unghi; BIOPAC 10A/10B/10C'],
      ],
    },
  },
];
SLIDES.push(...REC);
{
  const r0 = SLIDES.length - REC.length + 1, last = SLIDES.length;
  REC[0].hud = [`secțiunea de recapitulare · sl. ${r0}–${last}`];
  REC[0].xtra = `Cum o folosești (~30 min): citești slide-ul temei 5, apoi spui scriptul cu voce tare, cu cronometrul (sl. ${sS}). Unde te încurci: miopia pe sl. ${sM}, hipermetropia pe sl. ${sH}, restul viciilor pe sl. ${sR}. La final: capcanele și tabelul.`;
  REC[1].hud = [`slide-urile complete: sl. ${sM}–${sR} · scriptul: sl. ${sS}`];
  REC[2].hud = [`detaliile: sl. ${at('A · Globul ocular')}–${at('B · I · Iluziile optice')}`];
  REC[3].hud = [`detaliile: sl. ${at('C · Mișcările ochilor')}–${at('C · C–E · Sacadele, cititul, imaginile')}`];
  const g = SLIDES[1].sceneOpts, A = at('A · Globul ocular'), B = at('B · A · Formarea imaginii pe banc'), Cc = at('C · Mișcările ochilor');
  g.rows = [['A · Analizatorul vizual + tema 5', `sl. ${A}–${B - 1}`], ['B · Probele practice + scriptul', `sl. ${B}–${Cc - 1}`], ['C · Electrooculografia', `sl. ${Cc}–${r0 - 1}`], ['Recapitulare', `sl. ${r0}–${last}`]];
  g.hot = [0, 1]; g.groups = [[0], [1], [2], [3]];
}
