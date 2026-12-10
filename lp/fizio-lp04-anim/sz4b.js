// Scene Fiziologie LP 4 (Modulul 2), partea 2: viteza de conducere nervoasă (nervul ulnar, BIOPAC)
// și experiențele pe preparatul neuromuscular (secusa, pragul, superpoziția, tetanosul, oboseala).
import { bg, HOME, C, OUT, panel, txt, pill, timer, dot, ell, arr, line, chart, trace, dashed, ptxt, act, dimA, loopT, clamp, lerp, ease, comet } from './zk.js';
import { INK, RED, GRN, SCR, prog, tw, myo } from './sz4a.js';

/* ================= D · fibrele nervoase și viteza ================= */
function apGlyph(g, x, y, s = 1, col = C.hi) { const P = []; for (let k = -20; k <= 30; k += 2) { const v = k < 0 ? 0 : k < 6 ? (k / 6) * 46 : k < 16 ? 46 - ((k - 6) / 10) * 56 : -10 + ((k - 16) / 14) * 10; P.push([x + k * s, y - v * s]); } line(g, P, 4, col); }
export function fibers() {
  const X0 = 90, X1 = 900, Y1 = 180, Y2 = 390;
  const nodes = []; for (let x = X0 + 30; x < X1; x += 90) nodes.push(x);
  const comp = (ms) => [[4, 1], [6, 0.7], [8, 0.5], [12, 0.35], [18, 0.25]].reduce((s, [d, a]) => s + a * Math.exp(-(((ms - d) / 1.6) ** 2)), 0);
  return {
    home: HOME,
    anchors: [[60, 110], [60, 330], [60, 560], [430, 240]],
    draw(g, t, b) {
      bg(g);
      const bad = b.i === 3;
      // axonul mielinizat, gros
      line(g, [[X0, Y1], [X1, Y1]], 14, C.nerveA);
      nodes.forEach((x, k) => { const dmg = bad && (k === 4 || k === 5); pill(g, x + 45, Y1, 72, 46, dmg ? 'rgba(255,107,94,.35)' : '#f2f6ff', null, { r: 22, ow: dmg ? 3 : 4 }); });
      // axonul nemielinizat, subțire
      line(g, [[X0, Y2], [X1, Y2]], 6, C.nerveA, { alpha: dimA(b, 1, 0.5) });
      line(g, [[X1 + 10, Y1 - 60], [X1 + 10, Y2 + 40]], 4, C.cream, { dash: [8, 6] }); txt(g, 'sosire', X1 + 10, Y2 + 70, 17, C.cream);
      txt(g, 'diametru mare, mielinizată: rapidă (ex. fibrele motorii)', 500, Y1 - 70, 19, C.cream);
      txt(g, 'diametru mic, nemielinizată: lentă (ex. filetele viscerosenzitive)', 500, Y2 - 50, 19, C.cream, { alpha: dimA(b, 1, 0.5) });
      const u = b.i < 0 ? 1 : clamp(b.bt / (b.bd * 0.85));
      if (b.i === 0) { const x = lerp(X0, X1 - 40, u); apGlyph(g, x, Y1 - 40, 1); txt(g, 'aceeași formă, aceeași amplitudine pe tot drumul', 500, 290, 20, C.hi); }
      if (b.i === 1) { const k = Math.min(nodes.length - 1, Math.floor(u * 1.25 * nodes.length)); dot(g, nodes[k], Y1, 13, C.key, { ow: 3 }); dot(g, lerp(X0, X1, u * 0.3), Y2, 11, C.key, { ow: 3 }); }
      if (b.i === 3) { const v = u < 0.4 ? (u / 0.4) * 0.49 : u < 0.8 ? 0.49 + ((u - 0.4) / 0.4) * 0.2 : 0.69 + ((u - 0.8) / 0.2) * 0.31; dot(g, lerp(X0, X1, clamp(v)), Y1, 13, C.key, { ow: 3 }); txt(g, 'mielina lezată: conducere încetinită', 520, 290, 20, C.key); }
      // potențialul de acțiune compus
      const a2 = b.i < 0 || b.i === 2 ? 1 : 0.4;
      g.save(); g.globalAlpha *= a2;
      ell(g, 170, 740, 120, 120, '#f6e3a8', { ow: 5 });
      [[130, 700, 26], [200, 690, 20], [175, 760, 16], [120, 790, 12], [225, 770, 10], [150, 735, 8], [210, 730, 9]].forEach(([x, y, r]) => { ell(g, x, y, r + 5, r + 5, '#f2f6ff', { ow: 2 }); dot(g, x, y, r * 0.5, C.nerveA, { ow: 1 }); });
      txt(g, 'nervul periferic mixt', 170, 885, 17, C.cream);
      chart(g, 330, 590, 620, 300);
      const u2 = b.i === 2 ? clamp(b.bt / (b.bd * 0.8)) : 1;
      [[4, 1], [6, 0.7], [8, 0.5], [12, 0.35], [18, 0.25]].forEach(([d, a], k) => { const P = []; for (let ms = 0; ms <= 24; ms += 0.2) P.push([360 + ms * 23, 850 - 150 * a * Math.exp(-(((ms - d) / 1.6) ** 2))]); trace(g, P, u2, ['#8aa0c8', '#9fb3d6', '#b2c3df', '#c3d0e6', '#d0daec'][k], 2.5); });
      const S = []; for (let ms = 0; ms <= 24; ms += 0.2) S.push([360 + ms * 23, 850 - 150 * comp(ms)]); trace(g, S, u2, INK, 5);
      ptxt(g, 'suma = potențialul de acțiune compus', 640, 615, 18);
      ptxt(g, 'fibrele rapide sosesc primele', 560, 680, 16, RED);
      g.restore();
      if (b.i === 3) pill(g, 520, 520, 820, 60, C.hi, 'viteza rămâne aproape normală până la distrugeri masive', { size: 20 });
    },
  };
}

