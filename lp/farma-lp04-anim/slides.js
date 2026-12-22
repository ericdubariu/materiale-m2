// Conținutul Farmacologie LP 4 (Modulul 2): antidepresive, anxiolitice și sedato-hipnotice, pe niveluri, în forma de barem.
// Sursa: prezentarea oficială de LP a disciplinei (19 pagini, citite pagină cu pagină, inclusiv figurile).
// Forma stațiilor: baremele OSPE ale Modulului 1 (tip → efect → mecanism în pași → indicație) + un caz din LP cu altă formulare.
// Pentru Modulul 2 forma fișei nu e confirmată: stațiile sunt marcate „presupus”.
// Temele OSPE acoperite: 6 (antidepresivele) și 5 (sedato-hipnoticele și anxioliticele); antipsihoticele și antiepilepticele sunt în LP 3.
// Fișierul nu depinde de motor: lista plată de slide-uri are `lvl` (nivelul) și `id` (stabil); la final, DECK și NIVELE în forma motorului comun.

export const GLOS = [
  ['OSPE', 'examen practic obiectiv structurat (EN: objective structured practical examination)'], ['LP', 'lucrarea practică'],
  ['ISRS', 'inhibitorii selectivi ai recaptării serotoninei (EN: SSRI)'], ['ISRN', 'inhibitorii selectivi ai recaptării noradrenalinei și serotoninei (EN: SNRI)'],
  ['IMAO', 'inhibitorii monoaminoxidazei'], ['MAO', 'monoaminoxidaza, enzima care degradează monoaminele'],
  ['SERT', 'transportorul de recaptare al serotoninei'], ['NET', 'transportorul de recaptare al noradrenalinei'],
  ['5-HT', 'serotonina (5-hidroxitriptamina)'], ['5-HT1A', 'un tip de receptor al serotoninei'], ['5-HT2A', 'un tip de receptor al serotoninei'], ['5-HT2', 'un tip de receptor al serotoninei'], ['5-HT3', 'un tip de receptor al serotoninei'],
  ['H1', 'receptorul histaminic de tip 1'],
  ['TOC', 'tulburarea obsesiv-compulsivă'], ['PTSD', 'tulburarea de stres posttraumatic (EN: post-traumatic stress disorder)'],
  ['SIADH', 'sindromul secreției inadecvate de hormon antidiuretic'],
  ['QT', 'intervalul QT de pe electrocardiogramă'], ['QRS', 'complexul QRS de pe electrocardiogramă'], ['ECG', 'electrocardiograma'],
  ['IA', 'subgrupa IA a antiaritmicelor'], ['P450', 'citocromul P450, enzimele hepatice care metabolizează medicamentele'],
  ['ATI', 'anestezie și terapie intensivă'], ['UPU', 'unitatea de primiri urgențe'], ['SNC', 'sistemul nervos central'],
  ['GABA', 'acidul gama-aminobutiric, principalul mediator inhibitor'], ['AMPc', 'adenozin-monofosfatul ciclic'], ['Gi', 'proteina G inhibitoare'],
  ['T½', 'timpul de înjumătățire'],
];
export const TERMS = [
  ['recaptar', 'recaptarea', 'întoarcerea mediatorului din fantă în neuronul care l-a eliberat, printr-un transportor'],
  ['monoamin', 'monoaminele', 'serotonina, noradrenalina și dopamina'],
  ['atropinic', 'efecte de tip atropinic', 'efectele blocării receptorilor muscarinici (anticolinergice)'],
  ['anticolinergic', 'efect anticolinergic', 'blocarea receptorilor muscarinici ai acetilcolinei'],
  ['ortostatic', 'hipotensiune ortostatică', 'scăderea tensiunii la ridicarea în picioare'],
  ['enurezis', 'enurezisul nocturn', 'pierderea involuntară de urină în somn'],
  ['fibromialgi', 'fibromialgia', 'durere musculară difuză, cronică'],
  ['bufeuri', 'bufeurile', 'valuri de căldură'],
  ['priapism', 'priapismul', 'erecție prelungită, dureroasă'],
  ['midriaz', 'midriaza', 'pupila dilatată'],
  ['prag convulsivant', 'pragul convulsivant', 'cât de ușor apar convulsiile; scăzut = apar mai ușor'],
  ['ionotropic', 'receptor ionotropic', 'receptor care este el însuși un canal ionic'],
  ['metabotropic', 'receptor metabotropic', 'receptor cuplat cu o proteină G'],
  ['hiperpolariz', 'hiperpolarizarea', 'interiorul neuronului devine mai negativ, deci mai greu de excitat'],
  ['alosteric', 'efector alosteric', 'substanță care se leagă de alt situs decât mediatorul și îi schimbă efectul'],
  ['agoni[sș]tii inver[sș]i', 'agonistul invers', 'se leagă de același situs, dar produce efectul opus'],
  ['glucuronoconjug', 'glucuronoconjugarea', 'legarea de acid glucuronic, după care substanța se elimină'],
  ['transaminare', 'transaminarea', 'mutarea unei grupări amino de pe o moleculă pe alta'],
  ['indice terapeutic', 'indicele terapeutic', 'distanța dintre doza care tratează și doza toxică'],
  ['autoinduc', 'autoinducția enzimatică', 'medicamentul își induce propria metabolizare'],
];

const K = 'Farmacologie · LP 4';
const L1 = K + ' · Nivelul 1', L2 = K + ' · Nivelul 2', L3 = K + ' · Nivelul 3', L4 = K + ' · Nivelul 4';

// fișa pacientului, desenată în scenă (cazurile din LP și cazurile stațiilor)
const fisa = (t, l, c = 'portocaliu') => ({ scene: 'cards', sceneOpts: { cols: 1, hmax: 560, bs: 30, ts: 34, cards: [{ t, l, c, k: -1 }] } });

