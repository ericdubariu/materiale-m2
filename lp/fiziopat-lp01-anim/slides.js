// Conținutul Fiziopatologie LP 1 (Modulul 2): miastenia gravis și distrofia musculară Duchenne, pe niveluri.
// Sursa: prezentarea oficială de LP a disciplinei (35 de slide-uri) și cele două cazuri clinice ale LP-ului.
// Stațiile: lista de subiecte pentru examenul practic nu e publicată; subiectele sunt formulate după forma listei de la Modulul 1
// (definiție și forme · mecanism · diagnostic pozitiv și diferențial), iar noțiunile vin din slide-urile LP-ului. Totul e marcat „presupus”.
// Forma: tools/GHID_motor_nivele.md.

export const GLOS = [
  ['LP', 'lucrarea practică'], ['MG', 'miastenia gravis'], ['ACh', 'acetilcolina'], ['AChR', 'receptorul nicotinic pentru acetilcolină'], ['AChE', 'acetilcolinesteraza'],
  ['MuSK', 'tirozin-kinaza specifică mușchiului (EN: muscle-specific kinase)'], ['LRP4', 'proteina 4 înrudită cu receptorul lipoproteinelor cu densitate joasă (EN: low-density lipoprotein receptor-related protein 4)'],
  ['PPT', 'potențialul de placă terminală'], ['MAC', 'complexul de atac membranar (EN: membrane attack complex)'], ['IgG', 'imunoglobulina G'], ['IgG1', 'subclasa 1 a imunoglobulinei G'], ['IgG3', 'subclasa 3 a imunoglobulinei G'], ['IgG4', 'subclasa 4 a imunoglobulinei G'],
  ['IgIV', 'imunoglobuline intravenoase'], ['LT', 'limfocitul T'], ['LB', 'limfocitul B'], ['LT h', 'limfocitul T helper'], ['CD4', 'markerul limfocitelor T helper'], ['CD20', 'marker al limfocitelor B'], ['FcRn', 'receptorul Fc neonatal'], ['RyR', 'receptorul pentru rianodină'],
  ['ROT', 'reflexele osteotendinoase'], ['EMG', 'electromiografia'], ['CT', 'tomografia computerizată'], ['IRM', 'imagistica prin rezonanță magnetică'], ['RMN', 'rezonanța magnetică nucleară'], ['CVF', 'capacitatea vitală forțată'],
  ['TSH', 'hormonul de stimulare tiroidiană'], ['ATI', 'anestezie și terapie intensivă'], ['SNARE', 'proteinele care fuzionează vezicula cu membrana presinaptică'], ['Hz', 'herți (stimuli pe secundă)'], ['mV', 'milivolți'], ['ms', 'milisecunde'], ['SpO₂', 'saturația în oxigen'],
  ['DMD', 'distrofia musculară Duchenne; și numele genei'], ['DAPC', 'complexul de proteine asociate distrofinei (EN: dystrophin-associated protein complex)'], ['DAGC', 'același complex, altă denumire (EN: dystrophin-associated glycoprotein complex)'],
  ['CK', 'creatinkinaza'], ['ROS', 'specii reactive de oxigen (EN: reactive oxygen species)'], ['ATP', 'adenozintrifosfatul'], ['ADN', 'acidul dezoxiribonucleic'], ['SERCA', 'pompa de Ca²⁺ a reticulului sarcoplasmatic'],
  ['M1', 'macrofage proinflamatoare'], ['M2', 'macrofage antiinflamatoare, pro-regenerative'], ['IGF-1', 'factorul de creștere asemănător insulinei 1'], ['TGF-β', 'factorul de creștere transformant beta'], ['FAPs', 'celulele fibro-adipogene progenitoare (EN: fibro-adipogenic progenitors)'],
  ['IHC', 'imunohistochimia'], ['NGS', 'secvențierea de nouă generație (EN: next-generation sequencing)'], ['MLPA', 'tehnică de căutare a delețiilor și duplicațiilor (EN: multiplex ligation-dependent probe amplification)'],
  ['IECA', 'inhibitorii enzimei de conversie a angiotensinei'], ['LGMD', 'distrofiile musculare ale centurilor (EN: limb-girdle muscular dystrophy)'], ['SMA', 'atrofia musculară spinală (EN: spinal muscular atrophy)'], ['SNC', 'sistemul nervos central'],
  ['nNOS', 'sintaza neuronală a oxidului nitric'], ['kDa', 'kilodaltoni'], ['Mb', 'megabaze (milioane de perechi de baze)'], ['CRISPR', 'tehnică de editare a genomului'], ['U/L', 'unități pe litru'],
];
export const TERMS = [
  ['ptoz', 'ptoza', 'căderea pleoapei'], ['diplopi', 'diplopia', 'vederea dublă'], ['disfagi', 'disfagia', 'înghițitul dificil'], ['disfoni', 'disfonia', 'vocea modificată'],
  ['vesperal', 'agravare vesperală', 'mai rău seara'], ['bulbar', 'slăbiciune bulbară', 'a mușchilor vorbirii și ai înghițirii'], ['paraneoplazic', 'paraneoplazic', 'produs de o tumoră, la distanță de ea'],
  ['jitter', 'jitter', 'variația intervalului dintre potențialele a două fibre din aceeași unitate motorie'], ['decrement', 'decrement', 'scăderea răspunsului la stimulări repetate'], ['increment', 'increment', 'creșterea răspunsului la stimulări repetate'],
  ['fasciculați', 'fasciculațiile', 'contracții mici, spontane, ale unor grupuri de fibre musculare'], ['muscarinic', 'semne muscarinice', 'efectele excesului de acetilcolină pe glande, pupilă, bronhii, inimă, intestin'],
  ['disautonomi', 'disautonomia', 'tulburarea sistemului nervos vegetativ'], ['sarcolem', 'sarcolema', 'membrana fibrei musculare'], ['pseudohipertrofi', 'pseudohipertrofia', 'mușchi mărit prin grăsime și fibroză, nu prin fibre musculare'],
  ['Gowers', 'semnul Gowers', 'copilul se ridică de jos sprijinindu-se cu mâinile pe propriile picioare'], ['lordoz', 'lordoza', 'curbura coloanei cu concavitatea spre spate'], ['miogen', 'traseu miogen', 'traseu EMG de boală a mușchiului'],
  ['ortopnee', 'ortopneea', 'respirația grea în poziția culcat'], ['adipogenez', 'adipogeneza', 'formarea de celule grase'], ['cadru de citire', 'cadrul de citire', 'gruparea bazelor câte trei, de la care se citește proteina'],
];

const K = 'Fiziopatologie · LP 1';
const L = (n) => `${K} · Nivelul ${n}`;
const PRES = 'Lista de subiecte pentru examenul practic nu e publicată: subiectul e formulat după forma de la Modulul 1.';
const ST = 'Spune răspunsul cu voce tare (la examen îl scrii)';

