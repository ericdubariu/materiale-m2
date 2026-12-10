// Conținutul slide-urilor Genetică LP 2 (Modulul 2): tehnicile de citogenetică și cariotipul uman normal.
// Tematica: caietul „Genetică medicală pentru studenți – lucrări practice” (Csép et al., 2021) pag. 17–32 + cartea 1 (Pașcanu, Csép, Mureșan) pag. 33, 39–40.
// Slide-urile 3–4 = cum arată testul; 5–10 = baza pentru testul-surpriză; 11–22 = tot LP-ul, pentru oral. Ce nu e în tematică stă doar în `xtra`.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['ADN', 'acidul dezoxiribonucleic'], ['ARN', 'acidul ribonucleic'],
  ['FISH', 'hibridizarea fluorescentă in situ (EN: fluorescence in situ hybridization)'], ['M-FISH', 'FISH multicolor, pe toți cromozomii'],
  ['CGH', 'hibridizarea genomică comparativă (EN: comparative genomic hybridization)'], ['array CGH', 'CGH pe lame cu mii de sonde (microrețele)'],
  ['SNP', 'polimorfism mononucleotidic (EN: single nucleotide polymorphism)'], ['CNV', 'variația numărului de copii (EN: copy number variants)'],
  ['NIPS', 'screening prenatal neinvaziv (din sângele mamei)'], ['NIPT', 'test prenatal neinvaziv'],
  ['NOR', 'regiunea organizatoare de nucleol (EN: nucleolar organizer region)'],
  ['Mb', 'megabaze (1 milion de perechi de baze)'], ['kb', 'kilobaze (1 000 de perechi de baze)'], ['AT', 'perechile de baze adenină–timină'],
  ['KCl', 'clorură de potasiu'], ['3AA:1AAG', '3 părți alcool absolut : 1 parte acid acetic glacial'], ['UV', 'lumină ultravioletă'],
  ['G+', 'benzi G intens colorate'], ['G−', 'benzi G slab colorate'], ['Q', 'marcajul cu quinacrină'], ['R', 'marcajul R'], ['C', 'marcajul C (centromeric)'], ['T', 'marcajul T (telomeric)'],
  ['V1', 'varianta 1 a testului'], ['V2', 'varianta 2 a testului'],
  ['2n', 'număr diploid de cromozomi'], ['n', 'număr haploid de cromozomi'], ['p', 'brațul scurt'], ['q', 'brațul lung'], ['R = q/p', 'raportul brațelor'],
  ['X', 'heterozomul X'], ['Y', 'heterozomul Y'], ['46,XX', 'cariotip feminin normal'], ['46,XY', 'cariotip masculin normal'], ['47,XY,+21', 'băiat cu trisomie 21 (sindrom Down)'],
  ['Ph1', 'cromozomul Philadelphia'], ['M', 'molar (concentrație)'],
  ['PCR', 'reacția de polimerizare în lanț (EN: polymerase chain reaction)'], ['EN', 'termenul în engleză'], ['ex.', 'de exemplu'], ['pag.', 'pagina'], ['min', 'minute'], ['vs.', 'față de (versus)'],
];
export const TERMS = [
  ['citogenetic', 'citogenetica', 'ramura geneticii care analizează cromozomii (număr, mărime, formă)'],
  ['statmokinetic', 'statmokinetice', 'substanțe care opresc mitoza (de ex. colchicina)'],
  ['colchicin', 'colchicina', 'alcaloid care împiedică formarea fusului de diviziune'],
  ['colcemid', 'colcemidul', 'analog sintetic al colchicinei'],
  ['hipoton', 'soluție hipotonă', 'soluție mai diluată decât celula: celula se umflă'],
  ['etalare', 'etalarea', 'întinderea cromozomilor pe lamă, în același plan'],
  ['heparin', 'heparina', 'anticoagulantul din tubul de recoltare'],
  ['vilozit', 'vilozitățile coriale', 'prelungirile placentei timpurii, recoltate pentru diagnostic prenatal'],
  ['lichid amniotic', 'lichidul amniotic', 'lichidul din jurul fătului; conține celule fetale'],
  ['tripsin', 'tripsina', 'enzimă proteolitică (taie proteinele)'],
  ['proteolitic', 'proteolitic', 'care digeră proteinele'],
  ['mozaic', 'mozaicism', 'linii celulare diferite genetic în același organism'],
  ['sondă', 'sonda ADN', 'fragment de ADN marcat, care se lipește de secvența complementară'],
  ['sonde', 'sondele ADN', 'fragmente de ADN marcate, care se lipesc de secvența complementară'],
  ['hibridiz', 'hibridizare', 'lipirea a două catene de ADN complementare'],
  ['alfoid', 'alfoide', 'secvențele repetitive din centromer'],
  ['subtelomeric', 'subtelomeric', 'chiar lângă telomer'],
  ['marker', 'cromozom marker', 'cromozom în plus, mic, neidentificat prin bandare'],
  ['interfazic', 'nuclei interfazici', 'nuclei de celule care nu sunt în diviziune'],
  ['microdeleți', 'microdeleție', 'pierdere de ADN prea mică pentru microscop'],
  ['microduplicați', 'microduplicație', 'segment mic de ADN dublat, invizibil la microscop'],
  ['submicroscopic', 'submicroscopic', 'prea mic ca să se vadă la microscopul optic'],
  ['genotip', 'genotipare', 'aflarea alelelor pe care le are persoana'],
  ['idiogram', 'idiograma', 'desenul schematic al benzilor tuturor cromozomilor speciei'],
  ['cariogram', 'cariograma', 'cromozomii unei metafaze aranjați pe perechi și grupe'],
  ['heteromorfism', 'heteromorfism cromozomial', 'variații normale de formă între cromozomii omologi'],
  ['quinacrin', 'quinacrina', 'colorant fluorescent (fluorocrom)'],
  ['fluorocrom', 'fluorocrom', 'substanță care strălucește în lumină UV'],
  ['heterocromatin', 'heterocromatina', 'ADN condensat, puțin activ genetic'],
  ['plurimalform', 'plurimalformativ', 'cu trei sau mai multe malformații'],
  ['amenoree', 'amenoreea primară', 'menstruația nu a apărut deloc'],
  ['intersexualit', 'intersexualitate', 'caractere sexuale ambigue'],
  ['hemopati', 'hemopatii maligne', 'cancere ale sângelui (leucemii, limfoame)'],
  ['multifactorial', 'multifactorial', 'produs de gene + mediu împreună'],
  ['monogenic', 'monogenic', 'produs de o singură genă'],
  ['poligenic', 'poligenic', 'produs de mai multe gene'],
  ['aneuploid', 'aneuploidie', 'un cromozom în plus sau în minus'],
];

