// Genetică LP 6 (Modulul 2): arborele genealogic, ereditatea monogenică, ABO și Rh. PE NIVELURI, pe motorul comun.
// Sursa: caietul „Genetică medicală pentru studenți – lucrări practice” (Csép et al., 2021) pag. 59–78;
// completat cu cartea 1 (Pașcanu, Csép, Mureșan, „Aplicații practice în genetica umană”), cap. IX–X, pag. 97–119.
// Lucrarea nu are pagini în tematica oficială. Conținutul e cel verificat din deck-ul vechi (genetica-lp06-anim), scurtat.
// Stațiile: o problemă de același tip cu exercițiile din caiet, cu date noi. Nu există barem: noțiunile sunt pașii rezolvării.
// `xtra` = avertisment scurt (chenarul albastru), nu materie.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['AD', 'autozomal dominant'], ['AR', 'autozomal recesiv'], ['XD', 'dominant legat de X'], ['XR', 'recesiv legat de X'],
  ['NSGC', 'societatea națională a consilierilor genetici (SUA)'], ['ADN', 'acidul dezoxiribonucleic'], ['HLA', 'antigene leucocitare umane'], ['IgG', 'imunoglobuline G (trec placenta)'], ['IgM', 'imunoglobuline M (nu trec placenta)'],
  ['Rh', 'sistemul de grup sanguin Rhesus'], ['Rh+', 'are antigenul D'], ['Rh−', 'nu are antigenul D'], ['Rh-', 'nu are antigenul D'], ['D', 'antigenul D / alela D (Rh+)'], ['d', 'alela d (Rh−)'], ['DD', 'homozigot Rh+'], ['Dd', 'heterozigot Rh+'], ['dd', 'homozigot Rh−'],
  ['ABO', 'sistemul de grup sanguin ABO'], ['O(I)', 'grupa O'], ['A(II)', 'grupa A'], ['B(III)', 'grupa B'], ['AB(IV)', 'grupa AB'], ['A1', 'subgrupa A1'], ['A2', 'subgrupa A2'], ['A1B', 'grupa A1B'], ['A2B', 'grupa A2B'], ['AB', 'grupa AB'], ['A1A1', 'genotip A1A1'], ['A1A2', 'genotip A1A2'], ['A10', 'genotip A1 + 0'], ['A2A2', 'genotip A2A2'], ['A20', 'genotip A2 + 0'], ['A0', 'genotip A + 0'], ['AO', 'genotip A + O'], ['BO', 'genotip B + O'], ['B0', 'genotip B + 0'], ['BB', 'genotip BB'], ['NF1', 'neurofibromatoza tip 1'],
  ['H', 'antigenul H / alela dominantă H'], ['h', 'alela recesivă h'], ['hh', 'fără antigen H: fenotip Bombay'], ['HH', 'homozigot H'], ['Hh', 'heterozigot H'], ['Se', 'alela secretor'], ['se', 'alela nesecretor'], ['SeSe', 'secretor homozigot'], ['Sese', 'secretor heterozigot'], ['sese', 'nesecretor'],
  ['AA', 'homozigot dominant'], ['Aa', 'heterozigot'], ['aa', 'homozigot recesiv'], ['A', 'alela dominantă'], ['a', 'alela recesivă'], ['Y', 'cromozomul Y'], ['X', 'cromozomul X'],
  ['XᴬXᴬ', 'femeie homozigotă pentru alela A'], ['XᴬXᵃ', 'femeie heterozigotă'], ['XᵃXᵃ', 'femeie homozigotă pentru a'], ['XᴬY', 'bărbat cu alela A'], ['XᵃY', 'bărbat cu alela a'], ['Xᴬ', 'cromozom X cu alela A'], ['Xᵃ', 'cromozom X cu alela a'],
  ['19q', 'brațul lung al cromozomului 19'], ['9q', 'brațul lung al cromozomului 9'],
  ['p', 'frecvența alelei dominante'], ['q', 'frecvența alelei recesive'], ['pq', 'produsul frecvențelor'], ['P', 'sarcină în curs (în arbore)'],
  ['I/1', 'generația I, persoana 1'], ['I/2', 'generația I, persoana 2'], ['II/1', 'generația II, persoana 1'], ['II/2', 'generația II, persoana 2'], ['II/3', 'generația II, persoana 3'], ['II/4', 'generația II, persoana 4'], ['II/5', 'generația II, persoana 5'], ['III/1', 'generația III, persoana 1'], ['III/2', 'generația III, persoana 2'], ['III/3', 'generația III, persoana 3'], ['IV/1', 'generația IV, persoana 1'], ['IV/2', 'generația IV, persoana 2'],
  ['ex.', 'exercițiul / de exemplu'], ['pag.', 'pagina'], ['cap.', 'capitolul'], ['vs.', 'față de (versus)'], ['nr.', 'numărul'],
];
export const TERMS = [
  ['consultand', 'consultand', 'persoana cu care se consultă medicul pentru sfatul genetic'],
  ['proband', 'proband (propositus, caz index)', 'persoana afectată care aduce familia la genetician'],
  ['propositus', 'propositus', 'probandul: primul caz descoperit în familie'],
  ['colateral', 'linie colaterală', 'frați, veri, unchi (nu în linie directă)'],
  ['expresivitate', 'expresivitate variabilă', 'nu toți bolnavii au boala la fel de gravă'],
  ['penetranț', 'penetranță incompletă', 'nu toți purtătorii mutației fac boala'],
  ['de novo', 'mutație de novo', 'mutație nouă, care nu vine de la părinți'],
  ['consangvin', 'consangvinitate', 'căsătorie între rude de sânge'],
  ['hemizigot', 'hemizigot', 'o singură alelă (genele de pe X la bărbat)'],
  ['codominan', 'codominanță', 'ambele alele se exprimă (ex. A și B → AB)'],
  ['semidominan', 'semidominanță', 'heterozigotul are fenotip intermediar'],
  ['epistazi', 'epistazie', 'o genă suprimă expresia altei gene, nealele'],
  ['holandric', 'transmitere holandrică', 'legată de Y: de la tată la toți fiii'],
  ['Punnett', 'testul Punnett (tabla de șah)', 'tabel cu gameții părinților, din care citești genotipurile copiilor'],
  ['Bombay', 'fenotipul Bombay', 'hh: nu se face antigenul H, deci nici A sau B; pare grupa O'],
  ['secretor', 'secretor', 'antigenele ABO apar și în secreții (salivă)'],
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
  ['mortinatalitate', 'mortinatalitate', 'copii născuți morți'],
];

const NEBAREM = 'Forma subiectului de examen nu e confirmată de disciplină; nu există barem. Noțiunile sunt pașii rezolvării din caiet.';