/* ================= NIVELUL 1 · Miastenia: ce este, formele, placa motorie ================= */
const n1 = [
  {
    id: 'start', scene: 'cards', sceneOpts: { items: [['Examenul practic', 'pe lista de subiecte a disciplinei'], ['Miastenia gravis', 'boală a joncțiunii neuromusculare', '', 'violet'], ['Distrofia Duchenne', 'boală a fibrei musculare', '', 'roz'], ['La finalul nivelului', 'un subiect spus cu voce tare', '', 'galben']] },
    anim: false, spec: 'Static: patru casete (examenul, cele două boli, subiectul de la finalul nivelului); se aprinde caseta punctului.',
    kick: K + ' · Înainte să începi', title: 'Două boli, aceeași ordine: ce este, mecanismul, diagnosticul', hud: ['regulamentul disciplinei · tematica LP'],
    points: [
      { h: 'Examenul practic', d: ['în format clasic, pe baza !!listei de subiecte!! publicate de disciplină; în prima săptămână de sesiune; eliminatoriu'] },
      { h: 'Miastenia gravis', d: ['boală a joncțiunii neuromusculare: nivelurile 1–3'] },
      { h: 'Distrofia musculară Duchenne', d: ['boală a fibrei musculare: nivelurile 4–6'] },
      { h: 'La finalul fiecărui nivel', d: ['un subiect: definiție și forme, mecanism sau diagnostic pe cazul clinic al LP-ului'] },
    ],
    xtra: 'Lista de subiecte nu e publicată încă. Subiectele de aici sunt formulate după forma de la Modulul 1.',
  },
  {
    id: 'definitie', scene: 'jnm', sceneOpts: { mode: 'def' }, anim: false, spec: 'Static: joncțiunea neuromusculară (buton terminal galben, fantă, membrana postsinaptică roz cu pliuri, receptori verzi), cu anticorpi violet pe receptori; se aprind pe rând joncțiunea, receptorul cu anticorp, mușchiul.',
    kick: L(1) + ' · Definiția', title: 'Miastenia gravis: anticorpi contra membranei postsinaptice', hud: ['LP 1 · Definiție'],
    points: [
      { h: 'Ce este', d: ['boală !!autoimună dobândită!! a joncțiunii neuromusculare: autoanticorpi contra unor proteine ale membranei !!postsinaptice!!'] },
      { h: 'Ținta', d: ['în principal receptorul nicotinic pentru acetilcolină (AChR); mai rar MuSK sau LRP4'] },
      { h: 'Consecința', d: ['transmitere neuromusculară deficitară → slăbiciune a musculaturii striate scheletice, !!fluctuantă!!: accentuată de efort, ameliorată de repaus și de inhibitorii de acetilcolinesterază'] },
      { h: 'Imunologic', d: ['hipersensibilitate de !!tip II!!: anticorpi împotriva unui antigen de pe suprafața celulei'] },
      { h: 'Ce nu este afectat', d: ['sensibilitatea, musculatura netedă și miocardul; ROT sunt păstrate inițial: leziunea e limitată la placa motorie'] },
    ],
  },
  {
    id: 'epidemio', scene: 'cards', sceneOpts: { items: [['≈ 4 / 100.000', 'de două ori mai frecventă la femei'], ['Două vârfuri', 'femei ~30 de ani · bărbați vârstnici'], ['Timusul', 'hiperplazie ≈ 70% (sub 40 de ani) · timom ≈ 10%'], ['Alte boli autoimune', 'tiroidită, poliartrită reumatoidă, lupus, anemie pernicioasă'], ['Declanșează, agravează', 'infecții, operații, stres, sarcină, medicamente'], ['Pot induce boala', 'D-penicilamina, inhibitorii de checkpoint imun']] },
    anim: false, spec: 'Static: șase casete cu cifrele și factorii din LP; se aprinde caseta punctului.',
    kick: L(1) + ' · Cine face boala', title: 'Femei tinere și bărbați vârstnici; timusul e des modificat', hud: ['LP 1 · Epidemiologie și factori declanșatori'],
    points: [
      { h: 'Cât de frecventă', d: ['prevalență ≈ 4/100.000 de locuitori; de două ori mai frecventă la femei'] },
      { h: 'Distribuție bimodală', d: ['un vârf la femei în jurul vârstei de 30 de ani și un al doilea, mai mic, la bărbații vârstnici'] },
      { h: 'Timusul', d: ['!!hiperplazie timică!! la ≈ 70% dintre pacienții sub 40 de ani; !!timom!! la ≈ 10% dintre pacienți'] },
      { h: 'Asocieri', d: ['alte boli autoimune: tiroidita autoimună, poliartrita reumatoidă, lupusul eritematos sistemic, anemia pernicioasă'] },
      { h: 'Ce declanșează sau agravează', d: ['infecții, intervenții chirurgicale, stres emoțional, sarcina și perioada postpartum; medicamentele care reduc factorul de siguranță al transmiterii'] },
      { h: 'Pot induce boala', d: ['D-penicilamina, inhibitorii de checkpoint imun'] },
    ],
  },
  {
    id: 'forme', scene: 'cards', sceneOpts: { badges: false, map: [0, 1, 2, 3, 4, 5], items: [['Debut precoce (< 50 ani)', 'timus: hiperplazie foliculară'], ['Debut tardiv (> 50 ani)', 'timus: atrofic'], ['Asociată timomului', 'timus: timom'], ['Anti-MuSK', 'timus: normal', '', 'violet'], ['Oculară', 'timus: variabil'], ['Seronegativă', 'timus: variabil']] },
    anim: false, spec: 'Static: cele șase forme, câte o casetă cu starea timusului; se aprinde caseta rândului din tabel.',
    kick: L(1) + ' · Formele', title: 'Șase forme clinico-imunologice: anticorpul și timusul le deosebesc', hud: ['LP 1 · Forme clinico-imunologice'],
    table: { head: ['Forma', 'Anticorpi', 'Timusul', 'Particularități'], rows: [
      ['Generalizată, debut precoce (< 50 ani)', 'anti-AChR', '!!hiperplazie foliculară!! (centri germinativi)', 'predomină femeile; răspuns bun la timectomie'],
      ['Generalizată, debut tardiv (> 50 ani)', 'anti-AChR (± anti-titină, anti-RyR)', 'atrofic', 'predomină bărbații'],
      ['Asociată timomului', 'anti-AChR, anti-mușchi striat', 'timom', 'manifestare !!paraneoplazică!!; forme severe'],
      ['Cu anticorpi anti-MuSK', 'anti-MuSK (IgG4)', 'normal', 'slăbiciune bulbară, facială și cervicală; răspuns !!slab la anticolinesterazice!!'],
      ['Oculară', 'anti-AChR la ≈ jumătate dintre pacienți', 'variabil', 'doar ptoză și diplopie; poate evolua spre forma generalizată'],
      ['Seronegativă', 'anti-LRP4 sau nedetectabili', 'variabil', 'diagnostic clinic și electrofiziologic'],
    ] },
  },
  {
    id: 'transmitere', scene: 'jnm', sceneOpts: { mode: 'trans' }, anim: true, beatDur: 7,
    spec: 'Punctul 1: potențialul de acțiune (inel alb) coboară pe axonul galben până în butonul terminal; ionii de Ca²⁺ (portocalii) intră în buton prin cele două canale de la baza lui. Punctul 2: cele trei vezicule de jos coboară la membrana presinaptică și se golesc; acetilcolina (puncte verzi) umple fanta și coboară spre receptorii verzi de pe crestele pliurilor. Punctul 3: Na⁺ (albastru) intră în mușchi prin receptori, de sus în jos; în graficul din dreapta jos potențialul de placă urcă mult peste linia punctată a pragului; două săgeți albe pleacă pe mușchi spre stânga și spre dreapta (potențialul de acțiune muscular). Punctul 4: punctele verzi din fantă dispar (acetilcolinesteraza), colina urcă înapoi spre buton. Punctul 5: pe grafic apare acolada „factorul de siguranță” între vârful potențialului de placă și prag. Se oprește cu toate elementele vizibile.',
    kick: L(1) + ' · Transmiterea normală', title: 'De la impulsul nervos la contracție, în placa motorie', hud: ['LP 1 · Transmiterea neuromusculară normală'],
    points: [
      { h: 'Impulsul ajunge', d: ['potențialul de acțiune ajunge la terminația axonului motor → se deschid canalele de Ca²⁺ voltaj-dependente → influx de Ca²⁺'] },
      { h: 'Acetilcolina', d: ['exocitoza veziculelor (≈ 100 pe impuls) → ACh în fanta sinaptică → se leagă de cele două subunități α ale AChR'] },
      { h: 'Potențialul de placă', d: ['canalul cationic se deschide (≈ 1 ms) → influx de Na⁺ → PPT ≈ 70 mV, !!mult peste prag!! → potențial de acțiune muscular → cuplaj excitație–contracție'] },
      { h: 'Oprirea', d: ['ACh e hidrolizată de !!acetilcolinesterază!!; colina e recaptată'] },
      { h: 'Factorul de siguranță', d: ['PPT depășește cu mult pragul: transmiterea rămâne eficientă chiar când ACh eliberată scade la stimulări repetate. Acesta e !!factorul de siguranță!!'] },
    ],
  },
  {
    id: 'placa', scene: 'placa', anim: false, spec: 'Static: o creastă lată a membranei postsinaptice cu două pliuri. Agrina (romburi galbene) coboară din terminația nervoasă la LRP4 (portocaliu, în membrană), lângă MuSK (albastru); rapsina (ovale albe) stă sub receptorii verzi grupați la creastă; canalele de Na⁺ (albastre) sunt pe pereții pliurilor, în adânc. La punctul 5 apar anticorpi violet pe LRP4 și MuSK și receptorii se răresc.',
    kick: L(1) + ' · Placa motorie', title: 'Receptorii stau grupați la creste: agrină → LRP4 → MuSK → rapsină', hud: ['LP 1 · Organizarea plăcii motorii'],
    points: [
      { h: 'Agrina', d: ['neuronul motor eliberează agrina, care se leagă de !!LRP4!! din membrana postsinaptică'] },
      { h: 'MuSK', d: ['complexul agrină–LRP4 activează !!MuSK!! (tirozin-kinază); semnalizare prin rapsină'] },
      { h: 'Gruparea AChR', d: ['AChR se agregă la crestele pliurilor postsinaptice → densitate mare de receptori'] },
      { h: 'În adâncul pliurilor', d: ['canalele de Na⁺ voltaj-dependente, care amplifică răspunsul'] },
      { h: 'Anti-MuSK și anti-LRP4', d: ['nu blochează direct receptorul: perturbă menținerea grupării AChR → scade densitatea receptorilor funcționali'] },
      { h: 'IgG4', d: ['anticorpii anti-MuSK sunt de tip IgG4 → !!nu activează complementul!!'] },
    ],
  },
];
const st1 = {
  scena: { scene: 'jnm', sceneOpts: { mode: 'statie' } }, titlu: ST, secunde: 900, presupus: PRES, abrevieri: 'AChR MuSK LRP4 AChE IgG4',
  enunt: 'Definiți miastenia gravis și prezentați formele ei clinico-imunologice.',
  ordine: ['ce fel de boală e și unde e leziunea', 'ținta anticorpilor', 'consecința și ce nu e afectat', 'cele șase forme: anticorpul, timusul, particularitatea'],
  items: [
    { g: 'Definiția', t: 'boală autoimună dobândită a joncțiunii neuromusculare', la: 'definitie' },
    { g: 'Definiția', t: 'autoanticorpi contra proteinelor membranei postsinaptice', la: 'definitie' },
    { g: 'Definiția', t: 'ținta principală: AChR; mai rar MuSK sau LRP4', la: 'definitie' },
    { g: 'Definiția', t: 'slăbiciune fluctuantă: accentuată de efort, ameliorată de repaus și de inhibitorii de AChE', la: 'definitie' },
    { g: 'Definiția', t: 'hipersensibilitate de tip II', la: 'definitie' },
    { g: 'Definiția', t: 'neafectate: sensibilitatea, musculatura netedă, miocardul', la: 'definitie' },
    { g: 'Formele', t: 'generalizată cu debut precoce (< 50 ani): anti-AChR, hiperplazie foliculară', la: 'forme' },
    { g: 'Formele', t: 'generalizată cu debut tardiv (> 50 ani): anti-AChR, timus atrofic', la: 'forme' },
    { g: 'Formele', t: 'asociată timomului: paraneoplazică, forme severe', la: 'forme' },
    { g: 'Formele', t: 'cu anti-MuSK (IgG4): bulbară, facială, cervicală; răspuns slab la anticolinesterazice', la: 'forme' },
    { g: 'Formele', t: 'oculară: doar ptoză și diplopie', la: 'forme' },
    { g: 'Formele', t: 'seronegativă: anti-LRP4 sau nedetectabili; diagnostic clinic și electrofiziologic', la: 'forme' },
  ],
};

