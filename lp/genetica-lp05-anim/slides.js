// Conținutul slide-urilor Genetică LP 5 (Modulul 2): tehnicile de diagnostic molecular.
// Sursa principală: caietul „Genetică medicală pentru studenți – lucrări practice” (Csép et al., 2021) pag. 52–58 (colegii: „tehnicile din caiet”).
// Completat cu cartea 1 (Pașcanu, Csép, Mureșan), cap. „Principiile și metodele analizei moleculare”, pag. 130–144.
// Tematica oficială pentru LP 5 n-a apărut încă: capitolul e PRESUPUS după ordinea din caiet.
// Slide-urile 3–4 = cum arată testul; 5–10 = baza pentru testul-surpriză; 11–21 = tot LP-ul, pentru oral; 22 = exercițiile; 23 = recapitulare.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['ADN', 'acidul dezoxiribonucleic'], ['ARN', 'acidul ribonucleic'], ['ARNm', 'ARN mesager'],
  ['ADNdc', 'ADN dublu catenar'], ['ADNmc', 'ADN monocatenar'], ['ADNc', 'ADN complementar (copiat după ARN)'],
  ['PCR', 'reacția de polimerizare în lanț (EN: polymerase chain reaction)'], ['RFLP', 'polimorfismul lungimii fragmentelor de restricție (EN: restriction fragment length polymorphism)'],
  ['PCR-RFLP', 'PCR urmat de tăiere cu enzime de restricție'], ['ARMS', 'sistemul de mutații refractare la amplificare (EN: amplification refractory mutation system)'], ['ARMS-PCR', 'PCR cu amplificare refractară (detectează mutații)'], ['ARM-PCR', 'varianta din grilă pentru ARMS-PCR'],
  ['QF-PCR', 'PCR cantitativă fluorescentă'], ['RT-PCR', 'PCR de revers transcriere (pornește de la ARN)'], ['LCR', 'reacția de ligare în lanț'],
  ['ASO', 'sonde oligonucleotidice specifice alelelor (EN: allele specific oligonucleotide)'], ['SSCP', 'analiza conformației monocatenelor de ADN'], ['SSC', 'analiza conformației monocatenelor (EN: single stranded conformational analysis)'],
  ['VNTR', 'număr variabil de repetiții în tandem (minisateliți)'], ['SNP', 'polimorfism al unui singur nucleotid (EN: single nucleotide polymorphism)'], ['EST', 'secvențe exprimate marcate (EN: expressed sequence tags)'], ['CpG', 'citozină urmată de guanină (insule care marchează genele)'],
  ['HLA-B27', 'antigenul HLA B27'], ['HLA', 'antigene leucocitare umane'],
  ['EDTA', 'acidul etilendiaminotetraacetic (anticoagulantul din eprubetă)'], ['UV', 'ultraviolet'], ['nm', 'nanometri'], ['A260', 'absorbția la 260 nm'], ['A280', 'absorbția la 280 nm'],
  ['dNTP', 'dezoxiribonucleotide (dATP, dTTP, dCTP, dGTP)'], ['ddNTP', 'didezoxiribonucleotide: opresc alungirea catenei'], ['dATP', 'dezoxiadenozin-trifosfat'], ['dTTP', 'dezoxitimidin-trifosfat'], ['dCTP', 'dezoxicitidin-trifosfat'], ['dGTP', 'dezoxiguanozin-trifosfat'],
  ['ddATP', 'didezoxiadenozin-trifosfat'], ['ddTTP', 'didezoxitimidin-trifosfat'], ['ddCTP', 'didezoxicitidin-trifosfat'], ['ddGTP', 'didezoxiguanozin-trifosfat'], ['ddA', 'ddATP încorporat'], ['ddT', 'ddTTP încorporat'], ['ddG', 'ddGTP încorporat'], ['ddC', 'ddCTP încorporat'],
  ['OH', 'gruparea hidroxil'], ['Mg²⁺', 'ionul de magneziu'], ['Taq', 'ADN polimeraza din Thermus aquaticus'], ['ER', 'enzime de restricție'], ['FR', 'fragmente de restricție'], ['EcoRI', 'enzima de restricție din E. coli'], ['GAATTC', 'situsul de restricție recunoscut de EcoRI'],
  ['pb', 'perechi de baze'], ['bp', 'perechi de baze (EN: base pairs)'], ['kb', 'kilobaze (1000 de baze)'], ['Kb', 'kilobaze'], ['Mb', 'megabaze'], ['cM', 'centimorgan'], ['M', 'Morgan (distanța genetică) / markerul de greutate moleculară pe gel'],
  ['lod', 'logaritmul raportului de probabilități (EN: logarithm of the odds)'], ['ng', 'nanograme'], ['µl', 'microlitri'], ['ul', 'microlitri'],
  ['FISH', 'hibridizarea fluorescentă in situ'], ['AA', 'homozigot normal (două alele A)'], ['AG', 'heterozigot (o alelă A, una G)'], ['GG', 'homozigot pentru varianta G'], ['A', 'alela normală (în exercițiu)'], ['G', 'alela variantă (în exercițiu)'], ['N', 'reacția pentru secvența normală'],
  ['V1', 'varianta 1 a testului'], ['V2', 'varianta 2 a testului'], ['A–D', 'variantele de răspuns ale grilei'], ['EN', 'termenul în engleză'], ['ex.', 'de exemplu'], ['pag.', 'pagina'], ['cap.', 'capitolul'], ['vs.', 'față de (versus)'], ['min', 'minute'],
];
export const TERMS = [
  ['amplicon', 'ampliconi', 'copiile obținute prin PCR dintr-o secvență'],
  ['primer', 'primeri (amorse)', 'bucăți scurte de ADN de la care polimeraza începe sinteza'],
  ['amors', 'amorse', 'primeri: bucăți scurte de ADN de la care pornește sinteza'],
  ['termorezistent', 'polimerază termorezistentă', 'nu se distruge la 95 °C'],
  ['denatur', 'denaturare', 'cele două catene ale ADN se separă (se rup legăturile de hidrogen)'],
  ['hibridiz', 'hibridizare', 'o monocatenă se leagă de secvența ei complementară'],
  ['annealing', 'annealing', 'hibridizarea primerilor (EN)'],
  ['termociclor', 'termociclor', 'aparatul care schimbă automat temperaturile ciclurilor PCR'],
  ['electrofore', 'electroforeză', 'separarea moleculelor în câmp electric, după mărime'],
  ['agaroz', 'gel de agaroză', 'gelul prin care migrează fragmentele de ADN'],
  ['endonucleaz', 'endonucleaze', 'enzime care taie ADN-ul în interiorul moleculei'],
  ['genotip', 'genotip', 'ce alele are o persoană la un locus'],
  ['heterozigot', 'heterozigot', 'două alele diferite la același locus'],
  ['homozigot', 'homozigot', 'două alele identice la același locus'],
  ['fluorocrom', 'fluorocromi', 'substanțe care emit lumină (fluorescență)'],
  ['fluorofor', 'fluorofori', 'substanțe care emit lumină (fluorescență)'],
  ['cuantific', 'cuantificare', 'măsurarea cantității'],
  ['autoradiograf', 'autoradiografie', 'imaginea pe film dată de sondele radioactive'],
  ['polimorfism', 'polimorfism ADN', 'diferențe normale de secvență între oameni'],
  ['linkage', 'linkage (înlănțuire)', 'gene apropiate pe cromozom care se transmit împreună'],
  ['cosegreg', 'cosegregare', 'boala și markerul se transmit împreună în familie'],
  ['fingerprint', 'amprenta ADN (fingerprint)', 'model de benzi unic pentru fiecare om'],
  ['presimptomatic', 'diagnostic presimptomatic', 'înainte să apară boala'],
  ['preimplantator', 'testare preimplantatorie', 'pe embrion, înainte de implantare (fertilizare in vitro)'],
  ['acondroplazi', 'acondroplazie', 'boală genetică a creșterii oaselor (nanism)'],
  ['fibroză chistic', 'fibroză chistică', 'boală genetică cu secreții groase (plămân, pancreas)'],
];

