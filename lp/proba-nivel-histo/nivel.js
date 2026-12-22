// Logica nivelului de probă: „spui întâi”, stația cu bifat, contorul de stații spuse și cufărul.
// Nimic nu pleacă din browser: contorul stă în localStorage, pe dispozitivul celui care învață.
import { LEVEL } from './slides.js';

export const NVS = { open: false, t0: 0, color: '#ffd24a' };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- ce se păstrează ---------- */
const KEY = 'nv.v1';
let mem = null;
function load() {
  if (mem) return mem;
  try { mem = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { mem = null; }
  if (!mem || typeof mem !== 'object') mem = {};
  mem.total = mem.total || 0; mem.days = mem.days || {}; mem.skins = mem.skins || ['roz']; mem.skin = mem.skin || 'roz'; mem.levels = mem.levels || {};
  return mem;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* fără stocare: contorul ține doar cât e pagina deschisă */ } }
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function streak(days) { let n = 0; const d = new Date(); while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }

/* ---------- culorile din cufăr ---------- */
const SKINS = [
  ['roz', 'Roz', 'comun', '#C2558C', '#F09AC6', '#3A2340'],
  ['albastru', 'Albastru', 'comun', '#4F7FE0', '#9DBBFF', '#1F2A4A'],
  ['verde', 'Verde', 'comun', '#3FA66B', '#8FE0B0', '#1B3A2A'],
  ['portocaliu', 'Portocaliu', 'comun', '#D9772B', '#FFB37A', '#40291A'],
  ['violet', 'Violet', 'comun', '#8B5BD6', '#C9B3FF', '#2C2147'],
  ['turcoaz', 'Turcoaz', 'rar', '#1FA6A6', '#7FE8E0', '#123838'],
  ['lime', 'Lime', 'rar', '#8DB32B', '#D4F07A', '#2B3515'],
  ['magenta', 'Magenta', 'rar', '#D63FB4', '#FF9BE6', '#3F1838'],
  ['argint', 'Argint', 'epic', '#9AA7B8', '#E3EAF2', '#2A3038'],
  ['neon', 'Neon', 'epic', '#19B3EE', '#9FE8FF', '#0F2F40'],
  ['auriu', 'Auriu solid', 'legendar', '#D9A91A', '#FFE27A', '#3D3110'],
];
const ODDS = [['comun', 0.62], ['rar', 0.25], ['epic', 0.10], ['legendar', 0.03]];
function applySkin(id) {
  const s = SKINS.find((x) => x[0] === id) || SKINS[0];
  const r = document.documentElement.style;
  r.setProperty('--histo', s[3]); r.setProperty('--histo-ink', s[4]); r.setProperty('--histo-tint', s[5]);
}
function rollDrop(st) {
  let x = Math.random(), rar = 'comun';
  for (const [n, p] of ODDS) { if (x < p) { rar = n; break; } x -= p; }
  let pool = SKINS.filter((s) => s[2] === rar && !st.skins.includes(s[0]));
  if (!pool.length) pool = SKINS.filter((s) => !st.skins.includes(s[0]));
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

/* ---------- „spui întâi” ---------- */
let opened = false, dir = 1, pts = [], realTitle = '';
let station = null;   // starea stației curente
let lastRun = null;   // rezultatul ultimei stații spuse (pentru slide-ul final)
let fin = null;       // starea slide-ului final

function setDone(cur) {
  document.body.classList.add('nv-done');
  if (realTitle) $('title').textContent = realTitle;
}

export const NV = {
  init() { applySkin(load().skin); },

  // un slide nou a fost randat
  show(cur, pointEls) {
    const s = cur.spec; pts = pointEls; opened = false; station = null; fin = null;
    const b = document.body;
    b.classList.toggle('nv-ask', !!s.ask); b.classList.toggle('nv-blind', s.ask === 'blind');
    b.classList.remove('nv-done', 'nv-hide'); b.classList.toggle('nv-station', !!s.station); b.classList.toggle('nv-fin', !!s.finish);
    realTitle = '';
    if (s.ask && !/\?$/.test(s.title)) { realTitle = s.title; $('title').textContent = 'Spune întâi ce știi, apoi →'; }
    if (cur.i === 0) { const st = load(); if (st.total) $('hud').insertAdjacentHTML('beforeend', `<span class="chip">stații spuse: <b>${st.total}</b></span>`); }
    if (s.station) buildStation(s.station);
    if (s.finish) buildFinish();
  },

  // punctul activ s-a schimbat
  active(pi, cur) {
    const s = cur.spec; if (!s.ask) return;
    const back = dir < 0; dir = 1;
    pts.forEach((e, k) => { if (k <= pi) e.classList.add('seen'); if (k < pi || (back && k <= pi)) e.classList.add('open'); });
    opened = pi < 0 ? false : pts[pi].classList.contains('open');
    document.body.classList.toggle('nv-hide', !opened);
    if (opened && pi === pts.length - 1) setDone(cur);
  },

  // săgeata: true = am consumat-o aici
  step(d, cur) {
    dir = d;
    if (station && stationStep(d)) return true;
    if (fin && finishStep(d)) return true;
    const s = cur.spec;
    if (s.ask && d > 0) {
      const pi = cur.beats[cur.k].i;
      if (pi >= 0 && !opened) {
        opened = true; pts[pi].classList.add('open'); document.body.classList.remove('nv-hide');
        if (pi === pts.length - 1) setDone(cur);
        return true;
      }
    }
    return false;
  },

  // taste în plus la bifat: ↓ sau N = „n-am spus-o”
  key(e) {
    if (station && station.ph === 1 && (e.key === 'ArrowDown' || e.key === 'n' || e.key === 'N')) { e.preventDefault(); answer(false); return true; }
    return false;
  },
};

/* ---------- stația ---------- */
const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
function buildStation(def) {
  station = { def, ph: 0, k: 0, ans: [], t0: performance.now(), secs: 0, tick: 0 };
  const b = $('body'); b.style.zoom = 1;
  b.innerHTML = `<div class="nvst">
    <div class="nvclock"><b id="nvClock">0:00</b><span>din 6:00 de răspuns</span></div>
    <div id="nvMain"></div>
  </div>`;
  renderStation();
  clearInterval(station.tick);
  const me = station;
  me.tick = setInterval(() => { if (station !== me) { clearInterval(me.tick); return; } if (me.ph === 0) { me.secs = (performance.now() - me.t0) / 1000; const c = $('nvClock'); if (c) c.textContent = fmt(me.secs); } }, 250);
}
function renderStation() {
  const m = $('nvMain'); if (!m) return; const st = station, items = st.def.items;
  if (st.ph === 0) {
    m.innerHTML = `<p class="nvlead">Spune cu voce tare tot ce ai spune la stație, fără să te uiți înapoi.</p>
      <ol class="nvord"><li>organul + colorația</li><li>ce vezi la ob. mic</li><li>ce vezi la ob. mare</li><li>DD: o singură lamă, 1 asemănare + 3 diferențe</li></ol>
      <p class="nvgo">Când ai terminat: <b>→</b></p>`;
  } else if (st.ph === 1) {
    const it = items[st.k];
    m.innerHTML = `<div class="nvprog">${st.k + 1} / ${items.length} · ${esc(it[0])}${it[2] ? ' · <i>' + esc(it[2]) + '</i>' : ''}</div>
      <p class="nvitem">${esc(it[1])}</p>
      <div class="nvbtns"><button type="button" class="nvb yes" id="nvYes">Am spus-o <kbd>→</kbd></button><button type="button" class="nvb no" id="nvNo">N-am spus-o <kbd>↓</kbd></button></div>
      <div class="nvdots">${items.map((_, k) => `<span class="${k < st.k ? (st.ans[k] ? 'y' : 'n') : k === st.k ? 'c' : ''}"></span>`).join('')}</div>`;
    $('nvYes').addEventListener('click', () => answer(true)); $('nvNo').addEventListener('click', () => answer(false));
  } else {
    const said = st.ans.filter(Boolean).length; const miss = items.filter((_, k) => !st.ans[k]);
    m.innerHTML = `<div class="nvres"><b>${said}</b> din ${items.length} noțiuni spuse · ${fmt(st.secs)}</div>
      ${miss.length ? `<div class="nvmiss"><span>N-ai spus</span><ul>${miss.map((x) => `<li>${esc(x[1])}</li>`).join('')}</ul></div>` : '<p class="nvlead">Le-ai spus pe toate.</p>'}
      ${st.ans[0] === false ? '<p class="nvwarn">Prima noțiune (organul + colorația) e eliminatorie la examen.</p>' : ''}
      <p class="nvgo">Mai departe: <b>→</b></p>`;
  }
  const body = $('body'); body.scrollTop = 0;
}
function answer(yes) {
  const st = station; if (!st || st.ph !== 1) return;
  st.ans[st.k] = !!yes; st.k++;
  if (st.k >= st.def.items.length) {
    st.ph = 2;
    lastRun = { said: st.ans.filter(Boolean).length, total: st.def.items.length, missed: st.def.items.filter((_, k) => !st.ans[k]).map((x) => x[1]), secs: st.secs, counted: false, chest: false };
  }
  renderStation();
}
function stationStep(d) {
  const st = station;
  if (d > 0) {
    if (st.ph === 0) { st.secs = (performance.now() - st.t0) / 1000; st.ph = 1; st.k = 0; st.ans = []; renderStation(); return true; }
    if (st.ph === 1) { answer(true); return true; }
    return false; // rezultatul → slide-ul final
  }
  if (st.ph === 1 && st.k > 0) { st.k--; st.ans.length = st.k; renderStation(); return true; }
  if (st.ph === 1) { st.ph = 0; st.t0 = performance.now() - st.secs * 1000; renderStation(); return true; }
  if (st.ph === 2) { st.ph = 1; st.k = st.def.items.length - 1; st.ans.length = st.k; lastRun = null; renderStation(); return true; }
  return false;
}

/* ---------- finalul: contorul + cufărul ---------- */
function buildFinish() {
  const st = load();
  NVS.open = false;
  if (lastRun && !lastRun.counted) {
    lastRun.counted = true;
    st.total++; const dk = dayKey(); st.days[dk] = (st.days[dk] || 0) + 1;
    st.levels[LEVEL.id] = { said: lastRun.said, total: lastRun.total, missed: lastRun.missed, at: dk };
    save();
  }
  fin = { can: !!(lastRun && lastRun.counted && !lastRun.chest) };
  const today = st.days[dayKey()] || 0;
  const miss = lastRun ? lastRun.missed : ((st.levels[LEVEL.id] || {}).missed || []);
  $('body').style.zoom = 1;
  $('body').innerHTML = `<div class="nvfin">
    <div class="nvstats">
      <div><b>${st.total}</b><span>stații spuse în total</span></div>
      <div><b>${today}</b><span>azi</span></div>
      <div><b>${streak(st.days)}</b><span>zile la rând</span></div>
    </div>
    <p class="nvnote">Contorul numără stațiile spuse cu voce tare, nu nota.</p>
    <div id="nvDrop" class="nvdrop">${fin.can ? 'Deschide cufărul: <b>→</b>' : 'Cufărul se deschide după o stație spusă.'}</div>
    ${miss.length ? `<div class="nvmiss"><span>De reluat data viitoare</span><ul>${miss.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
    <p class="nvcol" id="nvCol">Culori găsite: ${st.skins.length} din ${SKINS.length}</p>
  </div>`;
}
function finishStep(d) {
  if (d < 0 || !fin.can) return false;
  fin.can = false; lastRun.chest = true;
  const st = load(); const drop = rollDrop(st);
  NVS.t0 = performance.now(); NVS.open = true;
  const box = $('nvDrop');
  if (!drop) { NVS.color = '#ffd24a'; box.innerHTML = 'Ai deja toate culorile.'; return true; }
  NVS.color = drop[3];
  st.skins.push(drop[0]); st.skin = drop[0]; save();
  setTimeout(() => {
    applySkin(drop[0]);
    box.innerHTML = `<span class="nvrar ${drop[2]}">${drop[2]}</span> <b>${esc(drop[1])}</b><small>culoarea nivelurilor s-a schimbat</small>`;
    const c = $('nvCol'); if (c) c.textContent = `Culori găsite: ${st.skins.length} din ${SKINS.length}`;
  }, 700);
  return true;
}
