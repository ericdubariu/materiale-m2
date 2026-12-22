// Histo LP 4 · Modulul 2 · țesutul muscular: neted (HE, jejun) și striat scheletal (HE, limbă). PE NIVELURI.
// Textul vine din LP 4 oficial (Disciplina de Histologie, UMFST, an II, modulul II, 2026–2027) și din tematica modulului;
// e textul deck-ului histo-lp04-anim, neschimbat. Aici e doar împărțirea pe niveluri și stațiile (jos, la NIVELE).
// `xtra` = avertisment scurt (chenarul albastru), nu materie.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['HE', 'colorația hematoxilină-eozină'], ['HF', 'hematoxilina ferică'], ['OSPE', 'examen practic structurat pe stații'],
  ['DD', 'diagnostic diferențial'], ['EN', 'termenul în engleză'], ['LA', 'termenul în latină'], ['ob.', 'obiectivul'], ['p', 'puncte'],
  ['PDF', 'fișier de document, pentru printat'], ['M2', 'Modulul 2'], ['min', 'minute'], ['vs.', 'față de (versus)'],
];
export const TERMS = [
  ['fusiform', 'fusiformă', 'în formă de fus: subțire la capete, bombată la mijloc'],
  ['efilat', 'efilate', 'subțiate, ascuțite'],
  ['hipocrom', 'hipocrom', 'colorat palid'],
  ['eozinofil', 'eozinofil', 'ia eozina (roz)'],
  ['tunici', 'tunicile', 'straturile peretelui unui organ tubular'],
  ['seroasa', 'seroasa', 'tunica externă a peretelui intestinal'],
  ['etalare', 'etalare', 'întinderea unui organ subțire direct pe lamă, fără secționare'],
  ['pensulare', 'pensulare', 'îndepărtarea unui strat prin periere cu pensula'],
  ['sarcolem', 'sarcolema', 'membrana celulei musculare striate'],
  ['sarcoplasm', 'sarcoplasma', 'citoplasma celulei musculare striate'],
  ['miofibril', 'miofibrile', 'fibrilele contractile din sarcoplasmă, așezate de-a lungul fibrei'],
  ['Leydig', 'colonetele Leydig', 'striațiile longitudinale ale fibrei striate, date de miofibrile'],
  ['Cohnheim', 'câmpurile Cohnheim', 'grupuri de miofibrile, delimitate de septe fine de sarcoplasmă, pe secțiune transversală'],
  ['corion', 'corion', 'țesutul conjunctiv de sub epiteliu'],
  ['Masson', 'Masson-Goldner', 'colorație tricromică: mușchiul roșu, conjunctivul verde'],
];

const T1 = 'HE · mușchi neted (jejun)', T2 = 'HE · mușchi striat (limbă)';

