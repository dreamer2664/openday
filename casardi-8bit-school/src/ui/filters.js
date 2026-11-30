import { readLocal, writeLocal } from '../visit/state.js';
export const filters = ['Nessuno', 'CRT', 'Game Boy', 'C64'];
let value = readLocal('casardi.filter', 0);
if (!Number.isInteger(value) || value < 0 || value > 3) value = 0;
export function setFilter(i) {
  value = (i + 4) % 4;
  document.documentElement.dataset.filter = String(value);
  writeLocal('casardi.filter', value);
  for (const el of document.querySelectorAll('[data-filter-button]'))
    el.textContent = 'Filtro: ' + filters[value];
}
export function initFilters() {
  const map = (id, cols) =>
    `<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".21 .72 .07 0 0 .21 .72 .07 0 0 .21 .72 .07 0 0 0 0 0 1 0"/><feComponentTransfer>${['R', 'G', 'B'].map((c, i) => `<feFunc${c} type="discrete" tableValues="${cols.map((n) => (((n >> ((2 - i) * 8)) & 255) / 255).toFixed(4)).join(' ')}"/>`).join('')}</feComponentTransfer></filter>`;
  document.body.insertAdjacentHTML(
    'beforeend',
    `<svg class="filterDefs" aria-hidden="true" width="0" height="0"><defs>${map('pocket', [0x152e2b, 0x37634b, 0x88a957, 0xdbeb9b])}${map('breadbox', [0x252535, 0x42355d, 0x624581, 0x925956, 0xa37b48, 0x8e9e89, 0xbab2c6, 0xefdfbe])}<filter id="phosphor" color-interpolation-filters="sRGB"><feOffset in="SourceGraphic" dx="1" result="shift"/><feColorMatrix in="shift" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/><feColorMatrix in="SourceGraphic" values="0 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/><feBlend in2="r" mode="screen"/></filter></defs></svg>`,
  );
  setFilter(value);
}
export function nextFilter() {
  setFilter(value + 1);
}
export function filterName() {
  return filters[value];
}
