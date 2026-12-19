// Conținutul slide-urilor Farmacologie · Modulul 2 · LP 1 (Neurotransmițători. Stimulante centrale).
// Surse: prezentarea oficială de LP 1 (18 slide-uri) + „Material suport pentru lucrările practice de Farmacologie”, LP 1 (10 pagini).
// FORMA DE BAREM (19.12.2026): deck-ul e construit pe felul în care se punctează OSPE la Farmacologie
// (baremele oficiale OSPE ale disciplinei, variantele V1–V9): tipul substanței → efectul → mecanismul în pași → indicația.
// Roșu doar pe noțiuni de tip barem; răspunsurile-model sunt liste scurte de noțiuni; câte o fișă de barem pe substanță.
// Ce nu e în tematica OSPE (sinapsa, mediatorii) e strâns în 3 slide-uri. `xtra` = doar avertismente scurte.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['OSPE', 'examen practic structurat pe stații'], ['SNC', 'sistemul nervos central'],
  ['ATC', 'clasificarea Anatomică-Terapeutică-Chimică'], ['DCI', 'denumirea comună internațională'],
  ['ADHD', 'tulburarea hiperkinetică cu deficit de atenție'], 
  ['AMPA', 'acid α-amino-3-hidroxi-5-metil-4-izoxazolpropionic (receptor ionotrop al glutamatului)'], ['NMDA', 'N-metil-D-aspartat (receptor ionotrop al glutamatului)'],
  ['mGluR', 'receptorii metabotropi ai glutamatului'], ['VGLUT', 'transportorii veziculari ai glutamatului'], ['EAAT', 'transportorii aminoacizilor excitatori'],
  ['GABA', 'acidul gama-aminobutiric'], ['GAD', 'glutamat-decarboxilaza'], ['GABA-T', 'GABA-transaminaza'], ['VIAAT', 'transportorul vezicular al aminoacizilor inhibitori'],
  ['GAT', 'transportorii membranari ai GABA'],
  ['GlyR', 'receptorul ionotrop al glicinei'], ['GlyT', 'transportorii glicinei'],
  ['5-HT', 'serotonina (5-hidroxitriptamina)'], ['5-HTP', '5-hidroxitriptofanul'], ['TPH', 'triptofan-hidroxilaza'], ['AADC', 'decarboxilaza L-aminoacizilor aromatici'],
  ['SERT', 'transportorul serotoninei'], ['5-HIAA', 'acidul 5-hidroxiindolacetic'], ['MAO', 'monoaminoxidaza'], ['COMT', 'catecol-O-metiltransferaza'],
  ['VMAT', 'transportorul vezicular al monoaminelor'], ['HDC', 'histidin-decarboxilaza'], ['HNMT', 'histamin-N-metiltransferaza'], ['DAO', 'diaminoxidaza'],
  ['TMN', 'nucleul tubero-mamilar al hipotalamusului posterior'], ['TH', 'tirozin-hidroxilaza'], ['DOPA', 'dihidroxifenilalanina'],
  ['DAT', 'transportorul dopaminei'], ['NET', 'transportorul noradrenalinei'], ['HVA', 'acidul homovanilic'], ['VTA', 'aria tegmentală ventrală'],
  ['DBH', 'dopamin-beta-hidroxilaza'], ['PNMT', 'feniletanolamin-N-metiltransferaza'], ['VMA', 'acidul vanilmandelic'],
  ['POMC', 'proopiomelanocortina'], 
  ['MOR', 'receptorul opioid miu'], ['DOR', 'receptorul opioid delta'], ['KOR', 'receptorul opioid kappa'],
  ['NEP', 'neprilizina (endopeptidaza neutră)'], ['NK1R', 'receptorul neurokinin-1'], 
  ['ECA', 'enzima de conversie a angiotensinei'], ['PAG', 'substanța cenușie periapeductală'],
  ['ATP', 'adenozin-trifosfatul'], ['AMP', 'adenozin-monofosfatul'], ['AMPc', 'adenozin-monofosfatul ciclic'],
  ['PKA', 'proteinkinaza A'], ['PDE', 'fosfodiesteraza'], ['ADK', 'adenozin-kinaza'], ['ADA', 'adenozin-dezaminaza'],
  ['CoA', 'coenzima A'], ['ChAT', 'colin-acetiltransferaza'], ['AChE', 'acetilcolinesteraza'], 
  
  ['ARNm', 'acidul ribonucleic mesager'], ['ADN', 'acidul dezoxiribonucleic'], ['B6', 'vitamina B6 (piridoxal fosfat)'],
  ['TA', 'tensiunea arterială'], ['AV', 'alura ventriculară (frecvența cardiacă)'], ['i.v.', 'intravenos'], 
  ['Rp/', '„recipe” — prescrie, prima parte a prescripției'], ['D.S.', '„detur, signetur” — să se elibereze și să se eticheteze (modul de administrare)'],
  
  
  ['VMAT2', 'transportorul vezicular 2 al monoaminelor'],
  ['NK1', 'receptorul neurokinin-1'], 
  ['A1', 'receptorul adenozinic A1'], ['A2A', 'receptorul adenozinic A2A'], ['A2B', 'receptorul adenozinic A2B'], ['A3', 'receptorul adenozinic A3'],
  ['D1', 'receptorul dopaminergic D1'], ['D5', 'receptorul dopaminergic D5'], ['D2', 'receptorul dopaminergic D2'], ['H1', 'receptorul histaminergic H1'], ['H4', 'receptorul histaminergic H4'],
  ['HT1', 'receptorul serotoninergic 5-HT1'], ['HT3', 'receptorul serotoninergic 5-HT3'], ['M1', 'receptorul muscarinic M1'], ['M5', 'receptorul muscarinic M5'],
  ['N06B', 'psihostimulante, produse utilizate în ADHD și nootrope (cod ATC)'], ['N06BA', 'simpatomimetice cu acțiune centrală (cod ATC)'],
  ['N06BA01', 'codul ATC al amfetaminei'], ['N06BC', 'derivați de xantină (cod ATC)'], ['REM', 'somnul cu mișcări oculare rapide (rapid eye movement)'],
  ['OMS', 'Organizația Mondială a Sănătății'], ['AMPH', 'amfetamina (pe desen)'], ['Na⁺', 'ionul de sodiu'], ['K⁺', 'ionul de potasiu'], ['Ca²⁺', 'ionul de calciu'], ['Cl⁻', 'ionul de clorură'], ['Mg²⁺', 'ionul de magneziu'],
];

