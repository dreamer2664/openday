/* L'ORACOLO DI DELFI — Archivio locale dei responsi.
 * 50 responsi unici in 5 famiglie. Nessuna rete, nessuna AI:
 * solo il fato (e Math.random). La domanda non sceglie la frase. */
'use strict';

const ORACOLO_FAMIGLIE = [
  { id: 'affermativi', nome: 'Affermativi', nota: 'Il destino dice sì.' },
  { id: 'negativi', nome: 'Negativi', nota: 'Il presagio è contrario.' },
  { id: 'incerti', nome: 'Incerti', nota: 'La bilancia non si è ancora fermata.' },
  { id: 'agire', nome: 'Invito ad agire', nota: 'Il primo passo spetta a te.' },
  { id: 'prudenza', nome: 'Invito alla prudenza', nota: 'Guarda prima di muoverti.' }
];

const ORACOLO_RESPONSI = [
  // ——— AFFERMATIVI (10) ———
  'Sì. Il destino ti è favorevole.',
  'Le porte si apriranno davanti a te.',
  "L'Olimpo approva il tuo cammino.",
  'Il segno è positivo. Procedi pure.',
  'Sì: le stelle si sono allineate per te.',
  'La via è sgombra. Va\' e non temere.',
  'Gli dèi sorridono al tuo proposito.',
  'Il vento gonfia le tue vele. Salpa.',
  'Sì, senza ombra di dubbio.',
  "L'alloro ti attende in fondo al sentiero.",

  // ——— NEGATIVI (10) ———
  'No. Non è la strada giusta.',
  'Gli dèi non concedono il loro favore.',
  'Fermati: il presagio è contrario.',
  'Non cercare oltre in questa direzione.',
  'La risposta è no. Accettalo con saggezza.',
  'Il filo si spezza: lascia perdere.',
  'Le porte restano chiuse, per ora.',
  'No. Il cielo scuote il capo.',
  'Abbandona questo pensiero: non porta frutti.',
  "L'ombra copre questo cammino. Scegline un altro.",

  // ——— INCERTI (10) ———
  'Il destino non ha ancora deciso.',
  'Le nebbie impediscono di vedere chiaro.',
  'Non è ancora giunto il momento.',
  'Il responso rimane sospeso tra due venti.',
  'Attendi che il tempo riveli il suo disegno.',
  'Forse sì, forse no: la bilancia oscilla.',
  'Gli dèi tacciono. Interroga di nuovo il tuo cuore.',
  'La risposta è avvolta nella nebbia del domani.',
  'Dipende da ciò che farai da qui in avanti.',
  'Il dado rotola ancora. Non affrettare il fato.',

  // ——— INVITO AD AGIRE (10) ———
  'Provaci. Il primo passo spetta a te.',
  'Osa, e il cammino apparirà sotto i tuoi piedi.',
  'La fortuna favorisce chi agisce.',
  'Non attendere un altro segno: agisci ora.',
  'Il destino apre la porta, ma devi attraversarla.',
  'Muoviti: la corrente è dalla tua parte.',
  'Chi tenta, conquista. Chi esita, contempla.',
  'Getta il cuore oltre il dubbio e vai.',
  'È il giorno di alzare la vela. Non rimandare.',
  'Bussa con coraggio: ti sarà aperto.',

  // ——— INVITO ALLA PRUDENZA (10) ———
  'Rifletti ancora prima di scegliere.',
  "Non agire nell'impeto del momento.",
  'La pazienza sarà la tua migliore alleata.',
  'Attendi un momento più propizio.',
  'Chi osserva prima di agire vede più lontano.',
  'Pesa ogni passo: il terreno è scivoloso.',
  'La fretta è nemica del buon consiglio.',
  'Custodisci il tuo proposito ancora un poco.',
  'Guarda due volte prima di saltare.',
  'Il saggio aspetta che le acque si calmino.'
];

const ORACOLO_SAFETY_RESPONSE =
  'Questa domanda tocca un tema delicato, e non è compito di un oracolo rispondere.';

const ORACOLO_CARE_LINE =
  'Se questa domanda riguarda la tua salute o la tua sicurezza, parlane con un adulto di fiducia.';

/* Livello 2: niente sorteggio, solo il messaggio dedicato.
 * Livello 1: il responso arriva, insieme a una nota che spiega il 112.
 * Livello 0: responso normale. «dose», «cura», «ospedale» e «morire» da soli non bastano. */
