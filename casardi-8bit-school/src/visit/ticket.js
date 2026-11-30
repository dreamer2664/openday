import qrcode from 'qrcode-generator';
import { readLocal, writeLocal } from './state.js';
import { download, png } from './prints.js';
export function publicBase(value) {
  try {
    const u = new URL(value);
    if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password) return '';
    u.search = '';
    u.hash = '';
    return u.href;
  } catch {
    return '';
  }
}
export function ticket(dialog) {
  dialog(
    'BIGLIETTO / QR',
    'Porta con te',
    `<p>Inquadra il codice per aprire la visita su un altro dispositivo. Il QR non contiene nome, timbri o diario.</p><label class="field">Indirizzo web della cartuccia<input id="ticketURL" type="url" maxlength="420" placeholder="https://…/index.html" autocomplete="off"></label><p id="qrMessage" role="status"></p><div id="qrBox"></div><div class="dialogActions"><button type="button" id="qrMake" class="solidBtn">Genera QR</button><button type="button" id="qrSave" class="lightBtn" hidden>Salva biglietto PNG</button></div>`,
  );
  const $ = (id) => document.getElementById(id),
    input = $('ticketURL'),
    msg = $('qrMessage');
  const online = publicBase(location.href);
  const local = online && /^(localhost|127\.|\[::1\])/.test(new URL(online).hostname);
  input.value =
    publicBase(readLocal('casardi.share.url', '')) ||
    (!local && online) ||
    publicBase(document.querySelector('link[rel=canonical]')?.href);
  let cv;
  const render = () => {
    const u = publicBase(input.value);
    $('qrBox').replaceChildren();
    $('qrSave').hidden = true;
    if (!u) {
      msg.textContent =
        'Da file o da chiosco: inserisci l’indirizzo pubblico della versione ospitata. Un file locale non è raggiungibile da un telefono.';
      return;
    }
    const url = u + '#/visita';
    try {
      const q = qrcode(0, 'M');
      q.addData(url, 'Byte');
      q.make();
      const n = q.getModuleCount(),
        k = 8;
      cv = document.createElement('canvas');
      cv.width = cv.height = (n + 8) * k;
      cv.setAttribute('role', 'img');
      cv.setAttribute('aria-label', 'QR per aprire la visita');
      const c = cv.getContext('2d');
      c.fillStyle = '#fff';
      c.fillRect(0, 0, cv.width, cv.height);
      c.fillStyle = '#171923';
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) if (q.isDark(y, x)) c.fillRect((x + 4) * k, (y + 4) * k, k, k);
      const a = document.createElement('a');
      a.href = url;
      a.textContent = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      $('qrBox').append(cv, a);
      msg.textContent = 'Destinazione del biglietto:';
      $('qrSave').hidden = false;
      writeLocal('casardi.share.url', u);
    } catch {
      msg.textContent = 'Indirizzo troppo lungo per questo biglietto.';
    }
  };
  $('qrMake').onclick = render;
  $('qrSave').onclick = async () => download(await png(cv), 'BIGLIETTO-CASARDI.png');
  input.oninput = () => {
    $('qrBox').replaceChildren();
    $('qrSave').hidden = true;
    msg.textContent = 'Premi Genera QR per aggiornare.';
  };
  render();
}