export const TERMS = [
  ['ionotrop', 'receptor ionotrop', 'receptorul este el însuși un canal ionic: se deschide direct când se leagă mediatorul'],
  ['metabotrop', 'receptor metabotrop', 'receptor cuplat cu proteine G: acționează indirect, prin mesageri secunzi, nu prin por ionic propriu'],
  ['depolariz', 'depolarizarea', 'interiorul celulei devine mai pozitiv → crește probabilitatea unui potențial de acțiune'],
  ['hiperpolariz', 'hiperpolarizarea', 'interiorul celulei devine mai negativ → scade probabilitatea unui potențial de acțiune'],
  ['excitotoxic', 'excitotoxicitatea', 'moartea neuronilor prin stimulare excesivă cu glutamat și intrare masivă de calciu'],
  ['plasticitate', 'plasticitatea sinaptică', 'capacitatea sinapselor de a-și schimba forța: baza învățării și a memoriei'],
  ['enterocromafin', 'celulele enterocromafine', 'celule endocrine din mucoasa digestivă, principala sursă de serotonină din organism'],
  ['rafeu', 'nucleii rafeului', 'nucleii serotoninergici din trunchiul cerebral'],
  ['locus coeruleus', 'locus coeruleus', 'nucleul noradrenergic din punte, cu proiecții în tot creierul'],
  ['nigrostriat', 'calea nigrostriată', 'calea dopaminergică de la substanța neagră la corpul striat, pentru controlul mișcării'],
  ['tuberoinfundibular', 'calea tuberoinfundibulară', 'calea dopaminergică hipotalamică ce inhibă secreția de prolactină'],
  ['neuropeptid', 'neuropeptidele', 'mediatori de natură peptidică, sintetizați în corpul celular, nu în terminație'],
  ['prepropeptid', 'prepropeptida', 'precursorul mare al unei neuropeptide, format în reticulul endoplasmatic rugos'],
  ['miez dens', 'veziculele cu miez dens', 'vezicule mari, în care sunt împachetate neuropeptidele lângă nucleu'],
  ['nocicep', 'semnale nociceptive', 'semnale dureroase'],
  ['neurogen', 'inflamația neurogenă', 'inflamație declanșată de mediatorii eliberați din terminațiile nervoase senzitive'],
  ['presiunea somnului', 'presiunea somnului', 'nevoia de somn care se acumulează pe parcursul zilei, odată cu adenozina'],
  ['nootrop', 'nootropele', 'substanțe care ar ameliora funcțiile cognitive'],
  ['tahifilaxie', 'tahifilaxia (toleranța acută)', 'scăderea rapidă a efectului la administrări repetate la intervale scurte'],
  ['down regulation', 'down regulation', 'scăderea densității receptorilor după stimulare prelungită cu agonist'],
  ['abstinen', 'sindromul de abstinență', 'simptomele care apar la oprirea bruscă a substanței, de obicei opuse efectelor ei'],
  ['midriaz', 'midriaza', 'dilatarea pupilei'],
  ['bruxism', 'bruxismul', 'scrâșnitul involuntar din dinți'],
  ['logoree', 'logoreea', 'vorbire excesivă, continuă'],
  ['cataplexie', 'cataplexia', 'pierderea bruscă a tonusului muscular, declanșată de emoții, în narcolepsie'],
  ['narcolepsie', 'narcolepsia', 'somnolență excesivă în timpul zilei, cu atacuri de somn'],
  ['xerostomie', 'xerostomia', 'uscăciunea gurii'],
  ['dispepsie', 'dispepsia', 'digestie dificilă, disconfort în partea de sus a abdomenului'],
  ['anorexie', 'anorexia', 'pierderea apetitului alimentar'],
  ['titrare', 'titrarea dozei', 'creșterea treptată a dozei până la doza eficace, sub control medical'],
  ['eliberare prelungită', 'comprimat cu eliberare prelungită', 'formă farmaceutică din care substanța se eliberează lent, pentru o singură priză pe zi'],
];

const D = (h, ...d) => ({ h, d });
const FISA = (o, rows) => ({ scene: 'fisa', layout: 'script', anim: false, sceneOpts: o, script: rows, beatDur: 8,
  spec: 'Static: fișa (iconița, titlul, subtitlul) cu subpunctele a, b, c…; sub fiecare câte o bulină pentru fiecare noțiune; subpunctul activ se colorează galben, cele trecute primesc ✓.' });