/* ================= NIVELUL 2 · Miastenia: mecanismul ================= */
const n2 = [
  {
    id: 'atac', scene: 'atac', anim: true, beatDur: 7,
    spec: 'O membrană postsinaptică dreaptă, cu trei zone. Punctul 1 (stânga): anticorpii violet stau pe cei doi receptori verzi; punctele verzi de acetilcolină coboară spre receptori și se întorc, fără să se lege. Punctul 2 (mijloc): un anticorp leagă doi receptori vecini; perechea se scufundă în mușchi într-o veziculă (endocitoză), de la membrană în jos, și se oprește sub membrană. Punctul 3 (dreapta): lângă receptorul cu anticorp apar pe rând trei discuri albe (complementul), apoi un por alb în membrană (MAC); membrana zonei devine punctată, receptorii și canalele de Na⁺ albastre pălesc, din por ies puncte roz. Punctul 4: jos, două grafice: potențialul de placă normal, mult peste prag, și cel din miastenie, aproape de prag.',
    kick: L(2) + ' · Atacul autoimun', title: 'Anticorpii anti-AChR atacă receptorul pe trei căi', hud: ['LP 1 · Mecanismul atacului autoimun · anticorpi IgG1, IgG3'],
    points: [
      { h: 'Blocarea receptorului', d: ['anticorpii ocupă situsul de legare al acetilcolinei sau împiedică deschiderea canalului ionic → ACh nu își mai poate exercita efectul'] },
      { h: 'Modularea antigenică', d: ['anticorpii bivalenți leagă încrucișat receptorii vecini (cross-linking) → !!endocitoza!! și degradarea accelerată a AChR'] },
      { h: 'Complementul', d: ['activarea complementului → complexul de atac membranar (!!MAC!!) → liza membranei postsinaptice, aplatizarea pliurilor, pierderea AChR și a canalelor de Na⁺'] },
      { h: 'Rezultatul', d: ['scade numărul de AChR funcționali → scade amplitudinea PPT → !!factorul de siguranță!! al transmiterii e redus'] },
    ],
  },
  {
    id: 'timus', scene: 'timus', anim: false, spec: 'Static: timusul (doi lobi, contur alb). În lobul stâng: sus, un limfocit T tăiat cu X (selecția negativă), dedesubt celula mioidă roz cu receptori verzi. În lobul drept: centrul germinativ (cerc punctat) cu limfocitul T helper albastru, limfocitul B portocaliu și plasmocitul galben, legați cu săgeți; sub el, anticorpii violet pleacă spre placa motorie. Jos în stânga, limfocite T care ies din timus (timomul).',
    kick: L(2) + ' · Timusul', title: 'Timusul: de aici pornește pierderea toleranței', hud: ['LP 1 · Rolul timusului în patogeneză'],
    points: [
      { h: 'Toleranța centrală', d: ['în timus se face selecția negativă a limfocitelor T autoreactive'] },
      { h: 'Sursele de autoantigen', d: ['!!celulele mioide!! timice exprimă AChR, iar celulele epiteliale timice exprimă subunități ale AChR'] },
      { h: 'Hiperplazia foliculară', d: ['centri germinativi cu limfocite B, limfocite T helper autoreactive anti-AChR și plasmocite producătoare de anticorpi'] },
      { h: 'Timomul', d: ['celulele epiteliale tumorale fac deficitar selecția negativă → limfocitele T autoreactive ajung în periferie'] },
      { h: 'Anticorpii', d: ['limfocitele T helper (CD4+) autoreactive stimulează limfocitele B → anticorpi !!IgG1 și IgG3!! anti-AChR'] },
      { h: 'Timectomia', d: ['ameliorează evoluția la pacienții cu anticorpi anti-AChR și hiperplazie timică; în timom e !!obligatorie!!'] },
    ],
  },
  {
    id: 'fluctuant', scene: 'prag', anim: true, beatDur: 7,
    spec: 'Grafic cu bare: amplitudinea potențialului de placă la impulsuri repetate, față de linia punctată a pragului. Punctul 1: prima pereche de bare: cea normală (verde) e mult peste prag, cea din miastenie (violet) e puțin peste prag. Punctul 2: apar pe rând, de la stânga la dreapta, celelalte șapte perechi, fiecare puțin mai scundă decât cea dinainte; barele verzi rămân sus, cele violet coboară. Punctul 3: barele violet ajunse sub prag devin goale, punctate, cu un X dedesubt (bloc de transmitere). Punctul 4: o acoladă între prima și a patra bară violet: decrement > 10%. Punctul 5: în dreapta, după o linie de pauză, bara violet revine la înălțimea inițială (după repaus) și una mai înaltă, goală (cu inhibitor de acetilcolinesterază). Punctul 6: jos apare nota despre mușchii oculari.',
    kick: L(2) + ' · Fatigabilitatea', title: 'De ce slăbiciunea este fluctuantă', hud: ['LP 1 · De ce slăbiciunea este fluctuantă?'],
    points: [
      { h: 'Aproape de prag', d: ['mai puțini AChR funcționali → PPT mai mic, apropiat de prag (factor de siguranță redus)'] },
      { h: 'Stimulare repetată', d: ['ACh eliberată la fiecare impuls scade fiziologic: se epuizează rezerva imediat disponibilă'] },
      { h: 'Sub prag', d: ['PPT scade sub prag la tot mai multe fibre → !!bloc de transmitere!! în fibre izolate'] },
      { h: 'Fatigabilitatea', d: ['forța scade progresiv în efort; la stimularea nervoasă repetitivă de 3 Hz: !!decrement > 10%!!'] },
      { h: 'Repausul și tratamentul', d: ['repausul reface rezerva de ACh → forța revine; inhibitorii de AChE prelungesc acțiunea ACh'] },
      { h: 'Mușchii oculari, primii', d: ['unități motorii mici, frecvență mare de descărcare, pliuri postsinaptice mai puțin dezvoltate, factor de siguranță mai mic → !!ptoză și diplopie!! precoce'] },
    ],
  },
  {
    id: 'normalvsmg', scene: 'jnm', sceneOpts: { mode: 'vs' }, anim: false, spec: 'Static: două joncțiuni față în față. Stânga (normală): pliuri adânci, mulți receptori verzi, potențial de placă mult peste prag, răspuns constant la 3 Hz. Dreapta (miastenia): pliuri aplatizate, puțini receptori, fiecare cu anticorp violet, potențial de placă aproape de prag, răspuns care scade la 3 Hz. Un inel punctat arată, pe amândouă, rândul din tabel.',
    kick: L(2) + ' · Normal vs miastenie', title: 'Eliberarea de acetilcolină e normală: se strică partea postsinaptică', hud: ['LP 1 · Joncțiunea neuromusculară normală vs. miastenia gravis'],
    table: { head: ['Parametru', 'Joncțiune normală', 'Miastenia gravis'], rows: [
      ['Eliberarea de ACh', 'normală', 'normală: defectul e !!postsinaptic!!'],
      ['Densitatea AChR', 'mare, la crestele pliurilor', 'redusă (blocare, internalizare, distrucție)'],
      ['Pliurile postsinaptice', 'numeroase, adânci', 'aplatizate, simplificate (efectul MAC)'],
      ['Potențialul de placă terminală', 'mult peste prag', 'redus, apropiat de prag'],
      ['Factorul de siguranță', 'mare', '!!scăzut!!'],
      ['Stimularea repetitivă (3 Hz)', 'răspuns constant', 'decrement > 10%'],
      ['Inhibitorii de AChE', '–', 'ameliorează transmiterea (ACh persistă mai mult în fantă)'],
    ] },
  },
  {
    id: 'schemamg', scene: 'schema', anim: false, spec: 'Static: schema mecanismului din LP, casetă cu casetă, legate cu săgeți: timus → pierderea toleranței → anticorpi → cele trei atacuri (într-o singură casetă, ca în LP) → mai puțini receptori → potențial de placă mic → fibre blocate la stimulare repetată → slăbiciune fluctuantă → criză miastenică. Casetele apar odată cu punctul lor.',
    sceneOpts: { nodes: [
      [50, 100, 280, 110, 'Timus:\nhiperplazie / timom', 'alb', 0], [360, 100, 280, 110, 'Toleranța imună\nse pierde:\nLT helper + LB', 'alb', 1], [670, 100, 290, 110, 'Anticorpi IgG1/IgG3\nanti-AChR', 'violet', 2],
      [670, 262, 290, 250, '1. blocarea situsului\nde legare al ACh\n\n2. legare încrucișată →\nendocitoză, degradare\n\n3. complement → MAC →\nliza membranei', 'alb', 3, 18],
      [670, 600, 290, 90, 'Mai puțini AChR;\npliuri aplatizate', 'verde', 4], [360, 600, 280, 90, 'PPT mic → sub prag\nîn unele fibre', 'verde', 4],
      [50, 590, 280, 110, 'Stimulare repetată:\nmai puțină ACh/impuls →\nfibre blocate', 'alb', 5], [50, 750, 280, 110, 'Slăbiciune fluctuantă,\nfatigabilitate,\nagravare vesperală', 'roz', 6], [360, 765, 280, 80, 'Mușchii respiratori →\ncriză miastenică', 'roz', 6],
    ], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]] },
    kick: L(2) + ' · Schema', title: 'Tot mecanismul, de la timus la criza miastenică', hud: ['LP 1 · Schema mecanismului fiziopatologic'],
    points: [
      { h: 'Timusul', d: ['hiperplazie sau timom; celule mioide care exprimă AChR'] },
      { h: 'Toleranța se pierde', d: ['limfocite T helper și limfocite B autoreactive'] },
      { h: 'Anticorpii', d: ['IgG1/IgG3 !!anti-AChR!! (sau anti-MuSK / anti-LRP4)'] },
      { h: 'Trei atacuri', d: ['blocarea situsului de legare al ACh; legarea încrucișată a AChR → endocitoză, degradare; complement → MAC → liza membranei postsinaptice'] },
      { h: 'Placa motorie', d: ['mai puțini AChR funcționali, pliuri aplatizate → PPT mic, !!sub prag!! în unele fibre'] },
      { h: 'La efort', d: ['stimulare repetată: mai puțină ACh pe impuls → tot mai multe fibre blocate (decrement)'] },
      { h: 'Clinic', d: ['slăbiciune !!fluctuantă!!, fatigabilitate, agravare vesperală; mușchii respiratori → !!criză miastenică!!'] },
    ],
  },
];
const st2 = {
  scena: { scene: 'jnm', sceneOpts: { mode: 'statie' } }, titlu: ST, secunde: 900, presupus: PRES, abrevieri: 'AChR ACh AChE MuSK LRP4 MAC PPT LT LB IgG1 IgG3',
  enunt: 'Prezentați mecanismul fiziopatologic al miasteniei gravis, conform schemei din materialul disciplinei.',
  ordine: ['de unde pornește: timusul și toleranța', 'anticorpii și cele trei atacuri', 'ce se întâmplă în placa motorie', 'de ce slăbiciunea e fluctuantă', 'complicația'],
  items: [
    { g: 'Timusul', t: 'hiperplazie sau timom; celule mioide care exprimă AChR', la: 'timus' },
    { g: 'Timusul', t: 'pierderea toleranței imune: LT helper și LB autoreactive', la: 'timus' },
    { g: 'Anticorpii', t: 'IgG1/IgG3 anti-AChR (sau anti-MuSK / anti-LRP4)', la: 'schemamg' },
    { g: 'Atacul', t: 'blocarea situsului de legare al acetilcolinei', la: 'atac' },
    { g: 'Atacul', t: 'legarea încrucișată a receptorilor → endocitoză, degradare', la: 'atac' },
    { g: 'Atacul', t: 'complement → MAC → liza membranei postsinaptice', la: 'atac' },
    { g: 'Placa motorie', t: 'mai puțini AChR funcționali; pliuri aplatizate', la: 'normalvsmg' },
    { g: 'Placa motorie', t: 'PPT mic, aproape de prag: factor de siguranță redus', la: 'fluctuant' },
    { g: 'La efort', t: 'stimulare repetată: mai puțină ACh pe impuls → tot mai multe fibre blocate (decrement)', la: 'fluctuant' },
    { g: 'Clinic', t: 'slăbiciune fluctuantă, fatigabilitate, agravare vesperală', la: 'schemamg' },
    { g: 'Clinic', t: 'repausul reface rezerva de ACh; inhibitorii de AChE ameliorează', la: 'fluctuant' },
    { g: 'Complicația', t: 'mușchii respiratori → criză miastenică', la: 'schemamg' },
  ],
};

