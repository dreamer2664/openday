// The parquet is a mouse target, NEVER a touch shot control. For the mouse,
// delay irreversible actions (jump/gather/sync) until a stationary release.
export function bindShots({ view, space, button, touch, active, game, input, hud }) {
  let press = null;
  function cancel() {
    if (!press) return;
    const p = press;
    press = null;
    if (p.charge && game()?.charge === p.charge) game().cancelCharge();
  }
  function bind(el, floor) {
    const inside = (e) => {
        const r = space.getBoundingClientRect();
        return (
          e.clientX >= r.left && e.clientX < r.right && e.clientY >= r.top && e.clientY < r.bottom
        );
      },
      drag = (e) =>
        floor && (!inside(e) || Math.hypot(e.clientX - press.x, e.clientY - press.y) > 5);
    el.addEventListener('pointerdown', (e) => {
      if (
        !active() ||
        e.button !== 0 ||
        press ||
        game().charge ||
        (floor && (e.pointerType !== 'mouse' || !inside(e)))
      )
        return;
      e.preventDefault();
      if (floor && document.activeElement !== view) {
        view.focus({ preventScroll: true });
        return;
      }
      const s = game();
      input();
      const defer = floor && (s.dunk || !s.you.has || s.dunkEligible() || s.contest);
      press = {
        id: e.pointerId,
        el,
        x: e.clientX,
        y: e.clientY,
        defer,
        owner: s.ball.owner,
        dunk: s.dunk,
        control: s.control,
        bad: false,
      };
      el.setPointerCapture(e.pointerId);
      if (!defer) {
        s.startShot();
        press.charge = s.charge;
        if (press.charge) press.charge.pointer = true;
      }
      hud();
    });
    el.addEventListener('pointermove', (e) => {
      if (press?.id === e.pointerId && drag(e)) {
        press.bad = true;
        if (press.charge && game()?.charge === press.charge) game().cancelCharge();
      }
    });
    el.addEventListener('pointerup', (e) => {
      if (press?.id !== e.pointerId) return;
      const p = press,
        s = game();
      if (!active() || p.bad || drag(e)) {
        cancel();
        return;
      }
      press = null;
      if (p.defer) {
        if (s.control === p.control && s.ball.owner === p.owner && s.dunk === p.dunk) s.startShot();
      } else if (s.charge === p.charge || s.dunk) s.release();
      hud();
    });
    for (const ev of ['pointercancel', 'lostpointercapture'])
      el.addEventListener(ev, (e) => {
        if (press?.id === e.pointerId) cancel();
      });
  }
  if (!touch) bind(view, true);
  bind(button, false);
  return cancel;
}
