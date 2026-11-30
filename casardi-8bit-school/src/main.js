import './style.css';
import { focusLoop, shield, probeGL, manualKeys, stripKeys } from './ui/access.js';
import { initFilters, nextFilter, filterName } from './ui/filters.js';
import {
  loadVisit,
  safePose,
  parseRoute,
  readLocal,
  writeLocal,
  bestTimes,
  addTime,
  textLimit,
} from './visit/state.js';
import { certificate, postcard, png, download, sharePrint } from './visit/prints.js';
import { tourPose, TOUR_SECONDS } from './visit/tour.js';
import { guide } from './ui/guide.js';

import playable from './assets/hoops/prospetto.webp';
import archive from './assets/archivio.jpg';

import { createSimulation } from './game/physics.js';
import { controls } from './game/input.js';
import { where, exhibits, H, START, GYM } from './world/layout.js';
import { paintIcons, icon } from './ui/icons.js';
import { pages, stamp, renderStamps } from './ui/notebook.js';
import { audioChip } from './ui/sound.js';
const $ = (s) => document.querySelector(s),
  home = $('#home'),
  game = $('#game'),
  stage = $('#stage'),
  view = $('#view'),
  modal = $('#modal'),
  body = $('#dialogBody');
const sim = createSimulation(),
  book = loadVisit(),
  sound = audioChip();
let gym = null,
  pendingGym = false;
let hudSig = null,
  renderer,
  worldSource,
  available = probeGL(),
  routeSerial = 0,
  lastURL = '',
  paper = false,
  returnPlace = '/',
  shownTutorial = false,
  coachTimer,
  opener,
  dialogKind = '',
  tour = null,
  race = null,
  lastSave = 0,
  previousZone = '',
  entered = false,
  originAction = null;
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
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
  lost = false;
