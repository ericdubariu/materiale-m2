#!/usr/bin/env python3
"""Trece nivelurile deck-urilor convertite în decks.json (câmpul `nivele`), din data.json-ul scris de check_deck.py.

  python3 tools/nivele_in_decks.py

Pentru fiecare deck din decks.json: dacă folderul lui (sau folderul din `nivele.path`, cât timp varianta pe niveluri stă
într-un folder separat) are `levels` în data.json, scrie `nivele = {id, path, lista: [[id, titlu, minute, noțiuni în stație]], sub?}`.
`id` = DECK.id din slides.js (id-ul stabil al deck-ului, cu care se ține evidența). Pagina principală citește de aici
câte niveluri are fiecare material și care au stația spusă. Rulează-l după `check_deck.py`, înainte de commit.
"""
import json, re
from pathlib import Path
root = Path(__file__).resolve().parent.parent
dj = json.loads((root / 'decks.json').read_text(encoding='utf-8'))
n = 0
for d in dj['decks']:
    path = (d.get('nivele') or {}).get('path') or d['path']
    folder = root / Path(path).parent
    data = folder / 'data.json'
    if not data.exists(): continue
    lv = json.loads(data.read_text(encoding='utf-8')).get('levels')
    if not lv: continue
    m = re.search(r"export const DECK = \{\s*id: '([^']+)'", (folder / 'slides.js').read_text(encoding='utf-8'))
    old = d.get('nivele') or {}
    d['nivele'] = {'id': m.group(1) if m else d['id'], 'path': path, 'lista': [[x['id'], x['titlu'], x.get('minute') or 0, x.get('statie') or 0] for x in lv]}
    if old.get('sub'): d['nivele']['sub'] = old['sub']
    n += 1
(root / 'decks.json').write_text(json.dumps(dj, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f'{n} deck-uri pe niveluri trecute în decks.json')
