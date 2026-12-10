// Conținutul slide-urilor Genetică LP 6 (Modulul 2): arborele genealogic, ereditatea monogenică mendeliană, genetica sistemelor ABO și Rh.
// Sursa principală: caietul „Genetică medicală pentru studenți – lucrări practice” (Csép et al., 2021) pag. 59–78.
// Completat cu cartea 1 (Pașcanu, Csép, Mureșan), cap. IX–X, pag. 97–119.
// Tematica oficială pentru LP 6 n-a apărut încă: capitolele sunt PRESUPUSE după ordinea din caiet.
// Slide-urile 3–4 = cum arată testul; 5–10 = baza; 11–24 = tot LP-ul, pentru oral; 25–26 = exercițiile; 27 = recapitulare.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['AD', 'autozomal dominant'], ['AR', 'autozomal recesiv'], ['XD', 'dominant legat de X'], ['XR', 'recesiv legat de X'],
  ['NSGC', 'societatea națională a consilierilor genetici (SUA)'], ['ADN', 'acidul dezoxiribonucleic'], ['HLA', 'antigene leucocitare umane'], ['IgG', 'imunoglobuline G (trec placenta)'], ['IgM', 'imunoglobuline M (nu trec placenta)'],
  ['Rh', 'sistemul de grup sanguin Rhesus'], ['Rh+', 'are antigenul D'], ['Rh−', 'nu are antigenul D'], ['Rh-', 'nu are antigenul D'], ['D', 'antigenul D / alela D (Rh+)'], ['d', 'alela d (Rh−)'], ['DD', 'homozigot Rh+'], ['Dd', 'heterozigot Rh+'], ['dd', 'homozigot Rh−'],
  ['ABO', 'sistemul de grup sanguin ABO'], ['O(I)', 'grupa O'], ['A(II)', 'grupa A'], ['B(III)', 'grupa B'], ['AB(IV)', 'grupa AB'], ['A1', 'subgrupa A1'], ['A2', 'subgrupa A2'], ['A1B', 'grupa A1B'], ['A2B', 'grupa A2B'], ['AB', 'grupa AB'], ['A1A1', 'genotip A1A1'], ['A1A2', 'genotip A1A2'], ['A10', 'genotip A1 + 0'], ['A2A2', 'genotip A2A2'], ['A20', 'genotip A2 + 0'], ['A0', 'genotip A + 0'], ['AO', 'genotip A + O'], ['BO', 'genotip B + O'], ['B0', 'genotip B + 0'], ['BB', 'genotip BB'], ['NF1', 'neurofibromatoza tip 1'],
  ['H', 'antigenul H / alela dominantă H'], ['h', 'alela recesivă h'], ['hh', 'fără antigen H: fenotip Bombay'], ['HH', 'homozigot H'], ['Hh', 'heterozigot H'], ['Se', 'alela secretor'], ['se', 'alela nesecretor'], ['SeSe', 'secretor homozigot'], ['Sese', 'secretor heterozigot'], ['sese', 'nesecretor'],
  ['AA', 'homozigot dominant'], ['Aa', 'heterozigot'], ['aa', 'homozigot recesiv'], ['A', 'alela dominantă'], ['a', 'alela recesivă'], ['Y', 'cromozomul Y'], ['X', 'cromozomul X'],
  ['XᴬXᴬ', 'femeie homozigotă pentru alela A'], ['XᴬXᵃ', 'femeie heterozigotă'], ['XᵃXᵃ', 'femeie homozigotă pentru a'], ['XᴬY', 'bărbat cu alela A'], ['XᵃY', 'bărbat cu alela a'], ['Xᴬ', 'cromozom X cu alela A'], ['Xᵃ', 'cromozom X cu alela a'],
  ['19q', 'brațul lung al cromozomului 19'], ['9q', 'brațul lung al cromozomului 9'], ['1p34', 'brațul scurt al cromozomului 1, banda 34'], ['19q13', 'brațul lung al cromozomului 19, banda 13'],
  ['p', 'frecvența alelei dominante'], ['q', 'frecvența alelei recesive'], ['pq', 'produsul frecvențelor'], ['P', 'sarcină în curs (în arbore)'], ['II/3', 'generația II, persoana 3'], ['II/1', 'generația II, persoana 1'], ['III/2', 'generația III, persoana 2'], ['III/1', 'generația III, persoana 1'], ['IV/2', 'generația IV, persoana 2'],
  ['V1', 'varianta 1 a testului'], ['V2', 'varianta 2 a testului'], ['A–D', 'variantele de răspuns ale grilei'], ['ex.', 'de exemplu'], ['pag.', 'pagina'], ['cap.', 'capitolul'], ['vs.', 'față de (versus)'], ['min', 'minute'], ['nr.', 'numărul'],
];
export const TERMS = [
  ['consultand', 'consultand', 'persoana cu care se consultă medicul pentru sfatul genetic'],
  ['proband', 'proband (propositus, caz index)', 'persoana afectată care aduce familia la genetician'],
  ['propositus', 'propositus', 'probandul: primul caz descoperit în familie'],
  ['colateral', 'linie colaterală', 'frați, veri, unchi (nu în linie directă)'],
  ['expresivitate', 'expresivitate variabilă', 'nu toți bolnavii au boala la fel de gravă'],
  ['penetranță', 'penetranță incompletă', 'nu toți purtătorii mutației fac boala'],
  ['de novo', 'mutație de novo', 'mutație nouă, care nu vine de la părinți'],
  ['consangvin', 'consangvinitate', 'căsătorie între rude de sânge'],
  ['hemizigot', 'hemizigot', 'o singură alelă (genele de pe X la bărbat)'],
  ['codominan', 'codominanță', 'ambele alele se exprimă (ex. A și B → AB)'],
  ['semidominan', 'semidominanță', 'heterozigotul are fenotip intermediar'],
  ['epistazi', 'epistazie', 'o genă suprimă expresia altei gene, nealele'],
  ['holandric', 'transmitere holandrică', 'legată de Y: de la tată la toți fiii'],
  ['segregare', 'raport de segregare', 'în ce proporții apar genotipurile la copii'],
  ['Punnett', 'testul Punnett (tabla de șah)', 'tabel cu gameții părinților, din care citești genotipurile copiilor'],
  ['Bombay', 'fenotipul Bombay', 'hh: nu se face antigenul H, deci nici A sau B; pare grupa O'],
  ['secretor', 'secretor', 'antigenele ABO apar și în secreții (salivă)'],
  ['glicozil', 'glicozil-transferază', 'enzimă care atașează un zahăr pe antigen'],
  ['aglutin', 'aglutinine', 'anticorpii anti-A, anti-B din ser'],
  ['hemoliz', 'hemoliză', 'distrugerea hematiilor'],
  ['icter nuclear', 'icter nuclear', 'icter + bilirubină depusă în nucleii bazali'],
  ['hepatosplenomegal', 'hepatosplenomegalie', 'ficat și splină mărite'],
  ['neurofibromatoz', 'neurofibromatoză', 'boală AD cu tumori benigne ale nervilor și pete pe piele'],
  ['fenilcetonuri', 'fenilcetonurie', 'boală AR: nu se metabolizează fenilalanina'],
  ['hemocromatoz', 'hemocromatoză', 'boală AR: fier acumulat în organe'],
  ['acondroplazi', 'acondroplazie', 'nanism AD; letală la homozigotul dominant'],
  ['albinism', 'albinism', 'lipsa pigmentului (melanină), AR'],
  ['Duchenne', 'distrofia musculară Duchenne', 'boală XR cu slăbiciune musculară progresivă'],
  ['hipofosfatemic', 'rahitism hipofosfatemic', 'rahitism prin fosfat scăzut, rezistent la vitamina D (XD)'],
];

