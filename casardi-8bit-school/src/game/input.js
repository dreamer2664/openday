import { clamp } from './physics.js';
// All inputs feed the same origin, collision solver and angular conventions.
export function controls(c, sim, cb) {
  const held = new Set(),
    stick = { x: 0, y: 0 };
  let drag = null,
    joystick = null,
    hover = null;
  const allowed = [
    'KeyW',
    'KeyA',
    'KeyS',
    'KeyD',
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'KeyJ',
    'KeyL',
    'KeyI',
    'KeyK',
    'ShiftLeft',
    'ShiftRight',
  ];
  function reset() {
    held.clear();
    stick.x = stick.y = 0;
    drag = joystick = hover = null;
    const s = document.querySelector('#stick span');
    if (s) s.style.transform = 'none';
  }
  window.addEventListener('blur', reset);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      reset();
      cb.suspend();
    }
  });
  window.addEventListener('keydown', (e) => {
    if (!cb.active() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (allowed.includes(e.code)) {
      e.preventDefault();
      held.add(e.code);
    }
    if (e.repeat) return;
    if (e.code === 'KeyE') {
      e.preventDefault();
      cb.use();
    }
    if (e.code === 'Escape') {
      e.preventDefault();
      cb.pause();
    }
    if (e.code === 'KeyG') {
      e.preventDefault();
      cb.map();
    }
    if (e.code === 'KeyT') {
      e.preventDefault();
      cb.book();
    }
    if (e.code === 'KeyM') {
      e.preventDefault();
      cb.audio();
    }
  });
  window.addEventListener('keyup', (e) => held.delete(e.code));
  const norm = (e) => {
    const rect = c.getBoundingClientRect();
    return {
      x: (2 * (e.clientX - rect.left)) / rect.width - 1,
      y: 1 - (2 * (e.clientY - rect.top)) / rect.height,
    };
  };
  c.addEventListener('pointerdown', (e) => {
    if (!cb.active() || e.button !== 0 || drag) return;
    c.focus({ preventScroll: true });
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, path: 0 };
    c.setPointerCapture(e.pointerId);
    hover = null;
  });
  c.addEventListener('pointermove', (e) => {
    if (!cb.active()) return;
    if (!drag) {
      hover = e.pointerType === 'mouse' ? norm(e) : null;
      return;
    }
    if (e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    drag.path += Math.abs(dx) + Math.abs(dy);
    drag.x = e.clientX;
    drag.y = e.clientY;
    sim.p.yaw -= dx * 0.005;
    sim.p.pitch = clamp(sim.p.pitch - dy * 0.004, -1.12, 1.12);
  });
  c.addEventListener('pointerup', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const click = drag.path < 6;
    drag = null;
    if (c.hasPointerCapture(e.pointerId)) c.releasePointerCapture(e.pointerId);
    if (click && cb.active()) {
      const q = norm(e);
      cb.use(q);
    }
  });
  c.addEventListener('pointerleave', () => {
    hover = null;
  });
  c.addEventListener('pointercancel', () => {
    drag = hover = null;
  });
  const pad = document.querySelector('#stick'),
    knob = pad.querySelector('span');
  const update = (e) => {
    const a = pad.getBoundingClientRect(),
      r = a.width * 0.33,
      dx = (e.clientX - a.left - a.width / 2) / r,
      dy = (e.clientY - a.top - a.height / 2) / r,
      n = Math.max(1, Math.hypot(dx, dy));
    stick.x = dx / n;
    stick.y = dy / n;
    knob.style.transform = `translate(${stick.x * r}px,${stick.y * r}px)`;
  };
  pad.addEventListener('pointerdown', (e) => {
    if (!cb.active() || joystick !== null) return;
    e.preventDefault();
    joystick = e.pointerId;
    pad.setPointerCapture(joystick);
    update(e);
  });
  pad.addEventListener('pointermove', (e) => {
    if (e.pointerId === joystick) update(e);
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
    pad.addEventListener(name, (e) => {
      if (e.pointerId !== joystick) return;
      joystick = null;
      stick.x = stick.y = 0;
      knob.style.transform = 'none';
    });
  function step(dt) {
    const has = (...codes) => (codes.some((k) => held.has(k)) ? 1 : 0);
    const side = has('KeyD', 'ArrowRight') - has('KeyA', 'ArrowLeft') + stick.x,
      forward = has('KeyW', 'ArrowUp') - has('KeyS', 'ArrowDown') - stick.y;
    const n = Math.max(1, Math.hypot(side, forward));
    const speed = ((has('ShiftLeft', 'ShiftRight') ? 5.6 : 3.35) * dt) / n;
    const p = sim.p;
    p.yaw += (has('KeyJ') - has('KeyL')) * 1.65 * dt;
    p.pitch = clamp(p.pitch + (has('KeyI') - has('KeyK')) * 1.15 * dt, -1.12, 1.12);
    sim.move(
      (side * Math.cos(p.yaw) - forward * Math.sin(p.yaw)) * speed,
      (-side * Math.sin(p.yaw) - forward * Math.cos(p.yaw)) * speed,
    );
  }
  return {
    step,
    reset,
    get hover() {
      return drag ? null : hover;
    },
  };
}
