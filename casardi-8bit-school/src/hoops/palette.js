// Documented 2C03 RGB DAC values (hardware facts, not artwork); no runtime dependency.
// https://www.nesdev.org/wiki/PPU_palettes#2C03_and_2C05 ; channels: round(255*n/7).
const dac = `333 014 006 326 403 503 510 420 320 120 031 040 022 000 000 000
555 036 027 407 507 704 700 630 430 140 040 053 044 000 000 000
777 357 447 637 707 737 740 750 660 360 070 276 077 000 000 000
777 567 657 757 747 755 764 772 773 572 473 276 467 000 000 000`.split(/\s+/);
export const PPU = dac.map(
  (s) =>
    '#' +
    [...s]
      .map((x) =>
        Math.round((+x * 255) / 7)
          .toString(16)
          .padStart(2, '0'),
      )
      .join(''),
);
export const ramps = {
  coach: { kit: [1, 17, 33], hair: [0, 16, 32], trim: 39 },
  rug: { kit: [16, 49, 32], hair: [13, 8, 24], trim: 22 },
  a: { kit: [9, 10, 27], hair: [13, 8, 0], trim: 32 },
  b: { kit: [13, 0, 16], hair: [13, 8, 0], trim: 54 },
  c: { kit: [13, 0, 16], hair: [13, 8, 24], trim: 5 },
  jolly: { kit: [12, 28, 33], hair: [0, 16, 32], trim: 43 },
};
const cache = new Map();
export function nearestPPU(hex) {
  if (cache.has(hex)) return cache.get(hex);
  const rgb = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const a = rgb(hex);
  let b,
    dist = Infinity;
  for (const q of PPU) {
    const c = rgb(q),
      d = (a[0] - c[0]) ** 2 * 0.3 + (a[1] - c[1]) ** 2 * 0.5 + (a[2] - c[2]) ** 2 * 0.2;
    if (d < dist) {
      b = q;
      dist = d;
    }
  }
  cache.set(hex, b);
  return b;
}