/* ================= D · montajul pe nervul ulnar ================= */
export function engSetup() {
  return {
    home: HOME,
    anchors: [[470, 470], [150, 415], [690, 400], [60, 640]],
    draw(g, t, b) {
      bg(g);
      const A = (k) => (b.i < 0 || b.i === k ? 1 : 0.45);
      txt(g, 'MP150 + UIM100C · stimulator STM100C + STMISOC · EMG100C · electrod EL351 · metru', 500, 215, 16, C.dim);
      // brațul (stânga) → cotul → antebrațul → mâna
      g.save(); g.beginPath(); g.moveTo(40, 350); g.lineTo(230, 355); g.lineTo(720, 385); g.lineTo(720, 470); g.lineTo(230, 495); g.lineTo(40, 500); g.closePath(); g.fillStyle = C.skin; g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); g.restore();
      ell(g, 790, 428, 74, 52, C.skin, { ow: 6 });
      txt(g, 'cotul', 230, 525, 17, C.dim); txt(g, 'încheietura', 700, 505, 17, C.dim);
      // nervul ulnar
      line(g, [[40, 470], [230, 476], [720, 452]], 7, C.nerveA, { alpha: A(0) });
      txt(g, 'nervul ulnar: 45–60 m/s', 470, 560, 20, C.nerveA, { alpha: A(0) });
      // electrodul de stimulare (dual), deasupra cotului, în șanțul ulnar; + = roșu
      g.save(); g.globalAlpha *= A(1); pill(g, 150, 470, 90, 40, '#5d6b86', null, { r: 12, ow: 4 }); dot(g, 130, 470, 11, '#ff6b5e', { ow: 3 }); dot(g, 172, 470, 11, '#20242e', { ow: 3 }); g.restore();
      txt(g, 'stimulare: deasupra cotului,\nșanțul ulnar · roșu = +', 150, 290, 18, C.cream, { alpha: A(1) });
      // masa (GND) lângă cot, deasupra lui
      g.save(); g.globalAlpha *= A(2); ell(g, 200, 365, 18, 10, '#20242e', { ow: 3 }); txt(g, 'masa (GND)', 200, 335, 16, C.cream);
      // electrodul de înregistrare (dublu) la încheietură + opțional sub cot
      ell(g, 640, 452, 20, 11, '#c9d3e6', { ow: 3 }); ell(g, 690, 450, 20, 11, '#c9d3e6', { ow: 3 });
      ell(g, 330, 470, 18, 10, 'rgba(201,211,230,.4)', { ow: 2, dash: [5, 4] });
      g.restore();
      txt(g, 'înregistrare: la încheietură\n(opțional și sub cot)', 690, 300, 18, C.cream, { alpha: A(2) });
      // distanța
      arr(g, 160, 600, 655, 600, C.hi, 4); arr(g, 655, 600, 160, 600, C.hi, 4);
      txt(g, 'd: între mijlocul electrozilor, pe piele (cm)', 410, 630, 17, C.hi);
      // siguranța
      g.save(); g.globalAlpha *= A(3);
      panel(g, 40, 660, 920, 250, { fill: 'rgba(255,107,94,.08)', stroke: C.key, lw: 4, r: 20 });
      dot(g, 170, 720, 26, C.skin, { ow: 4 }); line(g, [[170, 750], [170, 850]], 46, '#7fa6e0'); line(g, [[100, 770], [240, 770]], 18, C.skin);
      ell(g, 180, 795, 12, 12, C.key, { ow: 3 });
      line(g, [[105, 770], [235, 770]], 4, C.key, { noOut: true, dash: [6, 5] });
      g.save(); g.strokeStyle = C.key; g.lineWidth = 6; g.beginPath(); g.moveTo(150, 750); g.lineTo(190, 790); g.moveTo(190, 750); g.lineTo(150, 790); g.stroke(); g.restore();
      txt(g, 'stimulatorul: până la 200 V p-p', 600, 700, 20, C.hi);
      txt(g, 'NICIODATĂ electrozi pe ambele părți ale corpului\n(curentul ar trece prin cord)', 600, 765, 18, C.cream);
      txt(g, 'aceeași parte, aproape unul de altul, departe de cord;\npornești de la amplitudinea cea mai mică', 600, 845, 18, C.cream);
      g.restore();
    },
  };
}

