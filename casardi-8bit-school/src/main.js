import { stations } from './world/corte-data.js';
import { courtDesk } from './ui/corte.js';
import './style.css';
import { guide } from './ui/guide.js';
import cover from './assets/cartolina.png';
import playable from './assets/prospetto-r2.webp';
import cortePlate from './assets/corte-r3.webp';
import archive from './assets/archivio.jpg';
import { makeWorld } from './world/world.js';
import { createSimulation } from './game/physics.js';
import { controls } from './game/input.js';
import { where, exhibits, H, START } from './world/layout.js';
import { paintIcons, icon } from './ui/icons.js';
import { bookState, pages, stamp, renderStamps } from './ui/notebook.js';
import { audioChip } from './ui/sound.js';
const $ = (s) => document.querySelector(s),
  home = $('#home'),
  game = $('#game'),
  stage = $('#stage'),
  view = $('#view'),
  modal = $('#modal'),
  body = $('#dialogBody');
const sim = createSimulation(),
  book = bookState(),
  sound = audioChip();
let world,
  input,
  inGame = false,
  busy = false,
  failed = false,
  photoIndex = 0,
  lastTime = 0,
  raf = 0,
  selected = null,
  manual = false,
  quality = 570,
  automatic = true,
  windowFrames = 0,
  elapsedFrames = 0,
  lastPaint = '',
  lost = false,
  chooseSpawn = true;