const QA = import.meta.env.DEV && new URLSearchParams(location.search).has('qa');
const touch = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0;
stage.classList.toggle('touchMode', touch);
initFilters();
paintIcons();
renderStamps(book);
const plates = [
  {
    img: $('#cover').getAttribute('src'),
    tag: 'CARTOLINA · 64 COLORI',
    name: 'La cartolina illustrata',
    alt: 'Illustrazione del Casardi in pixel art; non è una fotografia né una cattura del gioco',
  },
  {
    img: archive,
    tag: 'ARCHIVIO · 1936',
    name: 'Il liceo nella foto storica',
    alt: 'Fotografia in bianco e nero del prospetto del liceo, datata 1936',
  },
  {
    img: playable,
    tag: 'MODELLO 3D · HOOPS',
    name: 'Il prospetto visitabile',
    alt: 'Fotogramma del gioco: ali arretrate e portale chiaro a due ordini del Casardi',
  },
];
function slide(d = 0) {
  photoIndex = (photoIndex + d + plates.length) % plates.length;
  const plate = plates[photoIndex],
    img = $('#cover');
  if (photoIndex === 0 && img.getAttribute('src') === null) img.src = plate.img;
  else if (photoIndex !== 0 || img.getAttribute('src') !== plate.img) img.src = plate.img;
  document
    .querySelectorAll('[data-slide]')
    .forEach((b, i) => b.setAttribute('aria-pressed', i === photoIndex));
  img.alt = plate.alt;
  img.classList.toggle('historic', photoIndex === 1);
  $('#slideNum').textContent = `TAV. 0${photoIndex + 1} / 03`;
  $('#slideTag').textContent = plate.tag;
  $('#slideName').textContent = plate.name;
}
slide();
$('#prev').onclick = () => slide(-1);
$('#next').onclick = () => slide(1);
$('.cartridge').onkeydown = (e) => {
  if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
    slide(e.key === 'ArrowLeft' ? -1 : 1);
  }
};
let swipe;
$('.imageFrame').addEventListener('pointerdown', (e) => {
  swipe = [e.clientX, e.clientY];
  e.currentTarget.setPointerCapture(e.pointerId);
});
$('.imageFrame').addEventListener('pointerup', (e) => {
  if (swipe) {
    const dx = e.clientX - swipe[0];
    if (Math.abs(dx) > 33 && Math.abs(dx) > Math.abs(e.clientY - swipe[1])) slide(dx < 0 ? 1 : -1);
    swipe = null;
  }
});
$('#cover').ondragstart = (e) => e.preventDefault();
const active = () => !gym?.active && !!world && inGame && !modal.open && !busy && !failed;
const announce = (s) => {
  $('#announce').textContent = s;
};
function dialog(k, title, html) {
  input?.reset();
  if (!modal.open) opener = originAction || document.activeElement;
  dialogKind = k;
  $('#dialogKicker').textContent = k;
  body.innerHTML = `<h2 id="dialogTitle">${title}</h2>` + html;
  if (!modal.open) {
    modal.showModal();
    shield(true);
  }
  modal.scrollTop = 0;
  $('#close').focus({ preventScroll: true });
}
focusLoop(modal);
function close() {
  if (!modal.open) return;
  modal.close();
  shield(false);
  dialogKind = '';
  lastTime = 0;
  if (opener?.isConnected && opener.getClientRects().length) opener.focus({ preventScroll: true });
  else if (active()) view.focus({ preventScroll: true });
  opener = null;
  if (active()) startLoop();
}
modal.addEventListener('cancel', (e) => {
  e.preventDefault();
  close();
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
    `<p>Attraversa il portone e cerca i tre leggii colorati. Rispondi alla loro domanda per timbrare il taccuino. La doppia porta a destra della scala apre la palestra: scegli un giocatore, tieni premuto spazio e rilascia nel verde. In partita premi Esc per il playbook.</p>${manualKeys()}<p><b>Su touch:</b> muovi il joystick a sinistra, trascina la scena per guardarti intorno e premi A. Puoi anche toccare direttamente porte e leggii vicini. Solo in sala giochi: D propone la guida; nella visita D resta il passo laterale.</p><button type="button" class="lightBtn" data-action="credits">Note e fonti</button><button type="button" class="solidBtn" data-action="dismiss">Ho capito</button>`,
  );
}
function notebook() {
  dialog(
    'INVENTARIO / 01',
    book.ids.size === 3 ? 'Taccuino completo!' : 'Il tuo taccuino',
    `<p>${book.ids.size === 3 ? 'Hai scoperto tutti e tre gli indirizzi. Puoi continuare a esplorare la mostra.' : `${book.ids.size} ${book.ids.size === 1 ? 'timbro' : 'timbri'} su 3. Seleziona una scheda per scoprire dove cercare.`}</p>${pages.map((p) => `<button type="button" class="bookRow" data-page="${p.id}">${stamp(p)}<b>${p.short}</b><small>${book.ids.has(p.id) ? '✓ Raccolto' : 'Da trovare'}</small></button>`).join('')}${book.ids.size === 3 ? '<button type="button" class="solidBtn" data-action="attest">Salva il tuo attestato</button>' : ''}${book.data.bonus ? '<p>★ Murales · timbro fuori serie (non conta per i tre).</p>' : ''}<p class="note">Il taccuino resta in questo browser se il salvataggio locale è consentito.</p>${book.ids.size ? '<button type="button" class="lightBtn" data-action="fresh">Prepara una nuova visita</button>' : ''}`,
  );
}
function info(id, live = false, feedback = '') {
  const p = pages.find((i) => i.id === id);
  if (!p) return;
  const got = book.ids.has(id) && !(race && live && !race.ids.has(id));
  dialog(
    `SCHEDA / 0${p.number}`,
    p.short,
    `<div class="quizArt">${stamp(p)}<b>${p.name}</b></div><p>${p.text}</p>` +
      (got
        ? `<p class="reply" role="status"><b>Timbro raccolto.</b> ${p.why}</p>${book.ids.size === 3 ? '<p><b>3/3 · Taccuino completo!</b></p>' : ''}`
        : live
          ? `<p><b>${p.question}</b></p><div class="quizOptions">${p.choices.map((v, i) => `<button type="button" class="lightBtn" data-answer="${i}" data-id="${id}">${i ? 'B' : 'A'} · ${v}</button>`).join('')}</div>${feedback ? `<p class="reply" role="status">${feedback}</p>` : ''}`
          : `<p class="reply">${p.clue}</p>`) +
      (book.ids.has(id)
        ? '<label class="field">Cosa ti ha colpito? <small>Diario personale · max 200 caratteri</small><textarea id="diary" rows="3" maxlength="200"></textarea></label>'
        : '') +
      `<div class="dialogActions"><button type="button" class="solidBtn" data-action="${inGame || paper ? 'dismiss' : 'begin'}">${inGame || paper ? 'Torna alla visita' : 'Entra nella mostra'}</button><button type="button" class="lightBtn" data-action="notebook">Taccuino</button></div>`,
  );
  const note = $('#diary');
  if (note) {
    note.value = book.data.notes[id] || '';
    note.oninput = () => {
      book.data.notes[id] = textLimit(note.value, 200);
      book.save();
    };
  }
}
function credits() {
  dialog(
    'DOSSIER / PROVENIENZA',
    'Note e fonti',
    `<p>Un Open Day giocabile dedicato al Liceo Alfredo Casardi di Barletta. Il prospetto è stato rielaborato confrontando una foto storica con immagini pubbliche del liceo e della stampa locale. La loggia, le lame in pietra e le campate sono riferimenti architettonici; sale, scale e giardino appartengono alla mostra. <b>Non è la pianta della scuola.</b></p><p><a href="https://commons.wikimedia.org/wiki/File:Liceo_Classico_Alfredo_Casardi_Barletta.jpg" target="_blank" rel="noopener noreferrer">Fotografia del 1936</a>: autore sconosciuto, CC0 1.0, Internet Archive / Wikimedia Commons. La prima tavola è la cartolina artistica in 64 colori; la seconda è la fotografia; la terza è una cattura del modello R2. Le immagini contemporanee sono state solo consultate.</p><p>Indirizzi: <a href="https://www.liceocasardi.edu.it/wp-old/" target="_blank" rel="noopener noreferrer">archivio del sito del liceo</a>. Rendering: Three.js (MIT). Caratteri: Press Start 2P e Space Mono (OFL). Suoni originali, disattivati all’avvio. Hoops: quattro materiali ricolorati dalla foto CC0, cinque ritratti illustrati su riferimenti forniti e sprite generati da pose articolate. Nomi A/B/C modificabili; valori sportivi di fantasia.</p><button type="button" class="solidBtn" data-action="dismiss">Chiudi le note</button>`,
  );
}
function pause() {
  if (!inGame) return;
  dialog(
    'SISTEMA / PAUSA',
    'Visita in pausa',
    `<p>${where(sim.p).name} · ${book.ids.size}/3 timbri raccolti.</p><label for="quality">Definizione dei pixel </label><select id="quality"><option value="auto">Automatica</option><option value="420">Essenziale</option><option value="570">Classica</option><option value="760">Fine</option></select><div class="dialogActions"><button type="button" class="solidBtn" data-action="dismiss">Riprendi</button><button type="button" class="lightBtn" data-action="help">Comandi</button><button type="button" class="lightBtn" data-filter-button data-action="filter">Filtro: ${filterName()}</button><button type="button" class="lightBtn" data-action="photo">Foto cartolina</button><button type="button" class="lightBtn" data-action="home">Sala giochi</button></div>`,
  );
  $('#quality').value = automatic ? 'auto' : String(quality);
  $('#quality').onchange = (e) => {
    automatic = e.target.value === 'auto';
    quality = automatic ? (world.soft ? 400 : 570) : Number(e.target.value);
    windowFrames = elapsedFrames = 0;
    resize();
  };
}
function syncAudio() {
  const label = 'AUDIO ' + sound.status;
  document.querySelectorAll('[data-action="audio"]').forEach((b) => {
    b.setAttribute('aria-pressed', String(sound.on));
    b.setAttribute(
      'aria-label',
      label + ' — ' + (sound.on ? 'disattiva gli effetti' : 'attiva o riprova'),
    );
    b.title =
      sound.status === 'BLOCCATO'
        ? 'Il browser non consente l’audio. Controlla i permessi o premi per riprovare.'
        : label;
    b.querySelector('span').textContent = label;
    b.querySelector('i').innerHTML = icon(sound.on ? 'soundOn' : 'sound');
  });
}
sound.subscribe(syncAudio);
function audio() {
  sound.toggle();
  syncAudio();
  announce('Audio ' + sound.status.toLowerCase());
}
function updateHome() {
  const usable = available && !lost;
  $('#systemStatus').textContent = usable && !paper ? 'SISTEMA PRONTO' : 'MODALITÀ ILLUSTRATA';
  $('.liveLed').classList.toggle('amber', !usable || paper);
  $('#start span').textContent = usable
    ? book.data.p
      ? 'RIPRENDI LA VISITA'
      : 'INIZIA LA VISITA'
    : 'GUARDA IL PROSPETTO';
  $('#fallbackBanner').hidden = usable;
  $('#welcome').hidden = !book.data.p && !book.ids.size;
  $('#welcomeText').textContent = `Bentornato: hai già ${book.ids.size}/3 timbri.`;
  document.querySelector('[data-action="secretRoom"]').hidden = !book.data.secret || !usable;
  for (const a of ['guideTour', 'race'])
    document.querySelector(`[data-action="${a}"]`).hidden = !usable || paper;
  $('#homeHint').textContent = touch ? 'JOYSTICK · TRASCINA · A' : 'WASD · TRASCINA · E';
  $('#stripKeys').innerHTML = stripKeys(touch);
}
function screenHome(illustrated = false) {
  close();
  hideTutorial(false);
  cancelAnimationFrame(raf);
  raf = 0;
  inGame = false;
  input?.reset();
  stage.classList.remove('full');
  document.body.classList.remove('gameOn');
  game.hidden = true;
  home.hidden = false;
  $('#raceClock').hidden = true;
  $('#resumeNotice').hidden = true;
  paper = illustrated;
  $('.heroText').hidden = paper;
  $('#paperIntro').hidden = !paper;
  home.classList.toggle('paperMode', paper);
  $('#navHome').classList.toggle('active', !paper);
  updateHome();
  window.scrollTo(0, 0);
  if (paper) $('#paperTitle').focus({ preventScroll: true });
}
function resize() {
  lastPaint = '';
  if (world && inGame && !lost) {
    if (gym?.active) {
      gym.resize();
      return;
    }
    world.resize(view.clientWidth, view.clientHeight, quality);
    world.playerCamera();
    world.render();
  }
}
async function sources() {
  return (worldSource ??= await import('./world/world.js'));
}
async function begin(route, seq) {
  close();
  paper = false;
  home.hidden = true;
  game.hidden = false;
  inGame = true;
  document.body.classList.add('gameOn');
  window.scrollTo(0, 0);
  busy = true;
  $('#load').hidden = false;
  $('#load').textContent = 'CARICAMENTO DEL MONDO…';
  try {
    const [mod] = await Promise.all([sources(), document.fonts.ready]);
    if (seq !== routeSerial) return;
    if (!available || lost) throw Error('WebGL 2 assente');
    if (!world) {
      renderer ??= mod.makeRenderer(view);
      world = mod.makeWorld(view, sim, renderer);
      if (world.soft && automatic) quality = 400;
      input = controls(view, sim, {
        active: () => active() && !tour,
        use: interact,
        pause,
        map: () => map(),
        book: notebook,
        audio,
        suspend: () => {
          if (active()) pause();
        },
      });
      new ResizeObserver(resize).observe(stage);
    }
    failed = false;
    world.unlock(book.data.secret);
    entered = true;
    busy = false;
    previousZone = '';
    lastPaint = '';
    place(route);
    resize();
    $('#load').hidden = true;
    lastTime = 0;
    view.focus({ preventScroll: true });
    draw();
    startLoop();
    if (route !== '/guida' && !readLocal('casardi.walk.tutorial', false) && !shownTutorial && !race)
      showTutorial();
    if (route !== '/guida' && book.ids.size) notifyWelcome();
  } catch {
    if (seq !== routeSerial) return;
    failed = true;
    available = false;
    await navigate('/illustrata', true);
  } finally {
    if (seq === routeSerial) busy = false;
  }
}
function snapshot() {
  if (!world || !inGame || tour || gym?.active || lost) return;
  book.data.p = safePose(sim.p);
  book.data.doors = sim.doorStates.filter((d) => d.target).map((d) => d.id);
  book.save();
  lastSave = performance.now();
}
const spawn = {
  esterno: START,
  atrio: { x: 2.91, z: 3.4 },
  scala: { x: 0, z: 1.1, y: 1.05 },
  ballatoio: { x: 2.8, z: -6.32, y: H },
  classico: { x: -8.7, z: 3.55 },
  umane: { x: 8.7, z: 2.73 },
  musica: { x: -8.45, z: -2.48, y: H, yaw: Math.PI - 0.14 },
  archivio: { x: 9.2, z: -2.1, y: H, yaw: Math.PI },
  palestra: { x: 0, z: 3.85, annex: 'palestra' },
  segreta: { x: 0, z: 2.9, annex: 'segreta' },
};
function warp(id) {
  Object.assign(sim.p, { x: 0, z: 0, y: 0, yaw: 0, pitch: 0, annex: '' }, spawn[id] || START);
}
function place(route) {
  let id = route.split('/')[2];
  if (id === 'segreta' && !book.data.secret) id = 'esterno';
  const p = book.data.p;
  if (route === '/guida') {
    tour = {
      t: 0,
      chapter: '',
      p: { ...sim.p },
      doors: sim.doorStates.map((d) => [d.amount, d.target]),
    };
    for (const d of sim.doorStates) d.amount = d.target = 1;
    hideTutorial(false);
    $('#tourBar').hidden = false;
    runGuide(0);
    return;
  }
  const saved =
    p && (!p.annex || p.annex !== 'segreta' || book.data.secret) && (!id || where(p).id === id);
  if (saved) {
    Object.assign(sim.p, p);
    for (const d of sim.doorStates) d.amount = d.target = Number(book.data.doors.includes(d.id));
    if (!p.annex && sim.blocked(p.x, p.z, p.y)) warp(id || 'esterno');
  } else warp(id || 'esterno');
}
function endTour() {
  if (!tour) return;
  Object.assign(sim.p, tour.p);
  sim.doorStates.forEach((d, i) => ([d.amount, d.target] = tour.doors[i]));
  tour = null;
  sound.resetTheme();
  $('#tourBar').hidden = true;
  lastPaint = '';
}
function runGuide(dt) {
  if (!tour) return;
  tour.t += dt;
  if (tour.t >= TOUR_SECONDS) {
    void navigate('/');
    return;
  }
  const { p, chapter } = tourPose(tour.t, reduced);
  Object.assign(sim.p, p);
  if (tour.chapter !== chapter[1]) {
    tour.chapter = chapter[1];
    $('#tourTitle').textContent = chapter[1];
    $('#tourCaption').textContent = chapter[2];
  }
  sound.motif(tour.t > 141 && tour.t < 224 ? 'musica' : 'guida', performance.now());
}
function trackURL(route, replace = false) {
  const hash = '#' + route;
  lastURL = hash;
  // Fragment navigation replaces srcdoc with its embedding base in an opaque origin.
  // Keep the router in memory there; real files and HTTP retain shareable hashes.
  if (location.protocol === 'about:' || location.protocol === 'data:') return;
  if (location.hash !== hash) {
    try {
      history[replace ? 'replaceState' : 'pushState'](
        { casardi: true, from: replace ? history.state?.from || '' : location.hash },
        '',
        hash,
      );
    } catch {
      try {
        if (replace) location.replace(hash);
        else location.hash = hash;
      } catch {
        /* opaque embedded preview */
      }
    }
  }
}
async function navigate(route, replace = false, fromHistory = false) {
  const seq = ++routeSerial;
  const intended = parseRoute('#' + route);
  const prev = paper ? '/illustrata' : inGame ? '/visita' : '/';
  if (inGame && !tour) snapshot();
  if (tour) endTour();
  if (race && !(race.launch && intended === '/visita/esterno')) stopRace();
  let r = intended;
  if ((r.startsWith('/visita') || r === '/guida') && (!available || lost)) r = '/illustrata';
  if (r === '/visita/segreta' && !book.data.secret) r = '/visita/esterno';
  if (!fromHistory || r !== intended || location.hash !== '#' + r)
    trackURL(r, replace || fromHistory);
  else lastURL = location.hash;
  close();
  if (document.fullscreenElement === stage) void document.exitFullscreen().catch(() => {});
  stage.classList.remove('full');
  hideTutorial(false);
  input?.reset();
  cancelAnimationFrame(raf);
  raf = 0;
  pendingGym = false;
  busy = false;
  if (r.startsWith('/hoops')) {
    if (!gym?.active) {
      returnPlace =
        prev === '/illustrata' || !available || lost
          ? paper
            ? '/illustrata'
            : '/'
          : entered || book.data.p
            ? '/visita/atrio'
            : '/';
    }
    inGame = false;
    sound.resetTheme();
    const [ui, wm] = await Promise.all([
      import('./hoops/ui.js'),
      available && !lost ? sources() : null,
    ]);
    if (seq !== routeSerial) return;
    if (wm && !renderer) {
      try {
        renderer = wm.makeRenderer(view);
      } catch {
        available = false;
        returnPlace = paper ? '/illustrata' : '/';
        updateHome();
      }
    }
    gym ??= ui.hoopsUI({
      view,
      getRenderer: () => (available && !lost ? renderer : null),
      sound,
      toggleAudio: audio,
      onRoute: (q) => {
        trackURL(q);
        book.data.lastScene = q;
        book.save();
      },
      onExit: (source) => {
        const dest = returnPlace;
        if (dest === '/visita/atrio') {
          warp('atrio');
          book.data.p = safePose(sim.p);
          const d = sim.doorStates.find((d) => d.id === GYM.id);
          d.amount = d.target = 0;
          book.data.doors = book.data.doors.filter((x) => x !== GYM.id);
        }
        void navigate(dest).then(() => {
          if (source?.isConnected && source !== document.body && source.getClientRects().length)
            source.focus({ preventScroll: true });
          else if (dest === '/') $('#hoopsQuick').focus({ preventScroll: true });
        });
      },
    });
    gym.open(
      r.split('/')[2],
      returnPlace === '/visita/atrio'
        ? 'ATRIO'
        : returnPlace === '/illustrata'
          ? 'MOSTRA ILLUSTRATA'
          : 'SALA GIOCHI',
    );
  } else {
    if (gym?.active) gym.exit(false);
    if (r.startsWith('/visita') || r === '/guida') {
      await begin(r, seq);
    } else {
      screenHome(r === '/illustrata');
      if (!paper && fromHistory && seq > 1) $('#start').focus({ preventScroll: true });
    }
  }
  if (seq === routeSerial && r !== '/guida') {
    book.data.lastScene = parseRoute(lastURL);
    if (entered || book.ids.size || r !== '/') book.save();
  }
}
function enterGym() {
  if (!world || gym?.active || lost) return;
  void navigate('/hoops');
}
function interact(q = null) {
  if (!active()) return;
  world.sync();
  world.playerCamera();
  const id = q ? world.pick(q.x, q.y) : world.pick();
  if (!id) return;
  if (id === 'segreto-ingresso') {
    void navigate('/visita/segreta');
    return;
  }
  if (id === 'gioca-hoops') {
    enterGym();
    return;
  }
  if (id === 'uscita-annesso') {
    void navigate('/visita/atrio');
    return;
  }
  if (id === 'bonus') {
    book.data.bonus = true;
    book.save();
    sound.play([330, 494, 660]);
    dialog(
      'ATELIER / EXTRA',
      'Il quarto segno',
      '<p>★ Timbro del murales raccolto. È fuori serie: i tre timbri degli indirizzi restano una collezione separata.</p><button type="button" class="solidBtn" data-action="dismiss">Continua</button>',
    );
    return;
  }
  if (id.startsWith('d-')) {
    sim.toggle(id);
    if (sim.doorStates.find((d) => d.id === id).target && !book.data.openedDoors.includes(id)) {
      book.data.openedDoors.push(id);
      snapshot();
    }
    if (id === GYM.id) pendingGym = sim.doorStates.find((d) => d.id === GYM.id).target === 1;
    sound.play(sim.doorStates.find((d) => d.id === id).target ? [220, 277] : [277, 196]);
    draw();
    return;
  }
  if (id === 'scala') {
    dialog(
      'PUNTO DI INTERESSE',
      'Scala della mostra',
      '<p>Segui i gradini fino al ballatoio. Puoi salire e scendere camminando, senza cambiare scena.</p><button type="button" class="solidBtn" data-action="dismiss">Continua</button>',
    );
    return;
  }
  if (id === 'archivio') {
    dialog(
      'GALLERIA / EVD-1936',
      'Una foto, un gioco',
      `<img width="707" height="491" src="${archive}" alt="Fotografia storica del Casardi del 1936" style="width:100%;height:auto;border:2px solid var(--ink)"><p>Ritrovi i due risalti verticali e le cornici orizzontali nella cartolina del gioco? I colori invece sono una scelta d’autore.</p><p class="note">Autore ignoto · CC0 · 1936. Le sale della mostra non provengono da questa fotografia.</p><button type="button" class="solidBtn" data-action="dismiss">Continua</button>`,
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
    p.annex,
    h?.x,
    h?.y,
    book.ids.size,
    world.assetVersion,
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
  if (!tour) {
    if (previousZone !== loc.id) {
      previousZone = loc.id;
      if (!book.data.visitedRooms.includes(loc.id)) book.data.visitedRooms.push(loc.id);
      world.visited(book.data.visitedRooms);
      const route = loc.id === 'esterno' ? '/visita' : '/visita/' + loc.id;
      trackURL(route, true);
      book.data.lastScene = route;
      snapshot();
    } else if (performance.now() - lastSave > 700) snapshot();
  }
  const nextHUD = [
    loc.id,
    under,
    center,
    book.ids.size,
    book.data.visitedRooms.length,
    sim.p.z > 8.1,
    Math.abs(sim.p.x) < 7,
    ...sim.doorStates.map((d) => d.target),
  ].join('/');
  if (nextHUD === hudSig) return true;
  hudSig = nextHUD;
  $('#roomsDone').textContent =
    pages.filter((p) => book.data.visitedRooms.includes(p.id)).length + '/3 sale visitate';
  $('#room').textContent = loc.name;
  $('#level').textContent = loc.floor;
  $('#cross').classList.toggle('selected', !!center);
  view.classList.toggle('aiming', !!under);
  const d = sim.doorStates.find((d) => d.id === center);
  const label = d
    ? `${d.target ? 'Chiudi' : 'Apri'} · ${d.label}${book.data.visitedRooms.includes(d.room) ? ' · ✓ visitata' : book.data.openedDoors.includes(d.id) ? ' · già aperta' : ''}`
    : center === 'scala'
      ? 'Osserva la scala'
      : {
          'segreto-ingresso': 'Apri · Atelier del murales',
          'gioca-hoops': 'Gioca a 8-Bit Hoops',
          'uscita-annesso': 'Esci · Atrio',
          bonus: 'Stampa il timbro del murales',
        }[center] || exhibits.find((e) => e.id === center)?.name;
  view.title =
    under && sim.doorStates.some((d) => d.id === under)
      ? (() => {
          const d = sim.doorStates.find((d) => d.id === under);
          return (d.target ? 'Chiudi' : 'Apri') + ' · ' + d.label;
        })()
      : '';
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
  if (loc.id === 'atrio')
    hint = 'A destra della scala: palestra e basket. Le aule custodiscono i timbri.';
  if (loc.id === 'palestra')
    hint = 'Avvicinati al canestro di fronte e premi ' + (touch ? 'A' : 'E') + ' per giocare.';
  if (loc.id === 'segreta') hint = 'Cerca il segno sul murales di fondo.';
  tip.textContent = hint;
  tip.hidden = !!center || !hint;
  return true;
}
function step(dt) {
  if (gym?.active) return;
  if (tour) {
    runGuide(dt);
    return;
  }
  tickRace();
  input.step(dt);
  const near =
    !sim.p.annex &&
    exhibits.find(
      (e) =>
        e.id !== 'archivio' &&
        Math.hypot(e.x - sim.p.x, e.z - sim.p.z) < 3.1 &&
        Math.abs(sim.p.y - e.y) < 0.3,
    );
  sound.motif(near?.id, performance.now());
  if (sim.p.annex) return;
  sim.tickDoors(reduced ? dt * 4 : dt);
  const d = sim.doorStates.find((v) => v.id === GYM.id);
  if (
    d.amount > 0.77 &&
    (pendingGym ||
      (sim.p.y < 0.24 &&
        Math.abs(sim.p.x - GYM.x) < GYM.w * 0.48 &&
        Math.abs(sim.p.z - GYM.z) < 0.34))
  ) {
    pendingGym = false;
    warp('palestra');
    input.reset();
    lastPaint = '';
  }
}
function frame(t) {
  raf = 0;
  if (!active() || manual) return;
  const delta = lastTime ? t - lastTime : 0;
  lastTime = t;
  if (tour) runGuide(delta / 1000);
  else step(Math.min(delta / 1000, 0.1));
  if (!active()) return;
  const painted = draw();
  if (automatic && painted && delta > 0) {
    windowFrames++;
    elapsedFrames += delta;
    if (windowFrames === 120) {
      if (elapsedFrames / 120 > 18.25 && quality > 270) {
        quality = quality > 480 ? 480 : quality > 400 ? 400 : 270;
        world.renderer.shadowMap.enabled = false;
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
    `<p>Vuoi svuotare il taccuino e ricominciare dalla piazza? Sarà azzerato solo il progresso del gioco in questo browser.</p><div class="dialogActions"><button type="button" class="lightBtn" data-action="notebook">Conserva i timbri</button><button type="button" class="solidBtn" data-action="confirmFresh">Ricomincia da zero</button></div>`,
  );
}
function confirmFresh() {
  inGame = false;
  endTour();
  stopRace();
  book.clear();
  entered = false;
  previousZone = '';
  renderStamps(book);
  warp('esterno');
  for (const d of sim.doorStates) d.amount = d.target = 0;
  lastPaint = '';
  void navigate('/', true);
  announce('Nuova visita pronta.');
}
function notifyWelcome() {
  const e = $('#resumeNotice');
  e.hidden = false;
  e.textContent = `Bentornato: hai già ${book.ids.size}/3 timbri.`;
  clearTimeout(notifyWelcome.timer);
  notifyWelcome.timer = setTimeout(() => (e.hidden = true), 4500);
}
function showTutorial() {
  shownTutorial = true;
  writeLocal('casardi.walk.tutorial', true);
  $('#tutorial').hidden = false;
  $('#firstSteps').textContent = touch
    ? 'Muoviti con il joystick.\nTrascina per guardare.\nPremi A davanti a porte e leggii.'
    : 'Cammina con WASD o le frecce.\nTrascina per guardare intorno.\nPremi E per aprire porte e leggere.';
  if (touch) showCoach();
}
let coachShown = false;
function showCoach() {
  if (coachShown || readLocal('casardi.walk.coach', false)) return;
  coachShown = true;
  writeLocal('casardi.walk.coach', true);
  const c = $('#coach');
  c.hidden = false;
  c.textContent = '↔ Trascina per guardarti intorno';
  coachTimer = setTimeout(() => {
    c.textContent = '↙ Usa il joystick per camminare';
    coachTimer = setTimeout(() => (c.hidden = true), 1500);
  }, 1500);
}
for (const n of [view, $('#stick'), $('#touchUse')])
  n.addEventListener(
    'pointerdown',
    () => {
      if (inGame && !$('#tutorial').hidden) hideTutorial(true);
    },
    true,
  );
function hideTutorial(gesture) {
  const was = !$('#tutorial').hidden;
  $('#tutorial').hidden = true;
  if (!gesture) {
    clearTimeout(coachTimer);
    $('#coach').hidden = true;
  }
  if (was && gesture) view.focus({ preventScroll: true });
}
function guideOffer() {
  dialog(
    'PROIEZIONE / 04:00',
    'Visita guidata',
    `<p>Dal portone alla palestra, passando per la scala e la partitura. La guida dura quattro minuti e non cambia timbri o posizione. Interrompila con Esc o «Termina guida».</p><p>${reduced ? 'Movimento ridotto: cinque inquadrature fisse.' : 'La telecamera seguirà il percorso.'} Musica sintetizzata solo se attivi l’audio.</p><div class="dialogActions"><button type="button" class="solidBtn" data-action="startGuide">Avvia la guida</button><button type="button" class="lightBtn" data-action="audio"><i></i><span></span></button></div>`,
  );
  syncAudio();
}
const formatTime = (ms) =>
  `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}.${String(Math.floor((ms % 1000) / 10)).padStart(2, '0')}`;
function raceOffer() {
  const top = bestTimes();
  dialog(
    'CRONOMETRO / 03:00',
    'Sfida a tempo',
    `<p>Parti dalla piazza e timbra tutti e tre i leggii in meno di tre minuti. La sfida non cancella il diario. Il tempo continua nei pannelli; uscire o ricaricare annulla il tentativo.</p><h3>Top 5 su questo dispositivo</h3>${top.length ? '<ol>' + top.map((ms) => '<li>' + formatTime(ms) + '</li>').join('') + '</ol>' : '<p>Nessun tempo registrato.</p>'}<button type="button" class="solidBtn" data-action="startRace">Parti dalla piazza</button>`,
  );
}
function stopRace() {
  race = null;
  $('#raceClock').hidden = true;
}
async function startRace() {
  race = { ids: new Set(), start: 0, launch: true };
  for (const d of sim.doorStates) d.amount = d.target = 0;
  book.data.doors = [];
  book.data.p = null;
  await navigate('/visita/esterno');
  if (!race || !inGame) return;
  race.launch = false;
  race.start = performance.now();
  tickRace();
}
function tickRace() {
  if (!race?.start) return;
  const ms = performance.now() - race.start;
  if (ms >= 180000) {
    stopRace();
    announce('Tempo esaurito. Puoi continuare la visita senza cronometro.');
    const n = $('#raceClock');
    n.hidden = false;
    n.textContent = 'Tempo esaurito · visita libera';
    return;
  }
  const e = $('#raceClock'),
    t = `SFIDA · ${Math.ceil((180000 - ms) / 1000)} s · ${race.ids.size}/3`;
  e.hidden = false;
  if (e.textContent !== t) e.textContent = t;
}
function raceStamp(id) {
  if (!race?.start) return;
  const ms = performance.now() - race.start;
  race.ids.add(id);
  if (race.ids.size === 3) {
    if (ms < 180000) addTime(ms);
    stopRace();
    const c = $('#raceClock');
    c.hidden = false;
    c.textContent = ms < 180000 ? 'Sfida completata · ' + formatTime(ms) : 'Tempo esaurito';
    announce(c.textContent);
  } else tickRace();
}
function attest() {
  if (book.ids.size !== 3) return;
  dialog(
    'PASSAPORTO / COLLEZIONE 03',
    'Taccuino completo!',
    `<p class="reply" role="status"><b>Timbro raccolto.</b> Hai scoperto tutti e tre gli indirizzi! Il tuo attestato è pronto.</p><div class="certStamps">${pages.map((p) => `<div>${stamp(p)}<b>${p.short}</b></div>`).join('')}</div><p>LICEO ALFREDO CASARDI — OPEN DAY · ${new Date(Math.max(...Object.values(book.data.at))).toLocaleDateString('it-IT')}</p><label class="field">Nome sul foglio <small>Facoltativo · massimo 20 caratteri</small><input id="visitorName" maxlength="20" autocomplete="off"></label><label class="check"><input id="includeDiary" type="checkbox" checked> Includi le note del diario</label><div id="printPreview"></div><div class="dialogActions"><button type="button" class="solidBtn" id="saveCert">Salva il tuo attestato</button><button type="button" class="lightBtn" id="shareCert">Condividi</button><button type="button" class="lightBtn" data-action="notebook">Taccuino</button><button type="button" class="lightBtn" data-action="dismiss">Continua la visita</button></div><small id="printMsg" role="status">PNG · 1500 × 1000 · generato sul dispositivo</small>`,
  );
  const inp = $('#visitorName'),
    chk = $('#includeDiary'),
    say = (s) => {
      const m = $('#printMsg');
      if (m) m.textContent = s;
    };
  inp.value = book.data.name;
  const refresh = () => {
    book.data.name = textLimit(inp.value, 20);
    book.save();
    const c = certificate(book, chk.checked);
    c.setAttribute('role', 'img');
    c.setAttribute('aria-label', 'Anteprima dell’attestato con i tre timbri datati');
    $('#printPreview').replaceChildren(c);
  };
  inp.oninput = chk.onchange = refresh;
  refresh();
  $('#saveCert').onclick = async () => {
    try {
      download(
        await png($('#printPreview canvas')),
        'ATTESTATO-CASARDI-' + book.data.code + '.png',
      );
      say('Attestato PNG pronto.');
    } catch {
      say('Il browser non permette il download.');
    }
  };
  $('#shareCert').onclick = () =>
    sharePrint($('#printPreview canvas'), 'ATTESTATO-CASARDI.png', say);
}
async function takePhoto() {
  if (!world || lost || !inGame) return;
  try {
    const c = postcard(world, where(sim.p).name);
    download(await png(c), 'CARTOLINA-CASARDI-' + where(sim.p).id + '.png');
    announce('Foto cartolina pronta.');
  } catch {
    announce('Impossibile salvare in questo browser.');
  }
}

const actions = {
  map: () => map(),
  fresh,
  confirmFresh,
  audio,
  help,
  notebook,
  pause,
  home: () => {
    if (history.state?.casardi && history.state.from === '#/') history.back();
    else void navigate('/');
  },
  illustrated: () => navigate('/illustrata'),
  hoops: () => navigate('/hoops'),
  guideTour: guideOffer,
  stopTour: () => navigate('/'),
  startGuide: () => navigate('/guida'),
  race: raceOffer,
  startRace,
  secretRoom: () => navigate('/visita/segreta'),
  understood: () => hideTutorial(true),
  attest,
  photo: takePhoto,
  filter: nextFilter,
  ticket: async () => {
    (await import('./visit/ticket.js')).ticket(dialog);
  },
  credits,
  dismiss: close,
  begin: () => navigate('/visita'),
  expand: () => {
    const full = stage.classList.toggle('full');
    if (full && document.fullscreenEnabled) void stage.requestFullscreen?.().catch(() => {});
    if (!full && document.fullscreenElement === stage)
      void document.exitFullscreen().catch(() => {});
    resize();
    view.focus({ preventScroll: true });
  },
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.maplevel !== undefined) {
    map(Number(b.dataset.maplevel));
    return;
  }
  if (b.dataset.action) {
    originAction = b;
    actions[b.dataset.action]?.();
    originAction = null;
    return;
  }
  if (b.dataset.page) {
    info(b.dataset.page, paper);
    return;
  }
  if (b.dataset.answer !== undefined) {
    const p = pages.find((v) => v.id === b.dataset.id);
    if (Number(b.dataset.answer) === p.answer) {
      const fresh = book.collect(p.id);
      if (race) raceStamp(p.id);
      renderStamps(book);
      sound.play([392, 494, 587, 784]);
      announce('Timbro raccolto: ' + p.short);
      if (fresh && book.ids.size === 3) attest();
      else info(p.id, true);
    } else info(p.id, true, 'Riprova: rileggi la domanda e confronta le due risposte.');
  }
});
$('#start').onclick = () => navigate('/visita');
$('#hoopsQuick').onclick = () => navigate('/hoops');
$('#navHome').onclick = $('#brand').onclick = () => navigate('/'); // Touch browsers sometimes defer/suppress the synthetic click after moving a joystick.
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
  snapshot();
  failed = lost = true;
  available = false;
  void navigate('/illustrata', true);
  announce('Contesto 3D interrotto. La mostra illustrata resta disponibile.');
});
view.addEventListener('webglcontextrestored', () => {
  lost = failed = false;
  available = true;
  lastPaint = '';
  updateHome();
});
function onURL() {
  if (location.hash === '#main') return;
  if (location.hash !== lastURL) void navigate(parseRoute(location.hash), true, true);
}
window.addEventListener('popstate', onURL);
window.addEventListener('hashchange', onURL);
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && stage.classList.contains('full')) {
    stage.classList.remove('full');
    resize();
    if (active()) view.focus({ preventScroll: true });
  }
});
window.addEventListener('pagehide', snapshot);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) snapshot();
});
$('.skip').onclick = (e) => {
  e.preventDefault();
  $('#main').focus();
};
let konami = 0;
const sequence = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'KeyB',
  'KeyA',
];
window.addEventListener(
  'keydown',
  (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const edit = e.target.matches?.('textarea,input,select');
    if (modal.open) {
      if (
        e.code === 'Escape' ||
        (!edit &&
          ((e.code === 'KeyT' && dialogKind.startsWith('INVENTARIO')) ||
            (e.code === 'KeyG' && dialogKind.startsWith('ORIENTAMENTO'))))
      ) {
        e.preventDefault();
        e.stopImmediatePropagation();
        close();
      }
      return;
    }
    if (gym?.active || edit) return;
    if (tour && e.code === 'Escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      void navigate('/');
      return;
    }
    if (inGame && stage.classList.contains('full') && e.code === 'Escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      stage.classList.remove('full');
      if (document.fullscreenElement === stage) void document.exitFullscreen().catch(() => {});
      resize();
      view.focus();
      return;
    }
    if (inGame && !tour && e.code === 'KeyP') {
      e.preventDefault();
      void takePhoto();
    }
    if (
      inGame &&
      !$('#tutorial').hidden &&
      ['KeyW', 'KeyS', 'KeyA', 'KeyD', 'KeyE', 'ArrowUp', 'ArrowDown'].includes(e.code)
    )
      hideTutorial(true);
    if (!inGame && !paper) {
      if (e.code === 'KeyD' && available) {
        guideOffer();
        return;
      }
      if (e.code === 'KeyT') {
        notebook();
        return;
      }
      if (e.code === sequence[konami]) {
        e.preventDefault();
        konami++;
      } else konami = e.code === sequence[0] ? 1 : 0;
      if (konami === sequence.length) {
        konami = 0;
        book.data.secret = true;
        book.save();
        updateHome();
        dialog(
          'CARTUCCIA / FUORI SERIE',
          'Atelier sbloccato',
          available
            ? '<p>Nel giardino sul retro è apparsa la porta dell’atelier. Il quarto segno è un extra.</p><button type="button" class="solidBtn" data-action="secretRoom">Entra nell’atelier</button>'
            : '<p>Atelier sbloccato: potrai esplorarlo con il 3D attivo.</p>',
        );
      }
    }
  },
  true,
);
for (const b of document.querySelectorAll('[data-slide]'))
  b.onclick = () => slide(Number(b.dataset.slide) - photoIndex);
syncAudio();
updateHome();
void navigate(parseRoute(location.hash), true, true);
// Test instrumentation is removed from production by Vite. Routes use real input, not camera presets.
if (QA)
  window.__visit = {
    ready: () => active(),
    hoops: () => gym?.qa,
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
      pose: world?.pose(),
    }),
    step(n = 1) {
      if (!active()) return;
      for (let i = 0; i < n && active(); i++) step(1 / 60);
      if (active()) draw();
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
