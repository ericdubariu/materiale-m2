// Conținutul slide-urilor Genetică LP 3 (Modulul 2): mutațiile de număr ale cromozomilor și sindroamele din aneuploidii.
// Sursa principală: caietul „Genetică medicală pentru studenți – lucrări practice” (Csép et al., 2021) pag. 33–41.
// Completat cu cartea 1 (Pașcanu, Csép, Mureșan), cap. IV–V, pag. 41–57: din ea au venit întrebările la testele de până acum.
// Slide-urile 3–4 = cum arată testul; 5–10 = baza pentru testul-surpriză; 11–28 = tot LP-ul, pentru oral; 29–30 = capcane + recapitulare.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['ADN', 'acidul dezoxiribonucleic'],
  ['FISH', 'hibridizarea fluorescentă in situ (EN: fluorescence in situ hybridization)'],
  ['MLPA', 'amplificarea multiplă dependentă de ligarea sondelor (EN: multiplex ligation-dependent probe amplification)'],
  ['QF-PCR', 'PCR cantitativă fluorescentă (EN: quantitative fluorescent PCR)'], ['PCR', 'reacția de polimerizare în lanț (EN: polymerase chain reaction)'],
  ['NIPS', 'screening prenatal neinvaziv, din sângele mamei (EN: non-invasive prenatal screening)'],
  ['DSA', 'defect septal atrial'], ['DSV', 'defect septal ventricular'], ['DS', 'deviații standard (de la media pentru vârstă)'],
  ['DSCR', 'regiunea critică a sindromului Down (EN: Down syndrome critical region), banda 21q22'],
  ['SNC', 'sistemul nervos central'], ['LH', 'hormonul luteinizant'], ['FSH', 'hormonul foliculostimulant'],
  ['2n', 'număr diploid de cromozomi (46)'], ['n', 'număr haploid de cromozomi (23)'], ['3n', 'triploid (69 de cromozomi)'], ['4n', 'tetraploid (92 de cromozomi)'],
  ['p', 'brațul scurt'], ['q', 'brațul lung'], ['Xp', 'brațul scurt al cromozomului X'], ['Xq', 'brațul lung al cromozomului X'], ['21q22', 'brațul lung al cromozomului 21, banda 22'],
  ['X', 'heterozomul X'], ['Y', 'heterozomul Y'], ['46,XX', 'cariotip feminin normal'], ['46,XY', 'cariotip masculin normal'],
  ['45,X', 'monosomie X (sindrom Turner)'], ['47,XXX', 'trisomie X (triplo X)'], ['47,XXY', 'sindrom Klinefelter'], ['47,XYY', 'sindrom XYY (Jacob)'], ['XXY', 'doi X + un Y (Klinefelter)'], ['XYY', 'un X + doi Y (sindromul XYY, Jacob)'], ['XXX', 'trei X (triplo X)'],
  ['48,XXXY', 'tetrasomie: trei X + Y'], ['48,XXYY', 'tetrasomie: două X + două Y'], ['49,XXXXY', 'pentasomie: patru X + Y'],
  ['47,XX,+21', 'fată cu trisomie 21 (Down)'], ['47,XY,+21', 'băiat cu trisomie 21 (Down)'], ['47,XX,+13', 'fată cu trisomie 13 (Patau)'], ['47,XY,+13', 'băiat cu trisomie 13 (Patau)'],
  ['47,XX,+18', 'fată cu trisomie 18 (Edwards)'], ['47,XY,+18', 'băiat cu trisomie 18 (Edwards)'],
  ['t(14q;21q)', 'translocație robertsoniană între brațele lungi ale lui 14 și 21'], ['t(21;21)', 'translocație robertsoniană între cei doi cromozomi 21'], ['t(13;13)', 'translocație robertsoniană între cei doi cromozomi 13'], ['13q', 'brațul lung al cromozomului 13'], ['14q', 'brațul lung al cromozomului 14'], ['21q', 'brațul lung al cromozomului 21'],
  ['MG', 'medicină generală'], ['TEST', '„TEST MG V2” = numele foii de test din anii trecuți'], ['V1', 'varianta 1 a testului'], ['V2', 'varianta 2 a testului'], ['A–D', 'variantele de răspuns ale grilei'],
  ['EN', 'termenul în engleză'], ['ex.', 'de exemplu'], ['pag.', 'pagina'], ['cr.', 'cromozomul'], ['cap.', 'capitolul'], ['vs.', 'față de (versus)'], ['min', 'minute'],
];
export const TERMS = [
  ['aneuploid', 'aneuploidie', 'un cromozom (sau 2–3) în plus sau în minus față de 46'],
  ['poliploid', 'poliploidie', 'unul sau mai multe seturi întregi (n = 23) în plus'],
  ['heterozom', 'heterozomi', 'cromozomii sexuali (X, Y); sinonim: gonozomi'],
  ['gonozom', 'gonozomi', 'cromozomii sexuali (X, Y)'],
  ['nondisjunc', 'nondisjuncție', 'cromozomii (sau cromatidele) nu se separă la diviziune și ajung în aceeași celulă'],
  ['non-disjunc', 'non-disjuncție', 'cromozomii nu se separă la diviziune și ajung în aceeași celulă'],
  ['întârziere anafazic', 'întârziere anafazică', 'un cromozom rămâne în urmă în anafază și se pierde'],
  ['diplosomi', 'diplosomie', 'gamet cu un cromozom în plus (n + 1)'],
  ['nulisomi', 'nulisomie', 'gamet căruia îi lipsește un cromozom (n − 1)'],
  ['dispermi', 'dispermie', 'un ovul fecundat de doi spermatozoizi'],
  ['diandri', 'diandrie', 'spermatozoid diploid (2n) prin eroare de meioză'],
  ['digini', 'diginie', 'ovul diploid (2n) prin eroare de meioză'],
  ['endoreduplic', 'endoreduplicare', 'ADN-ul se dublează, dar celula nu se divide'],
  ['mozaic', 'mozaic', 'două sau mai multe linii celulare cu număr diferit de cromozomi în același organism'],
  ['der ', 'der', 'cromozomul derivat: brațele lungi a doi acrocentrici unite'],
  ['robertsonian', 'translocație robertsoniană', 'brațele lungi a doi acrocentrici se unesc într-un singur cromozom'],
  ['hipertelorism', 'hipertelorism', 'ochi depărtați'],
  ['hipotelorism', 'hipotelorism', 'ochi apropiați'],
  ['epicantus', 'epicantus', 'pliu de piele peste unghiul intern al ochiului'],
  ['mongoloid', 'fante palpebrale mongoloide', 'ochi oblici în sus și în afară'],
  ['brahicefal', 'brahicefalie', 'cap scurt, rotund, cu occiputul turtit'],
  ['dolicocefal', 'dolicocefalie', 'cap lung din față în spate'],
  ['microcefal', 'microcefalie', 'cap mult mai mic decât normal'],
  ['macroglos', 'macroglosie', 'limbă mare'],
  ['brahidactil', 'brahidactilie', 'degete scurte'],
  ['clinodactil', 'clinodactilie', 'deget curbat lateral (de obicei degetul mic)'],
  ['simian', 'plica simiană', 'un singur pliu transversal în palmă'],
  ['holoprozencefal', 'holoprozencefalie', 'creierul anterior nu se împarte în două emisfere'],
  ['microftalm', 'microftalmie', 'glob ocular mic'],
  ['anoftalm', 'anoftalmie', 'lipsa globului ocular'],
  ['ciclopie', 'ciclopie', 'un singur ochi, pe linia mediană'],
  ['retrognat', 'micro-retrognatism', 'mandibulă mică și retrasă'],
  ['labio', 'despicătură labio-palatină', 'buza și cerul gurii nu s-au unit'],
  ['ptoz', 'ptoză palpebrală', 'pleoapă superioară căzută'],
  ['colobom', 'colobom irian', 'o „fantă” în iris'],
  ['diastem', 'diasteme', 'spații mari între dinți'],
  ['faun', 'urechi de faun', 'urechi ascuțite, jos inserate'],
  ['piolet', 'călcâi „în piolet”', 'călcâi proeminent, talpă convexă'],
  ['Botallo', 'duct Botallo persistent', 'canalul arterial nu s-a închis după naștere'],
  ['pterygium', 'pterygium coli', 'pliu cutanat pe fețele laterale ale gâtului'],
  ['cubitus valgus', 'cubitus valgus', 'antebrațul deviat în afară la cot'],
  ['exostoz', 'exostoze', 'excrescențe osoase'],
  ['ogival', 'palat ogival', 'cerul gurii înalt și îngust'],
  ['amastie', 'amastie / hipomastie', 'sâni absenți / slab dezvoltați'],
  ['amenoree', 'amenoreea primară', 'menstruația nu a apărut deloc'],
  ['hipergonadotrop', 'hipogonadism hipergonadotrop', 'gonadele nu produc hormoni sexuali, iar LH și FSH cresc'],
  ['ginoid', 'adipozitate de tip ginoid', 'grăsime pe șolduri și coapse, ca la femei'],
  ['ginecomast', 'ginecomastie', 'dezvoltarea sânilor la bărbat'],
  ['azoosperm', 'azoospermie', 'lipsa spermatozoizilor din spermă'],
  ['criptorhid', 'criptorhidie', 'testicul necoborât în scrot'],
  ['liminar', 'intelect liminar', 'la limita inferioară a normalului'],
  ['gracil', 'aspect gracil', 'subțire, cu musculatură slabă'],
  ['mediofacial', 'hipoplazie mediofacială', 'partea de mijloc a feței slab dezvoltată'],
  ['limfedem', 'limfedem', 'edem prin acumulare de limfă'],
  ['potcoav', 'rinichi în potcoavă', 'cei doi rinichi uniți la polul inferior'],
  ['bicuspid', 'valvă aortică bicuspidă', 'valva aortică are 2 cuspe în loc de 3'],
  ['plurimalformativ', 'sindrom plurimalformativ', 'mai multe malformații la același copil'],
  ['nodulochistic', 'acnee nodulochistică', 'acnee cu noduli și chisturi'],
];

