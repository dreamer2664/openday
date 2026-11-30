// Single opt-in audio context for the visit and both teams. Envelopes go to
// zero, and every transient disconnects on end. No downloaded samples.
export function audioChip() {
  let ctx,
    on = false,
    noise;
  let bus,
    theme = '',
    nextTheme = 0;
  const listeners = new Set();
  const status = () => (!on ? 'OFF' : ctx?.state === 'running' ? 'ON' : 'BLOCCATO');
  const notify = () => listeners.forEach((f) => f(status()));
  function ready() {
    return status() === 'ON';
  }
  function toggle() {
    if (on && ready()) {
      on = false;
      bus.gain.value = 0;
      void ctx.suspend?.()?.catch(notify);
      notify();
      return;
    }
    on = true;
    try {
      if (!ctx || ctx.state === 'closed') {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        bus = ctx.createGain();
        bus.connect(ctx.destination);
        ctx.onstatechange = notify;
      }
      bus.gain.value = 1;
      if (ctx.state !== 'running')
        void ctx.resume().then(() => {
          if (on) play([392, 523]);
          notify();
        }, notify);
      else play([392, 523]);
    } catch {
      /* browser policy / unavailable API */
    }
    notify();
  }
  const themes = {
    classico: [330, 392, 494, 392],
    umane: [294, 349, 440, 349, 392],
    musica: [392, 494, 587, 784, 659],
    guida: [262, 330, 392, 523],
  };
  function motif(id, now) {
    if (id && themes[id] && theme !== id) {
      theme = id;
      nextTheme = 0;
    }
    if (!theme || !ready() || now < nextTheme) return;
    nextTheme = now + 13000;
    let t = ctx.currentTime + 0.01;
    for (const f of themes[theme]) {
      voice(
        theme === 'classico' ? 'triangle' : theme === 'umane' ? 'sine' : 'square',
        f,
        f,
        0.22,
        0.025,
        t,
      );
      t += 0.25;
    }
  }
  function voice(type, f, to, dur, vol, t) {
    const o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(bus);
    o.onended = () => {
      o.disconnect();
      g.disconnect();
    };
    o.start(t);
    o.stop(t + dur + 0.003);
  }
  function play(notes = [392, 494, 587]) {
    try {
      if (!ready()) return;
      let t = ctx.currentTime + 0.005;
      for (const f of notes) {
        voice('square', f, f, 0.11, 0.028, t);
        t += 0.105;
      }
    } catch {}
  }
  function fx(id) {
    try {
      if (!ready()) return;
      const t = ctx.currentTime + 0.003;
      if (id === 'dribble') voice('triangle', 110, 55, 0.045, 0.16, t);
      else if (id === 'squeak') voice('sine', 1400, 2100, 0.035, 0.045, t);
      else if (id === 'clang' || id === 'board') {
        voice('triangle', 185, 159, 0.16, 0.09, t);
        voice('sine', 420, 405, 0.14, 0.075, t);
      } else if (id === 'whistle') {
        for (let j = 0; j < 3; j++) voice('sine', 1390, 1760, 0.051, 0.06, t + j * 0.052);
      } else if (id === 'siren') {
        voice('sawtooth', 169, 116, 0.53, 0.052, t);
        voice('square', 230, 179, 0.5, 0.021, t);
      } else if (id === 'swish' || id === 'bank' || id === 'basket') {
        if (!noise) {
          noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.125), ctx.sampleRate);
          const p = noise.getChannelData(0);
          let n = 917;
          for (let i = 0; i < p.length; i++) {
            n = (Math.imul(1664525, n) + 1013904223) >>> 0;
            p[i] = n / 2147483648 - 1;
          }
        }
        const src = ctx.createBufferSource(),
          f = ctx.createBiquadFilter(),
          g = ctx.createGain();
        src.buffer = noise;
        f.type = 'bandpass';
        f.frequency.setValueAtTime(3600, t);
        f.frequency.exponentialRampToValueAtTime(1500, t + 0.12);
        f.Q.value = 0.75;
        g.gain.setValueAtTime(0.16, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        src.connect(f);
        f.connect(g);
        g.connect(bus);
        src.onended = () => {
          src.disconnect();
          f.disconnect();
          g.disconnect();
        };
        src.start(t);
        src.stop(t + 0.12);
      } else if (id === 'slam' || id === 'reject') {
        voice('triangle', 160, 52, 0.17, 0.18, t);
        play(id === 'slam' ? [294, 440, 660] : [395, 196]);
      } else if (id === 'ignite') play([392, 523, 659, 784]);
      else if (['steal', 'block', 'screen'].includes(id)) voice('square', 660, 380, 0.075, 0.03, t);
    } catch {
      /* Audio never stops the match. */
    }
  }
  return {
    get on() {
      return ready();
    },
    get status() {
      return status();
    },
    subscribe(f) {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    toggle,
    motif,
    resetTheme() {
      theme = '';
      nextTheme = 0;
    },
    play,
    fx,
  };
}