// slide-urile de învățat (stațiile sunt jos, la NIVELE)
const S = [
  // ---------------- NIVELUL 1 · ARBORELE ----------------
  {
    id: 'start', scene: 'cover6', anim: false,
    spec: 'Static: patru casete: un arbore genealogic mic (XR), pătratul Aa × aa cu 2 căsuțe portocalii (bolnav) și 2 verzi (sănătos), cele 5 tipuri de transmitere, grupele O, A, B, AB și Rh. Se aprinde caseta punctului.',
    kick: 'LP 6 · Înainte să începi', title: 'Arborele, mecanismul, riscul: lucrarea în care rezolvi probleme',
    hud: ['caietul pag. 59–78 · cartea 1 pag. 97–119'],
    xtra: 'Lucrarea nu are pagini în tematica oficială: e făcută pe capitolele din caiet și din carte. Forma subiectului de examen nu e confirmată de disciplină.',
    points: [
      { h: 'Arborele genealogic', d: ['ancheta familială, simbolurile, probandul'] },
      { h: 'Riscul la copii', d: ['testul Punnett și tabelele de segregare'] },
      { h: 'Tipurile de transmitere', d: ['AD, AR, XD, XR, legată de Y: le !!recunoști din arbore!!'] },
      { h: 'Grupele sanguine', d: ['ABO (locusul H, Bombay, secretor), Rh, excluderea paternității'] },
    ],
  },
  {
    id: 'ancheta', scene: 'lists', anim: false,
    sceneOpts: { cols: [['Pe cine întrebi', ['ascendent: părinți, bunici, străbunici', 'descendent: copii, nepoți, strănepoți', 'colateral: frații', 'pornești de la consultand']], ['Ce notezi', ['nume, sex, vârstă', 'boli, condiții de viață și de muncă', 'decese: cauza, vârsta', 'sterilitate, avorturi, morți la naștere', 'căsătorii consangvine', 'la copii: sarcina, nașterea, dezvoltarea']]], map: [[0, []], [0, [0, 1, 2]], [1, [0, 1, 2, 3, 4, 5]], [0, [3]]] },
    spec: 'Static: două coloane (pe cine întrebi, ce notezi); se aprind rândurile punctului.',
    kick: 'LP 6 · Arborele · ancheta', title: 'Întâi ancheta familială, apoi desenul',
    hud: ['caietul pag. 59 · cartea 1 pag. 97–98'],
    points: [
      { h: 'Două etape', d: ['!!ancheta familială!!, apoi reprezentarea grafică, cu simboluri'] },
      { h: 'Pe cine întrebi', d: ['toți membrii familiei: pe linie !!ascendentă, descendentă și colaterală!!'] },
      { h: 'Ce notezi', d: ['nume, sex, vârstă, boli; decese (cauză, vârstă), sterilitate, avorturi, mortinatalitate, căsătorii consangvine', 'la copii: sarcina, nașterea, evoluția postnatală'] },
      { h: 'Consultand vs. proband', d: ['consultandul cere sfatul genetic; !!probandul!! (caz index, propositus) = persoana afectată care aduce familia la genetician', 'pot fi aceeași persoană'] },
    ],
  },
  {
    id: 'simboluri', scene: 'symbols', anim: false, sceneOpts: { map: [[0, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10], [11, 12, 13, 14], [15]] },
    spec: 'Static: 16 plăcuțe cu simbolurile arborelui genealogic (pătrat, cerc, romb, afectat plin, heterozigot dedus pe jumătate plin, purtătoare cu punct, decedat cu bară, avort triunghi, sarcină P, proband cu săgeată, adoptat între paranteze, gemeni, căsătorie, consangvinitate cu linie dublă, fratrie, numerotarea); se aprind cele ale punctului.',
    kick: 'LP 6 · Arborele · simbolurile', title: 'Simbolurile: forma spune sexul, umplerea spune boala',
    hud: ['cartea 1 pag. 98–99 · caietul pag. 60'],
    xtra: 'În carte, săgeata marchează consultandul; în caiet, arborele „are indicat probandul”. În exercițiile din caiet, săgeata e pe proband.',
    points: [
      { h: 'Persoanele', d: ['pătrat = bărbat, cerc = femeie, romb = sex neprecizat; !!plin = afectat!!', 'jumătate plin = heterozigot dedus; punct = purtătoare legată de X'] },
      { h: 'Evenimentele', d: ['bară oblică = deces; triunghi = avort spontan; P = sarcină în curs; !!săgeata = probandul!!; adoptatul între paranteze'] },
      { h: 'Legăturile', d: ['linie de căsătorie, !!dublă la consangvinitate!!; linia fratriei; gemenii pornesc din același punct (cu bară: monozigoți)'] },
      { h: 'Numerotarea', d: ['generațiile cu !!cifre romane!!, persoanele cu cifre arabe: ex. II/3'] },
    ],
  },
  {
    id: 'citire', scene: 'pedigree', anim: false, sceneOpts: { tree: 'HEM', title: 'caietul pag. 62, ex. 3 · hemofilie', map: [['i2'], ['ii1', 'ii3', 'ii4'], ['iii2'], ['iv2']] },
    spec: 'Static: arborele din exercițiul 3 (hemofilie) pe 4 generații: I/2 bolnav; fiicele II/1, II/3 și II/4 (gemene monozigote) cu punct de purtătoare dedusă; II/2 bolnav; III/1 decedat; III/2 bolnav căsătorit cu III/3; IV/1 băiat și sarcina IV/2 = proband cu săgeată. Se încercuiesc persoanele punctului.',
    kick: 'LP 6 · Arborele · citirea', title: 'Ce citești dintr-un arbore: mecanismul și genotipurile deduse',
    hud: ['caietul pag. 59–62'],
    xtra: 'Desenul urmează enunțul din caiet. Purtătoarele (punct) sunt deduse, nu testate.',
    points: [
      { h: 'Ce îți arată arborele', d: ['natura ereditară a caracterului, !!mecanismul de transmitere!!, expresivitatea variabilă, cosegregarea cu alte boli'] },
      { h: 'Deduci genotipuri', d: ['fiicele unui bărbat hemofilic sunt !!obligatoriu purtătoare!!: primesc X-ul lui'] },
      { h: 'Băiatul bolnav al lui II/1', d: ['confirmă: mamă purtătoare → 50% din fii bolnavi'] },
      { h: 'Sarcina (probandul)', d: ['tatăl bolnav dă fiilor Y, deci nu le dă boala; fetele îi primesc X-ul: sunt cel puțin purtătoare'] },
    ],
  },

  // ---------------- NIVELUL 2 · AUTOZOMAL ----------------
  {
    id: 'termeni', scene: 'cards', anim: false,
    sceneOpts: { cards: [['Gena, locusul, alelele', ['locus: poziția genei pe cromozom', 'alele: variante ale genei, același locus']], ['Genotip, fenotip', ['homozigot: două alele identice', 'heterozigot: alele diferite', 'hemizigot: o singură alelă']], ['Dominant, recesiv', ['dominant: se exprimă și heterozigot', 'recesiv: doar homozigot', 'semidominanță: fenotip intermediar']], ['Codominanță, epistazie', ['codominanță: ambele alele (ex. AB, HLA)', 'epistazie: o genă suprimă altă genă']]], map: [[0], [1], [2], [3]] },
    spec: 'Static: patru carduri cu termenii de bază; se aprinde cardul punctului.',
    kick: 'LP 6 · Autozomal · termenii', title: 'Cuvintele cu care explici orice transmitere',
    hud: ['cartea 1 pag. 100–101'],
    points: [
      { h: 'Locusul și alelele', d: ['locus = poziția genei pe cromozom; alele = variante ale aceleiași gene, pe același locus'] },
      { h: 'Homo-, hetero-, hemizigot', d: ['două alele identice; două diferite; !!hemizigot!! = o singură alelă (genele de pe X la bărbat)'] },
      { h: 'Dominant și recesiv', d: ['dominant = se exprimă și la !!heterozigot!!; recesiv = doar la homozigot'] },
      { h: 'Codominanță și epistazie', d: ['codominanță: se exprimă ambele alele (grupele sanguine); epistazie: o genă suprimă o altă genă, nealelă'] },
    ],
  },
  {
    id: 'ad', scene: 'punnett', anim: false, sceneOpts: { mode: 'AD', p1: ['A', 'a'], p2: ['a', 'a'], l1: 'bolnav', l2: 'sănătos', res: 'risc 50% la fiecare copil', foot: 'boli AD: hipercolesterolemia familială, neurofibromatoza tip 1, polichistoza renală de tip adult, Marfan' },
    spec: 'Static: pătratul Punnett Aa × aa: gameții A, a (roz) și a, a (albastru); 2 căsuțe Aa portocalii (bolnav), 2 aa verzi (sănătos); jos, riscul de 50% și exemplele.',
    kick: 'LP 6 · Autozomal dominant', title: 'AD: o singură alelă ajunge, riscul tipic e 50%',
    hud: ['caietul pag. 63'],
    points: [
      { h: 'Cine e bolnav', d: ['alela A pe un autozom: bolnavi sunt !!AA și Aa!!'] },
      { h: 'Cum arată în familie', d: ['transmitere !!continuă!!, din generație în generație; un părinte al bolnavului e în general afectat', 'doi părinți afectați pot avea copii sănătoși; rudele sănătoase nu transmit boala; sexele egal afectate'] },
      { h: 'Riscul', d: ['mare, 50–100%; cazul tipic Aa × aa → !!50%!!'] },
    ],
  },
  {
    id: 'adTab', scene: 'segTab', anim: false,
    sceneOpts: { head: ['Părinții', 'Copiii', '% bolnavi'], rows: [['AA × AA', '4 AA', '100'], ['AA × Aa', '2 AA + 2 Aa', '100'], ['AA × aa', '4 Aa', '100'], ['Aa × Aa', '1 AA + 2 Aa + 1 aa', '75'], ['Aa × aa', '2 Aa + 2 aa', '50'], ['aa × aa', '4 aa', '0']], hi: 2, map: [[4], [3], [0, 1, 2, 5], [3, 4]] },
    spec: 'Static: tabelul de segregare AD din caiet (6 rânduri, procentul de bolnavi evidențiat); se aprind rândurile punctului.',
    kick: 'LP 6 · Autozomal dominant · încrucișările', title: 'AD pe tabel: de la 0% la 100%, după părinți',
    hud: ['caietul pag. 63 · cartea 1 pag. 101–103'],
    points: [
      { h: 'Cazul tipic', d: ['Aa × aa → 50% bolnavi'] },
      { h: 'Doi părinți bolnavi', d: ['Aa × Aa → !!75% bolnavi!! și 25% sănătoși (copiii aa)'] },
      { h: 'Restul', d: ['un părinte AA → 100%; aa × aa → 0%'] },
      { h: 'Ce strică regulile (cartea 1)', d: ['!!penetranța incompletă!!, expresivitatea variabilă, debutul tardiv, mutațiile de novo'] },
    ],
  },
  {
    id: 'ar', scene: 'punnett', anim: false, sceneOpts: { mode: 'AR', p1: ['A', 'a'], p2: ['A', 'a'], l1: 'purtător', l2: 'purtător', res: 'risc 25% bolnav · 50% purtători', foot: 'boli AR: hemocromatoza, fibroza chistică, fenilcetonuria' },
    spec: 'Static: pătratul Punnett Aa × Aa: AA verde (sănătos), două Aa galbene (purtători), aa portocaliu (bolnav); jos, riscul de 25% și exemplele.',
    kick: 'LP 6 · Autozomal recesiv', title: 'AR: părinți sănătoși, dar purtători, risc 25%',
    hud: ['caietul pag. 64'],
    points: [
      { h: 'Cine e bolnav', d: ['doar homozigotul recesiv !!aa!!'] },
      { h: 'Cum arată în familie', d: ['transmitere !!discontinuă!!; părinții bolnavului sunt de obicei sănătoși, dar purtători → risc !!25%!!', 'doi părinți afectați nu pot avea copii sănătoși; consangvinitatea crește riscul; sexele egal afectate'] },
      { h: 'Exemple', d: ['hemocromatoza, fibroza chistică, fenilcetonuria'] },
    ],
  },
  {
    id: 'arTab', scene: 'segTab', anim: false,
    sceneOpts: { head: ['Părinții', 'Copiii', '% bolnavi'], rows: [['aa × aa', '4 aa', '100'], ['Aa × aa', '2 Aa + 2 aa', '50'], ['Aa × Aa', '1 AA + 2 Aa + 1 aa', '25'], ['AA × aa', '4 Aa', '0'], ['AA × Aa', '2 AA + 2 Aa', '0'], ['AA × AA', '4 AA', '0']], hi: 2, map: [[2], [1, 3], [0], [3, 4, 5]] },
    spec: 'Static: tabelul de segregare AR din caiet (6 rânduri); se aprind rândurile punctului.',
    kick: 'LP 6 · Autozomal recesiv · încrucișările', title: 'AR pe tabel: purtătorii nu se văd, dar se numără',
    hud: ['caietul pag. 64'],
    points: [
      { h: 'Cazul tipic', d: ['Aa × Aa (ambii purtători, sănătoși) → 25% bolnavi, !!50% purtători!!'] },
      { h: 'Un părinte bolnav', d: ['aa × Aa → 50%; aa × AA → 0% bolnavi, dar !!toți copiii purtători!!'] },
      { h: 'Doi părinți bolnavi', d: ['aa × aa → 100%'] },
      { h: 'Restul', d: ['un părinte AA → 0% bolnavi'] },
    ],
  },

  // ---------------- NIVELUL 3 · LEGAT DE X ----------------
  {
    id: 'xr', scene: 'punnett', anim: false, sceneOpts: { mode: 'XR', p1: ['Xᴬ', 'Xᵃ'], p2: ['Xᴬ', 'Y'], l1: 'mama purtătoare', l2: 'tatăl sănătos', res: '50% din băieți bolnavi · 50% din fete purtătoare', foot: 'boli XR: distrofia musculară Duchenne, hemofilia A și B' },
    spec: 'Static: pătratul Punnett XᴬXᵃ × XᴬY: XᴬXᴬ verde, XᴬXᵃ galben (purtătoare), XᴬY verde, XᵃY portocaliu (băiat bolnav).',
    kick: 'LP 6 · Recesiv legat de X', title: 'XR: mama purtătoare, jumătate din fii bolnavi',
    hud: ['caietul pag. 66–67'],
    points: [
      { h: 'Cine e bolnav', d: ['bărbatul !!XᵃY!! (o singură alelă ajunge); femeia doar XᵃXᵃ; XᴬXᵃ = purtătoare sănătoasă'] },
      { h: 'Cum arată în familie', d: ['discontinuă, prin femei purtătoare; adesea bunicul sau unchiul matern afectat (!!transmitere în diagonală!!)', '!!nu se transmite de la tată la fiu!!; doi părinți afectați nu pot avea copii sănătoși; mai frecventă la bărbați'] },
      { h: 'Riscul tipic', d: ['mamă purtătoare → 50% din băieți bolnavi'] },
    ],
  },
  {
    id: 'xrTab', scene: 'segTab', anim: false,
    sceneOpts: { head: ['Părinții', 'Fete bolnave %', 'Băieți bolnavi %'], rows: [['XᵃXᵃ × XᵃY', '100', '100'], ['XᵃXᵃ × XᴬY', '0', '100'], ['XᴬXᵃ × XᵃY', '50', '50'], ['XᴬXᵃ × XᴬY', '0', '50'], ['XᴬXᴬ × XᵃY', '0', '0'], ['XᴬXᴬ × XᴬY', '0', '0']], map: [[3], [4], [1], [0, 2]] },
    spec: 'Static: tabelul de segregare XR din caiet (procente separat la fete și băieți); se aprind rândurile punctului.',
    kick: 'LP 6 · Recesiv legat de X · încrucișările', title: 'XR pe tabel: tatăl bolnav nu dă boala fiilor',
    hud: ['caietul pag. 66–67 · cartea 1 pag. 107–109'],
    points: [
      { h: 'Mama purtătoare, tatăl sănătos', d: ['XᴬXᵃ × XᴬY → 50% din băieți bolnavi, 50% din fete purtătoare'] },
      { h: 'Tatăl bolnav, mama sănătoasă', d: ['XᴬXᴬ × XᵃY → niciun copil bolnav, dar !!toate fetele purtătoare!!'] },
      { h: 'Mama bolnavă', d: ['XᵃXᵃ × XᴬY → toți băieții bolnavi, fetele purtătoare'] },
      { h: 'Fata bolnavă', d: ['apare doar dacă !!tatăl e bolnav!! și mama e purtătoare (50% din fete) sau bolnavă'] },
    ],
  },
  {
    id: 'xd', scene: 'punnett', anim: false, sceneOpts: { mode: 'XD', p1: ['Xᵃ', 'Xᵃ'], p2: ['Xᴬ', 'Y'], l1: 'mama sănătoasă', l2: 'tatăl bolnav', res: 'toate fetele bolnave · niciun băiat', foot: 'boli XD: rahitism hipofosfatemic rezistent la vitamina D, sindrom Rett, incontinentia pigmenti' },
    spec: 'Static: pătratul Punnett XᵃXᵃ × XᴬY: ambele fete XᴬXᵃ portocalii (bolnave), ambii băieți XᵃY verzi (sănătoși).',
    kick: 'LP 6 · Dominant legat de X', title: 'XD: tatăl bolnav dă boala tuturor fiicelor, niciunui fiu',
    hud: ['caietul pag. 64–65, 67 · cartea 1 pag. 109'],
    points: [
      { h: 'Cine e bolnav', d: ['oricine are alela Xᴬ: XᴬXᴬ, XᴬXᵃ, XᴬY'] },
      { h: 'Cum arată în familie', d: ['continuă; tatăl bolnav, cu mamă sănătoasă → !!toate fiicele, niciun fiu!!', 'doi părinți bolnavi pot avea copii sănătoși, dar numai băieți; mai frecventă la femei; risc 50–100%'] },
      { h: 'Legat de Y (holandric)', d: ['de la tată la !!toți fiii!!, niciodată la fiice'] },
    ],
  },
  {
    id: 'xdTab', scene: 'segTab', anim: false,
    sceneOpts: { head: ['Părinții', 'Fete bolnave %', 'Băieți bolnavi %'], rows: [['XᴬXᴬ × XᴬY', '100', '100'], ['XᴬXᴬ × XᵃY', '100', '100'], ['XᴬXᵃ × XᴬY', '100', '50'], ['XᴬXᵃ × XᵃY', '50', '50'], ['XᵃXᵃ × XᴬY', '100', '0'], ['XᵃXᵃ × XᵃY', '0', '0']], map: [[4], [3], [2], [0, 1]] },
    spec: 'Static: tabelul de segregare XD din caiet (procente separat la fete și băieți); se aprind rândurile punctului.',
    kick: 'LP 6 · Dominant legat de X · încrucișările', title: 'XD pe tabel: te uiți separat la fete și la băieți',
    hud: ['caietul pag. 64–65'],
    points: [
      { h: 'Tatăl bolnav, mama sănătoasă', d: ['XᵃXᵃ × XᴬY → !!100% din fete, 0% din băieți!!'] },
      { h: 'Mama heterozigotă, tatăl sănătos', d: ['XᴬXᵃ × XᵃY → 50% din fete și 50% din băieți'] },
      { h: 'Ambii bolnavi', d: ['XᴬXᵃ × XᴬY → toate fetele, 50% din băieți'] },
      { h: 'Mama homozigotă bolnavă', d: ['XᴬXᴬ → 100% din copii, oricare ar fi tatăl'] },
    ],
  },
  {
    id: 'semnaturi', scene: 'modes', anim: false, sceneOpts: { map: [[0], [1], [2], [3]] },
    spec: 'Static: patru arbori mici, desenați după caracteristicile din caiet: AD (tată bolnav → fiu și fiică bolnavi, apoi nepot bolnav), AR (părinți sănătoși, o fiică bolnavă), XD (tată bolnav → toate fetele bolnave, băieții sănătoși), XR (mamă purtătoare cu punct → fiu bolnav, fiică purtătoare → nepot bolnav). Se aprinde arborele punctului.',
    kick: 'LP 6 · Recunoști mecanismul', title: 'Patru arbori, patru semnături',
    hud: ['caietul pag. 63–68'],
    points: [
      { h: 'AD', d: ['bolnavi în !!fiecare generație!!, ambele sexe; tatăl poate da boala fiului'] },
      { h: 'AR', d: ['!!sare generații!!: părinți sănătoși cu copil bolnav; cauți consangvinitatea'] },
      { h: 'XD', d: ['tatăl bolnav nu dă boala fiilor, dar o dă tuturor fiicelor; mai multe femei bolnave'] },
      { h: 'XR', d: ['aproape numai !!bărbați bolnavi!!, prin mame purtătoare; bunic → nepot (în diagonală)'] },
    ],
  },

  // ---------------- NIVELUL 4 · RISCUL ----------------
  {
    id: 'risc', scene: 'cards', anim: false,
    sceneOpts: { cards: [['Riscul teoretic', ['după genotipul părinților', 'testul Punnett / tabelele', 'genotip necunoscut → probabilități']], ['Hardy-Weinberg', ['p + q = 1', 'p² + 2pq + q² = 1', 'q² = frecvența bolii (AR)']], ['Albinism: 1 / 10.000', ['q² = 1/10.000 → q = 1/100', '2pq ≈ 1/50 heterozigoți', 'cuplu de heterozigoți: ≈ 1/2500']], ['Acondroplazie × acondroplazie', ['Aa × Aa', 'AA letal (25% din concepții)', 'din copiii vii: 2/3 bolnavi, 1/3 sănătoși']]], map: [[0], [1], [2], [3]] },
    spec: 'Static: patru carduri despre calculul riscului (teoretic, Hardy-Weinberg, exemplul albinismului, acondroplazia); se aprinde cardul punctului.',
    kick: 'LP 6 · Riscul · calculul', title: 'Riscul: din genotipuri, iar dacă nu le știi, din frecvența bolii',
    hud: ['caietul pag. 67, 70'],
    xtra: 'Calculele de la ex. 5 și 6 sunt făcute după formulele din caiet; răspunsul nu e tipărit acolo.',
    points: [
      { h: 'Riscul teoretic', d: ['din genotipul părinților; dacă nu se știe: teorema probabilităților și frecvența purtătorilor din populație'] },
      { h: 'Legea Hardy-Weinberg', d: ['p + q = 1; p² + 2pq + q² = 1; la o boală AR, frecvența bolii = !!q²!!'] },
      { h: 'Ex. 5 · albinismul (1/10.000)', d: ['q = 1/100, p ≈ 99/100 → heterozigoți !!2pq ≈ 1/50!!; cuplu de heterozigoți ≈ 1/50 × 1/50 = 1/2500'] },
      { h: 'Ex. 6 · doi părinți cu acondroplazie', d: ['Aa × Aa: AA letal (25%), Aa bolnavi (50%), aa sănătoși (25%) → din copiii vii, !!2/3 bolnavi!!'] },
    ],
  },
  {
    id: 'exEred', scene: 'lists', anim: false,
    sceneOpts: { cols: [['Arborii (pag. 60–62)', ['ex. 1: neurofibromatoză → AD', 'ex. 2: fibroză chistică → AR', 'ex. 3: hemofilie → XR']], ['Ereditatea (pag. 67–72)', ['1. NF1, un părinte bolnav: 50%', '3. fenilcetonurie aa × AA: 0% bolnavi', '5. albinism: 2pq ≈ 1/50', '6. acondroplazie: 2/3 din copiii vii', '7. hemofilie: sarcina 25% (băiat 50%)', '8. fenilcetonurie: sarcina 25%']]], map: [[0, [0, 1, 2]], [1, [0, 1]], [1, [4]], [1, [5]]] },
    spec: 'Static: două coloane cu răspunsurile la exercițiile de arbore și de ereditate din caiet; se aprind răspunsurile punctului.',
    kick: 'LP 6 · Riscul · exercițiile din caiet', title: 'Exercițiile din caiet, rezolvate',
    hud: ['caietul pag. 60–72'],
    xtra: 'Riscurile sunt calculate după regulile din caiet (răspunsurile nu sunt tipărite). Ex. 2 și 4 se rezolvă pe desenele din caiet. La ex. 8, III/1 și III/2 ies veri primari: linie dublă în arbore.',
    points: [
      { h: 'Arborii (ex. 1–3)', d: ['desenezi din enunț; mecanismul îl știi din boală: neurofibromatoza AD, fibroza chistică AR, hemofilia XR'] },
      { h: 'Ereditatea, ex. 1 și 3 (Punnett)', d: ['NF1, un părinte bolnav: Aa × aa → 50%', 'fenilcetonurie: aa × AA → 0% bolnavi, toți purtători (aa × Aa → 50%)'] },
      { h: 'Ex. 7 · hemofilie', d: ['mama unui băiat hemofilic e !!purtătoare!! → sarcina în curs: !!25%!! (50% dacă e băiat)', 'băiatul bolnav cu o femeie sănătoasă, nepurtătoare → copii sănătoși, fiicele purtătoare'] },
      { h: 'Ex. 8 · fenilcetonurie', d: ['părinții unui copil bolnav sunt purtători → sarcina 25%', 'copiii băiatului bolnav: cu o nepurtătoare 0% bolnavi, toți purtători; cu o purtătoare 50%'] },
    ],
  },

  // ---------------- NIVELUL 5 · ABO ȘI RH ----------------
  {
    id: 'abo', scene: 'abo', anim: false, sceneOpts: { map: [[0, 1], [2], [2], [3]] },
    spec: 'Static: precursor (gri) → prin gena H (19q) → antigen H (verde) → prin gena I (9q) → A1 (roz), A2 (violet), B (albastru); mesajul Bombay (hh); jos, tabelul fenotip → genotip și relațiile de dominanță. Se aprind pașii punctului.',
    kick: 'LP 6 · ABO · genele', title: 'ABO: întâi se face H, apoi H devine A sau B',
    hud: ['caietul pag. 73–75 · cartea 1 pag. 115–117'],
    points: [
      { h: 'Gena H (19q)', d: ['cu alela H (HH sau Hh), precursorul devine !!antigen H!!'] },
      { h: 'Gena I (9q)', d: ['alelele A1, A2, B transformă H în antigen A1, A2, B; restul = 0', 'A1 dominant față de A2; A și B !!codominante!!; toate dominante față de 0'] },
      { h: 'Fenotip → genotip', d: ['O = 00; A1 = A1A1, A1A2, A10; A2 = A2A2, A20; B = BB, B0; A1B; A2B'] },
      { h: 'Fenotipul Bombay', d: ['!!hh!!: nu se face H, deci nici A, nici B → pare grupa O, oricare ar fi alelele de la I (H și I sunt în epistazie)'] },
    ],
  },
  {
    id: 'bombay', scene: 'cards', anim: false,
    sceneOpts: { cards: [['Bombay', ['hh: nu se face H', 'nici A, nici B, chiar dacă alelele există', 'doi părinți O (unul Bombay) pot avea copil A']], ['Secretor', ['locusul Se / se', 'secretor: SeSe sau Sese', 'nesecretor: sese', 'antigenele apar și în secreții']]], map: [[0], [0], [1]] },
    spec: 'Static: două carduri, Bombay și secretor; se aprinde cardul punctului.',
    kick: 'LP 6 · ABO · Bombay și secretor', title: 'Excepția Bombay și antigenele din secreții',
    hud: ['caietul pag. 74–75'],
    points: [
      { h: 'Fenotipul Bombay', d: ['hh: fără antigen H, deci fără A și B → apare ca grupa O'] },
      { h: 'De ce contează', d: ['schimbă regulile de paternitate: doi părinți O(I), unul Bombay, pot avea un copil A(II)', 'ex. din caiet: !!Hh;00 × hh;A0 → O(I) și A(II)!!'] },
      { h: 'Secretor', d: ['alt locus: Se dominant; secretor = SeSe sau Sese, !!nesecretor = sese!!; la secretori antigenele apar și în secreții'] },
    ],
  },
  {
    id: 'paternitate', scene: 'segTab', anim: false,
    sceneOpts: { head: ['Părinții', 'Copiii posibili', 'Imposibil'], rows: [['O × O', 'O', 'A, B, AB'], ['O × A', 'O, A', 'B, AB'], ['O × AB', 'A, B', 'O, AB'], ['A × B', 'O, A, B, AB (AO × BO)', '—'], ['A × AB', 'A, B, AB', 'O'], ['AB × AB', 'A, B, AB', 'O']], hi: 1, map: [[0, 1], [2, 4, 5], [3], [2]] },
    spec: 'Static: tabelul cu fenotipurile părinților și copiii posibili / imposibili (rezumat din caiet); se aprind rândurile punctului.',
    kick: 'LP 6 · ABO · paternitatea', title: 'Paternitatea se poate exclude, nu se poate dovedi',
    hud: ['caietul pag. 74'],
    points: [
      { h: 'Un părinte O', d: ['O × O → doar O; O × A → O sau A'] },
      { h: 'Un părinte AB', d: ['!!nu poate avea copil O!!; O × AB → doar A sau B'] },
      { h: 'A × B', d: ['pot da toate grupele, dacă sunt AO × BO'] },
      { h: 'Regula', d: ['pe baza ABO paternitatea poate fi doar !!exclusă!!; un copil compatibil nu dovedește că bărbatul e tatăl; excepția: Bombay'] },
    ],
  },
  {
    id: 'rh', scene: 'steps', anim: false,
    sceneOpts: { title: 'Boala hemolitică a nou-născutului (cartea 1)', steps: ['mama Rh− (dd), fătul Rh+ (tatăl DD: 100%, Dd: 50%)', 'prima sarcină: puține hematii fetale trec, fătul nu e afectat', 'la naștere / avort trec multe hematii → mama face anti-D', 'limfocitele B cu memorie rețin antigenul D', 'sarcina următoare: anti-D de tip IgG trec placenta → hemoliză', 'nou-născutul: anemie, icter nuclear, hepatosplenomegalie', 'profilaxie: imunoglobuline anti-D la femeia Rh− neimunizată'], map: [[0], [1, 2, 3], [4, 5], [6]] },
    spec: 'Static: cei 7 pași ai bolii hemolitice a nou-născutului, de la mama Rh− la profilaxie; se aprind pașii punctului.',
    kick: 'LP 6 · Rh', title: 'Rh: mama dd, fătul Rh+, problema apare la sarcina următoare',
    hud: ['caietul pag. 75 · cartea 1 pag. 118–120'],
    points: [
      { h: 'Genetica Rh', d: ['antigenul D: Rh+ = DD sau Dd, !!Rh− = dd!!; doi părinți Rh− au doar copii Rh−'] },
      { h: 'Imunizarea', d: ['persoanele Rh− nu au anti-D natural; îl fac după transfuzie, transplant sau o !!primă sarcină cu făt Rh+!!'] },
      { h: 'Boala hemolitică a nou-născutului', d: ['la sarcina următoare, anti-D de tip !!IgG trec placenta!! → hemoliză: anemie, icter nuclear, hepatosplenomegalie'] },
      { h: 'Profilaxia și sistemul ABO', d: ['profilaxie: imunoglobuline anti-D la femeia Rh− neimunizată', 'ABO (mama O, fătul A, B sau AB): anticorpii sunt IgM și de obicei nu trec placenta → forme ușoare de anemie'] },
    ],
  },
  {
    id: 'exAbo', scene: 'lists', anim: false,
    sceneOpts: { cols: [['Ex. 1–3', ['1. copil O, mama A, tatăl B: posibil (AO × BO)', '2. ambii Rh−, copil Rh+: tatăl exclus', '3. mama AB: copilul O/Rh+ e adoptat']], ['Ex. 4–5', ['4. copilul 3 (A1) e adoptat: nimeni nu are A1', '4. copilul 1 (O): posibil doar dacă e Bombay', '5. bărbatul AB poate fi tatăl copilului B', '5. atunci mama e A0']]], map: [[0, [0]], [0, [1, 2]], [1, [0, 1]], [1, [2, 3]]] },
    spec: 'Static: două coloane cu răspunsurile la exercițiile ABO / Rh din caiet; se aprind răspunsurile punctului.',
    kick: 'LP 6 · ABO și Rh · exercițiile din caiet', title: 'Paternitatea pe exerciții',
    hud: ['caietul pag. 75–78'],
    xtra: 'La ex. 4, copilul O e posibil doar prin fenotip Bombay (ambii părinți Hh). Raționamentul e făcut după regulile din caiet; enunțul nu pomenește Bombay.',
    points: [
      { h: 'Ex. 1', d: ['copil O(I), mama A(II), tatăl B(III): !!posibil!!, dacă sunt AO × BO (fiecare dă un 0)'] },
      { h: 'Ex. 2 și 3', d: ['ambii părinți Rh− (dd), copil Rh+ → !!paternitatea e exclusă!!', 'mama AB, tatăl O: copilul O/Rh+ e adoptat (mama dă A sau B)'] },
      { h: 'Ex. 4', d: ['mama A2B Sese Dd, tatăl BB sese Dd (din bunici)', 'copilul 2 (A2B) e compatibil; copilul 3 (A1) e adoptat; copilul 1 (O) e posibil doar dacă e Bombay'] },
      { h: 'Ex. 5', d: ['bărbatul AB poate fi tatăl copilului B; atunci mama e A0'] },
    ],
  },

  // ---------------- DUPĂ RUNDA DE STAȚII ----------------
  {
    id: 'capcane', scene: 'recap6', anim: false, spec: 'Static: cele patru casete de pe prima pagină, fără badge-uri.',
    kick: 'LP 6 · Capcane', title: 'Unde se greșește',
    table: {
      head: ['Nu confunda', 'Diferența'],
      rows: [
        ['consultand vs. proband', 'consultandul cere sfatul; probandul e bolnavul care aduce familia; pot fi aceeași persoană'],
        ['doi părinți bolnavi', 'AD și XD: pot avea copii sănătoși (la XD doar băieți); AR și XR: !!nu!!'],
        ['de la tată la fiu', 'posibil la AD; !!imposibil la XD și XR!!; la Y: obligatoriu, la toți fiii'],
        ['cine e afectat mai des', 'XD = femeile; XR = bărbații; AD și AR = egal'],
        ['riscul tipic', 'AD 50% (Aa × aa); AR 25% (Aa × Aa); XR 50% din băieți (mamă purtătoare)'],
        ['grupa O la copil', 'imposibilă dacă un părinte e AB (!!excepție: Bombay!!)'],
        ['Rh', 'Rh+ = DD sau Dd; Rh− = obligatoriu dd; doi părinți Rh− au doar copii Rh−'],
      ],
    },
  },
  {
    id: 'tot', scene: 'recap6', anim: false, spec: 'Static: cele patru casete de pe prima pagină, fără badge-uri.',
    kick: 'LP 6 · Pe o pagină', title: 'Tot LP-ul pe o pagină',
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
        ['Rh', 'Rh+ DD / Dd, Rh− dd; boala hemolitică: mama dd, sarcina următoare cu făt Rh+'],
      ],
    },
  },
];

