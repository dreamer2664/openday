export function audioChip() {
  let ctx,
    on = false;
  function play(notes = [392, 494, 587]) {
    if (!on) return;
    try {
      ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      void ctx.resume().catch(() => {});
      let t = ctx.currentTime + 0.01;
      for (const f of notes) {
        const osc = ctx.createOscillator(),
          g = ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.032, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.12);
        t += 0.105;
      }
    } catch {
      /* Audio never blocks the visit. */
    }
  }
  return {
    get on() {
      return on;
    },
    toggle() {
      on = !on;
      play([392, 523]);
      return on;
    },
    play,
  };
}