/* ================= D · înregistrarea: setările și pragul ================= */
// tensiunea înregistrată (unități arbitrare) la ms după începutul înregistrării; r = cât de mult răspunde nervul
export function engV(ms, r) {
  let v = 1.6 * Math.exp(-(((ms - 1) / 0.08) ** 2)) - 1.2 * Math.exp(-(((ms - 1.25) / 0.1) ** 2));
  if (r > 0) { if (ms > 5.6 && ms < 7.2) v += r * 0.45 * Math.sin(((ms - 5.6) / 1.6) * Math.PI); if (ms > 7 && ms < 17) v -= r * 0.9 * Math.sin(((ms - 7) / 10) * Math.PI) ** 1.5; }
  return v;
}
const engPts = (x0, w, y0, ah, r) => { const P = []; for (let ms = 0; ms <= 20; ms += 0.05) P.push([x0 + (ms / 20) * w, y0 - ah * engV(ms, r)]); return P; };
export function engRecord() {
  const LV = [0, 10, 20, 30, 40], RESP = [0, 0, 0, 0.35, 1];
  return {
    home: HOME,
    anchors: [[60, 640], [60, 160], [650, 110]],
    draw(g, t, b) {
      bg(g);
      const k = b.i === 1 ? Math.min(4, Math.floor(clamp(b.bt / (b.bd * 0.85)) * 5)) : b.i === 0 ? 0 : 4;
      // butonul de intensitate
      g.save(); g.globalAlpha *= dimA(b, 1, 0.5);
      dot(g, 170, 330, 120, '#2b3756', { ow: 6 });
      for (let p = 0; p <= 100; p += 10) { const a = Math.PI * 0.75 + (p / 100) * Math.PI * 1.5; line(g, [[170 + Math.cos(a) * 100, 330 + Math.sin(a) * 100], [170 + Math.cos(a) * 118, 330 + Math.sin(a) * 118]], 3, C.cream, { noOut: true }); }
      const ang = Math.PI * 0.75 + (LV[k] / 100) * Math.PI * 1.5; line(g, [[170, 330], [170 + Math.cos(ang) * 85, 330 + Math.sin(ang) * 85]], 9, C.hi);
      dot(g, 170, 330, 14, C.hi, { ow: 3 });
      txt(g, LV[k] + '%', 170, 400, 30, C.hi); txt(g, 'intensitatea STM100C', 170, 180, 18, C.cream);
      g.restore();
      // înregistrările succesive
      chart(g, 330, 110, 620, 450);
      [0, 5, 10, 15, 20].forEach((ms) => ptxt(g, ms + ' ms', 360 + ms * 28, 540, 16));
      for (let j = 0; j <= k; j++) trace(g, engPts(360, 560, 260 + j * 0, 80, RESP[j]), 1, j === k ? INK : 'rgba(29,59,143,.25)', j === k ? 3.5 : 2);
      if (k >= 3) { panel(g, 360 + 4.6 * 28, 150, 3.2 * 28, 220, { fill: 'rgba(255,107,94,.12)', stroke: RED, lw: 3, r: 10 }); ptxt(g, 'deflexiuni la ~5 ms\n= pragul atins', 640, 470, 18, RED); }
      ptxt(g, 'artefactul de stimulare (1 ms)', 520, 140, 16);
      // stimulul
      g.save(); g.globalAlpha *= dimA(b, 0, 0.45);
      panel(g, 60, 620, 880, 280, { fill: C.panel });
      line(g, [[100, 820], [230, 820], [230, 700], [262, 700], [262, 820], [900, 820]], 5, C.hi);
      txt(g, '1 ms întârziere', 165, 850, 17, C.cream); txt(g, '10 V · 200 µs (0,2 ms)', 330, 680, 19, C.hi);
      txt(g, 'înregistrare: 20 ms, 10 000 Hz, canalul 1', 640, 760, 19, C.cream);
      txt(g, 'butonul de intensitate pornește de la 0%', 640, 860, 18, C.dim);
      g.restore();
    },
  };
}

