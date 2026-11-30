// Pose library in character-local pixel units. Cubic tracks, gait oscillators and analytic
// two-link IK. Shared immutable samples, independent playback clocks for each athlete.
export const HZ = 120,
  SW = 72,
  SH = 96,
  FOOT = 85,
  // More native texels per body without changing the court scale or reach.
  ART_SCALE = 1.12,
  BODY_UNITS = 63,
  TAU = 2 * Math.PI;
export const JOINTS = [
  'pelvis',
  'spine',
  'chest',
  'neck',
  'head',
  'hipL',
  'hipR',
  'kneeL',
  'kneeR',
  'ankleL',
  'ankleR',
  'toeL',
  'toeR',
  'shoulderL',
  'shoulderR',
  'elbowL',
  'elbowR',
  'wristL',
  'wristR',
  'handL',
  'handR',
];
const [P, S, T, N, H, HL, HR, KL, KR, AL, AR, TL, TR, SL, SR, EL, ER, WL, WR, FL, FR] = JOINTS.map(
  (_, i) => i,
);
export const CLIPS = {
  idle_triple_threat: 2.25,
  stationary_dribble_L: 1.6,
  stationary_dribble_R: 1.6,
  jog: 1.02,
  sprint: 0.78,
  crossover_killer: 0.64,
  double_crossover: 0.94,
  between_the_legs: 0.85,
  behind_the_back_wrap: 0.94,
  hesitation_hezi: 1.2,
  spin_move_360: 1.05,
  stepback_gather: 0.94,
  jumpshot_gather_rise_release_followthrough: 1.52,
  fadeaway: 1.56,
  euro_step_layup: 1.38,
  finger_roll: 1.27,
  dunk_one_hand_tomahawk: 1.56,
  dunk_two_hand_power_hang: 1.8,
  dunk_windmill: 1.74,
  dunk_reverse_baseline: 1.66,
  dunk_360_clutch: 1.92,
  dunk_gather_steps: 0.44,
  screen_set: 1.18,
  defensive_slide_L: 1.12,
  defensive_slide_R: 1.12,
  steal_swipe: 0.73,
  vertical_block_contest: 1.18,
  chest_pass: 0.85,
  alley_oop_lob: 1.19,
  rebound_snatch: 1.15,
  celebration_nes: 2.32,
  cut_run: 1.06,
  catch_pivot: 1.01,
  post_pivot: 1.35,
};
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t,
  sin = Math.sin,
  cos = Math.cos;
