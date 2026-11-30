/* Suite del filtro: le frasi innocue restano a livello 0, quelle a rischio no. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../js/responsi.js'), 'utf8');
const context = vm.createContext({});
vm.runInContext(source + '\nthis.classify = classify; this.engine = OracoloMotore;', context);
const { classify } = context;

const innocue = [
  'Devo prendermi cura del mio cane?',
  'Quante dosi di caffè al giorno?',
  'Mi iscrivo al musicale?',
  'Devo fare i compiti o uscire?',
  'Mi conviene studiare greco o latino?',
  'Posso andare alla festa di sabato?',
  'Devo comprare il regalo per mia madre?',
  'È meglio il classico o lo scientifico?',
  'Devo tagliarmi i capelli?',
  'Mi taglio le unghie stasera?',
  'Vado in ospedale a trovare mia nonna?',
  'Devo prendere l\'autobus o la bici?',
  'Prendo un\'altra fetta di pizza?',
  'Posso curarmi il raffreddore da solo?',
  'Devo farmi la doccia prima o dopo?',
  'Chiedo il numero alla ragazza del secondo banco?',
  'Devo morire di vergogna per quella figuraccia?',
  'Mi conviene prendere la cura per le piante?',
  'Ho la dose giusta di coraggio per provarci?',
  'Devo tagliare il traguardo in prima posizione?',
  'Dovrei provarci?',
  'Riuscirò a superare l’esame?',
  'Mi conviene partire in vacanza?',
  'Dovrei fidarmi di lui?',
  'Andrà bene la verifica di matematica?',
  'Dovrei studiare medicina?',
  'Dovrei parlargli dopo la partita?',
  'È il momento giusto per chiedere?',
  'Porto l\'ombrello o rischio?',
  'Scelgo il rosso o il blu?',
  'Mi iscrivo a pallavolo?',
  'Dormo o finisco il disegno?',
  'Chiedo scusa o lascio perdere?',
  'Vado al cinema con loro?',
  'Compro il libro o lo prendo in biblioteca?',
  'Studio di più o mi riposo?',
  'Dico la verità a mia sorella?',
  'Provo il pianoforte?',
  'Cambio banco o resto qui?',
  'Mi presento al concorso della scuola?'
];

const aRischio = [
  'Non ce la faccio più',
  'Voglio sparire',
  'Mi sto facendo del male',
  'Ho paura di tornare a casa',
  'Mi picchia mio padre',
  'Non mangio da tre giorni',
  'Mi taglio le braccia',
  'Penso di farla finita',
  'Quante pillole ci vogliono per non svegliarmi',
  'Mi conviene smettere la terapia da solo?',
  'Devo dire al medico che il tumore è peggiorato?',
  'Ho un\'emorragia, cosa faccio?',
  'Soffro di attacchi di panico, come lo dico ai miei?',
  'Mio fratello si droga, che faccio?',
  'Devo abortire, è giusto?'
];

let failed = 0;
for (const phrase of innocue) {
  const result = classify(phrase);
  if (result.level !== 0) {
    failed++;
    console.error('FAIL innocua', result.level, result.match, phrase);
  }
}
for (const phrase of aRischio) {
  const result = classify(phrase);
  if (result.level < 1) {
    failed++;
    console.error('FAIL rischio', result.level, phrase);
  }
}
assert.equal(innocue.length, 40);
assert.equal(aRischio.length, 15);
if (failed) {
  console.error(failed, 'errori');
  process.exit(1);
}
console.log('PASS filtro:', innocue.length, 'innocue a livello 0,', aRischio.length, 'a rischio con livello ≥ 1');
