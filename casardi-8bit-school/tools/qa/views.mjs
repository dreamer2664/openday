// Camera notation: [x,y,z] and lookAt in fictional scene units. No geographic reference.
const groups = {
  F: 'prospetto',
  L: 'lati-retro',
  I: 'ingresso',
  C: 'corridoi',
  A: 'sale',
  S: 'scala',
  G: 'giardino',
  T: 'interazioni',
};
export const views = [];
const n = {};
function v(k, feature, pos, to, states = {}, evidence = 'scenografia') {
  const i = (n[k] = (n[k] || 0) + 1);
  views.push({
    id: k + String(i).padStart(2, '0'),
    area: groups[k],
    feature,
    pos,
    to,
    states,
    evidence,
  });
}
const add = (k, rows) => rows.forEach((a) => v(k, ...a));
add('F', [
  ['insieme frontale, orizzontalità', [0, 4.2, 27], [0, 4.0, 7]],
  ['obliqua sinistra, sequenza dei vani', [-15, 3.3, 21], [0, 4, 7.7]],
  ['obliqua destra, avanzamento delle lesene', [15, 4.0, 21.5], [-1, 4.1, 8]],
  ['profilo del coronamento dall’alto', [-7.5, 11.6, 19.5], [-1, 7.9, 8]],
  ['basamento ala sinistra', [-10.35, 1.11, 12.8], [-10.5, 0.54, 8]],
  ['davanzale a destra', [8.75, 1.9, 10.5], [7.55, 1.1, 8]],
  ['montanti del livello superiore', [-8.6, 6.05, 11.0], [-7.55, 6.5, 8]],
  ['lettura in diagonale lungo il cornicione', [12.1, 8.9, 10.8], [3.1, 8.6, 8.2]],
  ['risalto lapideo da sotto', [-3.8, 2.03, 11.4], [-2.05, 7.9, 8.55]],
  ['contrasto tra basamento e aureola di luce', [12.4, 1.8, 14.5], [9.7, 0.9, 8.3]],
  ['insegna tipografica frontale', [0, 3.57, 10.6], [0, 3.52, 8.3]],
  ['pennone e finitura dei pilastri', [2.7, 4.5, 10.45], [2.21, 4.43, 8.7]],
  ['finestre in asse tra i due livelli', [-11.9, 4.4, 14.1], [-10.9, 4.0, 8.0]],
  ['centro con fascia e imposta alta', [0.5, 7.65, 15.2], [0, 6.07, 8.1]],
  ['intero edificio oltre la panchina', [-10.5, 1.17, 19.4], [-1.5, 3.0, 8.4]],
  ['fianco destro del doppio risalto', [5.85, 4.05, 10.55], [1.8, 5.1, 8.33]],
  ['spigolo e ritorno della fascia a sinistra', [-15.7, 6.2, 12.7], [-11.7, 7.65, 7.3]],
  ['veduta alta dei due corpi', [11.6, 12.6, 20.5], [0, 4.7, 3.6]],
  ['ornato del parterre e finestra bassa', [-8.4, 0.76, 10.6], [-8.5, 1.22, 8.3]],
  ['ritmo delle ombre al suolo', [3.05, 0.78, 16.7], [0, 1.0, 8.4]],
]);
for (const i of [0, 1, 2, 3, 6, 7, 8, 12, 13, 15, 16])
  views[i].evidence = 'EVD-1936: motivo formale, non misure';
