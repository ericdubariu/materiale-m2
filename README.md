# Materiale animate · Modulul 2

Site: https://ericdubariu.github.io/materiale-m2/ (GitHub Pages, din rădăcina branch-ului `main`).

Materialele animate pentru Modulul 2 („Neuroștiințe și mișcare”), anul 2 Medicină Generală, UMFST Târgu Mureș.

- `index.html`: pagina de start (Învățat · Exersat · Calendarul examenelor).
- `decks.json`: lista deck-urilor (`subj`, `tip` = lp / curs, `modul`, `ord`).
- `examene.json`: calendarul examenelor; se actualizează când se schimbă o dată (`data: null` = „dată de confirmat”).
- `lp/<id>/`: câte un deck animat (motorul `engine.js` + `kit2d.js`, conținutul în `slides.js`, scenele în `scenes2d.js` și modulele lor).
- `tools/`: verificarea deck-urilor (`check_deck.py`), brief-urile și scripturile de lucru.
- `sim_src/`: sursa simulărilor de examen; se construiesc cu `python3 sim_src/build_site.py` când există întrebări pentru Modulul 2.

## Motorul comun și deck-urile pe niveluri
- `comun/` = motorul deck-urilor pe niveluri, tema de culori, harta, stația, runda de stații, modul în doi, evidența de pe dispozitiv, realizările din cufăr, fundalul cu stele al interfeței. Există o singură dată; deck-urile nu îl copiază.
- Cum se scrie un deck pe niveluri: `tools/GHID_motor_nivele.md`. Modelul: `lp/histo-lp03-nivele/`.
- `nou.html` = pagina principală nouă (în previzualizare; `index.html` rămâne cea veche până la aprobare). `cifre.html` = pagina de cifre și rezumatul modulului. `baza.json` = nota „Pe ce se bazează” a fiecărei materii.
- Deck-urile cu motorul copiat în folder (cele neconvertite) merg neschimbate.
