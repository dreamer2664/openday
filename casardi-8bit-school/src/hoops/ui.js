import './ui.css';
import { focusLoop, shield } from '../ui/access.js';
import { nextFilter, filterName } from '../ui/filters.js';
import { writeLocal } from '../visit/state.js';
import { PaperCourt } from './paper-court.js';
import { bindShots } from './controls.js';
import { TrackHUD } from './tracker.js';
import jolly from '../assets/hoops/jolly.png';
import coach from '../assets/hoops/coach.png';
import rug from '../assets/hoops/rug.png';
import a from '../assets/hoops/a.png';
import b from '../assets/hoops/b.png';
import c from '../assets/hoops/c.png';
import { BALLERS, MODES, ROSTER_CONFIG, STATS, loadNames, rearrange } from './roster.js';
import { Match, FIXED, greenBand, chargeValue, STYLE_NAMES, clock, COURT } from './match.js';
import { CourtView } from './court.js';
import { library } from './motion.js';
const portraits = { coach, rug, a, b, c, jolly },
  ids = ROSTER_CONFIG.order,
  $ = (s, r = document) => r.querySelector(s),
  pct = (x) => `${Math.round(x * 100)}%`;
const floorLogo = `<svg viewBox="0 0 250 118" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="2"><path d="M5 4h240v110H5zM125 4v110"/><circle cx="125" cy="59" r="14"/><path d="M5 41h43v36H5m240-36h-43v36h43M5 12h13a47 47 0 010 94H5m240-94h-13a47 47 0 000 94h13"/><circle cx="48" cy="59" r="13"/><circle cx="202" cy="59" r="13"/></g></svg>`;
export const ballIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2M5 19 19 5M3 8c7 2 8 7 7 14M14 2c-1 7 1 12 8 14"/></svg>`;
const keyGuide = `<div class="hg-keys"><p><kbd>WASD / ↑↓←→</kbd> Muoviti sul parquet. Il tuo canestro in partita è a destra.</p><p><kbd>SHIFT</kbd> Sprint; premi tiro in corsa entro tre metri dal ferro per schiacciare.</p><p><kbd>Q / E</kbd> Cross sinistro o destro; alternali in rapida sequenza per il doppio.</p><p><kbd>C / Z</kbd> Alterna sotto le gambe e dietro la schiena. Z arretra, in sprint ruota; indietro + cross fa step-back.</p><p><kbd>SPAZIO / CLICK</kbd> Tieni premuto e rilascia nella fascia verde. In difesa salta per la stoppata.</p><p><kbd>F / R</kbd> Passa o alza un lob. Il controllo passa a chi riceve. In difesa F cambia marcatore, E tenta il furto.</p><p><kbd>B</kbd> Chiama un blocco. Passa sul fianco del compagno, poi servilo mentre taglia. Tre giocate positive: ON FIRE fino al canestro avversario.</p><p><kbd>X / ESC</kbd> Cambia tipo di dunk / pausa. Nel contest varia stile, combina un handle e premi o rilascia quando l’anello si chiude, anche in partita.</p></div><p class="hg-note">Su touch: stick a sinistra, azioni a destra. Sprint è un interruttore: puoi usare stick e tiro con due sole dita. Il verde mira al centro, il giallo può rotolare sul ferro. Il primo click dà focus; su touch tira solo TIRO.</p>`;
const infoMode = {
  '1v1': 'Duello a tutto campo. Primo a 11, oppure in vantaggio alla sirena.',
  '2v2': 'Un compagno che taglia. F per il passaggio, R per il lob. Primo a 11.',
  '3v3': 'Passa, cambia marcatore e cerca il taglio. Il sesto in campo è il Jolly CPU.',
  practice: 'Allenamento libero: prova entrambi i ferri, studia la barra e recupera i rimbalzi.',
  contest: 'Tre schiacciate, fino a 50 punti l’una. Varia stile con X e rilascia al ferro.',
};
export function hoopsUI({ view, getRenderer, onExit, onRoute, sound, toggleAudio }) {
  const root = document.createElement('dialog');
  root.id = 'hoops';
  root.setAttribute('aria-label', 'CASARDI 8-BIT HOOPS · Palestra');
  root.innerHTML = `<header class="hg-top"><div class="hg-brand">${ballIcon}<b>CASARDI <span>ATHLETICS</span></b><i></i><small>BARLETTA / IT</small></div><div class="hg-global"><button type="button" data-h="sound" ></button><button type="button" class="hg-exit" data-h="exit">← <span>ATRIO</span></button></div></header><section id="hgSelect" aria-labelledby="hgTitle"><div class="hg-scroll"><div class="hg-sheet"><div class="hg-poster"><div class="hg-sticker">CARTUCCIA SPORT <b>02</b></div><div class="hg-wordmark">8-BIT <em>HOOPS</em><i>™</i></div><div class="hg-edition">OPEN GYM SERIES <b>◆</b> BARLETTA</div><div class="hg-blueprint">${floorLogo}</div></div><div class="hg-ruletitle"><span>01 / ROSTER</span><i></i><small>5 GIOCATORI</small></div><div class="hg-rtitle"><h2 id="hgTitle">SELECT YOUR BALLER</h2><small>Scegli chi portare sul parquet.</small></div><div id="hgCards" role="group" aria-label="Giocatori"></div><div id="hgProfile"></div><div class="hg-rosteropts"><small>A / B / C · Abbinamenti modificabili</small><button type="button" data-h="rotate">↻ Ruota i nomi</button><button type="button" data-h="swap">⇄ Scambia A/B</button><button type="button" data-h="resetNames">Ripristina nomi predefiniti</button><button type="button" data-filter-button data-h="filter">Filtro: Nessuno</button><button type="button" data-h="palette" aria-pressed="true" title="Alterna palette della PPU arcade e colori originali delle divise">Palette: NES</button></div><div class="hg-ruletitle"><span>02 / MODALITÀ</span><i></i></div><div id="hgModes" role="group" aria-label="Modalità di gioco"></div><p id="hgModeInfo"></p></div></div><div class="hg-launchbar"><span><i></i> PALESTRA PRONTA</span><button type="button" class="hg-primary" id="hgStart" data-h="start">SCENDI IN CAMPO <b>▶</b></button></div></section><section id="hgPlay" hidden><div class="hg-scorebar"><div class="hg-id"><img id="hgMug" width="96" height="96" alt=""/><div><small>P1 / IN CAMPO</small><b id="hgName"></b></div></div><div class="hg-scorebox"><div><small id="hgLeftLab">CASA</small><b id="hgLeft">00</b></div><div class="hg-gameclock"><small id="hgGameType"></small><b id="hgClock"></b></div><div><small id="hgRightLab">OSPITI</small><b id="hgRight">00</b></div></div><button type="button" class="hg-menu" data-h="pause" aria-label="Ⅱ PAUSA e comandi">Ⅱ <span>PAUSA</span></button></div><div id="hgCourt" tabindex="-1"><div id="hgLive"><i></i> <span></span></div><div id="hgPoss"></div><div id="hgHeat" hidden></div><div id="hgToast" role="status" hidden></div><div id="hgMeter"><div class="meter-head"><b>SHOT METER</b><span></span></div><div class="meter-track"><i></i><u></u><em></em><strong></strong></div></div><div id="hgSlam" hidden><img width="96" height="96" alt=""/><div><small>CASARDI / HIGHLIGHT</small><b>SLAM DUNK!</b><span></span></div></div></div><div class="hg-desk"><div class="hg-padline"><b>PLAYBOOK</b><span><kbd>WASD</kbd> muovi</span><span><kbd>SHIFT</kbd> sprint</span><span><kbd>Q E C Z</kbd> handles</span><span><kbd>F / R</kbd> passa / lob</span><span><kbd>B</kbd> blocco</span><span><kbd>SPAZIO</kbd> tieni e rilascia</span><button type="button" data-h="pause">Tutti i comandi ↗</button></div><div class="hg-touch"><div id="hgStick" role="group" aria-label="Stick di movimento, alternativa ai tasti WASD"><i></i></div><div class="hg-buttons"><button type="button" data-pad="q">Q · SX</button><button type="button" data-pad="e">E · DX</button><button type="button" data-pad="c">COMBO</button><button type="button" data-pad="z">STEP</button><button type="button" data-pad="f">PASSA</button><button type="button" data-pad="r">LOB</button><button type="button" data-pad="b" hidden>BLOCCO</button><button type="button" data-pad="sprint" aria-pressed="false">SPRINT</button><button type="button" data-pad="shot" class="hg-shoot">TIRO ↑</button></div></div><div class="hg-context"><span id="hgInstruction"></span><button type="button" data-h="style" id="hgStyle"></button></div><div class="hg-radar"><canvas id="hgRadar" width="144" height="78" aria-label="Radar del parquet: tu in verde, avversari in corallo, pallone in oro"></canvas><div><small>RADAR / CAMPO 01</small><b id="hgRadarLabel"></b><p>Tu in verde · Pallone in oro</p></div></div></div></section><div id="hgPanel" role="dialog" aria-modal="true" aria-labelledby="hgPanelTitle" hidden><div class="hg-panelcard"><small id="hgPanelTag"></small><h2 id="hgPanelTitle"></h2><div id="hgPanelBody"></div></div></div>`;
  document.body.append(root);
  root.setAttribute('aria-modal', 'true');
  focusLoop(root, () => (!panel.hidden ? panel : root));
  let renderer,
    exitLabel = 'ATRIO',
    opener,
    pauseOpener;
  const top = root.querySelector('.hg-top');
  function unlock() {
    play.inert = top.inert = false;
  }
  let nes = true;
  let phase = 'closed',
    mode = '1v1',
    selected = 'coach',
    names = loadNames(),
    match = null,
    court = null,
    raf = 0,
    last = 0,
    acc = 0,
    scale = 860,
    frameCount = 0,
    sumMs = 0,
    manual = false,
    scoreSig = '',
    lastMsg = '',
    lastMug = '',
    helpOpen = false,
    stickId = null,
    audioSeq = 0,
    stageParent = null,
    stageSibling = null,
    aria = '';
  const held = new Set(),
    stick = { x: 0, z: 0 };
  let touchSprint = false;
  const touch = navigator.maxTouchPoints > 0 || matchMedia('(pointer:coarse)').matches,
    reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  root.classList.toggle('hg-istouch', touch);
  const select = $('#hgSelect', root),
    play = $('#hgPlay', root),
    space = $('#hgCourt', root),
    panel = $('#hgPanel', root),
    buttons = $('.hg-buttons', root);
  const tracked = new TrackHUD(space),
    meterUI = {
      box: $('#hgMeter'),
      band: $('.meter-track em'),
      yellow: $('.meter-track u'),
      fill: $('.meter-track i'),
      pin: $('.meter-track strong'),
      label: $('.meter-head span'),
    };
  const n = (k) => names[k] || BALLERS[k].name;
  function showSound() {
    let e = $('[data-h="sound"]', root);
    e.textContent = 'AUDIO ' + sound.status;
    e.title =
      sound.status === 'BLOCCATO'
        ? 'Audio bloccato dal browser: premi per riprovare.'
        : 'Effetti sonori';
    e.setAttribute('aria-pressed', sound.on);
  }
  sound.subscribe(showSound);
  function roster() {
    const parent = $('#hgCards');
    parent.innerHTML = ids
      .map(
        (k, i) =>
          `<button type="button" class="hg-card ${selected === k ? 'picked' : ''}" data-baller="${k}" aria-pressed="${selected === k}" ><span class="hg-photo"><img src="${portraits[k]}" alt="" width="96" height="96"/><small>${i < 2 ? '#' + BALLERS[k].num : 'SLOT ' + k.toUpperCase()}</small><i>${selected === k ? 'P1' : '+'}</i></span><strong>${n(k)}</strong><span class="hg-role">${BALLERS[k].role}</span></button>`,
      )
      .join('');
    const cfg = BALLERS[selected];
    $('#hgProfile').innerHTML =
      `<div class="hg-bio"><small>SCOUTING REPORT / #${cfg.num}</small><b>${cfg.title}</b><p>${cfg.skill}</p></div><div class="hg-stats">${cfg.stats.map((num, i) => `<div><small>${STATS[i]}</small><span aria-hidden="true"><i style="width:${num * 10}%"></i></span><b>${num}</b></div>`).join('')}</div>`;
  }
  function modes() {
    $('#hgModes').innerHTML = Object.entries(MODES)
      .map(
        ([k, v]) =>
          `<button type="button" data-mode="${k}" aria-pressed="${mode === k}" class="${mode === k ? 'picked' : ''}">${v.label}</button>`,
      )
      .join('');
    $('#hgModeInfo').textContent = infoMode[mode];
  }
  function resetInput() {
    held.clear();
    stick.x = stick.z = 0;
    stickId = null;
    cancelShot();
    touchSprint = false;
    $('#hgStick i').style.transform = 'none';
    $('[data-pad="sprint"]').setAttribute('aria-pressed', false);
    if (match) {
      match.cancelCharge();
      Object.assign(match.input, { x: 0, z: 0, sprint: false });
    }
  }
  function cancel() {
    cancelAnimationFrame(raf);
    raf = 0;
    last = acc = 0;
  }
  function toSelect(emit = true) {
    unlock();
    if (emit) onRoute('/hoops');
    cancel();
    resetInput();
    phase = 'select';
    root.classList.remove('hg-projection');
    panel.hidden = true;
    play.hidden = true;
    select.hidden = false;
    roster();
    modes();
    showSound();
    $('.hg-scroll').scrollTop = 0;
    $('#hgStart').focus({ preventScroll: true });
  }
  function open(next, label = 'ATRIO') {
    exitLabel = label;
    root.querySelector('[data-h=exit] span').textContent = label;
    root.querySelector('[data-filter-button]').textContent = 'Filtro: ' + filterName();
    if (phase !== 'closed') {
      toSelect(false);
      if (MODES[next]) {
        mode = next;
        modes();
        start(false);
      }
      return;
    }
    opener = document.activeElement;
    renderer = getRenderer();
    stageParent = view.parentNode;
    stageSibling = view.nextSibling;
    aria = view.getAttribute('aria-label');
    root.showModal();
    document.body.classList.add('hg-open');
    shield(true);
    toSelect(false);
    if (MODES[next]) {
      mode = next;
      modes();
      start(false);
    }
  }
  function exit(emit = true) {
    cancel();
    resetInput();
    phase = 'closed';
    panel.hidden = true;
    root.close();
    document.body.classList.remove('hg-open');
    if (view.parentNode !== stageParent) stageParent.insertBefore(view, stageSibling);
    view.setAttribute('aria-label', aria);
    view.classList.remove('hg-backed');
    shield(false);
    unlock();
    if (emit) onExit(opener);
  }
  function resize() {
    if (court && !play.hidden && root.open) {
      court.resize(space.clientWidth, space.clientHeight, scale);
      if (match) court.draw(match, 0, reduced);
    }
  }
  const obs = new ResizeObserver(() => resize());
  obs.observe(space);
  function start(emit = true) {
    unlock();
    if (emit) onRoute('/hoops/' + mode);
    cancel();
    resetInput();
    match = new Match(mode, selected);
    if (renderer ? !(court instanceof CourtView) : !(court instanceof PaperCourt)) {
      space.querySelectorAll(':scope > .hg-broadcast').forEach((c) => c.remove());
      court = renderer ? new CourtView(renderer) : new PaperCourt(view);
    }
    court.roster(match, nes);
    phase = 'play';
    acc = last = 0;
    frameCount = sumMs = 0;
    scoreSig = lastMsg = lastMug = '';
    audioSeq = 0;
    buttons.classList.toggle('team', match.players.length >= 4);
    $('[data-pad="b"]').hidden = match.players.length < 4;
    scale = court.software ? 640 : 860;
    root.classList.toggle('hg-projection', !!court.software && !touch);
    select.hidden = true;
    panel.hidden = true;
    play.hidden = false;
    space.prepend(view);
    view.setAttribute(
      'aria-label',
      'Parquet 3D. WASD muove; spazio carica il tiro. Escape per pausa.',
    );
    space.focus({ preventScroll: true });
    resize();
    updateHUD();
    loop();
  }
  function loop() {
    if (phase === 'play' && !manual && !raf) raf = requestAnimationFrame(frame);
  }
  function readInput() {
    const has = (...k) => (k.some((x) => held.has(x)) ? 1 : 0);
    match.input.x = has('KeyD', 'ArrowRight') - has('KeyA', 'ArrowLeft') + stick.x;
    match.input.z = has('KeyS', 'ArrowDown') - has('KeyW', 'ArrowUp') + stick.z;
    match.input.sprint = !!(touchSprint || has('ShiftLeft', 'ShiftRight'));
  }
  function frame(t) {
    raf = 0;
    if (phase !== 'play' || manual) return;
    const dt = last ? Math.min((t - last) / 1000, 0.15) : 0;
    last = t;
    acc += dt;
    readInput();
    while (acc >= FIXED) {
      match.tick();
      acc -= FIXED;
    }
    court.draw(match, dt, reduced);
    updateHUD();
    if (dt > 0) {
      frameCount++;
      sumMs += dt * 1000;
      if (frameCount === 54) {
        if (sumMs / frameCount > 23 && !court.broadcast) {
          court.cacheScenery();
        } else if (
          sumMs / frameCount > (court.software ? 19 : 32) &&
          scale > (court.software ? 400 : 560)
        ) {
          scale = Math.max(court.software ? 400 : 560, scale - 140);
          resize();
        }
        frameCount = sumMs = 0;
      }
    }
    if (match.ended) finish();
    else loop();
  }
  function menu() {
    if (phase !== 'play') return;
    pauseOpener = document.activeElement;
    phase = 'pause';
    play.inert = top.inert = true;
    cancel();
    resetInput();
    panel.hidden = false;
    $('#hgPanelTag').textContent = 'TIMEOUT / PLAYBOOK';
    $('#hgPanelTitle').textContent = 'Gioco in pausa';
    $('#hgPanelBody').innerHTML =
      `<p>${MODES[mode].label} · ${n(match.you.key)} · ${match.score.join(' : ')}</p><div class="hg-panelbuttons"><button type="button" class="hg-primary" data-h="resume">RIPRENDI ▶</button><button type="button" data-h="roster">Cambia giocatore / modalità</button></div><details ${helpOpen ? 'open' : ''}><summary>Comandi e tecnica</summary>${keyGuide}</details><p class="hg-note">Uscire interrompe la partita, non cancella i timbri.</p><button type="button" data-h="exit">← ${exitLabel}</button>`;
    $('[data-h="resume"]').focus();
  }
  function resume() {
    if (phase !== 'pause') return;
    unlock();
    helpOpen = $('#hgPanelBody details')?.open;
    panel.hidden = true;
    $('#hgPanelBody').replaceChildren();
    phase = 'play';
    last = acc = 0;
    (pauseOpener?.isConnected && pauseOpener.getClientRects().length ? pauseOpener : view).focus({
      preventScroll: true,
    });
    loop();
  }
  function finish() {
    phase = 'result';
    play.inert = top.inert = true;
    cancel();
    resetInput();
    panel.hidden = false;
    $('#hgPanelTag').textContent = match.contest ? 'DUNK CONTEST / VERDETTO' : 'FISCHIO FINALE';
    $('#hgPanelTitle').textContent = match.contest
      ? `${match.jury.reduce((a, b) => a + b, 0)} / 150`
      : match.score[0] > match.score[1]
        ? 'Vittoria!'
        : 'Vince la CPU';
    $('#hgPanelBody').innerHTML =
      `<p>${match.contest ? match.jury.map((q, i) => `${STYLE_NAMES[match.styles[i]]}: ${q}/50`).join(' · ') : `Casa ${match.score[0]} — ${match.score[1]} Ospiti`}</p><p class="hg-note">Sul parquet: ${match.stats.made} canestri, ${match.stats.rebounds} rimbalzi e ${match.stats.dunks} schiacciate.</p><div class="hg-panelbuttons"><button type="button" class="hg-primary" data-h="start">RIVINCITA ▶</button><button type="button" data-h="roster">Torna al roster</button><button type="button" data-h="exit">← ${exitLabel}</button></div>`;
    $('[data-h="start"]', $('#hgPanelBody')).focus();
  }
  function updateHUD() {
    const s = match,
      p = s.you,
      b = s.ball,
      th = s.contest,
      pr = s.solo && !th,
      side = s.target(p),
      pos =
        b.owner < 0
          ? b.state === 'scored'
            ? pr
              ? 'CANESTRO'
              : 'RIMESSA'
            : b.state === 'loose'
              ? 'CERCA IL RIMBALZO'
              : b.state === 'pass'
                ? 'PASSAGGIO'
                : 'PALLA IN VOLO'
          : s.teamOn === 0
            ? 'ATTACCA ' + (side > 0 ? '→' : '←')
            : '← DIFENDI';
    const sig = [
      s.score,
      b.owner,
      s.stats.attempts,
      Math.ceil(s.shotClock),
      Math.ceil(s.time),
      s.jury.length,
      p.key,
      pos,
      s.style,
      s.fire[0],
      s.fire[1],
      s.sudden,
      s.dead > 0,
    ].join('/');
    if (sig !== scoreSig) {
      scoreSig = sig;
      $('#hgLeftLab').textContent = th ? 'GIURIA' : pr ? 'PUNTI' : 'CASA';
      $('#hgRightLab').textContent = th ? 'VOLO' : pr ? 'TIRI' : 'OSPITI';
      $('#hgLeft').textContent = String(
        th ? s.jury.reduce((a, b) => a + b, 0) : s.score[0],
      ).padStart(2, '0');
      $('#hgRight').textContent = th
        ? `${Math.min(3, s.jury.length + (s.dead ? 0 : 1))}/3`
        : String(pr ? s.stats.attempts : s.score[1]).padStart(2, '0');
      $('#hgGameType').textContent = pr ? 'FREESTYLE' : th ? 'CONTEST' : mode.toUpperCase();
      $('#hgClock').textContent = pr ? 'FREE' : th ? 'DUNK' : s.sudden ? 'OT' : clock(s.time);
      $('#hgRadarLabel').textContent =
        b.state === 'loose'
          ? 'Recupera il pallone'
          : p.has
            ? 'Palla a te'
            : b.state === 'shot'
              ? 'Segui il tiro'
              : s.teamOn
                ? 'In difesa'
                : 'Taglia in area';
      $('#hgPoss').textContent = s.solo ? pos : `${Math.ceil(s.shotClock)}s · ${pos}`;
      const heat = $('#hgHeat');
      heat.hidden = !s.fire.includes(true);
      heat.textContent = s.fire[0] ? '★ CASA · ON FIRE!' : '★ OSPITI · ON FIRE!';
      $('#hgLive span').textContent = th ? 'GIURIA LIVE' : 'CAMPO 01';
      $('#hgStyle').textContent = `X · ${STYLE_NAMES[s.style]} ↻`;
      $('#hgInstruction').textContent = th
        ? 'Prendi la rincorsa. Sprint + tiro nell’area.'
        : pr
          ? 'Freestyle · recupera la palla dopo un errore.'
          : `Prima squadra a 11 · attacchi a destra →`;
    }
    if (touch && innerWidth < 701 && innerHeight > innerWidth) {
      const ctx = $('#hgRadar').getContext('2d');
      ctx.fillStyle = '#224a50';
      ctx.fillRect(0, 0, 144, 78);
      ctx.strokeStyle = '#84a398';
      ctx.strokeRect(2.5, 2.5, 139, 73);
      ctx.strokeRect(2.5, 27.5, 26, 22);
      ctx.strokeRect(115.5, 27.5, 26, 22);
      ctx.fillStyle = '#84a398';
      ctx.fillRect(72, 3, 1, 72);
      for (const v of s.players) {
        ctx.fillStyle = v.id === s.control ? '#b0e6b6' : v.team ? '#ed8a6a' : '#76b9a5';
        ctx.fillRect(Math.round(72 + 4.9 * v.x) - 2, Math.round(39 + 4.8 * v.z) - 2, 4, 4);
      }
      ctx.fillStyle = '#ffc36c';
      ctx.fillRect(Math.round(72 + 4.9 * b.x), Math.round(39 + 4.8 * b.z), 3, 3);
    }
    if (lastMug !== p.key) {
      lastMug = p.key;
      $('#hgName').textContent = n(p.key);
      $('#hgMug').src = portraits[p.key] || coach;
    }
    const band = greenBand(p, s),
      [l, h] = band,
      { box: meter, band: em, fill, pin, label } = meterUI,
      charging = !!s.charge,
      val = charging ? chargeValue(s.charge.t) : 0;
    em.style.left = pct(l);
    em.style.width = pct(h - l);
    meterUI.yellow.style.left = pct(l - 0.06);
    meterUI.yellow.style.width = pct(h - l + 0.12);
    meter.classList.toggle('charging', charging);
    const feedback = s.lastRelease?.who === p.id && s.lastRelease.until > s.elapsed;
    const disabled = !p.has && !feedback;
    meter.hidden = th;
    meter.classList.toggle('unavailable', disabled);
    if (meter.getAttribute('aria-disabled') !== String(disabled))
      meter.setAttribute('aria-disabled', String(disabled));
    fill.style.width = pin.style.left = pct(val);
    const word = disabled
      ? s.teamOn === 0
        ? 'SMARCATI'
        : 'DIFENDI · SENZA PALLA'
      : charging
        ? val > h + 0.06
          ? 'TARDI'
          : val > h
            ? 'GIALLO'
            : val >= l
              ? 'VERDE!'
              : val >= l - 0.06
                ? 'GIALLO'
                : 'RILASCIA'
        : feedback
          ? s.lastRelease.quality.toUpperCase()
          : 'TIENI ' + (touch ? 'TIRO' : 'SPAZIO');
    if (label.textContent !== word) label.textContent = word;
    tracked.draw(s, court, band);
    for (const ev of s.fx)
      if (ev.seq > audioSeq) {
        sound.fx(ev.kind);
        audioSeq = ev.seq;
      }
    const key = `${s.msg.seq}/${s.msg.ttl > 0}`;
    if (key !== lastMsg) {
      lastMsg = key;
      const m = s.msg,
        on = m.ttl > 0,
        slam = m.kind === 'slam',
        toast = $('#hgToast');
      // Keep the centre clear when the play is already labelled in world space.
      toast.hidden =
        !on ||
        slam ||
        ['green', 'good', 'early', 'late', 'score', 'swish', 'break', 'steal', 'block'].includes(
          m.kind,
        );
      toast.textContent = m.s;
      toast.dataset.kind = m.kind;
      $('#hgSlam').hidden = !on || !slam;

      space.classList.toggle('slam', on && slam);
      if (on && slam) {
        const who = s.players[m.who];
        $('#hgSlam b').textContent = m.s;
        $('#hgSlam img').src = portraits[who.key] || coach;
        $('#hgSlam span').textContent =
          `${n(who.key)} / ${STYLE_NAMES[s.dunk?.style ?? s.style]}${th ? ' · ' + s.jury.at(-1) + '/50' : ''}`;
      }
    }
  }
  root.addEventListener('cancel', (e) => {
    e.preventDefault();
    if (phase === 'play') menu();
    else if (phase === 'pause') resume();
    else if (phase === 'result') toSelect();
    else exit();
  });
  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.baller) {
      selected = btn.dataset.baller;
      roster();
      $(`[data-baller="${selected}"]`).focus({ preventScroll: true });
      return;
    }
    if (btn.dataset.mode) {
      mode = btn.dataset.mode;
      modes();
      $(`[data-mode="${mode}"]`).focus({ preventScroll: true });
      return;
    }
    switch (btn.dataset.h) {
      case 'exit':
        exit();
        break;
      case 'filter':
        nextFilter();
        break;
      case 'resetNames':
        writeLocal('casardi.hoops.names', null);
        names = loadNames();
        roster();
        break;
      case 'palette':
        nes = !nes;
        btn.setAttribute('aria-pressed', nes);
        btn.textContent = 'Palette: ' + (nes ? 'NES' : 'Divise');
        break;
      case 'sound':
        toggleAudio();
        showSound();
        break;
      case 'rotate':
      case 'swap':
        names = rearrange(names, btn.dataset.h === 'swap');
        roster();
        break;
      case 'start':
        start();
        break;
      case 'resume':
        resume();
        break;
      case 'pause':
        menu();
        break;
      case 'roster':
        toSelect();
        break;
      case 'style':
        if (phase === 'play') {
          match.cycle();
          updateHUD();
          view.focus({ preventScroll: true });
        }
        break;
    }
  });
  function command(k) {
    readInput();
    if (['q', 'e', 'c', 'z'].includes(k)) match.handle(k);
    if (k === 'f' || k === 'r') match.pass(k === 'r');
    if (k === 'b') match.pick();
    if (k === 'x') match.cycle();
    if (k === 'shot') match.startShot();
    updateHUD();
  }
  const used = [
    'Space',
    'ShiftLeft',
    'ShiftRight',
    'KeyW',
    'KeyA',
    'KeyS',
    'KeyD',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
    'KeyQ',
    'KeyE',
    'KeyC',
    'KeyZ',
    'KeyF',
    'KeyR',
    'KeyX',
    'KeyB',
    'KeyP',
  ];
  window.addEventListener('keydown', (e) => {
    if (phase !== 'play' || e.ctrlKey || e.metaKey || e.altKey || !used.includes(e.code)) return;
    if (e.code === 'Space' && e.target.closest?.('button') && !e.target.closest('[data-pad]'))
      return;
    e.preventDefault();
    held.add(e.code);
    if (e.repeat) return;
    if (e.code === 'KeyP') {
      menu();
      return;
    }
    if (e.code === 'Space') command('shot');
    else if (/^Key[QECZFRXB]$/.test(e.code)) command(e.code.slice(3).toLowerCase());
  });
  window.addEventListener('keyup', (e) => {
    const had = held.delete(e.code);
    if (phase === 'play' && e.code === 'Space' && had) {
      e.preventDefault();
      match.release();
      updateHUD();
    }
  });
  const cancelShot = bindShots({
    view,
    space,
    button: $('[data-pad="shot"]'),
    touch,
    active: () => phase === 'play',
    game: () => match,
    input: readInput,
    hud: updateHUD,
  });
  buttons.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pad]');
    if (e.detail === 0 && b && phase === 'play') {
      if (b.dataset.pad === 'sprint') {
        touchSprint = !touchSprint;
        b.setAttribute('aria-pressed', touchSprint);
      } else if (b.dataset.pad === 'shot') {
        if (match.charge) match.release();
        else command('shot');
      } else command(b.dataset.pad);
    }
  });
  buttons.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('[data-pad]');
    if (!b || phase !== 'play' || b.dataset.pad === 'shot') return;
    e.preventDefault();
    if (b.dataset.pad === 'sprint') {
      touchSprint = !touchSprint;
      b.setAttribute('aria-pressed', touchSprint);
      readInput();
    } else command(b.dataset.pad);
  });
  const pad = $('#hgStick');
  function updateStick(e) {
    const r = pad.getBoundingClientRect(),
      m = r.width * 0.35,
      dx = (e.clientX - r.left - r.width / 2) / m,
      dz = (e.clientY - r.top - r.height / 2) / m,
      n = Math.max(1, Math.hypot(dx, dz));
    stick.x = dx / n;
    stick.z = dz / n;
    $('#hgStick i').style.transform = `translate(${stick.x * m}px,${stick.z * m}px)`;
    readInput();
  }
  pad.addEventListener('pointerdown', (e) => {
    if (phase !== 'play' || stickId !== null) return;
    e.preventDefault();
    stickId = e.pointerId;
    pad.setPointerCapture(stickId);
    updateStick(e);
  });
  pad.addEventListener('pointermove', (e) => {
    if (e.pointerId === stickId) updateStick(e);
  });
  for (const type of ['pointerup', 'lostpointercapture', 'pointercancel'])
    pad.addEventListener(type, (e) => {
      if (e.pointerId !== stickId) return;
      stickId = null;
      stick.x = stick.z = 0;
      $('#hgStick i').style.transform = 'none';
    });
  window.addEventListener('blur', () => {
    if (phase === 'play') menu();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && phase === 'play') menu();
  });
  return {
    open,
    exit,
    resize,
    get active() {
      return phase !== 'closed';
    },
    ...(import.meta.env.DEV
      ? {
          qa: {
            state: () => ({
              phase,
              mode,
              names,
              selected,
              motion: match ? { samples: library().count, hz: library().hz } : null,
              ...(match
                ? {
                    score: [...match.score],
                    stats: { ...match.stats },
                    players: match.players.map((p) => ({ ...p })),
                    ball: { ...match.ball },
                    control: match.control,
                    style: match.style,
                    jury: [...match.jury],
                    screen: match.screen,
                    streak: [...match.streak],
                    fire: [...match.fire],
                    fx: match.fx.slice(-12),
                    dunk: match.dunk ? { ...match.dunk } : null,
                    charge: match.charge,
                    msg: match.msg,
                    scale,
                    calls: court?.broadcast ? null : renderer?.info.render.calls,
                    rendererMode: court?.broadcast ? 'ortho-cache' : 'webgl',
                  }
                : {}),
            }),
            freeze(v = true) {
              manual = v;
              cancel();
              loop();
            },
            step(frames) {
              if (phase !== 'play') return;
              readInput();
              for (let i = 0; i < frames && !match.ended; i++) match.tick();
              court.draw(match, Math.min(0.1, frames * FIXED), reduced);
              updateHUD();
              if (match.ended) finish();
            },
          },
        }
      : {}),
  };
}
