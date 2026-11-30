// Stable visual IDs; only these display names rotate. No inference from the references.
export const ROSTER_CONFIG = {
  names: { a: 'Carlo', b: 'Daniele', c: 'Francesco' },
  order: ['coach', 'rug', 'a', 'b', 'c'],
};
export const STATS = ['SPEED', 'HANDLES', '3PT', 'DUNK', 'DEFENSE'];
export const BALLERS = {
  coach: {
    name: 'Prof. Ranaldo',
    num: '00',
    role: 'Post dominator',
    title: 'IL CAPITANO',
    skill: 'Spalle a canestro. Potenza a due mani e tiro dalla media.',
    stats: [6, 7, 8, 10, 9],
    height: 2.07,
    breadth: 1.16,
    kit: ['#263552', '#354968', '#637a88'],
    trim: '#f3c366',
    hair: ['#49484e', '#8c8e91', '#dedccc'],
    skin: ['#aa6f54', '#d5986e', '#f2c291'],
  },
  rug: {
    name: 'Ruggero',
    num: '01',
    role: 'Ankle breaker',
    title: 'IL FULMINE',
    skill: 'Doppio crossover, primo passo esplosivo e step-back.',
    stats: [10, 10, 8, 8, 6],
    height: 1.87,
    breadth: 0.94,
    kit: ['#999db1', '#e0e3da', '#fff4de'],
    trim: '#e85147',
    hair: ['#3d272a', '#764832', '#ac6942'],
    skin: ['#a86f4b', '#e19a65', '#f7c68b'],
  },
  a: {
    num: '03',
    role: 'Sharpshooter',
    title: 'IL CECCHINO',
    skill: 'Finestra verde più ampia dalla distanza e mani rapide in difesa.',
    stats: [7, 7, 10, 6, 10],
    height: 1.93,
    breadth: 1,
    kit: ['#264740', '#33715b', '#5c9776'],
    trim: '#f2ebcf',
    hair: ['#242637', '#49353a', '#6a4941'],
    skin: ['#a16c50', '#d4996d', '#f3c796'],
  },
  b: {
    num: '24',
    role: 'High flyer',
    title: 'IL VOLATORE',
    skill: 'Windmill in contropiede, euro-step e stoppate in elevazione.',
    stats: [9, 7, 7, 10, 9],
    height: 2.0,
    breadth: 0.99,
    kit: ['#242434', '#393946', '#50525e'],
    trim: '#f6deb2',
    hair: ['#292733', '#4f3933', '#795445'],
    skin: ['#a77553', '#d99e70', '#f1c291'],
  },
  c: {
    num: '07',
    role: 'Combo guard',
    title: 'IL REGISTA',
    skill: 'Cambi di ritmo, floater morbido e rimbalzo offensivo.',
    stats: [9, 9, 8, 7, 8],
    height: 1.89,
    breadth: 0.96,
    kit: ['#272837', '#383747', '#534052'],
    trim: '#cf4159',
    hair: ['#262333', '#4f3738', '#805344'],
    skin: ['#aa6f4b', '#d99567', '#f4c28b'],
  },
  jolly: {
    name: 'Jolly CPU',
    num: '06',
    role: 'Sparring virtuale',
    stats: [7, 7, 7, 7, 7],
    height: 1.94,
    breadth: 1,
    kit: ['#354e68', '#557691', '#7795a1'],
    trim: '#7fe0d4',
    hair: ['#334156', '#597989', '#95c2c3'],
    skin: ['#46586c', '#76929e', '#d1d6bf'],
  },
};
export const MODES = {
  '1v1': { label: '1v1', note: 'Duello a tutto campo', n: 1 },
  '2v2': { label: '2v2', note: 'Dai e vai con un compagno', n: 2 },
  '3v3': { label: '3v3', note: 'Due quintetti ridotti · sesto slot: Jolly CPU', n: 3 },
  practice: {
    label: 'Freestyle Practice',
    note: 'Un pallone, due canestri e nessun cronometro',
    n: 1,
  },
  contest: { label: 'Dunk Contest', note: 'Tre voli. Tre voti della giuria. Punta a 150!', n: 1 },
};
export function loadNames() {
  try {
    const a = JSON.parse(localStorage.getItem('casardi.hoops.names'));
    if (
      a &&
      Object.keys(ROSTER_CONFIG.names).every((k) =>
        Object.values(ROSTER_CONFIG.names).includes(a[k]),
      ) &&
      new Set([a.a, a.b, a.c]).size === 3
    )
      return { a: a.a, b: a.b, c: a.c };
  } catch {}
  return { ...ROSTER_CONFIG.names };
}
export function rearrange(n, swap = false) {
  const a = swap ? { a: n.b, b: n.a, c: n.c } : { a: n.c, b: n.a, c: n.b };
  try {
    localStorage.setItem('casardi.hoops.names', JSON.stringify(a));
  } catch {}
  return a;
}