export const SLIDES = [
  // ======================================================== COPERTA · FORMATUL
  {
    deckName: 'Farmacologie · LP 1 · Neurotransmițători. Stimulante centrale',
    scene: 'cover', anim: false,
    spec: 'Static: 4 carduri (pastila stimulantă, sinapsa cu veziculele, creierul, fișa cazului clinic); cardul punctului se aprinde, pe intro rând pe rând.',
    sceneOpts: { items: [
      { t: 'Ce dă puncte', s: 'tema OSPE 3: excitante centrale', ico: 'pill' },
      { t: 'Baza: sinapsa', s: 'pe scurt, ca să înțelegi mecanismele', ico: 'terminal' },
      { t: 'Cele 3 substanțe', s: 'amfetamina, cocaina, cafeina', ico: 'brain' },
      { t: 'Cazurile și fișele', s: '2 cazuri din LP, 3 fișe de barem', ico: 'heart' },
    ] },
    kick: 'Farmacologie · LP 1 · Modulul 2 · OSPE', title: 'Neurotransmițători. Stimulante centrale',
    hud: ['tema OSPE 3', '3 fișe de barem', '2 cazuri clinice'],
    points: [
      D('Ce dă puncte', 'tema 3 din tematica OSPE: !!excitante centrale — cafeina, amfetamina și derivații ei!!'),
      D('Baza, pe scurt', 'sinapsa și mediatorii nu apar ca temă separată în tematica OSPE: îi treci o dată, ca să înțelegi mecanismele'),
      D('Stimulantele', 'clasele și indicațiile, cele 3 mecanisme, reacțiile adverse'),
      D('Cazurile și recapitularea', 'cele 2 cazuri din LP, apoi câte o fișă de barem pentru fiecare substanță'),
    ],
    beatDur: 5,
  },
  {
    scene: 'ospeOff', anim: false,
    sceneOpts: { sub: [['1', ['a · 2 p']], ['2', ['a · 1 p', 'b · 1 p', 'c · 2 p', 'd · 1 p']], ['3', ['a · 1 p', 'b · 0,5 p', 'c · 0,5 p']]], np: '0,5 p' },
    spec: 'Static: stânga fișa studentului (subiectele 1–3 cu subpunctele și punctajul lor din baremele oficiale), dreapta sus baremul pe noțiuni, dreapta jos regula +50%, jos bara de 7 minute; zona punctului se încadrează.',
    kick: 'Formatul OSPE · Farmacologie', title: 'Trei subiecte scurte, punctate pe noțiuni: 9 puncte + 1 din oficiu',
    hud: ['7 minute', '9 p + 1 p'],
    points: [
      D('Fișa oficială a disciplinei', '3 subiecte scurte: 2 p + 5 p + 2 p', 'de regulă un caz din LP, cu altă formulare'),
      D('Subiectul de 5 p, mereu aceeași ordine', '!!tipul (agonist sau antagonist) → efectul → mecanismul în 4 pași → o indicație sau o consecință!!', '1 p + 1 p + 4 × 0,5 p + 1 p'),
      D('Regula +50%', 'poți spune cel mult cu 50% mai multe noțiuni decât se cer; !!se iau în calcul doar primele!!'),
      D('Timpul', '7 minute; contează doar ce spui cu voce tare'),
    ],
    xtra: 'Schema vine din baremele oficiale OSPE ale disciplinei (9 variante). Pentru Modulul 2 nu e confirmată: materia e alta (nume de medicamente, reacții adverse, rețete), forma poate rămâne.',
    beatDur: 6,
  },

  // ======================================================== BAZA (în afara tematicii OSPE, pe scurt)
  {
    scene: 'synapse', anim: true, sceneOpts: { mode: 'life' },
    spec: 'Animat: terminația presinaptică sus, fanta și celula postsinaptică jos. 1 se aprinde terminația; 2 moleculele apar în citoplasmă (sinteza); 3 intră în vezicule; 4 veziculele fuzionează cu membrana și moleculele traversează fanta; 5 se leagă de receptori, care strălucesc; 6 trei trasee de încetare: înapoi prin transportor (a), difuzie laterală afară din fantă (b), spargere pe enzimă (c).',
    kick: 'Baza · Sinapsa', title: 'Un mediator: sinteză → stocare → eliberare → receptori → încetare',
    hud: ['baza mecanismelor', 'nu e temă separată de OSPE'],
    points: [
      D('Neurotransmițătorul', 'substanță eliberată de terminația presinaptică, care se leagă de celula postsinaptică'),
      D('1 · Sinteza', 'în corpul celular sau în terminațiile neuronilor'),
      D('2 · Stocarea', 'în veziculele sinaptice din butonul terminal'),
      D('3 · Eliberarea', 'veziculele fuzionează cu membrana; mediatorul ajunge în fanta sinaptică'),
      D('4 · Acțiunea pe receptori', 'fiecare mediator se leagă de un receptor specific de pe celula țintă'),
      D('5 · Încetarea acțiunii, 3 moduri', '!!recaptare!! · difuzie · degradare enzimatică', 'aici lovesc stimulantele: transportorii de recaptare și enzima MAO'),
    ],
    beatDur: 6,
  },
  {
    scene: 'vm', anim: true,
    spec: 'Animat: 4 panouri. 1 excitator: Na⁺/Ca²⁺ intră, traseul de voltaj urcă spre prag; 2 inhibitor: Cl⁻ intră / K⁺ iese, traseul coboară; 3 modulator: receptorul cuplat cu proteina G pornește o cascadă de mesageri secunzi, traseul rămâne pe loc dar canalele se colorează; 4 același mediator pe doi receptori diferiți → două rezultate opuse.',
    kick: 'Baza · Cele 3 tipuri de mesaj', title: 'Excitator, inhibitor, modulator: receptorul decide, nu molecula',
    hud: ['baza mecanismelor'],
    points: [
      D('Excitator ↑', 'intră Na⁺ sau Ca²⁺ → depolarizare', 'exemple: glutamatul pe receptorii AMPA, acetilcolina pe receptorii nicotinici'),
      D('Inhibitor ↓', '!!intră Cl⁻ sau iese K⁺ → hiperpolarizare!!', 'exemplu: GABA pe receptorii GABA-A'),
      D('Modulator ↕', 'nu declanșează singur un potențial de acțiune: schimbă răspunsul neuronului, prin mesageri secunzi'),
      D('Regula', 'receptorul dictează efectul: același mediator poate avea roluri diferite pe receptori diferiți'),
    ],
    beatDur: 6,
  },
  {
    scene: 'recapT', layout: 'script', anim: false,
    spec: 'Static (coloană îngustă): 10 benzi, câte una pentru fiecare rând al tabelului, cu litera clasei chimice; banda rândului se aprinde.',
    sceneOpts: { rows: [
      [0, 'A', 'Glutamatul'], [0, 'A', 'GABA'], [0, 'A', 'Glicina'], [1, 'M', 'Serotonina'], [1, 'M', 'Histamina'],
      [1, 'M', 'Dopamina'], [1, 'M', 'Noradrenalina, adrenalina'], [2, 'P', 'Peptidele'], [3, 'X', 'Adenozina'], [3, 'E', 'Acetilcolina'],
    ] },
    kick: 'Baza · Mediatorii', title: 'Mediatorii pe o pagină: receptorii, încetarea și cine lovește acolo',
    hud: ['baza mecanismelor'],
    table: { head: ['Mediatorul', 'Receptorii', 'Încetarea acțiunii', 'Cine lovește aici'], rows: [
      ['Glutamatul', 'AMPA, kainat, NMDA', 'recaptare', 'NMDA: ketamina, memantina (LP 2)'],
      ['GABA', '!!GABA-A = canal de Cl⁻!!; GABA-B', 'recaptare; GABA-transaminază', 'GABA-A: barbiturice, benzodiazepine (LP 2)'],
      ['Glicina', 'GlyR (canal de Cl⁻)', 'recaptare', '—'],
      ['Serotonina', '5-HT (tipurile 1–7)', 'recaptare (SERT); MAO', 'SERT: amfetamina, cocaina'],
      ['Histamina', 'H1–H4', 'fără recaptare: difuzie, enzime', '—'],
      ['Dopamina', 'D1–D5', 'recaptare (DAT); MAO, COMT', 'DAT: amfetamina, cocaina'],
      ['Noradrenalina, adrenalina', 'alfa și beta', 'recaptare (NET); MAO, COMT', 'NET: amfetamina, cocaina'],
      ['Endorfine, encefaline, substanța P', 'opioizi (miu, delta, kappa); NK1R', 'difuzie; peptidaze', '—'],
      ['Adenozina', 'A1, A2A, A2B, A3', 'difuzie, captare celulară', 'A1 și A2A: cafeina'],
      ['Acetilcolina', 'nicotinici; muscarinici M1–M5', 'acetilcolinesterază', 'acetilcolinesteraza: donepezil (LP 2)'],
    ] },
    beatDur: 5,
  },

  // ======================================================== STIMULANTELE CENTRALE
  {
    scene: 'board', anim: false,
    spec: 'Static: două coloane — simpatomimeticele centrale (N06BA) cu indicațiile pe substanțe, derivații de xantină (N06BC) cu cele două indicații ale cafeinei; panoul punctului se aprinde.',
    sceneOpts: { cols: 2, title: 'Stimulantele centrale (N06B): clase și indicații', items: [
      { h: 'ADHD', c: '#ff9a4a', hc: '#331604', l: ['metilfenidat', 'atomoxetină', 'lisdexamfetamină'], ico: 'brain', is: 0.7 },
      { h: 'Apnee primară la prematuri', c: '#a0652e', l: ['cafeină citrat', 'administrare parenterală, în perfuzie'], ico: 'bronchi', is: 0.7 },
      { h: 'Somnolență excesivă în narcolepsie', c: '#ff9a4a', hc: '#331604', l: ['modafinil', 'solriamfetol', 'cu sau fără cataplexie'] },
      { h: 'Cefalee și migrenă', c: '#a0652e', l: ['cafeina, în diferite combinații fixe', 'cu analgezice'] },
      { h: 'Amfetamina', c: '#6d6178', l: ['nu este aprobată pentru utilizare în terapie', 'utilizare ilicită'], x2: true },
    ], groups: [[0], [2], [4], [1, 3]] },
    kick: 'Stimulantele · Clase și indicații', title: 'Cine pentru ce: ADHD, narcolepsie, apneea prematurului, migrenă',
    hud: ['codurile ATC: N06BA și N06BC'],
    points: [
      D('ADHD', '!!metilfenidat, atomoxetină, lisdexamfetamină!!', 'clasa: simpatomimetice cu acțiune centrală (N06BA)'),
      D('Narcolepsie', '!!modafinil, solriamfetol!!: somnolența excesivă din narcolepsie, cu sau fără cataplexie'),
      D('Amfetamina', '!!nu este aprobată pentru utilizare în terapie!!; utilizare ilicită'),
      D('Cafeina', 'clasa: derivați de xantină (N06BC)', '!!apneea primară la prematuri!! (cafeină citrat, în perfuzie); cefalee și migrenă, în combinații fixe cu analgezice'),
    ],
    beatDur: 6,
  },
  {
    scene: 'synapse', anim: true, sceneOpts: { mode: 'amph' },
    spec: 'Animat, 4 pași: 1 moleculele roz de amfetamină se lipesc de transportorul DAT/NET/SERT, îl blochează și intră prin el în terminație; 2 ajung la vezicule, blochează VMAT-2, iar monoaminele ies din vezicule în citoplasmă; 3 blochează MAO pe mitocondrie, deci monoaminele citoplasmatice nu se degradează și se adună; 4 transportorul se întoarce și pompează monoaminele INVERS, din citoplasmă în fantă, unde se aprind receptorii.',
    kick: 'Amfetamina', title: 'Amfetamina: patru pași, toți spre mai multe monoamine în fantă',
    hud: ['4 pași'], extraText: 'AMPH',
    points: [
      D('1 · Transportorii de monoamine', '!!inhibă DAT, NET și SERT!!, adică recaptarea dopaminei, noradrenalinei și serotoninei', 'și îi folosește ca să intre în neuron'),
      D('2 · Veziculele', '!!inhibă VMAT-2!!: monoaminele ies din vezicule, crește rezerva citoplasmatică'),
      D('3 · Enzima', '!!inhibă MAO!!: monoaminele nu se mai degradează, nivelurile presinaptice cresc'),
      D('4 · Transportul inversat', '!!inversează transportorul!!: monoaminele sunt împinse în fanta sinaptică'),
    ],
    beatDur: 7,
  },
  {
    scene: 'synapse', anim: true, sceneOpts: { mode: 'coca' },
    spec: 'Animat, 3 pași: 1 moleculele albe de cocaină blochează DAT, SERT și NET (crucea roșie pe transportor), fără să intre în neuron; 2 monoaminele se adună în fantă și receptorii se aprind tot mai tare; 3 panoul din dreapta: axonul cu canalele de Na⁺ care se închid sub cocaină, cu eticheta „anestezic local”.',
    kick: 'Cocaina', title: 'Cocaina: blochează recaptarea, dar și canalele de sodiu',
    hud: ['2 acțiuni'],
    points: [
      D('1 · Blochează recaptarea', '!!blochează DAT, SERT și NET, cu afinitate egală!!: monoaminele nu mai sunt recaptate'),
      D('2 · Consecința', 'monoaminele se acumulează în fantă: !!efecte simpatice intensificate și prelungite!! („furtună simpatică”)'),
      D('3 · Anestezic local', '!!blochează canalele de Na⁺!! neuronale', '!!unicul anestezic local cu efect vasoconstrictor!!'),
    ],
    beatDur: 7,
  },
  {
    scene: 'caf', anim: true,
    spec: 'Animat, 3 pași + un panou: 1 pe parcursul zilei, moleculele violet de adenozină se adună (bara „presiunea somnului” urcă); 2 adenozina se leagă de receptorii A1 și A2A presinaptici, iar eliberarea de glutamat, dopamină și acetilcolină scade — mâna de frână coboară; 3 molecula maro de cafeină ocupă receptorul, adenozina nu se mai poate lega, frâna se ridică, iar mediatorii excitatori se descarcă din nou; 4 se aprinde panoul din stânga-sus cu mecanismele de la doze mari (PDE-4 inhibată → AMPc ↑, Ca²⁺ ↑ în mușchiul striat), scena rămâne în starea finală.',
    kick: 'Cafeina', title: 'Cafeina nu apasă accelerația: ridică frâna adenozinei',
    hud: ['3 mecanisme'],
    points: [
      D('1 · Adenozina se acumulează', 'în timpul zilei de veghe, pe măsură ce creierul consumă ATP', 'adenozina e un neuromodulator cu rol inhibitor'),
      D('2 · Frâna', 'pe receptorii !!A1 și A2A!!, adenozina inhibă eliberarea mediatorilor excitatori (glutamat, dopamină, acetilcolină) și dă somnolență'),
      D('3 · Mecanismul 1: cafeina blochează receptorul', '!!antagonist competitiv nespecific al receptorilor de adenozină!!: mediatorii excitatori se descarcă din nou'),
      D('4 · Mecanismele 2 și 3, la doze mari', '!!inhibă fosfodiesteraza (PDE-4)!! → AMPc ↑ → PKA → bronhodilatație, vasodilatație renală', 'crește eliberarea de Ca²⁺ din reticulul sarcoplasmatic, în mușchiul striat'),
    ],
    beatDur: 7,
  },
  {
    scene: 'board', anim: false,
    spec: 'Static: două coloane de liste — simpatomimetice cu acțiune centrală și derivați de xantină, cu reacțiile adverse pe grupe de organe; panoul punctului se aprinde.',
    sceneOpts: { cols: 2, title: 'Reacții adverse', items: [
      { h: 'Simpatomimetice centrale', c: '#ff9a4a', hc: '#331604', hw: 360, l: ['psihice: nervozitate, iritabilitate,\ninsomnie, anxietate', 'cardiovasculare: tahicardie,\nhipertensiune arterială', 'oculare: midriază, vedere încețoșată', 'metabolice: apetit scăzut,\nscădere ponderală', 'digestive: durere abdominală, greață,\nxerostomie', 'nervoase: cefalee, amețeală'], fs: 19 },
      { h: 'Derivați de xantină', c: '#a0652e', hw: 360, l: ['excitația sistemului nervos central', 'cardiovasculare: palpitații, aritmii,\ntahicardie', 'respiratorii: hiperventilație, tahipnee', 'digestive: greață, vărsături,\niritație gastrică', 'metabolice: hiperglicemie', 'renale: creșterea diurezei'], fs: 19 },
    ] },
    kick: 'Stimulantele · Reacții adverse', title: 'Reacțiile adverse, pe grupe de organe: ce ții minte întâi',
    hud: ['pe grupe de organe'],
    points: [
      D('Simpatomimetice centrale (clasa metilfenidatului)', '!!insomnie, nervozitate, anxietate!!', '!!tahicardie, hipertensiune arterială!!, midriază', 'scăderea apetitului, scădere ponderală', 'și: cefalee, amețeală, durere abdominală, greață, xerostomie'),
      D('Derivați de xantină (cafeina)', 'excitația sistemului nervos central', '!!palpitații, aritmii, tahicardie!!', 'hiperventilație; greață, vărsături, iritație gastrică', 'hiperglicemie; creșterea diurezei'),
    ],
    beatDur: 6,
  },

  // ======================================================== CAZURILE CLINICE
  {
    scene: 'board', anim: false,
    spec: 'Static: stânga pacientul cu semnele lui (midriază, tensiunea, frecvența cardiacă, euforie), dreapta cele trei cerințe ale cazului; panoul punctului se aprinde.',
    sceneOpts: { cols: 2, title: 'Cazul 1 · intoxicație acută cu substanță necunoscută', items: [
      { h: 'N.P., 23 de ani', c: '#ff6b5e', hc: '#330b08', l: ['adus la camera de gardă după o petrecere în club', 'a consumat o substanță necunoscută'], ico: 'brain', is: 0.7 },
      { h: 'Semnele', c: '#f2c14e', hc: '#2a1a05', l: ['excitație centrală cu euforie marcată', 'midriază', 'tensiune 180/90 mm Hg · 105 bătăi/min'], ico: 'eye', is: 0.6, fs: 18 },
      { h: '1 · Ce substanțe?', c: '#7fe8ff', hc: '#0a2430', l: ['ce poate determina astfel de manifestări'] },
      { h: '2 · Mecanismul', c: '#7fe8ff', hc: '#0a2430', l: ['prin ce sunt produse manifestările'] },
      { h: '3 · Riscurile', c: '#7fe8ff', hc: '#0a2430', l: ['toleranță, dependență psihică', 'și dependență fizică'] },
    ], groups: [[0], [1], [2, 3, 4]] },
    kick: 'Cazul 1 · Enunțul', title: 'Cazul 1: tânăr adus din club, cu euforie, midriază și tensiune mare',
    hud: ['enunțul din LP'],
    points: [
      D('Pacientul', 'N.P., 23 de ani, adus la camera de gardă după o petrecere în club: a consumat o substanță necunoscută'),
      D('Tabloul clinic', '!!excitație centrală cu euforie marcată, midriază, hipertensiune arterială, tahicardie!!', 'tensiunea 180/90 mm Hg, frecvența cardiacă 105 bătăi/min'),
      D('Cerințele', '1. ce substanțe pot determina astfel de manifestări', '2. mecanismul prin care sunt produse', '3. riscul de toleranță, dependență psihică și dependență fizică'),
    ],
    beatDur: 6,
  },
  {
    scene: 'board', anim: false,
    spec: 'Static: tabel pe două coloane — amfetamină vs. cocaină, cu durata, simptomele fizice, efectele psiho-motorii și starea de după; rândul punctului se aprinde.',
    sceneOpts: { cols: 2, title: 'Derivații amfetaminici vs. cocaina (utilizare ilicită)', items: [
      { h: 'Derivați amfetaminici', c: '#ff6b9a', hc: '#330b19', l: ['efect lung: 6–12 ore'], fs: 20 },
      { h: 'Cocaină', c: '#f4f4f4', hc: '#1a1a1a', l: ['efect scurt: 15–60 de minute'], fs: 20 },
      { h: 'Semne fizice specifice', c: '#ff6b9a', hc: '#330b19', l: ['bruxism', 'mișcări repetitive', 'transpirație excesivă'], fs: 19 },
      { h: 'Semne fizice specifice', c: '#f4f4f4', hc: '#1a1a1a', l: ['sângerări nazale (prizare)', 'dureri toracice'], fs: 19 },
      { h: 'Efecte psiho-motorii', c: '#ff6b9a', hc: '#330b19', l: ['hiperactivitate prelungită', 'comportament (hipo)manic', 'paranoia, delir de persecuție'], fs: 18 },
      { h: 'Efecte psiho-motorii', c: '#f4f4f4', hc: '#1a1a1a', l: ['logoree', 'stimulare socială de scurtă durată'], fs: 18 },
      { h: 'Starea de după', c: '#ff6b9a', hc: '#330b19', l: ['epuizare fizică', 'somnolență excesivă'], fs: 18 },
      { h: 'Starea de după', c: '#f4f4f4', hc: '#1a1a1a', l: ['anxietate intensă, agitație', 'poftă de readministrare'], fs: 18 },
    ], groups: [[0, 1], [2, 3], [4, 5], [6, 7]] },
    kick: 'Cazul 1 · Amfetamină sau cocaină?', title: 'Același tablou simpatic; durata, comportamentul și starea de după le deosebesc',
    hud: ['tabelul din LP'],
    points: [
      D('Durata efectului', 'amfetamină: !!lungă, 6–12 ore!! · cocaină: !!scurtă, 15–60 de minute!!'),
      D('Semne fizice specifice', 'amfetamină: bruxism, mișcări repetitive, transpirație excesivă', 'cocaină: sângerări nazale (la prizare), dureri toracice'),
      D('Efecte psiho-motorii', 'amfetamină: hiperactivitate prelungită, comportament (hipo)manic (curățenie, demontat obiecte), paranoia, delir de persecuție', 'cocaină: logoree, stimulare socială de scurtă durată'),
      D('Starea de după („crash”)', 'amfetamină: epuizare fizică, somnolență excesivă', 'cocaină: anxietate intensă, agitație, poftă de readministrare'),
    ],
    beatDur: 6,
  },
  {
    scene: 'board', anim: false,
    spec: 'Static: patru panouri — toleranța cronică, toleranța acută (tahifilaxia), dependența psihică, dependența fizică cu sindromul de abstinență; panoul punctului se aprinde.',
    sceneOpts: { cols: 2, title: 'Toleranța și dependența', items: [
      { h: 'Toleranța cronică', c: '#f2c14e', hc: '#2a1a05', l: ['efectul scade treptat', 'e nevoie de creșterea dozei', 'down regulation receptorial'], fs: 19 },
      { h: 'Toleranța acută (tahifilaxia)', c: '#ff9a4a', hc: '#331604', l: ['administrări repetate, la intervale scurte', 'epuizarea stocurilor de mediator'], fs: 19 },
      { h: 'Dependența psihică', c: '#ff9ad5', hc: '#33102a', l: ['dorință crescută de a consuma substanța', 'pentru satisfacție emoțională (euforie)'], fs: 19 },
      { h: 'Dependența fizică', c: '#ff6b5e', hc: '#330b08', l: ['după administrare cronică', 'oprirea bruscă → sindrom de abstinență', 'simptome opuse efectelor substanței'], fs: 19 },
    ] },
    kick: 'Cazul 1 · Toleranța și dependența', title: 'Patru noțiuni de farmacologie generală',
    hud: ['cerința 3 a cazului'],
    points: [
      D('Toleranța cronică', 'la administrare repetată, răspunsul scade treptat: !!e nevoie de creșterea dozei!!', 'mecanism: !!down regulation receptorial!! sau metabolizare crescută'),
      D('Toleranța acută (tahifilaxia)', 'administrări repetate la intervale scurte: !!epuizarea stocurilor presinaptice de mediator!!', 'creșterea dozei nu reface efectul: trebuie timp ca stocurile să se refacă'),
      D('Dependența psihică', 'dorință crescută de a consuma substanța pentru o satisfacție de ordin emoțional (euforie)'),
      D('Dependența fizică', 'modificări fiziologice după administrare cronică', 'oprirea bruscă → !!sindrom de abstinență!!, cu simptome de obicei opuse efectului substanței'),
    ],
    xtra: 'Definițiile vin din materialul OSPE de farmacologie generală al disciplinei; cerința 3 a cazului le cere. În baremele oficiale se punctează exact aceste cuvinte.',
    beatDur: 6,
  },
  {
    scene: 'board', anim: false,
    spec: 'Static: trei panouri — măsuri imediate, tratamentul farmacologic, interdicția beta-blocantelor (panou roșu tăiat); panoul punctului se aprinde.',
    sceneOpts: { cols: 1, title: 'Tratamentul intoxicației acute: simptomatic, fără antidot', items: [
      { h: '1 · Măsuri imediate și stabilizare', c: '#7fe8ff', hc: '#0a2430', l: ['susținerea funcțiilor vitale', 'managementul de urgență e similar pentru ambele substanțe'], fs: 19 },
      { h: '2 · Tratament farmacologic', c: '#9be15d', hc: '#15290c', l: ['benzodiazepine (diazepam i.v.): agitație psihomotorie severă, convulsii, hipertensiune, tahicardie', 'hipertensiune severă: vasodilatatoare directe — nitroprusiat de sodiu, nitroglicerină'], fs: 19 },
      { h: 'Fără beta-blocante', c: '#ff6b5e', hc: '#330b08', l: ['nu combat efectele alfa-adrenergice'], fs: 19, x2: true },
    ] },
    kick: 'Cazul 1 · Tratamentul', title: 'Diazepam, vasodilatatoare directe și niciun beta-blocant',
    hud: ['fără antidot specific'],
    points: [
      D('Principiul', '!!simptomatic și de susținere a funcțiilor vitale: nu există antidot specific!!', 'la fel pentru amfetamină și cocaină'),
      D('Medicamentele', '!!diazepam i.v.!!: agitația psihomotorie severă, convulsiile, hipertensiunea, tahicardia', 'hipertensiune severă: vasodilatatoare directe (nitroprusiat de sodiu, nitroglicerină)'),
      D('Interdicția', '!!nu se administrează beta-blocante!!: nu combat efectele alfa-adrenergice'),
    ],
    beatDur: 6,
  },
  {
    ...FISA({ title: 'Cazul 1 · intoxicație acută', sub: '23 de ani, club: euforie, midriază, tensiune mare, tahicardie', ico: 'brain', stage: 0, rows: [
      { l: 'a', t: 'Ce substanțe pot da acest tablou?', n: 2 },
      { l: 'b', t: 'Prin ce mecanism?', n: 4 },
      { l: 'c', t: 'Toleranța și dependența', n: 3 },
    ] }, [
      { tm: 'a · Ce substanțe?', at: '2 noțiuni', tx: 'Intoxicație acută cu un stimulant central: !!amfetamina și derivații ei, sau cocaina!!.' },
      { tm: 'b · Mecanismul', at: '4 noțiuni', tx: 'Amfetamina: inhibă DAT, NET și SERT, inhibă VMAT-2 și MAO, inversează transportorul. Cocaina: blochează recaptarea. La amândouă, !!monoaminele se acumulează în fanta sinaptică!!: efecte simpatice intensificate, adică midriază, hipertensiune, tahicardie.' },
      { tm: 'c · Toleranța și dependența', at: '3 noțiuni', tx: '!!Toleranță cronică!!: e nevoie de creșterea dozei; mecanism: down regulation. Dependență psihică: dorința de a consuma pentru euforie. Dependență fizică: !!sindrom de abstinență!! la oprirea bruscă.' },
    ]),
    kick: 'La OSPE · Cazul 1', title: 'Cazul 1 pe noțiuni: stimulant central → mecanismul → dependența',
  },
  {
    scene: 'rx', anim: false,
    spec: 'Static: rețeta pe hârtie, cu cele două prescripții una sub alta; rândurile punctului se colorează galben.',
    sceneOpts: { title: 'Cazul 2 · ADHD', head: ['Diagnostic: tulburare de hiperactivitate', 'cu deficit de atenție (ADHD)'],
      rx: [['Rp/ Metilfenidat 18 mg', 'Nr. VII compr. cu eliberare prelungită', 'D.S. Intern 1 – 0 – 0'], ['Rp/ Metilfenidat 36 mg', 'Nr. XXIII compr. cu eliberare prelungită', 'D.S. Intern 1 – 0 – 0']],
      foot: 'Comentați prescripția medicală',
      anchors: [3, 7, 5, 4], hl: [[3, 4, 5], [7, 8, 9], [5, 9], [4, 8]],
      phases: ['dozele', 'forma farmaceutică', 'administrarea', 'în total 30 de zile'] },
    kick: 'Cazul 2 · Rețeta', title: 'Cazul 2: metilfenidat 18 mg, apoi 36 mg, 1–0–0',
    hud: ['enunțul din LP'],
    points: [
      D('Prima prescripție', 'pacient A.D., 18 ani, diagnostic: ADHD', 'Metilfenidat 18 mg, Nr. VII comprimate cu eliberare prelungită, 1 – 0 – 0', 'VII = 7 comprimate, deci 7 zile'),
      D('A doua prescripție', 'Metilfenidat 36 mg, Nr. XXIII comprimate cu eliberare prelungită, 1 – 0 – 0', 'XXIII = 23 de comprimate; în total 30 de zile'),
      D('Administrarea', 'intern, un comprimat dimineața'),
      D('Cerința', 'comentați prescripția: !!titrarea dozei, forma farmaceutică!!, tipul de rețetă, reacțiile adverse, contraindicațiile'),
    ],
    beatDur: 6,
  },
  {
    ...FISA({ title: 'Cazul 2 · metilfenidat în ADHD', sub: '18 mg × 7 zile, apoi 36 mg × 23 de zile', ico: 'pill', stage: 1, rows: [
      { l: 'a', t: 'Titrarea dozei', n: 2 },
      { l: 'b', t: 'Forma farmaceutică', n: 2 },
      { l: 'c', t: 'Tipul de rețetă', n: 1 },
      { l: 'd', t: 'Reacții adverse', n: 3 },
    ] }, [
      { tm: 'a · Titrarea dozei', at: '2 noțiuni', tx: 'Se începe cu doza mică, !!18 mg pe zi, 7 zile!!, apoi 36 mg pe zi, 23 de zile.' },
      { tm: 'b · Forma farmaceutică', at: '2 noțiuni', tx: '!!Comprimate cu eliberare prelungită!!: o singură priză pe zi, dimineața.' },
      { tm: 'c · Tipul de rețetă', at: '1 noțiune', tx: 'Formular cu regim special (presupus, nu e în LP).' },
      { tm: 'd · Reacții adverse', at: '3 noțiuni', tx: '!!Insomnie, nervozitate!! · tahicardie, hipertensiune arterială · !!scăderea apetitului și a greutății!!.' },
    ]),
    kick: 'La OSPE · Cazul 2', title: 'Cazul 2 pe noțiuni: titrare, eliberare prelungită, reacții adverse',
    xtra: 'Tipul de rețetă și contraindicațiile nu sunt în materialul de LP, deși enunțul le cere. Tipul de rețetă de aici e presupus. La contraindicații, prospectul oficial al medicamentului trece, printre altele, glaucomul și feocromocitomul.',
  },
];

