// Genetică · Test 1 (LP 1–2) pe scurt: tot LP 1 și LP 2 la nivelul grilelor. Generat din /home/claude/work/content.mjs (scenele refolosite din genetica-lp01-anim / lp02).
export const GLOS = [["LP","lucrarea practică"],["ADN","acidul dezoxiribonucleic"],["ARN","acidul ribonucleic"],["2n","număr diploid de cromozomi (două seturi)"],["n","număr haploid de cromozomi (un set)"],["3n","triploid (trei seturi)"],["4n","tetraploid (patru seturi)"],["p","brațul scurt al cromozomului"],["q","brațul lung al cromozomului"],["R","raportul brațelor, q / p"],["i(p)","izocromozom pentru brațul scurt"],["i(q)","izocromozom pentru brațul lung"],["r","cromozom inelar (EN: ring)"],["dic","cromozom dicentric (cu doi centromeri)"],["G1","stadiul presintetic al interfazei (EN: gap 1)"],["G2","stadiul postsintetic al interfazei (EN: gap 2)"],["G0","stadiul de repaus"],["S","stadiul de sinteză a ADN-ului"],["M","mitoza (diviziunea)"],["SCE","schimbul între cromatidele surori (EN: sister chromatid exchange)"],["kb","kilobaze (1 000 de perechi de baze)"],["bp","perechi de baze (EN: base pairs)"],["TTAGGG","secvența de 6 nucleotide repetată în telomere (timină, timină, adenină, guanină, guanină, guanină)"],["X","heterozomul X"],["Y","heterozomul Y"],["XX","perechea de heterozomi a sexului feminin"],["XY","perechea de heterozomi a sexului masculin"],["23,X","gamet cu 23 de cromozomi, dintre care heterozomul X"],["23,Y","gamet cu 23 de cromozomi, dintre care heterozomul Y"],["46,XX","cariotip feminin normal"],["46,XY","cariotip masculin normal"],["EN","termenul în engleză"],["V1","varianta 1 a testului"],["V2","varianta 2 a testului"],["L","lungimea absolută a cromozomului"],["Lr","lungimea relativă"],["Ic","indicele centromeric"],["Im","indicele morfologic"],["µ","microni (micrometri)"],["FRAXE","situsul fragil de pe Xq27.3 (așa în carte)"],["FRAXA","numele din manualele recente pentru situsul fragil Xq27.3"],["Xq27.3","cromozomul X, brațul lung, regiunea 2, banda 7, subbanda 3"],["NOR","regiunea organizatoare de nucleol (EN: nucleolar organizer region)"],["fra","situs fragil (prescurtarea din caiet)"],["sat","sateliți"],["cen","centromer"],["cht","cromatidă"],["pter","capătul brațului scurt"],["qter","capătul brațului lung"],["ter","capăt (telomer)"],["Mb","megabaze (1 milion de perechi de baze)"],["AT","perechile de baze adenină–timină"],["FISH","hibridizarea fluorescentă in situ"],["CGH","hibridizarea genomică comparativă"],["UV","lumină ultravioletă"],["ex.","de exemplu"],["pag.","pagina"],["h","ore"],["vs.","față de (versus)"],["M-FISH","FISH multicolor, pe toți cromozomii"],["array CGH","CGH pe lame cu mii de sonde (microrețele)"],["SNP","polimorfism mononucleotidic (EN: single nucleotide polymorphism)"],["CNV","variația numărului de copii (EN: copy number variants)"],["NIPS","screening prenatal neinvaziv (din sângele mamei)"],["NIPT","test prenatal neinvaziv"],["KCl","clorură de potasiu"],["3AA:1AAG","3 părți alcool absolut : 1 parte acid acetic glacial"],["G+","benzi G intens colorate"],["G−","benzi G slab colorate"],["Q","marcajul cu quinacrină"],["C","marcajul C (centromeric)"],["T","marcajul T (telomeric)"],["R = q/p","raportul brațelor"],["47,XY,+21","băiat cu trisomie 21 (sindrom Down)"],["Ph1","cromozomul Philadelphia"],["PCR","reacția de polimerizare în lanț (EN: polymerase chain reaction)"],["min","minute"],["SKY","cariotipare spectrală (EN: spectral karyotyping)"]];
export const TERMS = [["cromatin","cromatina","ADN + proteine în forma despiralizată, din interfază"],["cromatid","cromatida","una dintre cele două jumătăți longitudinale ale cromozomului metafazic"],["kinetocor","kinetocorul","placa de pe centromer de care se prind filamentele fusului"],["omolog","cromozomi omologi","perechea formată dintr-un cromozom matern și unul patern, cu aceleași gene"],["autozom","autozomii","cromozomii somatici, perechile 1–22"],["heterozom","heterozomii","cromozomii sexuali, X și Y (= gonozomi)"],["homogametic","homogametic","face un singur tip de gameți"],["heterogametic","heterogametic","face două tipuri de gameți"],["hexanucleotid","hexanucleotid","secvență de 6 nucleotide"],["telomeraz","telomeraza","enzima care reface secvențele telomerice"],["neoplaz","neoplazic","tumoral"],["pericentromeric","pericentromeric","din jurul centromerului"],["filogenetic","filogenetic","legat de evoluția speciilor"],["idiogram","idiograma","desenul schematic al cromozomilor unei specii"],["mixoplasm","mixoplasma","amestecul de nucleoplasmă și citoplasmă, după dizolvarea membranei nucleare"],["centrozom","centrozomul","organitul din care pornește fusul; conține centriolii"],["citokinez","citokineza","strangularea citoplasmei"],["citodierez","citodiereza","formarea membranei celulare și separarea celulelor fiice"],["mozaicism","mozaicism","linii celulare diferite genetic în același organism"],["micronucle","micronucleu","nucleu mic, din cromozomul rămas în citoplasmă"],["mutagen","mutagen","factor care produce mutații"],["trisomi","trisomie","un cromozom în plus într-o pereche (2n + 1)"],["monosomi","monosomie","un cromozom lipsă dintr-o pereche (2n − 1)"],["diplosomi","diplosomie","gamet cu un cromozom în plus (n + 1)"],["nulisomi","nulisomie","gamet căruia îi lipsește un cromozom (n − 1)"],["izocromozom","izocromozom","cromozom cu două brațe identice (doar p sau doar q)"],["endomitoz","endomitoza","replicare fără separarea celulelor fiice"],["sinaptonemal","complexul sinaptonemal","structura proteică ce ține lipiți cromozomii omologi"],["bivalen","bivalent","perechea de omologi împerecheați (4 cromatide = tetradă)"],["pseudoautozomal","regiunea pseudoautozomală","secvența scurtă comună lui X și Y"],["chiasm","chiasma","locul unde omologii rămân prinși după crossing-over"],["terminaliz","terminalizare","alunecarea chiasmelor spre capetele cromozomilor"],["diad","diada","cele două celule de după meioza I, încă legate"],["spermatid","spermatida","celula haploidă din care se maturează spermatozoidul"],["globul polar","globulii polari","celulele mici, fără rol, care rezultă lângă ovul"],["uniparental","uniparental","de la un singur părinte"],["dizigo","gemeni dizigoți","gemeni din două ovule diferite"],["himer","himera","organism format din doi zigoți uniți"],["hermafroditism","hermafroditism adevărat","același organism are țesut testicular și ovarian"],["dispermi","dispermie","fecundarea unui ovul de către doi spermatozoizi"],["digini","diginie","zigot triploid cu două seturi materne"],["diandri","diandrie","zigot triploid cu două seturi paterne"],["mola hidatiform","mola hidatiformă","sarcină anormală în care placenta crește ca niște vezicule"],["molă hidatiform","mola hidatiformă","sarcină anormală în care placenta crește ca niște vezicule"],["izodisomi","izodisomie globală","toți cromozomii vin de la un singur părinte"],["teratom","teratom","tumoră din țesuturi embrionare variate"],["polichistic","polichistic","cu multe chisturi"],["fibrotic","fibrotic","înlocuit cu țesut fibros"],["deleți","deleție","pierderea unui segment de cromozom"],["duplicați","duplicație","un segment de cromozom prezent de două ori"],["situs","situs fragil","loc de pe cromozom unde se produc mult mai des rupturi"],["antifolic","antifolice","substanțe care blochează acidul folic; în culturi provoacă rupturi la situsurile fragile"],["cromozomoclazic","agenți cromozomoclazici","substanțe care rup cromozomii"],["supresoar","gene supresoare tumorale","gene care frânează creșterea tumorilor"],["debilitate","debilitate mentală","dizabilitate intelectuală (termenul vechi)"],["prometafaz","prometafaza","etapa dintre profază și metafază, cu cromozomi mai puțin condensați"],["Bloom","sindromul Bloom","boală ereditară cu instabilitate genetică (multe rupturi și SCE)"],["ataxia-telean","ataxia-teleangiectazia","boală ereditară cu instabilitate genetică"],["citogenetic","citogenetica","ramura geneticii care analizează cromozomii (număr, mărime, formă)"],["statmokinetic","statmokinetice","substanțe care opresc mitoza (de ex. colchicina)"],["colchicin","colchicina","alcaloid care împiedică formarea fusului de diviziune"],["colcemid","colcemidul","analog sintetic al colchicinei"],["hipoton","soluție hipotonă","soluție mai diluată decât celula: celula se umflă"],["etalare","etalarea","întinderea cromozomilor pe lamă, în același plan"],["heparin","heparina","anticoagulantul din tubul de recoltare"],["vilozit","vilozitățile coriale","prelungirile placentei timpurii, recoltate pentru diagnostic prenatal"],["lichid amniotic","lichidul amniotic","lichidul din jurul fătului; conține celule fetale"],["tripsin","tripsina","enzimă proteolitică (taie proteinele)"],["proteolitic","proteolitic","care digeră proteinele"],["mozaic","mozaicism","linii celulare diferite genetic în același organism"],["sondă","sonda ADN","fragment de ADN marcat, care se lipește de secvența complementară"],["sonde","sondele ADN","fragmente de ADN marcate, care se lipesc de secvența complementară"],["hibridiz","hibridizare","lipirea a două catene de ADN complementare"],["alfoid","alfoide","secvențele repetitive din centromer"],["subtelomeric","subtelomeric","chiar lângă telomer"],["marker","cromozom marker","cromozom în plus, mic, neidentificat prin bandare"],["interfazic","nuclei interfazici","nuclei de celule care nu sunt în diviziune"],["microdeleți","microdeleție","pierdere de ADN prea mică pentru microscop"],["microduplicați","microduplicație","segment mic de ADN dublat, invizibil la microscop"],["submicroscopic","submicroscopic","prea mic ca să se vadă la microscopul optic"],["genotip","genotipare","aflarea alelelor pe care le are persoana"],["cariogram","cariograma","cromozomii unei metafaze aranjați pe perechi și grupe"],["heteromorfism","heteromorfism cromozomial","variații normale de formă între cromozomii omologi"],["quinacrin","quinacrina","colorant fluorescent (fluorocrom)"],["fluorocrom","fluorocrom","substanță care strălucește în lumină UV"],["heterocromatin","heterocromatina","ADN condensat, puțin activ genetic"],["plurimalform","plurimalformativ","cu trei sau mai multe malformații"],["amenoree","amenoreea primară","menstruația nu a apărut deloc"],["intersexualit","intersexualitate","caractere sexuale ambigue"],["hemopati","hemopatii maligne","cancere ale sângelui (leucemii, limfoame)"],["multifactorial","multifactorial","produs de gene + mediu împreună"],["monogenic","monogenic","produs de o singură genă"],["poligenic","poligenic","produs de mai multe gene"],["aneuploid","aneuploidie","un cromozom în plus sau în minus"]];
export const SLIDES = [
 {
  "scene": "cover",
  "anim": false,
  "spec": "Static: cromozom mare cu telomere + 3 casete (celulă în metafază, 4 gameți n, ovul cu spermatozoid); inelul se aprinde pe desenul punctului.",
  "deckName": "Genetică · Test 1 · LP 1–2 pe scurt",
  "kick": "Genetică · Test 1 · LP 1 + LP 2",
  "title": "Tot LP 1 și LP 2 într-un singur deck, la nivelul grilelor",
  "hud": [
   "cartea 1 (Pașcanu) + caietul (Csép, 2021), tematica LP 1–2"
  ],
  "points": [
   {
    "h": "LP 1 · Cromozomii",
    "d": [
     "definiție, număr, elemente obligatorii și facultative, tipuri, criterii"
    ]
   },
   {
    "h": "LP 1 · Ciclul celular și mitoza",
    "d": [
     "interfaza, fazele mitozei, erorile de distribuție"
    ]
   },
   {
    "h": "LP 1 · Meioza, gametogeneza, fecundarea",
    "d": [
     "meioza I și II, erorile din meioză, anomaliile de fecundare"
    ]
   },
   {
    "h": "LP 2 · Tehnici și cariotip",
    "d": [
     "preparatul, bandarea G, FISH, CGH, grupele A–G, indicațiile"
    ]
   }
  ]
 },
 {
  "scene": "guide2",
  "anim": false,
  "spec": "Static: 6 benzi cu părțile deck-ului și intervalele de slide-uri; jos, caseta cu formatul testului.",
  "sceneOpts": {
   "rows": [
    [
     "A · Cromozomul",
     "slide-urile 3–9"
    ],
    [
     "B · Ciclul celular și mitoza",
     "10–15"
    ],
    [
     "C · Meioza, gametogeneza, fecundarea",
     "16–20"
    ],
    [
     "D · Tehnicile de citogenetică",
     "21–25"
    ],
    [
     "E · Cariotipul normal",
     "26–29"
    ],
    [
     "Capcane + recapitulare",
     "30–32"
    ]
   ],
   "hot": [
    5
   ],
   "groups": [
    [
     0,
     1,
     2
    ],
    [
     3,
     4
    ],
    [
     5
    ]
   ],
   "apps": [
    "9 grile, A–D",
    "1–2 variante corecte",
    "totul sau nimic"
   ],
   "appsTitle": "Testul (așa a fost la celelalte grupe)"
  },
  "kick": "Înainte să începi",
  "title": "Înveți normal, de la cromozom la cariotip; capcanele vin la final",
  "hud": [
   "Test 1 la celelalte grupe: 2.12"
  ],
  "points": [
   {
    "h": "LP 1 (părțile A–C)",
    "d": [
     "cromozomul, ciclul celular, mitoza, meioza, fecundarea"
    ]
   },
   {
    "h": "LP 2 (părțile D–E)",
    "d": [
     "cum se obține și se citește un cariotip; FISH și CGH"
    ]
   },
   {
    "h": "Ce înseamnă roșul",
    "d": [
     "cuvintele pe care s-au construit grilele de până acum: !!variantele corecte și capcanele!!",
     "caseta „Capcană” de pe slide = o variantă falsă care a apărut deja"
    ]
   }
  ]
 },
 {
  "scene": "condense",
  "anim": false,
  "spec": "Static: nucleu cu cromatină → fir spiralat → cromozom; pastila „chroma + soma”; jos, celula mamă cu 2 cromozomi → două celule fiice cu același conținut.",
  "kick": "A · Cromozomul",
  "title": "Cromozomul = ADN + proteine, condensat doar în diviziune",
  "points": [
   {
    "h": "Ce este",
    "d": [
     "element nuclear **permanent**: !!ADN complexat cu proteine!!, în cantități aproximativ egale"
    ]
   },
   {
    "h": "Cum apare",
    "d": [
     "prin !!supraspiralizarea și condensarea cromatinei!! în diviziune; în interfază materialul genetic e despiralizat (cromatină)"
    ]
   },
   {
    "h": "Rolul",
    "d": [
     "transmiterea și **separarea egală** a informației ereditare între celulele fiice"
    ]
   },
   {
    "h": "Numele",
    "d": [
     "se colorează intens cu coloranți **bazici**: „chroma” + „soma” = corpuscul colorat"
    ]
   }
  ]
 },
 {
  "scene": "karyo",
  "anim": false,
  "spec": "Static: cele 22 de perechi de autozomi + caseta heterozomilor; jos stânga, sexul feminin XX cu ovulul 23,X; jos dreapta, sexul masculin XY cu ginospermatozoidul 23,X și androspermatozoidul 23,Y.",
  "sceneOpts": {
   "anch": [
    "auto",
    "sex",
    "fem",
    "masc"
   ]
  },
  "kick": "A · Cromozomul",
  "title": "46 = 22 de perechi de autozomi + XX sau XY; gameții au 23",
  "points": [
   {
    "h": "Celulele somatice: 2n = 46",
    "d": [
     "perechi de **omologi**: unul matern, unul patern",
     "numărul e caracteristic speciei, !!fără legătură cu dezvoltarea filogenetică!! (cimpanzeul are 48)"
    ]
   },
   {
    "h": "Autozomii și heterozomii",
    "d": [
     "autozomi = perechile !!1–22!!; heterozomi (gonozomi) = **X și Y**"
    ]
   },
   {
    "h": "Sexul feminin XX = homogametic",
    "d": [
     "ovulul e mereu **23,X**"
    ]
   },
   {
    "h": "Sexul masculin XY = heterogametic",
    "d": [
     "ginospermatozoizi **23,X** și androspermatozoizi **23,Y**",
     "gameții ajung la n prin !!meioză!!, zigotul revine la 2n prin fecundare"
    ]
   }
  ]
 },
 {
  "scene": "anat",
  "anim": false,
  "spec": "Static: cromozom metafazic mare; badge-urile stau pe o cromatidă, pe constricția primară, pe kinetocor, pe săgețile p/q și pe un telomer.",
  "kick": "A · Cromozomul",
  "title": "Cinci elemente obligatorii: cromatide, constricție primară, centromer, brațe, telomere",
  "hud": [
   "se studiază în metafază"
  ],
  "points": [
   {
    "h": "Cromatidele",
    "d": [
     "cele 2 subunități longitudinale; fiecare = **o moleculă de ADN dublu catenar**"
    ]
   },
   {
    "h": "Constricția primară",
    "d": [
     "regiunea strangulată, slab colorată, din jurul centromerului"
    ]
   },
   {
    "h": "Centromerul",
    "d": [
     "!!leagă cromatidele surori până în anafază!!",
     "are !!2 kinetocori!!, prin care se prinde de filamentele fusului"
    ]
   },
   {
    "h": "Brațele",
    "d": [
     "**p = scurt, q = lung**; pot fi egale sau diferite"
    ]
   },
   {
    "h": "Telomerele",
    "d": [
     "!!regiunile terminale ale cromatidelor!!: individualitate, stabilitate, **împiedică unirea capetelor**"
    ]
   }
  ],
  "why": "Cromozomii se studiază în metafază (sau profază, prometafază), când sunt condensați maxim: bine individualizați, cu conturul net. Prin analiza cromozomială afli numărul, mărimea, forma și structura lor, dar nu și o genă anormală.",
  "warn": "Variante false văzute: centromerul e „regiunea terminală” (aia e telomerul), „zona cu rupturi frecvente” (aia e situsul fragil), „are 3 kinetocori”. Constricția secundară și sateliții **nu** sunt obligatorii."
 },
 {
  "scene": "telo",
  "anim": true,
  "spec": "Bara portocalie (telomerul) se scurtează de la capătul liber (dreapta) spre cromatidă (stânga), de la 20 kb până la linia roșie de 1,5 kb, cu numărătoarea ciclurilor; la punctul 3, telomeraza (verde) stă la capăt și bara crește la loc de la 5 la 18 kb; la punctul 4, capătul e rupt (static), cu r și dic în caseta din dreapta.",
  "beatDur": 8,
  "kick": "A · Cromozomul",
  "title": "Telomerele (TTAGGG) se scurtează la fiecare ciclu; telomeraza le reface",
  "points": [
   {
    "h": "Din ce sunt făcute",
    "d": [
     "repetări ale !!hexanucleotidului (TTAGGG)n!!, n = 900–2000; lungime 5–20 kb"
    ]
   },
   {
    "h": "Se scurtează",
    "d": [
     "la fiecare ciclu se pierd **25–200 bp**; la !!1,5 kb!! celula nu se mai divide"
    ]
   },
   {
    "h": "Telomeraza",
    "d": [
     "!!adaugă secvențe telomerice!!",
     "activă **embrio-fetal**, apoi se inactivează; se reactivează în celulele stem din măduvă și în **neoplazii**"
    ]
   },
   {
    "h": "Pierderea telomerelor",
    "d": [
     "prin rupturi la ambele capete → **cromozom inelar (r)**; și cromozomi dicentrici (dic)"
    ]
   }
  ],
  "warn": "Capcane văzute: „pentanucleotidul TTAGG” (e hexa-, 6 litere), telomerele „facultative”, telomerele „asigură unirea capetelor” (o împiedică), telomeraza „distruge telomerele” sau „stabilizează centromerul”."
 },
 {
  "scene": "fragile",
  "anim": false,
  "spec": "Static: aceeași scenă ca baza 6 (acrocentric cu sateliți, cromozomul 9 cu constricție interstițială, X cu lacuna de pe Xq27.3, caseta FRAXE).",
  "kick": "A · Cromozomul",
  "title": "Facultative: sateliți, constricții secundare, situsuri fragile",
  "points": [
   {
    "h": "Sateliții",
    "d": [
     "pe brațele scurte ale acrocentricilor !!13, 14, 15, 21, 22!! (grupele D și G), **nu pe Y**"
    ]
   },
   {
    "h": "Constricțiile secundare",
    "d": [
     "terminale: pe aceiași acrocentrici, leagă sateliții (regiunile **NOR**)",
     "interstițiale: pe brațul lung, lângă centromer, la !!1, 9, 16!! (rar Y)"
    ]
   },
   {
    "h": "Situsurile fragile",
    "d": [
     "lacune unde cromozomul !!se rupe mult mai des!!; se văd în culturi speciale (de ex. cu antifolice)"
    ]
   },
   {
    "h": "Când contează",
    "d": [
     "de obicei fără efect fenotipic; excepție: **Xq27.3**, cu debilitate mentală"
    ]
   }
  ],
  "warn": "Situsurile fragile apar ca variantă și la „obligatorii”: sunt mereu facultative."
 },
 {
  "scene": "types",
  "anim": false,
  "spec": "Static: cele 4 tipuri morfologice aliniate jos, cu R sub fiecare; telocentricul e gri și tăiat.",
  "kick": "A · Cromozomul",
  "title": "Tipul vine din poziția centromerului: R = q / p",
  "points": [
   {
    "h": "Metacentric",
    "d": [
     "centromer median: R = !!1–1,7!!",
     "ex.: 1, 3, 16, 19, 20"
    ]
   },
   {
    "h": "Submetacentric",
    "d": [
     "centromer submedian: R = !!1,7–3!!",
     "ex.: 2, 4, 5, 6–12, X, 17, 18"
    ]
   },
   {
    "h": "Acrocentric",
    "d": [
     "centromer subterminal: R = **peste 3**",
     "ex.: 13, 14, 15, 21, 22, Y"
    ]
   },
   {
    "h": "Telocentric",
    "d": [
     "centromer terminal: !!nu există în cariotipul uman normal!!"
    ]
   }
  ],
  "warn": "Un R = 2,5 e submetacentric, 3,5 e acrocentric. Cromozomul 19 e metacentric, nu submetacentric. „Metafazici” nu e tip morfologic."
 },
 {
  "scene": "criteria",
  "anim": false,
  "spec": "Static: cromozom vertical cu cotele p (albastru), q (roz) și p + q (galben); în dreapta, cele 5 formule pe rând; jos, intervalele lui R.",
  "kick": "A · Cromozomul",
  "title": "Omologii se recunosc după criterii cantitative și calitative",
  "points": [
   {
    "h": "Lungimea absolută (L)",
    "d": [
     "în microni; variază cu stadiul diviziunii"
    ]
   },
   {
    "h": "Lungimea relativă (Lr)",
    "d": [
     "față de un set haploid (22 de autozomi + X), × 1000"
    ]
   },
   {
    "h": "Raportul brațelor (R = q/p)",
    "d": [
     "dă tipul de cromozom"
    ]
   },
   {
    "h": "Indicele centromeric (Ic)",
    "d": [
     "!!p / (p + q) × 100!!"
    ]
   },
   {
    "h": "Indicele morfologic + criteriile calitative",
    "d": [
     "Im = (p + q) / R; calitativ: sateliții, constricțiile secundare, situsurile fragile, benzile",
     "cu ele, cromozomii se aranjează !!după mărime, în 7 grupe (A–G)!!"
    ]
   }
  ],
  "warn": "La „criterii de sistematizare în cariotip” au fost corecte mărimea și împărțirea în 7 grupe; „ADN-ul mitocondrial” și „numărul de centromere” au fost false."
 },
 {
  "scene": "cycle",
  "anim": true,
  "spec": "Punctul galben parcurge inelul în sens orar: G1 → S → G2 → M; pe fiecare punct stă în arcul fazei respective; la G0 iese pe săgeata din G1 în bula G0. În centru, cromozomul: o cromatidă (G1), a doua cromatidă crește lângă prima (S), două cromatide (G2), cromozom gros, condensat (M). Arcele sunt proporționale cu duratele (9, 7, 4, 1 h).",
  "beatDur": 7,
  "kick": "B · Ciclul celular și mitoza",
  "title": "Interfaza G1 → S → G2, apoi diviziunea",
  "points": [
   {
    "h": "G1 · presintetic",
    "d": [
     "cromatină despiralizată; **sinteză de ARN și proteine**",
     "cromozomi !!monocromatidici!! (2n monocromatidici)"
    ]
   },
   {
    "h": "S · sinteza de ADN",
    "d": [
     "!!replicarea: ADN-ul se dublează, cromozomii devin bicromatidici!!",
     "schimburi între cromatidele surori (SCE): normal 1–10"
    ]
   },
   {
    "h": "G2 · postsintetic",
    "d": [
     "pregătirea diviziunii: **sinteza aparatului mitotic**, energie",
     "la sfârșitul lui S și în G2: !!2n bicromatidici!!"
    ]
   },
   {
    "h": "G0",
    "d": [
     "celule ieșite temporar din ciclu; neuronii ies definitiv (postmitotici)"
    ]
   },
   {
    "h": "Diviziunea",
    "d": [
     "mitoză sau meioză; interfaza nu face parte din ele"
    ]
   }
  ],
  "why": "Durata diferă între țesuturi, mai ales prin G1: de ex. G1 8–10 ore, S 6–8 ore, G2 3–5 ore, mitoza 1 oră.",
  "warn": "Inversiuni-capcană: „presintetic = pregătirea pentru diviziune” (aia e G2), „postsintetic = sinteza de ARN și proteine” (aia e G1), „în S bicromatidicii devin monocromatidici” (invers)."
 },
 {
  "scene": "divCompare",
  "anim": false,
  "spec": "Static: coloana mitozei (2n → 2 celule 2n) și coloana meiozei (2n → 2 celule n → 4 gameți n), după figura nr. 3; jos, cele trei posibilități de după diviziune.",
  "kick": "B · Ciclul celular și mitoza",
  "title": "Mitoza: din 2n, două celule 2n identice",
  "points": [
   {
    "h": "Mitoza",
    "d": [
     "!!caracteristică celulelor somatice!!; precedată de interfază",
     "rezultă !!două celule fiice cu material genetic identic!! cu celula mamă"
    ]
   },
   {
    "h": "Meioza",
    "d": [
     "două diviziuni succesive, **fără interfază între ele** (fără sinteză de ADN)",
     "reduce 2n la n; doar în gametogeneză"
    ]
   },
   {
    "h": "După diviziune",
    "d": [
     "celula rămâne în ciclu, iese temporar (**G0**) sau definitiv (postmitotic, ex. neuronii)"
    ]
   }
  ],
  "why": "Tipuri de mitoză: homotipică (fiice identice cu mama), heterotipică (fiice mai diferențiate), homo-heterotipică (una nediferențiată + una diferențiată), de dediferențiere (din celulă diferențiată, fiice nediferențiate).",
  "warn": "False: mitoza „reduce numărul diploid”, „nu e precedată de interfază”, „durează 8–10 ore” (durează ~1 oră), „e caracteristică gameților”."
 },
 {
  "scene": "mitosis",
  "anim": true,
  "spec": "Celula are polii în stânga și în dreapta. Punctul 1: nucleolul dispare, cei doi centrioli pleacă de sus și ajung la polul stâng și la cel drept, între ei apare fusul. Punctul 2: cromatina devine 4 cromozomi bicromatidici (2 roz = materni, 2 albaștri = paterni), membrana nucleară se punctează și dispare. Punctul 3: cromozomii se aliniază pe placa ecuatorială, verticală, din mijloc, prinși de filamente dinspre ambii poli. Punctul 4: stau pe placă, cu câte o cromatidă spre fiecare pol.",
  "sceneOpts": {
   "stg": [
    [
     0,
     0.5
    ],
    [
     0.5,
     1
    ],
    [
     1,
     2
    ],
    [
     2,
     2
    ]
   ],
   "anch": [
    [
     150,
     420
    ],
    [
     398,
     372
    ],
    [
     552,
     280
    ],
    [
     556,
     400
    ]
   ],
   "ph": [
    "profaza",
    "profaza",
    "metafaza",
    "metafaza"
   ],
   "ph0": "profază → metafază",
   "lab": [
    [
     [
      500,
      800
     ],
     "<i>placa ecuatorială</i> (la mijloc)",
     [
      2,
      3
     ]
    ],
    [
     [
      500,
      110
     ],
     "centriolii pleacă spre poli",
     [
      0
     ]
    ]
   ]
  },
  "beatDur": 7,
  "kick": "B · Ciclul celular și mitoza",
  "title": "Profaza pregătește fusul; metafaza aliniază cromozomii",
  "points": [
   {
    "h": "Profaza: aparatul mitotic",
    "d": [
     "!!dispar nucleolii!!; centriolii pleacă la poli, între ei **filamentele centriolo-centriolare**"
    ]
   },
   {
    "h": "Profaza: cromozomii",
    "d": [
     "sunt **bicromatidici**, se condensează",
     "membrana nucleară se dizolvă → !!mixoplasma!!"
    ]
   },
   {
    "h": "Metafaza: placa ecuatorială",
    "d": [
     "cromozomii !!maxim condensați!!, prinși prin kinetocor de filamentele **centriolo-centromerice**",
     "= etapa de elecție pentru studiul cromozomilor"
    ]
   },
   {
    "h": "Metafaza: orientarea",
    "d": [
     "centromerul spre interior, brațele spre exterior"
    ]
   }
  ],
  "warn": "În profază, între centrioli sunt filamente centriolo-centriolare; „centriolo-centromerice” apar abia în metafază."
 },
 {
  "scene": "mitosis",
  "anim": true,
  "spec": "Punctul 1: fiecare cromozom de pe placă se desface în două cromatide. Punctul 2: cromatidele (centromerul în față, brațele în urmă) merg simetric, cu aceeași viteză, spre polul stâng și spre cel drept; polii se depărtează ușor. Punctul 3: cromatidele se strâng la poli și se șterg în cromatină; apar doi nuclei, fiecare cu nucleol; fusul dispare. Punctul 4: celula se strangulează la mijloc și rezultă două celule.",
  "sceneOpts": {
   "stg": [
    [
     2,
     2.45
    ],
    [
     2.45,
     3
    ],
    [
     3,
     3.6
    ],
    [
     3.6,
     4
    ]
   ],
   "anch": [
    [
     500,
     345
    ],
    [
     300,
     300
    ],
    [
     318,
     380
    ],
    [
     500,
     730
    ]
   ],
   "ph": [
    "anafaza",
    "anafaza",
    "telofaza",
    "telofaza"
   ],
   "ph0": "anafază → telofază",
   "lab": [
    [
     [
      500,
      800
     ],
     "cromozomi <i>monocromatidici</i>, spre poli",
     [
      0,
      1
     ]
    ],
    [
     [
      500,
      800
     ],
     "<i>citokineza</i>: citoplasma se strangulează",
     [
      3
     ]
    ]
   ]
  },
  "beatDur": 7,
  "kick": "B · Ciclul celular și mitoza",
  "title": "Anafaza desparte cromatidele; telofaza face doi nuclei",
  "points": [
   {
    "h": "Anafaza",
    "d": [
     "centromerul se scindează !!longitudinal!! → cromozomi **monocromatidici**"
    ]
   },
   {
    "h": "Migrarea",
    "d": [
     "spre poli, **cu viteză egală**"
    ]
   },
   {
    "h": "Telofaza",
    "d": [
     "cromozomii ajung la poli și se despiralizează; apar nucleolii și membrana nucleară; !!dispare aparatul mitotic (fusul)!!"
    ]
   },
   {
    "h": "Separarea celulelor",
    "d": [
     "**citokineza** (strangularea citoplasmei) + citodiereza",
     "fiecare celulă: !!2n monocromatidici!!"
    ]
   }
  ],
  "warn": "Anafaza nu e ultima etapă și nici etapa de elecție. Telofaza mitozei dă celule 2n monocromatidici, nu haploide (telofaza I dă n bicromatidici, telofaza II n monocromatidici)."
 },
 {
  "scene": "mitErr1",
  "anim": true,
  "spec": "Stânga: din metafază, cromozomul lung roz rămâne bicromatidic și merge întreg la polul stâng, restul se despart normal → celula stângă are 5 cromatide (2n + 1), dreapta 3 (2n − 1). Dreapta: o cromatidă albastră rămâne la mijloc, apoi ajunge în citoplasma celulei drepte, încercuită ca micronucleu → celula dreaptă 2n − 1, stânga 2n. Jos: celule colorate diferit (mozaicism) și celulă cu micronucleu (static).",
  "beatDur": 8,
  "kick": "B · Erorile mitozei",
  "title": "Nondisjuncția și întârzierea anafazică dau mozaicism",
  "points": [
   {
    "h": "Nondisjuncția cromatidiană",
    "d": [
     "cromatidele !!nu se separă la centromer!! și merg împreună la un pol"
    ]
   },
   {
    "h": "Rezultatul",
    "d": [
     "o celulă **2n + 1 (trisomie)**, cealaltă **2n − 1 (monosomie)**",
     "după zigot: !!aneuploidii în mozaic!!"
    ]
   },
   {
    "h": "Întârzierea anafazică",
    "d": [
     "un cromozom rămâne în urmă, în citoplasmă, ca **micronucleu**"
    ]
   },
   {
    "h": "Rezultatul",
    "d": [
     "o linie !!2n − 1!! lângă o linie normală **2n** (mozaicism); nu dă 2n + 1",
     "testul micronucleilor arată efectul mutagenilor (radiații)"
    ]
   }
  ]
 },
 {
  "scene": "mitErr2",
  "anim": true,
  "spec": "Sus-stânga (static): clivare normală, longitudinală → două cromatide, fiecare p + q. Sus-dreapta (animat la punctul 1): cromozomul se rupe pe orizontală la centromer; cele două brațe p pleacă în sus și se deschid într-un cromozom drept, i(p); cele două brațe q pleacă în jos și devin i(q). Jos (static): celulă cu 3 poli și cromozomi trași în 3 direcții; celulă 2n → celulă 4n, fără citokineză.",
  "beatDur": 7,
  "kick": "B · Erorile mitozei",
  "title": "Clivarea transversală, mitoza multipolară, endomitoza",
  "points": [
   {
    "h": "Clivarea transversală a centromerului",
    "d": [
     "se separă brațele p de q → !!izocromozomi i(p), i(q)!!, perfect metacentrici"
    ]
   },
   {
    "h": "Consecința",
    "d": [
     "trisomie, respectiv monosomie **parțială**"
    ]
   },
   {
    "h": "Mitoza multipolară",
    "d": [
     "centrozomul se divide multiplu → cromozomii se împart **inegal**"
    ]
   },
   {
    "h": "Endomitoza",
    "d": [
     "replicare fără citokineză → celulă !!4n!!; poate fi fiziologică (regenerare)"
    ]
   }
  ],
  "warn": "Clivarea LONGITUDINALĂ e anafaza normală, nu eroare. Erorile mitozei: nondisjuncția cromatidiană, întârzierea anafazică, clivarea transversală, mitoza multipolară, endomitoza. Mitoza multipolară e ea însăși o eroare, nu o consecință a erorilor din anafază. Citokineza care lipsește = endomitoza."
 },
 {
  "scene": "prophI",
  "anim": true,
  "spec": "O pereche de omologi (roz = matern, albastru = patern) în nucleu. Leptoten: două fire subțiri, ondulate, prinse sus de membrană. Zigoten: firele se apropie și între ele apar treptele galbene ale complexului sinaptonemal; în dreapta apare vezicula sexuală (X deasupra, Y dedesubt, cap la cap). Pahiten: se scurtează, se îngroașă, se văd 4 cromatide, iar cele două cromatide interne se încrucișează sub mijloc și trec de partea cealaltă. Diploten: omologii se depărtează, dar rămân lipiți în X la chiasmă. Diakineză: chiasma alunecă spre capătul de jos, cromozomii se scurtează.",
  "beatDur": 8,
  "kick": "C · Meioza",
  "title": "Profaza I: omologii se împerechează și fac crossing-over",
  "points": [
   {
    "h": "Leptoten",
    "d": [
     "filamente subțiri, prinse prin telomer de membrana nucleară"
    ]
   },
   {
    "h": "Zigoten",
    "d": [
     "omologii se aliniază: !!complexul sinaptonemal!! → bivalenți (tetrade); X și Y: vezicula sexuală"
    ]
   },
   {
    "h": "Pahiten",
    "d": [
     "!!crossing-over!!: schimb reciproc de secvențe egale între o cromatidă maternă și una paternă"
    ]
   },
   {
    "h": "Diploten",
    "d": [
     "omologii rămân prinși la **chiasme**"
    ]
   },
   {
    "h": "Diakineză",
    "d": [
     "terminalizarea chiasmelor"
    ]
   }
  ]
 },
 {
  "scene": "meiosis",
  "anim": true,
  "spec": "Sus: celula în meioza I, cu 2 bivalenți (o pereche lungă și una scurtă; roz = matern, albastru = patern; la perechea lungă, vârfurile unei cromatide sunt schimbate, după crossing-over). Punctul 1: bivalenții se așază pe placa din mijloc. Punctul 2: omologii întregi (bicromatidici) pleacă spre poli opuși; perechea lungă și cea scurtă sunt orientate invers una față de alta. Punctul 3: dedesubt apar două celule, fiecare cu un cromozom lung și unul scurt, legate printr-o punte. Punctul 4: nucleii lor încep să dispară, fără replicare.",
  "sceneOpts": {
   "stg": [
    [
     0,
     1
    ],
    [
     1,
     2
    ],
    [
     2,
     3
    ],
    [
     3,
     3.5
    ]
   ],
   "anch": [
    [
     500,
     52
    ],
    [
     300,
     110
    ],
    [
     86,
     400
    ],
    [
     500,
     540
    ]
   ],
   "ph": [
    "metafaza I",
    "anafaza I",
    "telofaza I",
    "fără interfază"
   ],
   "ph0": "meioza I",
   "lab": [
    [
     [
      500,
      420
     ],
     "<i>diadă</i>: punte citoplasmatică",
     [
      2,
      3
     ]
    ]
   ]
  },
  "beatDur": 8,
  "kick": "C · Meioza",
  "title": "Meioza I separă omologii; meioza II separă cromatidele",
  "points": [
   {
    "h": "Metafaza I",
    "d": [
     "perechile de omologi în placa metafazică"
    ]
   },
   {
    "h": "Anafaza I",
    "d": [
     "se separă !!omologii, bicromatidici!!, aleatoriu → 2²³ combinații de gameți"
    ]
   },
   {
    "h": "Telofaza I = etapa reducțională",
    "d": [
     "două celule cu !!n cromozomi bicromatidici!!, legate într-o diadă"
    ]
   },
   {
    "h": "Meioza II = etapa ecvațională",
    "d": [
     "fără interfază; ca o mitoză pornită de la n bicromatidici",
     "profaza și metafaza II: **n bicromatidici**; la final: !!4 gameți n monocromatidici!!"
    ]
   }
  ],
  "warn": "În profaza și metafaza etapei ecvaționale (meioza II) cromozomii sunt n bicromatidici: nici 2n bicromatidici, nici 2n monocromatidici."
 },
 {
  "scene": "meiErr",
  "anim": true,
  "spec": "Punctul 1 (static, apare rezultatul): doi omologi decalați schimbă inegal → ABCCD (duplicație) și ABD (deleție). Punctul 2: în anafaza I, perechea lungă pleacă întreagă în celula stângă → jos, cei doi gameți din stânga au n + 1, cei doi din dreapta n − 1. Punctul 3: meioza I e normală, dar în celula stângă cromozomul lung nu-și desparte cromatidele în anafaza II → gameții, de la stânga: n + 1, n − 1, n, n. Punctul 4: un cromozom lung rămâne la mijloc în anafaza I și dispare → cei doi gameți din dreapta au n − 1.",
  "beatDur": 9,
  "kick": "C · Erorile meiozei",
  "title": "Crossing-over inegal și nondisjuncție: gameți n + 1 sau n − 1",
  "points": [
   {
    "h": "Crossing-over inegal",
    "d": [
     "omologi aliniați greșit → !!deleții și duplicații!!",
     "e eroare **specifică meiozei** (crossing-over-ul normal dă variabilitatea)"
    ]
   },
   {
    "h": "Nondisjuncția cromozomială",
    "d": [
     "în !!meioza I!!: omologii nu se separă → gameți **n + 1 (diplosomie)** și **n − 1 (nulisomie)**"
    ]
   },
   {
    "h": "Nondisjuncția cromatidiană",
    "d": [
     "în meioza II: cromatidele nu se separă → tot n + 1 / n − 1"
    ]
   },
   {
    "h": "Întârzierea anafazică",
    "d": [
     "în anafaza I sau II → gameți nulisomici"
    ]
   }
  ],
  "xtra": "Un gamet n + 1 fecundat de unul normal dă un zigot cu trisomie în toate celulele (omogenă); eroarea din mitoza zigotului dă mozaic.",
  "warn": "„Deleții și duplicații prin crossing-over inegal” nu sunt erori ale mitozei. Endomitoza și „întârzierea în interfază” nu sunt specifice meiozei."
 },
 {
  "scene": "gameto",
  "anim": false,
  "spec": "Static: stânga, linia masculină (2n → 4 spermatide → 2 gino roz + 2 andro albaștri; bară continuă de la pubertate); dreapta, linia feminină (2n → un ovul mare + 3 globuli polari; bară întreruptă, din viața intrauterină până la menopauză).",
  "kick": "C · Gametogeneza",
  "title": "Gametogeneza masculină e continuă, cea feminină discontinuă",
  "points": [
   {
    "h": "Masculină: când",
    "d": [
     "de la **pubertate**, continuă până la vârste înaintate"
    ]
   },
   {
    "h": "Masculină: ce rezultă",
    "d": [
     "4 spermatide → 2 de **23,Y** + 2 de **23,X**",
     "risc !!genic!! (erori de copiere)"
    ]
   },
   {
    "h": "Feminină: când",
    "d": [
     "începe în **viața intrauterină**, discontinuă până la menopauză"
    ]
   },
   {
    "h": "Feminină: ce rezultă",
    "d": [
     "un ovul + 3 globuli polari, toți 23,X",
     "risc !!cromozomial!! (erori de distribuție)"
    ]
   }
  ]
 },
 {
  "scene": "fert",
  "anim": true,
  "spec": "Spermatozoidul vine din dreapta-sus și ajunge la ovul (cerc mare, contur roz); în ovul apare pronucleul patern (n, albastru) lângă cel matern (n, roz); cei doi se apropie și se unesc în centru într-un nucleu „2n = 46”. Mitocondriile portocalii sunt doar în ovul. Raportul sexelor (dreapta-sus) și tabelul cu sexul genetic (jos) sunt statice.",
  "beatDur": 8,
  "kick": "C · Fecundarea",
  "title": "Fecundarea reface 2n; anomaliile ei dau triploidii și mole",
  "points": [
   {
    "h": "Definiția",
    "d": [
     "doi gameți n → !!zigot 2n!!: 46,XX sau 46,XY"
    ]
   },
   {
    "h": "Recombinarea genomică",
    "d": [
     "combinație nouă de gene = individualitatea genetică"
    ]
   },
   {
    "h": "Sexul genetic",
    "d": [
     "îl dă spermatozoidul: 23,X sau 23,Y"
    ]
   },
   {
    "h": "Raportul sexelor",
    "d": [
     "la naștere nu e 1:1: mai mulți băieți; 46,XY se pierd mai ușor"
    ]
   },
   {
    "h": "ADN-ul mitocondrial și anomaliile",
    "d": [
     "ADN mitocondrial: !!numai matern!!",
     "dispermie / gameți diploizi → **3n**; diandrie → molă parțială; izodisomie paternă → molă completă, maternă → teratom ovarian; fecundare dublă → gemeni dizigoți sau himeră"
    ]
   }
  ]
 },
 {
  "scene": "cytoMap",
  "anim": false,
  "spec": "Static: aceeași scenă ca baza 2: citogenetica clasică (metoda directă, metoda indirectă) și citogenetica moleculară.",
  "kick": "D · Tehnicile de citogenetică",
  "title": "Preparatele se obțin direct (fără culturi) sau indirect (din culturi)",
  "points": [
   {
    "h": "Ce face citogenetica",
    "d": [
     "analizează !!numărul, mărimea și forma!! cromozomilor; vede anomalii **vizibile microscopic**"
    ]
   },
   {
    "h": "Metoda directă",
    "d": [
     "!!fără culturi!!: celule cu mitoze multe (**măduvă osoasă, tumori**); rezultat rapid"
    ]
   },
   {
    "h": "Metoda indirectă",
    "d": [
     "!!pe culturi!!: scurtă durată (sânge periferic, limfocite pe heparină) sau lungă durată (lichid amniotic, vilozități coriale)"
    ]
   },
   {
    "h": "Clasică vs. moleculară",
    "d": [
     "clasică: peste **5 Mb**; moleculară (FISH, CGH): sub 5 Mb, microdeleții / microduplicații"
    ]
   }
  ],
  "warn": "Metodele „bazate pe hibridizarea ADN-ului” sau „pe PCR” **nu** obțin preparate cromozomiale."
 },
 {
  "scene": "prep",
  "anim": true,
  "spec": "Ca la baza 1: cele 5 pastile sus; 1 fusul dispare și cromozomii rămân la mijloc, 2 celula se umflă și cromozomii se depărtează, 3 celula devine gri cu pastila „3 alcool : 1 acid acetic”, 4 picătura cade pe lamă și se întinde, 5 cromozomii de pe lamă devin violet.",
  "beatDur": 7,
  "kick": "D · Tehnicile de citogenetică",
  "title": "Preparatul: colchicinizare, hipotonizare, fixare, etalare, colorare",
  "points": [
   {
    "h": "Colchicinizarea (prima etapă)",
    "d": [
     "cu **inhibitori mitotici** (statmokinetice): colchicină, colcemid",
     "!!împiedică formarea fusului și blochează mitozele în metafază!!; acționează **maxim 2 ore** (1–2 ore la 37 °C), apoi se îndepărtează prin centrifugare"
    ]
   },
   {
    "h": "Hipotonizarea",
    "d": [
     "soluție hipotonă de **KCl**: celula se umflă, !!cromozomii se dispersează!!"
    ]
   },
   {
    "h": "Fixarea",
    "d": [
     "!!3 alcool absolut (etilic) : 1 acid acetic glacial!!, proaspăt; omoară celula, păstrează componentele",
     "**la rece** (frigider), 20–30 min, repetată de 2–3 ori"
    ]
   },
   {
    "h": "Etalarea",
    "d": [
     "picături pe lame, uscare la aer"
    ]
   },
   {
    "h": "Colorarea (ultima)",
    "d": [
     "Giemsa: uniformă (generația I) sau prin bandare (generația a II-a)"
    ]
   }
  ],
  "warn": "Fixarea nu dispersează cromozomii (asta face hipotonizarea) și nu are treabă cu fusul (colchicina împiedică formarea lui); se face la rece, nu e prima etapă. Colchicinizarea nu e ultima etapă, nu stabilizează membrana nucleară și nu stimulează sinteza de ADN."
 },
 {
  "scene": "gband",
  "anim": false,
  "spec": "Static: pastilele „tripsină + Giemsa”, perechea de omologi cu benzi G+ și G−, caseta cu numărul de metafaze, caseta generația I vs. a II-a.",
  "kick": "D · Tehnicile de citogenetică",
  "title": "Bandarea G: tripsină + Giemsa → benzi G+ și G−",
  "points": [
   {
    "h": "Metoda",
    "d": [
     "!!tripsină!! (enzimă proteolitică), apoi Giemsa; cel mai folosit marcaj"
    ]
   },
   {
    "h": "Rezultatul",
    "d": [
     "benzi alternante intens (**G+**) și slab (**G−**) colorate, specifice fiecărui cromozom"
    ]
   },
   {
    "h": "Câte metafaze",
    "d": [
     "16–20 fără anomalii; **minimum 28** la suspiciune de mozaic"
    ]
   },
   {
    "h": "Uniform vs. bandat",
    "d": [
     "!!colorația simplă Giemsa e uniformă, fără benzi!!; benzile apar doar după tratament (enzimă)"
    ]
   }
  ],
  "why": "Generațiile de tehnici: I (1956) colorare uniformă, pentru aneuploidii, mozaicuri, situsuri fragile; II (1970) bandare, 300–400 de benzi; III (1977) înaltă rezoluție, din prometafază / profază, 550–850 de benzi; IV (1991) citogenetica moleculară, FISH. Alte marcaje: Q (quinacrină, UV), R, C (centromere), NOR (nitrat de argint).",
  "xtra": "În mini g16 (6.12), Theo: dintre marcaje se învață doar bandarea G (FISH și CGH rămân, au fost la test). Metafaze la mozaic: caietul zice minimum 28, cartea 30; dai 28 (tehnicile se învață din caiet).",
  "warn": "Benzile le dă bandarea G. FISH nu face benzi, iar „bandarea Y” nu există."
 },
 {
  "scene": "fish",
  "anim": true,
  "spec": "Ca la baza 4: sonda verde coboară și se lipește de țintă (punct verde luminos pe fiecare cromatidă); lista celor 4 sonde; doi nuclei interfazici cu 2, respectiv 3 semnale.",
  "beatDur": 7,
  "kick": "D · Citogenetica moleculară",
  "title": "FISH: o sondă fluorescentă caută o singură regiune",
  "points": [
   {
    "h": "Principiul",
    "d": [
     "o **sondă de ADN marcată fluorescent** se hibridizează cu secvența țintă a pacientului",
     "pe cromozomi metafazici !!și pe nuclei interfazici!!; analiză țintită, nu tot genomul"
    ]
   },
   {
    "h": "Sondele",
    "d": [
     "!!locus-specifice, centromerice (alfoide), subtelomerice, specifice unui cromozom!!"
    ]
   },
   {
    "h": "Postnatal",
    "d": [
     "microdeleții / microduplicații, anomalii complexe, cromozomi marker, **mozaicism**, sexul genetic"
    ]
   },
   {
    "h": "Prenatal",
    "d": [
     "identifică **rapid aneuploidiile** și sexul genetic"
    ]
   }
  ],
  "warn": "Nu există sonde „metafazice” sau „anafazice”. FISH nu e „doar în metafază”, nu e „marcaj G” și nu folosește două tipuri de ADN (aia e CGH)."
 },
 {
  "scene": "cgh",
  "anim": false,
  "spec": "Static: ca la baza 5: cele două probe (pacient roz, control albastru), profilul cu deleție și duplicație, lama array CGH, SNP array cu alelele A și B.",
  "kick": "D · Citogenetica moleculară",
  "title": "CGH: ADN-ul pacientului comparat cu un ADN normal, pe tot genomul",
  "points": [
   {
    "h": "Principiul",
    "d": [
     "hibridizarea a !!2 probe de ADN marcate fluorescent!!: pacientul + controlul (normal)"
    ]
   },
   {
    "h": "Ce vede",
    "d": [
     "tot genomul, anomalii **cantitative**: !!CNV, microdeleții, microduplicații!!"
    ]
   },
   {
    "h": "Array CGH",
    "d": [
     "lame cu mii de sonde; rezoluție **5–10 kb**, mai puțin ADN"
    ]
   },
   {
    "h": "SNP array",
    "d": [
     "sonde pentru cele două alele ale fiecărui SNP: permite și **genotiparea**"
    ]
   }
  ],
  "warn": "La V1, „identifică mutații genice” și „identifică translocații” au fost false (CGH vede doar ce e în plus sau în minus); nici „analiza secvenței ADN” nu e CGH.",
  "xtra": "Cartea mai spune că SKY și CGH pot identifica rearanjări cromozomiale complexe; caietul dă doar anomaliile cantitative. Dacă apare „rearanjări complexe”, e varianta din carte."
 },
 {
  "scene": "kflow",
  "anim": false,
  "spec": "Static: patru casete: metafaza captată (celulă cu cromozomi răsfirați), cariograma (perechi aranjate descrescător), idiograma (3 cromozomi schematici cu benzi negre), formula cariotipului (46,XX, 46,XY, 47,XY,+21 cu roșu).",
  "kick": "E · Cariotipul normal",
  "title": "Cariograma, idiograma și cariotipul",
  "points": [
   {
    "h": "Metafaza",
    "d": [
     "metafazele bune sunt fotografiate (azi asistat de calculator)"
    ]
   },
   {
    "h": "Cariograma",
    "d": [
     "cromozomii unei metafaze, **în perechi, descrescător, în 7 grupe (A–G)**"
    ]
   },
   {
    "h": "Idiograma",
    "d": [
     "schema benzilor tuturor cromozomilor speciei, cu care compari"
    ]
   },
   {
    "h": "Cariotipul",
    "d": [
     "formula: !!46,XX / 46,XY!!; ex. 47,XY,+21"
    ]
   }
  ]
 },
 {
  "scene": "groups",
  "anim": false,
  "spec": "Static: cele 7 grupe; se aprind A, apoi B, apoi C (de două ori).",
  "sceneOpts": {
   "map": [
    [
     "A"
    ],
    [
     "B"
    ],
    [
     "C"
    ],
    [
     "C"
    ]
   ]
  },
  "kick": "E · Cariotipul normal",
  "title": "Grupele A, B, C: cromozomii mari și mijlocii",
  "points": [
   {
    "h": "Grupa A (1–3), mari",
    "d": [
     "**1 metacentric** (cel mai mare, poate avea constricție secundară interstițială pe q), **2 submetacentric**, **3 metacentric**"
    ]
   },
   {
    "h": "Grupa B (4–5), mari",
    "d": [
     "!!submetacentrici!!"
    ]
   },
   {
    "h": "Grupa C (6–12 + X), mijlocii",
    "d": [
     "!!submetacentrici!!; 9 poate avea constricție secundară **interstițială**"
    ]
   },
   {
    "h": "X stă în grupa C",
    "d": [
     "lungimea lui X e între cea a lui 7 și 8",
     "grupa C: !!16 cromozomi la femeie, 15 la bărbat!!"
    ]
   }
  ],
  "warn": "Capcane văzute: grupa C = „perechile 7–12” (e 6–12), „9 cu constricție terminală” (e interstițială), grupa A „mică” sau „2 și 3 submetacentrici”; 4 e în B, 16 e în E."
 },
 {
  "scene": "groups",
  "anim": false,
  "spec": "Static: cele 7 grupe; se aprind pe rând D, E, F, G.",
  "sceneOpts": {
   "map": [
    [
     "D"
    ],
    [
     "E"
    ],
    [
     "F"
    ],
    [
     "G"
    ]
   ]
  },
  "kick": "E · Cariotipul normal",
  "title": "Grupele D–G: acrocentricii au sateliți, Y nu",
  "points": [
   {
    "h": "Grupa D (13–15)",
    "d": [
     "mijlocii, !!acrocentrici, cu sateliți!!"
    ]
   },
   {
    "h": "Grupa E (16–18)",
    "d": [
     "**16 metacentric** mijlociu (constricție interstițială); 17, 18 mici submetacentrici"
    ]
   },
   {
    "h": "Grupa F (19–20)",
    "d": [
     "mici, !!metacentrici!!"
    ]
   },
   {
    "h": "Grupa G (21, 22, Y)",
    "d": [
     "mici acrocentrici; 21, 22 cu sateliți, !!Y fără sateliți!!",
     "4 cromozomi la femeie, 5 la bărbat"
    ]
   }
  ]
 },
 {
  "scene": "lists",
  "anim": false,
  "spec": "Static: două coloane cu cele 11 indicații ale studiului cromozomial din carte; se aprind cele ale punctului.",
  "sceneOpts": {
   "cols": [
    [
     "Indicații (1–6)",
     [
      "sindroame plurimalformative (≥ 3 malformații); și la diagnostic cert, ca să afli tipul anomaliei",
      "retard mental moderat / sever, de cauză necunoscută",
      "comportament deviant, agresiv, fără cauză",
      "stări de intersexualitate",
      "tulburări de diferențiere sexuală",
      "sterilitate primară de cuplu / spermogramă anormală"
     ]
    ],
    [
     "Indicații (7–11)",
     [
      "avorturi spontane repetate, copii născuți morți; și la produșii de avort",
      "ambii părinți ai unui copil cu anomalie structurală neechilibrată",
      "unele cancere, hemopatii maligne (Ph1 în leucemia mieloidă cronică)",
      "expuneri profesionale la radiații / chimice",
      "diagnostic prenatal la cuplurile cu risc"
     ]
    ]
   ],
   "map": [
    [
     0,
     [
      0,
      1,
      2
     ]
    ],
    [
     0,
     [
      3,
      4,
      5
     ]
    ],
    [
     1,
     [
      0,
      1
     ]
    ],
    [
     1,
     [
      2,
      3,
      4
     ]
    ]
   ]
  },
  "kick": "E · Cariotipul normal",
  "title": "Când se face cariotipul și când nu",
  "points": [
   {
    "h": "Malformații, retard",
    "d": [
     "sindroame plurimalformative (≥ 3 malformații), !!chiar cu diagnostic clinic cert!! (afli tipul anomaliei)",
     "retard mental de cauză necunoscută, comportament deviant"
    ]
   },
   {
    "h": "Sexul",
    "d": [
     "!!ambiguitate sexuală, intersexualitate, tulburări de diferențiere sexuală!!, sterilitate"
    ]
   },
   {
    "h": "Avorturi și părinți",
    "d": [
     "!!avorturi spontane repetate!!, copii născuți morți: și la cuplu, și la produșii de avort / nou-născuții decedați",
     "ambii părinți ai unui copil cu anomalie structurală neechilibrată"
    ]
   },
   {
    "h": "Cancer, expuneri, prenatal",
    "d": [
     "hemopatii maligne, unele cancere (diagnostic, prognostic, **monitorizarea tratamentului**); expuneri la radiații",
     "prenatal: vârsta maternă, **NIPS / NIPT crescut**, semne ecografice, screening biochimic modificat"
    ]
   }
  ],
  "warn": "Nu e indicat în afecțiunile monogenice / poligenice (gena nu se vede, trebuie genetică moleculară) și în malformațiile unice multifactoriale, chiar grave (de cord, ale membrelor)."
 },
 {
  "scene": "recap",
  "anim": false,
  "spec": "Static: desenul de pe copertă, fără badge-uri.",
  "kick": "Capcane · LP 1",
  "title": "Perechile care se confundă la LP 1",
  "table": {
   "head": [
    "Întrebarea",
    "Adevărat",
    "Fals (variante văzute)"
   ],
   "rows": [
    [
     "Obligatorii / facultative",
     "obligatorii: cromatide, constricție primară, centromer, brațe, !!telomere!!",
     "sateliții, constricțiile secundare, situsurile fragile sunt facultative"
    ],
    [
     "Telomerele",
     "TTAGGG (hexa-); previn unirea capetelor; pierdere → inelar",
     "„TTAGG”, „facultative”, „asigură unirea capetelor”"
    ],
    [
     "Mono / bicromatidici",
     "G1 și telofaza mitozei: 2n mono; S final și G2: !!2n bi!!; meioza II: n bi → n mono",
     "profaza / metafaza II nu sunt 2n"
    ],
    [
     "Interfaza",
     "G1 = ARN și proteine; S = replicare (mono → bi); G2 = pregătirea diviziunii",
     "G1 și G2 inversate; interfaza nu „cuprinde mitoza”"
    ],
    [
     "Erorile mitozei",
     "nondisjuncție cromatidiană, întârziere anafazică, !!clivare transversală!!, multipolară, endomitoză",
     "„clivarea longitudinală” = anafaza normală"
    ],
    [
     "Întârzierea anafazică",
     "mitoză: linie 2n − 1 + linie 2n (mozaic) = monosomie; meioză: gameți nulisomici",
     "nu dă 2n + 1"
    ],
    [
     "Specific meiozei",
     "crossing-over (inegal → deleții / duplicații), nondisjuncția cromozomială",
     "endomitoza, „întârzierea în interfază”"
    ]
   ]
  }
 },
 {
  "scene": "recap2",
  "anim": false,
  "spec": "Static: desenul de pe copertă, fără badge-uri.",
  "kick": "Capcane · LP 2",
  "title": "Perechile care se confundă la LP 2",
  "table": {
   "head": [
    "Întrebarea",
    "Adevărat",
    "Fals (variante văzute)"
   ],
   "rows": [
    [
     "Colchicinizarea",
     "inhibitori mitotici; !!blochează mitoza în metafază!! (fără fus); 1–2 ore",
     "„ultima etapă”, „stabilizează membrana”, „stimulează sinteza de ADN”"
    ],
    [
     "Fixarea",
     "3 alcool : 1 acid acetic glacial, la rece",
     "„dispersează cromozomii”, „distruge fusul”, „prima etapă”"
    ],
    [
     "Metodele",
     "directe (fără culturi) și indirecte (culturi)",
     "hibridizare, PCR"
    ],
    [
     "Benzile",
     "bandarea G (tripsină + Giemsa)",
     "FISH, „bandarea Y”, Giemsa simplă"
    ],
    [
     "FISH",
     "sonde de locus, centromerice, subtelomerice, de cromozom; și pe nuclei interfazici",
     "sonde „metafazice / anafazice”; „doar metafază”"
    ],
    [
     "CGH",
     "!!2 probe!!; microdeleții / microduplicații, CNV",
     "mutații genice, translocații"
    ],
    [
     "Grupele",
     "C = 6–12 + X (16 ♀ / 15 ♂); D = 13–15; 19 metacentric",
     "4 în C, 16 în C, 7–12"
    ],
    [
     "Indicațiile",
     "ambiguitate sexuală, avorturi repetate, NIPS crescut, hemopatii",
     "monogenice / poligenice, malformații unice"
    ]
   ]
  }
 },
 {
  "scene": "recap",
  "anim": false,
  "spec": "Static: desenul de pe copertă, fără badge-uri.",
  "kick": "Recapitulare",
  "title": "LP 1 și LP 2 pe o pagină",
  "table": {
   "head": [
    "Tema",
    "Ce reții"
   ],
   "rows": [
    [
     "Cromozomul",
     "ADN + proteine; cromatide, centromer (2 kinetocori), brațe p / q, !!telomere (TTAGGG)!!"
    ],
    [
     "Numărul și tipurile",
     "2n = 46 somatic, n = 23 gameți; meta- (1–1,7), submeta- (1,7–3), acrocentric (> 3)"
    ],
    [
     "Ciclul celular",
     "G1 → S (replicarea) → G2 → mitoză / meioză"
    ],
    [
     "Mitoza",
     "profază (nucleolii dispar), metafază (elecție), anafază (clivare longitudinală), telofază"
    ],
    [
     "Erorile",
     "nondisjuncție, întârziere anafazică, clivare transversală → mozaic; meioza → n + 1 / n − 1"
    ],
    [
     "Preparatul",
     "colchicinizare → hipotonizare (KCl) → fixare (3:1, rece) → etalare → Giemsa"
    ],
    [
     "FISH / CGH",
     "FISH: o sondă, metafaze + interfază; CGH: 2 probe, tot genomul, cantitativ"
    ],
    [
     "Cariotipul",
     "!!46,XX / 46,XY!!; 7 grupe; X în C, Y în G; nu pentru boli monogenice"
    ]
   ]
  }
 }
];
