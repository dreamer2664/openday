// Versioned, local-only visit. Upgrade the original stamp key; storage may be
// denied in a file, an opaque iframe or private browsing. Never trust saved HTML.
export const STAMPS = ['classico', 'umane', 'musica'];
export const ZONES = [
  'esterno',
  'atrio',
  'scala',
  'ballatoio',
  ...STAMPS,
  'archivio',
  'palestra',
  'segreta',
];
const KEY = 'casardi.8bit.state',
  OLD = 'casardi-arcade.book.1';
export function readLocal(k, f = null) {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? f;
  } catch {
    return f;
  }
}
export function writeLocal(k, v) {
  try {
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}
const list = (v, allow) =>
  Array.isArray(v) ? [...new Set(v.filter((x) => allow.includes(x)))] : [];
export const textLimit = (v, n) =>
  typeof v === 'string' ? Array.from(v).slice(0, n).join('') : '';
export function safePose(p) {
  if (
    !p ||
    !['x', 'z', 'y', 'yaw', 'pitch'].every((k) => Number.isFinite(p[k])) ||
    Math.abs(p.x) > 26 ||
    Math.abs(p.z) > 24 ||
    p.y < -0.8 ||
    p.y > 4.21 ||
    Math.abs(p.pitch) > 1.15
  )
    return null;
  return {
    x: p.x,
    z: p.z,
    y: p.y,
    yaw: p.yaw % (2 * Math.PI),
    pitch: p.pitch,
    annex: ['palestra', 'segreta'].includes(p.annex) ? p.annex : '',
  };
}
function newCode() {
  try {
    const a = crypto.getRandomValues(new Uint32Array(1));
    return a[0].toString(36).padStart(6, '0').toUpperCase();
  } catch {
    return Math.random().toString(36).slice(2, 9).toUpperCase();
  }
}
export function loadVisit() {
  const v = readLocal(KEY, {}),
    ids = new Set(list(Array.isArray(v.stamps) ? v.stamps : readLocal(OLD, []), STAMPS));
  const data = {
    version: 2,
    stamps: [...ids],
    visitedRooms: list(v.visitedRooms, ZONES),
    doors: list(v.doors, ['d-fronte', 'd-palestra', ...STAMPS.map((x) => 'd-' + x), 'd-archivio']),
    openedDoors: list(v.openedDoors, [
      'd-fronte',
      'd-palestra',
      ...STAMPS.map((x) => 'd-' + x),
      'd-archivio',
    ]),
    lastScene: textLimit(v.lastScene, 55),
    p: safePose(v.p),
    notes: {},
    at: {},
    name: textLimit(v.name, 20),
    code: /^[A-Z0-9]{6,8}$/.test(v.code) ? v.code : newCode(),
    secret: !!v.secret,
    bonus: !!v.bonus,
  };
  for (const id of STAMPS) {
    data.notes[id] = textLimit(v.notes?.[id], 200);
    if (ids.has(id))
      data.at[id] =
        Number.isFinite(v.at?.[id]) && v.at[id] > 0 && v.at[id] <= Date.now()
          ? v.at[id]
          : Date.now();
  }
  function save() {
    data.stamps = [...ids];
    return writeLocal(KEY, data);
  }
  return {
    ids,
    data,
    save,
    collect(id) {
      if (!STAMPS.includes(id) || ids.has(id)) return false;
      ids.add(id);
      data.at[id] = Date.now();
      save();
      return true;
    },
    clear() {
      ids.clear();
      Object.assign(data, {
        stamps: [],
        at: {},
        notes: {},
        visitedRooms: [],
        doors: [],
        openedDoors: [],
        lastScene: '/',
        p: null,
        name: '',
        code: newCode(),
        secret: false,
        bonus: false,
      });
      writeLocal(OLD, null);
      save();
    },
  };
}
export function parseRoute(hash) {
  const p = String(hash).replace(/^#/, '').split('?')[0].replace(/\/+$/, '');
  if (!p || p === 'main') return '/';
  if (/^\/hoops(?:\/(?:1v1|2v2|3v3|practice|contest))?$/.test(p)) return p;
  if (
    p === '/visita' ||
    p === '/illustrata' ||
    p === '/guida' ||
    ZONES.some((z) => p === '/visita/' + z)
  )
    return p;
  return '/';
}
export function bestTimes() {
  const s = readLocal('casardi.8bit.times', []);
  return Array.isArray(s)
    ? s
        .filter((n) => Number.isFinite(n) && n > 0 && n < 180000)
        .sort((a, b) => a - b)
        .slice(0, 5)
    : [];
}
export function addTime(ms) {
  writeLocal(
    'casardi.8bit.times',
    [...bestTimes(), ms]
      .filter((n) => n > 0 && n < 180000)
      .sort((a, b) => a - b)
      .slice(0, 5),
  );
}