const SL = [
  /* ================= NIVELUL 1 · ISRS și ISRN ================= */
  {
    lvl: 1, id: 'start', scene: 'ospe', sceneOpts: { acopera: 'LP 4 acoperă', teme: ['tema 6 · antidepresivele', 'tema 5 · sedato-hipnoticele și anxioliticele'] },
    anim: false, spec: 'Static: fișa cu 3 subiecte (2 p + 5 p + 2 p), regula +50%, temele OSPE acoperite, bara de 7 minute; se aprinde panoul punctului.',
    kick: K + ' · Înainte să începi', title: 'La stație răspunzi scurt, pe noțiuni', hud: ['tematica OSPE Farmacologie · temele 5 și 6'],
    points: [
      { h: 'Trei subiecte scurte', d: ['2 p + 5 p + 2 p: 9 puncte + 1 din oficiu, în 7 minute (1 de citit, 6 de răspuns)'] },
      { h: 'Subiectul de 5 puncte', d: ['!!tipul substanței!! → efectul → !!mecanismul, în 4 pași!! → o indicație sau o consecință'] },
      { h: 'Cel mult 50% în plus', d: ['dacă se cer 4 noțiuni, se iau în seamă doar primele 6 spuse'] },
      { h: 'Ce acoperă LP 4', d: ['tema 6: antidepresivele (triciclice, ISRS, atipice, alte structuri) · tema 5: sedato-hipnoticele și anxioliticele'] },
    ],
    xtra: 'Forma fișei vine din baremele Modulului 1; pentru Modulul 2 nu e confirmată.',
  },
  {
    lvl: 1, id: 'clase', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'Triciclicele', l: ['clomipramină', 'amitriptilină · doxepină'], c: 'portocaliu' },
      { t: 'ISRS', l: ['fluoxetină · sertralină', 'paroxetină · citalopram', 'escitalopram · fluvoxamină'], c: 'galben' },
      { t: 'ISRN', l: ['venlafaxină', 'duloxetină'], c: 'albastru' },
      { t: 'Atipicele', l: ['mirtazapină · trazodonă', 'vortioxetină · bupropionă'], c: 'violet' },
    ] },
    anim: false, spec: 'Static: patru panouri, câte unul pe clasă, cu reprezentanții din clasificarea LP-ului; se aprinde panoul punctului.',
    kick: L1, title: 'Antidepresivele: patru clase',
    points: [
      { h: 'Triciclicele', d: ['inhibitori !!neselectivi!! ai recaptării de monoamine: **clomipramină**, amitriptilină, doxepină'] },
      { h: 'ISRS', d: ['inhibitori !!selectivi ai recaptării serotoninei!!: **fluoxetină**, sertralină, paroxetină, citalopram, escitalopram, fluvoxamină'] },
      { h: 'ISRN', d: ['inhibitori selectivi ai recaptării !!noradrenalinei și serotoninei!!: venlafaxină, duloxetină'] },
      { h: 'Atipicele', d: ['mirtazapină, trazodonă, vortioxetină, bupropionă; tot la „alte antidepresive”: esketamina, în forma nazală'] },
    ],
  },
  {
    lvl: 1, id: 'mecanism', scene: 'sinapsa', anim: true, beatDur: 8,
    spec: 'Doi butoni presinaptici deasupra membranei postsinaptice: stânga serotoninergic (particule galbene), dreapta noradrenergic (particule albastre). Pas 1: particulele ies din vezicule în fantă. Pas 2: particulele urcă înapoi prin transportori (SERT, NET) și se opresc la MAO. Pas 3: capac portocaliu pe SERT; particulele galbene nu mai urcă, se adună în fantă, receptorul 5-HT pulsează; partea albastră merge normal. Pas 4: capac și pe NET; se adună și cele albastre. Pas 5: fără capace, X portocaliu pe MAO în ambii butoni; particulele recaptate se întorc în vezicule.',
    kick: L1, title: 'Recaptarea blocată lasă mai mult mediator în fantă',
    points: [
      { h: 'Eliberarea', d: ['neuronul presinaptic eliberează serotonina sau noradrenalina în fanta sinaptică'] },
      { h: 'Recaptarea', d: ['transportorii SERT (serotonină) și NET (noradrenalină) le aduc înapoi în neuron, unde MAO le degradează'] },
      { h: 'ISRS', d: ['se leagă de SERT și !!îl inhibă!! → !!crește serotonina!! în fantă'] },
      { h: 'ISRN și triciclicele', d: ['inhibă !!SERT și NET!! → cresc serotonina și noradrenalina'] },
      { h: 'IMAO', d: ['inhibă MAO; în LP apar doar în figura de mecanism'] },
    ],
  },
  {
    lvl: 1, id: 'isrs', scene: 'cards', sceneOpts: { cols: 1, cards: [
      { t: 'ISRS', l: 'se leagă de SERT și îl inhibă', c: 'galben' },
      { t: 'depresia majoră', l: 'prima linie', c: 'galben' },
      { t: '4–6 săptămâni', l: 'până apare efectul', c: 'galben' },
      { t: 'și în', l: 'anxietate cronică · PTSD · TOC · tulburări de alimentație', c: 'galben' },
    ] },
    anim: false, spec: 'Static: patru panouri pe o coloană (mecanism, indicația principală, timpul până la efect, alte indicații); se aprinde panoul punctului.',
    kick: L1, title: 'ISRS: prima linie în depresia majoră',
    points: [
      { h: 'Mecanismul', d: ['se leagă de SERT și îl inhibă → crește nivelul serotoninei'] },
      { h: 'Indicația', d: ['!!depresia majoră, ca primă linie!!: reacții adverse mai blânde'] },
      { h: 'Când apare efectul', d: ['de obicei după !!4–6 săptămâni!!'] },
      { h: 'Alte indicații', d: ['anxietatea cronică, PTSD, TOC, tulburările de alimentație'] },
    ],
  },
  {
    lvl: 1, id: 'isrn', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'depresia majoră', l: 'serotonină și noradrenalină scăzute', c: 'albastru' },
      { t: 'anxietate · durere neuropată', l: 'toată clasa', c: 'albastru' },
      { t: 'duloxetina', l: ['incontinența urinară', 'fibromialgia'], c: 'albastru' },
      { t: 'venlafaxina', l: ['anxietatea socială · panica', 'PTSD · TOC', 'bufeurile de postmenopauză'], c: 'albastru' },
    ] },
    anim: false, spec: 'Static: patru panouri (indicația principală, indicațiile clasei, duloxetina, venlafaxina); se aprinde panoul punctului.',
    kick: L1, title: 'ISRN: depresie, anxietate, durere neuropată',
    points: [
      { h: 'Indicația', d: ['!!depresia majoră!! (niveluri scăzute de serotonină și noradrenalină)'] },
      { h: 'Alte indicații ale clasei', d: ['anxietatea și !!durerea neuropată!! (neuropatia periferică)'] },
      { h: 'Duloxetina', d: ['în plus: incontinența urinară, fibromialgia'] },
      { h: 'Venlafaxina', d: ['în plus: anxietatea socială, tulburarea de panică, PTSD, TOC, bufeurile de postmenopauză'] },
    ],
  },
  {
    lvl: 1, id: 'ra-isrs', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'cele mai periculoase', l: ['ideația suicidară (sub 25 de ani)', 'sindromul serotoninergic'], c: 'roz', k: 0 },
      { t: 'ISRS', l: ['anxietate · insomnie sau somnolență', 'tulburări gastrointestinale', 'disfuncție sexuală · SIADH'], c: 'galben', k: 1 },
      { t: 'ISRN', l: ['insomnie · greață · disfuncție sexuală', 'hipertensiune · transpirații · cefalee'], c: 'albastru', k: 2 },
      { t: 'la oprire', l: ['iritabilitate', 'cefalee · insomnie'], c: 'alb', k: 3 },
    ] },
    anim: false, spec: 'Static: patru panouri (cele două reacții periculoase comune, reacțiile ISRS, reacțiile ISRN, ce apare la oprire); se aprinde panoul punctului.',
    kick: L1, title: 'Reacțiile adverse: două sunt periculoase la ambele clase',
    points: [
      { h: 'Cele mai periculoase, la ISRS și ISRN', d: ['!!ideația suicidară!! la cei sub 25 de ani și !!sindromul serotoninergic!!'] },
      { h: 'ISRS', d: ['anxietate, insomnie sau somnolență, tulburări gastrointestinale, disfuncție sexuală, SIADH'] },
      { h: 'ISRN', d: ['insomnie, greață, disfuncție sexuală; din noradrenalina crescută: hipertensiune, transpirații, cefalee'] },
      { h: 'La oprire', d: ['!!sindrom de abstinență!!: iritabilitate, cefalee, insomnie'] },
    ],
    xtra: '„Sindrom de abstinență” e termenul din baremele Modulului 1; în LP scrie „withdrawal syndrome”.',
  },
  {
    lvl: 1, id: 'ra-specifice', scene: 'cards', sceneOpts: { cols: 1, cards: [
      { t: 'citalopram', l: 'QT prelungit', c: 'galben' },
      { t: 'paroxetină', l: 'sarcina: categoria D', c: 'galben' },
      { t: 'fluoxetină · fluvoxamină · paroxetină', l: 'inhibă citocromul P450', c: 'galben' },
      { t: 'venlafaxină', l: 'inhibă citocromul P450', c: 'albastru' },
      { t: 'duloxetină', l: 'hepatotoxică', c: 'albastru' },
    ] },
    anim: false, spec: 'Static: cinci panouri pe o coloană, câte unul pe rândul tabelului (ISRS galben, ISRN albastru); se aprinde panoul rândului.',
    kick: L1, title: 'Reacții adverse legate de un medicament anume',
    table: { head: ['Medicamentul', 'Ce are în plus'], rows: [
      ['citalopram', '!!interval QT prelungit!!'],
      ['paroxetină', 'categoria D în sarcină: malformații cardiace congenitale (majoritatea ISRS: categoria C)'],
      ['fluoxetină, fluvoxamină, paroxetină', '!!inhibă citocromul P450!! → scad eliminarea altor medicamente'],
      ['venlafaxină', 'inhibă citocromul P450: cu benzodiazepine, eliminarea lor scade'],
      ['duloxetină', '!!hepatotoxică!!'],
    ] },
  },
  {
    lvl: 1, id: 'serotoninergic', scene: 'lant', sceneOpts: { lw: 300, rows: [
      { a: 'serotonină acumulată', b: 'suprastimularea sistemului nervos', c: 'galben' },
      { a: 'semnele', b: 'roșeață · hipertermie · agitație · rigiditate musculară · convulsii · comă', c: 'galben' },
      { a: 'tratamentul', b: 'benzodiazepine + susținere; sever: ciproheptadină', c: 'verde' },
      { a: 'ISRS + tramadol', b: 'asociere de evitat', c: 'roz' },
    ] },
    anim: false, spec: 'Static: patru rânduri cauză → urmare (acumularea, semnele, tratamentul, asocierea de evitat); se aprinde rândul punctului.',
    kick: L1, title: 'Sindromul serotoninergic: prea multă serotonină',
    points: [
      { h: 'Ce e', d: ['!!acumularea de serotonină!! → suprastimularea sistemului nervos'] },
      { h: 'Semnele', d: ['roșeață, !!hipertermie!!, agitație, !!rigiditate musculară!!, convulsii, comă'] },
      { h: 'Tratamentul', d: ['!!benzodiazepine!! și tratament de susținere; în cazurile severe ciproheptadina, un antihistaminic care blochează receptorii 5-HT2'] },
      { h: 'Cum îl eviți', d: ['un ISRS nu se asociază cu alt medicament care crește riscul, de exemplu tramadolul'] },
    ],
  },
  {
    lvl: 1, id: 'caz1', ...fisa('Cazul 1', ['15 ani, elev', 'tristețe persistentă de 3 luni', 'fără interes pentru fotbal și prieteni', 'performanțe școlare în scădere', '→ fluoxetină'], 'galben'),
    anim: false, spec: 'Static: fișa pacientului din cazul 1 (vârsta, cele trei simptome, tratamentul).',
    kick: L1 + ' · Cazul 1', title: 'Cazul 1: adolescent cu episod depresiv major', hud: ['cazul oficial din LP'],
    points: [
      { h: 'Enunțul', d: ['15 ani; de 3 luni tristețe persistentă, pierderea interesului pentru activitățile preferate, performanțe școlare în scădere'] },
      { h: 'Diagnosticul și tratamentul', d: ['episod depresiv major, moderat-sever, fără simptome psihotice · !!fluoxetină!!, unul dintre cele mai utilizate ISRS la adolescenți: 10 mg/zi în prima săptămână, apoi 20 mg/zi'] },
      { h: 'Primele săptămâni', d: ['monitorizare atentă: agravarea anxietății sau apariția !!ideilor suicidare!!'] },
      { h: 'După remisiune', d: ['tratamentul se menține mai multe luni, ca să scadă riscul de recădere'] },
      { h: 'Niciodată', d: ['cu medicamente care cresc riscul de !!sindrom serotoninergic!! (ex. tramadol)'] },
    ],
  },

  /* ================= NIVELUL 2 · Triciclicele și atipicele ================= */
  {
    lvl: 2, id: 'adt-ind', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'depresia', l: 'eficiente, dar nu de primă linie', c: 'portocaliu' },
      { t: 'când', l: 'fără răspuns la alte antidepresive', c: 'portocaliu' },
      { t: 'și în', l: ['tulburări fobice', 'durere neuropată cronică', 'profilaxia migrenei'], c: 'portocaliu' },
      { t: 'clomipramina', l: ['TOC', 'enurezis nocturn'], c: 'portocaliu' },
    ] },
    anim: false, spec: 'Static: patru panouri (locul în depresie, când se dau, alte indicații, clomipramina); se aprinde panoul punctului.',
    kick: L2, title: 'Triciclicele: eficiente, dar nu de primă linie',
    points: [
      { h: 'Depresia', d: ['tratament eficient, dar !!nu de primă linie!!, din cauza reacțiilor adverse severe'] },
      { h: 'Când', d: ['când pacientul nu răspunde la alte antidepresive (de exemplu la ISRS)'] },
      { h: 'Alte indicații', d: ['tulburările fobice, !!durerea neuropată cronică!!, profilaxia migrenei'] },
      { h: 'Clomipramina', d: ['în plus: !!TOC!! și enurezisul nocturn'] },
    ],
  },
  {
    lvl: 2, id: 'adt-ra', scene: 'lant', sceneOpts: { top: { t: 'triciclicul blochează', c: 'portocaliu' }, tbar: true, lw: 290, rows: [
      { a: 'receptorii H1', b: 'sedare', c: 'verde' },
      { a: 'receptorii muscarinici', b: 'gură uscată · tahicardie · retenție urinară · confuzie · halucinații', c: 'violet' },
      { a: 'receptorii alfa-1', b: 'hipotensiune ortostatică', c: 'albastru' },
    ] },
    anim: false, spec: 'Static: sus triciclicul, din care pleacă trei linii cu bară (blocare) spre receptorii H1, muscarinici și alfa-1; în dreapta fiecăruia, urmarea. Se aprinde rândul punctului.',
    kick: L2, title: 'Triciclicele blochează și trei receptori: de aici reacțiile adverse',
    points: [
      { h: 'Receptorii H1', d: ['blocarea lor → !!sedare!!'] },
      { h: 'Receptorii muscarinici', d: ['blocarea lor → !!efecte de tip atropinic!!: gură uscată, tahicardie, retenție urinară, confuzie, halucinații'] },
      { h: 'Receptorii alfa-1', d: ['blocarea lor → !!hipotensiune ortostatică!!'] },
    ],
  },
  {
    lvl: 2, id: 'adt-grav', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'cardiotoxice', l: ['aritmii · QT prelungit', '→ bicarbonat de sodiu'], c: 'roz' },
      { t: 'cele 3 C', l: ['convulsii', 'comă', 'cardiotoxicitate'], c: 'roz' },
      { t: 'inhibă citocromul P450', l: 'alte medicamente se elimină mai greu și se acumulează', c: 'portocaliu' },
      { t: '+ etanol sau sedativ-hipnotic', l: 'deprimare respiratorie severă', c: 'portocaliu' },
    ] },
    anim: false, spec: 'Static: patru panouri (cardiotoxicitatea și tratamentul ei, cele 3 C, inhibarea citocromului P450, asocierea cu etanol sau sedativ-hipnotice); se aprinde panoul punctului.',
    kick: L2, title: 'De ce sunt periculoase: inima, interacțiunile, supradoza',
    points: [
      { h: 'Cardiotoxice', d: ['!!aritmii!! și interval QT prelungit; tratament: !!bicarbonat de sodiu!!, care previne aritmiile'] },
      { h: 'Cele 3 C', d: ['cele mai frecvente cauze de deces: !!convulsii, comă, cardiotoxicitate!!'] },
      { h: 'Inhibă citocromul P450', d: ['cu alte medicamente metabolizate pe aceeași cale (ex. benzodiazepine): eliminarea scade, se acumulează'] },
      { h: 'Cu etanol sau sedativ-hipnotice', d: ['!!deprimare respiratorie severă!!, deces'] },
    ],
  },
  {
    lvl: 2, id: 'caz2', ...fisa('Cazul 2', ['bărbat, 42 de ani, depresie', 'clomipramină 75 mg/zi', 'supradoză intenționată', 'somnolent, confuz, vorbește greu']),
    anim: false, spec: 'Static: fișa pacientului din cazul 2 (vârsta, tratamentul, supradoza, starea la găsire).',
    kick: L2 + ' · Cazul 2', title: 'Cazul 2: supradoză de clomipramină', hud: ['cazul oficial din LP'],
    points: [
      { h: 'Enunțul', d: ['bărbat, 42 de ani, depresie tratată cu clomipramină 75 mg/zi; după un conflict ingerează intenționat o cantitate mare; găsit după câteva ore somnolent, confuz, cu dificultăți de vorbire'] },
      { h: 'Semnele', d: ['conștiență alterată, !!tahicardie!!, hipotensiune arterială, tegumente uscate, !!pupile dilatate!!, modificări ECG'] },
      { h: 'Tratamentul la ATI', d: ['!!monitorizare cardiacă continuă!!, susținerea funcțiilor vitale (ventilație mecanică), tratamentul complicațiilor cardiovasculare și neurologice'] },
      { h: 'De ținut minte', d: ['în depresia majoră riscul suicidar se evaluează periodic; triciclicele se prescriu cu prudență la cei cu risc'] },
    ],
  },
  {
    lvl: 2, id: 'caz2-mec', scene: 'lant', sceneOpts: { lw: 330, rows: [
      { a: 'canalele rapide de Na+ cardiace blocate', b: 'QRS prelungit · bloc · aritmii', c: 'roz' },
      { a: 'efect anticolinergic', b: 'tahicardie · tegumente uscate · midriază', c: 'violet' },
      { a: 'efect alfa-blocant', b: 'hipotensiune · vasodilatație periferică', c: 'albastru' },
      { a: 'recaptarea noradrenalinei inhibată', b: 'tahicardie · hipertensiune tranzitorie, apoi hipotensiune', c: 'portocaliu' },
    ] },
    anim: false, spec: 'Static: patru rânduri mecanism → semne (canalele de Na+, efectul anticolinergic, efectul alfa-blocant, recaptarea noradrenalinei); se aprinde rândul punctului.',
    kick: L2 + ' · Cazul 2', title: 'Cazul 2: fiecare semn are mecanismul lui', hud: ['cazul oficial din LP'],
    points: [
      { h: 'Inima', d: ['blocarea !!canalelor rapide de Na+!! cardiace (ca antiaritmicele de clasa IA) → QRS prelungit, bloc, aritmii'] },
      { h: 'Pielea uscată, pupilele', d: ['!!efect anticolinergic!! → tahicardie, tegumente uscate, midriază'] },
      { h: 'Tensiunea', d: ['!!efect alfa-blocant!! → hipotensiune arterială, vasodilatație periferică'] },
      { h: 'Noradrenalina', d: ['!!inhibarea recaptării noradrenalinei!! → tahicardie, hipertensiune tranzitorie, urmată de hipotensiune'] },
    ],
  },
  {
    lvl: 2, id: 'atipice-a', scene: 'cards', sceneOpts: { cols: 1, cards: [
      { t: 'atipicele', l: 'rezervă: când celelalte antidepresive nu dau răspuns', c: 'violet', k: 0 },
      { t: 'mirtazapina blochează', l: 'alfa-2 presinaptic → mai multă noradrenalină și serotonină eliberate', c: 'violet', k: 1 },
      { t: 'mirtazapina', l: 'sedare · mai puțină greață · apetit crescut, creștere în greutate', c: 'violet', k: 2 },
      { t: 'trazodona', l: 'tratează insomnia · hipotensiune ortostatică · priapism', c: 'violet', k: 3 },
    ] },
    anim: false, spec: 'Static: patru panouri pe o coloană (locul atipicelor, mecanismul mirtazapinei, urmările ei, trazodona); se aprinde panoul punctului.',
    kick: L2, title: 'Atipicele (1): mirtazapina și trazodona',
    points: [
      { h: 'Locul lor', d: ['!!rezervate!! pacienților care nu răspund la alte antidepresive'] },
      { h: 'Mirtazapina · mecanismul', d: ['!!blochează receptorii alfa-2!! presinaptici → crește eliberarea de noradrenalină și serotonină; blochează și 5-HT2A și 5-HT3'] },
      { h: 'Mirtazapina · urmările', d: ['5-HT3 blocat: mai puțină greață · H1 blocat: sedare · gură uscată, apetit crescut, creștere în greutate'] },
      { h: 'Trazodona', d: ['scade recaptarea serotoninei, blochează 5-HT2A · blochează puternic H1: !!tratează insomnia!! · blochează alfa-1: hipotensiune ortostatică, priapism'] },
    ],
  },
  {
    lvl: 2, id: 'atipice-b', scene: 'cards', sceneOpts: { cols: 1, cards: [
      { t: 'vortioxetina', l: 'scade recaptarea serotoninei · stimulează 5-HT1A', c: 'violet', k: 0 },
      { t: 'bupropiona', l: 'inhibă recaptarea noradrenalinei și dopaminei · fără efect serotoninergic', c: 'violet', k: 1 },
      { t: 'bupropiona ajută la', l: 'renunțarea la fumat · cele mai puține reacții adverse sexuale', c: 'violet', k: 2 },
      { t: 'bupropiona: excitatoare', l: 'tahicardie · insomnie · prag convulsivant scăzut', c: 'violet', k: 3 },
    ] },
    anim: false, spec: 'Static: patru panouri pe o coloană (vortioxetina, mecanismul bupropionei, la ce ajută, reacțiile ei adverse); se aprinde panoul punctului.',
    kick: L2, title: 'Atipicele (2): vortioxetina și bupropiona',
    points: [
      { h: 'Vortioxetina', d: ['scade recaptarea serotoninei și stimulează receptorii 5-HT1A'] },
      { h: 'Bupropiona · mecanismul', d: ['!!fără efect serotoninergic!!: inhibă transportorii de recaptare ai !!noradrenalinei și dopaminei!!'] },
      { h: 'Bupropiona · la ce ajută', d: ['blochează receptorii nicotinici: utilă la !!renunțarea la fumat!!; cele mai puține reacții adverse sexuale'] },
      { h: 'Bupropiona · reacții adverse', d: ['excitatoare: tahicardie, insomnie, !!scade pragul convulsivant!!'] },
    ],
  },

  /* ================= NIVELUL 3 · GABA, benzodiazepinele și barbituricele ================= */
  {
    lvl: 3, id: 'sh-clase', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'anxiolitice · benzodiazepine', l: ['diazepam · lorazepam', 'bromazepam · alprazolam'], c: 'portocaliu' },
      { t: 'anxiolitic · altă structură', l: 'buspironă', c: 'albastru' },
      { t: 'hipnotice · barbiturice', l: 'fenobarbital', c: 'roz' },
      { t: 'hipnotice · benzodiazepine', l: ['nitrazepam · midazolam', 'cinolazepam'], c: 'portocaliu' },
      { t: 'înrudite cu benzodiazepinele', l: ['zolpidem', 'zopiclonă · eszopiclonă'], c: 'galben' },
    ] },
    anim: false, spec: 'Static: cinci panouri, câte unul pe grupă din clasificarea LP-ului (benzodiazepinele portocaliu, barbituricele roz); se aprinde panoul punctului.',
    kick: L3, title: 'Anxiolitice și hipnotice-sedative: cine în ce grupă',
    points: [
      { h: 'Anxiolitice', d: ['!!benzodiazepine!!: **diazepam**, lorazepam, bromazepam, alprazolam'] },
      { h: 'Anxiolitic din altă structură', d: ['buspirona'] },
      { h: 'Hipnotice și sedative', d: ['!!barbiturice!!: fenobarbitalul (în combinație cu extract de valeriană)'] },
      { h: 'Hipnotice și sedative', d: ['benzodiazepine: nitrazepam, **midazolam**, cinolazepam'] },
      { h: 'Hipnotice înrudite cu benzodiazepinele', d: ['zolpidem, zopiclonă, eszopiclonă'] },
    ],
  },
  {
    lvl: 3, id: 'gaba-rec', scene: 'lant', sceneOpts: { lw: 250, rows: [
      { a: 'GABA', b: 'din acid glutamic · inactivat prin transaminare și prin recaptare', c: 'verde' },
      { a: 'GABA-A', b: 'ionotropic · postsinaptic · canal de Cl−', c: 'violet' },
      { a: 'GABA-B', b: 'metabotropic · pre- și postsinaptic · Gi → scade AMPc', c: 'albastru' },
      { a: 'GABA-B', b: 'mai puțin Ca2+ intră → mai puțini mediatori eliberați · canalele de K+ deschise → excitabilitate scăzută', c: 'albastru' },
    ] },
    anim: false, spec: 'Static: patru rânduri (GABA: sinteza și inactivarea; GABA-A; GABA-B; urmările GABA-B); se aprinde rândul punctului.',
    kick: K + ' · Baza · Transmisia GABA-ergică', title: 'GABA are doi receptori: un canal de Cl− și unul cuplat cu Gi',
    points: [
      { h: 'GABA', d: ['provine din acid glutamic (glutamat-decarboxilaza); e inactivat prin transaminare și prin recaptare în neuronii GABA-ergici și în astrocite'] },
      { h: 'GABA-A', d: ['!!ionotropic!!, postsinaptic, cuplat cu !!canalul de Cl−!!'] },
      { h: 'GABA-B', d: ['metabotropic, pre- și postsinaptic, cuplat cu proteina Gi → scade AMPc'] },
      { h: 'Urmările GABA-B', d: ['inhibă influxul de calciu voltaj-dependent din terminații → scade eliberarea mediatorilor; deschide canalele de K+ → scade excitabilitatea'] },
    ],
  },
  {
    lvl: 3, id: 'gaba-a', scene: 'gabaA', sceneOpts: { mode: 'baza' }, anim: true, beatDur: 8,
    spec: 'Receptorul GABA-A în membrană, văzut în secțiune: două jumătăți, canalul între ele, închis la început. Pas 1: GABA (verde) coboară din stânga-sus și se așază pe situsul GABA. Pas 2: bara care închide canalul dispare; ionii de Cl− (violet) curg de sus în jos, din exterior în neuron. Pas 3: în interior apar semne minus și eticheta „hiperpolarizare → potențial postsinaptic inhibitor”. Pas 4: benzodiazepina (portocaliu) vine din dreapta-sus pe situsul benzodiazepinic; curentul de Cl− se îngroașă („mai mult Cl−”).',
    kick: L3, title: 'GABA-A deschis: intră Cl−, neuronul e inhibat',
    points: [
      { h: 'GABA se leagă', d: ['de situsul lui de pe receptorul GABA-A'] },
      { h: 'Canalul se deschide', d: ['!!influx de Cl−!!'] },
      { h: 'Ce urmează', d: ['!!hiperpolarizare!! și !!potențial postsinaptic inhibitor!!'] },
      { h: 'Benzodiazepina', d: ['se leagă de alt situs, cel benzodiazepinic, și !!potențează!! transmisia GABA-ergică: mai mult Cl−, inhibiție, deprimare centrală'] },
    ],
    xtra: 'Lanțul canal → Cl− → hiperpolarizare e scris cu cuvintele din materialul OSPE de la Modulul 1.',
  },
  {
    lvl: 3, id: 'alosteric', scene: 'gabaA', sceneOpts: { mode: 'alosteric' }, anim: true, beatDur: 8,
    spec: 'Același receptor GABA-A, cu GABA pe situsul lui și canalul deschis. Pas 1: barbituricul (roz) vine din stânga pe situsul barbituric; curentul de Cl− crește. Pas 2: barbituricul dispare; benzodiazepina (portocaliu) vine din dreapta-sus pe situsul benzodiazepinic; curentul crește; etichetă „zolpidem, zopiclonă: același situs”. Pas 3: flumazenilul (alb) urcă din dreapta-jos și ia locul benzodiazepinei, care pleacă în sus; curentul revine la nivelul de bază. Pas 4: static, două casete: „potențează: neurosteroizii”, „inhibă: agoniștii inverși, picrotoxina”.',
    kick: L3, title: 'Efectorii alosterici: cine se leagă unde pe GABA-A',
    points: [
      { h: 'Barbituricele', d: ['se leagă de !!situsul barbituric!! și potențează transmisia GABA-ergică'] },
      { h: 'Benzodiazepinele și analogii lor', d: ['benzodiazepinele, zopiclona și zolpidemul se leagă de !!situsul benzodiazepinic!! și potențează transmisia GABA-ergică'] },
      { h: 'Flumazenilul', d: ['!!antagonist!! al benzodiazepinelor, pe același situs: !!medicația antidot!!'] },
      { h: 'Alți efectori', d: ['potențează: neurosteroizii · inhibă (canalele de Cl− se închid → excitație): agoniștii inverși ai benzodiazepinelor, picrotoxina'] },
    ],
  },
  {
    lvl: 3, id: 'bzd-efecte', scene: 'cards', sceneOpts: { cols: 1, cards: [
      { t: 'hipnotic', l: 'diazepam · nitrazepam · midazolam · alprazolam', c: 'portocaliu' },
      { t: 'anxiolitic', l: 'diazepam · lorazepam · alprazolam · oxazepam', c: 'portocaliu' },
      { t: 'anticonvulsivant', l: 'diazepam · lorazepam · clonazepam', c: 'portocaliu' },
      { t: 'la doze mici', l: 'sedare · anxioliză · posibil miorelaxant', c: 'portocaliu' },
    ] },
    anim: false, spec: 'Static: patru panouri pe o coloană, câte unul pe efect, cu exemplele din tabelul LP-ului; se aprinde panoul rândului.',
    kick: L3, title: 'Benzodiazepinele: hipnotice, anxiolitice, anticonvulsivante',
    table: { head: ['Efectul', 'Exemple'], rows: [
      ['!!hipnotic!!', 'diazepam, nitrazepam, midazolam, alprazolam'],
      ['!!anxiolitic!!', 'diazepam, lorazepam, alprazolam, oxazepam'],
      ['!!anticonvulsivant!!', 'diazepam, lorazepam, clonazepam'],
      ['la doze mici', 'sedare, anxioliză; posibil și efect miorelaxant'],
    ] },
  },
  {
    lvl: 3, id: 'bzd-barb', scene: 'doza', sceneOpts: { mode: 'curbe', pills: ['spectrul', 'antidotul', 'inducția · dependența'] },
    anim: false, spec: 'Static, cu trasare la punct: axele doză (orizontal) și efecte asupra SNC (vertical), cu benzile sedare · anxioliză, hipnoză, anestezie, deprimare medulară, comă. Punctul 1: dreapta roz a barbituricelor urcă liniar până la comă. Punctul 2: curba portocalie a benzodiazepinelor urcă la fel la început, apoi se aplatizează la limita dintre anestezie și deprimarea medulară. Punctele 3–5: se aprinde pe rând câte o etichetă de jos (spectrul, antidotul, inducția · dependența).',
    kick: L3, title: 'Benzodiazepinele au plafon; barbituricele merg până la comă',
    points: [
      { h: 'Barbituricele', d: ['efectul crește liniar cu doza: hipnoză → anestezie → !!deprimare medulară!! → comă'] },
      { h: 'Benzodiazepinele', d: ['curba se aplatizează la limita deprimării medulare: !!indice terapeutic!! diferit'] },
      { h: 'Spectrul', d: ['barbituricele !!nu au efect anxiolitic!!'] },
      { h: 'Antidotul', d: ['benzodiazepinele au antidot: !!flumazenilul!!'] },
      { h: 'Inducția și dependența', d: ['diferă și efectul inductor enzimatic cu toleranța, și riscul de dependență și de sindrom de abstinență'] },
    ],
    xtra: 'LP-ul enumeră diferențele fără sensul lor. Din figură: benzodiazepinele au plafon, deci marja e mai mare la ele. Din Modulul 1: fenobarbitalul își induce propria metabolizare (autoinducție enzimatică), de unde toleranța.',
  },

  /* ================= NIVELUL 4 · Intoxicația cu benzodiazepine ================= */
  {
    lvl: 4, id: 'fereastra', scene: 'doza', sceneOpts: { mode: 'trepte' },
    anim: false, spec: 'Static: trepte care coboară de la „treaz” la „deces” pe măsură ce doza crește; „anxiolitic, sedativ, hipnotic” sunt într-un chenar galben (fereastra terapeutică), restul în afara lui; sus-dreapta, condiția din figura LP-ului. Se aprinde grupul punctului.',
    kick: L4, title: 'Cu doza, deprimarea SNC coboară treaptă cu treaptă',
    points: [
      { h: 'Fereastra terapeutică', d: ['!!anxiolitic → sedativ → hipnotic!!: efectele căutate, la doze crescânde'] },
      { h: 'Dincolo de ea', d: ['pierderea conștienței → anestezie → !!comă!! → deces'] },
      { h: 'Condiția din figură', d: ['treptele sunt desenate pentru cazul în care benzodiazepina e singurul medicament implicat'] },
    ],
  },
  {
    lvl: 4, id: 'caz3', ...fisa('Cazul 3', ['femeie, 45 de ani', 'găsită inconștientă', 'cutie goală: Diazepam 40 mg', 'screening toxicologic: benzodiazepine']),
    anim: false, spec: 'Static: fișa pacientei din cazul 3 (vârsta, starea, cutia goală, screeningul).',
    kick: L4 + ' · Cazul 3', title: 'Cazul 3: intoxicație acută cu diazepam', hud: ['cazul oficial din LP'],
    points: [
      { h: 'Enunțul', d: ['A.N., 45 de ani, diagnosticată de o săptămână cu o boală incurabilă, găsită inconștientă; lângă ea, o cutie goală de Diazepam 40 mg'] },
      { h: 'La UPU', d: ['spălătură gastrică, deși se consideră tardivă; screeningul toxicologic confirmă !!intoxicația acută cu benzodiazepine!!'] },
      { h: 'Întrebările', d: ['1. simptomele intoxicației · 2. mecanismul lor · 3. atitudinea terapeutică; depinde durata intoxicației de tipul de benzodiazepină?'] },
    ],
  },
  {
    lvl: 4, id: 'caz3-r', scene: 'lant', sceneOpts: { lw: 260, rows: [
      { a: '1 · simptomele', b: 'deprimarea SNC: sedare → somn → pierderea conștienței → comă', c: 'portocaliu' },
      { a: '2 · mecanismul', b: 'transmisia GABA-ergică potențată → canalele de Cl− deschise → inhibiție', c: 'violet' },
      { a: '3 · atitudinea', b: 'flumazenil (antidot) · spălătură gastrică · susținerea funcțiilor vitale', c: 'verde' },
      { a: '3 · durata', b: 'depinde de benzodiazepină: T½ și metaboliții activi', c: 'albastru' },
    ] },
    anim: false, spec: 'Static: patru rânduri întrebare → răspuns pe noțiuni (simptomele, mecanismul, atitudinea, durata); se aprinde rândul punctului.',
    kick: L4 + ' · Cazul 3', title: 'Cazul 3: răspunsul, pe noțiuni',
    points: [
      { h: '1 · Simptomele', d: ['!!deprimarea SNC!!, tot mai adâncă: sedare, somn, pierderea conștienței, comă'] },
      { h: '2 · Mecanismul', d: ['benzodiazepina !!potențează transmisia GABA-ergică!! pe GABA-A → se deschid canalele de Cl− → inhibiție, deprimare centrală'] },
      { h: '3 · Atitudinea terapeutică', d: ['!!flumazenil!!, antagonistul de pe situsul benzodiazepinic (medicația antidot); spălătură gastrică (în caz: făcută, deși tardivă); susținerea funcțiilor vitale'] },
      { h: '3 · Durata', d: ['da, depinde: !!timpul de înjumătățire!! și metaboliții activi diferă de la o benzodiazepină la alta'] },
    ],
    xtra: 'LP-ul pune întrebările fără răspunsuri: răspunsul e alcătuit din celelalte pagini ale LP-ului. Susținerea funcțiilor vitale e presupusă (nu e scrisă la acest caz).',
  },
  {
    lvl: 4, id: 'fc', scene: 'metab', sceneOpts: { activ: [0, 3], groups: [
      ['clordiazepoxid', 'clorazepat', 'diazepam', 'nordiazepam', 'oxazepam', 'gluc'],
      ['temazepam', 'oxazepam', 'alprazolam', 'alfa-hidroxialprazolam', 'clonazepam', '7-amino-clonazepam', 'gluc'],
      ['lorazepam', 'oxazepam', 'gluc'],
      ['diazepam', 'nordiazepam', 'oxazepam', 'gluc'],
    ] },
    anim: false, spec: 'Static: schema căilor metabolice din LP. Stânga medicamentele (portocaliu), mijloc metaboliții (albastru), dreapta glucuronoconjugarea (verde); săgețile ca în figura LP-ului. Se aprind nodurile punctului: 1 calea prin nordiazepam, 2 căile scurte, 3 lorazepamul și oxazepamul direct la glucuronoconjugare, 4 diazepam → nordiazepam → oxazepam.',
    kick: L4, title: 'Diazepamul ține mult: are metabolit activ',
    points: [
      { h: 'Calea lungă', d: ['clordiazepoxidul, clorazepatul și diazepamul → nordiazepam (!!metabolit activ!!) → oxazepam → glucuronoconjugare'] },
      { h: 'Căile scurte', d: ['temazepam → oxazepam · alprazolam → alfa-hidroxialprazolam · clonazepam → 7-amino-clonazepam'] },
      { h: 'Direct', d: ['lorazepamul și oxazepamul sunt !!glucuronoconjugate direct!!'] },
      { h: 'Urmarea', d: ['metabolit activ = !!timp de înjumătățire prelungit!!'] },
    ],
  },
  {
    lvl: 4, id: 'fc-tabel', scene: 'metab', sceneOpts: { byName: ['alprazolam', 'clordiazepoxid', 'clonazepam', 'diazepam', 'lorazepam', 'oxazepam', 'temazepam'] },
    anim: false, spec: 'Static: aceeași schemă a căilor metabolice; la fiecare rând al tabelului se aprinde medicamentul lui.',
    kick: L4, title: 'Timpul de înjumătățire spune cât ține intoxicația', hud: ['* prelungit de metaboliții activi'],
    table: { head: ['Benzodiazepina', 'T½ (ore)', 'Metabolitul'], rows: [
      ['alprazolam', '12–15', 'inactiv'],
      ['clordiazepoxid', '24–48 (peste 96*)', 'activ'],
      ['clonazepam', '30–40', 'inactiv'],
      ['!!diazepam!!', '44–48 (!!50–100*!!)', '!!activ!!'],
      ['lorazepam', '10–20', 'inactiv'],
      ['oxazepam', '5–20', 'inactiv'],
      ['temazepam', '10–20', 'activ'],
    ] },
  },
];