const SURSA = ['caietul (Csép, 2021) pag. 33–41', 'cartea 1 (Pașcanu) cap. IV–V, pag. 41–57'];
const TRI = (head) => ({ head, panels: [
  { k: 'set', t: 'trisomie 21 liberă', pct: '92%', set: [['21', 'm'], ['21', 'p'], ['21', 'x']], f: '47,XY,+21' },
  { k: 'mos', t: 'mozaicism', pct: '3%', a: [['21', 'm'], ['21', 'p']], b: [['21', 'm'], ['21', 'p'], ['21', 'x']], f: '46,XY/47,XY,+21' },
  { k: 'rob', t: 'translocație robertsoniană', pct: '5%', der: ['14', '21'], rest: [['14', '#a9c7b6'], ['21', 'm'], ['21', 'p']], f: '46,XY,t(14q;21q)' },
] });

export const SLIDES = [
  // ---------------- COPERTA + HARTA ----------------
  {
    deckName: 'Genetică · LP 3 · Mutațiile de număr ale cromozomilor',
    scene: 'cover3', anim: false, spec: 'Static: trei casete (trei cromozomi 21 = 2n+1; trei seturi = 3n; X, X, Y = 47,XXY) și banda cu cele 5 sindroame (Down, Patau, Edwards cu roșu; Turner, Klinefelter cu albastru).',
    kick: 'Genetică · LP 3 · Modulul 2', title: 'Un cromozom în plus sau în minus: de la nondisjuncție la sindroame',
    hud: SURSA,
    points: [
      { h: 'Mutațiile de număr', d: ['aneuploidie, poliploidie; omogen vs. mozaic'] },
      { h: 'Poliploidia și ce e viabil', d: ['triploidie, tetraploidie, ce trisomii trăiesc'] },
      { h: 'Sindroamele heterozomale', d: ['Turner, triplo X, Klinefelter, XYY'] },
      { h: 'Sindroamele autozomale', d: ['Down, Patau, Edwards + exercițiile din caiet'] },
    ],
  },
  {
    scene: 'guide2', anim: false, spec: 'Static: 6 benzi cu părțile deck-ului și intervalele de slide-uri; jos, caseta cu aplicațiile practice.',
    sceneOpts: { rows: [['Așa arată testul', 'slide-urile 3–4'], ['Test-surpriză · baza', '5–10'], ['A · Mutațiile de număr', '11–14'], ['B · Sindroamele autozomale', '15–23'], ['C · Sindroamele heterozomale', '24–28'], ['Capcane + recapitulare', '29–30']], hot: [0, 1], groups: [[0, 1], [2, 3, 4], []], apps: ['recunoști semnele\npe poze (albume)', 'cariotip bandat\npe metafaze', 'diagnosticul\ncitogenetic'] },
    kick: 'Înainte să începi', title: 'Întâi testul și baza lui, apoi tot LP-ul pentru oral',
    hud: ['caietul pag. 33–41 · cartea 1 pag. 41–57'],
    points: [
      { h: 'Testul-surpriză de marți 15.12', d: ['!!9 grile!! din LP 3 (acest deck)', 'slide-urile 3–4: cum arată și unde se greșește; 5–10: baza, pe scurt'] },
      { h: 'Examenul final de LP (oral)', d: ['înveți părțile A–C și exersezi cu voce tare caseta **„La oral spui așa”**'] },
      { h: 'Aplicațiile practice de la LP (cartea 1)', d: ['recunoști modificările fenotipice pe diapozitive și albume foto', 'faci cariotipul bandat pe metafaze și pui diagnosticul citogenetic'] },
    ],
    xtra: 'Tematica oficială de anul ăsta are deocamdată doar LP 1–2. Pentru LP 3 am luat capitolul din caiet (pag. 33–41) și capitolele IV–V din cartea 1, de unde au venit întrebările la testele de până acum.',
  },

  // ---------------- AȘA ARATĂ TESTUL ----------------
  {
    scene: 'testFmt', anim: false, spec: 'Static: foaia testului (V1 în față, V2 în spate), ceasul de 10 minute, întrebarea despre analiza cromozomială cu variantele A–D, trei marcate corect; pe punctul 3 apare banda roșie.',
    sceneOpts: { qn: 9, q: 'Prin analiza cromozomială se poate determina:', opts: ['Mărimea cromozomilor', 'Numărul cromozomilor', 'Forma cromozomilor', 'Gena sau genele anormale'], ok: [0, 1, 2], foot: '1, 2 sau 3 variante corecte · totul sau nimic' },
    kick: 'Așa arată testul', title: '9 grile în 10 minute: pot fi corecte 1, 2 sau chiar 3 variante',
    hud: ['testul din 8.12 (LP 1–2) și testele vechi de pe grup'],
    points: [
      { h: 'Formatul', d: ['foaie tipărită: **9 întrebări**, variante A–D; ~10 minute; V1 și V2, pe rânduri'] },
      { h: 'Câte variante sunt corecte', d: ['de obicei 1–2, dar pe 8.12 a fost și una cu 3 (cea din desen: cariotipul nu vede genele)', 'judeci fiecare variantă separat: !!adevărat sau fals!!'] },
      { h: 'Totul sau nimic (după colegi)', d: ['punctul se ia doar dacă bifezi !!exact variantele corecte!!'] },
      { h: 'Profesorul refolosește testele vechi', d: ['testul din 8.12 a fost foaia veche „TEST MG V2”', 'testele vechi de pe grup sunt cel mai bun antrenament'] },
    ],
    xtra: 'Regula „1–2 corecte” scria în deck-urile LP 1–2 pentru că așa fuseseră toate întrebările din Test 1. Testul din 8.12 a arătat că pot fi și 3, așa că la LP 3 nu te mai limitezi la 2.',
  },
  {
    scene: 'recap3', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Așa arată testul · capcanele', title: 'Unde se greșește la grilele de LP 3',
    table: {
      head: ['Nu confunda', 'Diferența'],
      rows: [
        ['omogen vs. mozaic', 'omogen = eroare în !!meioză!!, toate celulele; mozaic = eroare în mitoză, linii celulare diferite'],
        ['monosomiile viabile', 'doar !!45,X (Turner)!!; monosomiile autozomale nu sunt viabile'],
        ['tetrasomii, pentasomii', 'doar la heterozomi: 48,XXXY, 48,XXYY, 49,XXXXY'],
        ['Down: 92 / 3 / 5', 'liberă 92%, mozaic 3%, translocație robertsoniană 5%'],
        ['tonusul', 'Down = !!hipotonie!!; Edwards = hipertonie'],
        ['ochii', 'Down = hipertelorism; Patau = hipotelorism (caietul)'],
        ['intelectul', 'normal la Turner și XYY; liminar la triplo X; întârziat la Down'],
      ],
    },
  },

  // ---------------- TEST-SURPRIZĂ · BAZA ----------------
  {
    scene: 'ploidy', anim: false, sceneOpts: { map: [[1, 2, 3, 4], [5, 6], [0]] },
    spec: 'Static: 7 rânduri cu câte trei perechi-exemplu (cr. 1, 7, 21): normal, monosomie (un 21), trisomie (trei 21, al treilea galben), tetrasomie, pentasomie, triploidie (toate câte 3), tetraploidie (toate câte 4).',
    kick: 'Test-surpriză · baza 1 din 6', title: 'Aneuploidia schimbă 1–3 cromozomi, poliploidia schimbă tot setul',
    hud: ['caietul pag. 33'],
    points: [
      { h: 'Aneuploidia', d: ['pierderea sau excesul a 1, 2 sau 3 cromozomi, autozomi sau heterozomi', 'monosomie !!2n − 1!!, trisomie 2n + 1, tetrasomie 2n + 2, pentasomie 2n + 3'] },
      { h: 'Poliploidia', d: ['unul sau mai multe seturi haploide (n = 23) în plus', 'triploidie !!3n!!, tetraploidie 4n'] },
      { h: 'Normalul', d: ['2n = 46'] },
    ],
    why: 'Aneuploidiile, autozomale sau heterozomale, sunt anomalii de număr cromozomial.',
  },
  {
    scene: 'mosaic', anim: true, beatDur: 7,
    spec: 'Punctul 1: stânga aprinsă: zigot 47 → grilă de 16 celule, toate 47. Punctul 2: dreapta: zigotul 46 se împarte în 2 celule 46; celula din dreapta face nondisjuncție → 47 + 45 (45 tăiată cu X roșu); apar 8 celule amestecate 46 și 47 și eticheta „46/47”. Punctul 3: scena rămâne pe grila amestecată.',
    kick: 'Test-surpriză · baza 2 din 6', title: 'Omogen = eroare de meioză; mozaic = eroare de mitoză',
    hud: ['caietul pag. 33'],
    points: [
      { h: 'Mutațiile omogene', d: ['anomalia e în !!toate celulele!!', 'apar prin erori de meioză'] },
      { h: 'Mutațiile în mozaic', d: ['linii celulare cu număr diferit de cromozomi', 'sunt consecința erorilor de !!mitoză!!'] },
      { h: 'Cum se scrie un mozaic', d: ['liniile se despart prin bară: 46,XX/47,XX,+21'] },
    ],
    say: 'Mutațiile omogene apar prin erori de meioză și se văd în toate celulele; cele în mozaic apar prin erori de mitoză și dau linii celulare diferite.',
  },
  {
    scene: 'syntab', anim: false, sceneOpts: { map: [[[0, 2]], [[1, 1]], [[1, 2]], [[2, 2], [3, 2]]] },
    spec: 'Static: tabelul din caiet (aneuploidii × sindroame autozomale × heterozomale); se aprinde celula fiecărui punct.',
    kick: 'Test-surpriză · baza 3 din 6', title: 'Tabelul din caiet: ce sindrom stă la fiecare tip de aneuploidie',
    hud: ['caietul pag. 33'],
    points: [
      { h: 'Monosomii', d: ['doar heterozomale: Turner, !!45,X!!'] },
      { h: 'Trisomii autozomale', d: ['Down (trisomia 21), Patau (trisomia 13), Edwards (trisomia 18)'] },
      { h: 'Trisomii heterozomale', d: ['trisomia X (47,XXX), Klinefelter (47,XXY), Jacob (!!47,XYY!!)'] },
      { h: 'Tetrasomii și pentasomii', d: ['48,XXXY, 48,XXYY; 49,XXXXY: !!doar heterozomi!!'] },
    ],
    warn: 'Patau = 13, Edwards = 18. Nu le inversa la grilă.',
  },
  {
    scene: 'forms', anim: false, sceneOpts: TRI('Down: 47,XX,+21 · 47,XY,+21'),
    spec: 'Static: trei panouri: trei cromozomi 21 (al treilea galben) cu 92%; două celule (una cu doi 21, una cu trei) cu 3%; cromozomul derivat 14/21 (brațul lung al lui 21 galben, al lui 14 verde-gri) lângă un 14 normal (verde-gri) și doi 21, cu 5%.',
    kick: 'Test-surpriză · baza 4 din 6', title: 'Sindromul Down are trei forme pe cariotip: 92 / 3 / 5',
    hud: ['caietul pag. 34'],
    points: [
      { h: 'Trisomie 21 liberă', d: ['!!92%!! din cazuri: 47,XX,+21 sau 47,XY,+21'] },
      { h: 'Mozaicism', d: ['3%: 46,XX/47,XX,+21 sau 46,XY/47,XY,+21'] },
      { h: 'Translocație robertsoniană', d: ['5%: formula are !!46!! de cromozomi, ex. 46,XX,t(14q;21q)'] },
    ],
    xtra: 'De ce 46 și totuși Down: brațul lung al unui 21 e lipit de 14, deci se numără 46 de cromozomi, dar materialul lui 21 e în trei exemplare.',
  },
  {
    scene: 'cols3', anim: false,
    sceneOpts: {
      cols: [
        ['Down · 21', ['hipotonie musculară', 'microcefalie cu brahicefalie', 'hipertelorism, fante mongoloide, epicantus', 'macroglosie', 'plica simiană', 'prognostic bun, > 60 ani']],
        ['Patau · 13', ['microcefalie cu defecte ale scalpului', 'linia mediană: hipotelorism', 'despicătură labio-palatină', 'holoprozencefalie', 'modificări hematologice', 'prognostic rezervat']],
        ['Edwards · 18', ['hipertonie musculară', 'dolicocefalie, profil de pasăre', 'micro-retrognatism, urechi de faun', 'degetele 2 și 5 peste 3 și 4', 'prognostic rezervat']],
      ],
      map: [[[0, 0], [2, 0]], [[0, 1], [1, 0], [2, 1]], [[0, 2], [1, 1], [1, 2], [2, 2]], [[0, 4], [1, 3], [2, 3]]],
    },
    spec: 'Static: trei coloane (Down, Patau, Edwards) cu semnele-cheie; se aprind semnele fiecărui punct.',
    kick: 'Test-surpriză · baza 5 din 6', title: 'Down, Patau, Edwards: patru diferențe care te scot din grilă',
    hud: ['caietul pag. 34–35'],
    points: [
      { h: 'Tonusul', d: ['Down = !!hipotonie!!, Edwards = !!hipertonie!!'] },
      { h: 'Craniul', d: ['Down: microcefalie cu brahicefalie; Patau: microcefalie cu defecte ale scalpului; Edwards: dolicocefalie, profil de pasăre'] },
      { h: 'Fața', d: ['Down: hipertelorism, fante mongoloide, epicantus; Patau: linia mediană (hipotelorism, despicătură labio-palatină); Edwards: micro-retrognatism, urechi de faun'] },
      { h: 'Semnul de recunoaștere', d: ['plica simiană (Down), !!holoprozencefalia!! (Patau), degetele 2 și 5 peste 3 și 4 (Edwards)', 'prognostic: Down bun, > 60 ani; Patau și Edwards rezervat'] },
    ],
  },
  {
    scene: 'xgrad', anim: false, spec: 'Static: sus, bara de severitate (heterozomale în stânga, autozomale în dreapta); mijloc, 47,XXY → 48,XXXY → 49,XXXXY cu săgeata roșie; jos, tetrasomiile și pentasomiile.',
    kick: 'Test-surpriză · baza 6 din 6', title: 'Heterozomalele: mai ușoare, dar fiecare X în plus agravează',
    hud: ['caietul pag. 38–39'],
    points: [
      { h: 'Mai puțin severe', d: ['decât aneuploidiile autozomale; prognostic mai bun'] },
      { h: 'Mai mulți X, mai grav', d: ['dizabilitatea intelectuală și dismorfia sunt mai exprimate'] },
      { h: 'Doar la heterozomi', d: ['tetrasomii (48,XXXY, 48,XXYY) și pentasomii (49,XXXXY)'] },
    ],
    warn: 'Turner (!!45,X!!) e singura monosomie viabilă; Klinefelter (47,XXY, !!85%!! omogen) e principala cauză de infertilitate masculină.',
  },

  // ---------------- A · MUTAȚIILE DE NUMĂR ----------------
  {
    scene: 'ndj', anim: true, beatDur: 7, sceneOpts: { mode: 'auto' },
    spec: 'Sus: celulă în meioza I cu perechea 21 (roz = maternă, albastru = paternă); celula se împarte în două, dar ambii omologi rămân în celula stângă (săgeată roșie, „nondisjuncție”). Mijloc: gamet n+1 cu doi cromozomi 21 și gamet n−1 gol, punctat. Jos: fiecare primește cromozomul 21 galben al unui gamet normal → zigot cu trei 21 (trisomie) și zigot cu un 21 (monosomie). Se oprește pe zigoți.',
    kick: 'A · Mutațiile de număr', title: 'Aneuploidia omogenă pornește dintr-un gamet greșit',
    hud: ['cartea 1 pag. 42'],
    points: [
      { h: 'Erorile din meioză', d: ['nondisjuncție cromozomială (meioza I), nondisjuncție cromatidiană (meioza II), întârziere anafazică (meioza I și II)'] },
      { h: 'Gameți anormali', d: ['!!diplosomie (n + 1)!! sau nulisomie (n − 1)'] },
      { h: 'Fecundarea cu un gamet normal', d: ['zigot trisomic (2n + 1) sau monosomic (2n − 1)'] },
      { h: 'Originea', d: ['cel mai des !!meioza I!! (aproape 75% din trisomiile 21), de origine !!maternă!! (90–95% din trisomiile viabile)', 'excepții: monosomia X (peste 50% paternă), XYY (100% paternă)'] },
    ],
    say: 'Aneuploidiile omogene apar prin nondisjuncție sau întârziere anafazică în meioză: gametul n + 1 sau n − 1, fecundat de un gamet normal, dă un zigot trisomic sau monosomic.',
  },
  {
    scene: 'mosaic', anim: true, beatDur: 7,
    spec: 'Punctul 1: panoul „omogen” (zigot 47, toate celulele 47). Punctul 2: în dreapta, zigotul 46 se divide, apoi o celulă face nondisjuncție → 47 + 45 (45 tăiată); se formează liniile 46 și 47. Punctul 3: rămâne grila „46/47”.',
    kick: 'A · Mutațiile de număr', title: 'Mozaicul: zigotul e normal, eroarea apare la o mitoză de după fecundare',
    hud: ['caietul pag. 33 · cartea 1 pag. 42'],
    points: [
      { h: 'Omogen', d: ['eroarea e deja în gamet, deci zigotul are anomalia și o transmite tuturor celulelor'] },
      { h: 'Mozaic', d: ['erori ale mitozei după fecundare: nondisjuncții cromatidiene și !!întârzieri anafazice!!'] },
      { h: 'Un omogen poate deveni mozaic', d: ['organismul încearcă să corecteze anomalia și pierde cromozomul în plus din unele celule: mozaic !!2n + 1/2n!!'] },
    ],
    say: 'Mozaicul apare prin erori de mitoză după fecundare, nondisjuncții cromatidiene sau întârzieri anafazice, și dă linii celulare cu număr diferit de cromozomi.',
  },
  {
    scene: 'ploidy', anim: false, sceneOpts: { map: [[5], [6], [2], [1, 3, 4]] },
    spec: 'Static: aceleași 7 rânduri ca la baza 1; se aprind pe rând triploidia, tetraploidia, trisomia, apoi monosomia + tetra/pentasomia.',
    kick: 'A · Mutațiile de număr', title: 'Poliploidia e letală; dintre trisomii trăiesc doar câteva',
    hud: ['cartea 1 pag. 41–42'],
    points: [
      { h: 'Triploidia (3n = 69)', d: ['cel mai des prin !!dispermie!! (un ovul fecundat de doi spermatozoizi)', 'sau prin gamet diploid după o eroare de meioză: diandrie (spermatozoid), diginie (ovul)'] },
      { h: 'Tetraploidia (4n = 92)', d: ['eroare de mitoză în prima diviziune a zigotului: endoreduplicare', 'poliploidiile sunt letale: pierderea sarcinii în primele săptămâni'] },
      { h: 'Trisomiile complete', d: ['de obicei letale (avort spontan precoce); excepții: trisomiile !!21, 18, 13, 8!! și gonozomale (XXX, XXY, XYY)'] },
      { h: 'Monosomiile', d: ['și mai grave decât trisomiile: singura viabilă e a lui X', 'tetrasomiile și pentasomiile apar doar la cromozomii sexuali'] },
    ],
  },
  {
    scene: 'lists', anim: false,
    sceneOpts: {
      cols: [
        ['Prenatal (în sarcină)', ['screening: ecografie', 'sângele mamei: dublu test, triplu test', 'NIPS, din săptămâna 10', 'confirmare: cariotip, FISH, MLPA, QF-PCR']],
        ['Postnatal (nou-născut, sugar)', ['suspiciune clinică de aneuploidie', 'confirmare prin cariotipare', 'sfatul genetic: după modificarea găsită']],
      ],
      map: [[0, [0, 1, 2]], [0, [3]], [1, [0, 1]], [1, [2]]],
    },
    spec: 'Static: stânga, prenatal (screening și confirmare); dreapta, postnatal (cariotipare și sfat genetic); se aprind rândurile fiecărui punct.',
    kick: 'A · Mutațiile de număr', title: 'Screening-ul doar ridică suspiciunea; diagnosticul îl pune analiza citogenetică',
    hud: ['caietul pag. 33'],
    points: [
      { h: 'Screening prenatal', d: ['ecografie, teste biochimice din sângele mamei (dublu test, triplu test), NIPS din !!săptămâna 10!!'] },
      { h: 'Sarcina suspectă', d: ['diagnostic prenatal: cariotip, FISH, MLPA sau QF-PCR'] },
      { h: 'Nou-născut sau sugar suspect', d: ['confirmare postnatală prin !!cariotipare!!'] },
      { h: 'Sfatul genetic', d: ['variază în funcție de modificarea citogenetică găsită'] },
    ],
    say: 'O sarcină suspectă se confirmă prenatal prin cariotip, FISH, MLPA sau QF-PCR, iar un nou-născut suspect prin cariotipare; screening-ul se face prin ecografie, dublu sau triplu test și NIPS.',
  },

  // ---------------- B · SINDROAMELE AUTOZOMALE ----------------
  {
    scene: 'forms', anim: false, sceneOpts: { ...TRI('Sindromul Down · trisomia 21'), map: [0, 0, 1, 2] },
    spec: 'Static: aceleași trei panouri ca la baza 4 (liberă 92%, mozaic 3%, translocație robertsoniană 5%).',
    kick: 'B · Sindromul Down', title: 'Cea mai frecventă boală cromozomială: cariotipul e obligatoriu',
    hud: ['caietul pag. 34 · cartea 1 pag. 43'],
    points: [
      { h: 'Cât de frecvent', d: ['1/650–1/800 nou-născuți vii, mai des la băieți (3:2)', 'cariotipul se face chiar dacă tabloul clinic e tipic'] },
      { h: 'Liberă, 92%', d: ['non-segregare meiotică la mamă, legată de !!vârsta maternă!!'] },
      { h: 'Mozaic, 3%', d: ['non-disjuncție mitotică după fecundare'] },
      { h: 'Translocație robertsoniană, 5%', d: ['de obicei moștenită de la un părinte sănătos, purtător', 'semnele vin din trisomia regiunii !!DSCR (21q22)!!'] },
    ],
    say: 'Sindromul Down apare în 92% din cazuri prin trisomie 21 liberă, în 3% prin mozaicism și în 5% prin translocație robertsoniană, cel mai des t(14q;21q).',
  },
  {
    scene: 'body', anim: false,
    sceneOpts: { sex: 'f', kar: '47,XX,+21', insets: ['brahi', 'palm'], insetPt: [0, 2], marks: [['skull', 'microcefalie cu brahicefalie', 0], ['chest', 'hipotonie musculară', 0], ['eyes', 'hipertelorism, fante mongoloide, epicantus', 1], ['face', 'rădăcina nazală turtită, macroglosie', 1], ['ears', 'pavilioane auriculare mici', 1], ['hands', 'brahidactilie, clinodactilie, plica simiană', 2], ['heart', 'malformații cardiovasculare', 3], ['belly', 'malformații digestive, urogenitale', 3]] },
    spec: 'Static: copil desenat (neutru), cu puncte pe cap, ochi, față, urechi, mâini, inimă, abdomen legate prin linii de etichete; jos, craniul scurt (brahicefalie) și palma cu plica simiană și degete scurte.',
    kick: 'B · Sindromul Down', title: 'Semnele din caiet, de sus în jos',
    hud: ['caietul pag. 34 · cartea 1 pag. 44–45'],
    points: [
      { h: 'Tonus și cap', d: ['!!hipotonie musculară!!; microcefalie cu brahicefalie'] },
      { h: 'Dismorfism facial', d: ['hipertelorism, fante palpebrale mongoloide, epicantus, rădăcina nazală turtită, macroglosie, pavilioane auriculare mici'] },
      { h: 'Mâinile', d: ['brahidactilie, clinodactilie, !!plica simiană!!'] },
      { h: 'Viscere și evoluție', d: ['malformații cardiovasculare, digestive, urogenitale; dezvoltare psihomotorie întârziată', 'prognostic bun: supraviețuire !!peste 60 de ani!! (caietul; cartea 1: „în jur de 60”)'] },
    ],
    say: 'Copilul cu Down are hipotonie, microcefalie cu brahicefalie, hipertelorism, fante mongoloide, epicantus, macroglosie, plică simiană și malformații viscerale; prognosticul e bun, cu supraviețuire peste 60 de ani.',
  },
  {
    scene: 'risk', anim: false, sceneOpts: { map: [[0, 1], [2, 3], [4]] },
    spec: 'Static: 5 bare de risc (liberă ~1%, mozaic < 0,1%, mama purtătoare ~10%, tatăl purtător ~1%, t(21;21) 100%); se aprind barele fiecărui punct.',
    kick: 'B · Sindromul Down', title: 'Riscul pentru următorul copil depinde de forma din cariotip',
    hud: ['cartea 1 pag. 45–46'],
    points: [
      { h: 'Liberă și mozaic', d: ['liberă: ~1% (sarcina următoare primește totuși diagnostic prenatal); mozaic: sub 0,1%'] },
      { h: 'Translocație cu un acrocentric neomolog', d: ['~10% dacă mama e purtătoare, ~1% dacă e tatăl'] },
      { h: 't(21;21) la un părinte', d: ['risc !!100%!!; cuplul are avorturi spontane repetate (monosomia 21 nu e viabilă)'] },
    ],
    why: 'Diagnosticul prenatal e indicat la vârsta maternă de !!peste 35 de ani!!, după un copil afectat sau la o translocație robertsoniană cu 21 în familie: screening (triplu test, ecografie), apoi confirmare din amniocite sau vilozități coriale.',
  },
  {
    scene: 'robseg', anim: false, sceneOpts: { map: [['c'], [0, 1], [2, 3], [4, 5]] },
    spec: 'Static: stânga, celula părintelui purtător (13 verde-gri, 21 roz, der = 13q + 21q); dreapta, cele 6 tipuri de gameți (13+21, der, 13+der, 21+der, 13, 21) cu rezultatul după fecundarea cu un gamet normal; monosomiile cu roșu și tăiate. Exact schema de pe tabla de la LP din 8.12.',
    kick: 'B · Down și Patau prin translocație', title: 'Părintele purtător e sănătos, dar face 6 tipuri de gameți',
    hud: ['tabla de la LP 3 (8.12) · cartea 1 pag. 68'],
    points: [
      { h: 'Purtătorul', d: ['brațele lungi a doi acrocentrici fuzionează (aici 13q + 21q), brațele scurte se pierd: !!45 de cromozomi!!, fenotip normal'] },
      { h: 'Gameți buni', d: ['13 + 21 → copil normal', 'der singur → purtător echilibrat, fenotip normal'] },
      { h: 'Gameți cu der + un acrocentric', d: ['13 + der → trisomie 13 prin translocație (Patau)', '21 + der → !!trisomie 21 prin translocație (Down)!!'] },
      { h: 'Gameți fără unul dintre ei', d: ['monosomie 21 sau monosomie 13: !!neviabile!!, avorturi spontane', 'exemplul din cartea 1 (14/21): risc teoretic de Down 33%, real ~10% la femei și 1–3% la bărbați'] },
    ],
    say: 'Purtătorul unei translocații robertsoniene are 45 de cromozomi și fenotip normal, dar formează 6 tipuri de gameți: normal, echilibrat, cu trisomie 13 sau 21 prin translocație și cu monosomii neviabile.',
  },
  {
    scene: 'body', anim: false,
    sceneOpts: { sex: 'm', kar: '47,XY,+13', insets: ['micro'], insetPt: [1], marks: [['skull', 'microcefalie, defecte ale scalpului', 1], ['brain', 'holoprozencefalie (SNC)', 1], ['eyes', 'hipotelorism, microftalmie, anoftalmie, ciclopie', 2], ['face', 'despicătură labio-palatină', 2], ['ears', 'malformația urechilor', 2], ['heart', 'malformații cardiovasculare', 3], ['kidney', 'malformații digestive, renale', 3], ['skin', 'modificări hematologice', 3]] },
    spec: 'Static: copil desenat cu punctele pe craniu, creier, ochi, buză, urechi, inimă, rinichi, sânge; jos, craniul mic cu un defect de scalp.',
    kick: 'B · Sindromul Patau (trisomia 13)', title: 'Patau lovește linia mediană: creierul și fața',
    hud: ['caietul pag. 34–35 · cartea 1 pag. 47–48'],
    points: [
      { h: 'Cariotipul', d: ['trisomie 13 liberă (47,XX,+13 sau 47,XY,+13); mozaic !!5%!!; prin translocație (cartea 1: ~20%, de obicei pe alt cromozom din grupa D)'] },
      { h: 'Craniul și SNC', d: ['microcefalie cu defecte ale scalpului; !!holoprozencefalie!!'] },
      { h: 'Fața, pe linia mediană', d: ['hipotelorism, microftalmie / anoftalmie / ciclopie, despicătură labio-palatină; malformația urechilor'] },
      { h: 'Restul', d: ['malformații viscerale (cardiovasculare, digestive, renale), modificări hematologice', 'prognostic rezervat, retard neuromotor sever (cartea 1: ~50% mor în perioada neonatală)'] },
    ],
    warn: 'Caietul scrie !!hipotelorism!! la Patau, iar cartea 1 scrie „hipertelorism”. Mergi pe caiet: la Patau, ochii sunt apropiați (linia mediană).',
  },
  {
    scene: 'body', anim: false,
    sceneOpts: { sex: 'f', kar: '47,XX,+18', insets: ['dolico', 'fist'], insetPt: [1, 2], marks: [['chest', 'hipertonie musculară', 1], ['skull', 'dolicocefalie, profil de pasăre', 1], ['face', 'micro-retrognatism', 2], ['ears', 'urechi de faun', 2], ['hands', 'pumn încleștat', 2], ['legs', 'deformări scheletice', 3], ['heart', 'malformații cardiace', 3], ['kidney', 'gastrointestinale, renale', 3]] },
    spec: 'Static: copil desenat cu punctele pe torace, craniu, mandibulă, urechi, mâini, picioare, inimă, rinichi; jos, craniul lung (dolicocefalie) și pumnul cu degetele 2 și 5 (galbene) peste 3 și 4.',
    kick: 'B · Sindromul Edwards (trisomia 18)', title: 'Edwards: hipertonie și pumnul încleștat cu degetele încălecate',
    hud: ['caietul pag. 35 · cartea 1 pag. 49–50'],
    points: [
      { h: 'Cariotipul', d: ['trisomie 18 liberă (mai ales nondisjuncție meiotică maternă); mozaicism; trisomie parțială prin inversie sau translocație a lui 18, moștenită de la părinți'] },
      { h: 'Tonusul și craniul', d: ['!!hipertonie musculară!!; dolicocefalie cu profil de pasăre'] },
      { h: 'Fața și mâinile', d: ['micro-retrognatism, urechi de faun', 'degetele flectate și încleștate: !!2 și 5 acoperă 3 și 4!!'] },
      { h: 'Restul', d: ['deformări scheletice; malformații viscerale (cardiace, gastrointestinale, renale)', 'prognostic rezervat, retard neuromotor sever (cartea 1: 4 fete la 1 băiat; doar 5–10% trăiesc 1 an)'] },
    ],
  },
  {
    scene: 'cols3', anim: false,
    sceneOpts: {
      cols: [
        ['Down', ['craniu: microcefalie cu brahicefalie', 'hipertelorism', 'fante mongoloide, epicantus', 'rădăcina nazală turtită', 'macroglosie', 'pavilioane auriculare mici']],
        ['Patau', ['craniu: microcefalie cu defecte ale scalpului', 'modificări pe linia medio-facială', 'hipotelorism', 'microftalmie, anoftalmie, ciclopie', 'despicătură labio-palatină', 'malformația urechilor']],
        ['Edwards', ['craniu: dolicocefalie', 'profil de pasăre', 'micro-retrognatism', 'urechi de faun']],
      ],
      map: [[[0, 0], [1, 0], [2, 0]], [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]], [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5]], [[2, 1], [2, 2], [2, 3]]],
    },
    spec: 'Static: tabelul exercițiilor 1–2 rezolvat pe trei coloane; se aprind pe rând craniile, apoi fața la Down, Patau, Edwards.',
    kick: 'B · Exercițiile 1–2 (caiet pag. 35–36)', title: 'Craniul și fața: tabelele din caiet, completate',
    hud: ['caietul pag. 34–36'],
    points: [
      { h: 'Ex. 1 · craniul', d: ['Down: microcefalie cu !!brahicefalie!!; Patau: microcefalie cu defecte ale scalpului; Edwards: !!dolicocefalie!!'] },
      { h: 'Ex. 2 · fața la Down', d: ['hipertelorism, fante palpebrale mongoloide, epicantus, rădăcina nazală turtită, macroglosie, pavilioane auriculare mici'] },
      { h: 'Ex. 2 · fața la Patau', d: ['modificări pe linia medio-facială: hipotelorism, microftalmie / anoftalmie / ciclopie, despicătură labio-palatină, malformația urechilor'] },
      { h: 'Ex. 2 · fața la Edwards', d: ['profil de pasăre: micro-retrognatism, urechi de faun'] },
    ],
    say: 'Down: microcefalie cu brahicefalie, hipertelorism, fante mongoloide, epicantus, macroglosie. Patau: microcefalie cu defecte de scalp și defecte pe linia mediană. Edwards: dolicocefalie, profil de pasăre, micro-retrognatism, urechi de faun.',
  },
  {
    scene: 'cols3', anim: false,
    sceneOpts: {
      small: true,
      cols: [
        ['A · Down', ['hipertelorism, epicantus, strabism', 'fante palpebrale mongoloide', 'rădăcina nazală turtită, narine mici, anteversate', 'macroglosie, diasteme, limbă geografică', 'pavilioane auriculare mici, rotunde', 'plica simiană, spațiu de sandală, clinodactilie, brahidactilie', 'hipotonie musculară', 'fontanele largi']],
        ['B · Patau', ['hipotelorism, colobom irian', 'microftalmie, anoftalmie', 'rudiment nazal', 'despicătură labiopalatină', 'călcâi în piolet', 'holoprozencefalie, defecte ale scalpului', 'duct Botallo persistent, DSA/DSV', 'modificări hematologice, displazie chistică renală']],
        ['C · Edwards', ['ptoză palpebrală', 'cataractă', 'micro-retrognatism', 'urechi de faun', 'degete flectate în pumn', 'deformări scheletice', 'hipertonie musculară']],
      ],
      map: [[[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]], [[0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [2, 2], [2, 3]], [[0, 5], [0, 6], [1, 4], [2, 4], [2, 5], [2, 6]], [[0, 7], [1, 5], [1, 6], [1, 7]]],
      foot: 'semnele care nu sunt în caiet: după cartea 1, cap. IV',
    },
    spec: 'Static: exercițiul 4 rezolvat: trei coloane A Down, B Patau, C Edwards, cu toate semnele din listă; se aprind pe rând ochii, nasul-gura-urechile, mâinile-picioarele-tonusul, apoi SNC și viscerele.',
    kick: 'B · Exercițiul 4 (caiet pag. 37)', title: 'Fiecare semn din listă la sindromul lui: A Down, B Patau, C Edwards',
    hud: ['caietul pag. 37 · cartea 1 pag. 44–49'],
    points: [
      { h: 'Ochii', d: ['A: hipertelorism, epicantus, fante !!mongoloide!!, strabism · B: hipotelorism, colobom irian, microftalmie, anoftalmie · C: ptoză palpebrală, cataractă'] },
      { h: 'Nas, gură, urechi', d: ['A: rădăcina turtită, narine mici anteversate, macroglosie, diasteme, limbă geografică, urechi mici rotunde · B: rudiment nazal, despicătură · C: micro-retrognatism, !!urechi de faun!!'] },
      { h: 'Mâini, picioare, tonus', d: ['A: plica simiană, spațiu de sandală, clinodactilie, brahidactilie, hipotonie · B: călcâi în piolet · C: !!degete flectate în pumn!!, deformări scheletice, hipertonie'] },
      { h: 'SNC și viscere', d: ['A: fontanele largi · B: !!holoprozencefalie!!, defecte ale scalpului, duct Botallo persistent, DSA/DSV, modificări hematologice, displazie chistică renală'] },
    ],
    warn: 'Unele semne apar la mai multe sindroame (cartea 1): plica simiană apare și la Edwards; DSA/DSV și canalul arterial persistent apar și la Down; microftalmia apare și la Edwards; hipertelorismul apare și la Patau și Edwards. În tabel e trecut sindromul la care sunt descrise în primul rând, iar la Patau mergi pe hipotelorism (caietul).',
    xtra: '„Rudimentul nazal” e în lista din exercițiu, dar nu e descris la niciun sindrom nici în caiet, nici în cartea 1: l-am pus la Patau, după manuale (face parte din malformațiile liniei mediane din holoprozencefalie).',
  },
  {
    scene: 'recap3', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'B · Exercițiul 3 (pag. 36) + C · exercițiul 2 (pag. 40)', title: 'Termenii pe care îi explici la exerciții',
    table: {
      head: ['Termen', 'Ce înseamnă'],
      rows: [
        ['hipertelorism / hipotelorism', 'ochi !!depărtați!! / ochi apropiați'],
        ['epicantus', 'pliu de piele peste unghiul intern al ochiului'],
        ['microcefalie / microftalmie', 'cap mult mai mic decât normal / glob ocular mic'],
        ['plică simiană', 'un singur pliu transversal în palmă'],
        ['clinodactilie', 'deget curbat lateral, de obicei degetul mic'],
        ['sindrom plurimalformativ', 'mai multe malformații la același copil'],
        ['holoprozencefalie', 'creierul anterior nu se împarte în două emisfere'],
        ['criptorhidie / ginecomastie', 'testicul necoborât în scrot / sâni dezvoltați la bărbat'],
        ['amenoree primară', 'menstruația nu a apărut deloc'],
        ['hipogonadism hipergonadotrop', 'hormoni sexuali scăzuți, cu LH și FSH !!crescuți!!'],
        ['pterygium coli', 'pliu cutanat pe fețele laterale ale gâtului'],
        ['adipozitate de tip ginoid', 'grăsime pe șolduri și coapse, ca la femei'],
      ],
    },
    xtra: 'Caietul doar cere explicarea termenilor, fără definiții. Pterygium coli și hipogonadismul hipergonadotrop sunt definite în cartea 1; restul definițiilor sunt cele medicale uzuale.',
  },

  // ---------------- C · SINDROAMELE HETEROZOMALE ----------------
  {
    scene: 'xgrad', anim: false, spec: 'Static: aceeași scenă ca baza 6: bara de severitate, 47,XXY → 49,XXXXY, tetra- și pentasomiile.',
    kick: 'C · Sindroamele heterozomale', title: 'Cromozomii sexuali: semne mai blânde, dar gonadele suferă',
    hud: ['caietul pag. 38 · cartea 1 pag. 51'],
    points: [
      { h: 'Severitate mai redusă', d: ['decât aneuploidiile autozomale, cu !!prognostic mai bun!!', 'în schimb, frecvent disgenezii gonadale și sterilitate (cartea 1)'] },
      { h: 'Numărul de X', d: ['cu cât sunt mai mulți X, cu atât dizabilitatea intelectuală și trăsăturile dismorfice sunt !!mai exprimate!!'] },
      { h: 'Tetra- și pentasomii', d: ['există doar la heterozomi: 48,XXXY, 48,XXYY, 49,XXXXY'] },
    ],
  },
  {
    scene: 'body', anim: false,
    sceneOpts: { sex: 'f', kar: '45,X', marks: [['legs', 'retard major de creștere (până la −3 DS)', 1], ['eyes', 'facies triunghiular, epicantus, ptoză', 1], ['face', 'palat ogival', 1], ['neck', 'pterygium coli, inserție pilară joasă', 2], ['chest', 'torace lățit, distanță intermamelonară mare', 2], ['elbow', 'cubitus valgus, exostoze', 2], ['kidney', 'malformații renale, cardiace', 2], ['gonads', 'amenoree primară, sterilitate', 3], ['brain', 'intelect normal', 3]] },
    spec: 'Static: fată desenată, cu punctele pe picioare (statură), ochi, palat, gât, torace, cot, rinichi, gonade și cap (intelect).',
    kick: 'C · Sindromul Turner (45,X)', title: 'Turner: singura monosomie viabilă, cu statură mică și fără pubertate',
    hud: ['caietul pag. 38 · cartea 1 pag. 51–53'],
    points: [
      { h: 'Cariotipul', d: ['!!singura monosomie viabilă!! la om', '45,X omogen 50–60%; mozaic 25% (45,X/46,XX sau 45,X/46,XX/47,XXX); restul: izocromozomi X, deleții Xp sau Xq, cromozomi inelari'] },
      { h: 'Prepubertar', d: ['retard major de creștere, până la −3 DS', 'facies triunghiular cu aspect matur, epicantus, ptoză palpebrală, palat ogival'] },
      { h: 'Gâtul, toracele, membrele', d: ['pterygium coli, inserție pilară occipitală în trident inversat', 'distanță intermamelonară mare, torace lățit, cubitus valgus, exostoze, malformații renale și cardiace'] },
      { h: 'La pubertate', d: ['fără caractere sexuale secundare (amastie / hipomastie, organe genitale infantile, fără pilozitate), !!amenoree primară!! cu sterilitate primară, hipogonadism hipergonadotrop', 'intelectul e !!normal!! (cartea 1: normal sau la limita inferioară, cu percepție spațială scăzută)'] },
    ],
    say: 'Sindromul Turner, 45,X, e singura monosomie viabilă: retard de creștere, pterygium coli, torace lățit, cubitus valgus, iar la pubertate amenoree primară cu sterilitate și hipogonadism hipergonadotrop; intelectul e normal.',
  },
  {
    scene: 'forms', anim: false,
    sceneOpts: { panels: [
      { k: 'set', t: 'trisomie X omogenă', set: [['X', 'm'], ['X', 'p'], ['X', 'x']], s: 0.75, f: '47,XXX' },
      { k: 'mos', t: 'trisomie X în mozaic', a: [['X', 'm'], ['X', 'p']], b: [['X', 'm'], ['X', 'p'], ['X', 'x']], s: 0.7, f: '46,XX/47,XXX' },
      { k: 'set', t: 'sindromul XYY', set: [['X', 'm'], ['Y', 'p'], ['Y', 'x']], s: 0.8, f: '47,XYY' },
    ], map: [0, 1, 2] },
    spec: 'Static: trei panouri: trei X (al treilea galben) = 47,XXX; două celule (XX și XXX) = mozaic; X, Y și un Y galben = 47,XYY.',
    kick: 'C · Triplo X și XYY', title: 'Triplo X și XYY: cariotip anormal, semne puține',
    hud: ['caietul pag. 38–39 · cartea 1 pag. 54–57'],
    points: [
      { h: 'Triplo X: cariotipul', d: ['trisomie X omogenă (47,XXX) sau mozaic (46,XX/47,XXX); simptomatologie necaracteristică'] },
      { h: 'Triplo X: semnele', d: ['hipoplazie mediofacială, tulburări menstruale, avorturi spontane repetate sau sterilitate', '!!intelect liminar!!, deseori probleme educaționale'] },
      { h: 'XYY (Jacob)', d: ['un Y în plus: 47,XYY; dismorfism facial necaracteristic (uneori acnee nodulochistică, dinți lungi)', '!!intelect normal!!; dificultăți de vorbire, deficit atențional'] },
    ],
  },
  {
    scene: 'body', anim: false,
    sceneOpts: { sex: 'm', kar: '47,XXY', marks: [['legs', 'statură înaltă, aspect gracil', 1], ['brain', 'dificultăți școlare', 1], ['face', 'fără pilozitate', 2], ['chest', 'ginecomastie', 2], ['belly', 'adipozitate ginoidă, corp de tip feminin', 2], ['gonads', 'organe genitale infantile, azoospermie', 3]] },
    spec: 'Static: băiat desenat, cu punctele pe picioare (statură), cap, față, piept, abdomen și gonade.',
    kick: 'C · Sindromul Klinefelter (47,XXY)', title: 'Klinefelter: băiat înalt, fără pubertate completă și steril',
    hud: ['caietul pag. 39 · cartea 1 pag. 54–56'],
    points: [
      { h: 'Cariotipul', d: ['principala cauză de !!infertilitate!! sau hipogonadism masculin', '47,XXY omogen !!85%!!; mozaic 46,XY/47,XXY; rar 48,XXXY sau 49,XXXXY'] },
      { h: 'Prepubertar', d: ['puțin caracteristic: statură înaltă, aspect gracil, dificultăți școlare'] },
      { h: 'La pubertate', d: ['fără caractere sexuale secundare: fără pilozitate, adipozitate de tip ginoid, corp de tip feminin, organe genitale externe infantile, ginecomastie'] },
      { h: 'Gonadele', d: ['azoospermie cu sterilitate primară; !!hipogonadism hipergonadotrop!!'] },
    ],
    say: 'Sindromul Klinefelter, 47,XXY în 85% din cazuri, e principala cauză de infertilitate masculină: statură înaltă, ginecomastie, adipozitate ginoidă, azoospermie cu sterilitate primară și hipogonadism hipergonadotrop.',
  },
  {
    scene: 'ndj', anim: true, beatDur: 7, sceneOpts: { mode: 'xy' },
    spec: 'Sus: spermatocitul tatălui cu X (roz) și Y (albastru), care nu se separă în meioza I (săgeată roșie). Mijloc: spermatozoid XY și spermatozoid fără X/Y. Jos: fiecare fecundează un ovul cu X (galben) → 47,XXY (Klinefelter) și 45,X (Turner). Se oprește pe zigoți.',
    kick: 'C · Exercițiile 1, 3, 5 (caiet pag. 40–41)', title: 'Cazurile din caiet: Turner la nou-născută, mozaicul Klinefelter și eroarea din 47,XXY',
    hud: ['caietul pag. 40–41 · cartea 1 pag. 53–55'],
    points: [
      { h: 'Ex. 1 · nou-născuta', d: ['hipotrofie, limfedem generalizat, rinichi în potcoavă, valvă aortică bicuspidă → !!sindrom Turner!!; de primă intenție: cariotipul', '4 semne: pterygium coli, inserție pilară în trident inversat, torace lățit cu distanță intermamelonară mare, cubitus valgus'] },
      { h: 'Ex. 1 · dacă iese negativ', d: ['sindromul Noonan: fenotip asemănător, dar fără disgenezie gonadală (cartea 1)'] },
      { h: 'Ex. 3 · 46,XY/47,XXY', d: ['Klinefelter în mozaic: o linie normală și una cu un X în plus, apărute printr-o eroare de mitoză după fecundare'] },
      { h: 'Ex. 5 · de unde vine 47,XXY', d: ['din meioză: nondisjuncție în !!meioza I la tată!! (spermatozoid XY, 60% din cazuri, cartea 1)', 'sau la mamă, nondisjuncție în meioza I ori a II-a (ovul XX)'] },
    ],
    say: 'Buletinul 46,XY/47,XXY înseamnă două linii celulare, una normală și una cu un X în plus: un sindrom Klinefelter în mozaic, apărut printr-o eroare de mitoză după fecundare.',
    xtra: 'La ex. 1, înainte de Noonan te mai poți gândi la un mozaic scăpat: la suspiciune de mozaic se analizează minimum 28 de metafaze (LP 2).',
  },

  // ---------------- CAPCANE + RECAPITULARE ----------------
  {
    scene: 'recap3', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Capcane', title: 'Perechile care se confundă la grilă și la oral',
    table: {
      head: ['Nu confunda', 'Diferența'],
      rows: [
        ['nondisjuncție cromozomială vs. cromatidiană', 'cromozomială = !!meioza I!!; cromatidiană = meioza II (și mitoza)'],
        ['diplosomie vs. nulisomie', 'gamet n + 1 vs. gamet n − 1'],
        ['dispermie vs. endoreduplicare', 'dispermie → triploidie; endoreduplicare → tetraploidie'],
        ['Down cu 46 de cromozomi', 'da: translocația robertsoniană, 46,XX,t(14q;21q)'],
        ['Patau vs. Edwards', 'Patau = 13, linia mediană, holoprozencefalie; Edwards = 18, hipertonie, pumn încleștat, dolicocefalie'],
        ['Turner vs. Klinefelter', 'ambele: hipogonadism !!hipergonadotrop!! și sterilitate; Turner 45,X la fete, Klinefelter 47,XXY la băieți'],
        ['originea paternă', 'monosomia X peste 50%, XYY 100% (meioza II paternă), XXY 60% (meioza I paternă); restul trisomiilor: mai ales maternă'],
        ['riscul de recurență', 'Down liber ~1%, t(21;21) !!100%!!; Klinefelter: ca în populația generală'],
      ],
    },
  },
  {
    scene: 'recap3', anim: false, spec: 'Static: desenul de pe copertă, fără badge-uri.',
    kick: 'Recapitulare', title: 'Tot LP-ul pe o pagină',
    table: {
      head: ['Tema', 'Ce ții minte'],
      rows: [
        ['Mutațiile de număr', 'aneuploidie (2n − 1 … 2n + 3), poliploidie (3n, 4n); omogen = meioză, mozaic = mitoză'],
        ['Diagnosticul', 'screening (ecografie, dublu / triplu test, NIPS); confirmare prenatală: cariotip, FISH, MLPA, QF-PCR; postnatal: cariotip'],
        ['Down (+21)', '92% liberă, 3% mozaic, 5% translocație; hipotonie, brahicefalie, plica simiană; peste 60 de ani'],
        ['Patau (+13)', 'liberă, mozaic 5%, translocație; linia mediană, holoprozencefalie; prognostic rezervat'],
        ['Edwards (+18)', 'liberă, mozaic, parțială; hipertonie, dolicocefalie, degetele 2 și 5 peste 3 și 4'],
        ['Turner (45,X)', '!!singura monosomie viabilă!!; 50–60% omogen, 25% mozaic; statură mică, pterygium, amenoree primară; intelect normal'],
        ['Triplo X (47,XXX)', 'necaracteristic; tulburări menstruale, avorturi; intelect liminar'],
        ['Klinefelter (47,XXY)', '85% omogen; înalt, ginecomastie, azoospermie; principala cauză de infertilitate masculină'],
        ['XYY', 'intelect normal; acnee nodulochistică, dinți lungi; dificultăți de vorbire'],
      ],
    },
  },
];

// ================= SECȚIUNEA DE RECAPITULARE (adăugată 10.12.2026) =================
// Din ea înveți singur în zilele de recap din calendar (linkul duce direct la primul ei slide).
// Start → cele 2 slide-uri de oral ale LP-ului (copiate din genetica-recap-anim) → capcanele → tot LP-ul pe o pagină.
import { ORAL, GLOS_ADD, TERMS_ADD } from './rec_oral.js';
{
  const N = 3;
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
