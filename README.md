# Materiale animate · Modulul 2

Site: https://ericdubariu.github.io/materiale-m2/ (GitHub Pages, din rădăcina branch-ului `main`).

Materialele animate pentru Modulul 2 („Neuroștiințe și mișcare”), anul 2 Medicină Generală, UMFST Târgu Mureș. Modulul 1 rămâne pe https://ericdubariu.github.io/materiale-animate/.

- `index.html`: pagina de start (Învățat · Exersat · Calendarul examenelor).
- `decks.json`: lista deck-urilor (`subj`, `tip` = lp / curs, `modul`, `ord`).
- `examene.json`: calendarul examenelor; se actualizează când se schimbă o dată (`data: null` = „dată de confirmat”).
- `lp/<id>/`: câte un deck animat (motorul `engine.js` + `kit2d.js`, conținutul în `slides.js`, scenele în `scenes2d.js` și modulele lor).
- `tools/`: verificarea deck-urilor (`check_deck.py`), brief-urile și scripturile de lucru.
- `sim_src/`: sursa simulărilor de examen; se construiesc cu `python3 sim_src/build_site.py` când există întrebări pentru Modulul 2.