// ---------- slide-urile arătate după runda de stații ----------
const FINAL = [
  {
    id: 'capcane', scene: 'cards', sceneOpts: { cols: 2, cards: [
      { t: 'triciclicele', l: 'eficiente, dar nu de primă linie', c: 'portocaliu' },
      { t: 'ISRS', l: '4–6 săptămâni până la efect', c: 'galben' },
      { t: 'bupropiona', l: 'fără efect serotoninergic', c: 'violet' },
      { t: 'barbituricele', l: 'fără efect anxiolitic', c: 'roz' },
      { t: 'zolpidem · zopiclonă', l: 'nu sunt benzodiazepine, dar același situs', c: 'galben' },
      { t: 'flumazenilul', l: 'antagonist, nu agonist invers', c: 'alb' },
    ] },
    anim: false, spec: 'Static: șase panouri, câte unul pe capcană; se aprinde panoul punctului.',
    kick: K + ' · Capcane', title: 'Șase lucruri care se încurcă ușor',
    points: [
      { h: 'Triciclicele', d: ['sunt eficiente, dar !!nu de primă linie!!: prima linie sunt ISRS'] },
      { h: 'ISRS', d: ['efectul apare după 4–6 săptămâni; în primele săptămâni pot apărea idei suicidare'] },
      { h: 'Bupropiona', d: ['nu are efect serotoninergic: lucrează pe !!noradrenalină și dopamină!!'] },
      { h: 'Barbituricele', d: ['nu au efect anxiolitic'] },
      { h: 'Zolpidemul și zopiclona', d: ['doar înrudite cu benzodiazepinele, dar se leagă de !!situsul benzodiazepinic!!'] },
      { h: 'Flumazenilul', d: ['e !!antagonist!! pe situsul benzodiazepinic; agoniștii inverși sunt altceva'] },
    ],
  },
  {
    id: 'tabel', layout: 'script', scene: 'cards', sceneOpts: { W: 600, H: 897, cols: 1, cards: [
      { t: 'triciclice', c: 'portocaliu' }, { t: 'ISRS', c: 'galben' }, { t: 'ISRN', c: 'albastru' }, { t: 'mirtazapină', c: 'violet' }, { t: 'trazodonă', c: 'violet' }, { t: 'vortioxetină', c: 'violet' }, { t: 'bupropionă', c: 'violet' }, { t: 'benzodiazepine', c: 'portocaliu' }, { t: 'barbiturice', c: 'roz' },
    ] },
    anim: false, spec: 'Static: nouă panouri pe o coloană îngustă, câte unul pe rândul tabelului; se aprinde panoul rândului.',
    kick: K + ' · Tabel', title: 'LP 4 pe un ecran',
    table: { head: ['Clasa', 'Mecanismul', 'Indicația', 'De ținut minte'], rows: [
      ['triciclice', 'inhibă neselectiv recaptarea monoaminelor', 'depresie, nu de primă linie', 'efecte atropinice, !!cardiotoxice!!; cele 3 C'],
      ['ISRS', 'inhibă SERT', '!!depresia majoră, prima linie!!', 'idei suicidare sub 25 de ani; sindrom serotoninergic'],
      ['ISRN', 'inhibă SERT și NET', 'depresie, anxietate, durere neuropată', 'hipertensiune, transpirații, cefalee'],
      ['mirtazapină', 'blochează alfa-2 presinaptic', 'rezervă', 'sedare, creștere în greutate'],
      ['trazodonă', 'scade recaptarea serotoninei, blochează 5-HT2A', 'rezervă; insomnia', 'hipotensiune ortostatică, priapism'],
      ['vortioxetină', 'scade recaptarea serotoninei, stimulează 5-HT1A', 'rezervă', ''],
      ['bupropionă', 'inhibă recaptarea noradrenalinei și dopaminei', 'rezervă; renunțarea la fumat', 'scade pragul convulsivant'],
      ['benzodiazepine', 'potențează GABA-A pe situsul benzodiazepinic', 'anxiolitic, hipnotic, anticonvulsivant', 'antidot: !!flumazenil!!'],
      ['barbiturice', 'potențează GABA-A pe situsul barbituric', 'hipnotic, sedativ', '!!fără efect anxiolitic!!; deprimare medulară'],
    ] },
  },
];