const SURSA = ['caietul (Csép, 2021) pag. 52–58', 'cartea 1 (Pașcanu) pag. 130–144'];

export const SLIDES = [
  // ---------------- COPERTA + HARTA ----------------
  {
    deckName: 'Genetică · LP 5 · Tehnici de diagnostic molecular',
    scene: 'cover5', anim: false, spec: 'Static: trei panouri (tub cu sânge pe EDTA → tub cu ADN; gel cu markerul și genotipurile AA, AG, GG; cromatograma unei secvențe) și banda cu tehnicile (din caiet albastru, din cartea 1 verde).',
    kick: 'Genetică · LP 5 · Modulul 2', title: 'De la o picătură de sânge la secvența genei',
    hud: SURSA,
    points: [
      { h: 'Extracția și controlul', d: ['din ce probe, cum se păstrează, cât de pur e ADN-ul'] },
      { h: 'PCR și variantele lui', d: ['multiplex, PCR-RFLP, ARMS-PCR, real-time; citirea gelului'] },
      { h: 'Secvențierea Sanger', d: ['ordinea nucleotidelor, cu ddNTP'] },
      { h: 'Alte metode (cartea 1)', d: ['Southern, ASO, microarray, RFLP, linkage'] },
    ],
  },
  {
    scene: 'guide2', anim: false, spec: 'Static: 6 benzi cu părțile deck-ului și intervalele de slide-uri; jos, caseta cu aplicațiile practice.',
    sceneOpts: { rows: [['Așa arată testul', 'slide-urile 3–4'], ['Test-surpriză · baza', '5–10'], ['A · Probe și principii', '11–12'], ['B · PCR', '13–16'], ['C · Secvențiere și alte metode', '17–21'], ['Exerciții + recapitulare', '22–23']], hot: [0, 1], groups: [[0, 1], [2, 3, 4], [5]], apps: ['puritatea ADN\n(A260 / A280)', 'citești gelul:\ngenotipuri', 'etapele PCR\nși ale secvențierii'] },
    kick: 'Înainte să începi', title: 'Întâi testul și baza lui, apoi tot LP-ul pentru oral',
    hud: ['caietul pag. 52–58 · cartea 1 pag. 130–144'],
    points: [
      { h: 'Testul-surpriză de la LP 6', d: ['!!9 grile!! din LP 5 (acest deck)', 'slide-urile 3–4: cum arată; 5–10: baza'] },
      { h: 'Examenul final de LP (oral)', d: ['părțile A–C, cu caseta **„La oral spui așa”**'] },
      { h: 'Exercițiile din caiet', d: ['rezolvate pe slide-ul 22: puritate, alegerea tehnicii, citirea gelului'] },
    ],
    xtra: 'Tematica oficială are deocamdată doar LP 1–2. Pentru LP 5 am mers pe ordinea din caiet (capitolul de după anomaliile structurale) și pe ce au spus colegii: „tehnicile le-am învățat din caiet”. Din cartea 1 am pus doar ideile mari. Dacă la LP 5 se face altceva, deck-ul se corectează.',
  },

  // ---------------- AȘA ARATĂ TESTUL ----------------
  {
    scene: 'testFmt', anim: false, spec: 'Static: foaia testului, ceasul, exercițiul 3 din caiet (pag. 56) cu variantele A–D, una marcată corect; pe punctul 3 apare banda roșie.',
    sceneOpts: { qn: 3, q: 'Folosește enzime de restricție și electroforeză în gel:', opts: ['PCR-RFLP', 'ARM-PCR', 'Multiplex PCR', 'Secvențiere'], ok: [0], foot: '1, 2 sau 3 variante corecte · totul sau nimic' },
    kick: 'Așa arată testul', title: '9 grile în 10 minute, din LP-ul de azi',
    hud: ['exercițiile din caiet, pag. 55–57'],
    points: [
      { h: 'Formatul', d: ['foaie tipărită: **9 întrebări**, variante A–D; ~10 minute; V1 și V2'] },
      { h: 'Câte variante sunt corecte', d: ['de obicei 1–2, uneori 3', 'aici doar A: !!dintre variante, doar PCR-RFLP folosește enzime de restricție!!; secvențierea folosește electroforeză capilară'] },
      { h: 'Totul sau nimic (după colegi)', d: ['punctul se ia doar dacă bifezi !!exact variantele corecte!!'] },
      { h: 'De unde vin întrebările', d: ['exercițiile din caiet (slide-ul 22) și ideile din cartea 1'] },
    ],
  },
  {
    scene: 'recap5', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Așa arată testul · capcanele', title: 'Unde se greșește la grilele de LP 5',
    table: {
      head: ['Nu confunda', 'Diferența'],
      rows: [
        ['puritatea ADN vs. ARN', 'A260/A280: ADN !!1,8!!, ARN 2'],
        ['Multiplex vs. ARMS', 'multiplex = mai multe secvențe într-o singură reacție; ARMS = !!2 reacții!! (normală + modificată)'],
        ['cine folosește enzime de restricție', 'PCR-RFLP (și Southern, RFLP din cartea 1); nu ARMS, nu multiplex'],
        ['cine cuantifică', '!!real-time PCR!!: metoda standard pentru cuantificarea acizilor nucleici'],
        ['păstrarea', 'frigider sub 3 zile; −80 °C nelimitat'],
        ['Sanger', 'ddNTP marcate fluorescent opresc catena; separare prin electroforeză capilară'],
        ['primerii', 'complementari cu capătul 3′; caietul: ~20 pb, cartea 1: 15–25 pb'],
      ],
    },
  },

  // ---------------- TEST-SURPRIZĂ · BAZA ----------------
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Probe pentru ADN', ['sânge venos (de obicei pe EDTA)', 'culturi celulare', 'celule bucale, salivă', 'țesut proaspăt sau în parafină', 'lichid amniotic']], ['Extracția și păstrarea', ['manual, cu kituri (coloane)', 'clasic: fenol-cloroform', 'extractoare automate', 'ARN: tot din sânge pe EDTA (sau țesut, exudat nazofaringian)', 'frigider: sub 3 zile', '−80 °C: nelimitat']]], map: [[0, [0, 1, 2, 3, 4]], [1, [0, 1, 2, 3]], [1, [4, 5]]] },
    spec: 'Static: două coloane, probele pentru ADN și metodele de extracție + păstrarea; se aprind rândurile punctului.',
    kick: 'Test-surpriză · baza 1 din 6', title: 'ADN-ul se scoate din aproape orice probă, cel mai des din sânge pe EDTA',
    hud: ['caietul pag. 52'],
    points: [
      { h: 'Din ce probe', d: ['ADN: !!sânge venos pe EDTA!!, culturi celulare, celule bucale, salivă, țesut proaspăt sau în parafină, lichid amniotic'] },
      { h: 'Cum se extrage', d: ['manual cu kituri (coloane), clasic cu fenol-cloroform, sau automat', 'ARN: de obicei din sânge pe EDTA'] },
      { h: 'Cum se păstrează', d: ['la frigider !!sub 3 zile!!, la −80 °C nelimitat', 'calitatea depinde de probă: se recomandă produse proaspete'] },
    ],
  },
  {
    scene: 'spectro', anim: false, sceneOpts: {},
    spec: 'Static: cuva cu fasciculele UV la 260 și 280 nm (linii punctate care curg), scala raportului A260/A280 cu ADN la 1,8 și ARN la 2, jos caseta fluorometrului.',
    kick: 'Test-surpriză · baza 2 din 6', title: 'Puritatea se citește din raportul A260 / A280',
    hud: ['caietul pag. 52'],
    points: [
      { h: 'Spectrofotometrul (cel mai folosit)', d: ['măsoară absorbția UV la !!260 și 280 nm!!'] },
      { h: 'Puritatea', d: ['raportul A260/A280: !!ADN = 1,8, ARN = 2!!'] },
      { h: 'Fluorometrul', d: ['măsoară semnalul fluorescent al fluoroforilor legați de acizii nucleici'] },
    ],
  },
  {
    scene: 'pcrAnim', anim: true, beatDur: 6,
    spec: 'Punctul 1: ADN dublu catenar (catena de sus albastră 5′→3′, cea de jos roz); eticheta 95 °C; catenele se îndepărtează vertical (denaturare). Punctul 2: eticheta 50–60 °C; primerii galbeni coboară și se leagă la capătul 3′ al fiecărei monocatene (dreapta sus, stânga jos). Punctul 3: eticheta 72 °C; o elipsă mov (Taq) alunecă de la primer spre capătul opus și lasă în urmă catena nouă mov. Punctul 4: catenele se estompează; jos apar 1 → 8 duplexuri (2ⁿ) și „30–40 de cicluri”.',
    kick: 'Test-surpriză · baza 3 din 6', title: 'PCR: trei temperaturi, repetate, și secvența se dublează la fiecare ciclu',
    hud: ['caietul pag. 53 · cartea 1 pag. 131–133'],
    points: [
      { h: 'Denaturarea', d: ['ADN dublu catenar → două monocatene (cartea 1: !!95 °C!!)'] },
      { h: 'Hibridizarea primerilor (annealing)', d: ['primerii se leagă de capătul 3′ al monocatenelor (50–60 °C)'] },
      { h: 'Extensia', d: ['ADN polimeraza termorezistentă (Taq) adaugă nucleotide (72 °C)'] },
      { h: 'Amplificarea', d: ['în medie !!30–40 de cicluri!!, în termociclor; copiile se dublează la fiecare ciclu'] },
    ],
    say: 'PCR este o reacție de amplificare selectivă a unei secvențe de ADN prin cicluri repetate de denaturare, hibridizarea primerilor și extensie cu ADN polimerază termorezistentă.',
  },
  {
    scene: 'cards', anim: false,
    sceneOpts: { cards: [['Multiplex PCR', ['mai multe secvențe deodată', 'mai multe perechi de primeri', 'o singură reacție PCR']], ['PCR-RFLP', ['PCR, apoi ampliconii tăiați', 'cu enzime de restricție', 'fragmentele: electroforeză']], ['ARMS-PCR', ['detectează mutații', '2 reacții PCR:', 'secvența normală + cea modificată']], ['Real-Time PCR', ['genotipare + cuantificare', 'ampliconii văzuți în timp real (fluorocromi)', 'metoda standard de cuantificare']]], map: [[0], [1], [2], [3]] },
    spec: 'Static: patru carduri cu variantele PCR din caiet; se aprinde cardul punctului.',
    kick: 'Test-surpriză · baza 4 din 6', title: 'Patru variante de PCR, patru întrebări diferite',
    hud: ['caietul pag. 54'],
    points: [
      { h: 'Multiplex PCR', d: ['amplifică simultan mai multe secvențe, cu mai multe perechi de primeri, într-o !!singură reacție!!'] },
      { h: 'PCR-RFLP', d: ['ampliconii sunt tăiați cu !!enzime de restricție!! (endonucleaze bacteriene) → fragmente de lungimi diferite, separate prin electroforeză'] },
      { h: 'ARMS-PCR', d: ['detectează mutații: !!2 reacții PCR!!, una pentru secvența normală, una pentru cea modificată'] },
      { h: 'Real-Time PCR', d: ['genotipare și !!cuantificare!!: vezi ampliconii în timp real cu fluorocromi', 'metoda standard de cuantificare (infecții virale, bacteriene, cancere)'] },
    ],
  },
  {
    scene: 'sanger', anim: false, sceneOpts: { map: [[0], [1], [2]] },
    spec: 'Static: sus matrița (roz) cu primerul (galben); dedesubt 7 fragmente mov de lungimi crescătoare, fiecare terminat cu un ddNTP colorat (G, A, T, C…); dreapta, capilarul în care se citesc bazele de la cel mai scurt fragment.',
    kick: 'Test-surpriză · baza 5 din 6', title: 'Secvențierea Sanger: ddNTP oprește catena, lungimea îți spune baza',
    hud: ['caietul pag. 54–55'],
    points: [
      { h: 'Ce face', d: ['stabilește !!ordinea nucleotidelor!! dintr-o moleculă de ADN; metoda enzimatică (Sanger)'] },
      { h: 'Trucul', d: ['amestec de dNTP + !!ddNTP marcate fluorescent!!: când intră un ddNTP, polimeraza nu mai adaugă nimic → fragmente de lungimi diferite, cu ddNTP la capătul 3′'] },
      { h: 'Citirea', d: ['fragmentele se separă prin !!electroforeză capilară!!; secvența o stabilesc softuri speciale'] },
    ],
  },
  {
    scene: 'gel', anim: false,
    sceneOpts: { title: 'PCR-RFLP · alela A = 500 pb, alela G = 200 pb', lanes: [[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000], [500], [500, 200], [200], [500, 200]], labels: ['M', 'AA', 'AG', 'GG', 'AG'], bp: [200, 500, 1000], map: [[0], [1], [2], [3]], foot: 'fragmentele mici migrează cel mai departe' },
    spec: 'Static: gel cu markerul de 100 pb (M) și 4 probe: o bandă la 500 pb (AA), două benzi 500 + 200 (AG), o bandă la 200 (GG), încă un AG; se încadrează coloana punctului.',
    kick: 'Test-surpriză · baza 6 din 6', title: 'Pe gel numeri benzile: una sau două îți spun genotipul',
    hud: ['caietul pag. 53, 57 (exercițiul 7)'],
    points: [
      { h: 'Markerul (M)', d: ['benzi de mărime cunoscută (aici din 100 în 100 pb); fragmentele mici migrează mai departe, spre !!anod!!', 'gel de agaroză; benzile se văd în UV, după colorare (bromură de etidiu sau substanțe necancerigene)'] },
      { h: 'Homozigot AA', d: ['o singură bandă, la mărimea alelei normale (500 pb)'] },
      { h: 'Heterozigot AG', d: ['!!două benzi!!: 500 și 200 pb'] },
      { h: 'Homozigot GG', d: ['o singură bandă, la mărimea alelei variante (200 pb)'] },
    ],
  },

  // ---------------- A · PROBE ȘI PRINCIPII ----------------
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['La ce folosesc', ['boli genetice moștenite sau dobândite', 'screening neonatal', 'diagnostic', 'purtători sănătoși de mutații', 'diagnostic prenatal', 'testare preimplantatorie', 'diagnostic presimptomatic', 'medicină legală']], ['Cartea 1: scopul', ['patologia la nivel molecular', 'diagnosticul bolilor ereditare', 'diagnosticul bolilor infecțioase', 'structura și funcția genomului']]], map: [[0, [0, 1, 2, 3]], [0, [4, 5, 6, 7]], [1, [0, 1, 2, 3]]] },
    spec: 'Static: două coloane, aplicațiile din caiet și scopurile din cartea 1; se aprind rândurile punctului.',
    kick: 'A · La ce folosesc', title: 'Testele moleculare: de la nou-născut până la medicina legală',
    hud: ['caietul pag. 52 · cartea 1 pag. 130'],
    points: [
      { h: 'Ce investighează', d: ['boli genetice !!moștenite sau dobândite!!'] },
      { h: 'Unde se folosesc', d: ['screening neonatal, diagnostic, purtători sănătoși de mutație, diagnostic prenatal, testare preimplantatorie, !!diagnostic presimptomatic!!, medicină legală'] },
      { h: 'Cartea 1', d: ['identifică patologia la nivel molecular, diagnosticul bolilor ereditare și infecțioase, cunoașterea genomului'] },
    ],
    say: 'Tehnicile de diagnostic molecular permit investigarea bolilor genetice moștenite sau dobândite: screening neonatal, diagnostic, depistarea purtătorilor, diagnostic prenatal, preimplantator, presimptomatic și medicină legală.',
  },
  {
    scene: 'cards', anim: false,
    sceneOpts: { cards: [['Denaturarea', ['ADNdc → 2 monocatene', 'se rup legăturile de hidrogen', 'mediu alcalin sau temperatură']], ['Hibridizarea', ['proces invers: catene complementare', 'se reunesc, oricare le-ar fi originea', 'sonde = monocatene marcate']], ['Enzimele de restricție', ['taie la situsuri de 4–8 pb', 'ex. EcoRI: GAATTC', 'endonucleaze bacteriene']], ['Amplificarea', ['multe copii din una singură', 'in vivo: clonare în bacterii', 'in vitro: PCR (rar LCR)']]], map: [[0], [1], [2], [3]] },
    spec: 'Static: patru carduri cu mecanismele de bază din cartea 1; se aprinde cardul punctului.',
    kick: 'A · Principiile (cartea 1)', title: 'Patru mecanisme stau la baza tuturor tehnicilor',
    hud: ['cartea 1 pag. 130–131'],
    points: [
      { h: 'Denaturarea', d: ['ADN dublu catenar → monocatene prin ruperea !!legăturilor de hidrogen!! (mediu alcalin sau temperatură)'] },
      { h: 'Hibridizarea', d: ['monocatenele complementare se reasociază, indiferent de origine', 'monocatenele marcate (izotopi, fluorocromi) folosite ca să cauți o secvență = !!sonde (probe)!!'] },
      { h: 'Enzimele de restricție', d: ['endonucleaze bacteriene care taie la situsuri de restricție de 4–8 pb (ex. EcoRI: GAATTC) → fragmente de restricție'] },
      { h: 'Amplificarea', d: ['multe copii dintr-o moleculă: in vivo prin clonare în bacterii, !!in vitro prin PCR!!'] },
    ],
  },

  // ---------------- B · PCR ----------------
  {
    scene: 'tube', anim: false, sceneOpts: { map: [[0], [1], [2], [3, 4]] },
    spec: 'Static: tubul de PCR cu matrița (dublu catenară), primerii galbeni, Taq (elipsă mov), nucleotidele colorate; dreapta, cele 5 componente; se aprinde componenta punctului.',
    kick: 'B · PCR: ce pui în tub', title: 'Matrița, primerii, Taq și nucleotidele: fără una, nu merge',
    hud: ['caietul pag. 53 · cartea 1 pag. 131'],
    points: [
      { h: 'Matrița de ADN', d: ['ADN dublu catenar sau ADNc'] },
      { h: 'Primerii (amorsele)', d: ['oligonucleotide de ~20 pb (cartea 1: 15–25 pb), complementare cu !!capătul 3′!! al secvenței de interes; sens și antisens'] },
      { h: 'ADN polimeraza termorezistentă', d: ['!!Taq polimeraza!!, din bacteria termofilă Thermus aquaticus; adaugă nucleotide pe baza complementarității'] },
      { h: 'Nucleotidele și restul', d: ['dNTP; soluție tampon, Mg²⁺, apă ultrapură (fără nucleaze)'] },
    ],
  },
  {
    scene: 'pcrAnim', anim: true, beatDur: 6,
    spec: 'Aceeași animație ca la baza 3: denaturare (catenele se depărtează), primerii se leagă la capetele 3′, Taq extinde catenele noi, apoi 1 → 8 copii. Aici punctele adaugă reacția completă, vizualizarea și avantajele.',
    kick: 'B · PCR: reacția', title: 'Denaturare inițială, 30–40 de cicluri, extensie finală',
    hud: ['caietul pag. 53 · cartea 1 pag. 133'],
    points: [
      { h: 'Denaturarea', d: ['după o denaturare inițială, fiecare ciclu începe cu separarea ADNdc în ADNmc (95 °C)'] },
      { h: 'Hibridizarea', d: ['primerii aflați în exces se leagă de regiunea complementară (50–60 °C)'] },
      { h: 'Extensia', d: ['Taq adaugă nucleotide (72 °C) → molecule de ADN dublu catenar', 'la final, !!extensia finală!! termină toate catenele începute'] },
      { h: 'Ce iese', d: ['ampliconi: separați prin electroforeză în gel de agaroză și văzuți în UV', 'cartea 1: sensibilă, specifică, rapidă; dar trebuie să cunoști secvența (pentru primeri) și pot apărea !!fals pozitive!!'] },
    ],
    say: 'Reacția PCR are o denaturare inițială, apoi 30–40 de cicluri de denaturare, hibridizarea primerilor și extensie, și o extensie finală; produsul se numește amplicon.',
  },
  {
    scene: 'cards', anim: false,
    sceneOpts: { cards: [['Pe PCR se sprijină', ['secvențierea', 'analiza de fragmente', 'real-time PCR', 'genotiparea: RFLP-PCR, ARMS-PCR']], ['Alte variante', ['digital PCR', 'PCR de revers transcriere', 'QF-PCR']], ['Unde se folosesc', ['cercetare', 'diagnostic prenatal și postnatal', 'boli monogenice, infecții, cancere', 'monitorizarea tratamentului în cancer', 'medicină legală']]], map: [[0], [1], [2]] },
    spec: 'Static: trei carduri (ce tehnici pornesc din PCR, alte variante, aplicații); se aprinde cardul punctului.',
    kick: 'B · PCR: variante și aplicații', title: 'Aproape orice test molecular începe cu un PCR',
    hud: ['caietul pag. 53–54'],
    points: [
      { h: 'Ce se sprijină pe PCR', d: ['secvențierea, analiza de fragmente, !!real-time PCR!!, genotiparea (RFLP-PCR, ARMS-PCR)'] },
      { h: 'Alte variante', d: ['digital PCR, PCR de revers transcriere, QF-PCR'] },
      { h: 'Aplicații', d: ['cercetare; diagnostic prenatal și postnatal, boli monogenice, infecții virale și bacteriene, cancere', '!!monitorizarea răspunsului la tratament!! în cancere; medicină legală'] },
    ],
  },
  {
    scene: 'gel', anim: false,
    sceneOpts: { title: 'ARMS-PCR · câte 2 reacții pe pacient: N (normală) și V (variantă)', lanes: [[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000], [400], [], [400], [400], [], [400]], labels: ['M', '1 · N', '1 · V', '2 · N', '2 · V', '3 · N', '3 · V'], bp: [200, 400, 1000], map: [[1, 2], [3, 4], [5, 6]], foot: 'banda apare doar în reacția a cărei alelă o are pacientul' },
    spec: 'Static: gel ARMS cu markerul și 3 pacienți × 2 reacții (N, V): pacientul 1 bandă doar în N (AA), pacientul 2 bandă în ambele (AG), pacientul 3 bandă doar în V (GG); M = markerul; se încadrează perechea punctului.',
    kick: 'B · Citești un gel ARMS', title: 'La ARMS fiecare pacient are două coloane: unde apare banda?',
    hud: ['caietul pag. 54, 57 (exercițiul 8)'],
    points: [
      { h: 'Banda doar în N', d: ['amplifică doar secvența normală → !!homozigot normal (AA)!!'] },
      { h: 'Banda în N și în V', d: ['ambele alele → !!heterozigot (AG)!!'] },
      { h: 'Banda doar în V', d: ['doar varianta → homozigot pentru variantă (GG)'] },
    ],
    xtra: 'La PCR-RFLP genotipul îl dau numărul și mărimea benzilor în aceeași coloană (slide-ul 10); la ARMS îl dă coloana (reacția) în care apare banda. Mărimile benzilor din desen sunt doar exemplu.',
  },

  // ---------------- C · SECVENȚIERE ȘI ALTE METODE ----------------
  {
    scene: 'steps', anim: false,
    sceneOpts: { title: 'Etapele secvențierii (caietul)', steps: ['extracția ADN din produsul biologic', 'amplificarea secvenței de interes prin PCR (ampliconul verificat pe gel de agaroză, apoi purificat)', 'reacția PCR pentru secvențiere: produși marcați fluorescent', 'purificarea produșilor de amplificare', 'electroforeză capilară a produșilor monocatenari fluorescenți', 'stabilirea secvenței cu softuri speciale'], map: [[0, 1], [2, 3], [4, 5]] },
    spec: 'Static: cei 6 pași ai secvențierii din caiet, numerotați, cu săgeți; se aprind pașii punctului.',
    kick: 'C · Secvențierea: etapele', title: 'Șase pași, de la probă la secvența citită pe calculator',
    hud: ['caietul pag. 55 · cartea 1 pag. 141–143'],
    points: [
      { h: 'Pregătirea', d: ['extracția ADN, apoi !!amplificarea prin PCR!! a secvenței de interes; ampliconul se verifică pe gel și se purifică'] },
      { h: 'Reacția de secvențiere', d: ['un PCR cu dNTP + ddNTP marcate fluorescent, ADN polimerază și primeri; apoi purificare'] },
      { h: 'Citirea', d: ['!!electroforeză capilară!! a fragmentelor monocatenare fluorescente; secvența o stabilesc softuri speciale'] },
    ],
    xtra: 'Cartea 1 descrie și varianta veche: metoda enzimatică în 4 eprubete, cu amorse marcate radioactiv, citită pe gel de la fragmentul cel mai scurt (ddNTP nu are OH în poziția 3′, deci nu se mai poate lega următorul nucleotid), și metoda chimică Maxam-Gilbert (agenți chimici care rup specific la G, G+A, C, C+T). Azi marcarea radioactivă e înlocuită cu fluorocromi.',
  },
  {
    scene: 'steps', anim: false,
    sceneOpts: { title: 'Southern blotting (cartea 1)', steps: ['ADN genomic din proba biologică', 'fragmentare cu enzime de restricție', 'electroforeză în gel de agaroză', 'denaturare alcalină', 'transfer pe membrană (nailon / nitroceluloză) prin capilaritate = „blotting”', 'hibridizare cu sonde marcate radioactiv', 'autoradiografie: benzi negre'], map: [[0, 1, 2], [3, 4], [5, 6]] },
    spec: 'Static: cei 7 pași ai Southern blotting, numerotați; se aprind pașii punctului.',
    kick: 'C · Southern blotting', title: 'Southern: tai, separi, transferi pe membrană și cauți cu o sondă',
    hud: ['cartea 1 pag. 133–135'],
    points: [
      { h: 'Scopul și primii pași', d: ['arată dacă o secvență țintă e prezentă sau absentă', 'ADN tăiat cu !!enzime de restricție!!, separat în gel de agaroză (ADN-ul negativ migrează spre anod; cu cât e mai mic, cu atât mai repede)'] },
      { h: 'Transferul', d: ['denaturare alcalină, apoi transfer pe membrană prin capilaritate (blotting)'] },
      { h: 'Detecția', d: ['hibridizare cu sonde marcate radioactiv, autoradiografie: benzi negre', 'stă la baza analizei !!RFLP!!; dezavantaje: laborioasă, radioactivă'] },
    ],
  },
  {
    scene: 'cards', anim: false,
    sceneOpts: { cards: [['ASO', ['ADN pus ca pete pe membrană (dot-blot)', 'sonde de 15–20 baze: alela normală / mutantă', 'arată homozigot sau heterozigot', 'pentru boli cu puține mutații cunoscute']], ['Microarray (chip ADN)', ['mii de gene analizate simultan', 'polimorfisme (SNP), expresia genică', 'ARNm de testat + control, marcate cu 2 fluorocromi', 'scump, greu de interpretat']]], map: [[0], [0], [1], [1]] },
    spec: 'Static: două carduri, ASO și microarray; se aprinde cardul punctului.',
    kick: 'C · ASO și microarray (cartea 1)', title: 'ASO caută o mutație cunoscută; microarray scanează mii de gene',
    hud: ['cartea 1 pag. 135–137'],
    points: [
      { h: 'ASO: cum se face', d: ['ADN-ul țintă pe membrană (dot-blot / slot-blot), denaturat; sonde oligonucleotidice marcate (15–20 baze), complementare cu alela normală și cu cea mutantă; autoradiografie'] },
      { h: 'ASO: la ce e bun', d: ['rapid, precis; arată !!purtătorul sănătos heterozigot!! la mutațiile recesive', 'doar pentru boli cu puține mutații, precis definite'] },
      { h: 'Microarray: ce face', d: ['analizează !!simultan mii de gene!!: polimorfisme (SNP) și expresia genică', 'ARNm de testat și de control, revers-transcris și marcat cu doi fluorocromi, hibridizat pe chip, citit cu laser'] },
      { h: 'Microarray: limite', d: ['puține chipuri, interpretare dificilă, mult ARNm, cost ridicat'] },
    ],
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Mutații în gene necunoscute', ['SSCP: monocatene în gel de poliacrilamidă', 'detectează 70–90% din mutații (sub 200 pb)', 'nu arată locul sau tipul mutației', 'clivarea chimică: fragmente până la 1,7 kb', 'localizează mutația, sensibilitate până la 100%']], ['RFLP și amprenta ADN', ['o diferență la fiecare 100–500 pb între oameni', 'o mutație punctiformă poate schimba un situs', 'lungimi diferite ale fragmentelor de restricție', 'VNTR: amprenta ADN, unică pentru fiecare om', 'medicină legală, analize de linkage']]], map: [[0, [0, 1, 2]], [0, [3, 4]], [1, [0, 1, 2]], [1, [3, 4]]] },
    spec: 'Static: două coloane (mutațiile în gene necunoscute; RFLP și amprenta ADN); se aprind rândurile punctului.',
    kick: 'C · Mutații necunoscute, RFLP (cartea 1)', title: 'Când nu știi mutația: SSCP; când compari oameni: RFLP și amprenta ADN',
    hud: ['cartea 1 pag. 138–139'],
    points: [
      { h: 'SSCP', d: ['monocatenele se pliază după secvență: o mutație schimbă profilul pe gel', 'simplă; prinde 70–90% din mutații sub 200 pb, dar !!nu arată locul și tipul mutației!!'] },
      { h: 'Clivarea chimică a împerecherilor greșite', d: ['fragmente lungi (până la 1,7 kb); localizează mutația și îi stabilește natura; sensibilitate până la 100%'] },
      { h: 'RFLP', d: ['la fiecare 100–500 pb există diferențe între oameni, mai ales extragenic', 'o mutație punctiformă poate desființa sau crea un situs de restricție → fragmente de lungimi diferite (evidențiate prin Southern)'] },
      { h: 'Amprenta ADN', d: ['minisateliții (VNTR) și microsateliții dau un model de benzi !!unic fiecărui individ!!: medicină legală, linkage'] },
    ],
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Linkage (diagnostic indirect)', ['gena bolii necunoscută', 'urmărești un marker care cosegregă cu boala', 'gene apropiate se transmit împreună', '1 cM = recombinare în 1% din meioze', 'lod ≥ 3 = înlănțuire; < −2 = independență']], ['Hărți, gene, ARN', ['hartă genetică: ordinea și distanța în cM', 'hartă fizică: distanța reală în kb / Mb (FISH)', 'peste 25.000 de gene ≈ 5% din genom', 'clonare funcțională / pozițională', 'ARN: RT-PCR, Northern blotting']]], map: [[0, [0, 1, 2]], [0, [3, 4]], [1, [0, 1]], [1, [2, 3, 4]]] },
    spec: 'Static: două coloane (linkage; hărți, gene, ARN); se aprind rândurile punctului.',
    kick: 'C · Linkage și cartografierea (cartea 1)', title: 'Când gena nu se cunoaște, urmărești markerul care se moștenește cu ea',
    hud: ['cartea 1 pag. 140–144'],
    points: [
      { h: 'Linkage', d: ['gena bolii nu se cunoaște: urmărești în familie un marker polimorf care !!cosegregă!! cu boala; genele apropiate se transmit împreună'] },
      { h: 'Distanța și scorul', d: ['!!1 cM = recombinare în 1% din meioze!!; neînlănțuiți: fracția 0,5', 'lod ≥ 3 = înlănțuire; sub −2 = segregare independentă'] },
      { h: 'Hărțile', d: ['genetice: distanța relativă în cM; fizice: distanța reală în kb / Mb (FISH)'] },
      { h: 'Genele și ARN-ul', d: ['peste 25.000 de gene ≈ 5% din genom; ARNm se studiază prin RT-PCR și Northern blotting'] },
    ],
    xtra: 'Cartea 1 mai dă: familii mari, cu cel puțin trei generații, și loci „informativi” (polimorfi, heterozigoți); 1 M = 100 cM, 1 cM ≈ 1.000.000 pb; HLA-B27 = risc relativ 90% de spondilită anchilozantă; clonare funcțională, pozițională și pozițional-funcțională; ARN-ul e foarte sensibil la ARN-aze. E partea cea mai teoretică; la teste au venit mai ales întrebări din caiet.',
  },

  // ---------------- EXERCIȚII + RECAPITULARE ----------------
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Ex. 1–6', ['1. puritate ADN: ~1,8', '2. 1,2 = impur → refaci extracția', '3. enzime de restricție + gel: A', '4. ARMS-PCR: C', '5. fibroza chistică: A (secvențiere)', '6. sânge coagulat: vezi caseta albastră']], ['Ex. 7–10', ['7. o bandă 500 = AA', '7. 500 + 200 = AG; doar 200 = GG', '8. ARMS: banda în N, V sau ambele', '9. recunoști tehnica după gel', '10. etapele PCR (slide-ul 14)']]], map: [[0, [0, 1]], [0, [2, 3, 4, 5]], [1, [0, 1, 2]], [1, [3, 4]]] },
    spec: 'Static: două coloane cu răspunsurile la exercițiile din caiet (pag. 55–58); se aprind răspunsurile punctului.',
    kick: 'Exercițiile din caiet', title: 'Exercițiile de la pag. 55–58, rezolvate',
    hud: ['caietul pag. 55–58'],
    points: [
      { h: 'Ex. 1–2 · puritatea', d: ['ADN-ul pur are A260/A280 ≈ !!1,8!!', 'proba de la pacientul cu acondroplazie (60 ng/µl, puritate 1,2) e impură → nu treci la testare: refaci extracția, ideal din probă proaspătă pe EDTA, și măsori din nou'] },
      { h: 'Ex. 3–5 · alegi tehnica', d: ['ex. 3: doar !!A (PCR-RFLP)!!; ex. 4: C (2 reacții PCR)', 'ex. 5, fibroza chistică (boală monogenică): A, secvențiere; nu examen citogenetic, nu cuantificare'] },
      { h: 'Ex. 7–8 · citești gelul', d: ['PCR-RFLP: 500 = AA, 500 + 200 = AG, 200 = GG', 'ARMS: bandă doar în N = AA, în ambele = AG, doar în V (variantă) = GG'] },
      { h: 'Ex. 9–10', d: ['după gel recunoști tehnica (o coloană cu 1–2 benzi = RFLP; perechi N/V = ARMS) și îi descrii etapele; etapele PCR: slide-ul 14'] },
    ],
    xtra: 'Presupus, sursa nu răspunde direct: ex. 5 (la fibroza chistică poate merge și PCR-RFLP, dacă mutația e cunoscută) și ex. 6 (caietul recomandă sânge pe EDTA; din proba coagulată ADN-ul se poate extrage greu, de obicei clasic cu fenol-cloroform sau cu kituri speciale, altfel se recoltează din nou sau se folosesc celule bucale / salivă). În practică se acceptă de obicei puritatea 1,8–2,0; caietul dă 1,8.',
  },
  {
    scene: 'recap5', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Recapitulare', title: 'Tot LP-ul pe o pagină',
    table: {
      head: ['Tema', 'Ce ții minte'],
      rows: [
        ['Probe și păstrare', 'sânge pe EDTA, celule bucale, salivă, țesut, lichid amniotic; frigider sub 3 zile, −80 °C nelimitat'],
        ['Puritatea', 'spectrofotometru, A260/A280: ADN !!1,8!!, ARN 2; sau fluorometru'],
        ['PCR', 'matriță, primeri (~20 pb, capătul 3′), Taq, dNTP; denaturare, hibridizare, extensie; 30–40 de cicluri'],
        ['Variantele PCR', 'multiplex = o reacție, multe secvențe; PCR-RFLP = enzime de restricție; ARMS = 2 reacții; real-time = cuantificare'],
        ['Gelul', 'agaroză, UV; o bandă = homozigot, două = heterozigot (RFLP); la ARMS contează coloana'],
        ['Sanger', 'ddNTP fluorescente opresc catena; electroforeză capilară; softuri'],
        ['Cartea 1', 'Southern (restricție, blotting, sonde radioactive), ASO (purtători), microarray (mii de gene), RFLP / amprenta ADN, linkage (cM, lod ≥ 3)'],
      ],
    },
  },
];

