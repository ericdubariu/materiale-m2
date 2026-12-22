// Scenele nivelului de probă: traseul (intro) și cufărul (final). Stil cartoon cu contur gros, desenat în cod.
import { OUT, clamp, ease } from './kit2d.js';
import { NVS } from './nivel.js';

const HOME = { x: 500, y: 467, z: 1 };
function bg(g) { const gr = g.createLinearGradient(0, 0, 0, 934); gr.addColorStop(0, '#2e1838'); gr.addColorStop(1, '#140a1a'); g.fillStyle = gr; g.fillRect(-2000, -2000, 5000, 5000); }
const acc = () => getComputedStyle(document.documentElement).getPropertyValue('--histo').trim() || '#C2558C';

// traseul nivelului: 4 opriri
function nvPath() {
  const P = [[210, 700], [400, 330], [640, 620], [810, 250]];
  const names = ['ghicești', 'înveți', 'spui stația', 'cufărul'];
  return {
    home: HOME, anchors: P.map(([x, y]) => [x, y - 78]),
    labels: P.map(([x, y], k) => ({ at: [x, y + 92], html: names[k] })),
    draw(g, t, b) {
      bg(g);
      const c = acc();
      const line = new Path2D(); line.moveTo(P[0][0], P[0][1]);
      for (let k = 1; k < P.length; k++) { const a = P[k - 1], d = P[k]; line.bezierCurveTo(a[0] + 110, a[1], d[0] - 110, d[1], d[0], d[1]); }
      g.save(); g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 30; g.stroke(line); g.strokeStyle = '#4a3d58'; g.lineWidth = 18; g.stroke(line);
      g.setLineDash([4, 26]); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 5; g.stroke(line); g.restore();
      P.forEach(([x, y], k) => {
        const on = b.i === k;
        g.save();
        if (on) { g.shadowColor = c; g.shadowBlur = 40; }
        g.fillStyle = on ? c : '#3a2a48'; g.strokeStyle = OUT; g.lineWidth = 10;
        g.beginPath(); g.arc(x, y, on ? 58 + 3 * Math.sin(t * 3) : 50, 0, 7); g.fill(); g.shadowBlur = 0; g.stroke();
        g.strokeStyle = on ? '#fff' : 'rgba(255,255,255,.5)'; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round';
        g.beginPath();
        if (k === 0) { g.arc(x, y - 8, 17, Math.PI, 0.35 * Math.PI); g.lineTo(x, y + 14); g.moveTo(x, y + 27); g.lineTo(x, y + 28); }
        else if (k === 1) { g.rect(x - 20, y - 22, 40, 44); g.moveTo(x - 10, y - 8); g.lineTo(x + 10, y - 8); g.moveTo(x - 10, y + 6); g.lineTo(x + 10, y + 6); }
        else if (k === 2) { g.roundRect(x - 11, y - 28, 22, 36, 11); g.moveTo(x - 22, y - 2); g.arc(x, y - 2, 22, Math.PI, 0, true); g.moveTo(x, y + 20); g.lineTo(x, y + 30); }
        else { g.roundRect(x - 26, y - 6, 52, 30, 5); g.moveTo(x - 26, y - 6); g.arc(x, y - 6, 26, Math.PI, 0); g.moveTo(x, y + 2); g.lineTo(x, y + 12); }
        g.stroke(); g.restore();
      });
    },
  };
}

// cufărul de la final
function nvChest() {
  return {
    home: HOME, anchors: [], labels: [],
    draw(g, t) {
      bg(g);
      const open = NVS.open; const k = open ? ease(clamp((performance.now() - NVS.t0) / 900)) : 0;
      const col = NVS.color || '#ffd24a';
      const cx = 500, cy = 560, w = 380, h = 220;
      if (open) {
        g.save(); g.translate(cx, cy - h / 2 - 10);
        for (let r = 0; r < 9; r++) {
          const a = -Math.PI + (r + 0.5) * (Math.PI / 9); const L = (260 + 60 * Math.sin(t * 2 + r)) * k;
          const gr = g.createLinearGradient(0, 0, Math.cos(a) * L, Math.sin(a) * L); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(255,255,255,0)');
          g.strokeStyle = gr; g.lineWidth = 26; g.lineCap = 'round'; g.globalAlpha = 0.75; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.stroke();
        }
        g.restore();
      }
      g.save(); g.lineJoin = 'round';
      // interiorul (se vede când e deschis)
      if (open) { g.fillStyle = col; g.strokeStyle = OUT; g.lineWidth = 10; g.beginPath(); g.ellipse(cx, cy - h / 2, w / 2 - 14, 34 * k, 0, 0, 7); g.fill(); g.stroke(); }
      // corpul
      g.fillStyle = '#8a5a2b'; g.strokeStyle = OUT; g.lineWidth = 12; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h, 18); g.fill(); g.stroke();
      g.fillStyle = '#6d4420'; g.fillRect(cx - w / 2 + 8, cy + 20, w - 16, 16);
      for (const dx of [-120, 120]) { g.fillStyle = '#d9b24a'; g.beginPath(); g.roundRect(cx + dx - 20, cy - h / 2, 40, h, 4); g.fill(); g.lineWidth = 8; g.stroke(); }
      // capacul: se rotește în spate
      g.save(); g.translate(cx, cy - h / 2 - 150 * k); g.rotate(-0.16 * k);
      g.fillStyle = '#a06a33'; g.lineWidth = 12; g.beginPath(); g.moveTo(-w / 2 - 10, 0); g.lineTo(-w / 2 - 10, -50); g.quadraticCurveTo(0, -150, w / 2 + 10, -50); g.lineTo(w / 2 + 10, 0); g.closePath(); g.fill(); g.stroke();
      for (const dx of [-120, 120]) { g.fillStyle = '#d9b24a'; g.lineWidth = 8; g.beginPath(); g.rect(dx - 20, -92, 40, 92); g.fill(); g.stroke(); }
      g.restore();
      // lacătul
      if (!open) { g.fillStyle = '#f0cf6a'; g.lineWidth = 9; g.beginPath(); g.roundRect(cx - 30, cy - h / 2 - 22, 60, 62, 10); g.fill(); g.stroke(); g.fillStyle = OUT; g.beginPath(); g.arc(cx, cy - h / 2 + 4, 9, 0, 7); g.fill(); g.fillRect(cx - 4, cy - h / 2 + 6, 8, 18); }
      g.restore();
    },
  };
}

export const NVSCENES = { nvPath, nvChest };