const S = [
  {
    scene: 'musBasics', kick: 'LP 4 · Noțiuni de bază', title: 'Celule alungite, în fascicule, cu puțin conjunctiv între ele',
    hud: ['3 tipuri de țesut muscular'], anim: false, spec: 'Desen fix: un fascicul de fibre alungite, cu țesut conjunctiv verde-roz între fascicule; dedesubt, cele trei tipuri, fiecare cu fibra ei (netedă fusiformă, striată în panglică, cardiacă ramificată, gri: nu intră la LP); structura punctului se încercuiește.',
    points: [
      { h: 'Celulele', d: ['alcătuite din celule **specializate pentru contracție**', 'celule alungite, denumite uzual !!fibre musculare!!'] },
      { h: 'Organizarea', d: ['fibrele se dispun în **fascicule**', 'între fascicule: o cantitate variabilă de **țesut conjunctiv**'] },
      { h: 'Cele trei tipuri', d: ['**neted**, **striat scheletal**, **striat cardiac**', 'la LP 4: neted (jejun) și striat scheletal (limbă)'] },
    ],
    xtra: 'Mușchiul cardiac nu are lamă la LP 4 și nu e în tematica OSPE a Modulului 2.',
    beatDur: 6,
  },
  {
    scene: 'ospe', kick: 'LP 4 · Formatul OSPE', title: 'Fișa de la Histologie: 1 p + 6 p + 2 p, în ordinea asta',
    hud: ['Stația = 7 minute'], anim: false, spec: 'Cronometrul de 7 minute, fix: segmentul punctului se aprinde.',
    points: [
      { h: 'Recunoașterea · 1 p, eliminatoriu', d: ['!!țesutul + organul + colorația!!: „țesut muscular neted, jejun, HE”'] },
      { h: 'Descrierea · max 6 p', d: ['**ob. mic** (tunicile, straturile, fasciculele), apoi **ob. mare** (fibra, nucleul, citoplasma)'] },
      { h: 'DD · 2 p', d: ['**o singură lamă**: cealaltă lamă din LP, cu colorația și organul (0,5 p) și !!3 trăsături × 0,5 p!!'] },
    ],
    why: 'Ambele lame sunt **HE**, deci punctul eliminatoriu îl iei pe **tipul de mușchi**: fusiform cu nucleu central (neted) sau panglică striată cu nuclei periferici (striat).',
    xtra: 'Presupus: fișa e cea oficială a disciplinei (Histologie, „O.S.P.E. – Fișa de evaluare”); pentru M2 nu a apărut una nouă.',
    beatDur: 6,
  },
  // ---------------- LAMA 1 · MUȘCHI NETED ----------------
  {
    scene: 'neLow', kick: 'Lama 1 · ' + T1, title: 'La ob. mic: cele patru tunici ale jejunului',
    hud: ['Lama 1 din 2', '<b>HE</b> · jejun, secțiune transversală'], anim: false, spec: 'Peretele jejunului, fix, de sus în jos: mucoasa cu vilozități (roz-violet), submucoasa (roz pal, laxă, cu vase), musculara groasă (roz intens, două straturi), seroasa subțire; tunica punctului se încercuiește.',
    points: [
      { h: 'Ce observi', d: ['structura și dispoziția celor !!patru tunici!! ale peretelui intestinal'] },
      { h: 'Mucoasa și submucoasa', d: ['**mucoasa**: spre lumen', '**submucoasa**: sub ea'] },
      { h: 'Musculara', d: ['tunica de !!țesut muscular neted!!, formată din **două straturi suprapuse**'] },
      { h: 'Seroasa', d: ['tunica externă, subțire'] },
    ],
    xtra: 'Tematica scrie „ileon” la mușchiul neted, LP-ul arată jejunul: la stație spui organul pe care îl vezi; descrierea musculară e aceeași.',
    beatDur: 6.5,
  },
  {
    scene: 'neLayers', kick: 'Lama 1 · Ob. mare · Musculara · ' + T1, title: 'Două straturi: cel intern tăiat pe lung, cel extern tăiat de-a curmezișul',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Câmp fix al muscularei, stânga stratul intern (fibre fusiforme, roz, cu nucleu alungit central), dreapta stratul extern (secțiuni rotunde-ovalare, roz, cu nucleu central rotund), conjunctiv subțire între ele; stratul punctului se încercuiește.',
    points: [
      { h: 'Stratul intern', d: ['fibre orientate !!circular!!', 'pe secțiune apar !!secționate longitudinal!!: alungite, fusiforme, citoplasmă eozinofilă, **nucleu central, alungit, hipocrom**'] },
      { h: 'Stratul extern', d: ['fibre dispuse **longitudinal**', 'pe secțiune apar **secționate transversal**: rotunde sau ovalare, citoplasmă eozinofilă, **nucleu central, rotund**'] },
    ],
    beatDur: 7,
  },
  {
    scene: 'neWhy', kick: 'Lama 1 · De ce arată așa?', title: 'De ce același mușchi apare o dată ca fuse, o dată rotund sau ovalar',
    hud: ['animație · 3 pași'], anim: true,
    spec: 'Stânga: un segment de intestin desenat ca cilindru orizontal (de la x 180 la 640), cu fața tăiată spre dreapta. Punctul 1: stratul intern se înfășoară în jurul tubului: benzi verticale roz închis apar una câte una de la stânga la dreapta pe cilindru (fibre circulare); în dreapta, pe secțiunea transversală (inel, centrul la 800,467), inelul interior se umple cu fuse alungite, așezate tangent, în același sens. Punctul 2: stratul extern: linii orizontale roz deschis cresc de la stânga la dreapta de-a lungul tubului (fibre longitudinale); pe secțiune, inelul exterior se umple cu puncte rotunde. Punctul 3: un cuțit (linie albă punctată, verticală) coboară peste capătul drept al cilindrului și o săgeată duce spre secțiune; cele două inele se încercuiesc pe rând. Totul se oprește pe cadrul final.',
    points: [
      { h: 'Stratul intern: circular', d: ['fibrele înconjoară tubul; o secțiune transversală prin intestin le taie !!pe lung!!: **fuse**'] },
      { h: 'Stratul extern: longitudinal', d: ['fibrele merg de-a lungul tubului; aceeași secțiune le taie !!de-a curmezișul!!: **rotunde-ovalare**'] },
      { h: 'Pe lamă', d: ['de aceea vezi **două straturi suprapuse**, cu aspect diferit, deși e același țesut'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'neFiber', kick: 'Lama 1 · Ob. mare · Fibra netedă · ' + T1, title: 'Fibra netedă: fus cu un singur nucleu, central',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'O fibră netedă mare, fixă, orizontală: fus roz, cu capetele efilate și mijlocul bombat, citoplasmă omogenă, nucleu unic, central, alungit, palid, paralel cu fibra; dedesubt un fascicul de 6 fibre așezate în cărămidă (capătul uneia la mijlocul vecinei); structura punctului se încercuiește.',
    points: [
      { h: 'Forma', d: ['fibra izolată, în secțiune longitudinală: celulă !!fusiformă!!, cu **extremități subțiri, efilate** și **centrul mai bombat**'] },
      { h: 'Citoplasma', d: ['**omogenă, eozinofilă**'] },
      { h: 'Nucleul', d: ['!!un singur nucleu, central!!, **hipocrom, alungit**', 'cu axul lung **paralel** cu axul lung al celulei'] },
      { h: 'Fasciculele', d: ['majoritatea fibrelor sunt în fascicule, așa încât !!extremitatea unei fibre se găsește la mijlocul fibrei vecine!!'] },
    ],
    beatDur: 7,
  },
  {
    scene: 'neBro', kick: 'Lama 1 · Preparat din LP · Vezica urinară de broască', title: 'Vezica urinară de broască, etalată: fibre izolate și fascicule în rețea',
    hud: ['etalare · vezică de broască'], anim: false, spec: 'Desen fix: fond roz pal, fascicule de fibre netede ca benzi care se încrucișează în toate direcțiile (rețea), printre ele câteva fibre fusiforme izolate, fiecare cu nucleul central alungit; structura punctului se încercuiește.',
    points: [
      { h: 'Ce preparat e', d: ['obținut prin **etalarea vezicii urinare de broască** pe lamă: deci !!nu este o secțiune histologică!!'] },
      { h: 'Pregătirea', d: ['prin **pensulare** s-a îndepărtat mucoasa, ca să se vadă fasciculele și fibrele izolate'] },
      { h: 'Fibrele izolate', d: ['celule **fusiforme**, citoplasmă eozinofilă, omogenă, **un nucleu unic, central, hipocrom, alungit**'] },
      { h: 'Fasciculele', d: ['de grosime și cu **orientare variabilă**: !!aspect de rețea!!'] },
    ],
    xtra: 'Broasca e doar în LP. La OSPE lama e intestinul (jejun în LP, ileon în tematică).',
    beatDur: 7,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'ne', b: 'st', l: 'mușchi neted HE (lama ta)', r: 'mușchi striat HE (lama 2)' }, kick: 'Lama 1 · Diagnostic diferențial', title: 'Neted vs. striat: 1 asemănare, 3 diferențe',
    hud: ['stânga: neted', 'dreapta: striat'], anim: false, spec: 'Două câmpuri fixe față în față (fibre netede fusiforme; fibre striate în panglică); ambele câmpuri se încercuiesc la fiecare punct.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **țesut muscular, HE**, fibre alungite cu citoplasmă eozinofilă, grupate în fascicule'] },
      { h: 'Forma fibrei', d: ['neted: !!fusiformă!!, capete efilate, centru bombat', 'striat: **panglică**'] },
      { h: 'Nucleii', d: ['neted: !!un singur nucleu, central!!, alungit', 'striat: **nuclei multipli, periferici**, sub sarcolemă'] },
      { h: 'Citoplasma', d: ['neted: **omogenă**', 'striat: **heterogenă**, cu striații longitudinale și transversale'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'ne' }, layout: 'script', kick: 'Lama 1 · La OSPE · ' + T1, title: 'Ce spui cu voce tare: mușchiul neted',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:15', tx: 'Preparatul este !!țesut muscular neted!!, într-o secțiune transversală prin **jejun**, colorată !!hematoxilină-eozină!!.' },
      { tm: 'Ob. mic', at: '0:15–0:50', tx: 'Observ structura și dispoziția celor **patru tunici** ale peretelui intestinal: **mucoasa**, **submucoasa**, **musculara** și **seroasa**. Musculara e formată din țesut muscular neted, dispus în **două straturi suprapuse**.' },
      { tm: 'Ob. mare', at: '0:50–2:00', tx: 'În **stratul intern** fibrele sunt orientate **circular** și apar **secționate longitudinal**: celule **fusiforme**, cu **extremități efilate** și **centrul bombat**, cu **citoplasmă omogenă, eozinofilă** și **un singur nucleu, central, hipocrom, alungit**, cu axul paralel cu axul celulei. În **stratul extern** fibrele sunt dispuse **longitudinal** și apar **secționate transversal**, ca structuri **rotunde sau ovalare**, cu **nucleu central, rotund**. Fibrele sunt grupate în **fascicule**, astfel încât **extremitatea unei fibre se găsește la mijlocul fibrei vecine**.' },
      { tm: 'DD', at: '2:00–2:40', tx: 'Îl diferențiez de **țesutul muscular striat scheletal, colorat HE, din limbă**. Asemănare: ambele au fibre alungite, eozinofile, în fascicule. Diferențe: **forma** (fusiformă vs. panglică), **nucleii** (unul central vs. mulți, periferici, sub sarcolemă), **citoplasma** (omogenă vs. heterogenă, cu striații).' },
      { tm: 'Concluzia', at: '2:40–2:50', tx: 'Deci: **țesut muscular neted, jejun, colorație HE**.' },
    ],
    durs: [6, 14, 28, 16, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'jej1', W: 1487, H: 831, marks: [
      { x: 430, y: 100, rx: 55, lab: 'mucoasa', ly: 190 },
      { x: 988, y: 330, rx: 32, lab: 'submucoasa', ly: 420 },
      { x: 1255, y: 450, rx: 210, ry: 80, lab: 'musculara', ly: 565 },
      { x: 1371, y: 650, rx: 10, by: -14, lab: 'seroasa', ly: 740, lx: 1250 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mic · HE', title: 'Jejunul pe lamă: mucoasa, submucoasa, musculara, seroasa',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 4 cercuri aprinse pe rând.',
    points: [
      { h: 'Mucoasa', d: ['spre lumen, cu vilozități'] },
      { h: 'Submucoasa', d: ['sub mucoasă, deasupra muscularei'] },
      { h: 'Musculara', d: ['!!țesut muscular neted!!, două straturi suprapuse'] },
      { h: 'Seroasa', d: ['tunica externă, subțire'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'jej2', W: 1432, H: 758, marks: [
      { x: 350, y: 450, rx: 200, ry: 130, lab: 'strat intern: circular, tăiat longitudinal', ly: 620 },
      { x: 1100, y: 420, rx: 140, ry: 100, lab: 'strat extern: longitudinal, tăiat transversal', ly: 580 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mare · HE', title: 'Musculara: fibre pe lung în stratul intern, rotunde în cel extern',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 2 cercuri aprinse pe rând.',
    points: [
      { h: 'Stratul intern', d: ['fibre **alungite, fusiforme**, nucleu central, alungit, hipocrom'] },
      { h: 'Stratul extern', d: ['fibre !!rotunde sau ovalare!!, nucleu central, rotund'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'bro1', W: 1138, H: 725, marks: [
      { x: 740, y: 248, rx: 30, lab: 'fibră netedă izolată', ly: 326 },
      { x: 161, y: 267, rx: 30, lab: 'fibră netedă izolată', ly: 345 },
      { x: 252, y: 418, rx: 34, lab: 'fascicul', ly: 500 },
      { x: 702, y: 437, rx: 34, lab: 'fascicul', ly: 519 },
      { x: 929, y: 143, rx: 34, lab: 'fascicul', ly: 225 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Vezica urinară de broască · etalare', title: 'Fibre netede izolate și fascicule în rețea',
    hud: ['poză reală · etalare'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Fibră izolată', d: ['**fusiformă**'] },
      { h: 'Fibră izolată', d: ['un nucleu central'] },
      { h: 'Fascicul', d: ['orientare variabilă'] },
      { h: 'Fascicul', d: ['grosime variabilă'] },
      { h: 'Fascicul', d: ['împreună: !!aspect de rețea!!'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'bro2', W: 1503, H: 808, marks: [
      { x: 1201, y: 722, rx: 62, ry: 22, rot: -0.63, by: -30, lab: 'fibră izolată', ly: 790 },
      { x: 1050, y: 317, rx: 70, ry: 24, rot: -1.25, by: -52, lab: 'fibră izolată', ly: 412 },
      { x: 236, y: 216, rx: 40, lab: 'fibre în fascicul', ly: 304 },
    ] },
    xtra: 'Broasca e doar în LP. La OSPE lama e intestinul (jejun în LP, ileon în tematică).',
    kick: 'Lama 1 · Preparat din LP · Vezica urinară de broască · etalare', title: 'Fibra izolată: fus cu nucleu central; în fascicul, capăt lângă mijloc',
    hud: ['poză reală · etalare'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Fibră izolată', d: ['celulă !!fusiformă!!, citoplasmă eozinofilă, omogenă'] },
      { h: 'Fibră izolată', d: ['**nucleu unic, central, hipocrom, alungit**'] },
      { h: 'Fibre în fascicul', d: ['extremitatea unei fibre la **mijlocul fibrei vecine**'] },
    ],
  },
  // ---------------- LAMA 2 · MUȘCHI STRIAT ----------------
  {
    scene: 'stLow', kick: 'Lama 2 · ' + T2, title: 'La ob. mic: fibre în panglică sau rotunde, cu puțin conjunctiv între fascicule',
    hud: ['Lama 2 din 2', '<b>HE</b> · ob. mic'], anim: false, spec: 'Câmp fix din limbă: fascicule de fibre striate secționate longitudinal (panglici roz cu striații fine) și altele secționate transversal (poligoane rotunde-ovalare roz), între ele țesut conjunctiv palid cu un vas, un nerv și o glandă salivară mică; structura punctului se încercuiește.',
    points: [
      { h: 'Forma fibrelor', d: ['!!panglică!! pe secțiune longitudinală', '**rotunde, ovalare** pe secțiune transversală'] },
      { h: 'Sarcolema', d: ['la periferie, membrana celulară: **sarcolema**'] },
      { h: 'Sarcoplasma', d: ['citoplasmă !!eozinofilă, heterogenă!!: **sarcoplasma**'] },
      { h: 'Țesutul conjunctiv', d: ['în **cantitate mică**, cu **vase, nervi și glande salivare mici**'] },
    ],
    beatDur: 6.5,
  },
  {
    scene: 'stLong', kick: 'Lama 2 · Ob. mare · Secțiune longitudinală · ' + T2, title: 'Pe lung: striații în ambele direcții și nuclei la margine',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'O fibră striată mare, fixă, orizontală: panglică roz cu benzi transversale alternante închise/deschise, egal distanțate și perpendiculare pe fibră, și linii longitudinale fine; nuclei alungiți, palizi, multipli, lipiți de margine (sub sarcolemă); fibre vecine sus și jos; structura punctului se încercuiește.',
    points: [
      { h: 'Sarcoplasma', d: ['**eozinofilă și heterogenă**, cu striații așezate ordonat'] },
      { h: 'Striațiile longitudinale', d: ['!!colonetele Leydig!!: se întind de la un capăt la celălalt al fibrei', 'date de **aranjamentul miofibrilelor**'] },
      { h: 'Striațiile transversale', d: ['alternanța regulată de **discuri clare** (palid eozinofile) și **discuri întunecate** (puternic eozinofile)', 'perpendiculare pe axul fibrei, paralele între ele, la distanțe egale'] },
      { h: 'Nucleii', d: ['!!multipli, alungiți, la periferie, sub sarcolemă!!, hipocromi', 'cu axul lung paralel cu axul lung al celulei'] },
    ],
    beatDur: 7.5,
  },
  {
    scene: 'stWhy', kick: 'Lama 2 · De ce arată așa?', title: 'De ce fibra striată are dungi în ambele direcții',
    hud: ['animație · 3 pași'], anim: true,
    spec: 'Fibra striată văzută pe lung, orizontală, în centrul scenei (x 120–880, y 300–640). Punctul 1: miofibrilele cresc una câte una de la stânga la dreapta, 8 linii orizontale paralele, roz, de la un capăt la celălalt al fibrei: striațiile longitudinale. Punctul 2: pe fiecare miofibrilă apar alternativ segmente închise (discuri întunecate) și deschise (discuri clare), de la stânga la dreapta, toate la același nivel pe toate miofibrilele; benzile se aliniază în dungi verticale, perpendiculare pe fibră. Punctul 3: apar nucleii alungiți la marginea de sus și de jos, sub sarcolemă (linia de contur), și se încercuiesc. Totul se oprește pe cadrul final.',
    points: [
      { h: 'Miofibrilele', d: ['merg de la un capăt la celălalt al fibrei: !!striațiile longitudinale!! (colonetele Leydig)'] },
      { h: 'Discurile', d: ['alternanța regulată de **discuri clare și întunecate** din structura miofibrilelor: !!striațiile transversale!!', 'perpendiculare pe axul fibrei, paralele între ele'] },
      { h: 'Nucleii', d: ['**multipli**, așezați !!la periferie, sub sarcolemă!!'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'stTrans', kick: 'Lama 2 · Ob. mare · Secțiune transversală · ' + T2, title: 'De-a curmezișul: fibra rotundă, cu puncte grupate în câmpuri Cohnheim',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Câmp fix cu 7 fibre striate tăiate transversal (poligoane rotund-ovalare roz), cu 0, 1 sau 2 nuclei la margine; în fibra din centru, puncte fine roz grupate în câmpuri, despărțite de linii deschise; conjunctiv subțire între fibre; structura punctului se încercuiește.',
    points: [
      { h: 'Forma', d: ['**rotund-ovalară**'] },
      { h: 'Nucleii', d: ['fără nucleu sau cu unul, **maxim doi**, în funcție de nivelul secțiunii', 'situați !!la periferie, sub sarcolemă!!'] },
      { h: 'Miofibrilele', d: ['apar ca **puncte fine eozinofile**, dispuse în grupuri', 'delimitate de septe fine de sarcoplasmă: !!câmpurile Cohnheim!!'] },
    ],
    beatDur: 7,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'st', b: 'ne', l: 'mușchi striat HE (lama ta)', r: 'mușchi neted HE (lama 1)' }, kick: 'Lama 2 · Diagnostic diferențial', title: 'Striat vs. neted: 1 asemănare, 3 diferențe',
    hud: ['stânga: striat', 'dreapta: neted'], anim: false, spec: 'Două câmpuri fixe față în față (fibre striate în panglică; fibre netede fusiforme); ambele câmpuri se încercuiesc la fiecare punct.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **țesut muscular, HE**, fibre alungite cu citoplasmă eozinofilă, grupate în fascicule'] },
      { h: 'Forma fibrei', d: ['striat: !!panglică!! (pe lung), rotund-ovalară (transversal)', 'neted: **fusiformă**, capete efilate'] },
      { h: 'Nucleii', d: ['striat: !!multipli, periferici, sub sarcolemă!!', 'neted: **unul singur, central**'] },
      { h: 'Citoplasma', d: ['striat: **heterogenă, cu striații** longitudinale și transversale', 'neted: **omogenă**'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'script', sceneOpts: { f: 'st' }, layout: 'script', kick: 'Lama 2 · La OSPE · ' + T2, title: 'Ce spui cu voce tare: mușchiul striat scheletal',
    hud: ['script de 2–3 minute'], anim: false, spec: 'Câmpul desenat, fix, lângă scriptul cronometrat.',
    script: [
      { tm: 'Recunoașterea', at: '0:00–0:15', tx: 'Preparatul este !!țesut muscular striat scheletal!!, din **limbă**, colorat !!hematoxilină-eozină!!.' },
      { tm: 'Ob. mic', at: '0:15–0:50', tx: 'Observ **fibre musculare striate** cu formă de **panglică** pe secțiune longitudinală sau **rotunde, ovalare** pe secțiune transversală, cu **sarcolema** la periferie și **sarcoplasmă eozinofilă, heterogenă**. Între fascicule se află **țesut conjunctiv în cantitate mică**, cu vase, nervi și glande salivare mici.' },
      { tm: 'Ob. mare', at: '0:50–2:05', tx: 'Pe **secțiune longitudinală**, sarcoplasma prezintă striații așezate ordonat: **striații longitudinale**, **colonetele Leydig**, date de aranjamentul miofibrilelor, și **striații transversale**, date de alternanța regulată de **discuri clare** și **discuri întunecate**, perpendiculare pe axul fibrei, paralele și la distanțe egale. **Nucleii sunt multipli, alungiți, hipocromi**, așezați **la periferie, sub sarcolemă**. Pe **secțiune transversală**, fibra e **rotund-ovalară**, cu **0–2 nuclei periferici**, iar miofibrilele apar ca **puncte fine eozinofile**, grupate în **câmpurile Cohnheim**.' },
      { tm: 'DD', at: '2:05–2:45', tx: 'Îl diferențiez de **țesutul muscular neted, colorat HE, din jejun**. Asemănare: ambele au fibre alungite, eozinofile, în fascicule. Diferențe: **forma** (panglică vs. fusiformă), **nucleii** (mulți, periferici vs. unul, central), **citoplasma** (heterogenă, striată vs. omogenă).' },
      { tm: 'Concluzia', at: '2:45–2:55', tx: 'Deci: **țesut muscular striat scheletal, limbă, colorație HE**.' },
    ],
    durs: [6, 14, 30, 16, 4],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'lim1', W: 1373, H: 916, marks: [
      { x: 534, y: 410, rx: 260, ry: 90, rot: 0.35, lab: 'fibre secționate longitudinal', ly: 250 },
      { x: 1050, y: 314, rx: 85, ry: 72, lab: 'fibre secționate transversal', ly: 430 },
      { x: 122, y: 363, rx: 40, lab: 'țesut conjunctiv', ly: 450 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mic · HE', title: 'Limba pe lamă: fascicule pe lung și de-a curmezișul',
    hud: ['poză reală · ob. mic'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Fibre pe lung', d: ['**panglici**, grupate în fascicule'] },
      { h: 'Fibre de-a curmezișul', d: ['!!rotunde, ovalare!!'] },
      { h: 'Țesut conjunctiv', d: ['în **cantitate mică**, cu vase, nervi, glande salivare mici'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'st1', W: 1217, H: 916, marks: [
      { x: 378, y: 289, rx: 18, lab: 'nucleu periferic', ly: 230, lx: 230 },
      { x: 392, y: 404, rx: 18, lab: 'nucleu periferic', ly: 460, lx: 250 },
      { x: 862, y: 589, rx: 30, lab: 'sarcoplasmă', ly: 660 },
      { x: 611, y: 533, rx: 30, lab: 'sarcoplasmă', ly: 610 },
      { x: 41, y: 224, rx: 26, lab: 'țesut conjunctiv', ly: 150, lx: 130 },
      { x: 274, y: 457, rx: 22, lab: 'țesut conjunctiv', ly: 530 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mare · HE', title: 'Fibre striate pe lung: nucleii la margine, sarcoplasma striată',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 6 cercuri aprinse pe rând.',
    points: [
      { h: 'Nucleu', d: ['!!multipli, alungiți, sub sarcolemă!!'] },
      { h: 'Nucleu', d: ['hipocrom, paralel cu fibra'] },
      { h: 'Sarcoplasmă', d: ['**eozinofilă, heterogenă**'] },
      { h: 'Sarcoplasmă', d: ['cu striații transversale'] },
      { h: 'Țesut conjunctiv', d: ['între fibre'] },
      { h: 'Țesut conjunctiv', d: ['cantitate mică'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'st2', W: 1600, H: 1200, marks: [
      { x: 868, y: 152, rx: 34, lab: 'colonete Leydig', ly: 250 },
      { x: 1254, y: 110, rx: 34, lab: 'colonete Leydig', ly: 210 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mare · HE', title: 'Striațiile longitudinale: colonetele Leydig',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 2 cercuri aprinse pe rând.',
    points: [
      { h: 'Colonete Leydig', d: ['!!aspect striat longitudinal!!, dat de aranjamentul miofibrilelor'] },
      { h: 'Colonete Leydig', d: ['de la un capăt la celălalt al fibrei'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'st3', W: 966, H: 604, marks: [
      { x: 444, y: 296, rx: 18, ry: 7, rot: 0.52, lab: 'disc clar', ly: 360, lx: 300 },
      { x: 459, y: 209, rx: 18, ry: 7, rot: 0.52, lab: 'disc întunecat', ly: 150, lx: 320 },
      { x: 861, y: 124, rx: 24, lab: 'citoplasmă eozinofilă, heterogenă', ly: 200, lx: 740 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mare · HE', title: 'Striațiile transversale: discuri clare și întunecate, alternând',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 3 cercuri aprinse pe rând.',
    points: [
      { h: 'Disc clar', d: ['**palid eozinofil**'] },
      { h: 'Disc întunecat', d: ['**puternic eozinofil**: alternanța = !!striațiile transversale!!'] },
      { h: 'Citoplasmă', d: ['eozinofilă, heterogenă'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'tr1', W: 1600, H: 1200, marks: [
      { x: 745, y: 365, rx: 36, lab: 'fibră secționată transversal', ly: 449 },
      { x: 860, y: 292, rx: 24, lab: 'nucleu periferic', ly: 364 },
      { x: 269, y: 524, rx: 36, lab: 'fibră secționată transversal', ly: 608 },
      { x: 1125, y: 500, rx: 36, lab: 'câmpuri Cohnheim', ly: 584 },
      { x: 410, y: 1150, rx: 36, lab: 'câmpuri Cohnheim', ly: 1040 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Ob. mare · HE', title: 'Fibre striate de-a curmezișul și câmpurile Cohnheim',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 5 cercuri aprinse pe rând.',
    points: [
      { h: 'Fibră transversală', d: ['**rotund-ovalară**'] },
      { h: 'Fibră transversală', d: ['nucleu la periferie'] },
      { h: 'Fibră transversală', d: ['0–2 nuclei, după nivelul secțiunii'] },
      { h: 'Câmpuri Cohnheim', d: ['!!puncte fine eozinofile, în grupuri!!'] },
      { h: 'Câmpuri Cohnheim', d: ['delimitate de **septe fine de sarcoplasmă**'] },
    ],
  },
  {
    scene: 'atlas', sceneOpts: { img: 'hf', W: 1600, H: 1200, marks: [
      { x: 983, y: 365, rx: 36, lab: 'striații longitudinale', ly: 449 },
      { x: 1431, y: 500, rx: 36, lab: 'striații longitudinale', ly: 584 },
      { x: 684, y: 263, rx: 36, lab: 'striații transversale', ly: 347 },
      { x: 1013, y: 694, rx: 36, lab: 'striații transversale', ly: 778 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Limba, hematoxilină ferică', title: 'Limba în hematoxilină ferică: striații longitudinale și transversale',
    hud: ['poză reală · HF'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 4 cercuri aprinse pe rând.',
    points: [
      { h: 'Striații longitudinale', d: ['aspect striat longitudinal al sarcoplasmei'] },
      { h: 'Striații longitudinale', d: ['de-a lungul fibrei'] },
      { h: 'Striații transversale', d: ['!!aspect striat transversal!!'] },
      { h: 'Striații transversale', d: ['dungi închise, perpendiculare pe fibră'] },
    ],
    xtra: 'Poza e în hematoxilină ferică (HF), nu în HE. La OSPE lama e HE.',
  },
  {
    scene: 'atlas', sceneOpts: { img: 'lmg1', W: 1458, H: 916, marks: [
      { x: 161, y: 554, rx: 40, lab: 'epiteliu stratificat pavimentos necheratinizat', ly: 660, lx: 340 },
      { x: 519, y: 519, rx: 40, lab: 'corion', ly: 610 },
      { x: 1094, y: 662, rx: 40, lab: 'fibre striate transversal', ly: 760 },
      { x: 1296, y: 326, rx: 40, lab: 'fibre striate longitudinal', ly: 230 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Limba, Masson-Goldner', title: 'Limba în tricromic Masson-Goldner: epiteliu, corion, mușchi',
    hud: ['poză reală · Masson-Goldner'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 4 cercuri aprinse pe rând.',
    points: [
      { h: 'Epiteliu', d: ['**stratificat pavimentos necheratinizat**'] },
      { h: 'Corion', d: ['țesut conjunctiv cu vase și nervi'] },
      { h: 'Fibre striate', d: ['în **secțiune transversală**'] },
      { h: 'Fibre striate', d: ['în **secțiune longitudinală**: mușchiul !!striat al limbii!!'] },
    ],
    xtra: 'Poza e în Masson-Goldner, nu în HE. La OSPE lama e HE.',
  },
  {
    scene: 'atlas', sceneOpts: { img: 'lmg2', W: 1600, H: 916, marks: [
      { x: 1096, y: 423, rx: 36, lab: 'fibre secționate transversal', ly: 520 },
      { x: 1000, y: 667, rx: 36, lab: 'fibre secționate longitudinal', ly: 760 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Limba, Masson-Goldner', title: 'Fibre striate pe lung și de-a curmezișul, una lângă alta',
    hud: ['poză reală · Masson-Goldner'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 2 cercuri aprinse pe rând.',
    points: [
      { h: 'Secțiune transversală', d: ['fibre !!rotund-ovalare!!'] },
      { h: 'Secțiune longitudinală', d: ['fibre în **panglică**'] },
    ],
  },
  // ---------------- FINAL ----------------
  {
    scene: 'recap', kick: 'LP 4 · Recapitulare + capcane', title: 'Ce reții din fiecare lamă',
    hud: ['cele 2 lame'], anim: false, spec: 'Cele două câmpuri desenate, fixe.',
    table: {
      head: ['Lama', 'Ob. mic', 'Ob. mare', 'DD'],
      rows: [
        ['Mușchi neted · jejun · **HE**', '4 tunici; musculara în **2 straturi suprapuse**', '!!fusiformă, un nucleu central!!, alungit, hipocrom; citoplasmă omogenă; intern circular (pe lung), extern longitudinal (rotund)', 'mușchi striat HE (lama 2)'],
        ['Mușchi striat · limbă · **HE**', 'panglici sau rotunde; sarcolemă; sarcoplasmă heterogenă; conjunctiv puțin', '!!striații!! longitudinale (Leydig) + transversale (discuri); nuclei multipli, periferici; transversal: câmpuri Cohnheim', 'mușchi neted HE (lama 1)'],
      ],
    },
    warn: 'Capcane: la neted, nucleul e **rotund** doar în stratul tăiat transversal (cel extern, longitudinal); stratul **intern** e cel **circular**. La striat, pe secțiune transversală vezi **0–2** nuclei, nu mulți: îl recunoști după **periferie** și câmpurile Cohnheim. Masson-Goldner și HF sunt doar în LP; la OSPE lamele sunt **HE**.',
    beatDur: 6,
  },
  {
    scene: 'atlas', sceneOpts: { img: 'conspect', W: 1240, H: 1754, marks: [] },
    kick: 'LP 4 · Conspect pentru caiet', title: 'Ce scrii și ce desenezi în caiet',
    hud: ['conspect · fundal alb'], anim: false, spec: 'Pagina de conspect, fixă: textul sus și desenele simple, cu legendă numerotată.',
    points: [
      { h: 'Textul (sub 100 de cuvinte)', d: ['îl copiezi sus, pe pagină'] },
      { h: 'Desenele', d: ['musculara jejunului cu cele două straturi, fibra netedă, fibra striată pe lung și pe transversal, cu liniile spre numere și legenda alături, ca să le !!recunoști pe lamă!!'] },
    ],
    why: 'Pagina se poate printa: PDF-ul cu conspectul e lângă deck, pe site.',
    beatDur: 6,
  },
];

const P = (img, cap) => ({ img, cap });
const INS = {
  neLow: [P('z_jej1_2', 'Musculara pe lamă'), P('z_jej1_0', 'Mucoasa pe lamă'), P('z_jej1_2', 'Musculara pe lamă'), P('z_jej1_3', 'Stratul extern și seroasa (la margine)')],
  neLayers: [P('z_jej2_0', 'Stratul intern pe lamă'), P('z_jej2_1', 'Stratul extern pe lamă')],
  neWhy: [P('z_jej2_0', 'Intern: fibre pe lung'), P('z_jej2_1', 'Extern: fibre rotunde'), P('jej2', 'Cele două straturi')],
  neFiber: [P('z_bro2_0', 'Fibra izolată pe lamă (vezica de broască)'), P('z_bro2_1', 'Citoplasma omogenă (vezica de broască)'), P('z_bro2_1', 'Nucleul central (vezica de broască)'), P('z_bro2_2', 'Fibre în fascicul (vezica de broască)')],
  neBro: [P('bro1', 'Vezica de broască, etalată'), P('bro1', 'Fără mucoasă'), P('z_bro1_0', 'Fibră izolată'), P('z_bro1_4', 'Fascicule în rețea')],
  stLow: [P('z_lim1_0', 'Fibre pe lung'), P('z_st1_0', 'Marginea fibrei'), P('z_st1_2', 'Sarcoplasma'), P('z_lim1_2', 'Țesut conjunctiv')],
  stLong: [P('z_st1_2', 'Sarcoplasma heterogenă'), P('z_st2_0', 'Colonetele Leydig'), P('z_st3_1', 'Discuri clare și întunecate'), P('z_st1_0', 'Nuclei periferici')],
  stWhy: [P('z_st2_0', 'Striații longitudinale'), P('z_st3_1', 'Striații transversale'), P('z_st1_0', 'Nucleii la margine')],
  stTrans: [P('z_tr1_0', 'Fibra rotund-ovalară'), P('z_tr1_1', 'Nucleu periferic'), P('z_tr1_3', 'Câmpurile Cohnheim')],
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
  id: 'histo-lp04', materie: 'histo', materieNume: 'Histologie', modul: 2, scurt: 'LP 4',
  titlu: 'LP 4 · Țesutul muscular: neted și striat scheletal',
  final: sl('recap'), // după runda de stații: tabelul cu toate lamele și capcanele
};

export const NIVELE = [
  { id: 'baza', titlu: 'Baza: celule alungite, în fascicule', minute: 5, slides: sl('musBasics', 'ospe', 'at-conspect'), statie: null },
  {
    id: 'neted', titlu: 'Mușchiul neted', minute: 15,
    slides: sl('neLow', 'neLayers', 'neWhy', 'neFiber', 'neBro', 'at-jej1', 'at-jej2', 'at-bro1', 'at-bro2', 'dd-ne', 'script-ne'),
    statie: statie('at-jej1', [
      I('Recunoașterea', 'țesut muscular neted, jejun (în tematică: ileon), colorație HE', 'neLow', { elim: true }),
      I('Ob. mic', 'secțiune transversală prin jejun', 'script-ne'),
      I('Ob. mic', 'cele patru tunici ale peretelui intestinal: mucoasa, submucoasa, musculara, seroasa', 'neLow'),
      I('Ob. mic', 'musculara: țesut muscular neted, în două straturi suprapuse', 'neLow'),
      I('Ob. mare', 'stratul intern: fibre circulare, secționate longitudinal (alungite, fusiforme)', 'neLayers'),
      I('Ob. mare', 'stratul extern: fibre longitudinale, secționate transversal (rotunde sau ovalare), nucleu central, rotund', 'neLayers'),
      I('Ob. mare', 'fibra: fusiformă, cu extremități efilate și centrul bombat', 'neFiber'),
      I('Ob. mare', 'citoplasmă omogenă, eozinofilă', 'neFiber'),
      I('Ob. mare', 'un singur nucleu, central, hipocrom, alungit, paralel cu axul celulei', 'neFiber'),
      I('Ob. mare', 'în fascicul: extremitatea unei fibre la mijlocul fibrei vecine', 'neFiber'),
      I('DD', 'lama de comparat: mușchi striat scheletal, HE, din limbă', 'script-ne'),
      I('DD', 'asemănarea: ambele au fibre alungite, eozinofile, în fascicule', 'dd-ne'),
      I('DD', 'diferența 1: fibră fusiformă vs. în panglică', 'dd-ne'),
      I('DD', 'diferența 2: un singur nucleu, central vs. nuclei multipli, periferici, sub sarcolemă', 'dd-ne'),
      I('DD', 'diferența 3: citoplasmă omogenă vs. heterogenă, cu striații', 'dd-ne'),
    ]),
  },
  {
    id: 'striat', titlu: 'Mușchiul striat scheletal', minute: 20,
    slides: sl('stLow', 'stLong', 'stWhy', 'stTrans', 'at-lim1', 'at-st1', 'at-st2', 'at-st3', 'at-tr1', 'at-hf', 'at-lmg1', 'at-lmg2', 'dd-st', 'script-st', 'recap'),
    statie: statie('at-lim1', [
      I('Recunoașterea', 'țesut muscular striat scheletal, limbă, colorație HE', 'script-st', { elim: true }),
      I('Ob. mic', 'fibre în panglică pe secțiune longitudinală, rotunde sau ovalare pe secțiune transversală', 'stLow'),
      I('Ob. mic', 'sarcolema la periferie; sarcoplasmă eozinofilă, heterogenă', 'stLow'),
      I('Ob. mic', 'țesut conjunctiv în cantitate mică, cu vase, nervi și glande salivare mici', 'stLow'),
      I('Ob. mare', 'striații longitudinale: colonetele Leydig, date de aranjamentul miofibrilelor', 'stLong'),
      I('Ob. mare', 'striații transversale: discuri clare și întunecate, perpendiculare pe axul fibrei, paralele, la distanțe egale', 'stLong'),
      I('Ob. mare', 'nuclei multipli, alungiți, hipocromi, la periferie, sub sarcolemă, paraleli cu axul fibrei', 'stLong'),
      I('Ob. mare', 'pe secțiune transversală: 0, 1 sau maxim 2 nuclei, la periferie, sub sarcolemă', 'stTrans'),
      I('Ob. mare', 'pe secțiune transversală: miofibrile ca puncte fine eozinofile, în grupuri delimitate de septe fine de sarcoplasmă (câmpurile Cohnheim)', 'stTrans'),
      I('DD', 'lama de comparat: mușchi neted, HE, din jejun', 'script-st'),
      I('DD', 'asemănarea: ambele au fibre alungite, eozinofile, în fascicule', 'dd-st'),
      I('DD', 'diferența 1: fibră în panglică vs. fusiformă', 'dd-st'),
      I('DD', 'diferența 2: nuclei multipli, periferici vs. un singur nucleu, central', 'dd-st'),
      I('DD', 'diferența 3: citoplasmă heterogenă, cu striații vs. omogenă', 'dd-st'),
    ]),
  },
];