/* ================= NIVELUL 3 · Miastenia: clinică, diagnostic, DD, crizele ================= */
const n3 = [
  {
    id: 'clinica', scene: 'fata', anim: false, spec: 'Static: bust din față. Pleoapele căzute, inegal (ptoză bilaterală, asimetrică); gura dreaptă (facies inexpresiv); o mână sub bărbie (susține mandibula); un inel pe gât (disfagie, disfonie); în torace, plămânii și diafragmul roz; sus în dreapta, un grafic mic al forței: scade la efort, revine după repaus, e cea mai mică seara.',
    kick: L(3) + ' · Tabloul clinic', title: 'Ochii primii, apoi fața, înghițitul și respirația', hud: ['LP 1 · Manifestări clinice'],
    points: [
      { h: 'Ochii', d: ['!!diplopia!! (vedere dublă), !!ptoza!! (căderea pleoapelor), deficitul musculaturii globilor oculari'] },
      { h: 'Fața', d: ['inexpresivitate facială: emoțiile se văd greu pe facies'] },
      { h: 'Înghițitul și vocea', d: ['disfagie, disfonie'] },
      { h: 'Mandibula', d: ['cade: pacienții își susțin adesea bărbia cu mâna în timpul vorbirii'] },
      { h: 'Respirația', d: ['alterarea musculaturii respiratorii, mai ales a diafragmului → crize respiratorii cu !!insuficiență respiratorie!!'] },
      { h: 'Caracteristic', d: ['fatigabilitate la efort repetat, ameliorare după repaus, !!agravare vesperală!!'] },
    ],
  },
  {
    id: 'paraclinic', scene: 'prag', sceneOpts: { mode: 'decrement' }, anim: false, spec: 'Static: două șiruri de câte șase potențiale musculare evocate la 3 Hz: sus normal, toate egale (verde); jos miastenia, din ce în ce mai mici (violet), cu acolada „decrement > 10%”.',
    kick: L(3) + ' · Investigații', title: 'Anticorpii confirmă; stimularea repetitivă arată decrementul', hud: ['LP 1 · Investigații paraclinice și diagnostic pozitiv'],
    points: [
      { h: 'Serologic', d: ['anticorpi !!anti-AChR!! (specificitate foarte mare); dacă sunt negativi → anti-MuSK, anti-LRP4'] },
      { h: 'Stimularea repetitivă la 3 Hz', d: ['!!decrement > 10%!! al potențialului muscular evocat'] },
      { h: 'EMG de fibră unică', d: ['jitter crescut, blocaje: !!cel mai sensibil!! test'] },
      { h: 'Testul cu gheață', d: ['răcirea pleoapei ameliorează ptoza (scade activitatea acetilcolinesterazei)'] },
      { h: 'Testul farmacologic', d: ['cu inhibitor de acetilcolinesterază (edrofoniu, neostigmină); azi folosit rar'] },
      { h: 'Complementar', d: ['CT/IRM mediastinal (timom, hiperplazie timică); probe funcționale respiratorii (CVF, forța inspiratorie) pentru monitorizare; TSH, anticorpi antitiroidieni'] },
    ],
  },
  {
    id: 'ddmg', scene: 'jnm', sceneOpts: { mode: 'dd' }, anim: false, spec: 'Static: trei joncțiuni mici. Miastenia: anticorpi violet pe receptorii din membrana postsinaptică (inel jos). Lambert-Eaton: anticorpi pe canalele de Ca²⁺ portocalii ale butonului (inel sus), aproape fără acetilcolină în fantă. Botulism: veziculele de jos sunt tăiate cu X (nu se pot goli), fanta e goală. Dedesubt, răspunsul la stimulare repetată: scade în miastenie, crește în celelalte două.',
    kick: L(3) + ' · Diagnostic diferențial', title: 'Postsinaptic sau presinaptic: miastenia, Lambert-Eaton, botulismul', hud: ['LP 1 · Diagnostic diferențial'],
    table: { head: ['', 'Miastenia gravis', 'Sindromul Lambert-Eaton', 'Botulism'], rows: [
      ['Sediul leziunii', '!!postsinaptic!!: anticorpi anti-AChR', '!!presinaptic!!: anticorpi anti-canale de Ca²⁺ voltaj-dependente', 'presinaptic: toxina clivează proteinele SNARE'],
      ['Distribuția', 'oculară → bulbară → proximală', 'proximală, membre inferioare; ocular rar', 'descendentă, începe cu nervii cranieni'],
      ['Efectul efortului', 'agravează slăbiciunea', 'ameliorare tranzitorie (!!facilitare!!)', '–'],
      ['ROT, vegetativ', 'ROT normale; fără disautonomie', 'ROT diminuate; gură uscată, constipație', 'ROT diminuate; midriază, ileus'],
      ['EMG', 'decrement la 3 Hz', '!!increment!! > 100% după efort / 50 Hz', 'increment la stimulare rapidă'],
      ['Asocieri', 'timom, hiperplazie timică', 'carcinom pulmonar cu celule mici', 'conserve, plăgi contaminate'],
    ] },
  },
  {
    id: 'crize', scene: 'jnm', sceneOpts: { mode: 'crize' }, anim: false, spec: 'Static: două joncțiuni față în față. Stânga, criza miastenică: puțini receptori, toți cu anticorp. Dreapta, criza colinergică: fanta plină de acetilcolină (multe puncte verzi), receptorii gri (desensibilizați).',
    kick: L(3) + ' · Complicații', title: 'Două crize cu aceeași slăbiciune și cauze opuse', hud: ['LP 1 · Complicații: criza miastenică vs. criza colinergică'],
    table: { head: ['', 'Criza miastenică', 'Criza colinergică'], rows: [
      ['Mecanism', 'agravarea blocului neuromuscular (mai puțini AChR funcționali)', '!!exces de ACh!! (supradozaj de inhibitori de AChE) → depolarizare persistentă, desensibilizarea receptorilor'],
      ['Factori precipitanți', 'infecții, chirurgie, sarcină, medicamente, întreruperea tratamentului', 'doze mari de piridostigmină'],
      ['Tablou clinic', 'insuficiență respiratorie, disfagie; !!fără semne muscarinice!!', 'slăbiciune + fasciculații + !!semne muscarinice!!: mioză, hipersalivație, bronhoree, bradicardie, diaree'],
      ['Tratament', 'ATI, protecția căii aeriene / ventilație; plasmafereză sau IgIV; corticoterapie; piridostigmina se suspendă temporar la pacientul intubat', 'oprirea anticolinesterazicelor, atropină, suport ventilator'],
    ] },
  },
  {
    id: 'tratamentmg', scene: 'cards', sceneOpts: { items: [['Inhibitori de acetilcolinesterază', 'mai multă ACh în fantă', '', 'verde'], ['Corticosteroizi', 'imunosupresie cronică', '', 'albastru'], ['Plasmafereză, imunoglobuline i.v.', 'în criză și preoperator', '', 'violet'], ['Terapii țintite', 'rituximab, inhibitori de complement, de FcRn', '', 'violet'], ['Timectomia', 'obligatorie în timom', '', 'galben'], ['În plus', 'fără medicamente care agravează; infecțiile tratate prompt', '', 'alb'], ['Evoluție', 'maximul în primii 2–3 ani', '', 'alb']] },
    anim: false, spec: 'Static: șapte casete, câte una pe principiu de tratament, plus evoluția; se aprinde caseta punctului.',
    kick: L(3) + ' · Tratament și evoluție', title: 'Mai multă acetilcolină în fantă, mai puțini anticorpi', hud: ['LP 1 · Principii de tratament'],
    points: [
      { h: 'Simptomatic', d: ['!!inhibitori de acetilcolinesterază!! → crește ACh în fanta sinaptică'] },
      { h: 'Imunosupresie cronică', d: ['corticosteroizi'] },
      { h: 'Imunomodulare rapidă', d: ['în criză și în pregătirea preoperatorie: plasmafereză, imunoglobuline i.v.'] },
      { h: 'Terapii țintite', d: ['în formele refractare: rituximab (anti-CD20, mai ales MuSK+), inhibitori de complement, inhibitori ai receptorului FcRn'] },
      { h: 'Timectomia', d: ['!!obligatorie în timom!!; benefică în forma generalizată cu anticorpi anti-AChR'] },
      { h: 'În plus', d: ['evitarea medicamentelor care agravează boala; tratamentul prompt al infecțiilor'] },
      { h: 'Evoluție', d: ['severitatea maximă apare de obicei în primii 2–3 ani; cu tratament, speranța de viață e apropiată de normal'] },
    ],
  },
  {
    id: 'cazmg', scene: 'cards', sceneOpts: { badges: false, title: 'Cazul clinic · ce s-a găsit', items: [['Anti-AChR 12,4 nmol/L', 'anti-MuSK negativi', '', 'violet'], ['3 Hz: decrement de 28%', 'normal < 10%', '', 'violet'], ['Testul cu gheață', 'ptoza se ameliorează', '', 'albastru'], ['CT toracic', 'hiperplazie timică, fără timom', '', 'galben'], ['CVF 68% · SpO₂ 94%', 'pneumonie bazală dreaptă', '', 'roz']] },
    anim: false, spec: 'Static: cinci casete cu rezultatele din cazul clinic al LP-ului (anticorpii, decrementul, testul cu gheață, CT-ul, probele respiratorii).',
    kick: L(3) + ' · Cazul clinic', title: 'Cazul: miastenie generalizată, decompensată de o infecție', hud: ['LP 1 · Prezentare de caz – miastenia gravis'],
    table: { head: ['În caz', 'Ce arată'], rows: [
      ['Femeie, 28 de ani', 'vârful de la femeile în jurul vârstei de 30 de ani'],
      ['Diplopie, ptoză, voce nazonată, disfagie spre sfârșitul mesei; mai rău seara, mai bine după repaus', 'slăbiciune !!fluctuantă!!, agravare vesperală'],
      ['Ptoza crește după 60 s de privit în sus; testul cu gheață o ameliorează', 'fatigabilitate la efort repetat; test clinic pozitiv'],
      ['ROT prezente, sensibilitate normală', 'leziune limitată la placa motorie'],
      ['Anti-AChR 12,4 nmol/L; decrement de 28% la 3 Hz; CT: hiperplazie timică', 'formă !!seropozitivă!!; bloc la stimulare repetată; timusul formei cu debut precoce'],
      ['Pneumonie, alprazolam; CVF 68%', 'infecțiile și medicamentele agravează boala; mușchii respiratori sunt atinși'],
      ['Diagnosticul din caz', 'miastenia gravis, formă generalizată, seropozitivă (anti-AChR), cu hiperplazie timică, !!decompensată!!; pneumonie bazală dreaptă'],
    ] },
  },
];
const st3 = {
  scena: { scene: 'cards', sceneOpts: { badges: false, title: 'Ce s-a găsit', items: [['Ptoză bilaterală, asimetrică', 'crește după 60 s de privit în sus; testul cu gheață o ameliorează', '', 'albastru'], ['ROT prezente, simetrice', 'sensibilitate normală; pupile egale, reactive', '', 'alb'], ['Anti-AChR 12,4 nmol/L', 'anti-MuSK negativi', '', 'violet'], ['Stimulare repetitivă la 3 Hz', 'decrement de 28% (normal < 10%)', '', 'violet'], ['CT toracic', 'hiperplazie timică, fără aspect de timom', '', 'galben'], ['CVF 68% · SpO₂ 94%', 'opacitate de condensare bazal dreaptă', '', 'roz']] } },
  titlu: ST, secunde: 900, presupus: PRES, abrevieri: 'ROT AChR MuSK CT CVF SpO₂ Hz ACh AChE SNARE',
  enunt: 'Femeie, 28 de ani. De 6 luni: vedere dublă, căderea pleoapelor, apoi vorbire și înghițire dificile; mai rău seara. De o săptămână se agravează, după alprazolam; de 3 zile: febră, tuse. **Diagnosticul pozitiv, diagnosticul diferențial și complicația care o amenință.**',
  ordine: ['diagnosticul complet, cu argumente', 'diagnosticul diferențial, pe sediul leziunii', 'cele două crize'],
  items: [
    { g: 'Diagnosticul', t: 'miastenia gravis, formă generalizată, seropozitivă (anti-AChR), cu hiperplazie timică, decompensată; pneumonie bazală dreaptă', la: 'cazmg' },
    { g: 'Clinic', t: 'ptoză, diplopie, slăbiciune care crește la efort și seara și scade după repaus', la: 'clinica' },
    { g: 'Clinic', t: 'ROT prezente, sensibilitate normală', la: 'cazmg' },
    { g: 'Paraclinic', t: 'anticorpi anti-AChR pozitivi (specificitate foarte mare)', la: 'paraclinic' },
    { g: 'Paraclinic', t: 'decrement > 10% la stimularea repetitivă de 3 Hz', la: 'paraclinic' },
    { g: 'Paraclinic', t: 'testul cu gheață ameliorează ptoza', la: 'paraclinic' },
    { g: 'Paraclinic', t: 'CT mediastinal: hiperplazie timică', la: 'paraclinic' },
    { g: 'Ce a decompensat-o', t: 'infecția respiratorie și medicamentul', la: 'cazmg' },
    { g: 'Diagnostic diferențial', t: 'Lambert-Eaton: presinaptic (anti-canale de Ca²⁺), efortul ameliorează, ROT diminuate, increment', la: 'ddmg' },
    { g: 'Diagnostic diferențial', t: 'botulism: presinaptic (toxina clivează SNARE), descendent, midriază, ROT diminuate', la: 'ddmg' },
    { g: 'Complicația', t: 'criza miastenică: insuficiență respiratorie, fără semne muscarinice', la: 'crize' },
    { g: 'Complicația', t: 'criza colinergică: exces de ACh prin supradozaj de inhibitori de AChE; fasciculații + semne muscarinice', la: 'crize' },
  ],
};