const SURSA = ['caietul (Csép, 2021) pag. 59–78', 'cartea 1 (Pașcanu) pag. 97–119'];

export const SLIDES = [
  // ---------------- COPERTA + HARTA ----------------
  {
    deckName: 'Genetică · LP 6 · Arborele genealogic, ereditatea monogenică, ABO și Rh',
    scene: 'cover6', anim: false, spec: 'Static: un arbore genealogic XR mic, pătratul Aa × aa (50% bolnavi), cele 5 tipuri de transmitere, grupele O, A, B, AB și Rh.',
    kick: 'Genetică · LP 6 · Modulul 2', title: 'Cum se moștenește o boală: îl desenezi, îi afli mecanismul, îi calculezi riscul',
    hud: SURSA,
    points: [
      { h: 'Arborele genealogic', d: ['ancheta familială, simbolurile, probandul'] },
      { h: 'Riscul la copii', d: ['testul Punnett, tabelele de segregare'] },
      { h: 'Cele 5 tipuri de transmitere', d: ['AD, AR, XD, XR, legată de Y'] },
      { h: 'Grupele sanguine', d: ['ABO (locusul H, Bombay, secretor) și Rh; excluderea paternității'] },
    ],
  },
  {
    scene: 'guide2', anim: false, spec: 'Static: 7 benzi cu părțile deck-ului și intervalele de slide-uri; jos, caseta cu aplicațiile practice.',
    sceneOpts: { rows: [['Așa arată testul', 'slide-urile 3–4'], ['Test-surpriză · baza', '5–10'], ['A · Arborele genealogic', '11–13'], ['B · Ereditatea monogenică', '14–20'], ['C · ABO și Rh', '21–24'], ['Exercițiile din caiet', '25–26'], ['Recapitulare', '27']], hot: [0, 1], groups: [[0, 1], [2, 3, 4], [5]], apps: ['desenezi arborele\ndin anchetă', 'riscul la copii\n(Punnett)', 'paternitate\nABO / Rh'] },
    kick: 'Înainte să începi', title: 'Ultimul LP: e și cel mai „de calculat” la oral',
    hud: ['caietul pag. 59–78 · cartea 1 pag. 97–119'],
    points: [
      { h: 'După LP 6', d: ['nu mai urmează alt LP, deci probabil nici test-surpriză; slide-urile 3–10 rămân baza pe scurt'] },
      { h: 'Examenul final de LP (oral)', d: ['aici se cere mult să !!rezolvi!!: desenezi arborele, recunoști mecanismul, calculezi riscul, judeci paternitatea'] },
      { h: 'Exercițiile din caiet', d: ['rezolvate pe slide-urile 25–26'] },
    ],
    xtra: 'Tematica oficială are deocamdată doar LP 1–2. Pentru LP 6 am luat ce a rămas din caiet după tehnicile moleculare: arborele genealogic, ereditatea monogenică și grupele ABO / Rh (pag. 59–78), plus capitolele IX–X din cartea 1. Nomenclatura, bazele de date și exercițiile de cariotipare (pag. 79–96) nu sunt incluse. Dacă la LP 6 se face altceva, deck-ul se corectează.',
  },

  // ---------------- AȘA ARATĂ TESTUL ----------------
  {
    scene: 'testFmt', anim: false, spec: 'Static: foaia testului, ceasul, o grilă construită din caracteristicile transmiterii AR din caiet, două variante corecte; pe punctul 3 apare banda roșie.',
    sceneOpts: { qn: 4, q: 'Transmiterea autozomal recesivă:', opts: ['este discontinuă', 'doi părinți afectați pot avea copii sănătoși', 'consangvinitatea crește riscul', 'afectează mai ales băieții'], ok: [0, 2], foot: '1, 2 sau 3 variante corecte · totul sau nimic' },
    kick: 'Așa arată testul', title: '9 grile în 10 minute, după formatul de până acum',
    hud: ['formatul testelor din 24.11 și 8.12'],
    points: [
      { h: 'Formatul', d: ['foaie tipărită: **9 întrebări**, variante A–D; ~10 minute; V1 și V2'] },
      { h: 'Câte variante sunt corecte', d: ['de obicei 1–2, uneori 3', 'aici A și C; B e capcana: la AR doi părinți bolnavi au !!doar copii bolnavi!!'] },
      { h: 'Totul sau nimic (după colegi)', d: ['punctul se ia doar dacă bifezi !!exact variantele corecte!!'] },
      { h: 'De unde vin întrebările', d: ['caracteristicile fiecărui tip de transmitere și exercițiile de calcul'] },
    ],
    xtra: 'Grila din desen e construită de noi din caiet, ca exemplu; nu e o întrebare dintr-un test real.',
  },
  {
    scene: 'recap6', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Așa arată testul · capcanele', title: 'Unde se greșește la LP 6',
    table: {
      head: ['Nu confunda', 'Diferența'],
      rows: [
        ['consultand vs. proband', 'consultandul cere sfatul; probandul e bolnavul care aduce familia; pot fi !!aceeași persoană!!'],
        ['doi părinți bolnavi', 'AD și XD: pot avea copii sănătoși (la XD doar băieți); AR și XR: !!nu!!'],
        ['de la tată la fiu', 'posibil la AD; imposibil la XD și XR; la Y: obligatoriu, la toți fiii'],
        ['cine e afectat mai des', 'XD = femeile; XR = !!bărbații!!; AD și AR = egal'],
        ['riscul tipic', 'AD 50% (Aa × aa); AR 25% (Aa × Aa); XR 50% din băieți (mamă purtătoare)'],
        ['grupa O la copil', 'imposibilă dacă un părinte e AB (!!excepție: Bombay!!)'],
        ['Rh', 'Rh+ = DD sau Dd; Rh− = obligatoriu dd; doi părinți Rh− au doar copii Rh−'],
      ],
    },
  },

  // ---------------- TEST-SURPRIZĂ · BAZA ----------------
  {
    scene: 'symbols', anim: false, sceneOpts: { map: [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15]] },
    spec: 'Static: 16 plăcuțe cu simbolurile arborelui genealogic (pătrat, cerc, romb, afectat, heterozigot dedus, purtătoare cu punct, decedat, avort, sarcină, proband cu săgeată, adoptat, gemeni, căsătorie, consangvinitate, fratrie, numerotarea); se aprind cele 4 ale punctului.',
    kick: 'Test-surpriză · baza 1 din 6', title: 'Arborele genealogic: anchetă + simboluri',
    hud: ['caietul pag. 59–60 · cartea 1 pag. 97–99'],
    points: [
      { h: 'Două etape', d: ['!!ancheta familială!! (interoghezi toți membrii: ascendent, descendent, colateral), apoi reprezentarea grafică cu simboluri'] },
      { h: 'Consultand vs. proband', d: ['consultandul cere sfatul genetic; probandul (caz index, propositus) = persoana afectată care aduce familia la genetician', 'pot fi !!aceeași persoană!!'] },
      { h: 'Simbolurile', d: ['unice, folosite la fel în toată lumea (recomandările NSGC); probandul are săgeată'] },
      { h: 'Numerotarea', d: ['generațiile cu !!cifre romane!!, persoanele cu cifre arabe: ex. II/3'] },
    ],
  },
  {
    scene: 'punnett', anim: false, sceneOpts: { mode: 'AD', p1: ['A', 'a'], p2: ['a', 'a'], l1: 'bolnav', l2: 'sănătos', res: 'risc 50% la fiecare copil', foot: 'boli AD: hipercolesterolemia familială, neurofibromatoza tip 1, polichistoza renală de tip adult, Marfan' },
    spec: 'Static: pătratul Punnett Aa × aa: gameții A, a (roz) și a, a (albastru); 2 căsuțe Aa roșii (bolnav), 2 aa verzi (sănătos); jos, riscul de 50% și exemplele.',
    kick: 'Test-surpriză · baza 2 din 6', title: 'Autozomal dominant: o alelă ajunge, riscul tipic e 50%',
    hud: ['caietul pag. 63'],
    points: [
      { h: 'Cine e bolnav', d: ['alela A pe un autozom: bolnavi sunt !!AA și Aa!!'] },
      { h: 'Caracteristici', d: ['transmitere !!continuă!!, din generație în generație; un părinte al copilului bolnav e în general afectat', 'doi părinți afectați pot avea copii sănătoși; rudele sănătoase nu transmit boala; sexele egal afectate'] },
      { h: 'Riscul și exemplele', d: ['risc de recurență mare, !!50–100%!!', 'hipercolesterolemia familială, neurofibromatoza tip 1, polichistoza renală tip adult, sindromul Marfan'] },
    ],
  },
  {
    scene: 'punnett', anim: false, sceneOpts: { mode: 'AR', p1: ['A', 'a'], p2: ['A', 'a'], l1: 'purtător', l2: 'purtător', res: 'risc 25% bolnav · 50% purtători', foot: 'boli AR: hemocromatoza, fibroza chistică, fenilcetonuria' },
    spec: 'Static: pătratul Punnett Aa × Aa: AA verde, două Aa galbene (purtători), aa roșu (bolnav); jos, riscul de 25% și exemplele.',
    kick: 'Test-surpriză · baza 3 din 6', title: 'Autozomal recesiv: părinți sănătoși, purtători, risc 25%',
    hud: ['caietul pag. 64'],
    points: [
      { h: 'Cine e bolnav', d: ['doar homozigotul recesiv !!aa!!'] },
      { h: 'Caracteristici', d: ['transmitere !!discontinuă!!; părinții unui copil bolnav sunt de obicei sănătoși, dar purtători → risc 25%', 'doi părinți afectați !!nu pot avea copii sănătoși!!; consangvinitatea crește riscul; sexele egal afectate'] },
      { h: 'Exemple', d: ['hemocromatoza, fibroza chistică, fenilcetonuria'] },
    ],
  },
  {
    scene: 'punnett', anim: false, sceneOpts: { mode: 'XR', p1: ['Xᴬ', 'Xᵃ'], p2: ['Xᴬ', 'Y'], l1: 'mama purtătoare', l2: 'tatăl sănătos', res: '50% din băieți bolnavi · 50% din fete purtătoare', foot: 'boli XR: distrofia musculară Duchenne, hemofilia A și B' },
    spec: 'Static: pătratul Punnett XᴬXᵃ × XᴬY: XᴬXᴬ verde, XᴬXᵃ galben (purtătoare), XᴬY verde, XᵃY roșu (băiat bolnav).',
    kick: 'Test-surpriză · baza 4 din 6', title: 'Recesiv legat de X: mama purtătoare, fiii bolnavi',
    hud: ['caietul pag. 66–67'],
    points: [
      { h: 'Cine e bolnav', d: ['bărbatul !!XᵃY!! (o singură alelă ajunge); femeia doar XᵃXᵃ; XᴬXᵃ = purtătoare sănătoasă'] },
      { h: 'Caracteristici', d: ['discontinuă, prin femei purtătoare; adesea bunicul sau unchiul matern afectat (!!transmitere în diagonală!!)', 'mama purtătoare → 50% din băieți bolnavi; nu se transmite de la tată la fiu; mai des la bărbați'] },
      { h: 'Exemple', d: ['distrofia musculară Duchenne, !!hemofilia A și B!!'] },
    ],
  },
  {
    scene: 'punnett', anim: false, sceneOpts: { mode: 'XD', p1: ['Xᵃ', 'Xᵃ'], p2: ['Xᴬ', 'Y'], l1: 'mama sănătoasă', l2: 'tatăl bolnav', res: 'toate fetele bolnave · niciun băiat', foot: 'boli XD: rahitism hipofosfatemic rezistent la vitamina D, sindrom Rett, incontinentia pigmenti' },
    spec: 'Static: pătratul Punnett XᵃXᵃ × XᴬY: ambele fete XᴬXᵃ roșii (bolnave), ambii băieți XᵃY verzi.',
    kick: 'Test-surpriză · baza 5 din 6', title: 'Dominant legat de X: tatăl bolnav dă boala tuturor fiicelor',
    hud: ['caietul pag. 64–65, 67 · cartea 1 pag. 109'],
    points: [
      { h: 'Cine e bolnav', d: ['oricine are alela Xᴬ: XᴬXᴬ, XᴬXᵃ, XᴬY'] },
      { h: 'Caracteristici', d: ['continuă; doi părinți bolnavi pot avea copii sănătoși, dar !!numai băieți!!; nu trece de la tată la fiu', 'mai frecventă la femei (mutația poate fi letală la bărbații hemizigoți); risc 50–100%'] },
      { h: 'Legat de Y (holandric)', d: ['de la tată la !!toți fiii!!, niciodată la fiice; caractere rare, fără importanță patologică deosebită (cartea 1)'] },
    ],
    xtra: 'Exemplele de boli XD din caiet: rahitismul familial hipofosfatemic rezistent la vitamina D, sindromul Rett, incontinentia pigmenti.',
  },
  {
    scene: 'abo', anim: false, sceneOpts: { map: [[0, 1], [2], [3], [2]] },
    spec: 'Static: precursor → (gena H, 19q) antigen H → (gena I, 9q) A1, A2, B; mesajul Bombay (hh); jos, tabelul fenotip → genotip și relațiile de dominanță.',
    kick: 'Test-surpriză · baza 6 din 6', title: 'ABO: întâi se face H, apoi H devine A sau B',
    hud: ['caietul pag. 73–75'],
    points: [
      { h: 'Doi loci în epistazie', d: ['locusul H (19q) și locusul I (9q); cu H (HH sau Hh) precursorul devine !!antigen H!!'] },
      { h: 'Alelele de la locusul I', d: ['A1, A2, B transformă H în antigen A1, A2, B; restul alelelor = 0', 'A1 dominant față de A2; A și B !!codominante!!; A1, A2, B dominante față de 0'] },
      { h: 'Fenotipul Bombay', d: ['hh: nu se face H, deci nici A, nici B → pare grupa O, oricare ar fi alelele de la I'] },
      { h: 'Rh', d: ['Rh+ = antigenul D: DD sau Dd; !!Rh− = dd!!'] },
    ],
  },

  // ---------------- A · ARBORELE GENEALOGIC ----------------
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Pe cine întrebi', ['ascendent: părinți, bunici, străbunici', 'descendent: copii, nepoți, strănepoți', 'colateral: frații', 'pornești de la consultand']], ['Ce notezi', ['nume, sex, vârstă', 'boli, condiții de viață și de muncă', 'decese: cauza, vârsta', 'sterilitate, avorturi, morți la naștere', 'căsătorii consangvine', 'la copii: sarcina, nașterea, dezvoltarea']]], map: [[0, [0, 1, 2, 3]], [1, [0, 1, 2, 3, 4]], [1, [5]]] },
    spec: 'Static: două coloane (pe cine întrebi, ce notezi); se aprind rândurile punctului.',
    kick: 'A · Ancheta familială', title: 'Ancheta: întrebi toată familia și notezi tot ce ține de boală',
    hud: ['caietul pag. 59 · cartea 1 pag. 97–98'],
    points: [
      { h: 'Pe cine', d: ['toți membrii disponibili, pornind de la consultand: în linie !!ascendentă, descendentă și colaterală!!'] },
      { h: 'Ce notezi', d: ['nume, sex, vârstă, boli, condiții de viață și muncă', 'antecedente heredo-colaterale: boli în familie, decese (cauză, vârstă), sterilitate, avorturi, mortinatalitate, !!căsătorii consangvine!!'] },
      { h: 'La copii', d: ['sarcina (boli, medicamente, teratogeni), nașterea (termen, greutate, Apgar), evoluția postnatală'] },
    ],
    xtra: 'Cartea 1 mai spune: ancheta se completează cu examen medical, investigații, documente medicale și fotografii; poate fi îngreunată de dispersia familiei sau de date ascunse; confidențialitatea se păstrează tot timpul.',
  },
  {
    scene: 'symbols', anim: false, sceneOpts: { map: [[0, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10], [11, 12, 13, 14, 15]] },
    spec: 'Static: aceleași 16 plăcuțe cu simboluri; se aprind grupurile punctului.',
    kick: 'A · Reprezentarea grafică', title: 'Simbolurile: forma spune sexul, culoarea spune boala',
    hud: ['cartea 1 pag. 98–99 · caietul pag. 60'],
    points: [
      { h: 'Persoanele', d: ['pătrat = bărbat, cerc = femeie, romb = sex neprecizat; plin = afectat', 'jumătate plin = heterozigot dedus; !!punct = purtătoare legată de X!!'] },
      { h: 'Evenimentele', d: ['bară oblică = deces; triunghi = avort spontan; sarcina în curs; probandul cu săgeată; adoptatul între paranteze'] },
      { h: 'Legăturile', d: ['linie de căsătorie, dublă la consangvinitate; linia fratriei; gemenii pornesc din același punct (cu bară: monozigoți)', 'generații cu cifre romane, persoane cu cifre arabe; orice simbol neconvențional se explică în legendă'] },
    ],
  },
  {
    scene: 'pedigree', anim: false, sceneOpts: { tree: 'HEM', title: 'caietul pag. 62, ex. 3 · hemofilie', map: [['i2'], ['ii1', 'ii3', 'ii4'], ['iii2'], ['iv2']] },
    spec: 'Static: arborele din exercițiul 3 (hemofilie) pe 4 generații: I/2 bolnav; fiicele II/1, II/3 și II/4 (gemene monozigote) cu punct de purtătoare dedusă; II/2 bolnav; III/1 decedat; III/2 bolnav căsătorit cu III/3; IV/1 băiat și sarcina IV/2 = proband cu săgeată. Se încercuiesc persoanele punctului.',
    kick: 'A · Arborele în practică', title: 'Ce vezi într-un arbore: natura ereditară, mecanismul, purtătorii deduși',
    hud: ['caietul pag. 59–62'],
    points: [
      { h: 'Ce îți arată arborele', d: ['natura ereditară a caracterului, !!mecanismul de transmitere!!, expresivitatea variabilă, cosegregarea cu alte boli'] },
      { h: 'Deduci genotipuri', d: ['fiicele unui bărbat hemofilic sunt !!obligatoriu purtătoare!! (primesc X-ul lui)'] },
      { h: 'Băiatul bolnav din II/1', d: ['confirmă: mama purtătoare → 50% din fii bolnavi'] },
      { h: 'Sarcina (proband)', d: ['III/2 bolnav, III/3 sănătoasă (necunoscut dacă e purtătoare): fiii primesc Y de la tată, deci boala ar veni doar dacă mama e purtătoare; fetele primesc toate X-ul lui, deci sunt !!cel puțin purtătoare!! (bolnave doar dacă și mama e purtătoare)'] },
    ],
    xtra: 'Desenul urmează enunțul din caiet; numerele de lângă simboluri sunt cele din enunț (soțul lui II/1 = II/5). Purtătoarele (punct) sunt deduse, nu testate.',
  },

  // ---------------- B · EREDITATEA MONOGENICĂ ----------------
  {
    scene: 'cards', anim: false,
    sceneOpts: { cards: [['Gena, locusul, alelele', ['gena: secvență de ADN pentru un caracter', 'locus: poziția genei pe cromozom', 'alele: variante ale genei, același locus']], ['Genotip, fenotip', ['genotip: constituția genetică', 'fenotip: caracterele organismului', 'homo- / heterozigot; hemizigot']], ['Dominant, recesiv', ['dominant: se exprimă și heterozigot', 'recesiv: doar homozigot', 'semidominanță: fenotip intermediar']], ['Codominanță, epistazie', ['codominanță: ambele alele (ex. AB, HLA)', 'epistazie: o genă suprimă alta', '50% AD · 30% AR · ~10% legat de X']]], map: [[0], [1], [2], [3]] },
    spec: 'Static: patru carduri cu termenii de bază din cartea 1; se aprinde cardul punctului.',
    kick: 'B · Termenii', title: 'Vocabularul de care ai nevoie ca să explici orice transmitere',
    hud: ['cartea 1 pag. 100–101'],
    points: [
      { h: 'Gena, locusul, alelele', d: ['locus = poziția genei pe cromozom; alele = variante ale aceleiași gene, pe același locus'] },
      { h: 'Genotip și fenotip', d: ['homozigot = două alele identice; heterozigot = diferite; !!hemizigot!! = o singură alelă (genele de pe X la bărbat)'] },
      { h: 'Dominant și recesiv', d: ['dominant = se exprimă și la heterozigot; recesiv = doar la homozigot; semidominanță = heterozigot intermediar'] },
      { h: 'Codominanță și epistazie', d: ['codominanță: se exprimă ambele alele (grupele sanguine, HLA); epistazie: o genă suprimă o altă genă nealelă', 'dintre bolile monogenice: !!50% AD, 30% AR, ~10% legate de X!!'] },
    ],
  },
  {
    scene: 'segTab', anim: false,
    sceneOpts: { title: 'Autozomal dominant · tabelul din caiet', head: ['Părinții', 'Copiii', '% bolnavi'], rows: [['AA × AA', '4 AA', '100'], ['AA × Aa', '2 AA + 2 Aa', '100'], ['AA × aa', '4 Aa', '100'], ['Aa × Aa', '1 AA + 2 Aa + 1 aa', '75'], ['Aa × aa', '2 Aa + 2 aa', '50'], ['aa × aa', '4 aa', '0']], hi: 2, map: [[4], [3], [0, 1, 2, 5]] },
    spec: 'Static: tabelul de segregare AD din caiet (6 rânduri, procentul de bolnavi evidențiat); se aprind rândurile punctului.',
    kick: 'B · Autozomal dominant', title: 'AD: cel mai des un părinte Aa cu unul aa, adică 50%',
    hud: ['caietul pag. 63 · cartea 1 pag. 101–103'],
    points: [
      { h: 'Cazul tipic', d: ['Aa × aa → !!50%!! bolnavi'] },
      { h: 'Doi părinți bolnavi', d: ['Aa × Aa → 75% bolnavi și 25% sănătoși (copii aa)'] },
      { h: 'Restul', d: ['un părinte AA → 100%; aa × aa → 0%'] },
    ],
    why: 'Cartea 1 adaugă excepțiile care „strică” regulile AD: !!penetranța incompletă!! (nu toți purtătorii fac boala), expresivitatea variabilă (nu toți bolnavii o au la fel), debutul tardiv și mutațiile de novo.',
  },
  {
    scene: 'segTab', anim: false,
    sceneOpts: { title: 'Autozomal recesiv · tabelul din caiet', head: ['Părinții', 'Copiii', '% bolnavi'], rows: [['aa × aa', '4 aa', '100'], ['Aa × aa', '2 Aa + 2 aa', '50'], ['Aa × Aa', '1 AA + 2 Aa + 1 aa', '25'], ['AA × aa', '4 Aa', '0'], ['AA × Aa', '2 AA + 2 Aa', '0'], ['AA × AA', '4 AA', '0']], hi: 2, map: [[2], [1, 3], [0], [3, 4, 5]] },
    spec: 'Static: tabelul de segregare AR din caiet (6 rânduri); se aprind rândurile punctului.',
    kick: 'B · Autozomal recesiv', title: 'AR: doi purtători sănătoși dau 25% copii bolnavi',
    hud: ['caietul pag. 64'],
    points: [
      { h: 'Cazul tipic', d: ['Aa × Aa (ambii purtători, sănătoși) → !!25%!! bolnavi, 50% purtători'] },
      { h: 'Un părinte bolnav', d: ['aa × Aa → 50%; aa × AA → 0% bolnavi, dar !!toți copiii purtători!!'] },
      { h: 'Doi părinți bolnavi', d: ['aa × aa → 100%: nu pot avea copii sănătoși'] },
      { h: 'Restul', d: ['un părinte AA → 0% bolnavi'] },
    ],
  },
  {
    scene: 'segTab', anim: false,
    sceneOpts: { title: 'Dominant legat de X · tabelul din caiet', head: ['Părinții', 'Fete bolnave %', 'Băieți bolnavi %'], rows: [['XᴬXᴬ × XᴬY', '100', '100'], ['XᴬXᴬ × XᵃY', '100', '100'], ['XᴬXᵃ × XᴬY', '100', '50'], ['XᴬXᵃ × XᵃY', '50', '50'], ['XᵃXᵃ × XᴬY', '100', '0'], ['XᵃXᵃ × XᵃY', '0', '0']], map: [[4], [3], [2], [0, 1, 5]] },
    spec: 'Static: tabelul de segregare XD din caiet (procente separat la fete și băieți); se aprind rândurile punctului.',
    kick: 'B · Dominant legat de X', title: 'XD: uită-te separat la fete și la băieți',
    hud: ['caietul pag. 64–65'],
    points: [
      { h: 'Tatăl bolnav, mama sănătoasă', d: ['XᵃXᵃ × XᴬY → !!100% din fete, 0% din băieți!!'] },
      { h: 'Mama heterozigotă, tatăl sănătos', d: ['XᴬXᵃ × XᵃY → 50% din fete și 50% din băieți'] },
      { h: 'Ambii bolnavi', d: ['XᴬXᵃ × XᴬY → toate fetele, 50% din băieți: copiii sănătoși pot fi !!doar băieți!!'] },
      { h: 'Mama homozigotă bolnavă', d: ['XᴬXᴬ → 100% din copii, oricare ar fi tatăl'] },
    ],
  },
  {
    scene: 'segTab', anim: false,
    sceneOpts: { title: 'Recesiv legat de X · tabelul din caiet', head: ['Părinții', 'Fete bolnave %', 'Băieți bolnavi %'], rows: [['XᵃXᵃ × XᵃY', '100', '100'], ['XᵃXᵃ × XᴬY', '0', '100'], ['XᴬXᵃ × XᵃY', '50', '50'], ['XᴬXᵃ × XᴬY', '0', '50'], ['XᴬXᴬ × XᵃY', '0', '0'], ['XᴬXᴬ × XᴬY', '0', '0']], map: [[3], [4], [1], [0, 2]] },
    spec: 'Static: tabelul de segregare XR din caiet; se aprind rândurile punctului.',
    kick: 'B · Recesiv legat de X', title: 'XR: mama purtătoare e cheia, tatăl bolnav nu dă boala fiilor',
    hud: ['caietul pag. 66–67 · cartea 1 pag. 107–109'],
    points: [
      { h: 'Mama purtătoare, tatăl sănătos', d: ['XᴬXᵃ × XᴬY → !!50% din băieți bolnavi!!, 50% din fete purtătoare'] },
      { h: 'Tatăl bolnav, mama sănătoasă', d: ['XᴬXᴬ × XᵃY → niciun copil bolnav, dar !!toate fetele purtătoare!!'] },
      { h: 'Mama bolnavă', d: ['XᵃXᵃ × XᴬY → toți băieții bolnavi, fetele purtătoare'] },
      { h: 'Fata bolnavă', d: ['apare doar dacă tatăl e bolnav și mama purtătoare (50% din fete) sau bolnavă'] },
    ],
  },
  {
    scene: 'modes', anim: false, sceneOpts: { map: [[0], [1], [2], [3]] },
    spec: 'Static: patru arbori mici, desenați după caracteristicile din caiet: AD (tată bolnav → fiu și fiică bolnavi, apoi nepot bolnav), AR (părinți sănătoși, o fiică bolnavă), XD (tată bolnav → toate fetele bolnave, băieții sănătoși), XR (mamă purtătoare cu punct → fiu bolnav, fiică purtătoare → nepot bolnav).',
    kick: 'B · Recunoști mecanismul', title: 'Patru arbori, patru semnături: cum recunoști mecanismul la oral',
    hud: ['caietul pag. 63–68'],
    points: [
      { h: 'AD', d: ['bolnavi în !!fiecare generație!!, ambele sexe, tatăl poate da boala fiului'] },
      { h: 'AR', d: ['sare generații: părinți sănătoși cu copil bolnav; caută consangvinitatea'] },
      { h: 'XD', d: ['tatăl bolnav → !!toate fiicele bolnave, niciun fiu!!; mai multe femei bolnave'] },
      { h: 'XR', d: ['aproape numai bărbați bolnavi, prin mame purtătoare; bunic → nepot (diagonală)'] },
    ],
    say: 'Mecanismul îl recunosc din arbore: transmiterea continuă și ambele sexe sugerează AD, generațiile sărite AR, tatăl bolnav cu toate fiicele bolnave XD, iar bărbații bolnavi prin mame purtătoare XR.',
  },
  {
    scene: 'cards', anim: false,
    sceneOpts: { cards: [['Riscul teoretic', ['după genotipul părinților', 'testul Punnett / tabelele', 'genotip necunoscut → probabilități']], ['Hardy-Weinberg', ['p + q = 1', 'p² + 2pq + q² = 1', 'q² = frecvența bolii (AR)']], ['Albinism: 1 / 10.000', ['q² = 1/10.000 → q = 1/100', '2pq ≈ 1/50 heterozigoți', 'cuplu de heterozigoți: ≈ 1/2500']], ['Acondroplazie × acondroplazie', ['Aa × Aa', 'AA letal (25% din concepții)', 'din copiii vii: 2/3 bolnavi, 1/3 sănătoși']]], map: [[0], [1], [2], [3]] },
    spec: 'Static: patru carduri despre calculul riscului (teoretic, Hardy-Weinberg, exemplul albinismului, acondroplazia); se aprinde cardul punctului.',
    kick: 'B · Calculezi riscul', title: 'Riscul: din genotipuri, iar dacă nu le știi, din frecvența bolii',
    hud: ['caietul pag. 67, 70'],
    points: [
      { h: 'Riscul teoretic', d: ['se calculează din genotipul părinților; dacă genotipul nu se știe, aplici !!teorema probabilităților!! și frecvența purtătorilor din populație'] },
      { h: 'Legea Hardy-Weinberg', d: ['p + q = 1; p² + 2pq + q² = 1; la o boală AR, frecvența bolii = !!q²!!'] },
      { h: 'Ex. 5 · albinismul (1/10.000)', d: ['q = 1/100, p ≈ 99/100 → heterozigoți 2pq ≈ !!1/50!!; cuplu de heterozigoți ≈ 1/50 × 1/50 = 1/2500'] },
      { h: 'Ex. 6 · doi părinți cu acondroplazie', d: ['Aa × Aa: AA letal (25%), Aa bolnavi (50%), aa sănătoși (25%) → din copiii născuți vii, !!2/3 bolnavi!!'] },
    ],
    xtra: 'Calculele de la ex. 5 și 6 sunt făcute de noi după formulele din caiet (răspunsul nu e tipărit). Riscul ca un copil al cuplului de heterozigoți să fie bolnav ar fi 1/2500 × 1/4 = 1/10.000, adică exact frecvența bolii.',
  },

  // ---------------- C · ABO ȘI RH ----------------
  {
    scene: 'abo', anim: false, sceneOpts: { map: [[0, 1], [2], [2], [3]] },
    spec: 'Static: aceeași schemă ABO; se aprind pașii punctului.',
    kick: 'C · Genetica ABO', title: 'Patru fenotipuri ABO din două gene: H și I',
    hud: ['caietul pag. 73–74 · cartea 1 pag. 115–117'],
    points: [
      { h: 'Gena H (19q)', d: ['alela dominantă H face o glicozil-transferază (cartea 1: fucozil-transferază) → precursorul devine !!antigen H!!'] },
      { h: 'Gena I (9q)', d: ['două alele din seriile A și B; A1, A2, B transformă H în A1, A2, B; restul = 0'] },
      { h: 'Fenotip → genotip', d: ['O = 00; A1 = A1A1, A1A2, A10; A2 = A2A2, A20; B = BB, B0; A1B; A2B (toate cu HH sau Hh)'] },
      { h: 'Bombay', d: ['!!hh!! + orice alele de la I → fenotip O; de aceea H și I sunt în epistazie'] },
    ],
    xtra: 'Cartea 1: grupele ABO au fost descoperite în 1900 de Karl Landsteiner; antigenele (aglutinogenele) de pe hematii au în ser aglutininele opuse (anti-A, anti-B); ABO și Rh sunt singurele cu importanță practică (transfuzii, transplant, boala hemolitică a nou-născutului).',
  },
  {
    scene: 'cards', anim: false,
    sceneOpts: { cards: [['Bombay', ['hh: nu se face H', 'nici A, nici B, chiar dacă alelele există', 'doi părinți O pot avea copil A']], ['Secretor', ['locusul Se / se', 'secretor: SeSe sau Sese', 'nesecretor: sese', 'antigenele apar și în secreții']]], map: [[0], [0], [1]] },
    spec: 'Static: două carduri, Bombay și secretor; se aprinde cardul punctului.',
    kick: 'C · Bombay și secretor', title: 'Excepția Bombay și antigenele din secreții',
    hud: ['caietul pag. 74–75'],
    points: [
      { h: 'Fenotipul Bombay', d: ['hh: fără antigen H, deci fără A și B → apare ca grupa O'] },
      { h: 'De ce contează', d: ['schimbă regulile de paternitate: doi părinți O(I), unul Bombay, pot avea un copil A(II)', 'ex. din caiet: !!Hh;00 × hh;A0 → O(I) și A(II)!!'] },
      { h: 'Secretor', d: ['alt locus: Se dominant; secretor = SeSe sau Sese, !!nesecretor = sese!!; la secretori antigenele apar și în secreții'] },
    ],
  },
  {
    scene: 'segTab', anim: false,
    sceneOpts: { title: 'ABO · ce copii pot avea părinții (caietul)', head: ['Părinții', 'Copiii posibili', 'Imposibil'], rows: [['O × O', 'O', 'A, B, AB'], ['O × A', 'O, A', 'B, AB'], ['O × AB', 'A, B', 'O, AB'], ['A × B', 'O, A, B, AB (AO × BO)', '—'], ['A × AB', 'A, B, AB', 'O'], ['AB × AB', 'A, B, AB', 'O']], hi: 1, map: [[0, 1], [2, 4, 5], [3]] },
    spec: 'Static: tabelul cu fenotipurile părinților și copiii posibili / imposibili (rezumat din caiet); se aprind rândurile punctului.',
    kick: 'C · Excluderea paternității', title: 'Paternitatea se poate exclude, nu se poate dovedi',
    hud: ['caietul pag. 74'],
    points: [
      { h: 'Un părinte O', d: ['O × O → doar O; O × A → O sau A'] },
      { h: 'Un părinte AB', d: ['!!nu poate avea copil O!!; O × AB → doar A sau B (niciodată O sau AB)'] },
      { h: 'A × B', d: ['pot da toate grupele, dacă sunt AO × BO'] },
    ],
    why: 'Pe baza ABO, paternitatea poate fi doar exclusă: un copil compatibil nu dovedește că bărbatul e tatăl. Excepția de reținut e fenotipul Bombay.',
  },
  {
    scene: 'steps', anim: false,
    sceneOpts: { title: 'Boala hemolitică a nou-născutului (cartea 1)', steps: ['mama Rh− (dd), fătul Rh+ (tatăl DD: 100%, Dd: 50%)', 'prima sarcină: puține hematii fetale trec, fătul nu e afectat', 'la naștere / avort trec multe hematii → mama face anti-D', 'limfocitele B cu memorie rețin antigenul D', 'sarcina următoare: anti-D de tip IgG trec placenta → hemoliză', 'nou-născutul: anemie, icter nuclear, hepatosplenomegalie', 'profilaxie: imunoglobuline anti-D la femeia Rh− neimunizată'], map: [[0], [1, 2, 3], [4, 5], [6]] },
    spec: 'Static: cei 7 pași ai bolii hemolitice a nou-născutului, de la mama Rh− la profilaxie; se aprind pașii punctului.',
    kick: 'C · Sistemul Rh', title: 'Rh: mama dd, fătul Rh+, problema apare la a doua sarcină',
    hud: ['caietul pag. 75 · cartea 1 pag. 118–120'],
    points: [
      { h: 'Genetica Rh', d: ['antigenul D: Rh+ = !!DD sau Dd!!, Rh− = dd (alt locus autozomal)', 'cartea 1: 3 loci înlănțuiți pe 1p34 (C, D, E); Rh+ 85%, Rh− 15% în Europa'] },
      { h: 'Imunizarea', d: ['persoanele Rh− nu au anti-D natural; îl fac după transfuzie, transplant sau o !!primă sarcină cu făt Rh+!!'] },
      { h: 'Boala hemolitică a nou-născutului', d: ['la sarcina următoare anti-D de tip IgG trec placenta → hemoliză; triada: anemie, icter nuclear, hepatosplenomegalie'] },
      { h: 'Profilaxia', d: ['primară: imunoglobuline anti-D la femeia Rh− neimunizată', 'ABO: mama O, fătul A / B / AB → anticorpi IgM, forme ușoare'] },
    ],
  },

  // ---------------- EXERCIȚIILE ----------------
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Arborii (pag. 60–62)', ['ex. 1: neurofibromatoză → AD', 'ex. 2: fibroză chistică → AR', 'ex. 3: hemofilie → XR (slide-ul 13)']], ['Ereditatea (pag. 67–72)', ['1. NF1, un părinte bolnav: 50%', '3. fenilcetonurie aa × AA: 0% bolnavi', '5. albinism: 2pq ≈ 1/50', '6. acondroplazie: 2/3 din copiii vii', '7. hemofilie: sarcina 25% (băiat 50%)', '8. fenilcetonurie: sarcina 25%']]], map: [[0, [0, 1, 2]], [1, [0, 1]], [1, [2, 3]], [1, [4, 5]]] },
    spec: 'Static: două coloane cu răspunsurile la exercițiile de arbore și de ereditate; se aprind răspunsurile punctului.',
    kick: 'Exercițiile din caiet · ereditatea', title: 'Arborii și riscurile din caiet, rezolvate',
    hud: ['caietul pag. 60–72'],
    points: [
      { h: 'Arborii (ex. 1–3)', d: ['desenezi din enunț; mecanismul îl știi din boală: neurofibromatoza !!AD!!, fibroza chistică AR, hemofilia XR'] },
      { h: 'Ex. 1 și 3 (Punnett)', d: ['NF1, un părinte bolnav: Aa × aa → !!50%!!', 'fenilcetonurie: aa × AA → 0% bolnavi, toți purtători (aa × Aa → 50%)'] },
      { h: 'Ex. 5 și 6', d: ['albinism: 2pq ≈ 1/50; cuplu de heterozigoți ≈ 1/2500', 'acondroplazie × acondroplazie: 25% AA letal → din copiii vii 2/3 bolnavi'] },
      { h: 'Ex. 7 și 8 (arbori cu risc)', d: ['hemofilie: mama unui băiat hemofilic e !!purtătoare!! → sarcina 25% (50% dacă e băiat); fiul bolnav cu femeie sănătoasă → copii sănătoși, fiicele purtătoare', 'fenilcetonurie: părinții unui copil bolnav sunt purtători → sarcina 25%'] },
    ],
    xtra: 'Ex. 2 și 4 se rezolvă pe desenele din caiet, la LP. La ex. 8, riscul copiilor băiatului bolnav depinde de soție: dacă nu e purtătoare, 0% bolnavi (toți purtători); dacă e purtătoare, 50%. La ex. 8, III/1 și III/2 ies veri primari (fiul băiatului și una dintre gemene): căsătorie consangvină, de desenat cu linie dublă. Riscurile sunt calculate de noi după regulile din caiet.',
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Ex. 1–3', ['1. copil O, mama A, tatăl B: posibil (AO × BO)', '2. ambii Rh−, copil Rh+: tatăl exclus', '3. mama AB: copilul O/Rh+ e adoptat']], ['Ex. 4–5', ['4. copilul 3 (A1) e adoptat: nimeni nu are A1', '4. copilul 1 (O): posibil doar dacă e Bombay', '5. bărbatul AB poate fi tatăl copilului B', '5. atunci mama e A0']]], map: [[0, [0]], [0, [1, 2]], [1, [0, 1]], [1, [2, 3]]] },
    spec: 'Static: două coloane cu răspunsurile la exercițiile ABO / Rh; se aprind răspunsurile punctului.',
    kick: 'Exercițiile din caiet · ABO și Rh', title: 'Paternitatea pe tabla de șah: exercițiile rezolvate',
    hud: ['caietul pag. 75–78'],
    points: [
      { h: 'Ex. 1', d: ['copil O(I), mama A(II), tatăl B(III): !!posibil!!, dacă sunt AO × BO (fiecare dă un 0)'] },
      { h: 'Ex. 2 și 3', d: ['ambii părinți Rh− (dd), copil Rh+ → !!paternitatea e exclusă!!', 'mama AB, tatăl O: copilul !!O/Rh+ e adoptat!! (mama dă A sau B)'] },
      { h: 'Ex. 4', d: ['mama A2B Sese Dd, tatăl BB sese Dd (din bunici)', 'copilul 3 (A1) e adoptat; copilul 1 (O) e posibil doar dacă e Bombay'] },
      { h: 'Ex. 5', d: ['bărbatul AB poate fi tatăl copilului B; atunci mama e !!A0!!'] },
    ],
    xtra: 'Ex. 1: posibil dacă părinții sunt AO × BO. Ex. 2: A2 e posibil (mama A1A2), dar Rh-ul exclude tatăl. Ex. 3: A/Rh− e posibil dacă mama e Dd; copilul O e exclus după regulile obișnuite (teoretic, doar fenotipul Bombay l-ar face posibil). Ex. 4: mama e Sese (bunicul nesecretor) și Dd (bunica Rh−); tatăl e BB (bunica BB) și Dd; copilul 2 (A2B, Rh+, secretor) e compatibil. Copilul 1 ar fi „O” prin fenotip Bombay: are nevoie de câte o alelă h de la fiecare părinte, deci ambii părinți ar trebui să fie Hh. Raționamentul e al nostru, după regulile din caiet; în enunț Bombay nu e pomenit direct, dar e pus în caiet chiar înaintea exercițiilor.',
  },

  // ---------------- RECAPITULARE ----------------
  {
    scene: 'recap6', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Recapitulare', title: 'Tot LP-ul pe o pagină',
    table: {
      head: ['Tema', 'Ce ții minte'],
      rows: [
        ['Arborele', 'anchetă (ascendent, descendent, colateral) + simboluri; probandul cu săgeată; generații cu cifre romane'],
        ['AD', 'AA, Aa bolnavi; continuă; Aa × aa = 50%; hipercolesterolemie familială, NF1, polichistoză renală adult, Marfan'],
        ['AR', 'doar aa; discontinuă; Aa × Aa = 25%; consangvinitate; hemocromatoză, fibroză chistică, fenilcetonurie'],
        ['XD', 'mai des femei; tatăl bolnav → toate fiicele; rahitism hipofosfatemic, Rett, incontinentia pigmenti'],
        ['XR', 'mai des bărbați; mama purtătoare → !!50% din băieți!!; diagonală; Duchenne, hemofilie A și B'],
        ['Y', 'de la tată la toți fiii'],
        ['ABO', 'H (19q) + I (9q), epistazie; A1 > A2 > 0, A și B codominante; Bombay hh; secretor Se'],
        ['Rh', 'Rh+ DD / Dd, Rh− dd; boala hemolitică: mama dd, a doua sarcină cu făt Rh+'],
      ],
    },
  },
];

// ================= SECȚIUNEA DE RECAPITULARE (adăugată 10.12.2026) =================
// Din ea înveți singur în zilele de recap din calendar (linkul duce direct la primul ei slide).
// Start → cele 2 slide-uri de oral ale LP-ului (copiate din genetica-recap-anim) → capcanele → tot LP-ul pe o pagină.
import { ORAL, GLOS_ADD, TERMS_ADD } from './rec_oral.js';
{
  const N = 6;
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