/* ================= D · citirea traseului și calculul vitezei ================= */
export function engCalc() {
  const X = (ms) => 110 + ms * 41, Y0 = 330, AH = 120;
  const P = engPts(110, 820, Y0, AH, 1);
  return {
    home: HOME,
    anchors: [[X(1) - 30, 110], [X(6.3) - 50, 200], [X(1) - 30, 430], [60, 640]],
    draw(g, t, b) {
      bg(g);
      chart(g, 60, 90, 900, 470);
      [0, 5, 10, 15, 20].forEach((ms) => ptxt(g, ms + ' ms', X(ms), 540, 16));
      dashed(g, 80, Y0, 940, Y0, 'rgba(34,48,77,.35)', 2);
      trace(g, P, 1, INK, 4);
      if (b.i === 0 || b.i < 0) { ell(g, X(1.1), Y0 - 40, 30, 130, null, { stroke: RED, ow: 4 }); ptxt(g, 'artefactul de stimulare:\nbifazic, ascuțit, la 1 ms', X(1) + 170, 150, 18, RED); }
      if (b.i === 1 || b.i < 0) { ell(g, X(6.4), Y0 - 30, 46, 50, null, { stroke: GRN, ow: 4 }); ptxt(g, 'PA compus al nervului ulnar:\nprima undă pozitivă (~5 ms)', X(6.4) + 150, 170, 18, GRN); ptxt(g, 'deflexiunea mare negativă (7–17 ms):\nmișcarea degetelor', X(12), 495, 17, '#5a6680'); }
      if (b.i >= 2 || b.i < 0) {
        const u = b.i === 2 ? clamp(b.bt / (b.bd * 0.6)) : 1, x1 = lerp(X(1), X(5.6), u);
        dashed(g, X(1), 120, X(1), 440, RED, 3); if (u > 0.98) dashed(g, X(5.6), 120, X(5.6), 440, RED, 3);
        arr(g, X(1), 430, x1, 430, RED, 5);
        if (u > 0.98) ptxt(g, 'ΔT = 4,6 ms (Figura 8)', X(3.3), 460, 20, RED);
      }
      const a3 = b.i === 3 || b.i < 0 ? 1 : 0.4;
      pill(g, 500, 650, 860, 74, C.hi, 'v = d / ΔT', { size: 30, alpha: a3 });
      txt(g, 'exemplu: d = 25 cm = 0,25 m → v = 0,25 / 0,0046 ≈ 54 m/s', 500, 740, 21, C.cream, { alpha: a3 });
      txt(g, 'repeți de 3–5 ori → media; apoi compari mai mulți subiecți', 500, 810, 20, C.cream, { alpha: a3 });
      txt(g, 'normal la nervul ulnar: 45–60 m/s', 500, 870, 20, C.nerveA, { alpha: a3 });
    },
  };
}

