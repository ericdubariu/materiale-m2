# Ghid: motorul comun pentru deck-urile pe niveluri

Pentru chaturile care fac sau convertesc deck-uri în `lp/<deck>/`. Regulile de conținut rămân cele din skill-ul `materiale-animate-site` (secțiunile 0A, 1, 3) și din `tools/BRIEF_nivele.md`. Aici e doar cum folosești motorul.

**Pe scurt:** motorul, tema de culori, harta, stația, runda de stații, modul în doi, evidența (timp, niveluri, stații) și cufărul cu realizări există o singură dată, în `comun/`. Un deck pe niveluri **nu mai are** `engine.js`, `kit2d.js`, `atlas.js`, CSS sau culori proprii. Tu scrii conținutul (`slides.js`) și desenele (`scenes2d.js`). Modelul gata făcut: `lp/histo-lp03-nivele/`.

## Cine ține ce

| Loc | Cine îl atinge |
|---|---|
| `lp/<deck>/` (slides.js, scenes2d.js, deck.js, index.html, img/) | chatul materiei |
| `baza.json`, rândul materiei tale | chatul materiei (vezi „Pe ce se bazează”) |
| `comun/`, `index.html`, `cifre.html`, `decks.json`, `tools/` | chatul care ține site-ul. Nu modifica nimic aici. |

Dacă îți lipsește ceva din motor (un tip de stație, un câmp, un desen comun), nu-l cârpești în deck și nu copiezi motorul: scrii ce-ți trebuie în raportul tău, ca să intre în `comun/` pentru toată lumea.

Deck-urile vechi (cu motorul copiat în folder) merg în continuare neschimbate. Se convertesc pe rând, în ordinea din calendar.

**Unde pui deck-ul convertit:** într-un folder nou, `lp/<materie>-lpNN-nivele/`. Când e gata, chatul care ține site-ul îl trece în `decks.json` (pagina principală îl deschide pe el), iar folderul vechi rămâne doar ca redirecționare, ca linkurile vechi să meargă.

## Fișierele unui deck

```
lp/<deck>/
  index.html     10 rânduri, copiat din model; schimbi <title> și data-materie
  deck.js        3 rânduri, copiat din model, neschimbat
  slides.js      GLOS, TERMS, slide-urile, DECK, NIVELE
  scenes2d.js    SCENES (desenele deck-ului)
  img/           pozele (JPEG ≤1600 px, q85)
  data.json      îl scrie check_deck.py
```

`index.html`:
```html
<link rel="stylesheet" href="../../comun/tema.css">
<link rel="stylesheet" href="../../comun/deck.css">
<body data-materie="histo">   <!-- genetica | histo | farma | fizio | anatopat | fiziopat -->
<script type="module">
import { porneste } from '../../comun/motor.js';
import * as deck from './deck.js';
porneste(deck);
</script>
```

## slides.js

Slide-urile se scriu exact ca până acum (`scene`, `kick`, `title`, `hud`, `points`, `why`, `xtra`, `warn`, `say`, `table`, `script`, `insets`, `anim`, `spec`, `beatDur`; `!!roșu!!`, `**bold**`). Detaliile câmpurilor: `tools/BRIEF_deck.md`. Diferențele:

- Fiecare slide are un `id` unic în deck (stațiile trimit la el). În model se pune automat din numele scenei.
- Nu mai există copertă, slide de „Start recapitulare” și secțiune de recapitulare: harta ține loc de copertă, runda de stații ține loc de recapitulare.
- Slide-urile nu mai stau într-o listă plată exportată. Le grupezi în `NIVELE`.

```js
export const DECK = {
  id: 'histo-lp03',            // id STABIL, ales o dată și neschimbat: cu el se ține evidența pe dispozitive
  materie: 'histo', materieNume: 'Histologie', modul: 2,
  scurt: 'LP 3',               // apare în kicker-ul stațiilor
  titlu: 'LP 3 · Sistemul nervos: …',
  final: [slideCapcane],       // opțional: slide-uri arătate după runda de stații (tabelul, capcanele)
};

export const NIVELE = [
  { id: 'baza', titlu: 'Baza: …', minute: 5, slides: [ … ], statie: null },   // nivel scurt, fără stație
  { id: 'cerebel', titlu: 'Cerebelul', minute: 14, slides: [ … ], statie: { … } },
];
```