// ======================================================== SECȚIUNEA DE RECAPITULARE = FIȘELE DE BAREM
const at = (k) => SLIDES.findIndex((s) => s.kick === k) + 1;
const REC = [
  {
    scene: 'board', anim: false,
    spec: 'Static: patru panouri cu ordinea unei fișe de barem (tipul, efectul, mecanismul în pași, indicația și reacțiile adverse); toate aprinse, panoul punctului se încadrează.',
    sceneOpts: { cols: 2, still: true, title: 'Ordinea unei fișe de barem', items: [
      { h: '1 · Ce tip e', c: '#ff6b9a', hc: '#330b19', l: ['agonist, antagonist, inhibitor', 'clasa'], fs: 20 },
      { h: '2 · Efectul', c: '#ff9a4a', hc: '#331604', l: ['ce face în organism'], fs: 20 },
      { h: '3 · Mecanismul', c: '#7fe8ff', hc: '#0a2430', l: ['3–4 pași scurți, în ordine', 'un pas = o noțiune'], fs: 20 },
      { h: '4 · Indicația și reacțiile adverse', c: '#f2c14e', hc: '#2a1a05', l: ['o indicație', '2–3 reacții adverse'], fs: 20 },
    ] },
    kick: 'Recapitulare · LP 1 · Start', title: 'Recapitularea LP 1: trei fișe de barem, aceeași ordine',
    points: [
      D('1 · Ce tip de substanță e', 'cum acționează pe țintă (agonist, antagonist, inhibitor) și clasa, într-o propoziție'),
      D('2 · Efectul', 'ce face în organism'),
      D('3 · Mecanismul, în pași', '!!3–4 pași scurți, în ordine!!: fiecare pas e o noțiune'),
      D('4 · Indicația și reacțiile adverse', 'o indicație și 2–3 reacții adverse'),
    ],
    beatDur: 6,
  },
  {
    ...FISA({ title: 'Fișa · amfetamina', sub: 'simpatomimetic cu acțiune centrală', ico: 'pill', stage: 2, rows: [
      { l: 'a', t: 'Ce tip e', n: 1 },
      { l: 'b', t: 'Efectul', n: 1 },
      { l: 'c', t: 'Mecanismul', n: 4 },
      { l: 'd', t: 'Indicații', n: 2 },
      { l: 'e', t: 'Reacții adverse', n: 3 },
    ] }, [
      { tm: 'a · Ce tip e', at: '1 noțiune', tx: '!!Simpatomimetic cu acțiune centrală!! (psihostimulant).' },
      { tm: 'b · Efectul', at: '1 noțiune', tx: 'Crește monoaminele în fanta sinaptică: excitație centrală și efecte simpatice.' },
      { tm: 'c · Mecanismul', at: '4 noțiuni', tx: '!!Inhibă DAT, NET, SERT și intră prin ei · inhibă VMAT-2 · inhibă MAO · inversează transportorul!!.' },
      { tm: 'd · Indicații', at: '2 noțiuni', tx: 'Amfetamina: !!neaprobată în terapie!!. Din aceeași clasă: metilfenidat, atomoxetină, lisdexamfetamină în ADHD; modafinil, solriamfetol în narcolepsie.' },
      { tm: 'e · Reacții adverse', at: '3 noțiuni', tx: 'Ale clasei: insomnie, nervozitate · tahicardie, hipertensiune, midriază · scăderea apetitului și a greutății.' },
    ]),
    kick: 'Recapitulare · Fișa de barem: amfetamina', title: 'Amfetamina, pe noțiuni',
    xtra: 'Mecanismul în 4 pași e descris în LP pentru amfetamine. Pentru metilfenidat, LP-ul dă doar clasa, indicația și reacțiile adverse.',
  },
  {
    ...FISA({ title: 'Fișa · cocaina', sub: 'stimulant central și anestezic local', ico: 'brain', stage: 0, rows: [
      { l: 'a', t: 'Ce tip e', n: 2 },
      { l: 'b', t: 'Efectul', n: 1 },
      { l: 'c', t: 'Mecanismul', n: 3 },
      { l: 'd', t: 'Utilizarea', n: 1 },
      { l: 'e', t: 'Intoxicația acută', n: 3 },
    ] }, [
      { tm: 'a · Ce tip e', at: '2 noțiuni', tx: 'Stimulant central, de utilizare ilicită, și !!anestezic local!!.' },
      { tm: 'b · Efectul', at: '1 noțiune', tx: 'Efecte simpatice intensificate și prelungite: euforie, midriază, hipertensiune, tahicardie.' },
      { tm: 'c · Mecanismul', at: '3 noțiuni', tx: '!!Blochează DAT, SERT, NET, cu afinitate egală!! · monoaminele se acumulează în fantă · !!blochează canalele de Na⁺!!.' },
      { tm: 'd · Utilizarea', at: '1 noțiune', tx: 'Unicul anestezic local cu efect vasoconstrictor.' },
      { tm: 'e · Intoxicația acută', at: '3 noțiuni', tx: 'Efect scurt, 15–60 de minute · tratament simptomatic, fără antidot: !!diazepam i.v.!! · fără beta-blocante.' },
    ]),
    kick: 'Recapitulare · Fișa de barem: cocaina', title: 'Cocaina, pe noțiuni',
  },
  {
    ...FISA({ title: 'Fișa · cafeina', sub: 'derivat de xantină', ico: 'pill', stage: 1, rows: [
      { l: 'a', t: 'Ce tip e', n: 2 },
      { l: 'b', t: 'Efectul', n: 1 },
      { l: 'c', t: 'Mecanismul', n: 3 },
      { l: 'd', t: 'Indicații', n: 2 },
      { l: 'e', t: 'Reacții adverse', n: 3 },
    ] }, [
      { tm: 'a · Ce tip e', at: '2 noțiuni', tx: '!!Derivat de xantină!!; !!antagonist competitiv nespecific al receptorilor de adenozină!! A1 și A2A.' },
      { tm: 'b · Efectul', at: '1 noțiune', tx: 'Menține starea de veghe: excitația sistemului nervos central.' },
      { tm: 'c · Mecanismul', at: '3 noțiuni', tx: 'Blochează receptorii A1 și A2A: „ridică frâna” adenozinei, mediatorii excitatori se descarcă · la doze mari !!inhibă PDE-4!!: AMPc ↑, bronhodilatație · crește eliberarea de Ca²⁺ în mușchiul striat.' },
      { tm: 'd · Indicații', at: '2 noțiuni', tx: '!!Apneea primară la prematuri!! (cafeină citrat, în perfuzie) · cefalee și migrenă, în combinații fixe cu analgezice.' },
      { tm: 'e · Reacții adverse', at: '3 noțiuni', tx: 'Palpitații, aritmii, tahicardie · greață, iritație gastrică · hiperglicemie, creșterea diurezei.' },
    ]),
    kick: 'Recapitulare · Fișa de barem: cafeina', title: 'Cafeina, pe noțiuni',
  },
  {
    scene: 'board', anim: false,
    spec: 'Static: cinci panouri, câte unul pentru fiecare formulare posibilă a enunțului, cu substanța sau fenomenul la care duce; panoul punctului se aprinde.',
    sceneOpts: { cols: 1, title: 'Ce scrie în enunț → la ce te duce', items: [
      { h: '„blochează receptorii de adenozină”', c: '#a0652e', l: ['cafeina: antagonist competitiv'], fs: 20 },
      { h: '„blochează recaptarea, cu afinitate egală”', c: '#f4f4f4', hc: '#1a1a1a', l: ['cocaina; în plus, canalele de Na⁺'], fs: 20 },
      { h: '„intră în neuron prin transportor”', c: '#ff6b9a', hc: '#330b19', l: ['amfetamina: cei 4 pași'], fs: 20 },
      { h: '„are nevoie de doze tot mai mari”', c: '#f2c14e', hc: '#2a1a05', l: ['toleranță cronică: down regulation'], fs: 20 },
      { h: '„ADHD, o priză dimineața”', c: '#ff9a4a', hc: '#331604', l: ['metilfenidat, cu eliberare prelungită'], fs: 20 },
    ] },
    kick: 'Recapitulare · Cum poate fi întors subiectul', title: 'Același subiect, altă formulare: cinci variante',
    points: [
      D('„Blochează receptorii de adenozină”', '!!cafeina: antagonist competitiv!!; apoi mecanismul și o indicație'),
      D('„Blochează recaptarea monoaminelor, cu afinitate egală”', '!!cocaina!!; adaugi canalele de Na⁺ și efectul vasoconstrictor'),
      D('„Intră în neuron prin transportor”', '!!amfetamina!!: cei 4 pași, în ordine'),
      D('„Are nevoie de doze tot mai mari”', 'toleranță cronică, prin down regulation; la oprirea bruscă, sindrom de abstinență'),
      D('„Pacient de 18 ani cu ADHD, o priză dimineața”', 'metilfenidat: titrarea dozei, eliberarea prelungită, reacțiile adverse'),
    ],
    xtra: 'Variantele sunt făcute după felul în care sunt întoarse cazurile în baremele oficiale: același subiect, alt cuvânt-cheie. Nu sunt subiecte oficiale.',
    beatDur: 6,
  },
  {
    scene: 'cards', anim: false,
    spec: 'Static: 6 carduri „✕ greșit / ✓ corect”; cardul punctului se aprinde.',
    sceneOpts: { cols: 2, items: [
      { t: '1 · Cafeina', w: 'stimulează receptorii', r: 'îi blochează: antagonist' },
      { t: '2 · Amfetamina', w: 'doar blochează recaptarea', r: 'intră, golește veziculele, inversează transportorul' },
      { t: '3 · Cocaina', w: 'doar stimulant', r: 'și anestezic local: canalele de Na⁺' },
      { t: '4 · Intoxicația acută', w: 'beta-blocant pentru tahicardie', r: 'diazepam; fără beta-blocante' },
      { t: '5 · Amfetamina în terapie', w: 'indicată în ADHD', r: 'neaprobată; în ADHD: metilfenidat' },
      { t: '6 · Tahifilaxia', w: 'crești doza', r: 'aștepți să se refacă stocurile' },
    ] },
    kick: 'Recapitulare · Capcane', title: 'Unde se pierd puncte la LP 1',
    points: [
      D('Cafeina', '!!antagonist!! al adenozinei, nu agonist: ridică frâna, nu apasă accelerația'),
      D('Amfetamina vs. cocaina', 'amfetamina intră în neuron și inversează transportorul; cocaina doar blochează transportorii'),
      D('Cocaina', 'e și anestezic local: blochează canalele de Na⁺'),
      D('Tratamentul intoxicației', '!!fără beta-blocante!!: nu combat efectele alfa-adrenergice'),
      D('Indicațiile', 'amfetamina nu e aprobată în terapie; în ADHD: metilfenidat, atomoxetină, lisdexamfetamină'),
      D('Tahifilaxia', 'creșterea dozei nu reface efectul: trebuie timp ca stocurile de mediator să se refacă'),
    ],
    beatDur: 5,
  },
  {
    scene: 'recapT', layout: 'script', anim: false,
    spec: 'Static (coloană îngustă): 7 benzi, una pentru fiecare rând al tabelului final; banda rândului se aprinde.',
    sceneOpts: { rows: [
      [2, 'S', 'Amfetamina'], [2, 'S', 'Cocaina'], [2, 'S', 'Cafeina'], [2, 'S', 'Metilfenidatul'],
      [3, 'C', 'Cazul 1'], [3, 'C', 'Cazul 2'], [0, 'T', 'Toleranța și dependența'],
    ] },
    kick: 'Recapitulare · Tabelul', title: 'Tot ce dă puncte la LP 1, într-un tabel',
    table: { head: ['Tema', 'Esențialul', 'De reținut la OSPE'], rows: [
      ['Amfetamina', 'inhibă DAT, NET, SERT, VMAT-2 și MAO; inversează transportorul', 'neaprobată în terapie; efect lung, 6–12 ore'],
      ['Cocaina', 'blochează DAT, SERT, NET cu afinitate egală + canalele de Na⁺', '!!unicul anestezic local vasoconstrictor!!; efect scurt'],
      ['Cafeina', '!!antagonist competitiv A1 și A2A!!; doze mari: PDE-4 (AMPc ↑), Ca²⁺ în mușchiul striat', 'apneea prematurului (citrat, perfuzie); migrenă'],
      ['Metilfenidatul', 'simpatomimetic cu acțiune centrală, în ADHD', 'insomnie, tahicardie, scăderea apetitului'],
      ['Cazul 1', 'stimulant central: euforie, midriază, hipertensiune, tahicardie', 'diazepam i.v.; !!fără beta-blocante!!'],
      ['Cazul 2', '18 mg × 7 zile → 36 mg × 23 de zile', 'eliberare prelungită, 1–0–0'],
      ['Toleranța și dependența', 'cronică: down regulation · acută: epuizarea stocurilor', 'dependența fizică = !!sindrom de abstinență!!'],
    ] },
    beatDur: 6,
  },
];
SLIDES.push(...REC);
{
  const r0 = SLIDES.length - REC.length + 1, last = SLIDES.length;
  REC[0].hud = [`secțiunea de recapitulare · sl. ${r0}–${last}`, '~10 minute'];
  REC[0].xtra = `Secțiunea asta e făcută pentru recapitulare: o parcurgi în ~10 minute, spunând fișele cu voce tare. Dacă te blochezi, mecanismele animate sunt la: amfetamina sl. ${at('Amfetamina')}, cocaina sl. ${at('Cocaina')}, cafeina sl. ${at('Cafeina')}; cazurile la sl. ${at('La OSPE · Cazul 1')} și ${at('La OSPE · Cazul 2')}.`;
  REC[1].hud = [`mecanismul animat: sl. ${at('Amfetamina')}`];
  REC[2].hud = [`mecanismul animat: sl. ${at('Cocaina')}`];
  REC[3].hud = [`mecanismul animat: sl. ${at('Cafeina')}`];
  const b0 = at('Baza · Sinapsa'), b1 = at('Baza · Mediatorii');
  SLIDES[0].points[1].h = `Baza, pe scurt (sl. ${b0}–${b1})`;
  SLIDES[0].points[2].h = `Stimulantele (sl. ${at('Stimulantele · Clase și indicații')}–${at('Stimulantele · Reacții adverse')})`;
  SLIDES[0].points[3].h = `Cazurile (sl. ${at('Cazul 1 · Enunțul')}–${at('La OSPE · Cazul 2')}) și recapitularea cu fișele de barem (sl. ${r0}–${last})`;
}