/* ================= E · joncțiunea neuromusculară ================= */
export function nmjChain() {
  const RX = [380, 460, 540, 620], VES = [[420, 210], [470, 190], [520, 200], [570, 215], [450, 250], [500, 240], [550, 255], [600, 245], [400, 255], [640, 225]];
  return {
    home: HOME,
    anchors: [[60, 600], [300, 150], [300, 420], [60, 730]],
    draw(g, t, b) {
      bg(g);
      const u = b.i < 0 ? 1 : clamp(b.bt / (b.bd * 0.85));
      // axonul + terminația
      line(g, [[500, 0], [500, 120]], 30, '#ffe3a3');
      ell(g, 500, 230, 230, 105, '#ffe3a3', { ow: 5 });
      txt(g, 'terminația axonului\n(vezicule cu ACh)', 820, 150, 18, C.cream);
      // fibra musculară
      g.save(); g.fillStyle = '#f0a8b0'; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.moveTo(60, 400); for (let x = 60; x <= 940; x += 40) g.lineTo(x + 20, 400 + (x > 330 && x < 670 ? 14 : 0)); g.lineTo(940, 400); g.lineTo(940, 900); g.lineTo(60, 900); g.closePath(); g.fill(); g.stroke(); g.restore();
      txt(g, 'fanta sinaptică', 830, 372, 17, C.cream);
      // receptorii nicotinici
      const open = b.i === 2 ? u > 0.35 : b.i === 3 || b.i < 0;
      RX.forEach((x) => { const gp = open ? 9 : 3; pill(g, x - gp - 7, 404, 14, 34, '#7fd6ff', null, { r: 5, ow: 3 }); pill(g, x + gp + 7, 404, 14, 34, '#7fd6ff', null, { r: 5, ow: 3 }); });
      txt(g, 'receptori nicotinici\n(canale ionice dependente de ligand)', 500, 470, 17, C.cream);
      // canalele de Ca²⁺ voltaj-dependente pe terminație
      [[330, 300], [670, 300]].forEach(([x, y]) => pill(g, x, y, 24, 24, '#c792ff', null, { r: 6, ow: 3 }));
      // veziculele
      const rel = b.i === 1 ? clamp((u - 0.6) / 0.4) : b.i > 1 || b.i < 0 ? 1 : 0;
      VES.forEach(([x, y], k) => { if (k < 4 && rel > 0) { dot(g, x, lerp(y, 318, rel), 15 * (1 - rel * 0.6), '#bfe8ff', { ow: 3 }); } else dot(g, x, y, 15, '#bfe8ff', { ow: 3 }); });
      // sarcomerele (jos)
      const sh = b.i === 3 ? clamp((u - 0.5) / 0.4) : b.i < 0 ? 1 : 0;
      for (let k = 0; k < 4; k++) {
        const c = 200 + k * 190, half = 80 - 18 * sh;
        line(g, [[c - half, 640], [c - half, 840]], 6, OUT, { noOut: true }); line(g, [[c + half, 640], [c + half, 840]], 6, OUT, { noOut: true });
        [680, 740, 800].forEach((y) => { pill(g, c, y, 90, 16, '#7a3b52', null, { r: 6, ow: 2 }); line(g, [[c - half, y - 14], [c - 20 + 18 * sh, y - 14]], 3, '#ffd6e0', { noOut: true }); line(g, [[c + half, y + 14], [c + 20 - 18 * sh, y + 14]], 3, '#ffd6e0', { noOut: true }); });
      }
      txt(g, 'sarcomerele', 500, 880, 17, C.cream);
      if (b.i === 0 || b.i < 0) txt(g, 'fără activitate spontană: se contractă doar la comanda nervului', 500, 560, 19, C.hi, { alpha: b.i === 0 ? 1 : 0.8 });
      if (b.i === 1) {
        comet(g, [[500, 0], [500, 200]], clamp(u / 0.35));
        if (u > 0.35) [[330, 300], [670, 300]].forEach(([x, y]) => { for (let m = 0; m < 3; m++) dot(g, x + (x < 500 ? 1 : -1) * (12 + (u - 0.35) * 120 + m * 14), y - 20 - m * 10, 6, '#c792ff', { ow: 2 }); });
        if (u > 0.35) txt(g, 'Ca²⁺ intră', 220, 260, 19, '#c792ff');
        if (rel > 0) for (let m = 0; m < 10; m++) dot(g, 400 + m * 26, 330 + rel * 50 + (m % 2) * 6, 5, C.nerveA, { ow: 0 });
      }
      if (b.i === 2) {
        RX.forEach((x, k) => dot(g, x - 12, lerp(340, 392, clamp(u / 0.35)), 6, C.nerveA, { ow: 0 }));
        if (u > 0.35) RX.forEach((x) => { for (let m = 0; m < 2; m++) dot(g, x, 380 + ((u - 0.35) * 260 + m * 40) % 140, 7, '#ff9f6b', { ow: 2 }); });
        if (u > 0.35) txt(g, 'Na⁺ intră → depolarizare', 500, 560, 21, '#ffb08a');
      }
      if (b.i === 3) {
        const w = clamp(u / 0.5); g.save(); g.globalAlpha *= 0.5; g.fillStyle = C.hi; g.fillRect(500 - w * 440, 404, w * 880, 14); g.restore();
        if (u > 0.4) for (let m = 0; m < 12; m++) dot(g, 120 + m * 66, 600 + (m % 3) * 12, 6, '#c792ff', { ow: 2 });
        txt(g, 'PA muscular → Ca²⁺ în citosol → contracție', 500, 560, 20, C.hi);
      }
    },
  };
}

/* ================= E · preparatul neuromuscular de broască ================= */
export function frogPrep() {
  return {
    home: HOME,
    anchors: [[360, 80], [700, 80], [300, 300], [60, 860]],
    draw(g, t, b) {
      bg(g);
      const A = (k) => (b.i < 0 || b.i === k ? 1 : 0.45);
      g.save(); g.globalAlpha *= A(0);
      // bontul coloanei, nervul sciatic, bontul femurului, genunchiul, gastrocnemianul, tendonul lui Achile + ața
      pill(g, 460, 90, 120, 50, C.bone, null, { r: 14 }); txt(g, 'bontul coloanei', 460, 40, 17, C.cream);
      line(g, [[460, 115], [440, 250], [480, 380], [520, 430]], 8, C.nerveA); txt(g, 'nervul sciatic', 330, 380, 18, C.nerveA);
      line(g, [[560, 330], [560, 420]], 26, C.bone); txt(g, 'bontul femurului (2 cm)', 720, 360, 17, C.cream);
      dot(g, 560, 440, 26, '#e8dcc2', { ow: 5 }); txt(g, 'genunchiul', 680, 445, 17, C.cream);
      g.save(); g.beginPath(); g.moveTo(560, 460); g.bezierCurveTo(660, 520, 660, 700, 560, 790); g.bezierCurveTo(460, 700, 460, 520, 560, 460); g.fillStyle = C.muscle; g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); g.restore();
      txt(g, 'mușchiul\ngastrocnemian', 760, 620, 19, C.cream);
      line(g, [[560, 790], [560, 840]], 10, C.tendon); line(g, [[560, 840], [560, 905]], 2, '#f2f6ff', { noOut: true });
      txt(g, 'tendonul lui Achile + ața', 760, 850, 17, C.cream);
      g.restore();
      // electrozii: indirect (sub nerv), direct (pe mușchi)
      g.save(); g.globalAlpha *= A(2);
      [[420, 240], [436, 272]].forEach(([x, y]) => { line(g, [[x - 70, y], [x - 6, y]], 4, '#c9d3e6'); dot(g, x, y, 7, '#c9d3e6', { ow: 3 }); });
      txt(g, 'indirect:\nsub nerv', 260, 250, 18, C.hi);
      [[600, 590], [605, 650]].forEach(([x, y]) => { line(g, [[x + 4, y], [x + 80, y]], 4, '#c9d3e6'); dot(g, x, y, 7, '#c9d3e6', { ow: 3 }); });
      txt(g, 'direct: pe mușchi', 770, 540, 18, C.hi);
      g.restore();
      // in situ
      g.save(); g.globalAlpha *= A(1);
      panel(g, 700, 60, 270, 240, { fill: 'rgba(127,224,160,.08)', stroke: C.ok, lw: 4, r: 18 });
      txt(g, 'in situ', 835, 95, 22, C.ok); txt(g, 'măduva distrusă;\nață pe tendonul\nlui Achile;\nelectrozi sub\nnervul sciatic', 835, 200, 17, C.cream);
      g.restore();
      pill(g, 250, 860, 400, 64, C.blueL, 'impulsuri rectangulare, intensitate\nși durată reglabile · soluție Ringer', { size: 16, alpha: A(3) });
    },
  };
}

