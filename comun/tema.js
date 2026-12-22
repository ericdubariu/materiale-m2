// Tema, citită din comun/tema.css, pentru desenele pe canvas. Nu scrie culori aici: le schimbi în tema.css.
const cs = () => getComputedStyle(document.body || document.documentElement);
const memo = new Map();
export function cul(nume) {
  // cul('albastru') → '#00B7FF'; cul('acc') = accentul paginii (culoarea materiei)
  if (nume !== 'acc' && memo.has(nume)) return memo.get(nume);
  const v = cs().getPropertyValue('--' + nume).trim() || '#FFFFFF';
  if (nume !== 'acc') memo.set(nume, v);
  return v;
}
export const NEGRU = '#000000';
export const ALB = '#FFFFFF';
// paleta desenelor, în ordinea în care se dau culorile structurilor (aceeași structură = aceeași culoare în tot deck-ul)
export const PALETA = ['albastru', 'verde', 'galben', 'portocaliu', 'violet', 'roz'];
export const pal = (k) => cul(PALETA[((k % PALETA.length) + PALETA.length) % PALETA.length]);
export const MATERII = {
  genetica: 'Genetică', histo: 'Histologie', farma: 'Farmacologie', fizio: 'Fiziologie', anatopat: 'Anatomie patologică', fiziopat: 'Fiziopatologie',
};
export const culMaterie = (m) => cul('m-' + m);
// fundalul oricărei scene: negru pur
export function fundal(g) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = NEGRU; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.restore(); }
