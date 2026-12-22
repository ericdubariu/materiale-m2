// Tema, citită din comun/tema.css, pentru desenele pe canvas. Nu scrie culori aici: le schimbi în tema.css.
const cs = () => getComputedStyle(document.body || document.documentElement);
const memo = new Map();
export function cul(nume) {
  // cul('albastru') → '#00B7FF'; cul('acc') = accentul curent (materia sau culoarea din cufăr; nu se memorează, se poate schimba)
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

// culorile din cufăr: setul Modulului 2 (la modul nou se schimbă setul aici și în tema.css)
export const SET_CULORI = 'm2';
export const CULORI = [
  // id, nume, raritate, culoare de previzualizare
  ['albastru', 'Albastru', 'comun', '#00B7FF'], ['verde', 'Verde', 'comun', '#00E676'], ['galben', 'Galben', 'comun', '#FFD600'],
  ['portocaliu', 'Portocaliu', 'comun', '#FF8A00'], ['violet', 'Violet', 'comun', '#B14DFF'], ['roz', 'Roz', 'comun', '#FF4FA3'],
  ['turcoaz', 'Turcoaz', 'rar', '#00E5C8'], ['lime', 'Lime', 'rar', '#B6FF00'], ['magenta', 'Magenta', 'rar', '#FF2BD6'],
  ['alb', 'Alb pur', 'epic', '#FFFFFF'], ['azur', 'Azur electric', 'epic', '#2979FF'],
  ['auriu', 'Auriu', 'legendar', '#FFC400'], ['curcubeu', 'Curcubeu', 'legendar', 'conic-gradient(#FF4FA3,#B14DFF,#00B7FF,#00E676,#FFD600,#FF8A00,#FF4FA3)'],
];
export const SANSE = [['comun', 0.62], ['rar', 0.25], ['epic', 0.10], ['legendar', 0.03]];
export const culoareDupaId = (id) => CULORI.find((c) => c[0] === id);
export function aplicaCuloare(id) {
  const r = document.documentElement;
  if (id && id !== 'materie' && culoareDupaId(id)) r.dataset.culoare = id; else delete r.dataset.culoare;
}
