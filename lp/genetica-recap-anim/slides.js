// Recapitularea Genetică LP 1–6 pentru examenul oral de LP (Modulul 2).
// Strânge, pe fiecare LP, subiectele de oral și răspunsul scurt (din casetele „La oral spui așa” și din recapitulările deck-urilor LP 1–6).
// Surse: caietul Csép 2021 și cartea 1 (Pașcanu), prin deck-urile genetica-lp01-anim … genetica-lp06-anim.
// LP 4–6 sunt făcute pe capitolele PRESUPUSE (tematica oficială are doar LP 1–2).

export const GLOS = [
  ['LP', 'lucrarea practică'], ['ADN', 'acidul dezoxiribonucleic'], ['ARN', 'acidul ribonucleic'], ['ARNr', 'ARN ribozomal'],
  ['FISH', 'hibridizarea fluorescentă in situ'], ['CGH', 'hibridizarea genomică comparativă'], ['CNV', 'variații ale numărului de copii'], ['NOR', 'regiunile organizatoare nucleolare'], ['KCl', 'clorura de potasiu'],
  ['PCR', 'reacția de polimerizare în lanț'], ['PCR-RFLP', 'PCR urmat de tăiere cu enzime de restricție'], ['ARMS-PCR', 'PCR cu amplificare refractară (detectează mutații)'], ['ARMS', 'amplificare refractară (detectează mutații)'], ['UV', 'ultraviolet'], ['PW', 'Prader-Willi'], ['RFLP', 'polimorfismul lungimii fragmentelor de restricție'], ['ASO', 'sonde oligonucleotidice specifice alelelor'], ['SNP', 'polimorfism al unui singur nucleotid'], ['dNTP', 'dezoxiribonucleotide'], ['ddNTP', 'didezoxiribonucleotide: opresc catena'], ['Taq', 'ADN polimeraza din Thermus aquaticus'], ['EDTA', 'anticoagulantul din eprubetă'], ['A260', 'absorbția la 260 nm'], ['A280', 'absorbția la 280 nm'], ['cM', 'centimorgan'], ['lod', 'logaritmul raportului de probabilități'],
  ['MLPA', 'amplificarea multiplă dependentă de ligarea sondelor'], ['QF-PCR', 'PCR cantitativă fluorescentă'], ['NIPS', 'screening prenatal neinvaziv din sângele mamei'],
  ['G1', 'faza presintetică'], ['G2', 'faza postsintetică'], ['G0', 'repaus'], ['S', 'faza de replicare'], ['p', 'brațul scurt'], ['q', 'brațul lung'], ['R', 'raportul q / p'], ['n', 'număr haploid (23)'], ['2n', 'număr diploid (46)'], ['3n', 'triploid'], ['4n', 'tetraploid'], ['Mb', 'megabaze'], ['kb', 'kilobaze'], ['bp', 'perechi de baze'], ['pb', 'perechi de baze'],
  ['TTAGGG', 'secvența repetată a telomerelor'], ['X', 'heterozomul X'], ['Y', 'heterozomul Y'], ['XX', 'sex feminin'], ['XY', 'sex masculin'], ['46,XX', 'cariotip feminin normal'], ['46,XY', 'cariotip masculin normal'], ['45,X', 'monosomie X (Turner)'], ['47,XXY', 'Klinefelter'], ['47,XXX', 'triplo X'], ['47,XYY', 'sindromul XYY'], ['XYY', 'sindromul XYY'], ['XXY', 'Klinefelter'],
  ['t(14q;21q)', 'translocație robertsoniană 14–21'], ['t(21;21)', 'translocație robertsoniană 21–21'], ['t(9;22)', 'translocația 9–22 (Philadelphia)'], ['t(15;17)', 'translocația 15–17'], ['rob(14q21q)', 'translocație robertsoniană 14–21'], ['rob(21q21q)', 'translocație robertsoniană 21–21'],
  ['5p−', 'deleția brațului scurt 5'], ['4p−', 'deleția brațului scurt 4'], ['15q11-13', 'brațul lung 15, benzile 11–13'], ['7q11.23', 'brațul lung 7, banda 11.23'], ['22q11.2', 'brațul lung 22, banda 11.2'], ['i(Xq)', 'izocromozom de braț lung X'], ['inv(9)', 'inversia pericentrică a lui 9'],
  ['Ph', 'cromozomul Philadelphia'], ['LMC', 'leucemia mieloidă cronică'], ['LAM', 'leucemia acută mieloblastică'], ['M3', 'subtipul M3 de LAM'], ['abl', 'oncogena de pe 9'], ['bcr', 'gena de pe 22'],
  ['AD', 'autozomal dominant'], ['AR', 'autozomal recesiv'], ['XD', 'dominant legat de X'], ['XR', 'recesiv legat de X'], ['AA', 'homozigot dominant'], ['Aa', 'heterozigot'], ['aa', 'homozigot recesiv'], ['AG', 'heterozigot (exemplul de pe gel)'], ['GG', 'homozigot pentru variantă'], ['NF1', 'neurofibromatoza tip 1'],
  ['ABO', 'sistemul de grup sanguin ABO'], ['Rh', 'sistemul Rhesus'], ['Rh+', 'are antigenul D'], ['Rh−', 'nu are antigenul D'], ['DD', 'homozigot Rh+'], ['Dd', 'heterozigot Rh+'], ['dd', 'Rh−'], ['hh', 'fenotip Bombay'], ['H', 'antigenul / gena H'], ['19q', 'brațul lung 19'], ['9q', 'brațul lung 9'], ['A1', 'subgrupa A1'], ['A2', 'subgrupa A2'], ['AB', 'grupa AB'], ['IgG', 'imunoglobuline G'],
  ['DI', 'dizabilitate intelectuală'], ['ex.', 'de exemplu'], ['pag.', 'pagina'], ['sl.', 'slide-ul'], ['min', 'minute'], ['vs.', 'față de (versus)'],
];
export const TERMS = [
  ['nondisjunc', 'nondisjuncție', 'cromozomii sau cromatidele nu se separă și ajung în aceeași celulă'],
  ['crossing-over', 'crossing-over', 'schimb de segmente între cromozomii omologi, în profaza I'],
  ['mozaic', 'mozaic', 'linii celulare cu număr diferit de cromozomi în același om'],
  ['robertsonian', 'translocație robertsoniană', 'doi acrocentrici unesc brațele lungi la centromer'],
  ['acrocentric', 'acrocentric', 'cromozom cu centromerul aproape de capăt'],
  ['echilibrat', 'anomalie echilibrată', 'fără pierdere sau câștig de material genetic'],
  ['penetranț', 'penetranță incompletă', 'nu toți purtătorii mutației fac boala'],
  ['consangvin', 'consangvinitate', 'căsătorie între rude de sânge'],
  ['epistazi', 'epistazie', 'o genă suprimă expresia altei gene'],
  ['codominan', 'codominanță', 'ambele alele se exprimă'],
  ['hibridiz', 'hibridizare', 'o monocatenă se leagă de secvența ei complementară'],
  ['amplicon', 'ampliconi', 'copiile obținute prin PCR'],
  ['proband', 'proband', 'bolnavul care aduce familia la genetician'],
];