const SURSA = ['caietul (Csép, 2021) pag. 17–32', 'cartea 1 (Pașcanu) pag. 33, 39–40'];

export const SLIDES = [
  // ---------------- COPERTA + HARTA ----------------
  {
    deckName: 'Genetică · LP 2 · Tehnici de citogenetică și cariotipul uman normal',
    scene: 'cover2', anim: false, spec: 'Static: patru casete: celulă în metafază (preparatul), cromozom cu semnale FISH verzi, doi cromozomi cu benzi G, cariograma pe grupe cu formula 46,XX · 46,XY.',
    kick: 'Genetică · LP 2 · Modulul 2', title: 'De la sânge la cariotip: cum se obțin, se colorează și se citesc cromozomii',
    hud: SURSA,
    points: [
      { h: 'Citogenetica clasică', d: ['metodele, etapele preparatului, indicațiile'] },
      { h: 'Citogenetica moleculară', d: ['FISH, CGH, array CGH, SNP array'] },
      { h: 'Tehnicile de bandare', d: ['bandarea G, marcajele Q, G, R, C, NOR'] },
      { h: 'Cariotipul uman normal', d: ['cariograma, idiograma, grupele A–G, indicațiile și limitele'] },
    ],
  },
  {
    scene: 'guide2', anim: false, spec: 'Static: 6 benzi cu părțile deck-ului și intervalele de slide-uri; jos, caseta cu aplicațiile practice.',
    sceneOpts: { rows: [['Așa arată testul', 'slide-urile 3–4'], ['Test-surpriză · baza', '5–10'], ['A · Citogenetica clasică', '11–15'], ['B · Citogenetica moleculară', '16–17'], ['C · Cariotipul uman normal', '18–22'], ['Capcane + recapitulare', '23–24']], hot: [0, 1], groups: [[0, 1], [2, 3, 4], []], apps: ['preparat cromozomial:\nmetafaze, dispersie', 'cariotipare: perechi\nși grupe, pe idiogramă', '46,XX sau 46,XY\nlipit în caiet'] },
    kick: 'Înainte să începi', title: 'Întâi testul și baza lui, apoi tot LP-ul pentru oral',
    hud: ['tematica: caietul pag. 17–32 · cartea 1 pag. 33, 39–40'],
    points: [
      { h: 'Testul-surpriză de marți', d: ['9 grile, 1–2 variante corecte, din !!LP 1 și LP 2!!', 'slide-urile 3–4: cum arată și unde se greșește; 5–10: baza, pe scurt'] },
      { h: 'Examenul final de LP (oral)', d: ['înveți părțile A–C și exersezi cu voce tare caseta **„La oral spui așa”**'] },
      { h: 'Aplicațiile practice de la LP', d: ['apreciezi calitatea preparatului (număr de metafaze, dispersia și claritatea cromozomilor)', 'alcătuiești cariotipul normal din metafaze bandate, cu idiograma'] },
    ],
  },

  // ---------------- AȘA ARATĂ TESTUL ----------------
  {
    scene: 'testFmt', anim: false, spec: 'Static: foaia testului (V1 în față, V2 în spate), ceasul de 10 minute, întrebarea despre sondele FISH cu variantele A–D, două marcate corect; pe punctul 3 apare banda roșie „o bifă greșită sau lipsă = 0 puncte”.',
    sceneOpts: { qn: 6, q: 'Sondele FISH pot fi:', opts: ['Centromerice', 'Metafazice', 'Anafazice', 'Specifice unui locus'], ok: [0, 3] },
    kick: 'Așa arată testul', title: '9 grile în 10 minute, cu 1–2 variante corecte, totul sau nimic',
    hud: ['Test 1, dat pe 2.12 la celelalte grupe (V1 și V2)'],
    points: [
      { h: 'Formatul', d: ['foaie tipărită: **9 întrebări**, 4 variante (A–D); ~10 minute, după colegi; V1 și V2, pe rânduri'] },
      { h: '1 sau 2 variante corecte', d: ['așa au fost la toate întrebările văzute; în exemplu, „metafazice” și „anafazice” nu sunt tipuri de sonde'] },
      { h: 'Totul sau nimic (după colegi)', d: ['punctul se ia doar dacă bifezi !!exact variantele corecte!!'] },
      { h: 'Ce a intrat din LP 2', d: ['!!colchicinizarea!!, metodele directe / indirecte, bandarea G, FISH, CGH', 'grupele C și D, indicațiile cariotipului (prenatal, postnatal, ce **nu** e indicație)'] },
    ],
    xtra: 'Exemplul din dreapta e întrebarea 6 din V1. Testul de marți poate lua întrebări și din LP 1: pentru ele ai deck-ul LP 1, slide-urile 3–10.',
  },
  {
    scene: 'recap2', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Așa arată testul · capcanele din LP 2', title: 'Unde se pierd punctele: perechile care se confundă',
    table: {
      head: ['Întrebarea tipică', 'Adevărat', 'Capcana'],
      rows: [
        ['Colchicinizarea', 'împiedică formarea fusului și !!blochează mitozele în metafază!! (colchicină, colcemid)', '„stabilizează membrana”, „stimulează sinteza de ADN”; fixarea e altă etapă'],
        ['Metode pentru preparate', '**directe** (fără culturi) și **indirecte** (culturi)', 'hibridizarea și PCR nu obțin preparate cromozomiale'],
        ['Benzile', 'bandarea G (tripsină + Giemsa): !!G+ și G−!!', 'colorația simplă Giemsa e uniformă; „bandarea Y” nu apare în LP; FISH nu face benzi'],
        ['FISH', 'sondă marcată fluorescent + țintă (analiză țintită); pe metafaze **și pe nuclei interfazici**', '„doar în metafază”; „două tipuri de ADN marcat” = CGH'],
        ['CGH', '2 probe (pacient + control); !!microdeleții / microduplicații!!, tot genomul', 'vede doar anomalii cantitative (în plus / în minus): „mutații genice” și „translocații” au fost false la test'],
        ['Grupele', 'C = 6–12 + X (submetacentrici mijlocii); D = 13–15 (acrocentrici cu sateliți)', '4 e în B, 16 e în E, 19 e în F (metacentric)'],
        ['Indicații', 'prenatal: NIPS crescut, semne ecografice; postnatal: ambiguitate sexuală, avorturi repetate', '**nu**: boli monogenice / poligenice, malformații unice multifactoriale'],
      ],
    },
  },

  // ---------------- TESTUL-SURPRIZĂ: BAZA ----------------
  {
    scene: 'prep', anim: true, beatDur: 6,
    spec: 'Sus, 5 pastile (colchicinizare, hipotonizare, fixare, etalare, Giemsa); cea a punctului se aprinde. 1: fusul de diviziune se estompează și dispare, cromozomii rămân adunați la mijloc (metafază blocată). 2: celula se umflă de la raza 170 la 260, cromozomii se depărtează. 3: celula devine gri (omorâtă), apare pastila „3 alcool : 1 acid acetic”. 4: o picătură cade pe lamă și se întinde. 5: cromozomii de pe lamă se colorează violet.',
    kick: 'Test-surpriză · baza 1 din 6', title: 'Cinci etape, mereu în aceeași ordine',
    points: [
      { h: 'Colchicinizarea', d: ['colchicină / colcemid: !!nu se formează fusul!!, mitozele rămân blocate în metafază'] },
      { h: 'Hipotonizarea', d: ['soluție hipotonă de **KCl**: celula se umflă, cromozomii se dispersează'] },
      { h: 'Fixarea', d: ['!!3 alcool absolut : 1 acid acetic glacial!!: omoară celula, dar păstrează componentele'] },
      { h: 'Etalarea', d: ['picături de suspensie pe lame, uscare la aer'] },
      { h: 'Colorarea Giemsa', d: ['uniformă (generația I) sau **bandare** (generația a II-a)'] },
    ],
  },
  {
    scene: 'cytoMap', anim: false, spec: 'Static: stânga, citogenetica clasică (> 5 Mb): celulă cu cromozomi metafazici, metoda directă și cea indirectă (culturi scurte și lungi); dreapta, citogenetica moleculară (< 5 Mb): dublu helix cu o mică lipsă încercuită.',
    kick: 'Test-surpriză · baza 2 din 6', title: 'Clasică peste 5 Mb, moleculară sub 5 Mb',
    points: [
      { h: 'Citogenetica clasică', d: ['rezoluție !!> 5 Mb!!: anomalii de număr și structură vizibile la microscop'] },
      { h: 'Metoda directă', d: ['fără culturi, din celule cu **activitate mitotică intensă** (măduvă osoasă, tumori)'] },
      { h: 'Metoda indirectă', d: ['din culturi: de scurtă durată (!!sânge periferic!!) sau de lungă durată (lichid amniotic, vilozități coriale)'] },
      { h: 'Citogenetica moleculară', d: ['rezoluție < 5 Mb: !!microdeleții, microduplicații!!'] },
    ],
  },
  {
    scene: 'gband', anim: false, spec: 'Static: pastilele „tripsină + Giemsa”, o pereche de omologi cu benzi închise (G+) și deschise (G−), caseta cu numărul de metafaze (16–20; minimum 28), caseta generația I vs. a II-a.',
    kick: 'Test-surpriză · baza 3 din 6', title: 'Bandarea G: tripsină + Giemsa = benzi G+ și G−',
    points: [
      { h: 'Cum se face', d: ['!!tripsină!! (enzimă proteolitică), apoi colorare **Giemsa**'] },
      { h: 'Ce rezultă', d: ['benzi alternante: intens colorate (**G+**) și slab colorate (**G−**), specifice fiecărui cromozom'] },
      { h: 'Câte metafaze', d: ['!!16–20!! dacă nu sunt anomalii; **minimum 28** la suspiciune de mozaic'] },
      { h: 'Uniform vs. bandat', d: ['colorația simplă Giemsa e uniformă; doar bandarea dă benzi'] },
    ],
  },
  {
    scene: 'fish', anim: true, beatDur: 6,
    spec: 'Sus stânga: o sondă verde coboară spre un cromozom violet și se lipește de ținta de pe brațul lung, unde apare un punct verde luminos pe fiecare cromatidă. Sus dreapta: lista celor 4 tipuri de sonde. Jos: doi nuclei interfazici, unul cu 2 semnale verzi (normal), unul cu 3 (trisomie 21).',
    kick: 'Test-surpriză · baza 4 din 6', title: 'FISH: o sondă fluorescentă găsește o singură regiune',
    points: [
      { h: 'Principiul', d: ['un fragment de ADN marcat fluorescent (!!sonda!!) se hibridizează cu secvența țintă a pacientului'] },
      { h: 'Sondele', d: ['!!locus-specifice, centromerice!!, subtelomerice, specifice unui cromozom'] },
      { h: 'Unde', d: ['pe cromozomi metafazici **sau pe nuclei interfazici**: analiză țintită, nu tot genomul'] },
      { h: 'Prenatal', d: ['identifică **rapid aneuploidiile** și sexul genetic'] },
    ],
  },
  {
    scene: 'cgh', anim: false, spec: 'Static: ADN-ul pacientului (roz) și ADN-ul de control (albastru) se hibridizează împreună; profilul arată o coborâre (deleție) și o urcare (duplicație); jos, lama array CGH cu puncte și SNP array cu alelele A și B.',
    kick: 'Test-surpriză · baza 5 din 6', title: 'CGH: ADN-ul pacientului comparat cu un ADN normal',
    points: [
      { h: 'Principiul', d: ['hibridizarea a !!2 probe!!: genomul pacientului și genomul control (normal)'] },
      { h: 'Ce vede', d: ['tot genomul: ce e **în plus sau în minus** (microdeleții, microduplicații, CNV)'] },
      { h: 'Array CGH', d: ['lame cu mii de sonde: rezoluție mai bună (!!5–10 kb!!), mai puțin ADN'] },
      { h: 'SNP array', d: ['sonde pentru cele două alele ale SNP-urilor: permite și **genotiparea**'] },
    ],
  },
  {
    scene: 'groups', anim: false, sceneOpts: { map: [['A', 'B'], ['C'], ['D', 'G'], ['E', 'F']] },
    spec: 'Static: cele 7 grupe A–G în casete, cu cromozomii desenați după mărime și tip (metacentric, submetacentric, acrocentric cu sateliți, X roz, Y albastru); se aprind grupele punctului.',
    kick: 'Test-surpriză · baza 6 din 6', title: 'Cariotipul normal: 46,XX sau 46,XY, în 7 grupe',
    points: [
      { h: 'A (1–3) și B (4–5): mari', d: ['1 și 3 metacentrici, 2, 4, 5 submetacentrici'] },
      { h: 'C (6–12 + X): mijlocii, submetacentrici', d: ['!!X e în grupa C!!; 9 are constricție secundară interstițială'] },
      { h: 'D (13–15) și G (21, 22, Y): acrocentrici', d: ['!!sateliți pe 13, 14, 15, 21, 22!!; Y e acrocentric mic, fără sateliți'] },
      { h: 'E (16–18) și F (19–20)', d: ['16 metacentric mijlociu, 17–18 mici submetacentrici; **19–20 mici metacentrici**'] },
    ],
  },

  // ---------------- A · CITOGENETICA CLASICĂ ----------------
  {
    scene: 'cytoMap', anim: false, spec: 'Static: aceeași scenă ca baza 2: citogenetica clasică (metoda directă, metoda indirectă) și citogenetica moleculară.',
    kick: 'A · Citogenetica clasică', title: 'Citogenetica numără și descrie cromozomii, din celule în diviziune',
    hud: ['caietul pag. 17'],
    points: [
      { h: 'Ce este', d: ['ramura geneticii care analizează cromozomii: !!numărul, mărimea și forma!!', 'metodă de diagnostic pentru anomaliile de număr și de structură **vizibile microscopic**'] },
      { h: 'Clasică, direct', d: ['rezoluție > 5 Mb; cromozomi metafazici / prometafazici', 'din celule cu activitate mitotică intensă: **măduva osoasă, tumori**'] },
      { h: 'Clasică, indirect', d: ['culturi celulare de scurtă durată: **sânge periferic**', 'de lungă durată: celule fetale din **lichid amniotic, vilozități coriale**', 'de obicei: !!culturi de limfocite!! din sânge periferic recoltat pe **heparină**, aseptic'] },
      { h: 'Moleculară', d: ['rezoluție < 5 Mb: detectează absența / prezența unei secvențe de ADN', 'anomalii **submicroscopice**: microdeleții, microduplicații'] },
    ],
    say: 'Citogenetica analizează numărul, mărimea și forma cromozomilor. Cea clasică, cu rezoluție peste 5 Mb, lucrează pe cromozomi metafazici obținuți direct, din măduvă sau tumori, sau indirect, din culturi, cel mai des de limfocite din sânge periferic recoltat pe heparină. Cea moleculară, sub 5 Mb, vede microdeleții și microduplicații.',
    xtra: 'Din cartea 1, pag. 21 (nu e în tematica de anul ăsta, dar apare la teste): metodele directe dau rezultat rapid (3–12 ore), dar cu metafaze mai puține și cromozomi de calitate mai slabă; cultura de limfocite durează 3 zile.',
  },
  {
    scene: 'prep', anim: true, beatDur: 7,
    spec: 'Ca la baza 1: cele 5 pastile sus; 1 fusul dispare și cromozomii rămân la mijloc, 2 celula se umflă și cromozomii se depărtează, 3 celula devine gri cu pastila „3 alcool : 1 acid acetic”, 4 picătura cade pe lamă și se întinde, 5 cromozomii de pe lamă devin violet.',
    kick: 'A · Citogenetica clasică', title: 'Preparatul: blochezi, umfli, fixezi, întinzi, colorezi',
    hud: ['etapele obținerii cromozomilor'],
    points: [
      { h: 'Colchicinizarea', d: ['!!împiedică formarea fusului de diviziune!! și blochează mitozele în **metafază**', 'cu colchicină sau colcemid'] },
      { h: 'Hipotonizarea', d: ['soluție hipotonă de **clorură de potasiu**', 'distensia celulei și !!dispersarea cromozomilor!!'] },
      { h: 'Fixarea', d: ['amestec !!3 alcool absolut : 1 acid acetic glacial!! (3AA:1AAG)', 'omoară celula, dar **conservă componentele** celulare'] },
      { h: 'Etalarea', d: ['se picură puțină suspensie celulară pe lame microscopice', 'uscare la aer'] },
      { h: 'Colorarea Giemsa', d: ['**uniformă** (tehnici de generația I)', 'sau **bandare** (generația a II-a): colorare diferențiată, identificare precisă a fiecărui cromozom și a anomaliilor'] },
    ],
    say: 'Preparatul cromozomial se obține prin colchicinizare, care blochează mitozele în metafază, hipotonizare cu clorură de potasiu, care dispersează cromozomii, fixare cu trei părți alcool absolut și o parte acid acetic glacial, etalare pe lame și colorare Giemsa, uniformă sau prin bandare.',
    xtra: 'Detalii din cartea 1, pag. 21–22 (nu sunt în tematica de anul ăsta, dar au apărut la testele vechi): colchicina e un alcaloid din brândușa de toamnă și acționează 2 ore; colcemidul e de 40 de ori mai toxic; hipotonizarea durează 10–30 minute; fixarea durează 30 de minute și se repetă de obicei de 3 ori.',
  },
  {
    scene: 'gband', anim: false, spec: 'Static: pastilele „tripsină + Giemsa”, perechea de omologi cu benzi G+ și G−, caseta cu numărul de metafaze, caseta generația I vs. a II-a.',
    kick: 'A · Citogenetica clasică', title: 'Bandarea G e marcajul cel mai folosit',
    hud: ['caietul pag. 18'],
    points: [
      { h: 'Metoda', d: ['tratarea preparatelor cu o enzimă proteolitică, !!tripsina!!, apoi colorare cu **Giemsa**', 'cea mai utilizată tehnică de marcaj cromozomial'] },
      { h: 'Rezultatul', d: ['regiuni alternante !!intens colorate (G+)!! și **slab colorate (G−)**', 'profilul de benzi e specific fiecărui cromozom'] },
      { h: 'Examinarea la microscop', d: ['!!16–20 de metafaze!! dacă nu sunt anomalii', '**minimum 28** dacă se suspectează un mozaic'] },
      { h: 'Uniform vs. bandat', d: ['colorarea Giemsa poate fi **uniformă** (generația I) sau **diferențiată**, prin bandare (generația a II-a)', 'bandarea permite identificarea precisă a fiecărui cromozom și a anomaliilor vizibile microscopic'] },
    ],
    say: 'Bandarea G se obține prin tratare cu tripsină și colorare Giemsa și dă benzi alternante G pozitive și G negative, specifice fiecărui cromozom. Se analizează 16–20 de metafaze, iar la suspiciunea de mozaic minimum 28.',
    warn: 'Caietul (în tematică) spune minimum 28 de metafaze la mozaic; cartea 1, pag. 23 spune 30. La test dai varianta din caiet: 28.',
  },
  {
    scene: 'bandTypes', anim: false, spec: 'Static: 5 cromozomi: Q fluorescent galben-verde pe fundal închis, cu capătul lui Y strălucitor; G cu benzi închise; R cu modelul invers; C colorat doar la centromer; NOR cu puncte de argint pe tulpinile sateliților.',
    kick: 'A · Citogenetica clasică', title: 'Q, G, R colorează tot cromozomul; C și NOR doar anumite regiuni',
    hud: ['cartea 1 pag. 32–33 (în tematică: pag. 33)'],
    points: [
      { h: 'Marcajul Q', d: ['**quinacrină** (fluorocrom), 20–30 min; se fixează pe regiunile bogate în AT; examinare în UV', 'porțiunea distală a lui !!Y strălucește intens (corpusculul F)!!', 'dezavantaje: preparate nepermanente, microscop special'] },
      { h: 'Marcajul G', d: ['Giemsa după baze, soluții saline concentrate sau tripsină; microscop obișnuit, tehnică simplă', 'dezavantaj: **telomerele nu se colorează**', 'benzile !!G+ corespund benzilor fluorescente Q!!: regiuni heterocromatice bogate în AT'] },
      { h: 'Marcajul R', d: ['tot din tehnicile cu **benzi pe toată lungimea** cromozomilor, ca G și Q'] },
      { h: 'Marcajul C', d: ['colorează numai **regiunile centromerice**'] },
      { h: 'NOR', d: ['organizatorii nucleolari ai acrocentricilor, vizualizați cu !!nitrat de argint!!'] },
    ],
    say: 'Tehnicile de bandare sunt de două feluri: cele care dau benzi pe toată lungimea cromozomilor, adică Q, G și R, și cele care colorează doar anumite regiuni, adică C, pentru centromere, și NOR, cu nitrat de argint. Benzile G pozitive corespund benzilor fluorescente Q.',
    xtra: 'Desenul lui R e făcut ca inversul lui G, așa cum îl descriu manualele; în tematică R apare doar în listă.',
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Postnatal', ['nou-născuți morți sau decedați neonatal', 'retard psihomotor, retard de creștere', 'ambiguitate sexuală', 'avorturi spontane repetate, infertilitate', 'anomalii echilibrate în familie', 'neoplazii', 'fenotip sugestiv de sindrom cromozomial']], ['Prenatal', ['vârsta maternă avansată', 'anomalii ecografice sugestive', 'screening biochimic modificat (dublu, triplu test)', 'NIPS crescut', 'produs de concepție plurimalformat']]], map: [[0, [0, 1, 2]], [0, [3, 4, 5, 6]], [1, [0, 1, 2, 3, 4]]] },
    spec: 'Static: două coloane, postnatal (7 indicații) și prenatal (5 indicații); se aprind indicațiile punctului.',
    kick: 'A · Citogenetica clasică', title: 'Când se face citogenetica clasică: postnatal și prenatal',
    hud: ['caietul pag. 19'],
    points: [
      { h: 'Postnatal: copilul', d: ['nou-născuți morți sau decedați în perioada neonatală', 'retard în dezvoltarea psihomotorie, retard de creștere, !!ambiguitate sexuală!!'] },
      { h: 'Postnatal: cuplul și familia', d: ['!!avorturi spontane repetate!!, infertilitate', 'istoric familial de anomalii cromozomiale echilibrate; neoplazii; fenotip sugestiv pentru un sindrom cromozomial'] },
      { h: 'Prenatal', d: ['vârsta maternă avansată; anomalii ecografice sugestive', 'screening biochimic modificat (dublu, triplu test), !!NIPS crescut!!, produs de concepție plurimalformat'] },
    ],
    say: 'Citogenetica clasică e indicată postnatal la nou-născuții morți, la retard psihomotor sau de creștere, la ambiguitate sexuală, la avorturi repetate și infertilitate, în neoplazii și la fenotip sugestiv, iar prenatal la vârsta maternă avansată, la anomalii ecografice, la screening biochimic sau NIPS modificat și la produsul de concepție plurimalformat.',
  },

  // ---------------- B · CITOGENETICA MOLECULARĂ ----------------
  {
    scene: 'fish', anim: true, beatDur: 7,
    spec: 'Ca la baza 4: sonda verde coboară și se lipește de țintă (punct verde luminos pe fiecare cromatidă); lista celor 4 sonde; doi nuclei interfazici cu 2, respectiv 3 semnale.',
    kick: 'B · Citogenetica moleculară', title: 'FISH: analiză țintită, pe metafaze sau pe nuclei interfazici',
    hud: ['caietul pag. 19'],
    points: [
      { h: 'Principiul', d: ['un fragment de ADN marcat cu substanțe fluorescente (!!sonda ADN!!) se hibridizează cu o secvență țintă a pacientului', 'din cromozomi metafazici sau **nuclei interfazici**; analiză țintită, **nu** analizează eficient tot genomul'] },
      { h: 'Sondele', d: ['**locus-specifice**: microdeleții, microduplicații', '!!centromerice (alfoide)!!: numărul de copii ale unui cromozom', 'subtelomerice; specifice unui cromozom'] },
      { h: 'Indicații postnatal', d: ['fenotip sugestiv de microdeleție / microduplicație; anomalii cromozomiale complexe; anomalii subtelomerice', 'cromozomi marker; evaluarea unui **mozaicism**; anomalii numerice; sexul genetic'] },
      { h: 'Indicații prenatal', d: ['identificarea !!rapidă a aneuploidiilor!!', 'stabilirea sexului genetic; vârsta maternă avansată'] },
    ],
    say: 'FISH hibridizează o sondă de ADN marcată fluorescent cu o secvență țintă din cromozomi metafazici sau din nuclei interfazici. Sondele pot fi locus-specifice, centromerice, subtelomerice sau specifice unui cromozom. Postnatal caută microdeleții, anomalii complexe și mozaicuri, iar prenatal identifică rapid aneuploidiile.',
  },
  {
    scene: 'cgh', anim: false, spec: 'Static: ca la baza 5: cele două probe (pacient roz, control albastru), profilul cu deleție și duplicație, lama array CGH, SNP array cu alelele A și B.',
    kick: 'B · Citogenetica moleculară', title: 'CGH, „cariotipul molecular”: tot genomul dintr-o singură analiză',
    hud: ['caietul pag. 19–20'],
    points: [
      { h: 'Principiul CGH', d: ['hibridizarea a !!2 probe!!: genomul control (normal) și genomul pacientului'] },
      { h: 'Ce detectează', d: ['analizează **tot genomul**, cu rezoluție și sensibilitate mai bune', 'anomalii **cantitative**: !!CNV, microdeleții, microduplicații!!'] },
      { h: 'Array CGH', d: ['rezoluție mai bună: !!5–10 kb!!; mai puțin ADN decât CGH', 'lame array cu **mii de sonde**, pentru multe regiuni cromozomiale și gene'] },
      { h: 'SNP array', d: ['detectează polimorfismele mononucleotidice: sonde pentru **cele două alele** ale fiecărui SNP', 'permite în plus **genotiparea**; indicații: prenatal și postnatal (anomalii congenitale multiple, dizabilitate intelectuală, epilepsie, autism)'] },
    ],
    say: 'CGH, cariotipul molecular, hibridizează genomul pacientului împreună cu un genom control și vede în tot genomul ce e în plus sau în minus: CNV, microdeleții și microduplicații. Array CGH are rezoluție de 5–10 kb, iar SNP array permite și genotiparea.',
    warn: 'CGH vede anomaliile cantitative (CNV, microdeleții, microduplicații). La test, „identifică mutații genice” și „identifică translocații” au fost variante false.',
    xtra: 'Culorile din desen (roz = pacient, albastru = control) sunt doar ca să le deosebești; caietul nu spune ce culori au probele.',
  },

  // ---------------- C · CARIOTIPUL UMAN NORMAL ----------------
  {
    scene: 'kflow', anim: false, spec: 'Static: patru casete: metafaza captată (celulă cu cromozomi răsfirați), cariograma (perechi aranjate descrescător), idiograma (3 cromozomi schematici cu benzi negre), formula cariotipului (46,XX, 46,XY, 47,XY,+21 cu roșu).',
    kick: 'C · Cariotipul uman normal', title: 'Cariograma, idiograma și cariotipul nu sunt același lucru',
    hud: ['caietul pag. 25'],
    points: [
      { h: 'Metafaza', d: ['lamele se analizează la microscop; metafazele selectate sunt **captate cu o cameră**', 'cariotiparea e azi asistată de calculator'] },
      { h: 'Cariograma', d: ['!!aranjarea sistematizată a cromozomilor dintr-o metafază!!: în perechi de omologi, descrescător, în **7 grupe (A–G)**'] },
      { h: 'Idiograma', d: ['reprezentarea **schematică** a benzilor tuturor cromozomilor speciei (22 de autozomi, X, Y)', 'cu ea se compară profilul de benzi al pacientului'] },
      { h: 'Cariotipul', d: ['**formula** care descrie rezultatul, după mai multe cariograme: !!46,XX / 46,XY!!, de ex. 47,XY,+21', 'de rutină: anomalii de număr și structură, limită ~5 Mb; postnatal și prenatal'] },
    ],
    say: 'Cariograma e aranjarea cromozomilor dintr-o metafază în perechi de omologi, descrescător, în 7 grupe. Idiograma e schema benzilor tuturor cromozomilor speciei, cu care se compară profilul pacientului. Cariotipul e formula rezultatului, 46,XX la femei și 46,XY la bărbați.',
  },
  {
    scene: 'groups', anim: false, sceneOpts: { map: [['A'], ['B'], ['C'], ['C']] },
    spec: 'Static: cele 7 grupe; se aprind A, apoi B, apoi C (de două ori).',
    kick: 'C · Cariotipul uman normal', title: 'Grupele A, B, C: cromozomii mari și mijlocii',
    hud: ['caietul pag. 27'],
    points: [
      { h: 'Grupa A (1–3)', d: ['cromozomi mari: **1 metacentric**, cu constricție secundară interstițială pe brațul lung', '2 submetacentric, **3 metacentric**'] },
      { h: 'Grupa B (4–5)', d: ['cromozomi mari, !!submetacentrici!!'] },
      { h: 'Grupa C (6–12 + X)', d: ['cromozomi mijlocii, **submetacentrici**', '9 are constricție secundară interstițială pe brațul lung'] },
      { h: 'X stă în grupa C', d: ['!!X = cromozom mijlociu, submetacentric, în grupa C!!', 'de aceea grupa C are 16 cromozomi la femeie (XX) și 15 la bărbat (socoteala: 7 perechi + X)'] },
    ],
    say: 'Grupa A cuprinde cromozomii mari 1 și 3, metacentrici, și 2, submetacentric; grupa B, cromozomii mari submetacentrici 4 și 5; grupa C, cromozomii mijlocii submetacentrici 6–12 și X.',
  },
  {
    scene: 'groups', anim: false, sceneOpts: { map: [['D'], ['E'], ['F'], ['G']] },
    spec: 'Static: cele 7 grupe; se aprind pe rând D, E, F, G.',
    kick: 'C · Cariotipul uman normal', title: 'Grupele D–G: acrocentricii au sateliți, Y nu',
    hud: ['caietul pag. 27–28'],
    points: [
      { h: 'Grupa D (13–15)', d: ['mijlocii, !!acrocentrici, cu sateliți!! și constricție secundară terminală pe brațul scurt'] },
      { h: 'Grupa E (16–18)', d: ['**16 mijlociu, metacentric**, cu constricție secundară interstițială pe brațul lung', '17 și 18 mici, submetacentrici'] },
      { h: 'Grupa F (19–20)', d: ['mici, !!metacentrici!!'] },
      { h: 'Grupa G (21, 22, Y)', d: ['21 și 22: mici, acrocentrici, **cu sateliți**', '!!Y: mic, acrocentric, fără sateliți!!'] },
    ],
    say: 'Grupa D cuprinde acrocentricii mijlocii 13, 14 și 15, cu sateliți; grupa E, cromozomul 16 metacentric și 17, 18 mici submetacentrici; grupa F, 19 și 20 mici metacentrici; grupa G, acrocentricii mici 21 și 22, cu sateliți, și Y.',
    xtra: 'Heteromorfismul cromozomial = variații morfologice normale între omologi (caietul pag. 28). Desenul nu respectă exact lungimile reale; contează mărimea relativă și tipul.',
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Indicații (1–6)', ['sindroame plurimalformative (≥ 3 malformații); și la diagnostic cert, ca să afli tipul anomaliei', 'retard mental moderat / sever, de cauză necunoscută', 'comportament deviant, agresiv, fără cauză', 'stări de intersexualitate', 'tulburări de diferențiere sexuală', 'sterilitate primară de cuplu / spermogramă anormală']], ['Indicații (7–11)', ['avorturi spontane repetate, copii născuți morți; și la produșii de avort', 'ambii părinți ai unui copil cu anomalie structurală neechilibrată', 'unele cancere, hemopatii maligne (Ph1 în leucemia mieloidă cronică)', 'expuneri profesionale la radiații / chimice', 'diagnostic prenatal la cuplurile cu risc']]], map: [[0, [0, 1, 2]], [0, [3, 4, 5]], [1, [0, 1]], [1, [2, 3, 4]]] },
    spec: 'Static: două coloane cu cele 11 indicații ale studiului cromozomial din carte; se aprind cele ale punctului.',
    kick: 'C · Cariotipul uman normal', title: 'Unsprezece indicații ale studiului cromozomial',
    hud: ['cartea 1 pag. 39'],
    points: [
      { h: 'Malformații și dezvoltare', d: ['sindroame plurimalformative (trei sau mai multe malformații), cu sau fără retard mental; !!și când diagnosticul clinic e cert!! (de ex. sindromul Down), ca să afli tipul anomaliei', 'retard mental moderat / sever de cauză necunoscută; comportament deviant, agresiv, fără cauză'] },
      { h: 'Sexul', d: ['stările de **intersexualitate**: sexul genetic, anomaliile cromozomilor sexuali', 'tulburările de diferențiere sexuală (amenoree primară, pubertate întârziată); sterilitatea primară de cuplu'] },
      { h: 'Avorturile și părinții', d: ['cuplurile cu !!avorturi spontane repetate!! și / sau copii născuți morți; cariotip și la produșii de avort și la nou-născuții decedați', 'ambii părinți ai unui copil cu anomalie structurală **neechilibrată**: cauți o anomalie echilibrată la ei'] },
      { h: 'Cancer, expuneri, prenatal', d: ['unele cancere, **hemopatii maligne** (cromozomul Ph1 în leucemia mieloidă cronică): diagnostic, monitorizare, prognostic, eficiența tratamentului', 'expuneri profesionale la radiații sau chimice; diagnostic prenatal la cuplurile cu risc crescut'] },
    ],
    say: 'Studiul cromozomial e indicat în sindroamele plurimalformative, în retardul mental de cauză necunoscută, în stările de intersexualitate și tulburările de diferențiere sexuală, în sterilitate, la cuplurile cu avorturi spontane repetate, la părinții unui copil cu anomalie structurală neechilibrată, în unele cancere și hemopatii maligne, la expuneri profesionale și în diagnosticul prenatal.',
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Limite: nu e indicat', ['afecțiuni monogenice sau poligenice: gena nu se vede, trebuie genetică moleculară', 'malformații unice multifactoriale, chiar grave (de cord, ale membrelor)']], ['Aplicații practice', ['preparatul la microscop: numărul de metafaze, dispersia, claritatea', 'cariotipul normal 46,XX sau 46,XY din metafaze bandate, cu idiograma', 'lipit în caiet']]], map: [[0, [0]], [0, [1]], [1, [0, 1, 2]]] },
    spec: 'Static: stânga, cele două limite ale cariotipului; dreapta, cele trei aplicații practice de la LP.',
    kick: 'C · Cariotipul uman normal', title: 'Cariotipul nu vede genele și nu explică malformațiile unice',
    hud: ['cartea 1 pag. 40'],
    points: [
      { h: 'Afecțiunile monogenice și poligenice', d: ['cariotipul e **inutil**: nu poate identifica gena sau genele anormale', 'pentru ele trebuie !!tehnici de genetică moleculară!!'] },
      { h: 'Malformațiile unice multifactoriale', d: ['chiar de gravitate mare (malformații de cord, anomalii ale membrelor): !!fără indicație de examen citogenetic!!'] },
      { h: 'Aplicațiile practice', d: ['examinezi preparatul: calitatea culturii după numărul de metafaze, dispersia și claritatea cromozomilor', 'alcătuiești cariotipul uman normal din metafaze bandate, cu idiograma, și îl lipești în caiet'] },
    ],
    say: 'Cariotipul nu e indicat în bolile monogenice sau poligenice, unde trebuie genetică moleculară, și nici în malformațiile unice multifactoriale, chiar grave.',
    warn: 'La test: „malformație unică severă” și „suspiciune de boală monogenică” **nu** sunt indicații; „ambiguitate sexuală” și „avorturi spontane repetate” **sunt**.',
  },

  // ---------------- CAPCANE + RECAPITULARE ----------------
  {
    scene: 'recap2', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Capcane', title: 'Perechile care se confundă la grilă și la oral',
    table: {
      head: ['Nu confunda', 'Diferența'],
      rows: [
        ['colchicinizare vs. fixare', 'colchicina !!blochează mitoza în metafază!!; fixarea (3:1) omoară celula și o conservă'],
        ['hipotonizare vs. etalare', 'hipotonizarea (KCl) dispersează cromozomii în celulă; etalarea îi întinde pe lamă'],
        ['cariogramă vs. idiogramă vs. cariotip', 'cariograma = aranjarea unei metafaze; idiograma = schema benzilor; cariotipul = !!formula!!'],
        ['FISH vs. CGH', 'FISH = o sondă, o regiune (țintit); CGH = 2 probe, tot genomul'],
        ['sonde FISH', 'locus-specifice, centromerice, subtelomerice, specifice unui cromozom (nu „metafazice”)'],
        ['16–20 vs. 28 metafaze', '16–20 fără anomalii; !!minimum 28!! la suspiciune de mozaic'],
        ['acrocentricii', 'D (13–15) și G (21, 22) au sateliți; **Y nu**'],
        ['X vs. Y', 'X = grupa C, submetacentric mijlociu; Y = grupa G, acrocentric mic'],
      ],
    },
  },
  {
    scene: 'recap2', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Recapitulare', title: 'Tot LP-ul pe o pagină',
    table: {
      head: ['Tema', 'Ce ții minte'],
      rows: [
        ['Citogenetica', 'clasică > 5 Mb (direct: măduvă, tumori; indirect: culturi, de obicei limfocite pe heparină); moleculară < 5 Mb'],
        ['Preparatul', 'colchicinizare → hipotonizare (KCl) → fixare (3:1) → etalare → !!Giemsa!!'],
        ['Bandarea G', 'tripsină + Giemsa → G+ / G−; 16–20 metafaze, minimum 28 la mozaic'],
        ['Marcajele', 'Q (quinacrină, UV, Y strălucește), G, R; C (centromere); NOR (nitrat de argint)'],
        ['FISH', 'sondă fluorescentă + țintă; metafaze sau nuclei interfazici; prenatal: aneuploidii rapid'],
        ['CGH', '2 probe, tot genomul, CNV; array CGH 5–10 kb; SNP array + genotipare'],
        ['Cariotipul', '!!46,XX / 46,XY!!; 7 grupe A–G; X în C, Y în G'],
        ['Indicații / limite', 'plurimalformații, intersexualitate, avorturi repetate, hemopatii, prenatal; nu: boli monogenice, malformații unice'],
      ],
    },
  },
];

// ================= SECȚIUNEA DE RECAPITULARE (adăugată 10.12.2026) =================
// Din ea înveți singur în zilele de recap din calendar (linkul duce direct la primul ei slide).
// Start → cele 2 slide-uri de oral ale LP-ului (copiate din genetica-recap-anim) → capcanele → tot LP-ul pe o pagină.
import { ORAL, GLOS_ADD, TERMS_ADD } from './rec_oral.js';
{
  const N = 2;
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