/* ================= E · secusa ================= */
export function twitch() {
  const X = (ms) => 130 + ms * 5.4, Y0 = 560, AH = 380;
  const P1 = [], P2 = []; for (let ms = 0; ms <= 150; ms += 0.5) { P1.push([X(ms), Y0 - AH * tw(ms)]); P2.push([X(ms), Y0 - AH * 0.9 * tw(ms / 1.4)]); }
  return {
    home: HOME,
    anchors: [[X(30), 200], [X(112), 260], [X(4) + 70, 652]],
    draw(g, t, b) {
      bg(g);
      chart(g, 70, 90, 870, 540);
      [[0, 8, 'rgba(255,107,94,.16)'], [8, 48, 'rgba(255,227,110,.22)'], [48, 98, 'rgba(91,155,255,.16)']].forEach(([a, c, f]) => { g.save(); g.fillStyle = f; g.fillRect(X(a), 100, X(c) - X(a), 520); g.restore(); });
      ptxt(g, 'latență\n5–10 ms', X(4) + 2, 590, 15, RED); ptxt(g, 'contracție ~40 ms', X(28), 140, 17); ptxt(g, 'relaxare ~50 ms', X(73), 140, 17);
      line(g, [[X(0), 625], [X(0), 600]], 5, RED, { noOut: true }); txt(g, 'stimul', X(0), 652, 16, RED);
      const u = b.i === 0 ? clamp(b.bt / (b.bd * 0.8)) : 1;
      trace(g, P1, u, INK, 5);
      if (b.i === 0) timer(g, 820, 700, u * 150, { label: 'timpul de la stimul' });
      if (b.i === 1 || b.i < 0) { trace(g, P2, b.i === 1 ? clamp(b.bt / (b.bd * 0.7)) : 1, '#a8231a', 4); ptxt(g, 'mai lungă:\nex. mușchiul obosit', X(118), 330, 17, RED); }
      pill(g, 500, b.i === 2 ? 900 : 700, 640, 56, C.blueL, 'total ~100 ms (broască, 20 °C)', { size: 21, alpha: b.i === 2 ? 0 : 1 });
      if (b.i === 2 || b.i < 0) {
        const S = ['nervul', 'joncțiunea (ACh)', 'PA muscular', 'Ca²⁺', 'contracția'];
        S.forEach((s, k) => { pill(g, 120 + k * 190, 760, 170, 56, k === 4 ? C.hi : C.blueL, s, { size: 18 }); if (k < 4) arr(g, 206 + k * 190, 760, 224 + k * 190, 760, C.cream, 4); });
        txt(g, 'tot ce se întâmplă până începe contracția = latența', 500, 840, 19, C.cream);
      }
    },
  };
}