/* ================= NIVELUL 4 · Duchenne: gena, distrofina, sarcolema ================= */
const n4 = [
  {
    id: 'gena', scene: 'gena', anim: false, spec: 'Static: cromozomul X (albastru) cu o bandă albă pe brațul scurt, la Xp21.2; gena ca un șir de exoni; trei mici șiruri pentru tipurile de mutații (un exon lipsă, unul dublat, unul cu un punct); jos, trei rânduri de căsuțe grupate câte trei: gena normală; o mutație care păstrează gruparea (lipsește un grup întreg, restul neschimbat: Becker); o mutație care decalează gruparea (căsuțele de după sunt portocalii, grupate altfel: Duchenne).',
    kick: L(4) + ' · Gena', title: 'Gena DMD: uriașă, pe X; cadrul de citire decide gravitatea', hud: ['LP 1 · Etiopatogenie – gena DMD'],
    points: [
      { h: 'Ce este boala', d: ['distrofinopatie X-linkată: patologie musculară !!primară!!'] },
      { h: 'Unde e gena', d: ['cromozomul X, locusul Xp21.2'] },
      { h: 'Cât de mare', d: ['~2,4 Mb, 79 de exoni → extrem de vulnerabilă la mutații'] },
      { h: 'Tipuri de mutații', d: ['deleții (60–70%), duplicații (~10%), mutații punctiforme (~30%)'] },
      { h: 'Regula cadrului de citire', d: ['mutațiile care !!decalează cadrul de citire!! → Duchenne (distrofina lipsește); cele care îl păstrează → Becker, formă mai ușoară (distrofină parțial funcțională)'] },
      { h: 'Transmiterea', d: ['!!X-linkată recesivă!!; femeile purtătoare pot fi afectate ușor'] },
    ],
    xtra: 'Procentele sunt cele din LP, deși împreună trec de 100%.',
  },
  {
    id: 'distrofina', scene: 'dapc', sceneOpts: { mode: 'puncte' }, anim: false, spec: 'Static: sarcolema (bandă roz orizontală). Deasupra, laminina albă; în membrană, distroglicanii portocalii (α afară, β în membrană) și sarcoglicanii verzi; dedesubt, distrofina ca un resort albastru între β-distroglican și șirul de actină roz; lângă ea, sintrofinele și distrobrevinele galbene. La ultimul punct resortul devine punctat, gri (distrofina lipsește) și sarcolema se întrerupe.',
    kick: L(4) + ' · Distrofina', title: 'Distrofina leagă actina de matricea extracelulară', hud: ['LP 1 · Distrofina: structură și funcție normală'],
    points: [
      { h: 'Ce este', d: ['proteină citoscheletică de !!427 kDa!!, localizată sub sarcolemă'] },
      { h: 'Ce leagă', d: ['actina intracelulară – complexul DAPC – matricea extracelulară (!!laminina!!)'] },
      { h: 'La ce folosește', d: ['„amortizor de șoc” mecanic în timpul contracției; menține !!integritatea sarcolemei!!'] },
      { h: 'Unde mai e', d: ['în miocard, neuroni și celule gliale'] },
      { h: 'Fără ea', d: ['întregul complex se dezorganizează și sarcolema devine instabilă'] },
    ],
  },
  {
    id: 'dapc', scene: 'dapc', sceneOpts: { mode: 'tabel' }, anim: false, spec: 'Static: același desen al complexului; rămâne aprinsă doar componenta rândului din tabel (distrofina, distroglicanii, sarcoglicanii, sintrofinele și distrobrevinele).',
    kick: L(4) + ' · Complexul DAPC', title: 'Complexul DAPC: patru componente, distrofina e resortul', hud: ['LP 1 · Mecanism fiziopatologic – complexul DAPC'],
    table: { head: ['Componenta', 'Unde', 'Rol'], rows: [
      ['Distrofina', 'intracelular (sub sarcolemă)', 'leagă !!actina!! de sarcolemă'],
      ['Distroglicanii (α, β)', 'transmembranar', 'ancorare la !!laminina-2!! extracelulară'],
      ['Sarcoglicanii (α, β, γ, δ)', 'transmembranar', 'stabilizarea laterală a complexului'],
      ['Sintrofinele / distrobrevinele', 'intracelular', 'semnalizare (nNOS, canale ionice)'],
    ] },
    xtra: 'În LP complexul apare ca DAPC și, o dată, ca DAGC: e același complex.',
  },
  {
    id: 'etapa1', scene: 'fibra', anim: true, beatDur: 7,
    spec: 'O fibră musculară roz, orizontală, care se scurtează și se îngroașă ritmic (contracție); sus, un vas de sânge roșu. Punctul 1: sub membrană sunt resorturi albastre (distrofina); membrana e întreagă. Punctul 2: resorturile dispar (rămân urme punctate). Punctul 3: în membrana de sus apar trei rupturi care rămân deschise. Punctul 4: puncte portocalii de Ca²⁺ intră prin rupturi, din afară spre interiorul fibrei. Punctul 5: puncte galbene (CK) ies printr-o ruptură și urcă până în vasul de sânge; în vas apare eticheta „CK serică crescută”.',
    kick: L(4) + ' · Etapa 1', title: 'Etapa 1: fără distrofină, sarcolema se rupe la contracție', hud: ['LP 1 · Instabilitatea mecanică a sarcolemei (Etapa 1)'],
    points: [
      { h: 'Normal', d: ['în contracție, fibra suportă forțe de forfecare mari; distrofina absoarbe și distribuie uniform stresul mecanic → sarcolema rămâne intactă'] },
      { h: 'Fără distrofină', d: ['complexul se dezorganizează → sarcolema devine !!instabilă!!'] },
      { h: 'Microleziuni', d: ['contracțiile repetate produc microleziuni (membrane tears) ale sarcolemei, care nu se mai repară eficient și devin permanente'] },
      { h: 'Intră calciul', d: ['se pierde compartimentarea ionică → !!influx masiv de Ca²⁺!! extracelular'] },
      { h: 'Iese CK', d: ['eflux de proteine intracelulare → !!CK serică!! foarte crescută (marker diagnostic)'] },
    ],
  },
];
const st4 = {
  scena: { scene: 'dapc', sceneOpts: { mode: 'statie' } }, titlu: ST, secunde: 900, presupus: PRES, abrevieri: 'DMD DAPC CK kDa Mb',
  enunt: 'Prezentați etiopatogenia distrofiei musculare Duchenne: gena și mutațiile ei, distrofina și ce se întâmplă cu sarcolema când lipsește.',
  ordine: ['gena: unde, cât de mare, ce mutații', 'regula cadrului de citire și transmiterea', 'distrofina și complexul ei', 'prima etapă: sarcolema'],
  items: [
    { g: 'Boala', t: 'distrofinopatie X-linkată, patologie musculară primară', la: 'gena' },
    { g: 'Gena', t: 'pe cromozomul X, locusul Xp21.2', la: 'gena' },
    { g: 'Gena', t: 'foarte mare (~2,4 Mb, 79 de exoni) → vulnerabilă la mutații: deleții (cele mai frecvente), duplicații, punctiforme', la: 'gena' },
    { g: 'Gena', t: 'cadrul de citire decalat → Duchenne; păstrat → Becker', la: 'gena' },
    { g: 'Gena', t: 'transmitere X-linkată recesivă', la: 'gena' },
    { g: 'Distrofina', t: 'proteină citoscheletică de 427 kDa, sub sarcolemă', la: 'distrofina' },
    { g: 'Distrofina', t: 'leagă actina, prin complexul DAPC, de laminina din matricea extracelulară', la: 'distrofina' },
    { g: 'Distrofina', t: 'amortizor de șoc în contracție; menține integritatea sarcolemei', la: 'distrofina' },
    { g: 'Complexul', t: 'distroglicanii, sarcoglicanii, sintrofinele / distrobrevinele', la: 'dapc' },
    { g: 'Etapa 1', t: 'fără distrofină: complex dezorganizat, sarcolemă instabilă', la: 'etapa1' },
    { g: 'Etapa 1', t: 'microleziuni la contracții repetate, care devin permanente', la: 'etapa1' },
    { g: 'Etapa 1', t: 'influx masiv de Ca²⁺ extracelular', la: 'etapa1' },
    { g: 'Etapa 1', t: 'proteinele ies din fibră → CK serică foarte crescută', la: 'etapa1' },
  ],
};