const sl = (...ids) => ids.map((id) => { const s = S.find((x) => x.id === id); if (!s) throw new Error('slide lipsă: ' + id); return s; });

export const DECK = {
  id: 'genetica-lp06',
  materie: 'genetica', materieNume: 'Genetică', modul: 2,
  scurt: 'LP 6',
  titlu: 'LP 6 · Arborele genealogic, ereditatea monogenică, ABO și Rh',
  final: sl('capcane', 'tot'),
};

export const NIVELE = [
  {
    id: 'arborele', titlu: 'Arborele genealogic', minute: 12,
    slides: sl('start', 'ancheta', 'simboluri', 'citire'),
    statie: {
      scena: { scene: 'pedigree', sceneOpts: { tree: 'ST1', title: 'Arborele unei familii', h: 700 } },
      ordine: ['Cum notezi bărbatul bolnav din generația a doua? Explică notația.', 'Cine e persoana marcată cu săgeată și ce arată săgeata?', 'Ce înseamnă simbolurile de la I/1, II/3 cu II/4, III/1 și III/3?', 'Cum ar fi arătat linia dintre doi soți care sunt rude?', 'Ce două etape are întocmirea unui arbore și pe ce linii faci ancheta?', 'Ce poți afla dintr-un arbore?'],
      abrevieri: 'I/1 II/2 II/3 II/4 III/1 III/2 III/3',
      presupus: NEBAREM,
      items: [
        { g: 'Notația', t: 'II/2: generația cu cifră romană, persoana cu cifră arabă', la: 'simboluri' },
        { g: 'Săgeata', t: 'III/2, băiatul bolnav: probandul (în carte, săgeata marchează consultandul)', la: 'simboluri' },
        { g: 'Simbolurile', t: 'I/1: bărbat afectat (plin), decedat (bară oblică)', la: 'simboluri' },
        { g: 'Simbolurile', t: 'II/3 și II/4: gemene monozigote (pornesc din același punct, cu bară)', la: 'simboluri' },
        { g: 'Simbolurile', t: 'III/1: avort spontan (triunghi)', la: 'simboluri' },
        { g: 'Simbolurile', t: 'III/3: sarcină în curs (P)', la: 'simboluri' },
        { g: 'Simbolurile', t: 'căsătorie consangvină: linie dublă', la: 'simboluri' },
        { g: 'Etapele', t: 'ancheta familială, apoi reprezentarea grafică', la: 'ancheta' },
        { g: 'Etapele', t: 'ancheta pe linie ascendentă, descendentă și colaterală', la: 'ancheta' },
        { g: 'Ce afli', t: 'natura ereditară a caracterului', la: 'citire' },
        { g: 'Ce afli', t: 'mecanismul de transmitere', la: 'citire' },
        { g: 'Ce afli', t: 'expresivitatea variabilă și cosegregarea cu alte boli', la: 'citire' },
      ],
    },
  },
  {
    id: 'autozomal', titlu: 'Autozomal: AD și AR', minute: 15,
    slides: sl('termeni', 'ad', 'adTab', 'ar', 'arTab'),
    statie: {
      scena: { scene: 'pedigree', sceneOpts: { tree: 'ST2', title: 'Familia · sarcină în curs', h: 520 } },
      enunt: 'Doi părinți sănătoși au o fată bolnavă și un băiat sănătos. Mama e din nou însărcinată.',
      ordine: ['Ce mecanism de transmitere e? Argumentează din arbore.', 'Ce genotip au părinții și fata bolnavă?', 'Care e riscul pentru sarcina în curs? Fă încrucișarea.', 'Fata bolnavă va avea copii cu un bărbat AA, apoi cu un purtător. Ce risc au?', 'Prin ce ar fi arătat altfel familia dacă boala era autozomal dominantă?'],
      abrevieri: 'AA',
      presupus: NEBAREM,
      items: [
        { g: 'Mecanismul', t: 'autozomal recesiv', la: 'ar' },
        { g: 'Mecanismul', t: 'părinți sănătoși cu copil bolnav: transmitere discontinuă', la: 'ar' },
        { g: 'Genotipurile', t: 'părinții: Aa × Aa, purtători sănătoși', la: 'ar' },
        { g: 'Genotipurile', t: 'fata bolnavă: aa', la: 'ar' },
        { g: 'Riscul', t: 'Aa × Aa → 1 AA + 2 Aa + 1 aa', la: 'arTab' },
        { g: 'Riscul', t: 'sarcina în curs: 25% bolnav, 50% purtător', la: 'arTab' },
        { g: 'Copiii fetei', t: 'aa × AA → 0% bolnavi, toți purtători', la: 'arTab' },
        { g: 'Copiii fetei', t: 'aa × Aa → 50% bolnavi', la: 'arTab' },
        { g: 'Dacă era AD', t: 'transmitere continuă: un părinte al bolnavului ar fi afectat', la: 'ad' },
        { g: 'Dacă era AD', t: 'bolnavi AA și Aa; cazul tipic Aa × aa → 50%', la: 'ad' },
      ],
    },
  },
  {
    id: 'legat-x', titlu: 'Legat de X: XR și XD', minute: 15,
    slides: sl('xr', 'xrTab', 'xd', 'xdTab', 'semnaturi'),
    statie: {
      scena: { scene: 'pedigree', sceneOpts: { tree: 'ST3', title: 'Familia · aceeași boală la bunic și la nepot', h: 700 } },
      enunt: 'Bunicul matern și un nepot au aceeași boală. Mama băiatului e din nou însărcinată.',
      ordine: ['Ce mecanism de transmitere e? Argumentează din arbore.', 'Ce genotip au I/1, II/1, II/2 și III/1?', 'Ce risc are sarcina în curs? Dar III/2, să fie purtătoare?', 'III/1 și o femeie sănătoasă, nepurtătoare: ce copii vor avea?', 'Dacă era dominantă legată de X: ce copii are un tată bolnav?'],
      abrevieri: 'I/1 II/1 II/2 III/1 III/2',
      presupus: NEBAREM,
      items: [
        { g: 'Mecanismul', t: 'recesiv legat de X', la: 'xr' },
        { g: 'Mecanismul', t: 'doar bărbați bolnavi, printr-o femeie sănătoasă purtătoare', la: 'xr' },
        { g: 'Mecanismul', t: 'bunic matern → nepot: transmitere în diagonală', la: 'xr' },
        { g: 'Genotipurile', t: 'I/1 și III/1: XᵃY', la: 'xr' },
        { g: 'Genotipurile', t: 'II/1: XᴬXᵃ, purtătoare obligatorie (are X-ul tatălui bolnav)', la: 'xrTab' },
        { g: 'Genotipurile', t: 'II/2: XᴬY', la: 'xr' },
        { g: 'Sarcina', t: 'XᴬXᵃ × XᴬY: 50% din băieți bolnavi, deci 25% pe sarcină', la: 'xrTab' },
        { g: 'Sarcina', t: 'fetele nu fac boala; 50% din ele sunt purtătoare', la: 'xrTab' },
        { g: 'III/2', t: '50% risc să fie purtătoare', la: 'xrTab' },
        { g: 'Copiii lui III/1', t: 'XᴬXᴬ × XᵃY: niciun copil bolnav', la: 'xrTab' },
        { g: 'Copiii lui III/1', t: 'toate fetele purtătoare; băieții primesc Y, deci sunt sănătoși', la: 'xrTab' },
        { g: 'Dacă era XD', t: 'tatăl bolnav: toate fiicele bolnave, niciun fiu', la: 'xd' },
      ],
    },
  },
  {
    id: 'riscul', titlu: 'Riscul și Hardy-Weinberg', minute: 10,
    slides: sl('risc', 'exEred'),
    statie: {
      scena: { scene: 'segTab', sceneOpts: { title: 'Datele problemei', rows: [['boală autozomal recesivă'], ['frecvența bolii în populație: 1 / 40.000'], ['p + q = 1'], ['p² + 2pq + q² = 1']] } },
      ordine: ['Cât e frecvența alelei recesive?', 'Cât e frecvența heterozigoților (purtătorilor)?', 'Care e probabilitatea să se formeze un cuplu de heterozigoți?', 'Ce risc are un copil al unui astfel de cuplu?', 'Doi părinți cu acondroplazie: ce risc au copiii lor?', 'Ce faci când nu cunoști genotipul părinților?'],
      presupus: NEBAREM,
      items: [
        { g: 'Alela recesivă', t: 'frecvența bolii = q² = 1/40.000', la: 'risc' },
        { g: 'Alela recesivă', t: 'q = 1/200', la: 'risc' },
        { g: 'Heterozigoții', t: 'p ≈ 1, deci 2pq ≈ 2 × 1/200 = 1/100', la: 'risc' },
        { g: 'Cuplul', t: '1/100 × 1/100 = 1/10.000', la: 'risc' },
        { g: 'Copilul', t: 'Aa × Aa → 25% bolnav', la: 'exEred' },
        { g: 'Acondroplazia', t: 'Aa × Aa: AA letal 25%, Aa bolnavi 50%, aa sănătoși 25%', la: 'risc' },
        { g: 'Acondroplazia', t: 'din copiii născuți vii: 2/3 bolnavi, 1/3 sănătoși', la: 'risc' },
        { g: 'Genotip necunoscut', t: 'teorema probabilităților și frecvența purtătorilor din populație', la: 'risc' },
      ],
    },
  },
  {
    id: 'abo-rh', titlu: 'ABO, Rh, paternitatea', minute: 15,
    slides: sl('abo', 'bombay', 'paternitate', 'rh', 'exAbo'),
    statie: {
      scena: { scene: 'segTab', sceneOpts: { title: 'Cine poate fi tatăl copilului?', head: ['cine', 'ABO', 'Rh'], rows: [['mama', 'A (II)', 'Rh−'], ['copilul', 'O (I)', 'Rh+'], ['bărbatul 1', 'AB (IV)', 'Rh+'], ['bărbatul 2', 'B (III)', 'Rh−'], ['bărbatul 3', 'B (III)', 'Rh+']] } },
      ordine: ['Ce genotip au mama și copilul, la ABO și la Rh?', 'Ce alele trebuie să vină de la tată?', 'Judecă pe rând cei trei bărbați.', 'Ce poți spune despre bărbatul care nu e exclus?', 'Ce excepție ar permite un copil O cu un părinte AB?', 'Mama e Rh−, copilul Rh+. Ce risc există la sarcina următoare și cum se previne?'],
      abrevieri: 'ABO Rh Rh+ Rh−',
      presupus: NEBAREM,
      items: [
        { g: 'Genotipurile', t: 'copilul: 00 și Dd', la: 'abo' },
        { g: 'Genotipurile', t: 'mama: A0 (a dat un 0) și dd', la: 'paternitate' },
        { g: 'De la tată', t: 'alela 0 și alela D', la: 'exAbo' },
        { g: 'Bărbatul 1', t: 'AB: exclus, un părinte AB nu poate avea copil O', la: 'paternitate' },
        { g: 'Bărbatul 2', t: 'Rh− (dd): exclus, doi părinți Rh− au doar copii Rh−', la: 'rh' },
        { g: 'Bărbatul 3', t: 'B0 și Rh+: nu poate fi exclus', la: 'paternitate' },
        { g: 'Regula', t: 'paternitatea se poate doar exclude, nu se dovedește', la: 'paternitate' },
        { g: 'Excepția', t: 'fenotipul Bombay: hh, pare grupa O', la: 'bombay' },
        { g: 'Rh', t: 'boala hemolitică a nou-născutului, la sarcina următoare cu făt Rh+', la: 'rh' },
        { g: 'Rh', t: 'mama face anti-D; cei de tip IgG trec placenta → hemoliză', la: 'rh' },
        { g: 'Rh', t: 'profilaxie: imunoglobuline anti-D la femeia Rh− neimunizată', la: 'rh' },
      ],
    },
  },
];