/* ================= E · pragul de excitație ================= */
export function thresh() {
  const N = 10, XS = (i) => 140 + i * 82, R = (i) => (i < 2 ? 0 : Math.min(1, (i - 1) / 6));
  return {
    home: HOME,
    anchors: [[XS(2) - 30, 640], [XS(5) + 40, 300], [XS(8), 180]],
    draw(g, t, b) {
      bg(g);
      chart(g, 70, 90, 870, 470);
      const n = b.i === 0 ? Math.ceil(clamp(b.bt / (b.bd * 0.8)) * N) : b.i < 0 || b.i > 0 ? N : 0;
      for (let i = 0; i < n; i++) {
        const P = []; for (let ms = 0; ms <= 100; ms += 2) P.push([XS(i) - 30 + ms * 0.6, 520 - 360 * R(i) * tw(ms)]); trace(g, P, 1, INK, 4);
        g.save(); g.fillStyle = i === 2 ? C.key : C.blueL; g.strokeStyle = OUT; g.lineWidth = 3; g.beginPath(); g.roundRect(XS(i) - 14, 760 - 14 * (i + 1), 28, 14 * (i + 1), 5); g.fill(); g.stroke(); g.restore();
      }
      dashed(g, 90, 760 - 14 * 3, 930, 760 - 14 * 3, C.key, 3);
      txt(g, 'intensitatea stimulului', 500, 800, 18, C.cream); txt(g, 'prag', 100, 690, 18, C.key);
      ptxt(g, 'răspunsul (amplitudinea secusei)', 500, 115, 17);
      if (b.i === 1 || b.i < 0) { arr(g, XS(2), 400, XS(6), 170, RED, 5); ptxt(g, 'tot mai multe fibre\nîși ating pragul', XS(4) - 40, 330, 17, RED); }
      if (b.i === 2 || b.i < 0) { panel(g, XS(7) - 40, 130, XS(9) - XS(7) + 80, 420, { fill: 'rgba(127,224,160,.15)', stroke: GRN, lw: 3, r: 14 }); ptxt(g, 'toate fibrele:\nmaxim, constant', XS(8), 470, 16, GRN); }
      // fibrele: câte au atins pragul
      const lit = n === 0 ? 0 : Math.round(8 * R(n - 1));
      for (let k = 0; k < 8; k++) pill(g, 160 + k * 92, 870, 76, 26, k < lit ? C.hi : 'rgba(224,100,111,.45)', null, { r: 12, ow: 3 });
      txt(g, 'fibrele mușchiului (praguri diferite)', 500, 830, 16, C.dim);
    },
  };
}

/* ================= E · superpoziția ================= */
export function superpos() {
  const X = (ms) => 110 + ms * 2.75, Y0 = 470, AH = 230;
  const mk = (st) => { const P = []; for (let ms = 0; ms <= 300; ms += 1) P.push([X(ms), Y0 - AH * myo(ms, st)]); return P; };
  const A2 = mk([20, 170]), B2 = mk([20, 70]), ONE = mk([20]);
  return {
    home: HOME,
    anchors: [[X(170), 180], [X(70), 180], [60, 600]],
    draw(g, t, b) {
      bg(g);
      chart(g, 70, 90, 870, 440);
      const s = b.i === 0 ? 0 : b.i === 1 || b.i < 0 ? 1 : 1, u = b.i === 0 || b.i === 1 ? clamp(b.bt / (b.bd * 0.8)) : 1;
      const st = s === 0 ? [20, 170] : [20, 70];
      if (s === 1) trace(g, ONE, 1, '#8aa0c8', 3);
      trace(g, s === 0 ? A2 : B2, u, INK, 5);
      st.forEach((m) => line(g, [[X(m), 520], [X(m), 495]], 5, RED, { noOut: true }));
      ptxt(g, s === 0 ? 'interval mare (peste 0,1 s): două secuse separate' : 'interval sub 0,1 s: a doua pornește din mușchiul încă contractat', 505, 115, 17, s === 0 ? '#22304d' : RED);
      // de ce nu la miocard (inset)
      const a3 = b.i === 2 || b.i < 0 ? 1 : 0.3;
      g.save(); g.globalAlpha *= a3;
      [[70, 'mușchi scheletic', 0.06], [510, 'miocard', 0.85]].forEach(([x0, nm, ap]) => {
        chart(g, x0, 580, 420, 320);
        const pa = (u2) => (ap < 0.2 ? (u2 < ap ? Math.sin((u2 / ap) * Math.PI) : 0) : u2 < 0.03 ? u2 / 0.03 : u2 < 0.72 ? 1 - 0.15 * ((u2 - 0.03) / 0.69) : u2 < 0.88 ? 0.85 * (1 - (u2 - 0.72) / 0.16) : 0);
        const PA = [], CO = []; for (let k = 0; k <= 200; k++) { const u2 = k / 200; PA.push([x0 + 20 + u2 * 380, 700 - 80 * pa(u2)]); CO.push([x0 + 20 + u2 * 380, 860 - 110 * tw(u2 * 100)]); }
        trace(g, PA, 1, RED, 3); trace(g, CO, 1, INK, 4);
        ptxt(g, nm, x0 + 210, 605, 18); ptxt(g, 'PA', x0 + 30, 640, 15, RED); ptxt(g, 'contracția', x0 + 330, 780, 15, INK);
      });
      g.restore();
    },
  };
}