// ================= SECȚIUNEA DE RECAPITULARE (adăugată 10.12.2026) =================
// Din ea înveți singur în zilele de recap din calendar (linkul duce direct la primul ei slide).
// Start → cele 2 slide-uri de oral ale LP-ului (copiate din genetica-recap-anim) → capcanele → tot LP-ul pe o pagină.
import { ORAL, GLOS_ADD, TERMS_ADD } from './rec_oral.js';
{
  const N = 5;
  const iEnd = SLIDES.findIndex((s) => s.kick === 'Capcane' || s.kick === 'Recapitulare');
  const recScene = SLIDES[SLIDES.length - 1].scene;
  const hasCap = SLIDES[iEnd].kick === 'Capcane';
  const capT = SLIDES.find((s) => /^Așa arată testul · capcanele/.test(s.kick));
  const START = {
    scene: recScene, anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: `Recapitulare · LP ${N} · Start`, title: `Recapitularea LP ${N}: ce spui la oral și unde se greșește la grile`,
    hud: [],
    points: [
      { h: 'Subiectele de oral', d: ['2 slide-uri: subiectul și ce spui, cu voce tare', 'în paranteză: slide-ul din LP unde e explicat'] },
      { h: 'Capcanele', d: ['!!perechile care se confundă!! la grilă și la oral'] },
      { h: 'Tot LP-ul pe o pagină', d: ['ultimul slide: schema întregului LP'] },
    ],
  };
  const CAP = hasCap ? [] : [{ ...capT, kick: 'Recapitulare · Capcanele din grile' }];
  const REC = [START, ...ORAL.map((s) => ({ ...s, scene: recScene })), ...CAP];
  // trimiterile din slide-urile de oral sunt în numerotarea veche: tot ce e de la iEnd+1 încolo se decalează
  const shift = (t) => (typeof t === 'string' ? t.replace(/sl\. ([\d–, ]+)/g, (m, g) => 'sl. ' + g.replace(/\d+/g, (x) => (+x > iEnd ? +x + REC.length : +x))) : t);
  ORAL.length && REC.slice(1, 1 + ORAL.length).forEach((s) => { if (s.table) s.table = { ...s.table, rows: s.table.rows.map((r) => r.map(shift)) }; });
  SLIDES.splice(iEnd, 0, ...REC);
  SLIDES.slice(iEnd + REC.length).forEach((s) => { s.kick = 'Recapitulare · ' + (s.kick === 'Capcane' ? 'Capcane' : 'Tot LP-ul pe o pagină'); });
  const last = SLIDES.length;
  START.hud = [`secțiunea de recapitulare · sl. ${iEnd + 1}–${last}`];
  START.xtra = `Cum o folosești (~${(last - iEnd) * 4} min): citești subiectul, acoperi răspunsul, îl spui cu voce tare, apoi verifici. Înainte de un test-surpriză din LP ${N}: și baza testului, sl. 5–10. Formatul oralului nu e încă anunțat; e presupus un oral pe subiecte din LP-uri.`;
}
for (const g of GLOS_ADD) if (!GLOS.some((x) => x[0] === g[0])) GLOS.push(g);
for (const t of TERMS_ADD) if (!TERMS.some((x) => x[0] === t[0])) TERMS.push(t);
if (!GLOS.some((x) => x[0] === 'min')) GLOS.push(['min', 'minute']);