// Uniform Catmull–Rom; duplicated endpoints avoid discontinuities in non-looping moves.
function curve(t, keys) {
  const a = clamp(t, 0, 0.999999) * (keys.length - 1),
    i = a | 0,
    u = a - i,
    [p, q, r, s] = [-1, 0, 1, 2].map((k) => keys[clamp(i + k, 0, keys.length - 1)]);
  return q + 0.5 * u * (r - p + u * (2 * p - 5 * q + 4 * r - s + u * (3 * q - 3 * r + s - p)));
}
const set = (a, i, x, y, z) => {
  a[i * 3] = x;
  a[i * 3 + 1] = y;
  a[i * 3 + 2] = z;
};
const pt = (a, i) => [a[i * 3], a[i * 3 + 1], a[i * 3 + 2]];
// Place the intermediate joint in the bend plane and clamp unreachable targets to full extension.
export function solveIK(a, root, mid, end, target, l1, l2, pole) {
  const [x, y, z] = pt(a, root);
  let dx = target[0] - x,
    dy = target[1] - y,
    dz = target[2] - z;
  const len = Math.hypot(dx, dy, dz) || 1,
    dist = clamp(len, Math.abs(l1 - l2) + 0.02, l1 + l2 - 0.015);
  dx /= len;
  dy /= len;
  dz /= len;
  const dot = dx * pole[0] + dy * pole[1] + dz * pole[2];
  let px = pole[0] - dx * dot,
    py = pole[1] - dy * dot,
    pz = pole[2] - dz * dot;
  const pl = Math.hypot(px, py, pz) || 1,
    along = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist),
    bend = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  set(
    a,
    mid,
    x + dx * along + (px / pl) * bend,
    y + dy * along + (py / pl) * bend,
    z + dz * along + (pz / pl) * bend,
  );
  set(a, end, x + dx * dist, y + dy * dist, z + dz * dist);
}
function arm(a, right, target, curl = 0) {
  const s = right ? 1 : -1,
    hand = right ? FR : FL,
    w = right ? WR : WL;
  solveIK(a, right ? SR : SL, right ? ER : EL, w, target, 10, 10, [s * 0.7, -0.9, -0.72]);
  const [x, y, z] = pt(a, w);
  set(a, hand, x + 0.45 * s, y - 1.4 + curl, z + 1.7);
}
function makePose(id, t) {
  const a = new Float32Array(JOINTS.length * 3),
    q = t * TAU,
    w = sin(q),
    v = cos(q),
    run = ['jog', 'cut_run', 'sprint', 'euro_step_layup'].includes(id),
    def = id.startsWith('defensive'),
    shot = id.includes('jumpshot') || id === 'fadeaway' || id === 'finger_roll',
    dunk = id.startsWith('dunk') && id !== 'dunk_gather_steps',
    jump = shot || dunk || ['rebound_snatch', 'vertical_block_contest'].includes(id),
    handle = [
      'crossover_killer',
      'double_crossover',
      'between_the_legs',
      'behind_the_back_wrap',
      'spin_move_360',
      'stepback_gather',
      'hesitation_hezi',
    ].includes(id);
  let crouch = run ? 2.1 + 1.65 * Math.abs(v) : def ? 6.2 + 1.2 * w : 1.8 + 0.8 * v,
    lean = run ? 7.3 : def ? 4.4 : 2.8,
    side = run ? w * 1.3 : 0.65 + 0.55 * w,
    spread = def ? 10.5 : run ? 4.75 : 7.35,
    stride = run ? (id === 'sprint' ? 15.5 : 12.5) : 1.9,
    footUp = run ? 8.5 : 0,
    fold = 0;
  if (handle) {
    crouch = curve(t, [2, 6, 9, 4, 2]);
    lean = 4 + 2 * w;
    side = (id === 'double_crossover' ? sin(2 * q) : w) * 5;
    spread = 9 + 2 * sin(t * Math.PI);
    stride = 5;
  }
  if (id === 'post_pivot' || id === 'catch_pivot') {
    side = 3 * w;
    crouch = 4 + 2 * v;
    stride = 6;
  }
  if (jump) {
    crouch = curve(t, [3, 8, 0, 1, 4, 2]);
    lean = id === 'fadeaway' ? -4 : 2;
    fold = curve(t, [0, 0, 6, dunk ? 10 : 4, 3, 0]);
  }
  if (id === 'dunk_gather_steps') {
    crouch = curve(t, [3, 6.5, 3, 9, 6]);
    lean = 5;
    side = 1.9 * w;
    stride = 7.2;
    footUp = 4;
  }
  if (id === 'screen_set') {
    crouch = 6 + 0.55 * v;
    lean = 1.8;
    spread = 9.1;
    stride = 1;
  }
  if (id === 'dunk_reverse_baseline') {
    lean = curve(t, [4, 0, -5, -2, 3]);
    side = 2.4 * w;
    fold += 2.1 * sin(Math.PI * t);
  }
  if (id === 'dunk_360_clutch') {
    lean = 3.1 * cos(q);
    side = 2.1 * sin(q);
    fold += 2.7 * sin(Math.PI * t);
  }
  const air = jump ? sin(t * Math.PI) ** 2 : 0;
  const py = 34 - crouch;
  set(a, P, side, py, 0);
  set(a, S, side * 0.95, py + 6, lean * 0.4);
  set(a, T, side * 0.85, py + 14, lean);
  set(a, N, side * 0.82, py + 19.2, lean + 0.35);
  set(a, H, side * 0.8, py + 24.8, lean + 1.65);
  for (const s of [-1, 1]) {
    const right = s > 0,
      hip = right ? HR : HL,
      k = right ? KR : KL,
      an = right ? AR : AL,
      toe = right ? TR : TL,
      shoulder = right ? SR : SL;
    set(a, hip, side + s * 4.1, py + s * 0.36 * w, -s * (run ? 1.6 : 0.6) * w);
    set(
      a,
      shoulder,
      side * 0.8 + s * 6.85,
      py + 15.4 + s * 0.5 * v,
      lean + s * (run ? 2.7 : 1.2) * w,
    );
    const fx = spread * s + (def ? 3 * w : 0),
      fz =
        s * (w * stride + (run ? 0 : jump ? 3.7 : 5.1) + (dunk ? 9.1 * air : 0)) +
        (handle && id === 'stepback_gather' ? -6 * sin(t * Math.PI) : 0),
      fy =
        3.1 +
        footUp * Math.max(0, -s * v) +
        (run ? 4.1 * Math.max(0, -s * w) : 0) +
        fold * (s < 0 ? 1.5 : 0.44);
    solveIK(a, hip, k, an, [fx, fy, fz - fold], 16, 16.2, [s * 0.11, 0, 1]);
    const end = pt(a, an);
    set(a, toe, end[0] + s * 0.7, end[1] - 1.6 + (run ? 1.8 * s * w : 0), end[2] + 5.4);
    let target = run
        ? [s * (8.9 + 1.1 * v), py + 8.1 + 5.8 * -s * w, lean + 3 - s * w * 16]
        : [s * (10.7 + 1.1 * v), py + (s > 0 ? 1.2 : 7.2), lean + (s > 0 ? 6.5 : 13.5) - s * w * 2],
      curl = 0;
    if (id.startsWith('stationary')) {
      const dr = (id.endsWith('_R') ? 1 : -1) === s;
      target = dr
        ? [s * (14 + 1.5 * w), py - 1 + 4 * cos(2 * q), 9 + 3 * sin(2 * q)]
        : [s * 11, py + 5, 12];
    }
    if (handle) {
      let x = s * (s > 0 ? 13 : 9),
        y = py - 1 + 4 * v,
        z = 10;
      if (id === 'crossover_killer' || id === 'double_crossover')
        x += 9 * sin(q * (id === 'double_crossover' ? 2 : 1));
      if (id === 'between_the_legs') {
        x = s * (7 + 7 * v);
        y -= 5 * sin(t * Math.PI);
        z = 5 + 10 * w;
      }
      if (id === 'behind_the_back_wrap') {
        z = -4 - 6 * v;
        x += 5 * w;
      }
      if (id === 'hesitation_hezi') y += 5 * sin(t * Math.PI);
      if (id === 'spin_move_360') x -= 5 * s;
      target = [x, y, z];
    }
    if (def) target = [s * (19.7 + 1.35 * w), py + 9 + s * 2 * v, lean + 3];
    if (shot || id === 'euro_step_layup') {
      const rise = curve(t, [0, 0.12, 0.92, 1, 1, 0.52, 0.05]);
      target = [s * (5 + 3 * rise), py + 6 + rise * (s > 0 ? 29 : 21), lean + 12 - 7 * rise];
      curl = s > 0 ? 3 * rise : 0;
    }
    if (dunk) {
      const h = curve(t, [0, 0.35, 1, 0.95, 0.85, 0.22, 0]);
      if (id === 'dunk_reverse_baseline')
        target = [s * (5 + 3 * (1 - h)), py + 7 + 28 * h, lean + 4 - 12 * h];
      else if (id === 'dunk_360_clutch')
        target = [s * (4 + 6 * h), py + 7 + 24 * h + (s > 0 ? 3 : 0), lean + 9 * cos(q)];
      else if (id === 'dunk_windmill' && s > 0)
        target = [9.5 + 2.3 * sin(q), py + 14 - 17 * cos(q), lean + 3 + 15 * sin(q)];
      else if (s > 0 || id.includes('two_hand'))
        target = [s * 7, py + 4 + 32 * h, lean + 7 - 12 * sin(q)];
      else target = [-15, py + 3 + 4 * w, lean - 4];
    }
    if (id === 'vertical_block_contest' || id === 'rebound_snatch' || id === 'celebration_nes') {
      const r = id === 'celebration_nes' ? 0.75 + 0.25 * w : curve(t, [0, 0.25, 1, 0.94, 0.18, 0]);
      target = [s * (13 - 5 * r), py + 4 + 31 * r, lean + 7];
    }
    if (id === 'chest_pass' || id === 'alley_oop_lob') {
      const ext = curve(t, [0, 0.04, 1, 0.8, 0]);
      target = [
        s * (4 + 3 * ext),
        py + 12 + (id === 'alley_oop_lob' ? 17 : 2) * ext,
        lean + 8 + 13 * ext,
      ];
    }
    if (id === 'steal_swipe')
      target = [s * (11 - 5 * w), py + 6, lean + 8 + 12 * Math.max(0, w) * s];
    if (id === 'screen_set') target = [-s * 2.2, py + 9 + 0.4 * v, lean + 7.6 + s * 1.2];
    if (id === 'dunk_gather_steps') target = [s * (4.5 + 0.7 * v), py + 5 + 1.8 * w, lean + 9];
    arm(a, right, target, curl);
  }
  return a;
}
let bank;
export function library() {
  if (bank) return bank;
  const clips = {},
    width = JOINTS.length * 3;
  let count = 0;
  for (const [id, dur] of Object.entries(CLIPS)) {
    const n = Math.round(dur * HZ),
      data = new Float32Array(n * width);
    for (let i = 0; i < n; i++) data.set(makePose(id, i / n), i * width);
    clips[id] = { n, data };
    count += n;
  }
  return (bank = { clips, count, hz: HZ, width, directions: 8 });
}
export class NESPixelMotionEngine {
  constructor() {
    this.bank = library();
    this.pose = new Float32Array(this.bank.width);
  }
  sample(id, seconds, options = {}) {
    const c = this.bank.clips[id] || this.bank.clips.idle_triple_threat;
    const i = Math.max(0, Math.floor(seconds * HZ)) % c.n;
    this.pose.set(c.data.subarray(i * this.bank.width, (i + 1) * this.bank.width));
    if (options.target) {
      arm(this.pose, options.right !== false, options.target);
      if (options.two)
        arm(
          this.pose,
          options.right === false,
          options.otherTarget || [
            options.target[0] + (options.right === false ? 4 : -4),
            options.target[1],
            options.target[2],
          ],
        );
    }
    return this.pose;
  }
}
