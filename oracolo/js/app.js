/* Un solo ciclo controllato: domanda → attesa → parlato → nuova domanda.
 * Nessun dato della domanda viene salvato, inviato o usato dal sorteggio. */
'use strict';

(() => {
  const byId = (id) => document.getElementById(id);
  const cabinet = byId('cabinet');
  const field = byId('domanda');
  const panel = byId('oraclePanel');
  const form = byId('stateAsk');
  const consultView = byId('stateConsult');
  const answerView = byId('stateAnswer');
  const consultButton = byId('btnConsult');
  const againButton = byId('btnAgain');
  const responseText = byId('responseText');
  const responseBox = byId('responseBox');
  const announcer = byId('announcer');
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const pizia = new PiziaSprite(byId('pythiaCanvas'), motionQuery.matches);
  const scene = new SantuarioScena({ stars: byId('stars'), landscape: byId('landscape'), fx: byId('fx'), reducedMotion: motionQuery.matches });
  const timers = new Set();
  const pairField = byId('domandaDue');
  let phase = 'ask';
  let currentQuestion = '';
  let utilityTimer = null;
  let busy = false;
  let sessionCount = 0;
  let pendingSpeech = [];
  let ticketPayload = null;
  let musicInvited = false;
  let limTimer = null;

  function later(callback, delay) {
    const timer = setTimeout(() => { timers.delete(timer); callback(); }, delay);
    timers.add(timer);
    return timer;
  }

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers.clear();
  }

  function setStatus(text) {
    byId('sceneStatus').textContent = text;
    byId('panelStatus').textContent = text;
  }

  function setPhase(next) {
    phase = next;
    cabinet.dataset.state = next;
    form.hidden = next !== 'ask';
    consultView.hidden = next !== 'consulting';
    answerView.hidden = !['speaking', 'answered', 'safety'].includes(next);
    const consulting = ['consulting', 'speaking'].includes(next);
    panel.setAttribute('aria-busy', String(consulting));
    form.setAttribute('aria-busy', String(consulting));
    if (consulting) field.setAttribute('aria-disabled', 'true');
    else field.removeAttribute('aria-disabled');
    OracoloAudio.setDucked(['consulting', 'speaking', 'safety'].includes(next));
  }

  function sessionLine() {
    const line = sessionCount === 0
      ? "In questa sessione l'oracolo non ha ancora parlato."
      : `In questa sessione l'oracolo ha parlato ${sessionCount} ${sessionCount === 1 ? 'volta' : 'volte'}.`;
    byId('sessionCount').textContent = line;
  }

  function clearWarning() {
    byId('emptyWarn').hidden = true;
    byId('keyboardHint').hidden = false;
    byId('questionWrap').classList.remove('invalid');
    field.removeAttribute('aria-invalid');
  }

  function updateField() {
    // maxlength fa già il lavoro; il taglio protegge anche da input programmatici.
    if (field.value.length > 140) field.value = field.value.slice(0, 140).replace(/[\uD800-\uDBFF]$/, '');
    if (pairField.value.length > 140) pairField.value = pairField.value.slice(0, 140).replace(/[\uD800-\uDBFF]$/, '');
    const atLimit = field.value.length >= 140;
    byId('charCount').textContent = atLimit ? 'Limite raggiunto: 140 caratteri' : `${field.value.length} / 140`;
    byId('charCount').classList.toggle('at-limit', atLimit);
    byId('limitWarn').hidden = !atLimit;
    field.style.height = '48px';
    field.style.height = `${Math.min(112, Math.max(48, field.scrollHeight))}px`;
    if (field.value.trim()) clearWarning();
  }

  function focusSceneOnMobile() {
    if (window.innerWidth > 640) return;
    field.blur();
    // Lascia prima chiudere la tastiera virtuale: Pizia e tavoletta tornano nella scena.
    later(() => {
      const top = byId('santuario').getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: Math.max(0, top - 10), behavior: motionQuery.matches ? 'instant' : 'smooth' });
    }, 140);
  }

  function showAgain() {
    againButton.hidden = false;
    againButton.disabled = false;
    field.disabled = false;
    consultButton.disabled = false;
    byId('btnSkip').hidden = true;
  }

  function finishSpeech(text) {
    responseText.textContent = text;
    byId('caret').hidden = true;
    pizia.setState('idle');
    scene.setMode('idle');
    setPhase('answered');
    byId('pythiaCaption').textContent = 'Il destino ha lasciato un segno';
    setStatus('IL RESPONSO È STATO RIVELATO');
    showAgain();
    byId('btnTicket').hidden = !ticketPayload;
    announcer.textContent = `Il responso: ${text}`;
    if (pendingSpeech.some((item) => item.level >= 1)) {
      later(() => { announcer.textContent = 'La risposta contiene una nota di sicurezza.'; }, 700);
    }
    againButton.focus({ preventScroll: true });
  }

  function reveal(items) {
    pendingSpeech = items;
    const first = items[0];
    const second = items[1];
    setPhase('speaking');
    byId('pythiaCaption').textContent = 'Ascolta il suo responso';
    setStatus('LA PIZIA STA PARLANDO');
    byId('btnSkip').hidden = motionQuery.matches;
    responseText.textContent = first.text;
    byId('caret').hidden = false;
    responseBox.style.minHeight = `${responseBox.getBoundingClientRect().height}px`;
    responseText.textContent = '';
    const secondBox = byId('responseBoxB');
    const secondWrap = byId('questionEchoBWrap');
    if (second) {
      secondWrap.hidden = false;
      byId('questionEchoB').textContent = second.question;
      secondBox.hidden = false;
      byId('responseTextB').textContent = second.level === 2 ? second.text : '';
    } else {
      secondWrap.hidden = true;
      secondBox.hidden = true;
      byId('responseTextB').textContent = '';
    }
    pizia.setState('speaking');
    scene.setMode('speaking');
    OracoloAudio.play('reveal');
    if (first.family >= 0) OracoloAudio.play(`family${first.family}`);
    const spoken = first.level === 2 ? first.text : first.text;
    if (motionQuery.matches || first.level === 2) {
      finishSpeech(spoken);
      if (second && second.level < 2) byId('responseTextB').textContent = second.text;
      return;
    }
    const letters = Array.from(spoken);
    const mouths = [1, 2, 1, 0, 2, 1];
    let position = 0;

    function typeLetter() {
      if (phase !== 'speaking') return;
      if (motionQuery.matches || position >= letters.length) {
        if (second && second.level < 2) byId('responseTextB').textContent = second.text;
        finishSpeech(spoken);
        return;
      }
      const character = letters[position++];
      responseText.textContent = letters.slice(0, position).join('');
      const isLetter = /[a-zà-ÿ0-9]/i.test(character);
      pizia.setMouth(isLetter ? mouths[position % mouths.length] : 0);
      const delay = /[.!?;:]/.test(character) ? 125 : character === ',' ? 85 : character === ' ' ? 24 : 37;
      later(typeLetter, delay);
    }
    typeLetter();
  }

  function applySafetyNote(level) {
    const note = byId('safetyNote');
    note.hidden = level < 1;
    responseBox.setAttribute('aria-describedby', level >= 1 ? 'careLine safetyNote' : 'careLine');
  }

  function showSafety(items) {
    pendingSpeech = items;
    setPhase('safety');
    pizia.setState('idle');
    scene.setMode('idle');
    byId('answerLabel').textContent = 'UNA NOTA IMPORTANTE';
    responseText.textContent = ORACOLO_SAFETY_RESPONSE;
    byId('caret').hidden = true;
    applySafetyNote(2);
    byId('answerFootnote').hidden = true;
    byId('btnTicket').hidden = true;
    byId('pythiaCaption').textContent = 'Qui, la saggezza è chiedere aiuto';
    setStatus('LE PERSONE, PRIMA DEI PRESAGI');
    showAgain();
    announcer.textContent = ORACOLO_SAFETY_RESPONSE;
    later(() => { announcer.textContent = `Nota di sicurezza. ${byId('safetyNote').textContent}`; }, 700);
    againButton.focus({ preventScroll: true });
  }

  function prepareItem(question) {
    const level = OracoloMotore.classify(question).level;
    if (level === 2) return { question, level, text: ORACOLO_SAFETY_RESPONSE, family: -1 };
    const drawn = OracoloMotore.estraiDettaglio();
    return { question, level, text: drawn.text, family: drawn.family, index: drawn.index };
  }

  function consult(event) {
    event.preventDefault();
    if (phase !== 'ask' || busy) return;
    busy = true;
    updateField();
    currentQuestion = field.value.trim().replace(/\s+/g, ' ');
    const second = byId('btnPair').getAttribute('aria-pressed') === 'true'
      ? pairField.value.trim().replace(/\s+/g, ' ') : '';
    if (!currentQuestion) {
      busy = false;
      byId('emptyWarn').hidden = false;
      byId('keyboardHint').hidden = true;
      byId('questionWrap').classList.add('invalid');
      field.setAttribute('aria-invalid', 'true');
      OracoloAudio.play('empty');
      field.focus({ preventScroll: true });
      return;
    }
    clearWarning();
    consultButton.disabled = true;
    field.disabled = true;
    field.setAttribute('aria-disabled', 'true');
    panel.style.minHeight = `${panel.getBoundingClientRect().height}px`;
    panel.style.setProperty('--state-height', `${form.getBoundingClientRect().height}px`);
    const items = [prepareItem(currentQuestion)];
    if (second) items.push(prepareItem(second));
    byId('questionEcho').textContent = currentQuestion;
    byId('questionEcho2').textContent = second ? `${currentQuestion} · ${second}` : currentQuestion;
    ticketPayload = items.some((item) => item.level === 2) ? null : { items };
    byId('btnTicket').hidden = !ticketPayload;
    applySafetyNote(Math.max(...items.map((item) => item.level)));
    byId('answerFootnote').hidden = items.some((item) => item.level === 2);
    focusSceneOnMobile();
    sessionCount += 1;
    sessionLine();
    pokeLim();
    if (items.every((item) => item.level === 2)) { showSafety(items); return; }
    setPhase('consulting');
    pizia.setState('waiting');
    scene.setMode('consulting');
    byId('pythiaCaption').textContent = 'In ascolto degli dèi';
    setStatus('CONSULTAZIONE IN CORSO');
    announcer.textContent = 'La Pizia si concentra. Il responso sta arrivando.';
    consultView.focus({ preventScroll: true });
    OracoloAudio.play('consult');
    later(() => reveal(items), motionQuery.matches ? 180 : 1350);
  }

  function reset() {
    if (!['answered', 'safety'].includes(phase)) return;
    clearTimers();
    busy = false;
    currentQuestion = '';
    pendingSpeech = [];
    ticketPayload = null;
    responseText.textContent = '';
    responseBox.style.minHeight = '';
    byId('questionEcho').textContent = '';
    byId('questionEcho2').textContent = '';
    byId('answerLabel').textContent = "L'ORACOLO HA PARLATO";
    byId('answerFootnote').hidden = false;
    byId('safetyNote').hidden = true;
    byId('caret').hidden = true;
    againButton.hidden = true;
    againButton.disabled = true;
    field.disabled = false;
    field.value = '';
    consultButton.disabled = false;
    panel.style.minHeight = '';
    panel.style.removeProperty('--state-height');
    clearWarning();
    setPhase('ask');
    updateField();
    pizia.setState('idle');
    scene.setMode('idle');
    byId('pythiaCaption').textContent = 'Custode dei responsi';
    setStatus('IN ATTESA DI UNA DOMANDA');
    byId('btnTicket').hidden = true;
    byId('questionEchoBWrap').hidden = true;
    byId('responseBoxB').hidden = true;
    applySafetyNote(0);
    announcer.textContent = 'Puoi porre una nuova domanda.';
    OracoloAudio.play('reset');
    field.focus({ preventScroll: true });
    if (window.innerWidth <= 640) field.scrollIntoView({ block: 'center', behavior: motionQuery.matches ? 'instant' : 'smooth' });
  }

  function skipSpeech() {
    if (phase !== 'speaking') return;
    clearTimers();
    const first = pendingSpeech[0];
    const second = pendingSpeech[1];
    if (second && second.level < 2) byId('responseTextB').textContent = second.text;
    finishSpeech(first ? first.text : responseText.textContent);
  }

  function openBook() {
    const body = byId('libroBody');
    body.replaceChildren();
    OracoloMotore.famiglie.forEach((family, index) => {
      const section = document.createElement('section');
      section.className = 'family-block';
      const title = document.createElement('h3');
      title.textContent = family.nome;
      const note = document.createElement('p');
      note.className = 'family-note';
      note.textContent = family.nota;
      const list = document.createElement('ol');
      ORACOLO_RESPONSI.slice(index * 10, index * 10 + 10).forEach((text) => {
        const item = document.createElement('li');
        item.textContent = text;
        list.append(item);
      });
      section.append(title, note, list);
      body.append(section);
    });
    byId('libroDialog').showModal();
  }

  function downloadTicket() {
    if (!ticketPayload) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#101925';
    ctx.fillRect(0, 0, 1080, 1080);
    ctx.strokeStyle = '#e8c17b';
    ctx.lineWidth = 10;
    ctx.strokeRect(48, 48, 984, 984);
    ctx.fillStyle = '#e8c17b';
    ctx.font = '34px VT323, monospace';
    ctx.fillText("L'ORACOLO DI DELFI", 88, 140);
    ctx.font = '24px VT323, monospace';
    ctx.fillText(new Date().toLocaleDateString('it-IT'), 88, 184);
    ctx.fillStyle = '#f3e7cb';
    ctx.font = '46px Georgia, serif';
    const blocks = [];
    ticketPayload.items.forEach((item) => {
      blocks.push(`«${item.question.slice(0, 90)}»`);
      let line = '';
      item.text.split(/\s+/).forEach((word) => {
        const next = line ? `${line} ${word}` : word;
        if (ctx.measureText(next).width > 860) { blocks.push(line); line = word; }
        else line = next;
      });
      if (line) blocks.push(line);
      blocks.push('');
    });
    let y = 280;
    blocks.forEach((line) => { ctx.fillText(line, 88, y); y += 62; });
    ctx.fillStyle = '#e8c17b';
    ctx.font = '24px VT323, monospace';
    ctx.fillText('Un gioco. Il futuro non è scritto.', 88, 980);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'segno-delfi.png';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  function pokeLim() {
    clearTimeout(limTimer);
    if (!document.body.classList.contains('lim-mode')) return;
    limTimer = setTimeout(() => {
      if (phase === 'ask') return;
      if (!['answered', 'safety'].includes(phase)) phase = 'answered';
      reset();
    }, 60000);
  }

  function notice(message) {
    clearTimeout(utilityTimer);
    byId('utilityNotice').textContent = message;
    byId('utilityNotice').hidden = false;
    utilityTimer = setTimeout(() => { byId('utilityNotice').hidden = true; }, 4500);
  }

  form.addEventListener('submit', consult);
  document.querySelector('.skip-link').addEventListener('click', (event) => {
    if (!field.disabled) return;
    event.preventDefault();
    const target = !againButton.hidden ? againButton : !consultView.hidden ? consultView : byId('santuario');
    if (target.id === 'santuario') target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start', behavior: motionQuery.matches ? 'instant' : 'smooth' });
  });
  field.addEventListener('input', updateField);
  field.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
      event.preventDefault();
      if (phase === 'ask') form.requestSubmit();
    }
  });
  againButton.addEventListener('click', reset);
  byId('btnSkip').addEventListener('click', skipSpeech);
  responseBox.addEventListener('click', skipSpeech);
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      field.value = chip.dataset.fill;
      updateField();
      field.focus({ preventScroll: true });
    });
  });
  byId('btnPair').addEventListener('click', () => {
    const button = byId('btnPair');
    const on = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(on));
    byId('pairField').hidden = !on;
    if (!on) pairField.value = '';
  });
  byId('btnLibro').addEventListener('click', openBook);
  byId('btnGiorno').addEventListener('click', () => {
    byId('giornoTesto').textContent = OracoloMotore.segnoDelGiorno().text;
    byId('giornoDialog').showModal();
  });
  byId('btnCome').addEventListener('click', () => {
    const details = byId('comeFunziona');
    details.open = !details.open;
    byId('btnCome').setAttribute('aria-expanded', String(details.open));
  });
  byId('btnTicket').addEventListener('click', downloadTicket);
  document.querySelectorAll('input[name="modo"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      const mode = OracoloMotore.setModalita(input.value);
      const info = OracoloMotore.modi[mode];
      cabinet.dataset.mode = mode;
      byId('modeTitle').textContent = info.titolo;
      byId('modeTitleBig').textContent = info.sottotitolo;
      byId('modePlace').textContent = info.luogo;
    });
  });
  pairField.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      if (phase === 'ask') form.requestSubmit();
    }
  });

  byId('btnSound').addEventListener('click', async () => {
    const button = byId('btnSound');
    const desired = !OracoloAudio.enabled;
    button.disabled = true;
    const enabled = await OracoloAudio.setEnabled(desired);
    button.disabled = false;
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', enabled ? 'SUONI ON — disattiva gli effetti sonori' : 'SUONI OFF — attiva gli effetti sonori');
    byId('soundState').textContent = enabled ? 'ON' : 'OFF';
    if (enabled) OracoloAudio.play('enable');
    else if (desired) notice("L'audio non è disponibile in questo browser. Puoi continuare senza suoni.");
  });

  byId('btnMusic').addEventListener('click', async () => {
    const button = byId('btnMusic');
    const desired = !OracoloAudio.musicEnabled;
    button.disabled = true;
    const enabled = await OracoloAudio.setMusicEnabled(desired);
    button.disabled = false;
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', enabled ? 'MUSICA ON — disattiva la musica' : 'MUSICA OFF — attiva la musica');
    byId('musicState').textContent = enabled ? 'ON' : 'OFF';
    cabinet.dataset.music = enabled ? 'on' : 'off';
    if (desired && !enabled) notice('La musica non è disponibile in questo browser. Il gioco funziona anche in silenzio.');
  });

  const volumeRange = byId('volumeRange');
  volumeRange.addEventListener('input', () => {
    const volume = OracoloAudio.setVolume(Number(volumeRange.value) / 100);
    byId('volumeValue').textContent = `${Math.round(volume * 100)}%`;
  });
  volumeRange.addEventListener('change', () => OracoloAudio.play('blip'));
  const audioSettings = byId('audioSettings');
  document.addEventListener('pointerdown', (event) => {
    if (audioSettings.open && !audioSettings.contains(event.target)) audioSettings.open = false;
  });
  audioSettings.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      audioSettings.open = false;
      audioSettings.querySelector('summary').focus({preventScroll: true});
    }
  });

  const fullscreenButton = byId('btnFullscreen');
  if (!document.fullscreenEnabled || !document.documentElement.requestFullscreen) fullscreenButton.hidden = true;
  fullscreenButton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (_) {
      notice('Il browser non consente lo schermo intero. Puoi usare i suoi controlli di visualizzazione.');
    }
  });
  document.addEventListener('fullscreenchange', () => {
    fullscreenButton.setAttribute('aria-label', document.fullscreenElement ? 'Esci da schermo intero' : 'Attiva schermo intero');
    fullscreenButton.setAttribute('title', document.fullscreenElement ? 'Esci da schermo intero' : 'Schermo intero');
    if (!document.fullscreenElement) {
      document.body.classList.remove('lim-mode');
      byId('btnLim').setAttribute('aria-pressed', 'false');
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.fullscreenElement && !event.target.closest('details')) {
      document.exitFullscreen().catch(() => {});
    }
    pokeLim();
  });
  byId('btnContrast').addEventListener('click', () => {
    const on = document.documentElement.dataset.contrast !== 'high';
    if (on) document.documentElement.dataset.contrast = 'high';
    else delete document.documentElement.dataset.contrast;
    byId('btnContrast').setAttribute('aria-pressed', String(on));
    byId('btnContrast').setAttribute('aria-label', on ? 'Disattiva alto contrasto e testo grande' : 'Attiva alto contrasto e testo grande');
  });
  byId('btnLim').addEventListener('click', async () => {
    const on = !document.body.classList.contains('lim-mode');
    document.body.classList.toggle('lim-mode', on);
    byId('btnLim').setAttribute('aria-pressed', String(on));
    if (on && !document.fullscreenElement && document.documentElement.requestFullscreen) {
      try { await document.documentElement.requestFullscreen(); } catch (_) { notice('Schermo intero non disponibile. La modalità LIM resta attiva nella pagina.'); }
    }
    pokeLim();
  });
  document.addEventListener('pointerdown', (event) => {
    pokeLim();
    if (musicInvited || OracoloAudio.musicEnabled || event.target.closest('#btnMusic, #btnConsult, button')) return;
    musicInvited = true;
    later(() => notice('Musica originale disponibile: Vento sul Parnaso. Attivala con MUSICA.'), 600);
  });
  motionQuery.addEventListener('change', (event) => {
    pizia.reducedMotion = event.matches;
    scene.reducedMotion = event.matches;
    if (event.matches) scene.setMode('idle');
  });

  updateField();
  byId('caret').hidden = true;
  againButton.disabled = true;

  // file:// funziona senza server; la cache per il ricaricamento offline richiede
  // invece localhost o HTTPS, come previsto dal browser per i service worker.
  if ('serviceWorker' in navigator && ['https:', 'http:'].includes(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
        byId('offlineStatus').textContent = 'PRONTO ANCHE OFFLINE';
      }).catch(() => {
        byId('offlineStatus').textContent = '100% LOCALE';
      });
    });
  }
})();