/* ================= NIVELUL 5 · Duchenne: de la calciu la fibroză ================= */
const n5 = [
  {
    id: 'etapa2', scene: 'interior', sceneOpts: { mode: 'ca' }, anim: true, beatDur: 7,
    spec: 'Interiorul fibrei (contur roz), cu spațiul extracelular plin de Ca²⁺ portocaliu deasupra. Punctul 1: Ca²⁺ circulă în buclă între reticulul sarcoplasmatic (albastru, stânga jos) și proteinele contractile (bare roz), și se întoarce prin SERCA. Punctul 2: în membrana de sus apar două microfisuri; Ca²⁺ intră prin ele de sus în jos și punctele portocalii se adună treptat în citoplasmă. Punctul 3: apar două enzime galbene care „mușcă”; barele proteinelor contractile devin întrerupte. Punctul 4: Ca²⁺ curge spre mitocondria verde și se adună în ea; apare eticheta „colaps energetic”.',
    kick: L(5) + ' · Etapa 2', title: 'Etapa 2: calciul intră necontrolat și se adună în citoplasmă', hud: ['LP 1 · Supraîncărcarea cu calciu (Etapa 2)'],
    points: [
      { h: 'Normal', d: ['calciul stă depozitat în reticulul sarcoplasmatic; în contracție e eliberat, apoi pompa SERCA îl recuperează și mușchiul se relaxează'] },
      { h: 'Prin microfisuri', d: ['Ca²⁺ pătrunde necontrolat din exterior și !!se acumulează în citoplasmă!!'] },
      { h: 'Enzimele', d: ['Ca²⁺ în exces activează o serie de enzime → !!digestia proteinelor proprii!!'] },
      { h: 'Mitocondriile', d: ['Ca²⁺ le supraîncarcă → !!colaps energetic!!'] },
    ],
  },
  {
    id: 'etapa3', scene: 'interior', sceneOpts: { mode: 'mito' }, anim: false, spec: 'Static: o mitocondrie mare, verde, plină de puncte portocalii (Ca²⁺), cu eticheta „ATP” tăiată; în dreapta, citocromul C (galben) iese și duce la caspaze și la moartea celulară programată; jos, ROS (violet) cu trei săgeți spre lipidele membranare, proteinele contractile și ADN-ul mitocondrial; la final, eticheta „necroză · lactat seric crescut”.',
    kick: L(5) + ' · Etapa 3', title: 'Etapa 3: mitocondria e atacată din două părți', hud: ['LP 1 · Disfuncția mitocondrială și stresul oxidativ (Etapa 3)'],
    points: [
      { h: 'Ca²⁺ în mitocondrie', d: ['colapsul potențialului de membrană → !!se oprește sinteza de ATP!!'] },
      { h: 'Citocromul C', d: ['se eliberează → activează caspazele → moarte celulară programată'] },
      { h: 'ROS în exces', d: ['atacă lipidele membranare, proteinele contractile și ADN-ul mitocondrial'] },
      { h: 'Rezultatul', d: ['apare !!necroza!!; în stadii avansate: lactat seric crescut, raport piruvat/lactat alterat'] },
    ],
  },
  {
    id: 'etapa4', scene: 'ciclu', anim: true, beatDur: 8,
    spec: 'Un cerc cu cinci opriri, parcurs în sensul acelor de ceasornic: necroza fibrei (sus) → macrofage M1 + neutrofile (0–72 h) → macrofage M2 (zilele 3–7) → celule stem → fibre noi → înapoi la necroză. În mijloc, rezerva de celule stem: 12 discuri galbene. Opririle apar odată cu punctele 1–4. Punctul 5: un punct alb înconjoară cercul de mai multe ori și, la fiecare tură, două discuri din mijloc se golesc, până rămân două. Punctul 6: de la M2 pleacă o săgeată spre caseta „TGF-β în exces → fibroblaste → fibroză”.',
    kick: L(5) + ' · Etapa 4', title: 'Etapa 4: necroză, inflamație și o regenerare care se epuizează', hud: ['LP 1 · Necroza, inflamația și tentativa de regenerare (Etapa 4)'],
    points: [
      { h: 'Necroza', d: ['necroza fibrei musculare declanșează răspunsul imun'] },
      { h: 'Faza acută (0–72 h)', d: ['se activează macrofagele !!M1!!: citokine proinflamatorii → amplifică necroza; neutrofilele infiltrează mușchiul → leziuni suplimentare'] },
      { h: 'Regenerarea (zilele 3–7)', d: ['M1 devin macrofage !!M2!! (antiinflamatoare, pro-regenerative): secretă IGF-1 și TGF-β → activează celulele stem (mioblaste)'] },
      { h: 'Celulele stem', d: ['proliferează, se diferențiază → se formează fibre musculare'] },
      { h: 'În Duchenne', d: ['ciclul necroză–regenerare se repetă de sute de ori → !!epuizarea celulelor stem!!'] },
      { h: 'TGF-β în exces', d: ['activează fibroblastele → !!fibroză!!'] },
    ],
  },
  {
    id: 'etapa5', scene: 'sectiune', anim: true, beatDur: 7,
    spec: 'Secțiune transversală printr-un fascicul muscular: 19 fibre rotunde, roz, într-un contur alb. Punctul 1: benzile albe de colagen dintre fibre se îngroașă treptat, fibrele se subțiază puțin. Punctul 2: jos apar FAPs (portocalii) cu săgeată spre o fibră: în mod normal ajută regenerarea. Punctul 3: 12 fibre se schimbă pe rând în adipocite galbene. Punctul 4: conturul fasciculului se lărgește puțin și apare eticheta „mușchi mai mare, dar mai slab”.',
    kick: L(5) + ' · Etapa 5', title: 'Etapa 5: colagen și grăsime în locul fibrelor', hud: ['LP 1 · Fibroza și înlocuirea adipoasă (Etapa 5)'],
    points: [
      { h: 'Fibroza', d: ['se activează miofibroblastele: secretă !!colagen de tip I și III!! → matricea extracelulară devine rigidă'] },
      { h: 'FAPs', d: ['celulele fibro-adipogene progenitoare susțin în mod normal regenerarea'] },
      { h: 'În Duchenne', d: ['micromediul inflamator cronic le redirecționează spre !!adipogeneză!! în loc de miogeneză'] },
      { h: 'Rezultatul', d: ['fibra musculară e înlocuită cu adipocite + colagen: !!pseudohipertrofia gambelor!!'] },
    ],
  },
  {
    id: 'schemadmd', scene: 'schema', anim: false, spec: 'Static: schema din LP, de sus în jos: mutația → absența distrofinei (cu o ramură spre SNC) → se pierde legătura citoschelet–matrice → sarcolemă vulnerabilă → fibrele mor; apoi trei ramuri: inima (cardiomiopatie dilatativă), mușchiul neted (constipație), mușchiul scheletic (fibroza, din care pleacă pseudohipertrofia și moartea mușchilor respiratori); toate duc la caseta de jos: deces prematur. Casetele apar odată cu punctul lor.',
    sceneOpts: { nodes: [
      [350, 92, 300, 70, 'Mutație X-linkată\na genei DMD (Xp21)', 'alb', 0], [350, 184, 300, 54, 'Absența distrofinei', 'albastru', 0],
      [350, 262, 300, 70, 'Se pierde legătura\ncitoschelet – matrice', 'alb', 1], [350, 356, 300, 70, 'Sarcolemă vulnerabilă;\nreparare compromisă', 'alb', 1],
      [350, 450, 300, 70, 'Degenerare > regenerare:\nfibrele mor', 'alb', 2],
      [640, 560, 240, 76, 'Fibre scheletice →\nfibroză', 'roz', 3], [515, 676, 220, 76, 'Pseudohipertrofie:\nmărirea gambelor', 'roz', 3], [750, 676, 236, 100, 'Mușchii respiratori\naccesori → scade\ncapacitatea vitală', 'roz', 3],
      [20, 560, 230, 76, 'Cardiomiocite →\nfibroză', 'portocaliu', 4], [20, 664, 230, 76, 'Cardiomiopatie\ndilatativă', 'portocaliu', 4],
      [265, 560, 230, 116, 'Fibre netede →\nhipomotilitate\ngastro-intestinală\n→ constipație', 'galben', 5, 18],
      [690, 174, 280, 76, 'SNC: disfuncție cognitivă\nși comportamentală', 'verde', 6],
      [350, 826, 300, 96, 'Infecții pulmonare,\ninsuficiență cardiacă →\ndeces prematur', 'alb', 7],
    ], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [4, 8], [8, 9], [4, 10], [1, 11], [9, 12], [7, 12]] },
    kick: L(5) + ' · Schema', title: 'De la mutație la inimă, plămâni și creier', hud: ['LP 1 · Schema mecanismului: de la mutație la afectarea multisistemică'],
    points: [
      { h: 'Cauza', d: ['mutație X-linkată a genei DMD (Xp21) → !!absența distrofinei!!'] },
      { h: 'În fibră', d: ['se pierde legătura dintre citoschelet și matricea extracelulară → sarcolemă vulnerabilă la leziuni mecanice, reparare compromisă'] },
      { h: 'Dezechilibru', d: ['între degenerarea și regenerarea fibrelor → fibrele mor'] },
      { h: 'Mușchiul scheletic', d: ['fibroză → pseudohipertrofie; mor și mușchii respiratori accesori → scad capacitatea vitală și presiunile inspiratorie și expiratorie maxime'] },
      { h: 'Inima', d: ['moartea cardiomiocitelor → fibroză → !!cardiomiopatie dilatativă!!'] },
      { h: 'Mușchiul neted', d: ['hipomotilitate gastro-intestinală → constipație'] },
      { h: 'Creierul', d: ['afectarea funcției SNC → disfuncție cognitivă și comportamentală'] },
      { h: 'Finalul', d: ['infecții pulmonare recurente, insuficiență cardiacă → !!deces prematur!! (decadele a 2-a – a 4-a)'] },
    ],
  },
];
const st5 = {
  scena: { scene: 'sectiune', sceneOpts: { mode: 'statie' } }, titlu: ST, secunde: 900, presupus: PRES, abrevieri: 'DMD CK ATP ROS M1 M2 TGF-β FAPs SNC',
  enunt: 'Prezentați mecanismul fiziopatologic al distrofiei musculare Duchenne, de la mutație la complicații.',
  ordine: ['cauza și sarcolema', 'calciul și mitocondria', 'inflamația și regenerarea', 'fibroza și grăsimea', 'celelalte organe'],
  items: [
    { g: 'Cauza', t: 'mutație X-linkată a genei DMD (Xp21) → absența distrofinei', la: 'schemadmd' },
    { g: 'Cauza', t: 'se pierde legătura dintre citoschelet și matricea extracelulară', la: 'schemadmd' },
    { g: 'Sarcolema', t: 'sarcolemă vulnerabilă: microleziuni la contracție, reparare compromisă', la: 'schemadmd' },
    { g: 'Calciul', t: 'Ca²⁺ intră necontrolat și se acumulează în citoplasmă', la: 'etapa2' },
    { g: 'Calciul', t: 'activează enzime → digestia proteinelor proprii', la: 'etapa2' },
    { g: 'Mitocondria', t: 'supraîncărcată cu Ca²⁺ → se oprește sinteza de ATP', la: 'etapa3' },
    { g: 'Mitocondria', t: 'citocrom C → caspaze; ROS în exces → necroză', la: 'etapa3' },
    { g: 'Inflamația', t: 'macrofage M1 și neutrofile (faza acută) amplifică necroza', la: 'etapa4' },
    { g: 'Regenerarea', t: 'macrofage M2 (IGF-1, TGF-β) → celule stem → fibre noi; ciclul se repetă de sute de ori → epuizarea celulelor stem', la: 'etapa4' },
    { g: 'Fibroza', t: 'TGF-β în exces → fibroblaste → fibroză', la: 'etapa4' },
    { g: 'Fibroza', t: 'miofibroblastele: colagen de tip I și III → matrice rigidă', la: 'etapa5' },
    { g: 'Grăsimea', t: 'FAPs → adipogeneză → pseudohipertrofia gambelor', la: 'etapa5' },
    { g: 'Alte organe', t: 'inima: cardiomiopatie dilatativă; mușchii respiratori: scade capacitatea vitală', la: 'schemadmd' },
    { g: 'Alte organe', t: 'mușchiul neted: constipație; SNC: disfuncție cognitivă și comportamentală', la: 'schemadmd' },
    { g: 'Finalul', t: 'infecții pulmonare recurente, insuficiență cardiacă → deces prematur', la: 'schemadmd' },
  ],
};