const DECK = (n, sl) => `deck-ul LP ${n}${sl ? ', sl. ' + sl : ''}`;

export const SLIDES = [
  {
    deckName: 'Genetică · Recapitulare LP 1–6 pentru oral',
    scene: 'cover6', anim: false, spec: 'Static: coperta LP 6 (arbore, Punnett, tipurile de transmitere, grupele sanguine), ca fundal al recapitulării.',
    kick: 'Genetică · Recapitulare · Modulul 2', title: 'Toate cele 6 LP-uri, ca răspunsuri de oral',
    hud: ['din deck-urile animate LP 1–6'],
    points: [
      { h: 'Cum o folosești', d: ['câte 2 slide-uri pe LP: subiectul și ce spui, pe scurt, cu voce tare'] },
      { h: 'Unde nu știi', d: ['fiecare rând trimite la slide-urile din deck-ul LP-ului'] },
      { h: 'La final', d: ['capcanele din toate LP-urile și schema unui răspuns bun'] },
    ],
    xtra: 'Formatul oralului (câte subiecte, cât timp) încă nu e anunțat; e presupus un oral clasic pe subiecte din LP-uri. LP 4–6 sunt făcute pe capitolele presupuse din caiet.',
  },
  {
    scene: 'guide2', anim: false, spec: 'Static: 8 benzi cu părțile recapitulării și intervalele de slide-uri; jos, cum împarți ziua.',
    sceneOpts: { rows: [['LP 1 · cromozomii, mitoza, meioza', '3–4'], ['LP 2 · citogenetica, cariotipul', '5–6'], ['LP 3 · mutațiile de număr', '7–8'], ['LP 4 · anomaliile structurale', '9–10'], ['LP 5 · diagnosticul molecular', '11–12'], ['LP 6 · ereditatea, ABO, Rh', '13–14'], ['Capcane + răspunsul bun', '15–16']], hot: [], groups: [[0, 1, 2], [3, 4, 5], [6]], apps: ['~20 min pe LP', 'spui cu voce tare\nfiecare rând', 'unde te încurci:\ndeschizi deck-ul LP-ului'] },
    kick: 'Înainte să începi', title: 'Ziua dinaintea oralului: 6 LP-uri × ~20 de minute',
    hud: ['ziua de recapitulare din calendar'],
    points: [
      { h: 'LP 1–3', d: ['citogenetica „clasică”: cromozomul, diviziunea, cariotipul, sindroamele de număr'] },
      { h: 'LP 4–6', d: ['anomaliile structurale, tehnicile moleculare, ereditatea și grupele sanguine'] },
      { h: 'Metoda', d: ['citești subiectul, acoperi răspunsul, îl spui cu voce tare, apoi verifici', 'ce iese greu: !!deschizi slide-ul indicat!! din deck-ul LP-ului'] },
    ],
  },

  // ---------------- LP 1 ----------------
  {
    scene: 'recap1', anim: false, spec: 'Static: coperta LP 1, fără badge-uri.',
    kick: 'LP 1 · Cromozomii umani', title: 'Cromozomul: ce e, din ce e făcut, ce tipuri există',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['Cromozomul', 'ADN + proteine, supraspiralizat în diviziune; împarte egal informația ereditară (' + DECK(1, '11') + ')'],
        ['Autozomi / heterozomi', '1–22 / X, Y; XX homogametic, XY heterogametic (' + DECK(1, '12') + ')'],
        ['Numărul', 'fix pe specie: 2n = 46 în celule somatice, n = 23 în gameți (' + DECK(1, '13') + ')'],
        ['Elemente obligatorii', 'cromatide, constricția primară, centromerul cu 2 kinetocori, brațele p și q, !!telomerele!! (' + DECK(1, '14') + ')'],
        ['Telomerele', 'TTAGGG, 5–20 kb; se pierd 25–200 bp pe ciclu; telomeraza: embrio-fetal, celule stem, neoplazii (' + DECK(1, '15') + ')'],
        ['Elemente facultative', 'sateliții (13, 14, 15, 21, 22), constricțiile secundare, situsurile fragile (' + DECK(1, '16, 18') + ')'],
        ['Tipurile morfologice', 'R = q/p: metacentric 1–1,7, submetacentric 1,7–3, !!acrocentric peste 3!!; telocentric nu există la om (' + DECK(1, '17') + ')'],
      ],
    },
  },
  {
    scene: 'recap1', anim: false, spec: 'Static: coperta LP 1, fără badge-uri.',
    kick: 'LP 1 · Diviziunea și fecundarea', title: 'Mitoza păstrează 2n, meioza dă n, fecundarea reface 2n',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['Ciclul celular', 'interfaza (G1, S de replicare, G2) + diviziunea; G0 = repaus (' + DECK(1, '21') + ')'],
        ['Mitoza', 'profază, metafază (placa ecuatorială), anafază (centromerul se scindează longitudinal), telofază → 2 celule 2n (' + DECK(1, '23–24') + ')'],
        ['Erorile mitozei', 'nondisjuncție cromatidiană, întârziere anafazică, clivare transversală (izocromozomi), mitoză multipolară, endomitoză → !!mozaic!! (' + DECK(1, '26–27') + ')'],
        ['Meioza I', 'profaza I (leptoten, zigoten, pahiten cu crossing-over, diploten, diakineză); se separă !!omologii!! (' + DECK(1, '28–29') + ')'],
        ['Meioza II', 'se separă cromatidele → 4 gameți n, recombinați (' + DECK(1, '30') + ')'],
        ['Gametogeneza', 'masculină: continuă, risc genic; feminină: discontinuă, risc cromozomial (' + DECK(1, '31') + ')'],
        ['Fecundarea', 'reface 2n și stabilește sexul genetic; anomalii: dispermie, gameți diploizi → triploidie; izodisomie (' + DECK(1, '33–34') + ')'],
      ],
    },
  },

  // ---------------- LP 2 ----------------
  {
    scene: 'recap2', anim: false, spec: 'Static: coperta LP 2, fără badge-uri.',
    kick: 'LP 2 · Citogenetica', title: 'Cum obții cromozomii și cum îi colorezi',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['Citogenetica clasică', 'peste 5 Mb; cromozomi metafazici, direct (măduvă, tumori) sau din culturi (' + DECK(2, '11') + ')'],
        ['Preparatul', 'colchicinizare (blochează în metafază), hipotonizare cu KCl, fixare (3 alcool : 1 acid acetic), etalare, colorare (' + DECK(2, '12') + ')'],
        ['Bandarea G', 'tripsină + Giemsa → benzi G+ / G−; 16–20 metafaze, la mozaic mai multe (' + DECK(2, '13') + ')'],
        ['Celelalte bandări', 'Q, G, R pe tot cromozomul; C (centromere), NOR (nitrat de argint) doar regiuni (' + DECK(2, '14') + ')'],
        ['FISH', 'sondă fluorescentă pe o secvență țintă, pe metafaze sau !!nuclei interfazici!!; sonde locus-specifice, centromerice, subtelomerice, de cromozom (' + DECK(2, '16') + ')'],
        ['CGH', '„cariotipul molecular”: ADN pacient + ADN control, marcate diferit; vede câștiguri și pierderi (microdeleții), nu translocații echilibrate (' + DECK(2, '17') + ')'],
      ],
    },
  },
  {
    scene: 'recap2', anim: false, spec: 'Static: coperta LP 2, fără badge-uri.',
    kick: 'LP 2 · Cariotipul normal', title: 'Cariograma în 7 grupe și când ceri un cariotip',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['Cariogramă, idiogramă, cariotip', 'aranjarea în perechi, 7 grupe / schema benzilor / formula (46,XX) (' + DECK(2, '18') + ')'],
        ['Grupele A, B, C', 'A: 1, 3 metacentrici, 2 submetacentric; B: 4, 5; C: 6–12 și !!X!! (' + DECK(2, '19') + ')'],
        ['Grupele D–G', 'D: 13–15 acrocentrici cu sateliți; E: 16–18; F: 19–20; G: 21, 22 + Y (fără sateliți) (' + DECK(2, '20') + ')'],
        ['Indicațiile', 'plurimalformații, retard mental, intersexualitate, sterilitate, avorturi repetate, părinții unui copil cu anomalie structurală, cancere, prenatal (' + DECK(2, '21') + ')'],
        ['Ce nu face', '!!nu vede genele!!: nu e indicat în bolile monogenice și în malformațiile unice (' + DECK(2, '22') + ')'],
      ],
    },
  },

  // ---------------- LP 3 ----------------
  {
    scene: 'recap3', anim: false, spec: 'Static: coperta LP 3, fără badge-uri.',
    kick: 'LP 3 · Mutațiile de număr', title: 'Aneuploidii și poliploidii; trei trisomii autozomale',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['Tipurile', 'aneuploidie (2n − 1 … 2n + 3), poliploidie (3n, 4n) (' + DECK(3, '5, 13') + ')'],
        ['Omogen vs. mozaic', 'omogen = erori de !!meioză!!; mozaic = erori de mitoză după fecundare (' + DECK(3, '6, 11–12') + ')'],
        ['Diagnosticul', 'screening: ecografie, dublu / triplu test, NIPS; confirmare: cariotip, FISH, MLPA, QF-PCR (' + DECK(3, '14') + ')'],
        ['Down', '92% liberă, 3% mozaic, 5% robertsoniană t(14q;21q); hipotonie, brahicefalie, plică simiană (' + DECK(3, '8, 15–17') + ')'],
        ['Patau, Edwards', 'Patau +13: linia mediană, holoprozencefalie; Edwards +18: hipertonie, dolicocefalie, degetele 2 și 5 peste 3 și 4 (' + DECK(3, '9, 19–22') + ')'],
        ['Robertsoniana 13/21', 'purtător 45 de cromozomi, 6 tipuri de gameți (' + DECK(3, '18') + ')'],
      ],
    },
  },
  {
    scene: 'recap3', anim: false, spec: 'Static: coperta LP 3, fără badge-uri.',
    kick: 'LP 3 · Sindroamele heterozomale', title: 'Turner, triplo X, Klinefelter, XYY',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['Turner 45,X', '!!singura monosomie viabilă!!; retard de creștere, pterygium coli, cubitus valgus; amenoree primară; intelect normal (' + DECK(3, '25') + ')'],
        ['Triplo X 47,XXX', 'puțin caracteristic; tulburări menstruale, avorturi; intelect liminar (' + DECK(3, '26') + ')'],
        ['Klinefelter 47,XXY', '85% omogen; înalt, ginecomastie, azoospermie; !!principala cauză de infertilitate masculină!! (' + DECK(3, '27') + ')'],
        ['XYY', 'intelect normal; acnee nodulochistică; dificultăți de vorbire (' + DECK(3, '26') + ')'],
        ['Regula heterozomilor', 'mai ușoare decât autozomalele; cu cât mai mulți X, cu atât DI și dismorfismul mai mari (' + DECK(3, '10, 24') + ')'],
        ['Originea paternă', 'monosomia X peste 50%, XYY 100%, XXY 60%; celelalte trisomii mai ales materne (' + DECK(3, '32') + ')'],
      ],
    },
  },

  // ---------------- LP 4 ----------------
  {
    scene: 'recap4', anim: false, spec: 'Static: coperta LP 4, fără badge-uri.',
    kick: 'LP 4 · Anomaliile structurale', title: 'Rupturi, rearanjări, echilibru',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['Cum apar', 'rupturi + reunire anormală / pierdere; spontan (situsuri fragile), clastogeni, crossing-over inegal (' + DECK(4, '11') + ')'],
        ['Echilibrate', 'inversii, inserții, translocații reciproce și robertsoniene: !!fenotip normal, risc reproductiv!! (' + DECK(4, '5') + ')'],
        ['Deleția, inelul', 'terminală / interstițială → monosomie parțială; inel: rupturi pe ambele brațe (' + DECK(4, '13–14') + ')'],
        ['Duplicația, inversia', 'dup → trisomie parțială; inv paracentrică (un braț) vs. pericentrică (cu centromer) (' + DECK(4, '15–16') + ')'],
        ['Izocromozomul', 'clivare transversală a centromerului; i(Xq) la Turner (' + DECK(4, '17') + ')'],
        ['Translocațiile', 'reciprocă: 2 der, 1:400, risc practic 1–10%; robertsoniană: 45 de cromozomi; 14/21: Down 10% mamă, 1–3% tată; 21/21: !!100%!! (' + DECK(4, '18–21') + ')'],
      ],
    },
  },
  {
    scene: 'recap4', anim: false, spec: 'Static: coperta LP 4, fără badge-uri.',
    kick: 'LP 4 · Sindroamele prin deleție', title: 'Deleții vizibile, microdeleții, cancer',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['Cri du chat 5p−', 'plâns de pisică (semn patognomonic), lună plină, DI sever (' + DECK(4, '23') + ')'],
        ['Wolf-Hirschhorn 4p−', '„cască de luptător grec”, DI sever, 1/3 mor în primul an (' + DECK(4, '24') + ')'],
        ['Microdeleții', 'sindroame ale genelor contigue, !!doar cu FISH!! (' + DECK(4, '8, 25') + ')'],
        ['Prader-Willi / Angelman', '15q11-13: PW = lipsește copia paternă (hipotonie, apoi obezitate); Angelman = maternă (ataxie, crize de râs) (' + DECK(4, '9, 25') + ')'],
        ['Williams / DiGeorge', '7q11.23: stenoză aortică supravalvulară, hipercalcemie; 22q11.2: inimă, palat, hipocalcemie, timus (' + DECK(4, '26') + ')'],
        ['Cancerul', 'translocațiile, cele mai frecvente; Ph = t(9;22), bcr/abl în LMC; t(15;17) în LAM M3 (' + DECK(4, '19, 27') + ')'],
      ],
    },
  },

  // ---------------- LP 5 ----------------
  {
    scene: 'recap5', anim: false, spec: 'Static: coperta LP 5, fără badge-uri.',
    kick: 'LP 5 · Diagnosticul molecular', title: 'De la probă la PCR',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['La ce folosește', 'boli moștenite / dobândite: screening neonatal, purtători, prenatal, preimplantator, presimptomatic, medicină legală (' + DECK(5, '11') + ')'],
        ['Extracția', 'sânge pe EDTA, celule bucale, țesut, lichid amniotic; frigider sub 3 zile, −80 °C nelimitat (' + DECK(5, '5') + ')'],
        ['Puritatea', 'A260/A280: !!ADN 1,8, ARN 2!!; spectrofotometru sau fluorometru (' + DECK(5, '6') + ')'],
        ['PCR', 'matriță, primeri (capătul 3′), Taq, dNTP; denaturare, hibridizare, extensie; 30–40 de cicluri (' + DECK(5, '13–14') + ')'],
        ['Variantele', 'multiplex (o reacție), PCR-RFLP (enzime de restricție), ARMS (!!2 reacții!!), real-time (cuantificare) (' + DECK(5, '8') + ')'],
      ],
    },
  },
  {
    scene: 'recap5', anim: false, spec: 'Static: coperta LP 5, fără badge-uri.',
    kick: 'LP 5 · Gelul, secvențierea, alte metode', title: 'Citești gelul, secvența și știi ce face fiecare metodă',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['Gelul', 'agaroză, UV; o bandă = homozigot, două = !!heterozigot!! (RFLP); la ARMS contează coloana (' + DECK(5, '10, 16') + ')'],
        ['Sanger', 'ddNTP fluorescente opresc catena; electroforeză capilară; citești de la fragmentul cel mai scurt (' + DECK(5, '9, 17') + ')'],
        ['Southern', 'restricție, gel, denaturare, transfer pe membrană, sonde radioactive (' + DECK(5, '18') + ')'],
        ['ASO, microarray', 'ASO: mutații cunoscute, purtători; microarray: mii de gene, SNP, expresie (' + DECK(5, '19') + ')'],
        ['RFLP, linkage', 'amprenta ADN; linkage: marker care cosegregă cu boala, 1 cM = 1% recombinare, lod ≥ 3 (' + DECK(5, '20–21') + ')'],
      ],
    },
  },

  // ---------------- LP 6 ----------------
  {
    scene: 'recap6', anim: false, spec: 'Static: coperta LP 6, fără badge-uri.',
    kick: 'LP 6 · Arborele și transmiterea', title: 'Desenezi, recunoști mecanismul, calculezi',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['Arborele', 'anchetă (ascendent, descendent, colateral) + simboluri; consultand vs. proband (' + DECK(6, '5, 11–13') + ')'],
        ['AD', 'AA, Aa bolnavi; continuă; Aa × aa = !!50%!!; NF1, Marfan, hipercolesterolemie familială (' + DECK(6, '6, 15') + ')'],
        ['AR', 'aa bolnavi; discontinuă; Aa × Aa = 25%; consangvinitate; fibroză chistică, fenilcetonurie (' + DECK(6, '7, 16') + ')'],
        ['XR', 'mai des bărbați, mamă purtătoare → 50% din băieți; diagonală; hemofilie, Duchenne (' + DECK(6, '8, 18') + ')'],
        ['XD și Y', 'XD: tatăl bolnav → toate fiicele; Y: tatăl → toți fiii (' + DECK(6, '9, 17') + ')'],
        ['Riscul', 'Punnett; Hardy-Weinberg: q² = frecvența bolii AR, purtători 2pq (' + DECK(6, '20') + ')'],
      ],
    },
  },
  {
    scene: 'recap6', anim: false, spec: 'Static: coperta LP 6, fără badge-uri.',
    kick: 'LP 6 · ABO și Rh', title: 'Grupele sanguine și paternitatea',
    table: {
      head: ['Subiectul', 'Ce spui (și unde găsești)'],
      rows: [
        ['ABO', 'gena H (19q) face antigenul H, gena I (9q) îl transformă în A sau B; !!epistazie!! (' + DECK(6, '10, 21') + ')'],
        ['Dominanța', 'A1 > A2; A și B codominante; A1, A2, B dominante față de 0'],
        ['Bombay, secretor', 'hh → pare O; secretor SeSe / Sese, nesecretor sese (' + DECK(6, '22') + ')'],
        ['Paternitatea', 'se poate doar exclude; părintele AB nu are copil O (excepție Bombay) (' + DECK(6, '23') + ')'],
        ['Rh', 'Rh+ DD / Dd, Rh− dd; boala hemolitică: mama dd, a doua sarcină cu făt Rh+, anti-D IgG (' + DECK(6, '24') + ')'],
      ],
    },
  },

  // ---------------- FINAL ----------------
  {
    scene: 'recap4', anim: false, spec: 'Static: coperta LP 4, fără badge-uri.',
    kick: 'Capcane · LP 1–6', title: 'Perechile care se confundă, din toate LP-urile',
    table: {
      head: ['Nu confunda', 'Diferența'],
      rows: [
        ['nondisjuncție cromozomială / cromatidiană', 'cromozomială = meioza I; cromatidiană = meioza II și mitoza'],
        ['FISH / CGH', 'FISH = o regiune țintă, și pe nuclei interfazici; CGH = tot genomul, ADN pacient + control'],
        ['Patau / Edwards', '13 / 18'],
        ['Turner / Klinefelter', 'ambii: hipogonadism hipergonadotrop și sterilitate; 45,X fete / 47,XXY băieți'],
        ['paracentrică / pericentrică', 'para = un braț, forma nu se schimbă; peri = prinde centromerul'],
        ['Prader-Willi / Angelman', 'lipsește copia !!paternă!! / maternă'],
        ['multiplex / ARMS', 'o reacție, multe secvențe / 2 reacții, normală + variantă'],
        ['XD / XR', 'XD mai des la femei; XR mai des la bărbați'],
      ],
    },
  },
  {
    scene: 'guide2', anim: false, spec: 'Static: 4 benzi cu pașii unui răspuns de oral.',
    sceneOpts: { rows: [['1 · Definiția', 'o frază'], ['2 · Mecanismul', 'cum apare'], ['3 · Exemplul', 'cifra, sindromul'], ['4 · Consecința', 'ce înseamnă clinic']], hot: [0], groups: [[0], [1, 2], [3]] },
    kick: 'Răspunsul bun la oral', title: 'Definiție, mecanism, exemplu, consecință',
    hud: ['schema casetelor „La oral spui așa”'],
    points: [
      { h: 'Începi cu definiția', d: ['o frază, cu termenul corect: ex. „deleția e o anomalie structurală neechilibrată prin pierderea unui fragment”'] },
      { h: 'Apoi mecanismul și exemplul', d: ['cum apare (rupturi, nondisjuncție, mod de transmitere) și !!un exemplu cu cifra lui!! (5p−, 92%, 25%)'] },
      { h: 'Închei cu consecința', d: ['ce înseamnă pentru pacient sau familie: fenotip, risc de recurență, ce test ceri'] },
    ],
    say: 'Translocația robertsoniană e fuziunea a doi acrocentrici la centromer; brațele scurte se pierd fără efect, iar purtătorul are 45 de cromozomi și fenotip normal, dar riscă să aibă copii cu Down: 10% dacă e purtătoare mama și 1–3% dacă e purtător tatăl.',
  },
];
