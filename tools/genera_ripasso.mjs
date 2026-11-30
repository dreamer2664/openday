// Genera docs/ripasso.html — pagina HTML accessibile con le 12 sfide EIPASS.
// Legge EIPASS_CHALLENGES da src/narrative/eipassQuiz.js (nessuna duplicazione
// dei contenuti: i dati sono i stessi del gioco, §6 N1).
//
// Uso: node tools/genera_ripasso.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const QUIZ_PATH = path.join(ROOT, "src", "narrative", "eipassQuiz.js");
const OUT_PATH = path.join(ROOT, "docs", "ripasso.html");

const src = fs.readFileSync(QUIZ_PATH, "utf8");

// Estrae il testo dell'oggetto EIPASS_CHALLENGES e lo eval in Node per avere
// l'oggetto JS reale (i contenuti sono dati strutturati, non codice arbitrario).
const m = src.match(/export\s+const\s+EIPASS_CHALLENGES\s*=\s*(\{[\s\S]*\})\s*;?\s*$/);
if (!m) {
  console.error("Impossibile estrarre EIPASS_CHALLENGES da eipassQuiz.js");
  process.exit(1);
}
let CHALLENGES;
try {
  // eslint-disable-next-line no-eval
  CHALLENGES = eval("(" + m[1] + ")");
} catch (e) {
  console.error("Eval fallita:", e.message);
  process.exit(1);
}

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const simText = (sim) => {
  if (!sim) return "";
  if (sim.from || sim.subject || sim.attachment) {
    return [
      sim.from && `Mittente: <b>${esc(sim.from)}</b>`,
      sim.subject && `Oggetto: <b>${esc(sim.subject)}</b>`,
      sim.attachment && `Allegato: <b>${esc(sim.attachment)}</b>`,
    ]
      .filter(Boolean)
      .join(" · ");
  }
  if (sim.nodes) return `Componenti: ${sim.nodes.map((n) => `<b>${esc(n)}</b>`).join(" · ")}`;
  if (sim.alert) return `Avviso: <b>${esc(sim.alert)}</b>`;
  if (sim.table) return `Tabella: ${Object.entries(sim.table).map(([k, v]) => `${esc(k)}: <b>${esc(v)}</b>`).join(" · ")}`;
  return Object.entries(sim)
    .map(([k, v]) => `${esc(k)}: <b>${esc(v)}</b>`)
    .join(" · ");
};

const cards = Object.values(CHALLENGES)
  .map((q, i) => {
    const options = q.options
      .map((o, j) => {
        const cls = o.correct ? "opt-correct" : "opt-wrong";
        const tag = o.previewTag ? `<div class="preview">${esc(o.previewTag)}</div>` : "";
        return `<button type="button" class="${cls}" data-card="${esc(q.id)}" data-opt="${j}">
          <span class="opt-label">${esc(o.label)}</span>${tag}
        </button>`;
      })
      .join("");
    return `<article class="card" id="card-${esc(q.id)}">
      <div class="card-head">
        <span class="badge">${esc(q.badge)}</span>
        <span class="num">#${i + 1}</span>
      </div>
      <h2>${esc(q.title)}</h2>
      ${simText(q.simData) ? `<div class="sim">${simText(q.simData)}</div>` : ""}
      <p class="prompt">${esc(q.prompt)}</p>
      <div class="options">${options}</div>
      <div class="feedback" id="fb-${esc(q.id)}" hidden></div>
    </article>`;
  })
  .join("\n");

