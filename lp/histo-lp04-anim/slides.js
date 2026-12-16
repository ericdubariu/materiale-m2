// Histo LP 4 · Modulul 2 · țesutul muscular: neted (HE, jejun) și striat scheletal (HE, limbă).
// Textul vine din LP 4 oficial (Disciplina de Histologie, UMFST, an II, modulul II, 2026–2027) și din tematica modulului.
// `xtra` = explicație proprie, nu e în LP (chenarul albastru).

export const GLOS = [
  ['LP', 'lucrarea practică'], ['HE', 'colorația hematoxilină-eozină'], ['HF', 'hematoxilina ferică'], ['OSPE', 'examen practic structurat pe stații'],
  ['DD', 'diagnostic diferențial'], ['EN', 'termenul în engleză'], ['LA', 'termenul în latină'], ['ob.', 'obiectivul'], ['p', 'puncte'],
  ['PDF', 'fișier de document, pentru printat'], ['M2', 'Modulul 2'],
];
export const TERMS = [
  ['fusiform', 'fusiformă', 'în formă de fus: subțire la capete, bombată la mijloc'],
  ['efilat', 'efilate', 'subțiate, ascuțite'],
  ['hipocrom', 'hipocrom', 'colorat palid'],
  ['eozinofil', 'eozinofil', 'ia eozina (roz)'],
  ['tunici', 'tunicile', 'straturile peretelui unui organ tubular'],
  ['seroasa', 'seroasa', 'tunica externă a intestinului, acoperită de mezoteliu (peritoneul visceral)'],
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

export const SLIDES = [
  {
    deckName: 'Histologie · LP 4 · Țesutul muscular',
    scene: 'cover', kick: 'Histologie · LP 4 · Modulul 2 · OSPE', title: 'Țesutul muscular: neted și striat scheletal',
    hud: ['LP 4', '2 lame · ambele HE'], anim: false, spec: 'Coperta fixă: cele două câmpuri desenate (musculara jejunului, fibrele striate ale limbii); câmpul punctului se încercuiește.',
    points: [
      { h: 'Țesutul muscular neted · HE · jejun', d: ['fibre !!fusiforme!!, cu **un singur nucleu, central**'] },
      { h: 'Țesutul muscular striat scheletal · HE · limbă', d: ['fibre în panglică, cu !!striații!! și **nuclei multipli, periferici**'] },
    ],
    xtra: 'Lista vine din tematica OSPE a Modulului 2 (preparatele 9 și 10). Tematica scrie „ileon” la mușchiul neted, LP-ul arată jejunul: la stație spui organul pe care îl vezi; descrierea musculară e aceeași.',
    beatDur: 6,
  },
  {
    scene: 'musBasics', kick: 'LP 4 · Noțiuni de bază', title: 'Celule alungite, în fascicule, cu puțin conjunctiv între ele',
    hud: ['3 tipuri de țesut muscular'], anim: false, spec: 'Desen fix: un fascicul de fibre alungite, cu țesut conjunctiv verde-roz între fascicule; dedesubt, cele trei tipuri, fiecare cu fibra ei (netedă fusiformă, striată în panglică, cardiacă ramificată, gri: nu intră la LP); structura punctului se încercuiește.',
    points: [
      { h: 'Celulele', d: ['alcătuite din celule **specializate pentru contracție**', 'celule alungite, denumite uzual !!fibre musculare!!'] },
      { h: 'Organizarea', d: ['fibrele se dispun în **fascicule**', 'între fascicule: o cantitate variabilă de **țesut conjunctiv**'] },
      { h: 'Cele trei tipuri', d: ['**neted**, **striat scheletal**, **striat cardiac**', 'la LP 4: neted (jejun) și striat scheletal (limbă)'] },
    ],
    xtra: 'Mușchiul cardiac nu are lamă la LP 4 și nu e în tematica OSPE a Modulului 2. EN: smooth / skeletal / cardiac muscle · LA: textus muscularis nonstriatus, textus muscularis striatus skeletalis.',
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
    xtra: 'Fișa e cea oficială a disciplinei (Histologie, „O.S.P.E. – Fișa de evaluare”); pentru Modulul 2 nu a apărut altă fișă pe Teams sau pe grupuri.',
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
    xtra: 'Musculara e tunica pe care o descrii la stație; mucoasa și submucoasa le numești ca să arăți că ai recunoscut organul. EN: mucosa, submucosa, muscularis externa, serosa.',
    beatDur: 6.5,
  },
  {
    scene: 'neLayers', kick: 'Lama 1 · Ob. mare · Musculara · ' + T1, title: 'Două straturi: cel intern tăiat pe lung, cel extern tăiat de-a curmezișul',
    hud: ['<b>HE</b> · ob. mare'], anim: false, spec: 'Câmp fix al muscularei, stânga stratul intern (fibre fusiforme, roz, cu nucleu alungit central), dreapta stratul extern (secțiuni rotunde-ovalare, roz, cu nucleu central rotund), conjunctiv subțire între ele; stratul punctului se încercuiește.',
    points: [
      { h: 'Stratul intern', d: ['fibre orientate !!circular!!', 'pe secțiune apar !!secționate longitudinal!!: alungite, fusiforme, citoplasmă eozinofilă, **nucleu central, alungit, hipocrom**'] },
      { h: 'Stratul extern', d: ['fibre dispuse **longitudinal**', 'pe secțiune apar **secționate transversal**: rotunde sau ovalare, citoplasmă eozinofilă, **nucleu central, rotund**'] },
    ],
    xtra: 'Nucleul pare rotund în stratul extern doar pentru că e tăiat de-a curmezișul: e același nucleu alungit, văzut din capăt.',
    beatDur: 7,
  },
  {
    scene: 'neWhy', kick: 'Lama 1 · De ce arată așa?', title: 'De ce același mușchi apare o dată ca fuse, o dată ca puncte',
    hud: ['animație · 3 pași'], anim: true,
    spec: 'Stânga: un segment de intestin desenat ca cilindru orizontal (de la x 180 la 640), cu fața tăiată spre dreapta. Punctul 1: stratul intern se înfășoară în jurul tubului: benzi verticale roz închis apar una câte una de la stânga la dreapta pe cilindru (fibre circulare); în dreapta, pe secțiunea transversală (inel, centrul la 800,467), inelul interior se umple cu fuse alungite, așezate tangent, în același sens. Punctul 2: stratul extern: linii orizontale roz deschis cresc de la stânga la dreapta de-a lungul tubului (fibre longitudinale); pe secțiune, inelul exterior se umple cu puncte rotunde. Punctul 3: un cuțit (linie albă punctată, verticală) coboară peste capătul drept al cilindrului și o săgeată duce spre secțiune; cele două inele se încercuiesc pe rând. Totul se oprește pe cadrul final.',
    points: [
      { h: 'Stratul intern: circular', d: ['fibrele înconjoară tubul; o secțiune transversală prin intestin le taie !!pe lung!!: **fuse**'] },
      { h: 'Stratul extern: longitudinal', d: ['fibrele merg de-a lungul tubului; aceeași secțiune le taie !!de-a curmezișul!!: **rotunde-ovalare**'] },
      { h: 'Pe lamă', d: ['de aceea vezi **două straturi suprapuse**, cu aspect diferit, deși e același țesut'] },
    ],
    xtra: 'Același principiu îl folosești la orice organ tubular: forma fibrei pe lamă îți spune cum era orientată față de planul de secțiune.',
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
    xtra: 'Așezarea „în cărămidă” umple spațiul: capătul subțire al unei fibre stă lângă partea bombată a vecinei. EN: smooth muscle cell · LA: myocytus nonstriatus.',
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
    xtra: 'Preparatul de broască e în LP ca să vezi fibra netedă întreagă, izolată. La OSPE, lama din tematică e jejunul (ileonul).',
    beatDur: 7,
  },
  {
    scene: 'ddPair', sceneOpts: { a: 'ne', b: 'st', l: 'mușchi neted HE (lama ta)', r: 'mușchi striat HE (lama 2)' }, kick: 'Lama 1 · Diagnostic diferențial', title: 'Neted vs. striat: 1 asemănare, 3 diferențe',
    hud: ['stânga: neted', 'dreapta: striat'], anim: false, spec: 'Două câmpuri fixe față în față (fibre netede fusiforme; fibre striate în panglică); ambele câmpuri se încercuiesc la fiecare punct.',
    points: [
      { h: 'Asemănarea', d: ['ambele: **țesut muscular, HE**, fibre alungite cu citoplasmă eozinofilă, grupate în fascicule'] },
      { h: 'Forma fibrei', d: ['neted: !!fusiformă!!, capete efilate, centru bombat', 'striat: **panglică**, fără capete efilate'] },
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
      { x: 1209, y: 448, rx: 55, lab: 'musculara', ly: 540 },
      { x: 1368, y: 650, rx: 30, lab: 'seroasa', ly: 740, lx: 1250 },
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
      { x: 740, y: 248, rx: 30, lab: 'fibră netedă izolată', ly: 180 },
      { x: 161, y: 267, rx: 30, lab: 'fibră netedă izolată', ly: 200 },
      { x: 252, y: 418, rx: 34, lab: 'fascicul', ly: 490 },
      { x: 702, y: 437, rx: 34, lab: 'fascicul', ly: 510 },
      { x: 929, y: 143, rx: 34, lab: 'fascicul', ly: 70 },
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
      { x: 1192, y: 704, rx: 32, lab: 'fibră izolată', ly: 630 },
      { x: 1050, y: 317, rx: 32, lab: 'fibră izolată', ly: 240 },
      { x: 236, y: 216, rx: 40, lab: 'fibre în fascicul', ly: 300 },
    ] },
    kick: 'Lama 1 · Pe lama reală · Ob. mare · HE', title: 'Fibra izolată: fus cu nucleu central; în fascicul, capăt lângă mijloc',
    hud: ['poză reală · ob. mare'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 3 cercuri aprinse pe rând.',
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
    xtra: 'În limbă fasciculele merg în trei direcții, de aceea pe aceeași lamă vezi fibre și pe lung, și de-a curmezișul (manual). EN: skeletal muscle fibre, sarcolemma, sarcoplasm.',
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
    xtra: 'Discurile întunecate sunt benzile A, cele clare benzile I (manual). EN: myofibrils, A band, I band.',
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
    xtra: 'Discurile clare și întunecate ale miofibrilelor vecine stau la același nivel, aliniate pe toată lățimea fibrei: de aceea dungile transversale se văd și la HE. Miofibrilele ocupă aproape toată fibra și împing nucleii la periferie (manual).',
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
    xtra: 'Fibra are mulți nuclei pe toată lungimea, dar o felie subțire prinde doar 0–2 dintre ei (manual).',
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
      { x: 443, y: 298, rx: 16, lab: 'disc clar', ly: 360, lx: 300 },
      { x: 459, y: 209, rx: 16, lab: 'disc întunecat', ly: 150, lx: 320 },
      { x: 861, y: 124, rx: 24, lab: 'citoplasmă eozinofilă, heterogenă', ly: 200 },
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
      { x: 745, y: 365, rx: 36, lab: 'fibră secționată transversal', ly: 460 },
      { x: 860, y: 292, rx: 24, lab: 'nucleu periferic', ly: 200 },
      { x: 269, y: 524, rx: 36, lab: 'fibră secționată transversal', ly: 440 },
      { x: 1090, y: 510, rx: 36, lab: 'câmpuri Cohnheim', ly: 610 },
      { x: 369, y: 1104, rx: 36, lab: 'câmpuri Cohnheim', ly: 1010 },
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
      { x: 983, y: 365, rx: 36, lab: 'striații longitudinale', ly: 280 },
      { x: 1431, y: 500, rx: 36, lab: 'striații longitudinale', ly: 600 },
      { x: 684, y: 263, rx: 36, lab: 'striații transversale', ly: 180 },
      { x: 1013, y: 694, rx: 36, lab: 'striații transversale', ly: 790 },
    ] },
    kick: 'Lama 2 · Pe lama reală · Limba, hematoxilină ferică', title: 'Hematoxilina ferică scoate în evidență striațiile',
    hud: ['poză reală · HF'], anim: false, spec: 'Poza reală (LP 4 oficial), fixă, cu 4 cercuri aprinse pe rând.',
    points: [
      { h: 'Striații longitudinale', d: ['aspect striat longitudinal al sarcoplasmei'] },
      { h: 'Striații longitudinale', d: ['de-a lungul fibrei'] },
      { h: 'Striații transversale', d: ['!!aspect striat transversal!!'] },
      { h: 'Striații transversale', d: ['dungi închise, perpendiculare pe fibră'] },
    ],
    xtra: 'Poza e colorată cu hematoxilină ferică (HF), nu HE: în LP apare ca să vezi striațiile mai clar. La OSPE lama e HE.',
  },
  {
    scene: 'atlas', sceneOpts: { img: 'lmg1', W: 1458, H: 916, marks: [
      { x: 161, y: 554, rx: 40, lab: 'epiteliu stratificat pavimentos necheratinizat', ly: 660 },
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
    xtra: 'Masson-Goldner e o colorație tricromică: mușchiul apare roșu, conjunctivul verde (manual). La OSPE lama e HE.',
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
  neLow: [P('z_jej1_2', 'Musculara pe lamă'), P('z_jej1_0', 'Mucoasa pe lamă'), P('z_jej1_2', 'Musculara pe lamă'), P('z_jej1_3', 'Seroasa pe lamă')],
  neLayers: [P('z_jej2_0', 'Stratul intern pe lamă'), P('z_jej2_1', 'Stratul extern pe lamă')],
  neWhy: [P('z_jej2_0', 'Intern: fibre pe lung'), P('z_jej2_1', 'Extern: fibre rotunde'), P('jej2', 'Cele două straturi')],
  neFiber: [P('z_bro2_0', 'Fibra izolată pe lamă'), P('z_bro2_1', 'Citoplasma omogenă'), P('z_bro2_1', 'Nucleul central'), P('z_bro2_2', 'Fibre în fascicul')],
  neBro: [P('bro1', 'Vezica de broască, etalată'), P('bro1', 'Fără mucoasă'), P('z_bro1_0', 'Fibră izolată'), P('z_bro1_4', 'Fascicule în rețea')],
  stLow: [P('z_lim1_0', 'Fibre pe lung'), P('z_st1_0', 'Marginea fibrei'), P('z_st1_2', 'Sarcoplasma'), P('z_lim1_2', 'Țesut conjunctiv')],
  stLong: [P('z_st1_2', 'Sarcoplasma heterogenă'), P('z_st2_0', 'Colonetele Leydig'), P('z_st3_1', 'Discuri clare și întunecate'), P('z_st1_0', 'Nuclei periferici')],
  stWhy: [P('z_st2_0', 'Striații longitudinale'), P('z_st3_1', 'Striații transversale'), P('z_st1_0', 'Nucleii la margine')],
  stTrans: [P('z_tr1_0', 'Fibra rotund-ovalară'), P('z_tr1_1', 'Nucleu periferic'), P('z_tr1_3', 'Câmpurile Cohnheim')],
};
SLIDES.forEach((s) => { if (INS[s.scene]) s.insets = INS[s.scene]; });

// ================= SECȚIUNEA DE RECAPITULARE =================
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
    scene: 'ospe', kick: 'Recapitulare · LP 4 · Start', title: 'Recapitularea LP 4: două stații, în ordinea fișei',
    hud: ['secțiunea de recapitulare'], anim: false, spec: 'Ceasul stației de 7 min, fix; faza punctului se aprinde (recunoaștere → descriere → DD).',
    points: [
      { h: 'Lama + colorația · 1 p, eliminatoriu', d: ['prima frază: !!tipul de mușchi + organul + colorația!! (ambele HE)', 'pe slide-ul fiecărei lame vezi întâi poza de la ob. mic, fără cercuri'] },
      { h: 'Descrierea · max 6 p', d: ['ob. mic (tunicile, fasciculele), apoi ob. mare (fibra, nucleii, striațiile)', 'cercurile se aprind pe poza reală, în ordinea în care le spui'] },
      { h: 'DD · 2 p', d: ['**cealaltă lamă**: 1 asemănare + 3 diferențe', 'jos, cele două poze față în față'] },
    ],
    xtra: '',
    beatDur: 6,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 1 · Mușchi neted · HE', title: 'Stația pe scurt: țesutul muscular neted (jejun)',
    hud: [], anim: false, spec: 'Pozele reale, fixe: jejunul (ob. mic), musculara cu cele două straturi, fibrele izolate (ob. mare), apoi mușchiul neted față în față cu cel striat; camera trece pe rândul punctului, cercurile de pe atlas se aprind la descriere.',
    sceneOpts: stat(ph('jej1', 'ob. mic · HE · jejun'), [ph('jej2', 'ob. mare · cele două straturi'), ph('bro2', 'ob. mare · fibra netedă (broască, etalare)')], [ph('jej2', 'lama ta: mușchi neted', 1), ph('st1', 'DD: mușchi striat HE', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['!!țesut muscular neted!!, jejun, colorație **HE**'] },
      { h: 'Ob. mic', d: ['**4 tunici**: mucoasa, submucoasa, musculara, seroasa', 'musculara: neted, în **două straturi suprapuse**'] },
      { h: 'Ob. mare · straturile', d: ['intern **circular** → tăiat pe lung: fuse, nucleu alungit', 'extern **longitudinal** → tăiat transversal: rotunde-ovalare, nucleu rotund'] },
      { h: 'Ob. mare · fibra', d: ['!!fusiformă!!, capete efilate, centru bombat; citoplasmă omogenă, eozinofilă', '**un nucleu central, alungit, hipocrom**; în fascicul, capătul unei fibre la mijlocul vecinei'] },
      { h: 'DD: mușchi striat HE', d: ['asemănare: fibre alungite, eozinofile, în fascicule', 'fusiformă vs. panglică · un nucleu central vs. mulți periferici · !!omogenă vs. striată!!'] },
    ],
    beatDur: 8,
  },
  {
    scene: 'recLama', kick: 'Recapitulare · Lama 2 · Mușchi striat · HE', title: 'Stația pe scurt: țesutul muscular striat scheletal (limbă)',
    hud: [], anim: false, spec: 'Pozele reale, fixe: limba (ob. mic), fibrele pe lung, fibrele transversale (ob. mare), apoi mușchiul striat față în față cu cel neted; camera trece pe rândul punctului.',
    sceneOpts: stat(ph('lim1', 'ob. mic · HE · limbă'), [ph('st1', 'ob. mare · secțiune longitudinală'), ph('tr1', 'ob. mare · secțiune transversală')], [ph('st1', 'lama ta: mușchi striat', 1), ph('jej2', 'DD: mușchi neted HE', 1)]),
    points: [
      { h: 'Lama + colorația', d: ['!!țesut muscular striat scheletal!!, limbă, colorație **HE**'] },
      { h: 'Ob. mic', d: ['fibre în **panglică** (pe lung) sau **rotunde-ovalare** (transversal); sarcolemă; sarcoplasmă eozinofilă, heterogenă', 'conjunctiv puțin, cu vase, nervi, glande salivare mici'] },
      { h: 'Ob. mare · pe lung', d: ['!!colonete Leydig!! (longitudinale) + discuri clare/întunecate (transversale)', '**nuclei multipli, alungiți, periferici, sub sarcolemă**, hipocromi'] },
      { h: 'Ob. mare · transversal', d: ['rotund-ovalară, **0–2 nuclei** periferici', 'miofibrile = puncte fine în **câmpuri Cohnheim**'] },
      { h: 'DD: mușchi neted HE', d: ['asemănare: fibre alungite, eozinofile, în fascicule', 'panglică vs. fus · !!nuclei periferici!! vs. un nucleu central · striată vs. omogenă'] },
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
  r0.xtra = `Cum o folosești (~20 min): pe fiecare lamă citești stația pe scurt, apoi spui scriptul cu voce tare, cu cronometrul. Unde te încurci: scriptul complet e pe sl. ${scr('ne')} și ${scr('st')}; pozele încercuite, pe slide-urile „Pe lama reală”. La final: tabelul cu capcanele (sl. ${atRecap + REC.length + 1}) și conspectul (sl. ${last}).`;
  REC.slice(1).forEach((s, k) => { s.hud = [`scriptul complet: sl. ${scr(['ne', 'st'][k])}`]; });
}
GLOS.push(['sl.', 'slide-ul'], ['min', 'minute'], ['vs.', 'față de (versus)']);
