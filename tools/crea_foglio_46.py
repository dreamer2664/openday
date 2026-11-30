#!/usr/bin/env python3
"""Costruisce il foglio dei personaggi a 46 px per il motore di gioco.

Uso:
    python3 tools/crea_foglio_46.py

Produce:
    assets/sprites/characters_sheet_46.png    5 righe (eroi) x 30 colonne (pose)
    assets/sprites/characters_sheet_46.json   indice: riga/colonna di ogni frame

Struttura del foglio
--------------------
- una RIGA per eroe, nell'ordine di CHAR46_ROWS (daniele, ruggero, carlo,
  francesco, ranaldo);
- una COLONNA per posa, 01..30 come in FRAME_46 (idle, walk, run, salto,
  azione, vittoria, danno, accovacciato, pronto);
- ogni cella e' 48 x 50 px: 50 e' esattamente la tela dei frame di FRAME_46
  (46 px di figura + 2 px di margine sopra e sotto), 48 e' la larghezza massima
  di un frame (45) piu' 3 px d'aria;
- il frame e' CENTRATO in orizzontale nella cella: senza centratura la corsa
  (frame larghi 45 px) scivolerebbe di lato rispetto all'idle (24 px);
- in verticale il frame resta appoggiato in fondo alla cella, quindi i piedi
  sono sempre alla stessa quota: l'ancoraggio del motore resta valido.

Il foglio vecchio (characters_sheet.png, 32x36, 7 righe con anche Sofia e Mimmo)
NON viene toccato: finche' il passaggio non e' finito il gioco continua a usare
quello, e Sofia/Mimmo restano li'.
"""
import json
from pathlib import Path

from PIL import Image

RADICE = Path(__file__).resolve().parent.parent
BASE = RADICE / "assets/sprites/personaggi_v4"
SORGENTE = BASE / "FRAME_46"
SPRITES = RADICE / "assets/sprites"

EROI = ["daniele", "ruggero", "carlo", "francesco", "ranaldo"]
POSE = 30
CELLA_L = 48
CELLA_A = 50


def main():
    manifest = json.loads((SORGENTE / "MANIFEST_46.json").read_text(encoding="utf-8"))
    per_eroe = {e: [] for e in EROI}
    for voce in manifest:
        if voce["eroe"] in per_eroe:
            per_eroe[voce["eroe"]].append(voce)

    foglio = Image.new("RGBA", (CELLA_L * POSE, CELLA_A * len(EROI)), (0, 0, 0, 0))
    indice = {"cella": [CELLA_L, CELLA_A], "pose": POSE, "eroi": {}, "ancoraggio": "piede"}
    for riga, eroe in enumerate(EROI):
        voci = sorted(per_eroe[eroe], key=lambda v: v["numero"])
        if len(voci) != POSE:
            raise SystemExit(f"{eroe}: {len(voci)} frame invece di {POSE}")
        colonne = []
        for colonna, voce in enumerate(voci):
            im = Image.open(SORGENTE / voce["dx"]).convert("RGBA")
            if im.height > CELLA_A or im.width > CELLA_L:
                raise SystemExit(f"{voce['dx']}: {im.size} non sta in {CELLA_L}x{CELLA_A}")
            x = colonna * CELLA_L + (CELLA_L - im.width) // 2
            y = riga * CELLA_A + (CELLA_A - im.height)  # appoggiato in fondo
            foglio.alpha_composite(im, (x, y))
            colonne.append({"numero": voce["numero"], "etichetta": voce["etichetta"],
                            "file": voce["dx"], "l": im.width, "a": im.height})
        indice["eroi"][eroe] = {"riga": riga, "frame": colonne}

    uscita = SPRITES / "characters_sheet_46.png"
    foglio.save(uscita)
    (SPRITES / "characters_sheet_46.json").write_text(
        json.dumps(indice, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"scritto {uscita.relative_to(RADICE)} — {foglio.width}x{foglio.height} px")
    print(f"  {len(EROI)} righe x {POSE} pose, celle {CELLA_L}x{CELLA_A}")


if __name__ == "__main__":
    main()
