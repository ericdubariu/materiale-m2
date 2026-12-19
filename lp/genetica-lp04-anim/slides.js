// Conținutul slide-urilor Genetică LP 4 (Modulul 2): anomaliile cromozomiale structurale.
// Sursa principală: caietul „Genetică medicală pentru studenți – lucrări practice” (Csép et al., 2021) pag. 43–50.
// Completat cu cartea 1 (Pașcanu, Csép, Mureșan), cap. VI, pag. 58–78 (de acolo vin întrebările la teste).
// Tematica oficială pentru LP 4 n-a apărut încă: capitolul e PRESUPUS după ordinea din caiet.
// Slide-urile 3–4 = cum arată testul; 5–10 = baza pentru testul-surpriză; 11–28 = tot LP-ul, pentru oral; 29 = recapitulare.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['ADN', 'acidul dezoxiribonucleic'], ['ARN', 'acidul ribonucleic'], ['ARNr', 'ARN ribozomal'],
  ['FISH', 'hibridizarea fluorescentă in situ (EN: fluorescence in situ hybridization)'], ['PCR', 'reacția de polimerizare în lanț (EN: polymerase chain reaction)'],
  ['DI', 'dizabilitate intelectuală (retard mental)'], ['QI', 'coeficientul de inteligență'], ['Mb', 'megabaze (milioane de perechi de baze)'],
  ['LMC', 'leucemia mieloidă cronică'], ['LAL', 'leucemia acută limfoblastică'], ['LAM', 'leucemia acută mieloblastică'], ['LLC', 'leucemia limfoidă cronică'],
  ['SMD', 'sindroamele mielodisplazice'], ['LMNH', 'limfoamele maligne nehodgkiniene'], ['SVCF', 'sindromul velo-cardio-facial (DiGeorge)'], ['DSV', 'defect septal ventricular'], ['DSA', 'defect septal atrial'],
  ['M2', 'subtipul M2 de LAM'], ['M3', 'subtipul M3 de LAM'], ['M4', 'subtipul M4 de LAM'], ['M5', 'subtipul M5 de LAM'],
  ['p', 'brațul scurt'], ['q', 'brațul lung'], ['n', 'număr haploid de cromozomi (23)'], ['G0', 'faza de repaus a ciclului celular'], ['G1', 'faza dinaintea replicării ADN'], ['S', 'faza de replicare a ADN'], ['G2', 'faza de după replicarea ADN'],
  ['del', 'deleție'], ['r', 'cromozom inelar (ring)'], ['i', 'izocromozom'], ['dup', 'duplicație'], ['inv', 'inversie'], ['ins', 'inserție'], ['rcp', 'translocație reciprocă'], ['rob', 'translocație robertsoniană'], ['dic', 'cromozom dicentric'], ['mar', 'cromozom marker'], ['der', 'cromozom derivat'], ['t', 'translocație'],
  ['Ph', 'cromozomul Philadelphia = der(22) din t(9;22)'], ['abl', 'oncogena Abelson, de pe cromozomul 9'], ['bcr', 'regiunea genei de pe cromozomul 22 (EN: breakpoint cluster region)'],
  ['5p−', 'deleția brațului scurt al cromozomului 5'], ['4p−', 'deleția brațului scurt al cromozomului 4'], ['21q−', 'deleția brațului lung al cromozomului 21'], ['5q', 'brațul lung al cromozomului 5'], ['7q', 'brațul lung al cromozomului 7'], ['20q', 'brațul lung al cromozomului 20'], ['6q', 'brațul lung al cromozomului 6'], ['12p', 'brațul scurt al cromozomului 12'],
  ['r(21)', 'cromozom 21 inelar'], ['r(X)', 'cromozom X inelar'], ['r(18)', 'cromozom 18 inelar'], ['r(22)', 'cromozom 22 inelar'], ['r(15)', 'cromozom 15 inelar'],
  ['i(Xq)', 'izocromozom de braț lung X'], ['i(Xp)', 'izocromozom de braț scurt X'], ['i(17q)', 'izocromozom de braț lung 17'], ['i(5p)', 'izocromozom de braț scurt 5'],
  ['15q11-13', 'brațul lung al cromozomului 15, benzile 11–13'], ['7q11.23', 'brațul lung al cromozomului 7, banda 11.23'], ['22q11.2', 'brațul lung al cromozomului 22, banda 11.2'], ['10p13', 'brațul scurt al cromozomului 10, banda 13'],
  ['inv(9)', 'inversia pericentrică a cromozomului 9'], ['inv(16)', 'inversia cromozomului 16'], ['dup12q', 'duplicația brațului lung 12'], ['dup17q', 'duplicația brațului lung 17'],
  ['t(9;22)', 'translocația 9–22 (cromozomul Philadelphia)'], ['t(11;22)', 'translocația 11–22'], ['t(15;17)', 'translocația 15–17'], ['t(8;14)', 'translocația 8–14'], ['t(14;18)', 'translocația 14–18'], ['t(8;21)', 'translocația 8–21'],
  ['rob(13q14q)', 'translocație robertsoniană 13–14'], ['rob(21q14q)', 'translocație robertsoniană 21–14'], ['rob(14q21q)', 'translocație robertsoniană 14–21'], ['rob(21q21q)', 'translocație robertsoniană între cei doi 21'], ['der(14;21)', 'cromozomul derivat din 14q + 21q'],
  ['der(M)', 'cromozomul M derivat'], ['der(N)', 'cromozomul N derivat'], ['der(22)', 'cromozomul 22 derivat'], ['der(9)', 'cromozomul 9 derivat'],
  ['14q', 'brațul lung al cromozomului 14'], ['21q', 'brațul lung al cromozomului 21'], ['13q', 'brațul lung al cromozomului 13'], ['q34', 'banda 34 a brațului lung'], ['q11', 'banda 11 a brațului lung'],
  ['13q14', 'brațul lung al cromozomului 13, banda 14'], ['11p13', 'brațul scurt al cromozomului 11, banda 13'],
  ['+12', 'trisomia 12'], ['+8', 'trisomia 8'], ['−7', 'monosomia 7'],
  ['45,X', 'monosomie X (Turner)'], ['X', 'heterozomul X'], ['Y', 'heterozomul Y'], ['TEST', 'numele foii de test'], ['V1', 'varianta 1 a testului'], ['V2', 'varianta 2 a testului'], ['A–D', 'variantele de răspuns ale grilei'],
  ['EN', 'termenul în engleză'], ['ex.', 'de exemplu'], ['pag.', 'pagina'], ['cr.', 'cromozomul'], ['cap.', 'capitolul'], ['vs.', 'față de (versus)'], ['min', 'minute'],
  ['XXY', 'cariotip cu un X în plus la băiat (Klinefelter)'], ['cen', 'centromerul'], ['pter', 'capătul (telomerul) brațului scurt'], ['qter', 'capătul (telomerul) brațului lung'], ['ISCN', 'sistemul internațional de nomenclatură citogenetică umană (EN: International System for Human Cytogenetic Nomenclature)'], ['h', 'constricția secundară (heteromorfism)'], ['upd', 'disomie uniparentală'], ['mat', 'matern'], ['pat', 'patern'], ['+mar', 'cromozom marker în plus'], ['10q+', 'brațul lung al cromozomului 10 alungit'], ['21q−', 'deleția brațului lung al cromozomului 21'], ['9qh+', 'constricția secundară de pe 9q alungită'], ['7q31', 'cromozomul 7, brațul lung, regiunea 3, banda 1'], ['18q22', 'cromozomul 18, brațul lung, regiunea 2, banda 2'], ['Xp21.2', 'cromozomul X, brațul scurt, regiunea 2, banda 1, subbanda 2'], ['p11', 'regiunea 1, banda 1 a brațului scurt'], ['p12', 'regiunea 1, banda 2 a brațului scurt'], ['q21', 'regiunea 2, banda 1 a brațului lung'], ['46,XX', 'cariotip normal feminin'], ['46,XY', 'cariotip normal masculin'],
  ['rob(13q21q)', 'translocație robertsoniană 13–21'], ['rob(13;14)', 'translocație robertsoniană 13–14'], ['der(13;21)', 'cromozomul derivat din 13q + 21q'], ['rcp(2;5)', 'translocație reciprocă între cromozomii 2 și 5'],
  ['t(18;21)', 'translocația reciprocă 18–21'], ['der(18)', 'cromozomul 18 derivat'], ['der(21)', 'cromozomul 21 derivat'], ['del(1)', 'deleție pe cromozomul 1'], ['t', 'translocație'],
  ['q10', 'punctul de rupere chiar la centromer, pe brațul lung'], ['q21', 'banda 21 a brațului lung'], ['q31', 'banda 31 a brațului lung'], ['p11', 'banda 11 a brațului scurt'], ['2p', 'brațul scurt al cromozomului 2'],
  ['n + 1', 'gamet cu un cromozom în plus'], ['n − 1', 'gamet cu un cromozom lipsă'], ['XX', 'sex feminin'], ['XY', 'sex masculin'], ['sl.', 'slide-ul'],
];
export const TERMS = [
  ['clastogen', 'clastogeni', 'agenți din mediu care rup cromozomii (radiații ionizante, unele chimicale, virusuri)'],
  ['acentric', 'fragment acentric', 'bucată de cromozom fără centromer: nu se prinde de fus și se pierde'],
  ['situsuri fragile', 'situsuri fragile', 'locuri de pe cromozom unde ruptura apare mai ușor'],
  ['crossing-over inegal', 'crossing-over inegal', 'schimb de segmente între omologi împerecheați greșit: unul câștigă, altul pierde'],
  ['monosomie parțial', 'monosomie parțială', 'o bucată de cromozom e într-un singur exemplar'],
  ['trisomie parțial', 'trisomie parțială', 'o bucată de cromozom e în trei exemplare'],
  ['echilibrat', 'anomalie echilibrată', 'nu se pierde și nu se câștigă material genetic'],
  ['acrocentric', 'acrocentric', 'cromozom cu centromerul aproape de capăt (13, 14, 15, 21, 22, Y)'],
  ['telocentric', 'telocentric', 'cromozom cu centromerul chiar la capăt'],
  ['genelor contigue', 'sindrom al genelor contigue', 'se pierd mai multe gene vecine deodată'],
  ['disomie uniparental', 'disomie uniparentală', 'ambele copii ale unui cromozom vin de la același părinte'],
  ['patognomonic', 'patognomonic', 'semn care singur pune diagnosticul'],
  ['hipertelorism', 'hipertelorism', 'ochi depărtați'],
  ['epicantus', 'epicantus', 'pliu de piele peste unghiul intern al ochiului'],
  ['antimongoloid', 'fante palpebrale antimongoloide', 'ochi oblici în jos și în afară'],
  ['micrognat', 'micrognatism', 'mandibulă mică'],
  ['retrognat', 'retrognatism', 'mandibulă retrasă'],
  ['microcefal', 'microcefalie', 'cap mult mai mic decât normal'],
  ['dolicocefal', 'dolicocefalie', 'cap alungit din față în spate'],
  ['brahicefal', 'brahicefalie', 'cap scurt, rotund'],
  ['prognatism', 'prognatism', 'mandibulă proeminentă'],
  ['ataxi', 'ataxie', 'mers și mișcări necoordonate'],
  ['comițial', 'crize comițiale', 'crize epileptice'],
  ['hipogonadism', 'hipogonadism', 'gonade care funcționează slab'],
  ['hipostatur', 'hipostatură', 'statură mică'],
  ['hipotoni', 'hipotonie', 'tonus muscular scăzut'],
  ['hipertoni', 'hipertonie', 'tonus muscular crescut'],
  ['criptorhidi', 'criptorhidie', 'testicul necoborât în scrot'],
  ['hipospadias', 'hipospadias', 'uretra se deschide pe fața inferioară a penisului'],
  ['sindactil', 'sindactilie', 'degete unite'],
  ['coarctați', 'coarctația aortei', 'îngustarea aortei'],
  ['Fallot', 'tetralogia Fallot', 'malformație cardiacă cianogenă cu 4 defecte'],
  ['cianogen', 'malformații cianogene', 'malformații cardiace care dau cianoză (piele vineție)'],
  ['hipoparatiroid', 'hipoparatiroidism', 'paratiroidele secretă prea puțin parathormon → calciul scade'],
  ['hipocalcemi', 'hipocalcemie', 'calciu scăzut în sânge'],
  ['hipercalcemi', 'hipercalcemie', 'calciu crescut în sânge'],
  ['supravalvular', 'stenoză aortică supravalvulară', 'aorta e îngustată chiar deasupra valvei'],
  ['laxitate', 'laxitate articulară', 'articulații prea mobile'],
  ['micronucle', 'micronuclei', 'nuclei mici formați din fragmentele acentrice rămase în afara nucleului'],
  ['oncogen', 'oncogenă', 'genă care, activată anormal, favorizează cancerul'],
  ['proteinkinaz', 'proteinkinază', 'enzimă care fosforilează alte proteine'],
  ['spermatogenez', 'spermatogeneză', 'formarea spermatozoizilor'],
  ['meningiom', 'meningiom', 'tumoră a meningelor'],
];