/* ================= NIVELUL 6 · Duchenne: semne, diagnostic, DD, evoluție ================= */
const n6 = [
  {
    id: 'varste', scene: 'cards', sceneOpts: { nb: 6, items: [['CK trece în sânge', 'CK serică foarte crescută', 'laborator', 'galben'], ['Paravertebralii slabi', 'lordoză lombară, scolioză', 'coloana', 'albastru'], ['Retracții și contracturi', 'mobilizare articulară limitată', 'articulații', 'albastru'], ['Tulburări de mers', '', '2–4 ani', 'roz'], ['Mers legănat · Gowers · pe vârfuri', 'slăbiciune proximală; contracturi ale gleznei', '4–6 ani', 'roz'], ['Scaun cu rotile', 'în absența tratamentului', '10–12 ani', 'roz']] },
    anim: false, spec: 'Static: șase casete cu eticheta în stânga: laboratorul, coloana, articulațiile, apoi cele trei vârste (2–4, 4–6, 10–12 ani); se aprinde caseta punctului.',
    kick: L(6) + ' · Pe vârste', title: 'Ce face moartea fibrelor scheletice, pe vârste', hud: ['LP 1 · Schema: consecințele afectării musculaturii scheletice'],
    points: [
      { h: 'CK', d: ['trece din fibre în sânge → CK serică foarte crescută'] },
      { h: 'Coloana', d: ['slăbiciunea mușchilor paravertebrali → crește !!lordoza lombară!!; scolioză'] },
      { h: 'Articulațiile', d: ['retracții și contracturi → mobilizare articulară limitată'] },
      { h: '2–4 ani', d: ['tulburări de mers'] },
      { h: '4–6 ani', d: ['mers legănat, cu bază largă; slăbiciune proximală → !!semnul Gowers!!; contracturi ale gleznei → mers pe vârfuri'] },
      { h: '10–12 ani', d: ['dependență de !!scaunul cu rotile!! (în absența tratamentului)'] },
    ],
  },
  {
    id: 'semne', scene: 'copil', anim: false, spec: 'Static: în stânga, un copil văzut din profil: stă pe vârfuri, cu lordoză lombară (linie punctată în spatele coloanei) și cu gamba mare, roz. În dreapta, semnul Gowers („urcă pe el însuși”) ca patru omuleți din linii, de la sprijinit pe podea până în picioare; desenul doar ilustrează expresia din LP.',
    kick: L(6) + ' · Semne și simptome', title: 'Un băiat care merge pe vârfuri și „urcă pe el însuși”', hud: ['LP 1 · Semne și simptome'],
    points: [
      { h: 'Mersul pe vârfuri', d: ['prin retracția tendonului Achile'] },
      { h: 'Semnul Gowers', d: ['copilul „urcă pe el însuși” ca să se ridice de jos'] },
      { h: 'Lordoza lombară exagerată', d: ['compensează slăbiciunea centurii pelviene'] },
      { h: 'Pseudohipertrofia gambelor', d: ['mușchi !!mărit, dar slab!! (fibroză + grăsime)'] },
      { h: 'Slăbiciunea', d: ['!!proximală!!, progresivă: centura pelviană → centura scapulară; căderi frecvente, greu la alergat și la urcat scări'] },
      { h: 'Inima și respirația', d: ['în stadii avansate: dispnee de efort, ortopnee, palpitații, tahicardie, tuse ineficientă'] },
      { h: 'Cognitiv și comportamental', d: ['dificultăți de învățare, deficit de atenție, tulburări de spectru autist: unele izoforme ale distrofinei lipsesc și din creier'] },
    ],
  },
  {
    id: 'paraclinicdmd', scene: 'cards', sceneOpts: { items: [['CK serică', 'foarte crescută; scade în stadiile avansate', '', 'galben'], ['EMG', 'traseu miogen', '', 'roz'], ['Biopsia musculară', 'distrofina lipsește (IHC)', '', 'albastru'], ['Analiza genetică', 'gold standard', '', 'verde'], ['RMN muscular', 'edem, infiltrare grăsoasă', '', 'alb'], ['Inima', 'RMN cardiac + ecocardiografie', '', 'portocaliu'], ['Spirometria', 'CVF', '', 'alb']] },
    anim: false, spec: 'Static: șapte casete, câte una pe investigație; se aprinde caseta punctului.',
    kick: L(6) + ' · Examenul paraclinic', title: 'CK arată necroza; genetica pune diagnosticul', hud: ['LP 1 · Examen paraclinic'],
    points: [
      { h: 'CK serică', d: ['!!foarte crescută!! (de 10–100 de ori față de normal): marker al necrozei musculare active; scade în stadiile avansate (masă musculară redusă)'] },
      { h: 'EMG', d: ['!!traseu miogen!!: potențiale polifazice, scurte, de amplitudine mică'] },
      { h: 'Biopsia musculară', d: ['necroză, fibre în regenerare, fibroză, absența distrofinei (IHC)'] },
      { h: 'Analiza genetică (NGS/MLPA)', d: ['confirmă mutația DMD: !!gold standard!!'] },
      { h: 'RMN muscular', d: ['edem, infiltrare grăsoasă'] },
      { h: 'Inima', d: ['RMN cardiac + ecocardiografie: depistarea cardiomiopatiei dilatative'] },
      { h: 'Spirometria', d: ['urmărirea CVF: indicator pentru inițierea ventilației asistate'] },
    ],
    xtra: 'În LP, creșterea CK apare în trei feluri: de 10–100 de ori normalul (aici), peste 10 ori (la diagnosticul pozitiv), de 100–200 de ori (în schemă).',
  },
  {
    id: 'dgpozitivdmd', scene: 'cards', sceneOpts: { items: [['Băiat, debut sub 5 ani', 'slăbiciune proximală: pelviană > scapulară', '', 'roz'], ['Gowers + gambe mari', 'pseudohipertrofie: fibroză + grăsime', '', 'roz'], ['CK peste 10 ori normalul', '', '', 'galben'], ['Biopsie', 'absența completă a distrofinei', '', 'albastru'], ['Mutație patogenă în gena DMD', '', '', 'verde'], ['Diagnosticul genetic', 'obligatoriu: ghidează terapia țintită', '', 'verde']] },
    anim: false, spec: 'Static: șase casete, câte una pe criteriu de diagnostic pozitiv; se aprinde caseta punctului.',
    kick: L(6) + ' · Diagnosticul pozitiv', title: 'Cinci criterii, iar ultimul e obligatoriu', hud: ['LP 1 · Diagnostic pozitiv'],
    points: [
      { h: 'Cine', d: ['băiat cu debut !!sub 5 ani!! + slăbiciune musculară proximală (centura pelviană > scapulară)'] },
      { h: 'Clinic', d: ['semnul Gowers pozitiv + pseudohipertrofia gambelor (fibroză + grăsime)'] },
      { h: 'CK serică', d: ['!!peste 10 ori!! valoarea normală'] },
      { h: 'Biopsia musculară', d: ['absența completă a distrofinei (imunohistochimie / Western blot)'] },
      { h: 'Genetic', d: ['mutație patogenă în gena DMD'] },
      { h: 'Obligatoriu', d: ['diagnosticul !!genetic!!: tipul mutației ghidează terapia țintită'] },
    ],
  },
  {
    id: 'dddmd', scene: 'dapc', sceneOpts: { mode: 'dd' }, anim: false, spec: 'Static: desenul complexului DAPC, plus un motoneuron (galben, sus în dreapta), un nucleu (jos) și o celulă imună (albastră, sus în stânga). La fiecare rând din tabel se arată unde e defectul: resortul distrofinei punctat (Duchenne); resort scurt, pe jumătate (Becker); inel pe sarcoglicani; inel pe motoneuron; inel pe nucleu; inel pe celula imună, cu membrana întreagă.',
    kick: L(6) + ' · Diagnostic diferențial', title: 'Unde e defectul: aceeași slăbiciune, alt mecanism', hud: ['LP 1 · Diagnostic diferențial'],
    table: { head: ['Boala', 'Diferența de mecanism'], rows: [
      ['Distrofia musculară Duchenne', 'mutația decalează cadrul de citire → !!absența!! distrofinei'],
      ['Distrofia musculară Becker', 'mutația păstrează cadrul de citire → distrofină !!parțial funcțională!!'],
      ['Distrofiile centurilor (LGMD)', 'mutații ale sarcoglicanilor sau ale altor proteine din complexul DAPC'],
      ['Atrofia musculară spinală (SMA)', 'degenerarea motoneuronilor din cornul anterior al măduvei: afectare !!neurogenă!!, nu miopatică'],
      ['Distrofia Emery-Dreifuss', 'mutații ale proteinelor membranei nucleare (emerina, lamina A/C)'],
      ['Polimiozita', 'membrana musculară e intactă structural; distrugerea fibrei e !!mediată imun!!'],
    ] },
  },
  {
    id: 'tratamentdmd', scene: 'cards', sceneOpts: { items: [['Corticosteroizii', 'standardul', 'tratament', 'verde'], ['Terapia genetică', 'CRISPR-Cas9, celule stem: emergente', 'tratament', 'verde'], ['IECA + beta-blocante · ventilație · kinetoterapie', 'suportiv', 'tratament', 'verde'], ['Fără tratament', 'mers pierdut la ~9–12 ani; deces la 19–25 de ani', 'evoluție', 'roz'], ['Cu tratament modern', 'mers +2–5 ani; peste 30 de ani', 'evoluție', 'roz'], ['Insuficiența respiratorie', '50–60%; cardiacă 20–30%', 'deces', 'alb']] },
    anim: false, spec: 'Static: șase casete cu eticheta în stânga (tratament, evoluție, cauza de deces); se aprinde caseta punctului.',
    kick: L(6) + ' · Tratament și evoluție', title: 'Corticosteroizii încetinesc boala; inima și plămânii decid finalul', hud: ['LP 1 · Principii de tratament · Evoluție și prognostic'],
    points: [
      { h: 'Corticosteroizii', d: ['!!standardul!!: cresc forța musculară, încetinesc progresia'] },
      { h: 'Terapia genetică', d: ['plus terapii emergente: CRISPR-Cas9 (editare genomică in vivo), celule stem'] },
      { h: 'Suportiv', d: ['IECA + beta-blocante (profilactic de la 10 ani); ventilație nocturnă non-invazivă; kinetoterapie, chirurgie ortopedică (scolioză)'] },
      { h: 'Fără tratament', d: ['pierderea mersului la aproximativ 9–12 ani; insuficiență respiratorie în decada a 2-a; deces între 19 și 25 de ani'] },
      { h: 'Cu tratament modern', d: ['mersul prelungit cu 2–5 ani; supraviețuire peste 30 de ani; calitate a vieții mult îmbunătățită'] },
      { h: 'Cauzele de deces', d: ['!!insuficiența respiratorie!! (50–60%), insuficiența cardiacă (20–30%)'] },
    ],
    xtra: 'Schema din LP dă alte cifre: scaun cu rotile la 10–12 ani, deces în decadele a 2-a – a 4-a.',
  },
  {
    id: 'cazdmd', scene: 'cards', sceneOpts: { badges: false, title: 'Cazul clinic · ce s-a găsit', items: [['CK serică 18.400 U/L', 'mama: 420 U/L', '', 'galben'], ['EMG: traseu miogen', 'fără semne de denervare', '', 'roz'], ['Biopsie musculară', 'imunomarcaj absent pentru distrofină', '', 'albastru'], ['Genetic: deleția exonilor 49–50', 'mama: purtătoare heterozigotă', '', 'verde'], ['Ecocardiografie: funcție sistolică păstrată', 'spirometrie: CVF normală pentru vârstă', '', 'alb']] },
    anim: false, spec: 'Static: cinci casete cu rezultatele din cazul clinic al LP-ului (CK, EMG, biopsia, analiza genetică, inima și respirația).',
    kick: L(6) + ' · Cazul clinic', title: 'Cazul: băiat de 6 ani, cu un unchi matern mort de „boală musculară”', hud: ['LP 1 · Prezentare de caz – distrofia musculară Duchenne'],
    table: { head: ['În caz', 'Ce arată'], rows: [
      ['Băiat, 6 ani; mers la 16 luni, vorbire tardivă, performanțe școlare modeste', 'semnele cognitive, frecvent neglijate'],
      ['Unchi matern mort la 22 de ani; mama purtătoare, CK 420 U/L', 'transmitere !!X-linkată recesivă!!'],
      ['Gowers pozitiv; mers pe vârfuri, legănat; lordoză; gambe mari, dar slabe', 'slăbiciune proximală; !!pseudohipertrofie!!'],
      ['CK 18.400 U/L; EMG miogen, fără denervare', 'marker al necrozei musculare active; traseu miogen'],
      ['Biopsie: fibre necrozate și în regenerare, fibroză incipientă; distrofină absentă', 'ciclul necroză–regenerare; proteina lipsește'],
      ['Deleția exonilor 49–50, care decalează cadrul de citire', 'confirmarea genetică: !!Duchenne!!, nu Becker'],
      ['Diagnosticul din caz', 'distrofie musculară Duchenne'],
    ] },
  },
];
const st6 = {
  scena: { scene: 'cards', sceneOpts: { badges: false, title: 'Ce s-a găsit', items: [['Lordoză lombară; gambe mari, ferme, dar slabe', 'slăbiciune proximală: centura pelviană > scapulară', '', 'roz'], ['CK serică 18.400 U/L', 'mama, clinic sănătoasă: 420 U/L', '', 'galben'], ['EMG', 'potențiale polifazice, scurte, de amplitudine mică; fără denervare', '', 'roz'], ['Biopsie musculară', 'fibre necrozate și în regenerare, fibroză incipientă; imunomarcaj absent pentru distrofină', '', 'albastru'], ['Analiză genetică', 'deleția exonilor 49–50 în gena DMD', '', 'verde'], ['Ecocardiografie: funcție sistolică păstrată', 'spirometrie: CVF normală pentru vârstă', '', 'alb']] } },
  titlu: ST, secunde: 900, presupus: PRES, abrevieri: 'CK EMG DMD LGMD SMA DAPC CVF U/L',
  enunt: 'Băiat, 6 ani. De un an cade des, merge pe vârfuri și se ridică de jos „urcându-se pe propriile picioare”. Un unchi matern a murit la 22 de ani, cu o „boală musculară”. **Diagnosticul pozitiv și diagnosticul diferențial, pe mecanism.**',
  ordine: ['diagnosticul, cu criteriile lui', 'transmiterea', 'diagnosticul diferențial: unde e defectul'],
  items: [
    { g: 'Diagnosticul', t: 'distrofie musculară Duchenne', la: 'cazdmd' },
    { g: 'Clinic', t: 'băiat cu debut sub 5 ani, slăbiciune proximală (pelviană > scapulară)', la: 'dgpozitivdmd' },
    { g: 'Clinic', t: 'semnul Gowers pozitiv + pseudohipertrofia gambelor', la: 'dgpozitivdmd' },
    { g: 'Paraclinic', t: 'CK serică peste 10 ori normalul', la: 'dgpozitivdmd' },
    { g: 'Paraclinic', t: 'EMG: traseu miogen', la: 'paraclinicdmd' },
    { g: 'Paraclinic', t: 'biopsie: absența distrofinei', la: 'dgpozitivdmd' },
    { g: 'Paraclinic', t: 'confirmare genetică: mutație patogenă în gena DMD (diagnosticul genetic e obligatoriu)', la: 'dgpozitivdmd' },
    { g: 'Transmiterea', t: 'X-linkată recesivă: mama purtătoare, unchiul matern', la: 'cazdmd' },
    { g: 'Diagnostic diferențial', t: 'Becker: cadrul de citire păstrat, distrofină parțial funcțională', la: 'dddmd' },
    { g: 'Diagnostic diferențial', t: 'distrofiile centurilor: sarcoglicanii sau alte proteine din DAPC', la: 'dddmd' },
    { g: 'Diagnostic diferențial', t: 'atrofia musculară spinală: motoneuronii din cornul anterior; neurogenă, nu miopatică', la: 'dddmd' },
    { g: 'Diagnostic diferențial', t: 'Emery-Dreifuss: proteinele membranei nucleare', la: 'dddmd' },
    { g: 'Diagnostic diferențial', t: 'polimiozita: membrană intactă, distrugere mediată imun', la: 'dddmd' },
    { g: 'De urmărit', t: 'inima (cardiomiopatie dilatativă) și CVF', la: 'paraclinicdmd' },
  ],
};

