// MOTORUL COMUN al deck-urilor pe niveluri. Un singur exemplar pentru tot site-ul: deck-urile NU îl copiază.
// Un deck = lp/<id>/index.html (10 rânduri) + deck.js (DECK, NIVELE, GLOS, TERMS, SCENES). Vezi tools/GHID_motor_nivele.md.
// Motorul face: ecranul 16:9 (și varianta pe verticală pentru telefon), textul din stânga, scena din dreapta, navigarea.
// Nivelurile (harta, stația, runda de stații, modul în doi, finalul de repriză) sunt în nivele.js.
import { clamp } from './kit2d.js';
import { atlas, mosaic } from './atlas.js';
import { D } from './date.js';
import { aplicaCuloare } from './tema.js';
import { creeazaNivele, SCENE_NIVELE } from './nivele.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// !!text!! = ROȘU: doar ce dă puncte la examen (1–4 pe slide); **text** = bold alb
export const md = (s) => esc(s).replace(/!!(.+?)!!/g, '<b class="key">$1</b>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const plain = (s) => String(s || '').replace(/\*\*|!!/g, '').replace(/<[^>]+>/g, '');

const SABLON = `
<div id="fit"><div id="stage">
  <section id="well" aria-label="Scena">
    <canvas id="gl"></canvas><div id="ov"></div><div id="hud"></div><div id="phase"></div><div id="photos"></div>
    <div id="ctl" class="ctl">
      <button class="tb" id="mapBtn" type="button" title="Harta nivelurilor (H)">Harta</button>
      <button class="tb" id="selBtn" type="button" title="Toate slide-urile">Slide-uri</button>
      <button class="tb" id="endBtn" type="button" title="Gata pe azi (G)">Gata pe azi</button>
      <button class="tb" id="fsBtn" type="button" title="Ecran complet (F)">Ecran complet</button>
    </div>
    <div id="stepInfo"></div>
  </section>
  <section id="txt">
    <button id="pg" type="button" title="Alege slide-ul"></button>
    <div id="kick"></div><div id="prog" aria-hidden="true"></div>
    <h1 id="title"></h1>
    <div id="body"></div>
    <div id="foot"></div>
  </section>
  <div id="navb"><button type="button" id="nvPrev" aria-label="Înapoi">‹</button><button type="button" id="nvNext" aria-label="Înainte">›</button></div>
</div></div>
<div id="sel" hidden><div id="selIn" role="dialog" aria-label="Alege slide-ul"><div id="selHead"><h2 id="selTitle">Slide-uri</h2><button id="selClose" type="button">Închide</button></div><div id="selList"></div></div></div>`;

export function porneste(deckSauLista, opt = {}) {
  const LISTA = (Array.isArray(deckSauLista) ? deckSauLista : [deckSauLista]).map((d) => ({ ...d, BAZA: d.BAZA || new URL('./', location.href).href }));
  document.body.insertAdjacentHTML('afterbegin', SABLON);
  if (!document.body.dataset.materie) document.body.dataset.materie = LISTA[0].DECK.materie || 'histo';
  aplicaCuloare(D.culoare());

  const $ = (id) => document.getElementById(id);
  const stage = $('stage'), well = $('well'), canvas = $('gl'), ov = $('ov');
  const solo = window.parent === window;
  if (solo) document.body.classList.add('solo');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tactil = matchMedia('(pointer: coarse)').matches;
  if (tactil) document.body.classList.add('tactil');
  let QUAL = /[?&]lite\b/.test(location.search) ? 0.6 : 1;
  const LITE = QUAL < 1;

  /* ---------- pozele: din folderul img/ al deck-ului din care vine slide-ul ---------- */
  const IMG = {};
  const imgDin = (baza) => (n) => { const u = new URL(`img/${n}.jpg`, baza).href; if (!IMG[u]) { const i = new Image(); i.src = u; IMG[u] = i; } return IMG[u]; };
  LISTA.forEach((d) => { d.img = imgDin(d.BAZA); d.SC = { atlas, mosaic, ...SCENE_NIVELE, ...(d.SCENES || {}) }; });
  const dk = (s) => LISTA[s._dk || 0];

  /* ---------- lista de slide-uri: o construiește nivele.js (hartă, niveluri, stații, final) ---------- */
  let FLAT = [];
  const cache = new Map();
  let cur = null; // {i, spec, sc, beats, k, bt, t}

  /* ---------- încadrarea: 1280×720 pe lat; pe verticală (telefon) scena sus, textul jos ---------- */
  let SCALE = 1, PORTRET = false;
  function fit() {
    const w = innerWidth, h = innerHeight;
    PORTRET = w / h < 0.82;
    document.body.classList.toggle('portret', PORTRET);
    let W = 1280, H = 720;
    if (PORTRET) { SCALE = clamp(w / 440, 0.8, 1.3); W = w / SCALE; H = h / SCALE; } else SCALE = Math.min(w / W, h / H);
    stage.style.width = W + 'px'; stage.style.height = H + 'px';
    stage.style.transform = `scale(${SCALE})`;
    resize();
    if (cur) { try { autoFit(); } catch { /* încă nu e randat */ } }
  }

  /* ---------- canvas ---------- */
  const g = canvas.getContext('2d');
  let wellW = 724, wellH = 676, DPR = 1, lastKey = '';
  const camS = { x: 500, y: 467, z: 1 };
  function resize() {
    wellW = well.clientWidth || 724; wellH = well.clientHeight || 676;
    DPR = Math.min(2.5, Math.max(1, (window.devicePixelRatio || 1) * SCALE * QUAL));
    const key = `${wellW}x${wellH}@${DPR.toFixed(3)}`;
    if (key === lastKey) return;
    lastKey = key;
    canvas.width = Math.round(wellW * DPR); canvas.height = Math.round(wellH * DPR);
    if (cur) frame(0);
  }

  /* ---------- rândul gri de jos: abrevierile și termenii grei folosiți pe slide ---------- */
  function glossFor(spec) {
    const { GLOS = [], TERMS = [] } = dk(spec);
    const parts = [spec.kick, spec.title, spec.why, spec.xtra, spec.say, spec.warn, spec.hud && spec.hud.join(' '), spec.extraText];
    (spec.points || []).forEach((p) => parts.push(p.h, ...(p.d || [])));
    (spec.script || []).forEach((p) => parts.push(p.tm, p.tx));
    if (spec.table) parts.push(spec.table.head.join(' '), spec.table.rows.flat().join(' '));
    (spec.photos || []).forEach((p) => parts.push(p.cap));
    const all = plain(parts.filter(Boolean).join(' \n '));
    const out = [];
    for (const [k, v] of GLOS) {
      const re = new RegExp('(^|[^\\p{L}\\p{N}])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\p{N}])', 'u');
      if (re.test(all)) out.push(`${k} = ${v}`);
    }
    const terms = [];
    for (const [stem, term, def] of TERMS) {
      const re = new RegExp('(^|[^\\p{L}])' + stem, 'iu');
      if (re.test(all) && !terms.some((x) => x[0] === term)) terms.push([term, def]);
    }
    return { abbr: out.join(' · '), terms };
  }

  /* ---------- textul ---------- */
  let pointEls = [], secEls = [], rowEls = [];
  function renderText(i) {
    const s = FLAT[i];
    document.body.classList.toggle('script', s.layout === 'script');
    document.body.classList.toggle('wide', s.scene === 'atlas' || s.scene === 'mosaic' || !!s.lat);
    document.body.dataset.fel = s._k || 'slide';
    $('kick').textContent = s.kick || '';
    $('title').textContent = s.title || '';
    const b = $('body'); b.innerHTML = ''; b.style.zoom = 1;
    pointEls = []; secEls = []; rowEls = [];
    if (s.points && s.points.length) {
      const ul = document.createElement('ol'); ul.id = 'pts';
      s.points.forEach((p, k) => {
        const li = document.createElement('li'); li.className = 'pt';
        li.innerHTML = `<span class="n">${k + 1}</span><div><h3>${md(p.h)}</h3>${(p.d || []).map((x) => `<p>${md(x)}</p>`).join('')}</div>`;
        ul.appendChild(li); pointEls.push(li);
      });
      b.appendChild(ul);
    }
    if (s.script) {
      const box = document.createElement('div'); box.className = 'script';
      s.script.forEach((p) => {
        const d = document.createElement('div'); d.className = 'sec';
        d.innerHTML = `<div class="tm">${esc(p.tm)}<small>${esc(p.at || '')}</small></div><p>${md(p.tx)}</p>`;
        box.appendChild(d); secEls.push(d);
      });
      b.appendChild(box);
    }
    if (s.table) {
      const t = document.createElement('table'); t.className = 'rt';
      t.innerHTML = `<thead><tr>${s.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody>`;
      b.appendChild(t); rowEls = [...t.querySelectorAll('tbody tr')];
    }
    for (const [cls, key, h] of [['why', 'why', 'De ce?'], ['xtra', 'xtra', 'De știut'], ['say', 'say', 'La oral spui așa'], ['warn', 'warn', 'Capcană']]) {
      if (!s[key]) continue;
      const d = document.createElement('div'); d.className = 'box ' + cls;
      d.innerHTML = `<span class="h">${h}</span>${md(s[key])}`;
      b.appendChild(d);
    }
    const gl = glossFor(s);
    $('foot').innerHTML = (gl.abbr ? `<div>${esc(gl.abbr)}</div>` : '') + (gl.terms.length ? `<div class="terms">${gl.terms.map(([t, d]) => `<b>${esc(t)}</b> = ${esc(d)}`).join(' · ')}</div>` : '');
    $('hud').innerHTML = (s.hud || []).map((h) => `<span class="chip">${h}</span>`).join('');
    const ph = $('photos'); ph.innerHTML = '';
    if (!s.insets) (s.photos || []).forEach((p) => {
      const d = document.createElement('div'); d.className = 'ph';
      d.innerHTML = `<img src="${esc(new URL(`img/${p.img}.jpg`, dk(s).BAZA).href)}" alt=""><span>${esc(p.cap)}</span>`;
      ph.appendChild(d);
    });
    NV.text(s, i);           // harta, stația, finalul își scriu singure corpul; pe slide-urile obișnuite pune doar progresul nivelului
    autoFit();
  }
  function autoFit() {
    const body = $('body'); if (!cur && !body) return;
    if (body.dataset.fix) { body.style.zoom = 1; body.scrollTop = 0; updMore(); return; } // ecranele de nivel au mărimea lor
    body.scrollTop = 0;
    let z = PORTRET ? 1.12 : 1.3; const min = PORTRET ? 1 : 0.62; body.style.zoom = z;
    let guard = 0;
    while (body.scrollHeight > body.clientHeight + 1 && z > min && guard++ < 40) { z -= 0.02; body.style.zoom = z; }
    body.dataset.zoom = z.toFixed(2);
    body.scrollTop = 0; updMore();
  }
  function updMore() {
    const b = $('body'), t = $('txt'); if (!b || !t) return;
    const more = b.scrollHeight - b.clientHeight - b.scrollTop > 3;
    t.classList.toggle('more', more);
    let h = $('moreHint');
    if (!h) { h = document.createElement('div'); h.id = 'moreHint'; h.textContent = '↓ mai e text'; t.appendChild(h); }
    if (more) { const br = b.getBoundingClientRect(), tr = t.getBoundingClientRect(), s = tr.width / (t.offsetWidth || 1) || 1; h.style.top = ((br.bottom - tr.top) / s - 28) + 'px'; }
  }
  function keepVisible(el) {
    const b = $('body'); if (!el || b.scrollHeight <= b.clientHeight + 1) return;
    const br = b.getBoundingClientRect(), er = el.getBoundingClientRect();
    const r = b.clientHeight / (br.height || 1), pad = 10;
    let d = 0;
    if (er.bottom > br.bottom - 24) d = Math.min(er.bottom - br.bottom + 24, er.top - br.top - pad);
    else if (er.top < br.top) d = er.top - br.top - pad;
    if (Math.abs(d) < 1) return;
    b.scrollTo({ top: Math.max(0, b.scrollTop + d * r), behavior: reduced ? 'auto' : 'smooth' });
  }

  /* ---------- scene ---------- */
  let badgeEls = [], labelEls = [];
  const gol = () => ({ home: { x: 500, y: 467, z: 1 }, anchors: [], draw() {} });
  function buildScene(i) {
    if (cache.has(i)) return cache.get(i);
    const spec = FLAT[i], d = dk(spec);
    let sc;
    try { sc = (d.SC[spec.scene] || gol)({ spec, img: d.img, baza: d.BAZA, nv: NV }); } catch (e) { console.error('scena', spec.scene, e); sc = gol(); }
    sc.W = sc.W || 1000; sc.H = sc.H || 934;
    cache.set(i, sc);
    return sc;
  }
  function warmNeighbours(i) {
    for (const k of [i - 1, i + 1]) { const s = FLAT[k]; if (!s) continue; const im = dk(s).img; (s.photos || []).forEach((p) => im(p.img)); (s.insets || []).forEach((p) => p && im(p.img)); buildScene(k); }
  }
  function beatsFor(spec) {
    const n = spec.script ? spec.script.length : spec.table ? spec.table.rows.length : (spec.points || []).length;
    const list = [];
    if (!spec.noIntro || !n) list.push({ i: -1 });
    for (let k = 0; k < n; k++) list.push({ i: k });
    return list;
  }
  const camFor = (sc, i) => (i >= 0 && sc.cams && sc.cams[i]) || sc.home || { x: sc.W / 2, y: sc.H / 2, z: 1 };

  function show(i, o = {}) {
    i = Math.max(0, Math.min(FLAT.length - 1, i));
    const same = cur && cur.i === i && !o.refa;
    const spec = FLAT[i], prev = cur;
    if (!same) {
      cur = { i, spec, sc: null, beats: beatsFor(spec), k: 0, bt: 0, t: 0 };
      NV.inainte(cur, prev);   // (jurnalul: nivel citit) + pregătește starea ecranelor de nivel
      renderText(i);
      resize();
      cur.sc = buildScene(i);
      for (const k of [...cache.keys()]) if (Math.abs(k - i) > 2) cache.delete(k);
      buildOverlay();
    }
    cur.k = o.atEnd ? cur.beats.length - 1 : 0; cur.bt = 0;
    const c = camFor(cur.sc, cur.beats[cur.k].i);
    camS.x = c.x; camS.y = c.y; camS.z = c.z;
    setActive(cur.beats[cur.k].i);
    if (!same) {
      if (!o.fromParent && !solo) parent.postMessage({ type: 'lp3d-nav', i }, '*');
      warmNeighbours(i);
      frame(0);
    }
  }
  // săgeata dreapta: punctul următor; după ultimul punct, slide-ul următor
  function step(d) {
    if (!cur) return;
    activ();
    if (NV.pas(d, cur)) return;
    const nk = cur.k + d;
    if (nk >= 0 && nk < cur.beats.length) { cur.k = nk; cur.bt = 0; setActive(cur.beats[nk].i); return; }
    if (d > 0 && cur.i < FLAT.length - 1) show(cur.i + 1);
    else if (d < 0 && cur.i > 0) show(cur.i - 1, { atEnd: true });
  }
  function buildOverlay() {
    ov.innerHTML = ''; badgeEls = []; labelEls = [];
    const sc = cur.sc;
    (sc.anchors || []).forEach((a, k) => {
      if (!a) { badgeEls.push(null); return; }
      const b = document.createElement('div'); b.className = 'badge'; b.textContent = String(k + 1);
      ov.appendChild(b); badgeEls.push(b);
    });
    (sc.labels || []).forEach((l) => {
      const e = document.createElement('div'); e.className = 'lbl' + (l.cls ? ' ' + l.cls : ''); e.innerHTML = l.html;
      ov.appendChild(e); labelEls.push(e);
    });
  }
  function setActive(pi) {
    pointEls.forEach((e, k) => e.classList.toggle('on', k === pi));
    secEls.forEach((e, k) => e.classList.toggle('on', k === pi));
    rowEls.forEach((e, k) => e.classList.toggle('on', k === pi));
    badgeEls.forEach((e, k) => e && e.classList.toggle('on', k === pi));
    $('phase').textContent = (cur.sc.phase ? cur.sc.phase(pi) : '') || '';
    const el = pointEls[pi] || secEls[pi] || rowEls[pi];
    if (el) keepVisible(el);
    $('stepInfo').textContent = cur.beats.length > 1 ? `${Math.max(0, cur.k)} / ${cur.beats.length - 1}` : '';
  }

  // lume → ecran (pixeli CSS în scenă)
  function view() { const s = Math.min(wellW / cur.sc.W, wellH / cur.sc.H) * camS.z; return { s, ox: wellW / 2 - camS.x * s, oy: wellH / 2 - camS.y * s }; }
  function project(a) {
    const p = typeof a === 'function' ? a() : a; const v = view();
    const x = v.ox + p[0] * v.s, y = v.oy + p[1] * v.s;
    return { x, y, vis: x > -6 && x < wellW + 6 && y > -6 && y < wellH + 6 };
  }
  let insRect = null;
  const inIns = (x, y, mx, my) => insRect && x > insRect.x - mx && x < insRect.x + insRect.w + mx && y > insRect.y - my && y < insRect.y + insRect.h + my;
  function placeOverlay() {
    const sc = cur.sc; const pi = cur.beats[cur.k].i;
    (sc.anchors || []).forEach((a, k) => {
      const e = badgeEls[k]; if (!e) return;
      const p = project(a);
      const x = Math.max(18, Math.min(wellW - 18, p.x)), y = Math.max(18, Math.min(wellH - 18, p.y));
      e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)` + (k === pi ? ' scale(1.22)' : '');
      e.style.opacity = p.vis && !inIns(x, y, 14, 14) ? 1 : 0;
    });
    (sc.labels || []).forEach((l, k) => {
      const e = labelEls[k];
      const p = project(l.at);
      const x = Math.max(70, Math.min(wellW - 70, p.x + (l.dx || 0))), y = Math.max(16, Math.min(wellH - 16, p.y + (l.dy || 0)));
      const on = p.vis && (!l.beats || l.beats.includes(pi)) && !inIns(x, y, (e.offsetWidth || 160) / 2, (e.offsetHeight || 24) / 2);
      e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
      e.classList.toggle('dim', !on);
    });
  }

  /* ---------- calitate adaptivă ---------- */
  let pf = { n: 0, t0: 0 };
  function perf(now) {
    if (!pf.t0) { pf.t0 = now; pf.n = 0; return; }
    pf.n++;
    if (now - pf.t0 > 2000) {
      const fps = pf.n * 1000 / (now - pf.t0); pf.t0 = now; pf.n = 0;
      if (fps < 28 && QUAL > 0.55) { QUAL = Math.max(0.55, QUAL - 0.15); lastKey = ''; resize(); }
      else if (fps > 55 && QUAL < 1 && !LITE) { QUAL = Math.min(1, QUAL + 0.1); lastKey = ''; resize(); }
    }
  }

  /* ---------- bucla ---------- */
  let last = performance.now(), visible = true, paused = false, tActiv = performance.now();
  const activ = () => { tActiv = performance.now(); };
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });
  function frame(dt) {
    if (!cur || !cur.sc) return;
    const b = cur.beats[cur.k], sc = cur.sc;
    const c = camFor(sc, b.i);
    const f = dt > 0 ? 1 - Math.exp(-dt * (sc.camSpeed || 3)) : 0;
    camS.x += (c.x - camS.x) * f; camS.y += (c.y - camS.y) * f; camS.z += (c.z - camS.z) * f;
    const v = view();
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.fillStyle = '#000'; g.fillRect(0, 0, wellW, wellH);
    g.save(); g.translate(v.ox, v.oy); g.scale(v.s, v.s);
    try { sc.draw(g, cur.t, { i: b.i, bt: cur.bt, bd: cur.spec.beatDur || sc.beatDur || 7, k: cur.k }); } catch (e) { console.error(e); }
    g.restore();
    // poza reală (inset) în colțul desenului
    insRect = null;
    const ins = cur.spec.insets ? (cur.spec.insets[Math.max(0, b.i)] === undefined ? cur.spec.insets[0] : cur.spec.insets[Math.max(0, b.i)]) : sc.inset ? sc.inset(b.i) : null;
    if (ins) {
      const im = dk(cur.spec).img(ins.img);
      if (im.complete && im.naturalWidth) {
        const w = Math.min(250, wellW * 0.36), h = w * 0.66, x = 14, y = wellH - h - 46; insRect = { x: x - 5, y: y - 5, w: w + 10, h: h + 34 };
        g.save(); g.fillStyle = '#000'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.roundRect(x - 5, y - 5, w + 10, h + 34, 12); g.fill(); g.stroke();
        g.beginPath(); g.roundRect(x, y, w, h, 8); g.save(); g.clip();
        const r = Math.max(w / im.naturalWidth, h / im.naturalHeight); g.drawImage(im, x + (w - im.naturalWidth * r) / 2, y + (h - im.naturalHeight * r) / 2, im.naturalWidth * r, im.naturalHeight * r); g.restore();
        g.fillStyle = '#fff'; g.font = '600 12px Inter, sans-serif'; g.fillText(ins.cap, x + 4, y + h + 19, w - 8); g.restore();
      }
    }
    placeOverlay();
  }
  function loop(now) {
    requestAnimationFrame(loop);
    let dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!cur || !visible || paused) return;
    perf(now);
    if (now - tActiv < 150000) NV.timp(dt, cur); // timpul din nivel: se numără doar cât cineva chiar e acolo
    if (reduced) dt *= 0.6;
    cur.t += dt; cur.bt += dt;
    frame(dt);
  }

  /* ---------- navigare ---------- */
  addEventListener('keydown', (e) => {
    if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) { if (e.key === 'Enter') NV.tasta(e, cur); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    activ();
    if (!$('sel').hidden) { if (e.key === 'Escape') closeSel(); return; }
    if (NV.tasta(e, cur)) { e.preventDefault(); return; }
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'Enter') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
    else if (e.key === 'f' || e.key === 'F') toggleFs();
    else if (e.key === 'h' || e.key === 'H' || e.key === 'Escape') NV.laHarta();
    else if (e.key === 'g' || e.key === 'G') NV.laFinal();
    else if (e.key === 'Home') show(0);
    else if (e.key === 'End') show(FLAT.length - 1);
  });
  (() => { // swipe oriunde pe slide
    let x0 = null, y0 = 0;
    stage.addEventListener('touchstart', (e) => { activ(); if (e.touches.length === 1 && !e.target.closest('#sel,.ctl,button,input,a,.nvtap')) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } else x0 = null; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (x0 === null) return; const p = e.changedTouches[0]; const dx = p.clientX - x0, dy = p.clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
      else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) wake();
    }, { passive: true });
  })();
  $('nvPrev').addEventListener('click', () => step(-1));
  $('nvNext').addEventListener('click', () => step(1));
  addEventListener('message', (e) => {
    const d = e.data || {};
    if (d.type === 'lp3d-go' && Number.isInteger(d.i)) { if (!cur || cur.i !== d.i) show(d.i, { fromParent: true }); }
    if (d.type === 'lp3d-step' && (d.d === 1 || d.d === -1)) step(d.d);
    if (d.type === 'lp3d-pause') paused = !!d.paused;
  });

  /* ---------- controalele ascunse ---------- */
  const ctl = $('ctl');
  let hideT = 0;
  function wake() { ctl.classList.add('show'); clearTimeout(hideT); hideT = setTimeout(() => { if ($('sel').hidden) ctl.classList.remove('show'); }, 2400); }
  addEventListener('mousemove', () => { activ(); wake(); }, { passive: true });
  $('pg').addEventListener('click', () => { wake(); openSel(); });
  function openSel() {
    $('selTitle').textContent = LISTA.length > 1 ? 'Slide-uri' : (LISTA[0].DECK.titlu || 'Slide-uri');
    const box = $('selList'); box.innerHTML = ''; let grup = null;
    FLAT.forEach((s, k) => {
      const t = NV.grup(s); if (t !== grup) { grup = t; const h = document.createElement('h3'); h.textContent = t; box.appendChild(h); }
      const b = document.createElement('button'); b.type = 'button'; b.className = 'si' + (cur && cur.i === k ? ' cur' : '') + (s._k && s._k !== 'slide' ? ' gen' : '');
      b.innerHTML = `<span>${k + 1}</span>${esc(plain(s.title))}`;
      b.addEventListener('click', () => { closeSel(); show(k); });
      box.appendChild(b);
    });
    $('sel').hidden = false;
    const c = box.querySelector('.cur'); if (c) c.scrollIntoView({ block: 'center' });
  }
  function closeSel() { $('sel').hidden = true; }
  $('selBtn').addEventListener('click', () => ($('sel').hidden ? openSel() : closeSel()));
  $('selClose').addEventListener('click', closeSel);
  $('sel').addEventListener('click', (e) => { if (e.target === $('sel')) closeSel(); });
  $('mapBtn').addEventListener('click', () => NV.laHarta());
  $('endBtn').addEventListener('click', () => NV.laFinal());
  function toggleFs() {
    if (!solo) { parent.postMessage({ type: 'lp3d-fs' }, '*'); return; }
    const d = document;
    if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    else { const el = d.documentElement; const r = el.requestFullscreen || el.webkitRequestFullscreen; if (r) { const p = r.call(el); if (p && p.catch) p.catch(() => {}); } }
  }
  $('fsBtn').addEventListener('click', toggleFs);

  /* ---------- nivelurile ---------- */
  const api = {
    $, esc, md, plain, LISTA, solo, tactil,
    get FLAT() { return FLAT; }, get cur() { return cur; }, get portret() { return PORTRET; },
    pune(lista, i = 0) { FLAT = lista; cache.clear(); cur = null; show(i); },
    show, step, autoFit, wake, refa() { if (cur) show(cur.i, { refa: true }); },
    inchide() { if (!solo) parent.postMessage({ type: 'lp3d-inchide' }, '*'); else location.href = new URL('../../', LISTA[0].BAZA).href; },
  };
  const NV = creeazaNivele(api, opt);

  addEventListener('resize', fit);
  $('body').addEventListener('scroll', updMore, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { try { autoFit(); } catch { /* încă nu e randat */ } });
  fit();
  NV.start(location.hash || '');
  addEventListener('hashchange', () => NV.start(location.hash || ''));
  requestAnimationFrame(loop);
  if (!solo) parent.postMessage({ type: 'lp3d-ready', n: FLAT.length, nivele: true }, '*');
  window.__deck = {
    show, step, get cur() { return cur; }, get SLIDES() { return FLAT; }, get NIVELE() { return NV.rezumat(); }, nv: NV,
    jumpTo: (pi) => { const k = cur.beats.findIndex((b) => b.i === pi); if (k >= 0) { cur.k = k; cur.bt = 0; setActive(pi); } },
  };
}