const html = `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ripasso EIPASS — Operazione EIPASS · Il Casardi in 8 Bit</title>
<meta name="description" content="Le 12 sfide EIPASS del gioco, consultabili come testo accessibile, copiabili e stampabili.">
<style>
  :root{
    --bg:#0b1020; --panel:#131d36; --panel2:#162038; --line:#263554;
    --gold:#ffd147; --cyan:#38bdf8; --green:#4ade80; --red:#ef4444;
    --text:#e2e8f0; --muted:#94a3b8;
  }
  *{box-sizing:border-box}
  body{
    margin:0; background:var(--bg); color:var(--text);
    font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
    line-height:1.5;
  }
  header{
    padding:22px 20px 14px; border-bottom:2px solid var(--line);
    background:linear-gradient(180deg,#0e1626,#0b1020);
  }
  header h1{margin:0 0 4px; color:var(--gold); font-size:20px; letter-spacing:.5px}
  header p{margin:0; color:var(--muted); font-size:14px; max-width:760px}
  .toolbar{margin-top:12px; display:flex; gap:10px; flex-wrap:wrap}
  .btn{
    background:var(--panel2); color:var(--gold); border:1px solid var(--line);
    border-radius:8px; padding:9px 16px; font-size:14px; cursor:pointer;
  }
  .btn:hover{border-color:var(--gold)}
  main{max-width:860px; margin:0 auto; padding:18px 16px 60px}
  .card{
    background:var(--panel); border:1px solid var(--line); border-radius:12px;
    padding:16px 18px; margin:16px 0;
  }
  .card-head{display:flex; justify-content:space-between; align-items:center; margin-bottom:8px}
  .badge{background:var(--panel2); color:var(--cyan); border:1px solid var(--line);
    border-radius:6px; padding:3px 8px; font-size:12px; font-weight:600}
  .num{color:var(--muted); font-size:13px}
  .card h2{margin:6px 0 10px; font-size:17px; color:#fff}
  .sim{background:var(--panel2); border:1px solid var(--line); border-radius:8px;
    padding:8px 10px; font-size:13px; margin-bottom:10px}
  .sim b{color:var(--gold)}
  .prompt{font-size:14px; margin:0 0 12px}
  .options{display:flex; flex-direction:column; gap:8px}
  .opt-correct,.opt-wrong{
    text-align:left; border-radius:8px; padding:10px 12px; cursor:pointer;
    border:1px solid var(--line); background:var(--panel2); color:var(--text);
    font-size:14px;
  }
  .opt-correct:hover,.opt-wrong:hover{border-color:var(--cyan)}
  .preview{display:block; margin-top:5px; font-size:12px; color:var(--muted)}
  .feedback{margin-top:10px; border-radius:8px; padding:10px 12px; font-size:14px; display:none}
  .feedback.right{background:rgba(74,222,128,.12); border:1px solid var(--green); color:#bbf7d0}
  .feedback.wrong{background:rgba(239,68,68,.12); border:1px solid var(--red); color:#fecaca}
  .feedback b{color:var(--gold)}
  footer{color:var(--muted); font-size:13px; padding:10px 20px 30px; text-align:center}
  @media print{
    header .toolbar{display:none}
    .opt-correct,.opt-wrong{cursor:default}
    .feedback{display:block !important}
    body{background:#fff; color:#000}
    .card,.badge,.sim{border-color:#999; background:#fff; color:#000}
    .card h2{color:#000}
  }
</style>
</head>
<body>
<header>
  <h1>Ripasso EIPASS — Il Casardi in 8 Bit</h1>
  <p>Le 12 postazioni EIPASS del gioco in formato testo: seleziona una risposta
     per vedere il feedback corretto. Contenuti identici a quelli del gioco,
     consultabili senza giocare. Adatti per un ripasso in classe.</p>
  <div class="toolbar">
    <button type="button" class="btn" id="btn-print">🖨 Stampa / Salva PDF</button>
    <button type="button" class="btn" id="btn-reset">↺ Ripristina tutte le risposte</button>
  </div>
</header>
<main id="cards">
${cards}
</main>
<footer>Operazione EIPASS · Il Casardi in 8 Bit — contenuti didattici del Liceo Casardi.</footer>
<script>
  const CHALLENGES = ${JSON.stringify(CHALLENGES)};
  function fbFor(id){ return document.getElementById("fb-"+id); }
  document.querySelectorAll(".opt-correct, .opt-wrong").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.card, idx = Number(btn.dataset.opt);
      const q = CHALLENGES[id];
      const fb = fbFor(id);
      if (fb.dataset.done) return;
      const opt = q.options[idx];
      fb.dataset.done = "1";
      fb.className = "feedback " + (opt.correct ? "right" : "wrong");
      fb.innerHTML = (opt.correct ? "<b>Corretto.</b> " : "<b>Sbagliato.</b> ") +
        esc(opt.correct ? (q.feedbackRight||"") : (q.feedbackWrong||""));
      fb.hidden = false;
      fb.scrollIntoView({behavior:"smooth", block:"nearest"});
      document.getElementById("announce").textContent =
        (opt.correct ? "Risposta corretta" : "Risposta errata") + " per " + q.title;
    });
  });
  function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  document.getElementById("btn-print").addEventListener("click", ()=>window.print());
  document.getElementById("btn-reset").addEventListener("click", ()=>{
    document.querySelectorAll(".feedback").forEach(f=>{f.hidden=true; f.dataset.done="";});
  });
  // announce per screen reader
  document.getElementById("announce").textContent = "Ripasso EIPASS caricato";
</script>
<div id="announce" role="status" aria-live="polite" class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)"></div>
</body>
</html>
`;

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, html, "utf8");
const n = Object.keys(CHALLENGES).length;
console.log(`ripasso.html generato: ${n} sfide -> ${OUT_PATH}`);
