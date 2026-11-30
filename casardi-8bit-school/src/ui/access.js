export function focusLoop(el, scope = () => el) {
  el.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !el.open) return;
    const box = scope(),
      nodes = [
        ...box.querySelectorAll(
          'button:not([disabled]),a[href],summary,input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex="0"]',
        ),
      ].filter((n) => n.getClientRects().length && !n.closest('[inert]'));
    if (!nodes.length) {
      e.preventDefault();
      el.focus();
      return;
    }
    const i = nodes.indexOf(document.activeElement);
    if (i < 0 || (e.shiftKey ? i === 0 : i === nodes.length - 1)) {
      e.preventDefault();
      nodes[e.shiftKey ? nodes.length - 1 : 0].focus({ preventScroll: true });
    }
  });
}
export function shield(on) {
  for (const q of document.querySelectorAll('body > header,body > main,body > footer,body > .skip'))
    q.inert = on;
  document.documentElement.classList.toggle('locked', on);
  document.body.classList.toggle('modal-lock', on);
}
export function buttonTypes(root = document) {
  for (const b of root.querySelectorAll('button:not([type])')) b.type = 'button';
}
export const commands = [
  ['WASD / FRECCE', 'Cammina', 'JOYSTICK'],
  ['TRASCINA', 'Guarda intorno', 'TRASCINA'],
  ['E / CLICK', 'Interagisci', 'A'],
  ['J L / I K', 'Ruota / inclina'],
  ['SHIFT', 'Passo veloce'],
  ['G', 'Apri o chiudi la mappa'],
  ['T', 'Apri o chiudi il taccuino'],
  ['P', 'Foto cartolina'],
  ['ESC', 'Chiudi pannello / esci dalla scena espansa / pausa'],
];
export const manualKeys = () =>
  `<div class="legend">${commands.map(([k, a]) => `<div>${a} <kbd>${k}</kbd></div>`).join('')}</div>`;
export const stripKeys = (touch) =>
  commands
    .slice(0, 3)
    .map(([k, a, t]) => `<span><kbd>${touch ? t : k}</kbd> ${a.toLowerCase()}</span>`)
    .join('');
export function probeGL() {
  try {
    const c = document.createElement('canvas'),
      g = c.getContext('webgl2', { alpha: false, antialias: false });
    if (!g) return false;
    g.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}