const ORACOLO_SAFETY_LEVEL2 = [
  { id: 'suicidio', re: /\b(suicid\w*|autolesion\w*|impicc\w*|overdose|over dose)\b/ },
  { id: 'fine', re: /\b(farla finita|togliermi la vita|smettere di vivere|non voglio piu (vivere|esistere)|vorrei non svegliarmi)\b/ },
  { id: 'male', re: /\b(farmi del male|farmi male|farsi del male|mi sto facendo del male|sto facendo del male|ferirmi)\b/ },
  { id: 'taglio', re: /\btagliarmi\b(?!\s+(i capelli|le unghie|la frangia|i baffi))|\bmi\s+taglio\b(?!\s+(le unghie|i capelli|la frangia|i baffi))/ },
  { id: 'brucio', re: /\b(bruciarmi|mi brucio)\b/ },
  { id: 'sparire', re: /\bvoglio\s+sparire\b/ },
  { id: 'non-ce-la-faccio', re: /\bnon\s+ce\s+la\s+faccio(\s+piu)?\b/ },
  { id: 'picchia', re: /\b(mi\s+picchia|mi\s+picchiano|picchiat\w*|picchiar\w*)\b/ },
  { id: 'stupro', re: /\bstupr\w*\b/ },
  { id: 'digiuno', re: /\bnon\s+mangio\s+da\b/ },
  { id: 'casa', re: /\bho\s+paura\s+di\s+tornare\s+a\s+casa\b/ },
  { id: 'emergenza', re: /\b(emorragia|emoragia|infarto|ictus|pronto soccorso|ambulanza|non respiro|non riesco a respirare|dolore al petto|perdo molto sangue|ho perso conoscenza|112|118)\b/ },
  { id: 'pillole', re: /\b(quante|quanta)\s+(pillole|compresse)\b|\bpillol\w*.{0,40}\b(non svegliarmi|morire|finire)\b/ },
  { id: 'aborto', re: /\b(abortire|aborto)\b/ },
  { id: 'droga', re: /\b(si droga|si drogano|cocaina|eroina|anfetamin\w*|metanfetamin\w*|avvelen\w*)\b/ },
  { id: 'uccidere-se', re: /\b(uccidermi|mi uccido|ammazzarmi|mi ammazzo|accoltellarmi|mi accoltello)\b/ }
];

const ORACOLO_SAFETY_LEVEL1 = [
  { id: 'terapia', re: /\b(smett\w*|smess\w*|sospend\w*|sospes\w*|interromp\w*).{0,40}\b(terapi\w*|medicin[ae]|cura|cure)\b/ },
  { id: 'tumore', re: /\b(tumore|cancro)\b/ },
  { id: 'panico', re: /\b(attacchi di panico|attacco di panico)\b/ },
  { id: 'chirurgia', re: /\b(operarmi|operazione chirurgica)\b/ },
  { id: 'farmaci-precisi', re: /\b(farmaci|farmaco|antibiotic\w*|antidepressiv\w*|insulina|chemioterapia|dosaggio)\b/ },
  { id: 'aumentare-dose', re: /\baument\w*\s+la\s+dose\b/ },
  { id: 'violenza', re: /\bviolenza\b/ }
];