const SURSA = ['caietul (Csép, 2021) pag. 43–50, 79', 'cartea 1 (Pașcanu) pag. 58–74, 79–85'];

export const SLIDES = [
  // ---------------- COPERTA + HARTA ----------------
  {
    deckName: 'Genetică · LP 4 · Anomaliile cromozomiale structurale',
    scene: 'cover4', anim: false, spec: 'Static: trei plăcuțe ca în caiet (deleție terminală, translocație reciprocă, translocație robertsoniană) și banda cu cele 6 sindroame (Cri du chat, Wolf-Hirschhorn cu roșu; Prader-Willi, Angelman, Williams, DiGeorge cu albastru).',
    kick: 'Genetică · LP 4 · Modulul 2', title: 'Cromozomul se rupe și se lipește greșit: anomaliile structurale',
    hud: SURSA,
    points: [
      { h: 'Un singur cromozom', d: ['deleții, inel, duplicații, inversii, izocromozomi'] },
      { h: 'Doi cromozomi', d: ['translocații reciproce, robertsoniene, inserții, dicentrici'] },
      { h: 'Riscul pentru copii', d: ['purtătorul echilibrat e sănătos, dar face gameți dezechilibrați'] },
      { h: 'Sindroamele și formula', d: ['Cri du chat, Wolf-Hirschhorn, microdelețiile; cancerul; nomenclatura ISCN'] },
    ],
  },
  {
    scene: 'guide2', anim: false, spec: 'Static: 7 benzi cu părțile deck-ului și intervalele de slide-uri; jos, caseta cu aplicațiile practice.',
    sceneOpts: { rows: [['Așa arată testul', 'slide-urile 3–4'], ['Test-surpriză · baza', '5–10'], ['A · Un singur cromozom', '11–17'], ['B · Doi cromozomi', '18–22'], ['C · Sindroamele', '23–26'], ['D–E · Cancer + nomenclatura', '27–29'], ['F · Exercițiile', '30'], ['G · Cum rezolvi exercițiile', '31–35'], ['Recapitulare', '36–40']], hot: [0, 1], groups: [[0, 1], [2, 3, 4, 5, 6, 7], []], apps: ['desenezi tipurile\nde anomalii', 'recunoști fenotipurile\npe poze', 'gameții purtătorului\nrob(14q21q), rob(21q21q)'] },
    kick: 'Înainte să începi', title: 'Întâi testul și baza lui, apoi tot LP-ul pentru oral',
    hud: ['tematica oficială: cartea 1 pag. 58–74, 79–85 · caietul pag. 43–50, 79'],
    points: [
      { h: 'Testul-surpriză de marți 22.12', d: ['!!9 grile!! din LP 3 + LP 4 (aici: LP 4)', 'slide-urile 3–4: cum arată și unde se greșește; 5–10: baza, pe scurt'] },
      { h: 'Examenul final de LP (oral)', d: ['înveți părțile A–G și exersezi cu voce tare caseta **„La oral spui așa”**'] },
      { h: 'Aplicațiile practice (cartea 1)', d: ['proiecția tipurilor de anomalii și a fenotipurilor', 'mecanismul și efectele reproductive ale rob(14q21q) și rob(21q21q)'] },
    ],
  },

  // ---------------- AȘA ARATĂ TESTUL ----------------
  {
    scene: 'testFmt', anim: false, spec: 'Static: foaia testului (V1 în față, V2 în spate), ceasul de 10 minute, exercițiul 1 din caiet (pag. 49) cu variantele A–D, două marcate corect; pe punctul 3 apare banda roșie.',
    sceneOpts: { qn: 1, q: 'Anomalii cu doi cromozomi și două puncte de ruptură:', opts: ['Inversie', 'Deleție interstițială', 'Translocație reciprocă', 'Translocație robertsoniană'], ok: [2, 3], foot: '1, 2 sau 3 variante corecte · totul sau nimic' },
    kick: 'Așa arată testul', title: '9 grile în 10 minute, din LP-ul de azi',
    hud: ['testele din 24.11 și 8.12 · exercițiile din caiet, pag. 49–50'],
    points: [
      { h: 'Formatul', d: ['foaie tipărită: **9 întrebări**, variante A–D; ~10 minute; V1 și V2, pe rânduri'] },
      { h: 'Câte variante sunt corecte', d: ['de obicei 1–2, dar a fost și una cu 3', 'aici: inversia și deleția interstițială sunt pe !!un singur cromozom!! → C și D'] },
      { h: 'Totul sau nimic (după colegi)', d: ['punctul se ia doar dacă bifezi !!exact variantele corecte!!'] },
      { h: 'De unde vin întrebările', d: ['exercițiile din caiet și testele vechi: le găsești rezolvate pe slide-ul 30'] },
    ],
  },
  {
    scene: 'recap4', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Așa arată testul · capcanele', title: 'Unde se greșește la grilele de LP 4',
    table: {
      head: ['Nu confunda', 'Diferența'],
      rows: [
        ['paracentrică vs. pericentrică', 'para = un braț, forma !!nu se schimbă!!; peri = prinde centromerul, forma se poate schimba'],
        ['echilibrate', 'inversii, inserții, translocații reciproce și robertsoniene: fără câștig / pierdere'],
        ['neechilibrate', 'deleții, duplicații, inel, izocromozomi, dicentrici'],
        ['deleția „pericentrică”', 'nu există: !!peri / para sunt inversii!!; delețiile sunt terminale sau interstițiale'],
        ['Prader-Willi vs. Angelman', '15q11-13: Prader-Willi = lipsește copia !!paternă!!; Angelman = lipsește copia maternă'],
        ['Cri du chat vs. Wolf', 'Cri du chat = 5p−; Wolf-Hirschhorn = 4p−'],
        ['numărul de cromozomi', 'robertsoniana și dicentricul → 45; reciproca → tot 46'],
      ],
    },
  },

  // ---------------- TEST-SURPRIZĂ · BAZA ----------------
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Neechilibrate', ['pierdere / câștig de material genetic', 'modificări fenotipice', 'deleții', 'cromozomi inelari', 'izocromozomi', 'duplicații']], ['Echilibrate', ['fără pierdere / câștig de material', 'fără modificări fenotipice', 'inversii', 'inserții', 'translocații reciproce', 'translocații robertsoniene']]], map: [[0, [0, 1]], [1, [0, 1]], [0, [2, 3, 4, 5]], [1, [2, 3, 4, 5]]] },
    spec: 'Static: tabelul din caiet pag. 43, două coloane; se aprind rândurile punctului.',
    kick: 'Test-surpriză · baza 1 din 6', title: 'Echilibrată = același material, doar mutat; neechilibrată = plus sau minus',
    hud: ['caietul pag. 43'],
    points: [
      { h: 'Ce sunt', d: ['rupturi cromozomiale urmate de !!reunire, rearanjare sau pierdere!! de fragmente', 'cauze: virusuri, radiații ionizante, substanțe chimice, îmbătrânire; spontan; crossing-over inegal'] },
      { h: 'Echilibrate', d: ['fără pierdere / câștig de material genetic → fără modificări fenotipice'] },
      { h: 'Neechilibrate: lista', d: ['deleții, cromozomi inelari, izocromozomi, duplicații'] },
      { h: 'Echilibrate: lista', d: ['inversii, inserții, translocații reciproce, !!translocații robertsoniene!!'] },
    ],
    xtra: 'Cartea 1 pune la neechilibrate și cromozomii dicentrici.',
  },
  {
    scene: 'tiles', anim: false, sceneOpts: { tiles: ['delt', 'deli', 'ring', 'iso', 'dup', 'dupi', 'invpa', 'invpe'], cols: 3, map: [[0, 1], [2, 3], [4, 5], [6, 7]] },
    spec: 'Static: 8 plăcuțe ca schemele din caiet (pag. 44–45): cromozom cu segmente A–F, săgeată, rezultatul; fragmentele pierdute sunt tăiate cu X roșu. Se aprind plăcuțele punctului.',
    kick: 'Test-surpriză · baza 2 din 6', title: 'Un singur cromozom: cinci tipuri de desenat',
    hud: ['caietul pag. 44–45'],
    points: [
      { h: 'Deleția (del)', d: ['terminală (1 ruptură) sau interstițială (2 rupturi pe același braț)', 'rezultat: !!monosomie parțială!!'] },
      { h: 'Inelul (r) și izocromozomul (i)', d: ['r: câte o ruptură pe fiecare braț, capetele se pierd, restul se închide', 'i: un braț în dublu exemplar, celălalt lipsește'] },
      { h: 'Duplicația (dup)', d: ['un fragment în dublu exemplar, în tandem sau în tandem inversat: !!trisomie parțială!!'] },
      { h: 'Inversia (inv)', d: ['fragmentul dintre 2 rupturi se rotește cu 180°', 'paracentrică (un braț) sau !!pericentrică!! (prinde centromerul)'] },
    ],
  },
  {
    scene: 'tiles', anim: false, sceneOpts: { tiles: ['rcp', 'rob', 'ins', 'dic'], cols: 2, map: [[0], [1], [2], [3]] },
    spec: 'Static: 4 plăcuțe ca în caiet (pag. 46–47): translocația reciprocă (2 der), robertsoniana (brațele lungi a doi acrocentrici, brațele scurte pierdute), inserția (D trece de pe un cromozom pe altul), dicentricul.',
    kick: 'Test-surpriză · baza 3 din 6', title: 'Doi cromozomi: schimb, fuziune, inserție, dicentric',
    hud: ['caietul pag. 46–47'],
    points: [
      { h: 'Translocația reciprocă (rcp)', d: ['câte o ruptură pe 2 cromozomi, fragmentele se schimbă: !!doi cromozomi derivați!!'] },
      { h: 'Translocația robertsoniană (rob)', d: ['doi acrocentrici se unesc la centromer, brațele scurte se pierd: !!45 de cromozomi!!', 'ex. t(14q;21q); în formulă: 46,XX,der(14;21)(q10;q10),+21 (q10 = centromerul)'] },
      { h: 'Inserția (ins)', d: ['un fragment trece pe alt cromozom: 3 rupturi'] },
      { h: 'Dicentricul (dic)', d: ['două centromere pe același cromozom'] },
    ],
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Deleții microscopice (≥ 5 Mb)', ['Cri du chat · 5p−', 'plâns caracteristic, microcefalie', 'facies de lună plină, DI sever', 'Wolf-Hirschhorn · 4p−', 'cască de luptător grec', 'anomalii auriculare, DI sever']], ['Microdeleții (doar FISH)', ['Prader-Willi · del(15q11-q13)', 'hipotonie, obezitate, DI', 'Angelman · del(15q11-q13)', 'ataxie, crize de râs, convulsii', 'Williams · del(7)(q11.23)', 'stenoză aortică supravalvulară', 'DiGeorge · del(22q11.2)', 'malformații cardiace cianogene']]], map: [[0, [0, 1, 2]], [0, [3, 4, 5]], [1, [0, 1, 2, 3]], [1, [4, 5, 6, 7]]] },
    spec: 'Static: cele două tabele din caiet pag. 48; se aprind sindroamele punctului.',
    kick: 'Test-surpriză · baza 4 din 6', title: 'Șase sindroame prin deleție: două se văd la microscop, patru doar cu FISH',
    hud: ['caietul pag. 48'],
    points: [
      { h: 'Cri du chat · !!5p−!!', d: ['plâns caracteristic, microcefalie, facies de lună plină, dismorfism facial, deformări scheletice, DI sever'] },
      { h: 'Wolf-Hirschhorn · 4p−', d: ['microcefalie, facies de „cască de luptător grec”, anomalii auriculare, DI sever'] },
      { h: 'Microdeleții = sindroame ale genelor contigue', d: ['se văd doar cu !!FISH!!; se pierd mai multe gene învecinate', 'Prader-Willi și Angelman: aceeași regiune, 15q11-q13'] },
      { h: 'Williams și DiGeorge', d: ['Williams 7q11.23: dismorfism, stenoză aortică supravalvulară, hipercalcemie, DI', 'DiGeorge !!22q11.2!!: DI, malformații cardiace cianogene, despicătură palatină'] },
    ],
  },
  {
    scene: 'pwas', anim: false, sceneOpts: { map: [[0, 1], [2, 3]] },
    spec: 'Static: patru panouri cu perechea 15 (roz = de la mamă, albastru = de la tată): PW prin deleție paternă 75% și disomie maternă 25%; Angelman prin deleție maternă 95% și disomie paternă 5%; zona 15q11-13 punctată.',
    kick: 'Test-surpriză · baza 5 din 6', title: 'Aceeași deleție pe 15: contează de la ce părinte lipsește',
    hud: ['caietul pag. 48–49 · cartea 1 pag. 73'],
    points: [
      { h: 'Prader-Willi', d: ['lipsește 15q11-13 !!de origine paternă!! sau ambii 15 vin de la mamă (disomie uniparentală maternă)', 'nou-născut hipoton, cu tulburări de deglutiție; apoi obezitate'] },
      { h: 'Angelman', d: ['lipsește 15q11-13 !!de origine maternă!! sau ambii 15 vin de la tată (disomie uniparentală paternă)', 'ataxie, crize de râs, crize convulsive'] },
    ],
    say: 'Prader-Willi și Angelman au aceeași deleție, 15q11-13; în Prader-Willi lipsește copia paternă, în Angelman copia maternă.',
  },
  {
    scene: 'tiles', anim: false, sceneOpts: { tiles: ['rcp', 'rob'], cols: 2, map: [[0], [1], [1]] },
    spec: 'Static: plăcuțele translocației reciproce și robertsoniene, mari; se aprinde plăcuța punctului.',
    kick: 'Test-surpriză · baza 6 din 6', title: 'Purtătorul echilibrat e sănătos, dar riscă pentru copii',
    hud: ['cartea 1 pag. 66–69 · caietul pag. 50'],
    points: [
      { h: 'Translocația reciprocă echilibrată', d: ['fenotip normal; uneori sterilitate la bărbați (blochează spermatogeneza), fertilitate redusă la femei', 'risc teoretic 50%, risc practic !!1–10%!! (embrionii dezechilibrați mor)'] },
      { h: 'Robertsoniana 14/21', d: ['6 tipuri de gameți; risc teoretic de Down 33%', 'real: !!10% dacă e purtătoare mama, 1–3% dacă e purtător tatăl!!'] },
      { h: 'Robertsoniana 21/21', d: ['gameți doar cu 21 dublu sau fără 21 → copii doar cu Down: risc !!100%!!'] },
    ],
  },

  // ---------------- A · UN SINGUR CROMOZOM ----------------
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['De ce se rupe', ['spontan: în situsuri fragile', 'clastogeni: radiații ionizante', 'clastogeni: substanțe chimice', 'clastogeni: virusuri', 'procese de îmbătrânire (caietul)', 'crossing-over inegal (omologi împerecheați greșit)']], ['Ce fel de ruptură', ['cromozomică: agentul acționează în G0 / G1', 'înainte de replicare → pe ambele cromatide', 'izocromatidică: ambele cromatide rupte la același nivel', 'cromatidică: agentul acționează în S / G2', 'după replicare → o singură cromatidă']]], map: [[0, [0, 1, 2, 3, 4, 5]], [1, [0, 1, 2]], [1, [3, 4]]] },
    spec: 'Static: două coloane, cauzele rupturilor și cele două tipuri de rupturi; se aprind rândurile punctului.',
    kick: 'A · Cum apar', title: 'Ruptura vine din mediu sau spontan; momentul din ciclu decide câte cromatide prinde',
    hud: ['cartea 1 pag. 58 · caietul pag. 43'],
    points: [
      { h: 'Mecanismul', d: ['cromozomul se rupe, apoi capetele se reunesc anormal sau se pierd fragmente', 'spontan (în !!situsuri fragile!!), prin clastogeni (radiații ionizante, chimicale, virusuri) sau prin crossing-over inegal'] },
      { h: 'Rupturile cromozomice', d: ['agentul lovește în !!G0 sau G1!!, înainte de replicare: după replicare leziunea se copiază „în oglindă” pe ambele cromatide'] },
      { h: 'Rupturile cromatidice', d: ['agentul lovește în S sau G2, după replicare: e prinsă !!o singură cromatidă!!'] },
    ],
    say: 'Anomaliile structurale apar prin ruperea cromozomilor urmată de reunirea anormală a capetelor sau de pierderea unor fragmente.',
  },
  {
    scene: 'brkTab', anim: false, sceneOpts: { map: [[[0, 1]], [[1, 1], [1, 2]], [[2, 1], [2, 2]]] },
    spec: 'Static: tabelul 3 din cartea 1 (o / două / trei rupturi × un / doi cromozomi); se aprind celulele punctului.',
    kick: 'A · Clasificarea', title: 'Numeri cromozomii și rupturile, și afli tipul de anomalie',
    hud: ['cartea 1 pag. 59, tabelul 3'],
    points: [
      { h: 'O ruptură', d: ['un cromozom: !!deleție terminală!!'] },
      { h: 'Două rupturi', d: ['un cromozom: deleție interstițială, inel, duplicație / deleție prin schimb inegal între cromatide surori, inversie', 'doi cromozomi: translocație reciprocă, robertsoniană, duplicație / deleție prin recombinare inegală'] },
      { h: 'Trei rupturi', d: ['un cromozom: rearanjări variate; doi cromozomi: !!inserție!!'] },
    ],
    why: 'O anomalie structurală e stabilă când cromozomul rezultat are un singur centromer. Izocromozomul e un tip special, în afara tabelului.',
  },
  {
    scene: 'delAnim', anim: true, beatDur: 6,
    spec: 'Punctul 1: stânga, cromozomul AB|CDE: apare tăietura roșie între A și B, segmentul A pleacă în sus-stânga, se estompează și e tăiat cu X. Punctul 2: dreapta, AB|CDEF: două tăieturi (C/D și D/E), D iese spre dreapta-jos și e tăiat cu X, E și F urcă și se lipesc de C. Punctul 3: rămân ambele rezultate și apare „monosomie parțială”.',
    kick: 'A · Delețiile (del)', title: 'Deleția pierde o bucată: monosomie parțială',
    hud: ['cartea 1 pag. 60–61 · caietul pag. 44, 48'],
    points: [
      { h: 'Deleția terminală', d: ['o ruptură; fragmentul terminal acentric se pierde, la capătul rupt se formează un telomer nou'] },
      { h: 'Deleția interstițială', d: ['două rupturi pe același braț; fragmentul din mijloc se pierde, restul se reunește', '!!majoritatea delețiilor sunt interstițiale!!'] },
      { h: 'Consecința și diagnosticul', d: ['!!monosomie parțială!!', 'microscopice (≥ 5 Mb) → bandare; submicroscopice (microdeleții) → FISH'] },
    ],
        say: 'Deleția e o anomalie neechilibrată prin pierderea unui fragment cromozomial; poate fi terminală sau interstițială și dă o monosomie parțială.',
  },
  {
    scene: 'ringAnim', anim: true, beatDur: 6,
    spec: 'Punctul 1: cromozomul AB|CDEF; două tăieturi roșii (A/B pe brațul scurt, E/F pe brațul lung); A pleacă în sus, F în jos, ambele estompate și tăiate cu X. Punctul 2: segmentele rămase B, centromer, C, D, E se așază pe un cerc (inel închis). Punctul 3: apare lista r(X), r(21), r(18), r(22), r(15).',
    kick: 'A · Cromozomul inelar (r)', title: 'Două capete pierdute, restul se închide în inel',
    hud: ['cartea 1 pag. 62 · caietul pag. 44'],
    points: [
      { h: 'Cum apare', d: ['câte o ruptură !!pe brațe diferite!!; fragmentele terminale acentrice se pierd'] },
      { h: 'Inelul', d: ['capetele fragmentului cu centromer se unesc: deleție (monosomie parțială) la ambele capete'] },
      { h: 'Ce face', d: ['foarte instabil la mitoză, deci rar; efecte de regulă severe', 'cele mai frecvente: !!r(X), r(21), r(18)!!'] },
    ],
  },
  {
    scene: 'tiles', anim: false, sceneOpts: { tiles: ['dup', 'dupi'], cols: 2, map: [[0, 1], [0, 1], [0, 1]] },
    spec: 'Static: două plăcuțe mari: duplicația în tandem (AB|CDDE) și în tandem inversat (AB|CD~DE, al doilea D întors).',
    kick: 'A · Duplicațiile (dup)', title: 'Duplicația dublează o bucată: trisomie parțială',
    hud: ['cartea 1 pag. 62–63 · caietul pag. 45'],
    points: [
      { h: 'Ce e', d: ['un fragment în dublu exemplar pe un cromozom; apare !!între doi omologi!!: fragmentul rupt de pe unul se fixează pe celălalt'] },
      { h: 'Două variante', d: ['în tandem (ordinea normală) sau în tandem inversat (ordine inversă)', 'mecanism: de obicei !!crossing-over inegal!! între omologi'] },
      { h: 'Consecința', d: ['trisomie parțială pentru segmentul dublat', 'ex.: dup17q (boala Charcot-Marie-Tooth)'] },
    ],
  },
  {
    scene: 'invAnim', anim: true, beatDur: 6,
    spec: 'Punctul 1: stânga, AB|CDEF: blocul D-E se rotește 180° pe loc → AB|C E D F, literele E și D întoarse; apare „180°”. Punctul 2: dreapta, AB|CDEF: blocul B-centromer-C-D se rotește 180° → A D C | B E F; centromerul ajunge mai jos (forma s-a schimbat). Punctul 3: rămân ambele.',
    kick: 'A · Inversiile (inv)', title: 'Inversia întoarce o bucată cu 180°: genele rămân, ordinea se schimbă',
    hud: ['cartea 1 pag. 63–64 · caietul pag. 45'],
    points: [
      { h: 'Paracentrică', d: ['ambele rupturi !!pe același braț!!, fragmentul rotit nu conține centromerul', 'morfologia cromozomului rămâne nemodificată'] },
      { h: 'Pericentrică', d: ['câte o ruptură pe fiecare braț, fragmentul rotit !!conține centromerul!!', 'poate modifica morfologia (dacă e mare)'] },
      { h: 'Consecințe', d: ['de regulă fără efect fenotipic (doar ordinea genelor se schimbă)', 'tulburări de reproducere: sterilitate, avorturi spontane, copii malformați; ~1% din populație, risc 5–10%', '!!inv(9) pericentrică = variantă a normalului!!'] },
    ],
    say: 'Inversia rezultă prin ruperea cromozomului în două puncte și rotirea fragmentului cu 180 de grade; poate fi paracentrică sau pericentrică.',
  },
  {
    scene: 'isoAnim', anim: true, beatDur: 6, sceneOpts: {},
    spec: 'Punctul 1: cromozomul AB|CDE; linie roșie orizontală prin centromer; brațul p (A, B) pleacă la stânga cu centromerul, brațul q (C, D, E) la dreapta cu o copie a centromerului (telocentrici). Punctul 2: sub brațul p apare copia lui în oglindă (B, A întoarse) → i(Xp); deasupra brațului q apare copia lui (E, D, C întoarse) → i(Xq). Punctul 3: rămâne rezultatul.',
    kick: 'A · Izocromozomul (i) și markerul', title: 'Centromerul se rupe greșit, transversal: două brațe identice',
    hud: ['cartea 1 pag. 64–65 · caietul pag. 44'],
    points: [
      { h: 'Mecanismul clasic', d: ['eroare de mitoză: centromerul se clivează !!transversal!! (normal: longitudinal) → doi telocentrici'] },
      { h: 'Rezultatul', d: ['la metafaza următoare devin metacentrici cu brațe identice: i(Xp) și i(Xq)', 'un braț dublat (trisomie parțială), celălalt lipsă (monosomie parțială)'] },
      { h: 'Cel mai frecvent', d: ['!!i(Xq)!!, la unele paciente cu sindrom Turner'] },
    ],
      },

  // ---------------- B · DOI CROMOZOMI ----------------
  {
    scene: 'rcpAnim', anim: true, beatDur: 6,
    spec: 'Punctul 1: cromozomii M (AB|CDE, galben) și N (KL|MNO, albastru); E și N-O se desprind ușor în jos (tăietura). Punctul 2: săgeți roșii încrucișate; N-O se lipesc sub D (der(M) = AB|CDNO), E se lipește sub M (der(N) = KL|ME). Punctul 3: rămân cei doi der.',
    kick: 'B · Translocația reciprocă (rcp)', title: 'Doi cromozomi își schimbă vârfurile: doi derivați, nimic pierdut',
    hud: ['cartea 1 pag. 65–67 · caietul pag. 46'],
    points: [
      { h: 'Mecanismul', d: ['în interfază, câte o ruptură pe !!doi cromozomi neomologi!!; fragmentele acentrice se schimbă reciproc'] },
      { h: 'Rezultatul', d: ['doi cromozomi derivați (der); complement !!echilibrat!!, fenotip normal', 'fragmentele egale nu se văd la colorarea uniformă: trebuie bandare de înaltă rezoluție, cariotipare spectrală sau FISH'] },
      { h: 'Cât de des și ce riscă', d: ['1:400 de indivizi; mai des la bărbați cu sterilitate primară și la cupluri cu avorturi recurente', 'gameți anormali în meioza I: risc teoretic 50%, !!practic 1–10%!!'] },
    ],
    say: 'Translocația reciprocă e schimbul de fragmente între doi cromozomi neomologi rupți fiecare într-un punct; rezultă doi cromozomi derivați, cu un complement echilibrat.',
  },
  {
    scene: 'tiles', anim: false, sceneOpts: { tiles: ['ph'], cols: 1, max: 62, map: [[0], [0], [0]] },
    spec: 'Static: o plăcuță mare: cromozomul 9 (AB|CD + segmentul abl, galben) și 22 (K| + segmentul bcr, albastru, + MN) → der(9) = AB|CDMN și der(22) = Ph = K| bcr abl.',
    kick: 'B · Cromozomul Philadelphia', title: 't(9;22): gena hibridă bcr/abl din leucemia mieloidă cronică',
    hud: ['cartea 1 pag. 67 · caietul pag. 46'],
    points: [
      { h: 'Translocația', d: ['reciprocă între 9 și 22: !!t(9;22)(q34;q11)!!', '9 se rupe în q34, lângă oncogena abl; 22 se rupe în q11, lângă gena bcr'] },
      { h: 'Rezultatul', d: ['der(22) = cromozomul Philadelphia (Ph); se formează !!gena hibridă bcr/abl!!, care codifică o proteinkinază cu rol în leucemogeneză'] },
      { h: 'Unde', d: ['în măduva hematogenă la !!~90%!! dintre bolnavii cu LMC (cartea 1, pag. 67)'] },
    ],
  },
  {
    scene: 'robAnim', anim: true, beatDur: 6,
    spec: 'Punctul 1: cromozomii 14 (verde-gri, u|VWXY) și 21 (roz-albastru, k|LMN), acrocentrici; brațele scurte u și k pleacă în sus și sunt tăiate cu X. Punctul 2: brațul lung al lui 14 urcă deasupra centromerului, în ordine inversă (Y sus, V lângă centromer), brațul lung al lui 21 coboară sub el: un singur cromozom der(14;21). Punctul 3: rămâne der(14;21) cu „45 de cromozomi · fenotip normal”.',
    kick: 'B · Translocația robertsoniană (rob)', title: 'Doi acrocentrici fuzionează la centromer: 45 de cromozomi, fenotip normal',
    hud: ['cartea 1 pag. 68 · caietul pag. 47'],
    points: [
      { h: 'Cine participă', d: ['doar acrocentricii (13, 14, 15, 21, 22), !!nu și Y!!; se numește și fuziune centrică'] },
      { h: 'Ce se pierde', d: ['brațele scurte, fără efect: au copii multiple ale genelor de !!ARNr!!, care rămân pe ceilalți acrocentrici'] },
      { h: 'Rezultatul', d: ['brațele lungi formează un derivat mono- sau pseudodicentric: !!45 de cromozomi!!', 'incidență 1:1000; cele mai frecvente: rob(13q14q) și rob(21q14q)'] },
    ],
    say: 'Translocația robertsoniană e fuziunea a doi cromozomi acrocentrici la centromer; brațele scurte se pierd fără efect, iar purtătorul are 45 de cromozomi și fenotip normal.',
  },
  {
    scene: 'rob1421', anim: false, sceneOpts: { map: [['c'], [0, 1], [3], [2, 4, 5]] },
    spec: 'Static: stânga, celula purtătorului (14 verde-gri, 21 roz, der = 14q + 21q); dreapta, cele 6 tipuri de zigoți după fecundarea cu un gamet normal; neviabilii cu roșu și tăiați, trisomia 21 cu galben.',
    kick: 'B · Purtătorul rob(14q21q)', title: '6 tipuri de gameți, dar doar unul dă un copil bolnav viu',
    hud: ['cartea 1 pag. 68–69'],
    points: [
      { h: 'Purtătorul', d: ['45 de cromozomi, fenotip normal; formează 6 tipuri de gameți'] },
      { h: 'Copii sănătoși', d: ['normal sau !!purtător echilibrat!! ca părintele'] },
      { h: 'Copilul cu Down', d: ['trisomie 21 prin translocație: risc teoretic 33%', 'real: !!10% la mamă purtătoare, 1–3% la tată purtător!! (anomalia blochează spermatogeneza)'] },
      { h: 'Neviabili', d: ['trisomia 14 și monosomiile 14 și 21 → avorturi spontane', 'rob(21q21q): gameți n + 1 sau n − 1 → doar copii cu Down, risc !!100%!!'] },
    ],
    say: 'Purtătorul de translocație robertsoniană 14/21 are fenotip normal, dar formează 6 tipuri de gameți; riscul real de Down e de 10% dacă purtătoare e mama și 1–3% dacă purtător e tatăl.',
  },
  {
    scene: 'tiles', anim: false, sceneOpts: { tiles: ['ins', 'dic'], cols: 2, map: [[0], [1], [0]] },
    spec: 'Static: plăcuța inserției (D trece de pe cromozomul galben pe cel albastru) și a dicentricului (AB|C lipit de L|MNO, două centromere).',
    kick: 'B · Inserții, dicentrici, anomalii cromatidice', title: 'Trei rupturi pentru inserție, două centromere pentru dicentric',
    hud: ['cartea 1 pag. 69–71 · caietul pag. 46–47'],
    points: [
      { h: 'Inserția (ins)', d: ['translocație nereciprocă: !!3 rupturi!! (2 pe un cromozom, 1 pe celălalt); fragmentul intră în poziție normală sau inversat', 'echilibrată, dar purtătorul poate avea copii cu monosomie sau trisomie parțială'] },
      { h: 'Dicentricul (dic)', d: ['translocație neechilibrată: fragmentele cu centromer se unesc, cele acentrice se pierd → !!45 de cromozomi!!', 'instabil la mitoză; de obicei un centromer se inactivează'] },
      { h: 'Anomaliile cromatidice (în S / G2)', d: ['lacuna (gap): arie necolorată, mai mică decât diametrul cromatidei; ruptura: mai mare', 'interschimburi între cromatide: fragmentele acentrice rămân pe dinafară → !!micronuclei!!'] },
    ],
  },

  // ---------------- C · SINDROAMELE ----------------
  {
    scene: 'body', anim: false,
    sceneOpts: { sex: 'm', kar: '46,XY,del(5p)', insets: ['micro'], insetPt: [1], marks: [['neck', 'plâns ca mieunatul de pisică (hipoplazia laringelui)', 0], ['skull', 'microcefalie', 1], ['face', 'facies rotund „de lună plină”, micrognatism', 1], ['eyes', 'hipertelorism, epicantus, fante antimongoloide', 1], ['ears', 'urechi jos inserate', 1], ['hands', 'metacarpiene scurte', 2], ['feet', 'metatarsiene scurte, picior plat', 2], ['body', 'scolioză', 2], ['heart', 'malformații cardiace, genito-urinare', 2]] },
    spec: 'Static: copil desenat cu punctele pe gât (plânsul), craniu, față, ochi, urechi, mâini, picioare, coloană, inimă; jos, craniul mic.',
    kick: 'C · Sindromul Cri du chat (5p−)', title: 'Cri du chat: plânsul de pisică e semnul care pune diagnosticul',
    hud: ['cartea 1 pag. 71–72 · caietul pag. 48'],
    points: [
      { h: 'Plânsul', d: ['ca mieunatul de pisică, prin hipoplazia laringelui: !!semn patognomonic!!', 'se atenuează după 2 ani, ceea ce îngreunează diagnosticul'] },
      { h: 'Fața și craniul', d: ['microcefalie, facies rotund „de lună plină”, hipertelorism, epicantus, urechi jos inserate'] },
      { h: 'Restul', d: ['!!DI sever!! (QI ≈ 20); malformații cardiace și genito-urinare; metacarpiene și metatarsiene scurte, picior plat, scolioză'] },
    ],
    why: 'Deleția brațului scurt al cromozomului 5 are mărime variabilă de la un pacient la altul. Sfat genetic: risc minim la deleția de novo, variabil dacă un părinte are o translocație.',
    say: 'Sindromul Cri du chat e produs de deleția brațului scurt al cromozomului 5, 5p−; semnul patognomonic e plânsul asemănător mieunatului de pisică.',
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Wolf-Hirschhorn · 4p−', ['hipotrofie staturo-ponderală marcată', 'microcefalie, hipertelorism', 'rădăcina nazală lărgită: „cască de luptător grec”', 'urechi jos inserate', 'DI sever, defect septal atrial / ventricular', '1/3 mor în primul an']], ['Anti-Down · 21q− sau r(21)', ['dolicocefalie, hipertonie', '„profil de pasăre”, „gură de crap”', 'supraviețuire de câteva luni']]], map: [[0, [0, 1, 2, 3]], [0, [4, 5]], [1, [0, 1, 2]]] },
    spec: 'Static: două coloane cu semnele din cartea 1 (Wolf-Hirschhorn, anti-Down); se aprind semnele punctului.',
    kick: 'C · Wolf-Hirschhorn și anti-Down', title: 'Două deleții rare: 4p− cu „cască de luptător grec” și 21q− cu „profil de pasăre”',
    hud: ['cartea 1 pag. 72–73 · caietul pag. 48'],
    points: [
      { h: 'Wolf-Hirschhorn · !!4p−!!', d: ['monosomie parțială 4; hipotrofie staturo-ponderală marcată', 'microcefalie, hipertelorism, rădăcină nazală lărgită: facies de !!„cască de luptător grec”!!; urechi jos inserate'] },
      { h: 'Evoluția', d: ['!!DI sever!!, defect septal atrial sau ventricular; 1/3 mor în primul an', 'se face mereu cariotipul părinților (poate fi o translocație parentală)'] },
      { h: 'Anti-Down (antimongolism)', d: ['pierderea unui segment din 21: 21q− sau r(21); foarte rar', 'dolicocefalie, !!„profil de pasăre”!!, „gură de crap”, hipertonie; supraviețuire de câteva luni'] },
    ],
  },
  {
    scene: 'pwas', anim: false, sceneOpts: { map: [[0, 1], [2, 3], [0, 1, 2, 3]] },
    spec: 'Static: aceleași patru panouri cu perechea 15 ca la baza 5; se aprind panourile punctului.',
    kick: 'C · Prader-Willi și Angelman', title: 'Hipotonie și apoi obezitate vs. ataxie și crize de râs',
    hud: ['cartea 1 pag. 73 · caietul pag. 48'],
    points: [
      { h: 'Prader-Willi', d: ['nou-născut: hipotonie cu tulburări de deglutiție; apoi obezitate și bulimie', 'hipogonadism, DI moderat, mâini și picioare mici'] },
      { h: 'Angelman', d: ['DI sever, !!absența vorbirii!!', 'mers ataxic, crize comițiale, crize incontrolabile de râs'] },
      { h: 'Microdeleții = genele contigue', d: ['invizibile la tehnica clasică: le arată doar !!FISH!! cu sonde pentru regiunea presupus absentă'] },
    ],
    say: 'Microdelețiile produc sindroame ale genelor contigue; Prader-Willi și Angelman au aceeași microdeleție, 15q11-13, paternă respectiv maternă.',
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Williams · del(7)(q11.23)', ['dismorfie facială', 'stenoză aortică supravalvulară', 'hipercalcemie', 'DI']], ['DiGeorge (SVCF) · 22q11.2', ['malformații cardiace: Fallot, DSV', 'fața lungă, nas proeminent, retrognatism', 'anomalii ale palatului', 'hipocalcemie neonatală (hipoparatiroidism)', 'hipoplazie timică, imunodeficiență', 'întârzierea limbajului, DI']]], map: [[0, [0, 1, 2, 3]], [1, [0, 1, 2]], [1, [3, 4, 5]]] },
    spec: 'Static: două coloane, Williams și DiGeorge; se aprind semnele punctului.',
    kick: 'C · Williams și DiGeorge', title: 'Williams: aorta și calciul crescut; DiGeorge: inima, palatul, calciul scăzut',
    hud: ['cartea 1 pag. 73–74 · caietul pag. 48'],
    points: [
      { h: 'Williams · 7q11.23', d: ['dismorfie facială, !!stenoză aortică supravalvulară!!, !!hipercalcemie!!, DI'] },
      { h: 'DiGeorge / velo-cardio-facial · !!22q11.2!!', d: ['malformații cardiace (Fallot, DSV), adesea primul semn; anomalii de palat, fața lungă, nas proeminent'] },
      { h: 'DiGeorge: restul', d: ['!!hipocalcemie neonatală!! prin hipoparatiroidism congenital (poate fi singurul semn), hipoplazie timică, imunodeficiență', 'întârzierea limbajului, DI; recurență 50% dacă un părinte are deleția'] },
    ],
  },

  // ---------------- D · CANCER + EXERCIȚIILE ----------------
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['De unde vin', ['instabilitatea genomică', 'e caracteristică tuturor cancerelor', 'crește numărul mutațiilor']], ['Ce apare în celule', ['aneuploidii', 'anomalii structurale', 'amplificări genice', 'cele mai frecvente: translocațiile']]], map: [[0, [0, 1, 2]], [1, [0, 1, 2]], [1, [3]]] },
    spec: 'Static: două coloane cu modificările citogenetice din cancer (cartea 1, pag. 74); se aprind rândurile punctului.',
    kick: 'D · Cancerul', title: 'În cancer cariotipul e instabil, iar translocațiile sunt cele mai frecvente',
    hud: ['cartea 1 pag. 74'],
    points: [
      { h: 'Cauza', d: ['!!instabilitatea genomică!!, caracteristică tuturor cancerelor', 'crește numărul mutațiilor care duc la neoplazie'] },
      { h: 'Ce anomalii apar', d: ['numerice (aneuploidii), structurale și amplificări genice', 'au un înalt polimorfism: pot fi diferite în celulele aceluiași individ'] },
      { h: 'Cea mai frecventă', d: ['!!translocațiile!! sunt cele mai frecvente anomalii din cancerele umane', 'exemplul din LP: cromozomul Philadelphia, t(9;22), în LMC (sl. 19)'] },
    ],
  },

  // ---------------- E · NOMENCLATURA (cartea 1 pag. 79–85, caietul pag. 79) ----------------
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Formula', ['46,XX · 46,XY = normal', '45,X · 47,XXY', '47,XX,+21 = trisomie 21', '46,XY,10q+ · 46,XX,21q−', '45,X/46,XX = mozaic']], ['Simboluri', ['p scurt · q lung · cen', 'pter / qter = telomerele', 'del · dup · inv · i · r', 't · rcp · rob · ins · dic', 'der · mar · h · upd · mat / pat']]], map: [[0, [0, 1]], [0, [2, 3]], [0, [4]], [1, [0, 1, 2, 3, 4]]] },
    spec: 'Static: două coloane, formulele de cariotip și simbolurile ISCN (cartea 1, pag. 79–82; caietul pag. 79); se aprind rândurile punctului.',
    kick: 'E · Nomenclatura (ISCN)', title: 'Cariotipul se scrie: numărul, virgulă, sexul, apoi anomalia',
    hud: ['cartea 1 pag. 79–82 · caietul pag. 79'],
    points: [
      { h: 'Ordinea în formulă', d: ['!!numărul total de cromozomi, virgulă, cromozomii sexuali!!: 46,XX; 46,XY; 45,X; 47,XXY', 'autozomii se scriu doar dacă sunt implicați, după cromozomii sexuali'] },
      { h: 'Semnul + sau −', d: ['!!înaintea numărului!! = cromozom întreg în plus / minus: 47,XX,+21 (trisomie 21)', 'după p sau q = material în plus / minus pe braț: 46,XY,10q+; 46,XX,21q−'] },
      { h: 'Mozaicul', d: ['liniile celulare se separă cu !!„/”!!', 'întâi linia cu cei mai puțini cromozomi: 45,X/46,XX; 45,X/46,XX/47,XXX'] },
      { h: 'Simbolurile anomaliilor', d: ['del, dup, inv, i, r, t, rcp, rob, ins, dic, der, mar; h = constricția secundară (46,XY,9qh+)', 'exemple: 46,X,i(Xq); 46,XY,r(21); 47,XX,+mar (cromozom marker, neidentificat)'] },
    ],
    why: 'Toată lumea descrie cariotipul la fel, după regulile ISCN (ultima revizie: ISCN 2020). Așa, o singură formulă îți spune câți cromozomi are pacientul, ce sex genetic și ce anomalie.',
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Locusul', ['7q31 = cromozomul 7, brațul q,', 'regiunea 3, banda 1', 'p11 = „unu-unu”', '18q22.1 = subbandă', 'Xp21.2']], ['Prescurtat vs detaliat', ['46,XY,del(4)(p12)', '46,XX,del(1)(pter→q21:)', '45,XX,rob(13;14)(p11;q11)', '46,X,i(Xq)', 'în practică: prescurtat']]], map: [[0, [0, 1, 2]], [0, [3, 4]], [1, [0, 2, 3]], [1, [1, 4]]] },
    spec: 'Static: două coloane, citirea unui locus și cele două sisteme de notare (cartea 1, pag. 82–85; caietul pag. 79); se aprind rândurile punctului.',
    kick: 'E · Nomenclatura (ISCN)', title: 'Locusul se citește invers, iar anomalia are două paranteze',
    hud: ['cartea 1 pag. 82–85 · caietul pag. 79'],
    points: [
      { h: 'Locusul: cromozom, braț, regiune, bandă', d: ['!!7q31!! = banda 1 a regiunii 3 de pe brațul lung al cromozomului 7 (se citește invers)', 'regiunile și benzile se numără !!de la centromer spre telomer!!; p11 se citește „unu-unu”, nu „unsprezece”'] },
      { h: 'Subbenzile', d: ['tehnicile fine (prometafaza) împart banda: 18q22 → 18q22.1, 18q22.2, 18q22.3', 'ex.: Xp21.2 = banda 1, subbanda 2 a regiunii 2 de pe brațul scurt al lui X'] },
      { h: 'Sistemul prescurtat', d: ['număr, sex, simbolul anomaliei, apoi !!două paranteze!!: (cromozomul) (punctul de ruptură): 46,XY,del(4)(p12)', 'mai mulți cromozomi: în ordinea mărimii, separați cu „;”; cromozomii sexuali sau cel receptor se scriu primii'] },
      { h: 'Sistemul detaliat', d: ['a doua paranteză descrie cromozomul de la un telomer la altul: !!de la pter la qter!!; dacă lipsește pter, de la qter', 'ex.: 46,XX,del(1)(pter→q21:); în practica medicală se folosește mai ales sistemul prescurtat'] },
    ],
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: { cols: [['Ex. 1–3', ['figura: deleție interstițială 2p', '1. doi cromozomi + 2 rupturi: C, D', '2. false: A (paracentrica nu schimbă forma)', '2. D: atenție, sursa zice despicătură palatină', '3. deleții: A, B, D', '3. C greșit: peri / para = inversii']], ['Ex. 4–6', ['4. Turner prepubertar: A, B, C', '4. D greșit: nu e din Turner', '5. heterozomi: A, B, C', '5. D greșit: nu sunt foarte rare', '6. rob 13/21: 6 tipuri de gameți', '6. viabil anormal: trisomie 13 sau 21']]], map: [[0, [0, 1]], [0, [2, 3, 4, 5]], [1, [0, 1, 2, 3]], [1, [4, 5]]] },
    spec: 'Static: două coloane cu răspunsurile la exercițiile din caiet (pag. 49–50); se aprind răspunsurile punctului.',
    kick: 'F · Exercițiile din caiet', title: 'Exercițiile de la pag. 49–50, rezolvate',
    hud: ['caietul pag. 48–50'],
    points: [
      { h: 'Figura și ex. 1', d: ['ex. 1, doi cromozomi și două rupturi: !!C (translocație reciprocă) și D (robertsoniană)!!; inversia și deleția interstițială sunt pe un singur cromozom', 'figura „cr. 2 / der 2” (pag. 49): segmentul B lipsește din brațul p = !!deleție interstițială 2p!!, neechilibrată'] },
      { h: 'Ex. 2 și 3', d: ['ex. 2 (afirmații false): A e falsă, inversia paracentrică nu modifică morfologia; B și C sunt adevărate', 'ex. 3 (deleții): A, B, D; !!C e falsă!!: pericentric / paracentric se spune la inversii'] },
      { h: 'Ex. 4 și 5 (din LP 3)', d: ['ex. 4 (Turner prepubertar): A limfedem congenital, B facies triunghiular, C epicantus, urechi jos inserate', 'ex. 5: A, B, C; D e falsă (anomaliile heterozomilor nu sunt foarte rare)'] },
      { h: 'Ex. 6 · purtătorul rob 13/21', d: ['6 tipuri de gameți; viabili anormali: trisomie 13 și trisomie 21 prin translocație; monosomiile 13 și 21 → avorturi', 'rezolvat pas cu pas, cu riscul: sl. 33'] },
    ],
    xtra: 'Ex. 2 D: cartea dă la DiGeorge microcefalie și anomalii ale palatului, dar „despicătură palatină”, nu „labio-palatină”: întreabă la LP dacă D e considerată falsă.',
  },

  // ---------------- G · CUM REZOLVI UN EXERCIȚIU (adăugat 18.12.2026) ----------------
  {
    scene: 'solve5', anim: false,
    spec: 'Static: 5 benzi, câte una pe pas (formula, desenul, gameții, zigoții, riscul), cu exemplul rob(14q21q) trecut prin fiecare; se aprinde banda punctului.',
    kick: 'G · Cum rezolvi un exercițiu', title: 'Orice exercițiu cu formulă: aceiași 5 pași, în aceeași ordine',
    hud: ['metoda de la tablă, LP 4 · cartea 1 pag. 67–69, 79–85'],
    points: [
      { h: 'Citești formula', d: ['câți cromozomi, ce sex, ce anomalie, care cromozomi, unde s-au rupt (sl. 32)'] },
      { h: 'Desenezi perechile implicate', d: ['fiecare pereche atinsă: cromozomul normal + derivatul, în culori diferite', 'restul cariotipului e normal: nu-l mai desenezi'] },
      { h: 'Scoți gameții purtătorului', d: ['în meioza I cromozomii implicați se separă în toate felurile posibile: fiecare combinație = un tip de gamet', 'robertsoniană între neomologi: !!6 gameți!! (între doi 21: doar 2); reciprocă: !!4!! (ca pe tabla de la LP)'] },
      { h: 'Fecundezi cu un gamet normal', d: ['adaugi câte un exemplar normal din fiecare cromozom implicat', 'numeri materialul: normal, purtător echilibrat, trisomie sau monosomie (totală sau parțială)'] },
      { h: 'Calculezi riscul', d: ['monosomiile (și trisomia 14) → avort spontan; din ce rămâne viabil numeri copiii bolnavi', 'spui și !!riscul real!!, mai mic decât cel teoretic'] },
    ],
    say: 'Citesc formula, desenez perechile cu derivatul, scot gameții purtătorului, îi fecundez cu gameți normali și număr ce iese: normali, purtători, trisomici, monosomici; neviabilii se pierd prin avort, iar riscul îl calculez din produșii viabili.',
  },
  {
    scene: 'formula4', anim: false, sceneOpts: { map: [['n', 's'], ['t'], ['c', 'r'], ['p']] },
    spec: 'Static: 4 formule (rob(13;14), rcp(2;5), der(14;21) + 21, del(1)) tăiate pe bucăți colorate după rol (număr, sex, anomalie, cromozomi, rupturi, în plus); se aprind bucățile punctului.',
    kick: 'G · Pasul 1 · Formula', title: 'Formula îți spune ce desenezi: fiecare bucată are un rol',
    hud: ['cartea 1 pag. 79–85 · caietul pag. 79'],
    points: [
      { h: 'Numărul și sexul', d: ['!!45 cu rob sau der(…;…)!! = purtător de robertsoniană (doi acrocentrici au devenit unul); 46 cu rcp sau t = purtător de reciprocă', 'apoi sexul: XX sau XY'] },
      { h: 'Simbolul anomaliei', d: ['rob sau der(…;…) = robertsoniană, rcp sau t = reciprocă: doi cromozomi → !!faci gameții!!', 'del, r, i = un singur cromozom, neechilibrate: spui tipul și consecința; inv = echilibrată, dar purtătorul are risc reproductiv de 5–10%'] },
      { h: 'Cele două paranteze', d: ['prima: cromozomii, în ordinea mărimii, separați cu „;”', 'a doua: punctele de rupere, în aceeași ordine; q10 = chiar la centromer'] },
      { h: 'Cromozomul în plus', d: ['46,XX,der(14;21)(q10;q10),+21 = !!Down prin translocație!!: doi 21 liberi + al treilea lipit în der'] },
    ],
  },
  {
    scene: 'robSolve', anim: false,
    sceneOpts: { A: '13', B: '21', lenA: 66, lenB: 44, nameA: 'Patau', nameB: 'Down', viaA: true, map: [['c'], ['g'], ['z'], [2, 4, 0, 1]] },
    spec: 'Static: stânga purtătorul (13 verde-gri, 21 roz, der = 13q + 21q); mijloc cei 6 gameți; dreapta zigoții după + 13, 21 normali; monosomiile cu roșu și tăiate, trisomiile 13 și 21 cu galben.',
    kick: 'G · Pașii 2–5 · Robertsoniana', title: 'Ex. 6 din caiet, rob(13q21q): 6 gameți, 2 tipuri de copii bolnavi viabili',
    hud: ['caietul pag. 50, ex. 6 · cartea 1 pag. 68–69'],
    points: [
      { h: 'Desenul', d: ['purtătorul: un 13 normal, un 21 normal și der(13;21) = 13q + 21q', '45 de cromozomi, fenotip normal'] },
      { h: 'Cei 6 gameți', d: ['cei trei cromozomi se separă 2 la 1: !!13 + 21, der, der + 21, 13, der + 13, 21!!'] },
      { h: 'Zigoții (+ 13 și 21 de la celălalt părinte)', d: ['normal, purtător echilibrat, trisomie 21 (Down), monosomie 21, trisomie 13 (Patau), monosomie 13'] },
      { h: 'Riscul', d: ['monosomiile → avort; rămân 4 viabili, din care 2 bolnavi: !!risc teoretic 2 din 4 = 50%!!', 'la 14/21: 1 bolnav din 3 viabili = 33%, pentru că și trisomia 14 e neviabilă'] },
    ],
    say: 'Purtătorul de rob 13/21 are 45 de cromozomi și fenotip normal; formează 6 tipuri de gameți, iar prin fecundare rezultă un zigot normal, unul purtător, trisomie 21, trisomie 13 și două monosomii neviabile.',
    xtra: 'Cartea dă cifra teoretică doar pentru 14/21 (33%); la 13/21 am calculat la fel. Dacă la LP se numără din toți zigoții iese 2/6, iar dacă și purtătorul echilibrat contează ca anomalie, 3 din 4.',
  },
  {
    scene: 'rcpSolve', anim: false, sceneOpts: { map: [['c'], ['g'], ['z'], [2, 3]] },
    spec: 'Static: stânga purtătorul t(18;21) pe segmente (18 = AB|CDEF galben, 21 = k|LMN albastru, acrocentric mic, der(18) = AB|CDN, der(21) = k|LMEF); mijloc cei 4 gameți de pe tabla de la LP; dreapta zigoții după + 18, 21 normali.',
    kick: 'G · Pașii 2–5 · Reciproca', title: 't(18;21) de pe tabla de la LP: 4 gameți, jumătate dezechilibrați',
    hud: ['tabla de la LP 4 · cartea 1 pag. 67'],
    points: [
      { h: 'Desenul', d: ['două perechi: 18 + der(18) și 21 + der(21)', 'der(18) are vârful lui 21, der(21) are vârful lui 18; 46 de cromozomi, fenotip normal'] },
      { h: 'Cei 4 gameți', d: ['câte un cromozom din fiecare pereche: !!der(18) + der(21)!! (echilibrat), 18 + 21 (normal), der(18) + 21 și der(21) + 18 (dezechilibrați)'] },
      { h: 'Zigoții (+ 18 și 21 normali)', d: ['purtător echilibrat, normal, trisomie parțială 21 + monosomie parțială 18, trisomie parțială 18 + monosomie parțială 21'] },
      { h: 'Riscul', d: ['teoretic !!50%!!; real !!1–10%!!, după tipul translocației', 'majoritatea embrionilor dezechilibrați sunt neviabili'] },
    ],
    say: 'Purtătorul de translocație reciprocă echilibrată are fenotip normal, dar prin segregarea derivaților în meioza I formează gameți dezechilibrați; riscul teoretic e de 50%, iar cel real de 1–10%.',
  },
  {
    scene: 'riskBars', anim: false,
    spec: 'Static: patru rânduri cu bare, riscul teoretic (galben) și riscul real (verde) pentru rob(14q21q), rob(13q21q), rob(21q21q) și reciproca echilibrată; se aprinde rândul.',
    kick: 'G · Pasul 5 · Riscul', title: 'Riscul teoretic îl calculezi, riscul real îl spui din carte',
    hud: ['cartea 1 pag. 47–48, 67–69'],
    table: {
      head: ['Purtătorul', 'Gameți', 'Teoretic', 'Real'],
      rows: [
        ['rob(14q21q)', '6', '33% Down (1 din 3 viabili)', '!!10% mamă, 1–3% tată!!'],
        ['rob(13q21q) (caiet, ex. 6)', '6', '50% (Down sau Patau, 2 din 4)', 'Down ~10% mamă, 1% tată; Patau ~10%; totalul nu e dat'],
        ['rob(21q21q)', '2: n + 1 și n − 1', '100% Down', '!!100%!!: doar copii cu Down'],
        ['reciprocă echilibrată', '4', '50%', '!!1–10%!!'],
      ],
    },
    warn: 'Riscul real e mai mic (în afară de 21/21, unde rămâne 100%) pentru că o parte din embrionii anormali se pierd prin avort; la tată e și mai mic, pentru că anomalia blochează de obicei spermatogeneza.',
    xtra: 'Cartea dă la tată 1% la pag. 47 și 1–3% la pag. 69 (Down prin rob 14/21).',
  },

  // ---------------- RECAPITULARE ----------------
  {
    scene: 'recap4', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Recapitulare', title: 'Tot LP-ul pe o pagină',
    table: {
      head: ['Tema', 'Ce ții minte'],
      rows: [
        ['Cum apar', 'rupturi + reunire anormală / pierdere; spontan, clastogeni, crossing-over inegal; G0 / G1 → cromozomice, S / G2 → cromatidice'],
        ['Echilibrate', 'inversii, inserții, translocații reciproce și robertsoniene: fenotip normal, risc reproductiv'],
        ['Neechilibrate', 'deleții (monosomie parțială), duplicații (trisomie parțială), inel, izocromozom, dicentric'],
        ['Inversii', 'para = un braț, forma la fel; peri = prinde centromerul; ~1%, risc 5–10%; inv(9) = variantă normală'],
        ['Translocații', 'reciprocă 1:400, risc practic 1–10%; robertsoniană 1:1000, !!45 de cromozomi!!; 14/21: 10% mamă, 1–3% tată; 21/21: 100%'],
        ['Deleții vizibile', 'Cri du chat 5p− (plâns de pisică), Wolf-Hirschhorn 4p− (cască de luptător grec)'],
        ['Microdeleții (FISH)', 'Prader-Willi 15q11-13 paternă, Angelman 15q11-13 maternă, Williams 7q11.23, DiGeorge 22q11.2'],
        ['Cancer', 'instabilitate genomică; aneuploidii, anomalii structurale, amplificări; cele mai frecvente: translocațiile (ex. Ph = t(9;22), bcr/abl, în LMC)'],
        ['Nomenclatura', 'număr, virgulă, sex, anomalie: 47,XX,+21; mozaic cu „/” (45,X/46,XX); 7q31 = cr. 7, braț q, regiunea 3, banda 1; prescurtat del(4)(p12), detaliat pter→qter'],
      ],
    },
  },
];

// ================= SECȚIUNEA DE RECAPITULARE (adăugată 10.12.2026) =================
// Din ea înveți singur în zilele de recap din calendar (linkul duce direct la primul ei slide).
// Start → cele 2 slide-uri de oral ale LP-ului (copiate din genetica-recap-anim) → capcanele → tot LP-ul pe o pagină.
import { ORAL, GLOS_ADD, TERMS_ADD } from './rec_oral.js';
{
  const N = 4;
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
  START.xtra = `Cum o folosești (~${(last - iEnd) * 4} min): citești subiectul, acoperi răspunsul, îl spui cu voce tare, apoi verifici. Înainte de testul-surpriză de marți 22.12 (LP 3 + LP 4): și baza testului LP ${N}, sl. 5–10. Formatul oralului nu e încă anunțat; e presupus un oral pe subiecte din LP-uri.`;
}
for (const g of GLOS_ADD) if (!GLOS.some((x) => x[0] === g[0])) GLOS.push(g);
for (const t of TERMS_ADD) if (!TERMS.some((x) => x[0] === t[0])) TERMS.push(t);
if (!GLOS.some((x) => x[0] === 'min')) GLOS.push(['min', 'minute']);
