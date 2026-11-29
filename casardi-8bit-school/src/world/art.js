// Original hand-authored sprites shared between the notebook and in-world signage.
const inks = {
  '.': null,
  '#': '#27273d',
  I: '#fff0cc',
  W: '#fff9e8',
  R: '#e66345',
  r: '#a14239',
  Y: '#f4bb57',
  g: '#418979',
  G: '#93c7a4',
  b: '#71628e',
  B: '#9c8db6',
  s: '#d59c6c',
};
const sprites = {
  book: [
    '................',
    '................',
    '...#####..###...',
    '.##IIIII##III##.',
    '.#IWWIII#IWWII#.',
    '.#IIIrrI#IIrrI#.',
    '.#IWWIII#IWIII#.',
    '.#IIIrrI#IIrrI#.',
    '.#IWWIII#IWWII#.',
    '.#IIIIII#IIIII#.',
    '.#r###II#II###r#',
    '.#RRrr#####rrRr#',
    '..##RRRr#rRRR##.',
    '....#######.....',
    '................',
    '................',
  ],
  voices: [
    '................',
    '.....######.....',
    '...##GGGGGG##...',
    '..#GGGggggGGG#..',
    '..#GGGGGGGGGG#..',
    '..#GGgggggGGG#..',
    '..#GGGGGGG#####.',
    '...##GGG##IIIIs#',
    '....#G##IWWIIIs#',
    '....##.#IIIrrIs#',
    '.......#IIIIIIIs#',
    '........##IIII##',
    '..........##I#..',
    '............##..',
    '................',
    '................',
  ],
  note: [
    '................',
    '.........#####..',
    '.....####YYYY#..',
    '...##YYYYYrrr#..',
    '...#YYrr####Y#..',
    '...#Y###...#Y#..',
    '...#Y#.....#Y#..',
    '...#Y#.....#Y#..',
    '...#Y#...###Y#..',
    '..##Y#..#RYYY#..',
    '.#RYY#..#YYY#...',
    '.#YYY#...###....',
    '..###...........',
    '................',
    '................',
    '................',
  ],
  frame: [
    '................',
    '..############..',
    '..#YYYYYYYYYY#..',
    '..#Y########Y#..',
    '..#Y#BBIIIB#Y#..',
    '..#Y#BIIIII#Y#..',
    '..#Y#ggGGGB#Y#..',
    '..#Y#gggGGG#Y#..',
    '..#Y#ggggGG#Y#..',
    '..#Y########Y#..',
    '..#YYYYYYYYYY#..',
    '..############..',
    '................',
    '................',
    '................',
    '................',
  ],
};
export function drawSprite(c, key, x = 0, y = 0, s = 1) {
  const rows = sprites[key] || sprites.book;
  rows.forEach((r, j) =>
    [...r].forEach((v, i) => {
      if (inks[v]) {
        c.fillStyle = inks[v];
        c.fillRect(x + i * s, y + j * s, s, s);
      }
    }),
  );
}
export function spriteURI(key) {
  const a = document.createElement('canvas');
  a.width = a.height = 18;
  drawSprite(a.getContext('2d'), key, 1, 1);
  return a.toDataURL();
}
export function seed(n) {
  return () => {
    n = (n * 1664525 + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
export function canvas(w, h, fn) {
  const a = document.createElement('canvas');
  a.width = w;
  a.height = h;
  const c = a.getContext('2d');
  c.imageSmoothingEnabled = false;
  fn(c, w, h);
  return a;
}