/* ================= după runda de stații: perechile care se confundă ================= */
const capcane = {
  id: 'capcane', scene: 'cards', sceneOpts: { items: [['Postsinaptic', 'miastenia · presinaptic: Lambert-Eaton, botulism', '', 'violet'], ['Efortul', 'agravează miastenia · ameliorează Lambert-Eaton', '', 'violet'], ['Semnele muscarinice', 'doar în criza colinergică', '', 'verde'], ['Anti-MuSK', 'IgG4: fără complement', '', 'violet'], ['Cadrul de citire', 'decalat: Duchenne · păstrat: Becker', '', 'albastru'], ['CK', 'scade în stadiile avansate', '', 'galben'], ['Gambele', 'mari, dar slabe', '', 'roz']] },
  anim: false, spec: 'Static: șapte casete cu perechile care se confundă; se aprinde caseta punctului.',
  kick: K + ' · La final', title: 'Perechile care se confundă', hud: ['din tabelele LP-ului'],
  points: [
    { h: 'Sediul', d: ['miastenia e !!postsinaptică!!; Lambert-Eaton și botulismul sunt presinaptice'] },
    { h: 'Efortul', d: ['în miastenie agravează slăbiciunea; în Lambert-Eaton o ameliorează tranzitoriu (facilitare)'] },
    { h: 'Crizele', d: ['miastenică: fără semne muscarinice; colinergică: fasciculații + !!semne muscarinice!!'] },
    { h: 'Anti-MuSK', d: ['IgG4: nu activează complementul; răspuns slab la anticolinesterazice'] },
    { h: 'Cadrul de citire', d: ['decalat → Duchenne; păstrat → !!Becker!!'] },
    { h: 'CK', d: ['foarte crescută, dar scade în stadiile avansate, când masa musculară e redusă'] },
    { h: 'Gambele', d: ['mari, dar slabe: fibroză + grăsime'] },
  ],
};

export const DECK = {
  id: 'fiziopat-lp01', materie: 'fiziopat', materieNume: 'Fiziopatologie', modul: 2, scurt: 'LP 1',
  titlu: 'LP 1 · Miastenia gravis. Distrofia musculară Duchenne',
  final: [capcane],
};

export const NIVELE = [
  { id: 'mg-baza', titlu: 'Miastenia: ce este', minute: 13, slides: n1, statie: st1 },
  { id: 'mg-mecanism', titlu: 'Miastenia: mecanismul', minute: 13, slides: n2, statie: st2 },
  { id: 'mg-diagnostic', titlu: 'Miastenia: diagnosticul', minute: 14, slides: n3, statie: st3 },
  { id: 'dmd-baza', titlu: 'Duchenne: gena și distrofina', minute: 10, slides: n4, statie: st4 },
  { id: 'dmd-mecanism', titlu: 'Duchenne: mecanismul', minute: 12, slides: n5, statie: st5 },
  { id: 'dmd-diagnostic', titlu: 'Duchenne: diagnosticul', minute: 15, slides: n6, statie: st6 },
];