// ---------- stațiile: fișa de barem a clasei + un caz din LP cu altă formulare ----------
const PRES = 'Forma fișei e cea din baremele Modulului 1, neconfirmată pentru Modulul 2. Cazul e făcut după cel din LP, nu e subiect oficial.';
const ST = {
  1: {
    scena: fisa('Fișa pacientului', ['adolescent, episod depresiv major', 'primește fluoxetină', 'peste câteva săptămâni: se adaugă tramadol', '→ hipertermie, agitație, rigiditate musculară'], 'galben'),
    ordine: ['a · ce tip de substanță e fluoxetina', 'b · mecanismul lui, în pași', 'c · indicația și când apare efectul', 'd · ce se urmărește în primele săptămâni', 'e · ce s-a întâmplat după tramadol și cum se tratează', 'f · ce ar fi fost diferit la un ISRN'],
    secunde: 240, abrevieri: 'ISRS ISRN SERT NET OSPE',
    items: [
      { g: 'a · Tipul', t: 'inhibitor selectiv al recaptării serotoninei (ISRS)', la: 'clase', elim: true },
      { g: 'b · Mecanismul', t: 'se leagă de SERT, transportorul de recaptare al serotoninei', la: 'mecanism' },
      { g: 'b · Mecanismul', t: 'îl inhibă: serotonina nu mai e recaptată în neuronul presinaptic', la: 'mecanism' },
      { g: 'b · Mecanismul', t: 'crește serotonina în fanta sinaptică', la: 'mecanism' },
      { g: 'c · Indicația', t: 'depresia majoră, ca primă linie', la: 'isrs' },
      { g: 'c · Indicația', t: 'efectul apare după 4–6 săptămâni', la: 'isrs' },
      { g: 'd · Primele săptămâni', t: 'agravarea anxietății, apariția ideilor suicidare', la: 'caz1' },
      { g: 'e · După tramadol', t: 'sindrom serotoninergic', la: 'serotoninergic' },
      { g: 'e · După tramadol', t: 'acumulare de serotonină → suprastimularea sistemului nervos', la: 'serotoninergic' },
      { g: 'e · După tramadol', t: 'tratament: benzodiazepine și susținere; sever: ciproheptadină', la: 'serotoninergic' },
      { g: 'f · La un ISRN', t: 'inhibă și NET: crește și noradrenalina', la: 'mecanism' },
      { g: 'f · La un ISRN', t: 'în plus: hipertensiune, transpirații, cefalee', la: 'ra-isrs' },
    ],
  },
  2: {
    scena: fisa('Fișa pacientului', ['bărbat cu depresie', 'inhibitor neselectiv al recaptării de monoamine', 'a luat intenționat multe comprimate', 'somnolent, confuz · tahicardie · hipotensiune', 'piele uscată · pupile dilatate · QRS lărgit']),
    ordine: ['a · ce tip de substanță a luat', 'b · mecanismul fiecărui semn (4)', 'c · atitudinea terapeutică', 'd · de ce nu e de primă linie și când se dă', 'e · reacțiile adverse la doze obișnuite, pe receptori', 'f · mirtazapina și bupropiona: mecanismul și o urmare'],
    secunde: 240, abrevieri: 'QRS ECG H1 P450',
    items: [
      { g: 'a · Tipul', t: 'antidepresiv triciclic, ex. clomipramina', la: 'caz2', elim: true },
      { g: 'b · Mecanismul', t: 'canalele rapide de Na+ cardiace blocate → QRS prelungit, bloc, aritmii', la: 'caz2-mec' },
      { g: 'b · Mecanismul', t: 'efect anticolinergic → tahicardie, tegumente uscate, midriază', la: 'caz2-mec' },
      { g: 'b · Mecanismul', t: 'efect alfa-blocant → hipotensiune, vasodilatație periferică', la: 'caz2-mec' },
      { g: 'b · Mecanismul', t: 'recaptarea noradrenalinei inhibată → tahicardie, hipertensiune tranzitorie, apoi hipotensiune', la: 'caz2-mec' },
      { g: 'c · Atitudinea', t: 'monitorizare cardiacă continuă', la: 'caz2' },
      { g: 'c · Atitudinea', t: 'susținerea funcțiilor vitale (ventilație mecanică)', la: 'caz2' },
      { g: 'c · Atitudinea', t: 'bicarbonat de sodiu: previne aritmiile', la: 'adt-grav' },
      { g: 'd · Locul în terapie', t: 'nu e de primă linie: reacții adverse severe', la: 'adt-ind' },
      { g: 'd · Locul în terapie', t: 'cele 3 C: convulsii, comă, cardiotoxicitate', la: 'adt-grav' },
      { g: 'd · Locul în terapie', t: 'se dă când pacientul nu răspunde la alte antidepresive', la: 'adt-ind' },
      { g: 'e · Pe receptori', t: 'H1 → sedare · muscarinici → efecte atropinice · alfa-1 → hipotensiune ortostatică', la: 'adt-ra' },
      { g: 'f · Mirtazapina', t: 'blochează alfa-2 presinaptic → mai multă noradrenalină și serotonină eliberate; sedare, creștere în greutate', la: 'atipice-a' },
      { g: 'f · Bupropiona', t: 'inhibă recaptarea noradrenalinei și dopaminei; renunțarea la fumat, prag convulsivant scăzut', la: 'atipice-b' },
    ],
  },
  3: {
    scena: fisa('Fișa pacientului', ['pacientă cu anxietate', 'primește diazepam', 'ruda ei ia de ani de zile fenobarbital, pentru somn']),
    ordine: ['a · ce tip de substanță e diazepamul', 'b · efectele clasei', 'c · mecanismul, în 4 pași', 'd · antidotul și tipul lui', 'e · ce ia ruda, pe ce situs', 'f · prin ce diferă cele două clase (minimum 3)'],
    secunde: 240, abrevieri: 'GABA OSPE',
    items: [
      { g: 'a · Tipul', t: 'benzodiazepină: efector alosteric care potențează transmisia GABA-ergică', la: 'alosteric', elim: true },
      { g: 'b · Efectele', t: 'anxiolitic, hipnotic, anticonvulsivant (sedativ la doze mici)', la: 'bzd-efecte' },
      { g: 'c · Mecanismul', t: 'se leagă de situsul benzodiazepinic al receptorului GABA-A', la: 'gaba-a' },
      { g: 'c · Mecanismul', t: 'potențează efectul GABA: canalul de Cl− deschis', la: 'gaba-a' },
      { g: 'c · Mecanismul', t: 'influx de Cl− → hiperpolarizare', la: 'gaba-a' },
      { g: 'c · Mecanismul', t: 'potențial postsinaptic inhibitor → inhibiție, deprimare centrală', la: 'gaba-a' },
      { g: 'd · Antidotul', t: 'flumazenilul', la: 'alosteric' },
      { g: 'd · Antidotul', t: 'antagonist al benzodiazepinelor, pe situsul benzodiazepinic', la: 'alosteric' },
      { g: 'e · Ruda', t: 'barbituric (hipnotic și sedativ)', la: 'sh-clase' },
      { g: 'e · Ruda', t: 'se leagă de situsul barbituric și potențează transmisia GABA-ergică', la: 'alosteric' },
      { g: 'f · Diferențe', t: 'barbituricele nu au efect anxiolitic', la: 'bzd-barb' },
      { g: 'f · Diferențe', t: 'curba barbituricelor merge până la deprimare medulară și comă: indice terapeutic diferit', la: 'bzd-barb' },
      { g: 'f · Diferențe', t: 'antidotul: flumazenilul e al benzodiazepinelor', la: 'bzd-barb' },
      { g: 'f · Diferențe', t: 'efectul inductor enzimatic și toleranța (fenobarbitalul: autoinducție)', la: 'bzd-barb', presupus: true },
      { g: 'f · Diferențe', t: 'riscul de dependență și de sindrom de abstinență', la: 'bzd-barb' },
    ],
  },
  4: {
    scena: fisa('Fișa pacientului', ['bărbat, 60 de ani, găsit inconștient', 'cutie goală: lorazepam', 'screening toxicologic: benzodiazepine', 'o rudă, anul trecut, cu diazepam: și-a revenit mult mai greu']),
    ordine: ['a · simptomele intoxicației', 'b · mecanismul', 'c · atitudinea terapeutică și tipul antidotului', 'd · de ce ruda cu diazepam și-a revenit mai greu', 'e · treptele deprimării SNC, în ordine'],
    secunde: 240, abrevieri: 'SNC GABA T½',
    items: [
      { g: 'a · Simptomele', t: 'deprimarea SNC: sedare, somn, pierderea conștienței, comă', la: 'caz3-r' },
      { g: 'b · Mecanismul', t: 'benzodiazepina potențează transmisia GABA-ergică pe GABA-A (situsul benzodiazepinic)', la: 'caz3-r' },
      { g: 'b · Mecanismul', t: 'canalele de Cl− deschise → inhibiție, deprimare centrală', la: 'caz3-r' },
      { g: 'c · Atitudinea', t: 'flumazenil, medicația antidot', la: 'caz3-r', elim: true },
      { g: 'c · Atitudinea', t: 'antagonist al benzodiazepinelor, pe situsul benzodiazepinic', la: 'caz3-r' },
      { g: 'c · Atitudinea', t: 'spălătură gastrică (în cazul din LP: făcută, deși tardivă)', la: 'caz3-r' },
      { g: 'c · Atitudinea', t: 'susținerea funcțiilor vitale', la: 'caz3-r', presupus: true },
      { g: 'd · Durata', t: 'depinde de benzodiazepină: timpul de înjumătățire', la: 'fc-tabel' },
      { g: 'd · Durata', t: 'diazepamul: metabolit activ (nordiazepam), timp de înjumătățire prelungit', la: 'fc' },
      { g: 'd · Durata', t: 'lorazepamul: glucuronoconjugat direct, fără metabolit activ, timp de înjumătățire mai scurt', la: 'fc' },
      { g: 'e · Treptele', t: 'anxiolitic → sedativ → hipnotic (fereastra terapeutică)', la: 'fereastra' },
      { g: 'e · Treptele', t: 'apoi pierderea conștienței → anestezie → comă → deces', la: 'fereastra' },
      { g: 'e · Treptele', t: 'valabile dacă benzodiazepina e singurul medicament implicat', la: 'fereastra' },
    ],
  },
};

// ---------- forma cerută de motorul comun (tools/GHID_motor_nivele.md) ----------
export const DECK = { id: 'farma-lp04', materie: 'farma', materieNume: 'Farmacologie', modul: 2, scurt: 'LP 4', titlu: 'LP 4 · Antidepresive, anxiolitice și sedato-hipnotice', final: FINAL };

const LT = [['isrs-isrn', 'ISRS și ISRN', 15], ['triciclice-atipice', 'Triciclicele și atipicele', 14], ['gaba-benzodiazepine', 'GABA, benzodiazepinele și barbituricele', 12], ['intoxicatia-benzodiazepine', 'Intoxicația cu benzodiazepine', 9]];
export const NIVELE = LT.map(([id, titlu, minute], k) => {
  const slides = SL.filter((s) => s.lvl === k + 1); const st = ST[k + 1]; const ids = new Set(slides.map((s) => s.id));
  st.items.forEach((it) => { if (!ids.has(it.la)) throw new Error(`stația ${k + 1}: „${it.la}” nu e slide al nivelului`); });
  return { id, titlu, minute, slides, statie: { ...st, presupus: PRES } };
});
