// Views of the invented exhibit, never coordinates of any real premises.
const sets = {
  C: [
    ['Corte al primo ingresso', [2.6, 1.43, -12.37], [0.8, 2.13, -36.6]],
    ['Vista dal belvedere', [-1.45, 5.72, -11.56], [-1.2, 1.53, -26.85]],
    ['Dal giardino verso il palco', [11.46, 2.32, -16.38], [0.33, 2.41, -39.92]],
    ['La nuova loggia oltre il mosaico', [6.75, 2.02, -24.42], [-19.9, 2.76, -22.93]],
    ['Tre quinte dalla scena', [1.14, 2.32, -41.75], [-0.92, 2.73, -12.48]],
    ['Stella a otto raggi', [3.34, 6.95, -16.54], [-0.5, 0.12, -24]],
    ['Scala tra sedute e pedane', [-11.06, 1.37, -31.44], [-4.69, 1.7, -42.55]],
    ['Altezza delle ali rispetto alla corte', [10.65, 4.07, -34.49], [-11.4, 3.18, -13.75]],
  ],
  L: [
    ['Intero ordine della loggia', [-9.1, 2.66, -7.9], [-20.2, 3.18, -20.76]],
    ['Passaggio tra i pilastri', [-19.25, 1.26, -9.85], [-20.55, 1.96, -31.25]],
    ['Pannelli e libri alla quota di lettura', [-24.72, 1.58, -19.95], [-28.59, 1.66, -23.25]],
    ['Volume alto, stendardi e spigolo di ritorno', [-14.05, 4.57, -28.2], [-18.95, 6.25, -18.65]],
    ['Atelier aperto verso la corte', [9.8, 2.65, -33.38], [21.0, 2.53, -22.1]],
    ['Portico sonoro dall’interno', [18.18, 1.38, -11.9], [23.1, 1.98, -23.2]],
    ['Il carillon nel padiglione', [20.4, 1.5, -17.9], [24.37, 1.33, -21.78]],
    ['Tre lucernari sull’atelier', [14.1, 8.25, -9.35], [24.2, 5.59, -22.5]],
  ],
  T: [
    ['Palco e sipario dalla platea', [1.34, 1.42, -28.95], [0.4, 3.54, -41.46]],
    ['Accesso con pedate visibili', [-6.84, 1.45, -36.85], [-3.03, 0.88, -41.65]],
    ['Loggia di raccordo alla quinta', [-17.18, 1.6, -33.6], [-16.05, 2.58, -41.44]],
    ['Padiglione teatrale in obliquo', [11.55, 3.17, -35.75], [-1.3, 3.53, -44.34]],
    ['Dipinto originale sul fondale', [0.28, 3.21, -41.4], [0.55, 3.52, -47.6]],
    ['Comando del sipario', [5.47, 2.12, -42.68], [3.6, 1.55, -45.0]],
    ['Dalla quinta verso il cortile', [11.35, 2.48, -44.15], [-1.25, 2.78, -19.27]],
    ['Padiglioni dal passaggio orientale', [17.85, 1.5, -36.65], [6.4, 2.4, -29.3]],
  ],
  A: [
    ['Campo largo, ingombro maggiore', [35, 33, 28], [0, 2.7, -17]],
    ['Corte e corpo anteriore dal fondo', [-27, 31, -59], [0, 2.0, -19]],
    ['Corte zenitale, solo render', [0, 39, -19.8], [-0.4, 0, -23.9]],
    ['Ali a quote differenti', [25.6, 14.1, -49.8], [-3.0, 2.5, -18.1]],
    ['Rapporto tra terrazza e corte', [-15.5, 12.35, -31.64], [0.2, 3.0, -9.4]],
    ['Quinte oltre il prospetto R2', [-26.8, 10.7, 19.0], [0.8, 4.27, -6.6]],
  ],
  S: [
    ['Dall’atrio: porta della corte', [2.76, 1.52, -4.04], [2.65, 1.97, -8.0]],
    ['Gradino zero e rampa dolce', [2.63, 1.52, -7.12], [2.68, 1.06, -13], { 'd-corte': 1 }],
    ['Rientro dalla corte', [0.9, 1.53, -13.9], [2.48, 2.42, -7.8], { 'd-corte': 1 }],
    ['Dal ballatoio verso il belvedere', [-0.43, 5.73, -5.6], [0.18, 5.57, -14.9]],
    ['Protezione al bordo del belvedere', [3.07, 5.72, -9.85], [-2.3, 4.7, -12.45]],
  ],
  P: [
    ['Partenza alternativa nella corte', [3.95, 1.22, -13.72], [0.65, 2.45, -41.7]],
    ['Il fronte R2 rimane riconoscibile', [1.67, 2.61, 23.1], [0.72, 4.03, 5.16]],
    ['Verso i padiglioni dalla passeggiata', [-32.95, 1.25, -43.4], [-20.12, 3.4, -34.25]],
    ['Il portico lascia libera la visuale', [-17.88, 1.22, -27.21], [-2.84, 1.5, -24.28]],
    ['Ballatoio, panorama e percorso di ritorno', [0.6, 5.72, -11.72], [0.05, 4.17, -7.25]],
  ],
};
export const courtViews = Object.entries(sets).flatMap(([area, ls]) =>
  ls.map(([label, eye, to, doors = {}], i) => ({
    id: area + String(i + 1).padStart(2, '0'),
    label,
    eye,
    to,
    doors,
  })),
);