- `id`-ul nivelului e și el stabil (nu-l schimba după publicare). `titlu` scurt, cum apare pe hartă. `minute` = estimarea ta; timpul real îl măsoară site-ul.
- Un nivel = 10–15 minute, întreg (o lamă, o clasă, un experiment, un tip de problemă). 2–6 niveluri pe LP.
- Link direct la un nivel: `…/index.html#n2`. Runda de stații a deck-ului: `#runda`. `#sN` merge în continuare (al N-lea ecran, cu hartă și stații numărate).

## Stația (sarcina spusă de la finalul nivelului)

```js
statie: {
  scena: { scene: 'atlas', sceneOpts: { img: 'cb1', W: 1390, H: 916, marks: [] } },  // ce se vede cât vorbești
  titlu: 'Spune cu voce tare, ca la examen',      // opțional
  enunt: 'Cazul sau problema, dacă stația are un enunț',  // opțional; acceptă !!roșu!! și **bold**
  ordine: ['organul + colorația', 'ce vezi la ob. mic', 'ce vezi la ob. mare', 'DD: …'],  // pașii fișei, afișați cât vorbești
  secunde: 360,                                    // timpul de răspuns de la examen (ceasul arată „din 6:00”)
  abrevieri: 'ob. DD HE OSPE',                     // abrevierile din stație, ca să apară explicate jos
  presupus: 'Formatul stației nu e confirmat de disciplină.',   // opțional, un rând
  items: [
    { g: 'Recunoașterea', t: 'cerebel, colorație HE', la: 'cbLow', elim: true },
    { g: 'Ob. mic', t: 'cele 3 straturi: molecular, Purkinje, granular', la: 'cbLow' },
    …
  ],
  grile: [ { q: 'Enunțul grilei', opts: ['A…', 'B…', 'C…', 'D…'], corecte: [0, 2], de: 'de ce, într-un rând' } ],  // opțional
}
```

- `scena` = orice scenă a deck-ului sau `atlas` (comună). La Histologie: poza reală **fără cercuri** (`marks: []`). La Farmacologie: scena cazului. La Genetică: arborele sau formula. Fără `scena`, apare un microfon.
- `items` = noțiunile de bifat, în ordinea baremului. Vin doar din materialul oficial (fișă, barem, ce se punctează în LP). `g` = grupul (cum îl numește fișa), `t` = noțiunea, scurt, cum ai spune-o. Maximum 24; bine sunt 10–17.
  - `la` = `id`-ul slide-ului din același nivel unde se învață noțiunea. După rundă se recitesc doar slide-urile noțiunilor nespuse, deci pune-l la fiecare noțiune.
  - `elim: true` pe noțiunea eliminatorie. `presupus: true` pe o noțiune care nu vine dintr-un barem oficial.
- `grile` (Genetică: 2–3 grile din testele vechi): apar după bifat, una câte una; fiecare se numără ca o noțiune.
- În textul stației nu scrie nimic care dă răspunsul de recunoaștere: în rundă stațiile vin amestecate și fără numele nivelului.
- Nu se dau puncte și nu se calculează notă. Nu adăuga așa ceva.

Formatul pe materii e în `BRIEF_nivele.md` (Histo: stația lamei; Farma: fișa de barem + un caz întors; Fizio: traseu sau calcul nou; Genetică: problemă + grile).

## scenes2d.js

```js
import { OUT, OUTA, clamp, ease, paint, blob, field, glowRing, arrow } from '../../comun/kit2d.js';
import { cul, pal } from '../../comun/tema.js';

function scenaMea({ spec, img }) {     // img('nume') = poza img/nume.jpg din folderul deck-ului
  return { home, cams, anchors, labels, phase, draw(g, t, b) { … } };
}
export const SCENES = { scenaMea, … };   // atlas și mosaic NU se mai exportă: le dă motorul
```

- API-ul scenelor e cel vechi (`home`, `cams`, `anchors`, `labels`, `phase`, `draw(g, t, {i, bt, bd, k})`).
- Dacă scena ta încarcă poze, folosește `img` primit ca parametru, nu `new Image()` cu cale scrisă de mână (în runda peste mai multe deck-uri, pagina e în alt folder).
- **Culori:** fundalul scenei e negru și îl pune motorul; nu mai desena fundal. Contur alb pe negru (`OUTA`); în interiorul unui câmp deschis la culoare (`field`, câmpul de microscop) rămâne conturul închis (`OUT`). Culorile le iei din temă: `cul('albastru')`, `cul('verde')`, `cul('galben')`, `cul('portocaliu')`, `cul('violet')`, `cul('roz')`, `cul('acc')` (culoarea materiei), sau `pal(k)` pentru a k-a culoare din paletă. Aceeași structură are aceeași culoare în tot deck-ul.
- Rămân neschimbate culorile consacrate (HE, arteră/venă) și pozele reale. Roșul nu se folosește pe desen cu sensul „important”.
- La conversia unui deck vechi: `bgFill(g, '#2e1838', …)` și celelalte fundaluri închise devin negru; accentele roz-violet ale vechii teme devin culori din paletă.

