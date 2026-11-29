const path = {
  map: 'M1 3h3V2h3v1h3v1h3V3h2v10h-2v1h-3v-1H7v-1H4v1H1zm2 2v6h2V4H4v1zm4 0v5h2v1h1V6H9V5zm5 1v6h1V5h-1z',
  play: 'M5 2h3v2h3v2h3v3h-3v2H8v2H5z',
  left: 'M10 2v3H7v2H5v2h2v2h3v3H7v-2H5v-2H3V6h2V4h2V2z',
  right: 'M5 2h3v2h2v2h2v4h-2v2H8v2H5v-3h3V9h2V7H8V5H5z',
  upRight: 'M5 3h8v8h-2V7H9v2H7v2H5v2H3v-2h2V9h2V7h2V5H5z',
  player: 'M6 1h4v1h1v4h-1v1H6V6H5V2h1zM4 8h8v1h2v5H2V9h2z',
  cube: 'M6 1h4v1h3v1h2v9h-2v1h-2v1H9v1H7v-1H5v-1H3v-1H1V3h2V2h3zm-2 4v1h3v6h2V6h3V5H9v1H7V5z',
  sound: 'M1 6h3V4h2V2h2v12H6v-2H4v-2H1zm9-1h2v2h1V5h2v2h-2v2h2v2h-2V9h-1v2h-2V9h2V7h-2z',
  soundOn:
    'M1 6h3V4h2V2h2v12H6v-2H4v-2H1zm9-2h2v2h1v4h-1v2h-2v-2h1V6h-1zm3-3h1v2h1v2h1v6h-1v2h-1v2h-1v-3h1V4h-1z',
  pause: 'M3 2h4v12H3zm6 0h4v12H9z',
  expand: 'M1 1h5v2H3v3H1zm9 0h5v5h-2V3h-3zM1 10h2v3h3v2H1zm12 0h2v5h-5v-2h3z',
  frame: 'M1 2h14v12H1zm2 2v7h10V4zM4 9h2V7h2v2h1V8h2v2H4z',
  close: 'M2 2h2v2h2v2h4V4h2V2h2v2h-2v2h-2v4h2v2h2v2h-2v-2h-2v-2H6v2H4v2H2v-2h2v-2h2V6H4V4H2z',
};
export function icon(key) {
  if (key === 'cab')
    return `<svg viewBox="0 0 32 34" aria-hidden="true" shape-rendering="crispEdges"><path fill="#f4bc61" d="M5 1h22v4h-2v11l4 5v11H3V20l4-4V5H5z"/><path fill="#ef7b59" d="M6 2h19v3H6zM4 24h24v6H4z"/><path fill="#343549" d="M9 7h14v10H9zM6 20h20v3H6zM12 26h8v2h-8z"/><path fill="#8fc5ad" d="M11 9h9v5h-9z"/><path fill="#f8e9bd" d="M12 10h5v1h-5zM10 17h2v4h-2zM20 19h3v2h-3z"/></svg>`;
  return `<svg aria-hidden="true" viewBox="0 0 16 16"><path fill="currentColor" d="${path[key] || path.frame}"/></svg>`;
}
export function paintIcons(scope = document) {
  scope.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
}
