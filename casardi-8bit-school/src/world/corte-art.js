import * as T from 'three';
import { canvas, seed } from './art.js';
import { texture } from './materials.js';
const ink = '#273d4a',
  honey = '#edc076',
  mint = '#66a7a0',
  cream = '#fae9c6',
  clay = '#be7058';
const poly = (c, pts, fill) => {
  c.fillStyle = fill;
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fill();
};
export function mosaic() {
  return new T.MeshLambertMaterial({
    map: texture(
      canvas(256, 256, (c) => {
        const rand = seed(2308);
        c.fillStyle = '#d5bb8f';
        c.fillRect(0, 0, 256, 256);
        // Four tesserae per block, a braided border and a large eight-point central star.
        for (let y = 0; y < 128; y++)
          for (let x = 0; x < 128; x++) {
            const dx = x - 63.5,
              dy = y - 63.5,
              ad = Math.min(x, y, 127 - x, 127 - y),
              r = Math.hypot(dx, dy),
              ang = Math.atan2(dy, dx);
            let col = '#d7ba8b';
            if (ad < 2) col = ink;
            else if (ad < 4) col = cream;
            else if (ad < 9) {
              const t = (Math.min(x, 127 - x) >= Math.min(y, 127 - y) ? x : y) % 12;
              col = t < 6 === ad < 6 ? '#8c5646' : honey;
            } else if (ad < 10) col = ink;
            else if (r > 49) col = Math.abs(dx) + Math.abs(dy) > 88 ? '#b77f5e' : '#daba88';
            else if (r > 46) col = ink;
            else if (r > 43) col = cream;
            else if (r > 40) col = Math.floor(((ang + Math.PI) / Math.PI) * 20) % 2 ? honey : mint;
            else col = '#426c74';
            const spike = Math.max(Math.abs(Math.cos(4 * ang)), 0) ** 7;
            if (r < 15 + 24 * spike) col = Math.sin(8 * ang) > 0 ? '#f2ce8c' : '#d89b62';
            if (r < 12) col = cream;
            if (r < 8) col = clay;
            if (r < 4) col = '#f9da8b';
            c.fillStyle = col;
            c.fillRect(x * 2, y * 2, 2, 2);
            const v = rand();
            if (v < 0.17) {
              c.fillStyle = v < 0.08 ? '#ffffff17' : '#403d4720';
              c.fillRect(x * 2, y * 2, 1, 1);
            }
          }
      }),
    ),
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
}
const posters = new Map();
export function printImage(kind) {
  if (posters.has(kind)) return posters.get(kind);
  const mat = new T.MeshBasicMaterial({
    map: texture(
      canvas(240, 144, (c) => {
        const r = seed(kind === 'stage' ? 552 : 28);
        c.fillStyle = kind === 'west' ? '#35696c' : kind === 'east' ? '#d38b5e' : '#263e55';
        c.fillRect(0, 0, 240, 144);
        if (kind === 'stage') {
          // Original backdrop: lyre like an open book, golden sun, stars and two stepped hills.
          c.fillStyle = '#e7be76';
          c.beginPath();
          c.arc(120, 58, 39, 0, 2 * Math.PI);
          c.fill();
          poly(
            c,
            [
              [0, 104],
              [34, 79],
              [71, 94],
              [103, 73],
              [139, 89],
              [179, 65],
              [240, 91],
              [240, 144],
              [0, 144],
            ],
            '#497b79',
          );
          poly(
            c,
            [
              [0, 123],
              [46, 93],
              [83, 108],
              [124, 95],
              [167, 109],
              [199, 86],
              [240, 105],
              [240, 144],
              [0, 144],
            ],
            '#b57a61',
          );
          for (let i = 0; i < 43; i++) {
            const x = (r() * 238) | 0,
              y = (9 + r() * 74) | 0;
            if (Math.hypot(x - 120, y - 58) > 44) {
              c.fillStyle = i % 4 ? '#c2cfbb' : '#f8d996';
              c.fillRect(x, y, i % 5 ? 1 : 3, i % 5 ? 2 : 1);
            }
          }
          c.strokeStyle = ink;
          c.lineWidth = 5;
          c.beginPath();
          c.moveTo(97, 38);
          c.bezierCurveTo(76, 64, 103, 88, 120, 89);
          c.bezierCurveTo(142, 85, 157, 58, 142, 38);
          c.stroke();
          c.fillStyle = ink;
          c.fillRect(97, 39, 45, 4);
          for (let x = 104; x < 140; x += 8) c.fillRect(x, 42, 2, 34 - Math.abs(120 - x) / 2);
          c.fillRect(109, 88, 23, 4);
          // Golden laurel sprays flank the emblem on a hand-printed landscape.
          for (const side of [-1, 1]) {
            const ox = 120 + side * 78;
            c.strokeStyle = '#e1c791';
            c.lineWidth = 1.5;
            c.beginPath();
            c.moveTo(ox - side * 10, 107);
            c.quadraticCurveTo(ox + side * 11, 91, ox + side * 13, 66);
            c.stroke();
            for (let j = 0; j < 7; j++) {
              const x = ox + side * (-6 + j * 2.85),
                y = 103 - j * 5.2;
              poly(
                c,
                [
                  [x, y],
                  [x + side * 10, y - 6],
                  [x + side * 7, y - 1],
                ],
                '#d5caa0',
              );
              poly(
                c,
                [
                  [x + side * 1, y - 1],
                  [x - side * 4, y - 11],
                  [x - side * 4, y - 4],
                ],
                '#92b5a4',
              );
            }
          }
          for (let j = 0; j < 20; j++) {
            const x = 5 + ((j * 21) % 230),
              y = 112 + ((j * 7) % 8);
            c.fillStyle = '#e6ba88';
            c.fillRect(x, y, 4 + (j % 5), 1);
          }
        } else if (kind === 'west') {
          poly(
            c,
            [
              [33, 39],
              [109, 48],
              [119, 62],
              [119, 113],
              [106, 101],
              [33, 89],
            ],
            cream,
          );
          poly(
            c,
            [
              [125, 61],
              [137, 44],
              [209, 33],
              [209, 85],
              [141, 100],
              [125, 113],
            ],
            honey,
          );
          for (let j = 0; j < 4; j++) {
            poly(
              c,
              [
                [48, 52 + 9 * j],
                [99, 59 + 9 * j],
                [99, 61 + 9 * j],
                [48, 55 + 9 * j],
              ],
              '#a88e73',
            );
            poly(
              c,
              [
                [145, 56 + j * 9],
                [194, 47 + j * 9],
                [194, 50 + j * 9],
                [145, 59 + j * 9],
              ],
              '#b8875b',
            );
          }
        } else {
          for (let i = 0; i < 13; i++) {
            const h = Math.round(19 + 58 * Math.abs(Math.sin(i * 0.72)));
            c.fillStyle = [ink, '#527e79', cream, '#9e5b48'][i % 4];
            c.fillRect(22 + i * 15, 71 - Math.ceil(h / 2), 8, h);
          }
        }
        c.strokeStyle = cream;
        c.lineWidth = 2;
        c.strokeRect(4, 4, 232, 136);
        c.fillStyle = kind === 'west' ? '#213f44' : ink;
        c.fillRect(5, 121, 230, 18);
        c.font = '8px "Press Start 2P", monospace';
        c.fillStyle = cream;
        c.textAlign = 'center';
        c.fillText(
          kind === 'stage'
            ? 'TEATRO DELLE MUSE'
            : kind === 'west'
              ? 'PAROLE IN ASCOLTO'
              : 'OFFICINA DEL SUONO',
          120,
          133,
        );
      }),
    ),
    side: T.DoubleSide,
  });
  posters.set(kind, mat);
  return mat;
}