let courtnotes = [];
const QA = import.meta.env.DEV && new URLSearchParams(location.search).has('qa');
const touch = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0;
stage.classList.toggle('touchMode', touch);
paintIcons();
renderStamps(book);
const plates = [
  {
    img: cortePlate,
    tag: 'CORTE 3D · R3',
    name: 'La Corte delle Muse',
    alt: 'Veduta del gioco: grande corte a cielo aperto con mosaico, teatro e atelier',
  },
  {
    img: archive,
    tag: 'ARCHIVIO · 1936',
    name: 'Il liceo nella foto storica',
    alt: 'Fotografia storica del prospetto del liceo, catalogata nel 1936',
  },
  {
    img: playable,
    tag: 'PROSPETTO · R2',
    name: 'Il prospetto visitabile',
    alt: 'Il prospetto in una cattura della precedente edizione del gioco',
  },
  {
    img: cover,
    tag: 'PIXEL ART',
    name: 'La cartolina illustrata',
    alt: 'Illustrazione del Casardi in pixel art, non fotografia o schermata del gioco',
  },
];
function slide(d = 0) {
  photoIndex = (photoIndex + d + plates.length) % plates.length;
  const plate = plates[photoIndex],
    img = $('#cover');
  img.src = plate.img;
  img.alt = plate.alt;
  img.classList.toggle('historic', photoIndex === 1);
  $('#slideNum').textContent = `TAV. 0${photoIndex + 1} / 0${plates.length}`;
  $('#slideTag').textContent = plate.tag;
  $('#slideName').textContent = plate.name;
}
slide();
$('#prev').onclick = () => slide(-1);
$('#next').onclick = () => slide(1);
const active = () => !!world && inGame && !modal.open && !busy && !failed;
const announce = (s) => {
  $('#announce').textContent = s;
};
function dialog(k, title, html) {
  input?.reset();
  $('#dialogKicker').textContent = k;
  body.innerHTML = `<h2 id="dialogTitle">${title}</h2>` + html;
  if (!modal.open) modal.showModal();
  $('#close').focus({ preventScroll: true });
}
function close() {
  if (modal.open) modal.close();
}
modal.addEventListener('close', () => {
  lastTime = 0;
  if (active()) {
    view.focus({ preventScroll: true });
    startLoop();
  }
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    const a = modal.getBoundingClientRect();
    if (e.clientX < a.left || e.clientX > a.right || e.clientY < a.top || e.clientY > a.bottom)
      close();
  }
});
$('#close').onclick = close;
function help() {
  dialog(
    'MANUALE / INPUT',
    'Come si gioca',
    `<p>Entra dal portone per i tre timbri oppure comincia nella corte. Dall’atrio, costeggia la scala fino alla porta color petrolio; dal ballatoio puoi affacciarti al belvedere.</p><div class="legend"><div>Cammina <kbd>W A S D / FRECCE</kbd></div><div>Guarda intorno <kbd>TRASCINA IL MOUSE</kbd></div><div>Ruota / alza lo sguardo <kbd>J L / I K</kbd></div><div>Apri, chiudi o osserva <kbd>E / CLICK</kbd></div><div>Passo veloce <kbd>SHIFT</kbd></div><div>Schema della mostra <kbd>G</kbd></div><div>Taccuino / pausa <kbd>T / ESC</kbd></div></div><p><b>Su touch:</b> muovi il joystick a sinistra, trascina la scena per guardarti intorno e premi A. Puoi anche toccare direttamente porte e leggii vicini.</p><button class="solidBtn" data-action="dismiss">Ho capito</button>`,
  );
}
function notebook() {
  dialog(
    'INVENTARIO / 01',
    book.ids.size === 3 ? 'Taccuino completo!' : 'Il tuo taccuino',
    `<p>${book.ids.size === 3 ? 'Hai scoperto tutti e tre gli indirizzi. Puoi continuare a esplorare la mostra.' : `${book.ids.size} ${book.ids.size === 1 ? 'timbro' : 'timbri'} su 3. Seleziona una scheda per scoprire dove cercare.`}</p>${pages.map((p) => `<button class="bookRow" data-page="${p.id}">${stamp(p)}<b>${p.short}</b><small>${book.ids.has(p.id) ? '✓ Raccolto' : 'Da trovare'}</small></button>`).join('')}<p class="note">Il taccuino resta in questo browser se il salvataggio locale è consentito.</p>${book.ids.size ? '<button class="lightBtn" data-action="fresh">Prepara una nuova visita</button>' : ''}`,
  );
}
function info(id, live = false, feedback = '') {
  const p = pages.find((i) => i.id === id);
  if (!p) return;
  const got = book.ids.has(id);
  dialog(
    `SCHEDA / 0${p.number}`,
    p.short,
    `<div class="quizArt">${stamp(p)}<b>${p.name}</b></div><p>${p.text}</p>` +
      (got
        ? `<p class="reply"><b>Timbro raccolto.</b> ${p.why}</p>${book.ids.size === 3 ? '<p><b>3/3 · Taccuino completo!</b></p>' : ''}`
        : live
          ? `<p><b>${p.question}</b></p><div class="quizOptions">${p.choices.map((v, i) => `<button class="lightBtn" data-answer="${i}" data-id="${id}">${i ? 'B' : 'A'} · ${v}</button>`).join('')}</div>${feedback ? `<p class="reply" role="status">${feedback}</p>` : ''}`
          : `<p class="reply">${p.clue}</p>`) +
      `<div class="dialogActions"><button class="solidBtn" data-action="${inGame ? 'dismiss' : 'begin'}">${inGame ? 'Torna alla visita' : 'Entra nella mostra'}</button><button class="lightBtn" data-action="notebook">Taccuino</button></div>`,
  );
}
function credits() {
  dialog(
    'DOSSIER / PROVENIENZA',
    'Note e fonti',
    `<p>Un Open Day giocabile dedicato al Liceo Alfredo Casardi di Barletta. Il prospetto è stato rielaborato confrontando una foto storica con immagini pubbliche del liceo e della stampa locale. Le lame in pietra e le campate sono riferimenti architettonici. La dicitura «Atrio interno» ha ispirato la grande corte R3; la disposizione di teatro, atelier, loggia e belvedere è un progetto per il gioco. <b>Non è la pianta della scuola.</b></p><p><a href="https://commons.wikimedia.org/wiki/File:Liceo_Classico_Alfredo_Casardi_Barletta.jpg" target="_blank" rel="noopener noreferrer">Fotografia del 1936</a>: autore sconosciuto, CC0 1.0, Internet Archive / Wikimedia Commons. La prima tavola mostra la corte giocabile R3; la seconda è la foto storica; seguono il prospetto R2 e la cartolina artistica in 64 colori. Le immagini contemporanee sono state solo consultate.</p><p>Indirizzi: <a href="https://www.liceocasardi.edu.it/wp-old/" target="_blank" rel="noopener noreferrer">archivio del sito del liceo</a>. Rendering: Three.js (MIT). Caratteri: Press Start 2P e Space Mono (OFL). Suoni originali, disattivati all’avvio.</p><button class="solidBtn" data-action="dismiss">Chiudi le note</button>`,
  );
}
function pause() {
  if (!inGame) return;
  dialog(
    'SISTEMA / PAUSA',
    'Visita in pausa',
    `<p>${where(sim.p).name} · ${book.ids.size}/3 timbri raccolti.</p><label for="quality">Definizione dei pixel </label><select id="quality"><option value="auto">Automatica</option><option value="420">Essenziale</option><option value="570">Classica</option><option value="760">Fine</option></select><div class="dialogActions"><button class="solidBtn" data-action="dismiss">Riprendi</button><button class="lightBtn" data-action="help">Comandi</button><button class="lightBtn" data-action="home">Sala giochi</button></div>`,
  );
  $('#quality').value = automatic ? 'auto' : String(quality);
  $('#quality').onchange = (e) => {
    automatic = e.target.value === 'auto';
    quality = automatic ? 570 : Number(e.target.value);
    windowFrames = elapsedFrames = 0;
    resize();
  };
}
function audio() {
  sound.toggle();
  document.querySelectorAll('[data-action="audio"]').forEach((b) => {
    b.setAttribute('aria-pressed', String(sound.on));
    b.querySelector('span').textContent = sound.on ? 'AUDIO ON' : 'AUDIO OFF';
    b.querySelector('i').innerHTML = icon(sound.on ? 'soundOn' : 'sound');
  });
  announce(sound.on ? 'Audio attivo' : 'Audio disattivato');
}
function screenHome() {
  inGame = false;
  input?.reset();
  cancelAnimationFrame(raf);
  raf = 0;
  close();
  stage.classList.remove('full');
  document.body.classList.remove('gameOn');
  game.hidden = true;
  home.hidden = false;
  if (world && !failed) $('#start span').textContent = 'RIPRENDI LA VISITA';
  $('#navHome').classList.add('active');
  window.scrollTo(0, 0);
}
function resize() {
  lastPaint = '';
  if (world && inGame && !lost) {
    world.resize(view.clientWidth, view.clientHeight, quality);
    world.playerCamera();
    world.render();
  }
}
async function begin() {
  if (busy) return;
  chooseSpawn = false;
  $('#startCourt').hidden = true;
  close();
  home.hidden = true;
  game.hidden = false;
  inGame = true;
  document.body.classList.add('gameOn');
  window.scrollTo(0, 0);
  busy = true;
  $('#load').hidden = false;
  $('#load').textContent = 'CARICAMENTO DEL MONDO…';
  try {
    await Promise.all([document.fonts.load('10px "Press Start 2P"'), document.fonts.ready]);
    if (lost) throw Error('Contesto non ancora ripristinato');
    if (!world) {
      world = makeWorld(view, sim);
      input = controls(view, sim, {
        active,
        use: interact,
        pause,
        book: notebook,
        map: () => map(),
        audio,
        suspend: () => {
          if (active()) pause();
        },
      });
      new ResizeObserver(resize).observe(stage);
    }
    failed = false;
    resize();
    $('#load').hidden = true;
    lastTime = 0;
    view.focus({ preventScroll: true });
    sound.play([330, 392, 494]);
  } catch (e) {
    failed = true;
    $('#load').innerHTML =
      '<div class="errorBox"><b>La scena 3D non è disponibile.</b><p>Per la visita serve WebGL 2. Prova un browser con accelerazione grafica attiva. La galleria e le schede restano consultabili.</p><button data-action="home">Torna alla sala giochi</button></div>';
    if (QA) console.error(e);
  } finally {
    busy = false;
    if (!failed) {
      draw();
      startLoop();
    }
  }
}
function showCourtDesk(id, i = 0, msg = '') {
  dialog(...courtDesk(id, i, msg));
}
function interact(q = null) {
  if (!active()) return;
  world.sync();
  world.playerCamera();
  const id = q ? world.pick(q.x, q.y) : world.pick();
  if (!id) return;
  if (id.startsWith('d-')) {
    sim.toggle(id);
    sound.play([220, 277]);
    draw();
    return;
  }
  if (id === 'palcocorte') {
    world.curtain.toggle();
    sound.play([392, 523, 659]);
    announce(world.curtain.target ? 'Si apre il sipario' : 'Si chiude il sipario');
    lastPaint = '';
    draw();
    return;
  }
  if (id === 'leggicorte' || id === 'suonacorte') {
    courtnotes = [];
    showCourtDesk(id);
    return;
  }
  if (id === 'scala') {
    dialog(
      'PUNTO DI INTERESSE',
      'Scala della mostra',
      '<p>Segui i gradini fino al ballatoio. Puoi salire e scendere camminando, senza cambiare scena.</p><button class="solidBtn" data-action="dismiss">Continua</button>',
    );
    return;
  }
  if (id === 'archivio') {
    dialog(
      'GALLERIA / EVD-1936',
      'Una foto, un gioco',
      `<img src="${archive}" alt="Fotografia storica del Casardi del 1936" style="width:100%;border:2px solid var(--ink)"><p>Ritrovi i due risalti verticali e le cornici orizzontali nella cartolina del gioco? I colori invece sono una scelta d’autore.</p><p class="note">Autore ignoto · CC0 · 1936. Le sale della mostra non provengono da questa fotografia.</p><button class="solidBtn" data-action="dismiss">Continua</button>`,
    );
    return;
  }
  info(id, true);
}
function draw() {
  const p = sim.p,
    h = input?.hover;
  const signature = [
    p.x,
    p.y,
    p.z,
    p.yaw,
    p.pitch,
    h?.x,
    h?.y,
    book.ids.size,
    world.assetVersion,
    world.curtain.amount,
    world.curtain.target,
    ...sim.doorStates.map((d) => d.amount + 2 * d.target),
  ].join('/');
  if (signature === lastPaint) return false;
  lastPaint = signature;
  world.sync();
  world.playerCamera();
  const center = world.pick();
  const under = h ? world.pick(h.x, h.y) : null;
  selected = center;
  world.highlight(under || center);
  world.render();
  const loc = where(sim.p);
  $('#room').textContent = loc.name;
  $('#level').textContent = loc.floor;
  $('#cross').classList.toggle('selected', !!center);
  view.classList.toggle('aiming', !!under);
  const d = sim.doorStates.find((d) => d.id === center);
  const label = d
    ? `${d.target ? 'Chiudi' : 'Apri'} · ${d.label}`
    : center === 'scala'
      ? 'Osserva la scala'
      : center === 'palcocorte'
        ? world.curtain.target
          ? 'Chiudi il sipario'
          : 'Apri il sipario'
        : stations.find((s) => s.id === center)?.name ||
          exhibits.find((e) => e.id === center)?.name;
  $('#use').hidden = !center;
  if (center) {
    $('#use span').textContent = label;
    $('#use kbd').textContent = touch ? 'A' : 'E';
  }
  const tip = $('#tip');
  const guide = pages.find((v) => v.id === loc.id && !book.ids.has(v.id));
  let hint = guide ? `Cerca il leggio · ${guide.short}` : '';
  if (
    loc.id === 'esterno' &&
    sim.doorStates[0].target === 0 &&
    sim.p.z > 8.1 &&
    Math.abs(sim.p.x) < 7
  )
    hint = 'Avvicinati al portone per iniziare.';
  if (loc.id === 'atrio') hint = 'Per la corte, costeggia la scala sulla destra.';
  if (loc.id === 'ballatoio') hint = 'Affacciati al belvedere sulla Corte delle Muse.';
  if (loc.id === 'corte' && p.z > -15.2)
    hint = 'Corte delle Muse · Mosaico al centro, teatro sul fondo.';
  if (loc.id === 'lettura') hint = 'Sotto la loggia trovi il quaderno di lettura.';
  if (loc.id === 'ritmo') hint = 'Cerca il carillon sul leggio.';
  if (loc.id === 'palco') hint = 'Il leggio comanda il sipario.';
  tip.textContent = hint;
  tip.hidden = !!center || !hint;
  return true;
}
function step(dt) {
  input.step(dt);
  sim.tickDoors(dt);
  world.curtain.step(dt);
}
function frame(t) {
  raf = 0;
  if (!active() || manual) return;
  const delta = lastTime ? t - lastTime : 0;
  lastTime = t;
  step(Math.min(delta / 1000, 0.1));
  const painted = draw();
  if (automatic && quality === 570 && painted && delta > 0 && delta < 450) {
    windowFrames++;
    elapsedFrames += delta;
    if (windowFrames === 48) {
      if (elapsedFrames / 48 > 39) {
        quality = 420;
        resize();
      }
      windowFrames = elapsedFrames = 0;
    }
  }
  startLoop();
}
function startLoop() {
  if (!raf && active() && !manual) raf = requestAnimationFrame(frame);
}
function map(level) {
  dialog('ORIENTAMENTO / MOSTRA', 'Schema della mostra', guide(sim.p, book, level));
}
function fresh() {
  dialog(
    'TACCUINO / NUOVO VISITATORE',
    'Nuova visita?',
    `<p>Vuoi svuotare il taccuino e ricominciare dalla piazza? Sarà azzerato solo il progresso del gioco in questo browser.</p><div class="dialogActions"><button class="lightBtn" data-action="notebook">Conserva i timbri</button><button class="solidBtn" data-action="confirmFresh">Ricomincia da zero</button></div>`,
  );
}
function confirmFresh() {
  book.clear();
  chooseSpawn = true;
  $('#startCourt').hidden = false;
  courtnotes = [];
  renderStamps(book);
  Object.assign(sim.p, START);
  for (const d of sim.doorStates) d.amount = d.target = 0;
  lastPaint = '';
  screenHome();
  $('#start span').textContent = 'INIZIA LA VISITA';
  announce('Nuova visita pronta.');
}
const actions = {
  map: () => map(),
  startCourt: () => {
    if (!chooseSpawn || busy || inGame) return;
    Object.assign(sim.p, { x: 3.95, z: -13.72, y: -0.3, yaw: 0.115, pitch: 0.043 });
    lastPaint = '';
    begin();
  },
  fresh,
  confirmFresh,
  audio,
  help,
  notebook,
  pause,
  home: screenHome,
  credits,
  dismiss: close,
  begin,
  expand: () => {
    stage.classList.toggle('full');
    resize();
    view.focus({ preventScroll: true });
  },
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.readnext !== undefined) {
    showCourtDesk('leggicorte', Number(b.dataset.readnext));
    return;
  }
  if (b.dataset.courtnote !== undefined) {
    const n = Number(b.dataset.courtnote),
      label = ['Do', 'Mi', 'Sol'][n];
    if (!label) return;
    courtnotes.push(label);
    courtnotes = courtnotes.slice(-6);
    sound.play([[262, 330, 392][n]]);
    const reply = body.querySelector('.reply');
    if (reply) reply.textContent = courtnotes.join(' · ') + (sound.on ? '' : ' — audio spento');
    return;
  }
  if (b.dataset.maplevel !== undefined) {
    map(Number(b.dataset.maplevel));
    return;
  }
  if (b.dataset.action) {
    actions[b.dataset.action]?.();
    return;
  }
  if (b.dataset.page) {
    info(b.dataset.page);
    return;
  }
  if (b.dataset.answer !== undefined) {
    const p = pages.find((v) => v.id === b.dataset.id);
    if (Number(b.dataset.answer) === p.answer) {
      book.collect(p.id);
      renderStamps(book);
      sound.play([392, 494, 587, 784]);
      announce('Timbro raccolto: ' + p.short);
      info(p.id, true);
    } else info(p.id, true, 'Riprova: rileggi la domanda e confronta le due risposte.');
  }
});
$('#start').onclick = begin;
$('#navHome').onclick = $('#brand').onclick = screenHome; // Touch browsers sometimes defer/suppress the synthetic click after moving a joystick.
for (const el of [$('#touchUse'), $('#use')]) {
  let touchAt = -Infinity;
  el.onpointerup = (e) => {
    if (e.pointerType === 'touch') {
      touchAt = performance.now();
      e.preventDefault();
      interact();
    }
  };
  el.onclick = (e) => {
    if (e.detail === 0 || performance.now() - touchAt > 700) interact();
  };
}
view.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  failed = lost = true;
  input?.reset();
  $('#load').hidden = false;
  $('#load').innerHTML =
    '<div class="errorBox">Contesto grafico sospeso. Ricarica la pagina per riavviare la scena. <button data-action="home">Sala giochi</button></div>';
});
view.addEventListener('webglcontextrestored', () => {
  lost = failed = false;
  lastPaint = '';
  if (inGame) {
    $('#load').hidden = true;
    resize();
    draw();
    startLoop();
  }
});
// Test instrumentation is removed from production by Vite. Routes use real input, not camera presets.
if (QA)
  window.__visit = {
    ready: () => active(),
    skinCheck: async () => (await import('./world/geometry-qa.js')).inspectSkin(world.scene),
    freeze(v = true) {
      manual = v;
      lastTime = 0;
      if (v) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else startLoop();
    },
    state: () => ({
      p: { ...sim.p },
      doors: sim.doorStates.map(({ id, target, amount }) => ({ id, target, amount })),
      where: where(sim.p),
      selected,
      book: [...book.ids],
      curtain: { amount: world?.curtain.amount, target: world?.curtain.target },
      pose: world?.pose(),
    }),
    step(n = 1) {
      if (!active()) return;
      for (let i = 0; i < n; i++) step(1 / 60);
      draw();
    },
    fixture(p) {
      Object.assign(sim.p, p);
      draw();
    },
    look(yaw, pitch = 0) {
      Object.assign(sim.p, { yaw, pitch });
      draw();
    },
    snapshot(pos, to, width = 540, height = 320, states = {}) {
      for (const d of sim.doorStates) d.amount = d.target = states[d.id] ?? 0;
      world.resize(width, height, width);
      world.sync();
      world.highlight(null);
      world.aim(pos, to);
      return { image: view.toDataURL('image/png'), pose: world.pose() };
    },
    quality(v) {
      automatic = false;
      quality = v;
      resize();
    },
    start: START,
  };