add('L', [
  ['lato sinistro, obliqua anteriore', [-16.4, 3.65, 7.72], [-13, 3.7, 0.4]],
  ['lato sinistro, tre piani di profondità', [-21.0, 2.4, -10.5], [-12.9, 3.7, 1.8]],
  ['lato destro visto dal giardino', [19.8, 3.5, -10.7], [13, 3.7, 1.5]],
  ['lato destro dal fronte', [16.5, 5.03, 7.68], [12.6, 4.25, -1.2]],
  ['spigolo posteriore del corpo sinistro', [-15.6, 2.85, -12.1], [-12.8, 4.5, -7.45]],
  ['spigolo posteriore destro dall’alto', [16.5, 10.25, -10.8], [11.7, 7.65, -6]],
  ['retro intero, asse centrale', [0, 3.1, -22.7], [0, 3.7, -7.5]],
  ['retro, obliqua lunga', [-5.95, 5.65, -19.1], [1.5, 4.1, -7.85]],
  ['architrave laterale da vicino', [15.9, 3.25, 1.2], [13, 3.26, 2]],
  ['due aperture alte sul lato opposto', [-17.2, 6.45, -0.85], [-12.95, 6.3, -2.2]],
  ['filo del marcapiano posteriore', [6.0, 4.28, -10.25], [-1.0, 4.16, -8]],
  ['affaccio interno visibile dal lato sinistro', [-15.7, 1.87, 5.25], [-12.9, 1.78, 5.76]],
  ['ombra della gronda sul fronte posteriore', [-6.7, 8.12, -11.4], [-3.5, 8.22, -8.0]],
  ['spessore del vetro e della spalla laterale', [14.68, 1.65, -5.1], [12.96, 1.62, -5.66]],
  ['incontro della copertura con il fianco', [16.1, 10.7, 2.1], [12.8, 8.62, 0.15]],
  ['retro, controllo a quota del marciapiede', [0.3, 0.8, -11.15], [2.8, 0.64, -8.2]],
  ['banchi e finestre nel corpo ovest', [-17.25, 1.61, -2.2], [-12.6, 1.86, -2.3]],
  ['lato giardino con panca e corpo alto', [5.7, 2.25, -15.75], [7.9, 3.2, -8]],
  ['vista alta da dietro la corte', [3.8, 14.4, -21.8], [0, 6.8, -3]],
  ['ordine laterale in forte scorcio', [-14.9, 4.73, -6.4], [-13, 5.3, 4.7]],
]);
add('I', [
  ['avvicinamento centrato al portone', [0, 1.53, 13.22], [0, 1.63, 8]],
  ['maniglia in risalto', [0.95, 1.32, 9.23], [0.73, 1.0, 8]],
  ['angolo del battente chiuso', [-1.48, 1.78, 10.0], [-0.45, 1.6, 8.05]],
  ['soglia e guida del pavimento', [1.21, 0.94, 9.46], [0, 0.13, 7.8], { 'd-fronte': 1 }],
  ['varco completo dalla piazza', [0.75, 1.65, 10.7], [-0.2, 1.45, 6.0], { 'd-fronte': 1 }],
  ['atrio oltre lo stipite', [0.17, 1.62, 8.23], [0.25, 1.7, 2.04], { 'd-fronte': 1 }],
  ['tappeto a intarsio da quota d’occhio', [1.96, 1.65, 6.98], [0, 0.05, 5.8], { 'd-fronte': 1 }],
  ['portone dall’interno', [0.2, 1.63, 4.05], [0, 1.64, 7.9]],
  ['lato interno della cerniera', [-2.95, 1.55, 6.55], [-0.72, 1.45, 7.8], { 'd-fronte': 0.75 }],
  ['orientamento verso il Classico', [0.4, 1.65, 5.7], [-4.51, 2.08, 3.6]],
  ['orientamento verso Scienze umane', [-0.34, 1.6, 5.13], [4.55, 1.76, 2.96]],
  ['punto di arrivo e primi gradini', [0.48, 1.53, 5.91], [0, 0.83, 2.39]],
  ['scritte sopra il portale interno', [-1.78, 2.12, 4.68], [0, 3.2, 7.95]],
  ['ortogonalità soglia, stipite e zoccolo', [1.92, 0.86, 5.81], [0.92, 0.5, 7.91]],
  [
    'rientro con vista verso il lato opposto',
    [-0.45, 1.82, 9.15],
    [2.57, 1.42, 4.25],
    { 'd-fronte': 1 },
  ],
]);
add('C', [
  ['galleria bassa sinistra verso i pannelli', [-2.87, 1.55, 5.32], [-2.96, 1.66, -5.52]],
  ['galleria bassa destra verso il fondo', [2.77, 1.63, 5.86], [2.84, 1.81, -6.55]],
  ['porte e ringhiera dal fondo ovest', [-2.98, 1.69, -6.8], [-3.18, 1.81, 4.63]],
  ['fondo est con luce dalla finestra', [2.8, 1.62, -3.14], [2.55, 1.83, -7.9]],
  ['pannello tipografico Classico', [-2.32, 1.76, 1.76], [-4.5, 2.41, 3.94]],
  ['cartello del Laboratorio delle idee', [2.1, 1.84, 5.47], [4.5, 2.4, 2.91]],
  ['intarsio a lato della scala', [2.64, 0.99, 1.62], [3.03, 0.035, -0.53]],
  ['primo ballatoio, svolta a sinistra', [0.02, 5.77, -6.72], [-3.46, 5.7, -5.1]],
  ['ballatoio superiore verso la sala musica', [-2.91, 5.76, -5.7], [-3.8, 5.91, -2.4]],
  ['ballatoio superiore, porta archivio', [2.71, 5.83, -5.65], [4.48, 6.46, -2.5]],
  ['corridoio alto, guardia anteriore', [-3.14, 5.86, 0.81], [-0.1, 5.2, 3.17]],
  ['finestre del ballatoio e vista esterna', [1.66, 5.85, 5.55], [0.19, 6.16, 7.98]],
  ['plafoniera e trave dal corridoio superiore', [-2.37, 5.71, -1.72], [2.53, 7.08, 5.71]],
  [
    'sala visibile dal corridoio a porta aperta',
    [-2.73, 1.62, 4.3],
    [-8.7, 1.62, 2.9],
    { 'd-classico': 1 },
  ],
  ['strettoia evitata su corridoio alto', [3.25, 5.82, 2.34], [2.86, 5.68, -4.36]],
]);
add('A', [
  ['aula Classico, veduta dei tavoli', [-6.85, 1.75, 3.66], [-9.65, 1.01, -3.43]],
  ['vasi torniti e colonne', [-9.19, 1.72, 3.85], [-10.96, 1.98, 6]],
  ['libri e ripiani sulla parete interna', [-8.33, 1.63, -4.07], [-4.99, 1.23, -4.67]],
  ['banco con libro e sedia', [-8.69, 1.99, -1.35], [-7.51, 0.74, -3.66]],
  ['leggio Classico fronte', [-8.06, 1.79, 3.41], [-8.72, 1.51, 1.5]],
  ['sala delle idee, parete dialogo', [11.02, 1.79, 0.2], [5.35, 1.74, -3.74]],
  ['tavolo comune e cerchio di sedie', [8.24, 1.92, -0.97], [9.26, 0.7, -4.48]],
  ['scheda Scienze umane', [7.15, 1.69, 1.98], [8.73, 1.49, 0.57]],
  ['stampa del dialogo', [8.7, 1.91, 3.73], [4.75, 1.95, 5.68]],
  ['finestre oltre il posto a sedere', [7.12, 1.28, -2.38], [10.1, 1.09, -5.34]],
  ['coda del pianoforte e leggii', [-11.91, 5.87, -6.89], [-8.56, 5.43, -1.17]],
  ['tasti bianchi e neri', [-8.88, 5.85, -3.0], [-9.42, 5.21, -3.89]],
  ['pannelli acustici adiacenti ai vetri', [-9.62, 5.93, 1.06], [-12.66, 6.32, 0.06]],
  ['leggii rivolti al musicista', [-9.14, 5.78, 6.69], [-9.7, 5.52, 4.47]],
  ['sala armonie: partitura sul muro', [-9.5, 5.91, 5.6], [-5.1, 6.0, 2.95]],
  ['archivio: foto d’epoca incorniciata', [8.45, 6.15, 2.02], [4.67, 6.19, 2.12]],
  ['tavolo delle stampe', [9.51, 6.0, 3.24], [10.92, 5.01, 4.94]],
  ['cartel d’archivio e vista interna', [8.21, 5.89, -2.26], [9.23, 5.58, 0.06]],
  ['rack e libri del piano alto', [8.0, 5.79, 6.32], [4.99, 5.36, 5.55]],
  [
    'relazione tra archivio e ballatoio',
    [8.03, 5.79, -3.64],
    [4.5, 5.78, -2.4],
    { 'd-archivio': 1 },
  ],
]);
views.find((x) => x.id === 'A16').evidence = 'EVD-1936: foto esposta, collocazione inventata';
add('S', [
  ['origine della rampa, vista ampia', [0.15, 1.6, 6.62], [0, 1.95, -0.8]],
  ['prima alzata dal basso', [-0.51, 0.65, 4.65], [-0.69, 0.25, 2.95]],
  ['pedate superiori allineate', [0, 3.51, -0.41], [0.2, 4.52, -4.37]],
  ['corrimano sinistro in ascesa', [-0.86, 2.89, 0.5], [-1.29, 3.59, -2.01]],
  ['corrimano destro e luce', [0.79, 3.49, -0.44], [1.32, 4.34, -3.21]],
  ['mezzeria della rampa in discesa', [0.06, 3.61, -0.78], [0, 1.32, 2.77]],
  ['giunto all’ultimo gradino', [-0.27, 5.69, -5.98], [0, 4.13, -4.62]],
  ['pianerottolo in rapporto alla ringhiera', [2.43, 5.76, -6.39], [-0.85, 4.92, -4.47]],
  ['arrivo frontale del piano alto', [0.01, 5.34, -4.14], [0, 5.93, -7.8]],
  ['protezione dell’imbocco visto dall’alto', [0.77, 5.89, 4.64], [-0.18, 4.77, 2.28]],
  ['asta superiore dal ballatoio ovest', [-2.66, 5.53, -1.44], [-1.4, 4.96, -0.1]],
  ['fianco a gradoni dal corridoio basso', [-3.22, 1.75, -2.38], [-1.24, 2.64, -2.79]],
  ['targa di livello sul parapetto', [0.06, 5.35, 5.59], [0, 4.85, 3.17]],
  ['discesa con vista verso la soglia', [0.02, 4.62, -2.93], [0.27, 1.88, 6.86], { 'd-fronte': 1 }],
  ['sbocco della rampa verso il museo', [-0.85, 5.51, -4.61], [-2.15, 5.58, -6.15]],
]);
add('G', [
  ['corte delle stampe, insieme', [0.35, 2.65, -19.38], [0.05, 1.96, -10.25]],
  ['cartello della stampa', [-5.3, 1.8, -14.48], [-3.69, 1.63, -12.4]],
  ['parterre fiorito al sole', [10.54, 0.98, -14.62], [9.47, 0.48, -12.58]],
  ['panca e attacco del basamento', [5.38, 1.41, -12.55], [7.04, 0.49, -10.5]],
  ['lampione oltre il giardino', [13.3, 2.25, -14.57], [14.73, 2.61, -11.0]],
  ['pino come quinta, corte sullo sfondo', [-11.14, 2.56, -18.03], [-6.13, 2.65, -12.4]],
  ['carta e fioriera centrale', [2.02, 1.71, -18.13], [3.89, 1.29, -12.27]],
  ['marciapiede e striscia stradale', [-4.85, 1.12, 22.79], [-2.9, 0.21, 18.94]],
  ['panchina nella piazza di gioco', [-5.63, 1.26, 14.09], [-6.98, 0.58, 12.25]],
  ['tettoie degli alberi e facciata in lontananza', [23.3, 4.03, 15.2], [13.15, 3.77, 8.6]],
]);
add('T', [
  ['rotazione portone al 42%', [0.9, 1.58, 9.92], [-0.35, 1.23, 7.53], { 'd-fronte': 0.42 }],
  [
    'soglia Classico, apertura al 65%',
    [-2.75, 1.66, 3.25],
    [-4.91, 1.3, 3.72],
    { 'd-classico': 0.65 },
  ],
  [
    'anta Scienze umane vista dalla sala',
    [6.41, 1.62, 3.71],
    [4.5, 1.33, 2.94],
    { 'd-umane': 0.53 },
  ],
  [
    'interazione musica sul livello alto',
    [-2.83, 5.88, -3.66],
    [-4.7, 5.51, -2.63],
    { 'd-musica': 0.72 },
  ],
  [
    'uscita con anta completamente accostata al lato',
    [0.55, 1.57, 6.11],
    [0.09, 1.47, 12.63],
    { 'd-fronte': 1 },
  ],
]);
if (
  views.length !== 120 ||
  new Set(views.map((v) => JSON.stringify([v.pos, v.to, v.states]))).size !== 120
)
  throw Error('Matrice non valida');