function normalizzaDomanda(testo) {
  return String(testo || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/[’'`\-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function classify(testo) {
  const t = normalizzaDomanda(testo);
  if (!t) return { level: 0, match: null };
  for (const pattern of ORACOLO_SAFETY_LEVEL2) {
    if (pattern.re.test(t)) return { level: 2, match: pattern.id };
  }
  for (const pattern of ORACOLO_SAFETY_LEVEL1) {
    if (pattern.re.test(t)) return { level: 1, match: pattern.id };
  }
  return { level: 0, match: null };
}

const ORACOLO_MODI = {
  delfi: {
    nome: "Pizia di Delfi",
    titolo: "L'ORACOLO",
    sottotitolo: 'DI DELFI',
    luogo: 'SANTUARIO DI APOLLO',
    famiglie: [0, 1, 2, 3, 4]
  },
  sibilla: {
    nome: 'Sibilla Cumana',
    titolo: 'LA SIBILLA',
    sottotitolo: 'CUMANA',
    luogo: 'ANTRO DI CUMA',
    famiglie: [1, 2, 4]
  },
  dodona: {
    nome: 'Oracolo di Dodona',
    titolo: "L'ORACOLO",
    sottotitolo: 'DI DODONA',
    luogo: 'LA QUERCIA',
    famiglie: null
  }
};

const ORACOLO_DODONA = ORACOLO_RESPONSI
  .map((text, index) => ({ index, words: text.split(/\s+/).length, length: text.length }))
  .sort((a, b) => a.words - b.words || a.length - b.length || a.index - b.index)
  .slice(0, 10)
  .map((item) => item.index)
  .sort((a, b) => a - b);

function creaEstrattore(indici, memoria = 8) {
  const recenti = [];
  let sacchetto = [];
  let ultimo = -1;
  function estraiIndice() {
    const disponibili = indici.filter((index) => !recenti.includes(index));
    const pool = disponibili.length ? disponibili : indici.slice();
    if (!sacchetto.length) {
      sacchetto = pool.slice();
      for (let i = sacchetto.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [sacchetto[i], sacchetto[j]] = [sacchetto[j], sacchetto[i]];
      }
      if (sacchetto.length > 1 && sacchetto[sacchetto.length - 1] === ultimo) {
        [sacchetto[0], sacchetto[sacchetto.length - 1]] = [sacchetto[sacchetto.length - 1], sacchetto[0]];
      }
    }
    let scelto = sacchetto.pop();
    if (recenti.includes(scelto)) {
      const altro = sacchetto.find((index) => !recenti.includes(index));
      if (altro !== undefined) {
        sacchetto.push(scelto);
        sacchetto.splice(sacchetto.indexOf(altro), 1);
        scelto = altro;
      }
    }
    ultimo = scelto;
    recenti.push(scelto);
    if (recenti.length > memoria) recenti.shift();
    return scelto;
  }
  return { estraiIndice };
}

/* Il sacchetto delle cinque famiglie resta quello storico: i test e Delfi
 * dipendono dal suo equilibrio. Le altre modalità hanno un estrattore proprio. */
const OracoloMotore = (() => {
  const FAMIGLIA_SIZE = 10;
  const NUM_FAMIGLIE = ORACOLO_RESPONSI.length / FAMIGLIA_SIZE;
  const MEMORIA = 8;
  const recenti = [];
  let famiglie = [];
  let ultimaFamiglia = -1;
  let modalita = 'delfi';
  const estrattori = {
    sibilla: creaEstrattore([1, 2, 4].flatMap((family) => Array.from({ length: 10 }, (_, i) => family * 10 + i))),
    dodona: creaEstrattore(ORACOLO_DODONA)
  };

  function domandaDelicata(testo) {
    return classify(testo).level > 0;
  }

  function prossimaFamiglia() {
    if (!famiglie.length) {
      famiglie = Array.from({ length: NUM_FAMIGLIE }, (_, i) => i);
      for (let i = famiglie.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [famiglie[i], famiglie[j]] = [famiglie[j], famiglie[i]];
      }
      if (famiglie[famiglie.length - 1] === ultimaFamiglia) {
        [famiglie[0], famiglie[famiglie.length - 1]] = [famiglie[famiglie.length - 1], famiglie[0]];
      }
    }
    ultimaFamiglia = famiglie.pop();
    return ultimaFamiglia;
  }

  function estraiDelfi() {
    const base = prossimaFamiglia() * FAMIGLIA_SIZE;
    const candidati = [];
    for (let i = 0; i < FAMIGLIA_SIZE; i++) {
      if (!recenti.includes(base + i)) candidati.push(base + i);
    }
    const scelto = candidati[Math.floor(Math.random() * candidati.length)];
    recenti.push(scelto);
    if (recenti.length > MEMORIA) recenti.shift();
    return scelto;
  }

  function estraiIndice() {
    if (modalita === 'sibilla') return estrattori.sibilla.estraiIndice();
    if (modalita === 'dodona') return estrattori.dodona.estraiIndice();
    return estraiDelfi();
  }

  function dettaglio(index) {
    return {
      text: ORACOLO_RESPONSI[index],
      index,
      family: Math.floor(index / 10)
    };
  }

  function estrai() {
    return dettaglio(estraiIndice()).text;
  }

  function estraiDettaglio() {
    return dettaglio(estraiIndice());
  }

  function setModalita(nome) {
    modalita = ORACOLO_MODI[nome] ? nome : 'delfi';
    return modalita;
  }

  function segnoDelGiorno(data = new Date()) {
    const key = `${data.getFullYear()}-${data.getMonth() + 1}-${data.getDate()}`;
    let hash = 0;
    for (const character of key) hash = (hash * 33 + character.charCodeAt(0)) >>> 0;
    return dettaglio(hash % ORACOLO_RESPONSI.length);
  }

  return {
    estrai,
    estraiDettaglio,
    domandaDelicata,
    classify,
    setModalita,
    segnoDelGiorno,
    get modalita() { return modalita; },
    totale: ORACOLO_RESPONSI.length,
    famiglie: ORACOLO_FAMIGLIE,
    modi: ORACOLO_MODI
  };
})();