/* ================= E · tetanosul ================= */
export function tetanus() {
  const X = (ms) => 90 + ms * 0.84, Y0 = 600, AH = 200;
  const seg = (t0, t1, per) => { const st = []; for (let m = t0 + 5; m < t1 - 120; m += per) st.push(m); return st; };
  const S1 = seg(0, 330, 120), S2 = seg(330, 660, 38), S3 = seg(660, 1000, 14);
  const pts = (t0, t1, st) => { const P = []; for (let ms = t0; ms <= t1; ms += 1) P.push([X(ms), Y0 - AH * myo(ms, st)]); return P; };
  const P1 = pts(0, 330, S1), P2 = pts(330, 660, S2), P3 = pts(660, 1000, S3);
  const FR = []; for (let f = 0; f <= 100; f += 2) FR.push([520 + f * 3.9, 890 - 150 * (f < 8 ? 0.5 : Math.min(1, 0.5 + 0.5 * (1 - Math.exp(-(f - 8) / 18))))]);
  return {
    home: HOME,
    anchors: [[X(495), 220], [X(830), 220], [470, 700]],
    draw(g, t, b) {
      bg(g);
      chart(g, 60, 90, 880, 560);
      const u = b.i === 0 || b.i === 1 ? clamp(b.bt / (b.bd * 0.8)) : 1;
      trace(g, P1, 1, '#8aa0c8', 4);
      trace(g, P2, b.i === 0 ? u : b.i < 0 || b.i > 0 ? 1 : 0, INK, 4);
      if (b.i !== 0) trace(g, P3, b.i === 1 ? u : 1, INK, 4);
      [[S1, 0], [S2, 1], [S3, 2]].forEach(([st, k]) => { if (k === 2 && b.i === 0) return; st.forEach((m) => line(g, [[X(m), 640], [X(m), 624]], 3, RED, { noOut: true })); });
      ptxt(g, 'secuse\nseparate', X(165), 128, 17); ptxt(g, 'tetanos\nincomplet', X(495), 128, 17, b.i === 0 ? RED : '#22304d'); if (b.i !== 0) ptxt(g, 'tetanos\ncomplet', X(830), 128, 17, b.i === 1 ? RED : '#22304d');
      ptxt(g, 'frecvența stimulării crește →', 500, 625, 16, RED);
      const a3 = b.i === 2 || b.i < 0 ? 1 : 0.3;
      g.save(); g.globalAlpha *= a3;
      chart(g, 480, 680, 460, 230); trace(g, FR, 1, INK, 4);
      ptxt(g, 'amplitudinea vs frecvența', 710, 705, 16); ptxt(g, 'optim', 880, 760, 16, GRN);
      txt(g, 'mișcările normale =\ncontracții tetanice\nale UM', 240, 790, 21, C.hi);
      g.restore();
    },
  };
}

/* ================= E · oboseala musculară ================= */
export function fatigueMyo() {
  const X = (ms) => 90 + ms * 0.47, Y0 = 600, AH = 300;
  const T0 = [20, ...Array.from({ length: 14 }, (_, i) => 300 + i * 100)];
  const A = T0.map((_, i) => (i === 0 ? 1 : 1 - 0.01 * (i - 1))), D = T0.map((_, i) => (i === 0 ? 1 : 1 + 0.05 * (i - 1)));
  const F = (ms) => T0.reduce((s, t0, i) => s + (ms >= t0 ? A[i] * tw((ms - t0) / D[i]) : 0), 0);
  const P = []; for (let ms = 0; ms <= 1800; ms += 2) P.push([X(ms), Y0 - AH * F(ms)]);
  const base = []; for (let i = 1; i < T0.length; i++) base.push([X(T0[i]), Y0 - AH * F(T0[i] + 6)]);
  const pk = (i) => { let m = T0[i], v = 0; for (let ms = T0[i]; ms < (T0[i + 1] || T0[i] + 250); ms += 1) if (F(ms) > v) { v = F(ms); m = ms; } return [X(m), Y0 - AH * v, Y0 - AH * F(T0[i] + 6)]; };
  const AR = [pk(1), pk(T0.length - 1)];
  return {
    home: HOME,
    anchors: [[X(20), 160], [X(1500), 160], [X(1200), 640]],
    draw(g, t, b) {
      bg(g);
      chart(g, 60, 100, 880, 560);
      const u = b.i === 0 ? clamp(b.bt / (b.bd * 0.85)) : 1;
      trace(g, P, u, INK, 4);
      T0.forEach((m) => line(g, [[X(m), 650], [X(m), 632]], 3, RED, { noOut: true }));
      ptxt(g, 'secusa\ninițială', X(70), 240, 16); ptxt(g, 'stimulare subtetanică →', X(700), 630, 15, RED);
      if (b.i === 1 || b.i < 0) { ptxt(g, 'amplitudinea scade,\ndurata crește', X(1500), 210, 17, RED); AR.forEach(([x, yp, yb]) => { arr(g, x + 14, (yp + yb) / 2, x + 14, yp, RED, 4); arr(g, x + 14, (yp + yb) / 2, x + 14, yb, RED, 4); }); }
      if (b.i === 2 || b.i < 0) { line(g, base, 4, C.key, { dash: [8, 6], noOut: true }); ptxt(g, 'relaxare incompletă: fiecare secusă pornește\ndintr-o stare semicontractată', 520, 700, 18, '#f2f6ff'); }
      txt(g, 'oboseala.dat · fișa: amplitudinea, durata contracției și a relaxării', 500, 850, 18, C.dim);
    },
  };
}