## Ce face motorul singur (nu scrii nimic pentru astea)

Harta nivelurilor (primul ecran), progresul nivelului sub kicker, stația cu ceas și bifat, trecerea cu o tastă în nivelul următor, „Doar citit” (fără stații), runda de stații (`#runda` și, peste mai multe deck-uri, `comun/runda.html?d=<folder>,<folder>`), modul în doi cu cod, finalul de repriză („Gata pe azi”: cât ai învățat, cufărul cu realizările deblocate, ce e de reluat), varianta pe verticală pentru telefon, butoanele înainte/înapoi pe ecrane tactile, selectorul de slide-uri, abrevierile și termenii de jos.

Evidența (timp activ, niveluri terminate, stații spuse, realizări) stă pe dispozitiv și trece numai prin `comun/date.js`. Deck-ul nu scrie în `localStorage`.

Realizările din cufăr sunt în `comun/realizari.js` (lista de pornire: `research/realizari.md` din repo-ul privat). Deck-ul nu are nimic de făcut pentru ele: se calculează din evidență. Stelele din fundal sunt doar pe ecranele de interfață (pagina principală, cifrele, albumul, harta, cufărul); pe slide-uri fundalul e negru pur și scenele nu desenează stele.

## Verificare și predare

1. `python3 tools/check_deck.py lp/<deck> --src <sursa>` până iese curat. Ecranele făcute de motor (hartă, stații, final) sunt sărite la regulile de roșu și abrevieri. Scrie `data.json`, acum și cu `levels` (id, titlu, minute, `de`–`pana` = intervalul de ecrane al nivelului, câte noțiuni are stația, linkul `#nN`), din care citește skill-ul `calendar-studiu`.
2. `--sheet` și te uiți la foi; plus o trecere cap-coadă în browser, pe lat și pe un ecran de telefon ținut vertical (390×844): un nivel întreg, stația, runda.
3. Verificatorul independent primește în plus lista `items` a fiecărei stații: fiecare noțiune trebuie să fie în slide-urile nivelului și `la` să trimită la slide-ul corect.
4. În raport: id-ul deck-ului, nivelurile (titlu, minute, câte slide-uri, câte noțiuni), ce ți-a lipsit din motor. Chatul care ține site-ul rulează `python3 tools/nivele_in_decks.py` și trece deck-ul în `decks.json`.

## „Pe ce se bazează” (`baza.json`)

Nota publică de sub titlul fiecărei materii, cu două părți separate, **LP** și **Curs**. O scrii din secțiunea „Rezumat public” a dosarului de cercetare al materiei și o actualizezi odată cu el. Atingi doar cheia materiei tale.

```json
"farma": {
  "lp": {
    "surse": ["Materialele oficiale de LP ale disciplinei (LP 1–6)", "Tematica oficială OSPE", "Baremele OSPE de la Modulul 1"],
    "adancime": "Ce s-a citit integral și ce parțial, în 1–3 fraze.",
    "verificare": "Cum s-a verificat: verificator separat, a doua sursă a facultății.",
    "data": "2026-12-19",
    "presupus": ["Forma stației pentru Modulul 2 nu e confirmată."]
  },
  "curs": { "nota": "Pe site nu sunt materiale de curs la Farmacologie." }
}
```

- `surse`, `presupus`: liste. `adancime`, `verificare`: text sau listă. `data`: ultima cercetare, `AAAA-LL-ZZ`. Orice câmp poate lipsi. Dacă o parte n-are materiale, pui doar `nota`.
- Fără nume de persoane sau de grupuri, fără fișiere oficiale, nimic personal. Cinstit: unde cercetarea a fost subțire, scrii asta.
- Pe site apare sub butonul „Pe ce se bazează” din dreptul materiei; pe telefon cele două părți stau una sub alta.
