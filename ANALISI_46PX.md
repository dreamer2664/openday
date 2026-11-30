# ANALISI DEL CODICE — passaggio degli sprite da 32×36 a 46 px
### Operazione EIPASS — Il Casardi in 8 Bit · v3.2.0 (`ff266c5`)

Documento di lavoro: elenca **tutti** i punti da toccare per portare i personaggi
dalla misura del motore attuale (32×36) ai nuovi sprite alti **46 px**, con i
valori esatti, le trappole e l'ordine di intervento consigliato.

---

## 1. Come sono fatti oggi gli sprite nel motore

| Cosa | Valore attuale | Dove |
|---|---|---|
| frame personaggio | **32 × 36** | `CHAR_SPRITE_W` / `CHAR_SPRITE_H` in `src/config/constants.js:7-8` |
| foglio personaggi | **416 × 252** = 13 pose × 32, 7 righe × 36 | `assets/sprites/characters_sheet.png` |
| ritratti | **64 × 64**, griglia 6 espressioni × 8 righe (384×512) | `assets/sprites/portraits_sheet.png` |
| ordine righe foglio | `ranaldo 0 · carlo 1 · francesco 2 · ruggero 3 · daniele 4 · sofia 5 · mimmo 6` | `CHARACTERS[*].row` in `constants.js`, generato da `tools/generate_assets.py:1313` |
| ordine righe ritratti | `ranaldo 0 · carlo 1 · francesco 2 · ruggero 3 · daniele 4 · sofista 5 · sofia 6 · mimmo 7` | `PORTRAIT_ROWS` in `src/ui/hudAndMenus.js:30-39` |
| hitbox del giocatore | **15 × 27** (indipendente dallo sprite) | `src/engine/world.js:50-51` |

**Le pose delle 13 colonne usate dal codice** (`renderer.js:1496-1502`):

```
0-3   idle (floor(tick/14) % 4)
4-7   camminata (4 + floor(walkTimer) % 4)
8     salto in ascesa · 9 caduta
10    azione ([X])
11    vittoria
12    danno / invulnerabilità
```

Il foglio nuovo (`personaggi_v4`) ha invece **30 frame per eroe**, in file
separati, con questa numerazione (`FRAME_46/MANIFEST_46.json`):

```
01-04 idle · 05-12 walk (8) · 13-18 run (6) · 19-22 salto (4: carica/ascesa/vertice/caduta)
23-24 azione [X] · 25-26 vittoria · 27-28 danno · 29 accovacciato · 30 pronto
```

> **Conseguenza importante:** non basta cambiare la costante. Il foglio nuovo ha
> **un frame per file** e **un'altra numerazione**, quindi il codice che indicizza
> per colonna (`pose * 32`) va riscritto in "scegli il file che corrisponde alla
> posa" (§3). Non è un semplice cambio di numero.

---

## 2. La catena di caricamento

```
src/assets/embeddedSprites.js     (7 righe, data-URI base64 dei 4 PNG)
        ↓  EMBEDDED_SPRITES.characters / .portraits / .tileset / .enemiesProps
src/main.js  loadSpriteSheets()  (~righe 411-428: new Image() + data URI)
        ↓  this.sprites = { characters, portraits, tileset, enemiesProps }
   ├─ PixelRenderer(this.sprites)              main.js:34  → renderer.js:11  this.imgs
   ├─ UIManager(this.sprites)                  main.js:35  → hudAndMenus.js:59 this.imgs
   └─ SpecialChallengeManager(..., this.sprites) main.js:36 → minigames/specialChallenges.js
```

Tutti e tre i moduli tengono **lo stesso oggetto** per riferimento: caricare lì i
nuovi sprite basta per tutti. `loadSpriteSheets()` ha già `onerror → resolve(null)`,
quindi un asset mancante non rompe il gioco (ma il personaggio sparisce).

Il PNG incorporato **non è un file a parte**: `embeddedSprites.js` è generato da
`tools/generate_assets.py` (riga ~1637, `characters: "{b64(c_path)}"`). Se i nuovi
sprite vanno incorporati bisogna rigenerare quel file (o aggiungere le 300 immagini
come data-URI: ~300 file × pochi KB, meglio un unico foglio).

---

## 3. Elenco completo dei punti da modificare

### 3.1 `src/config/constants.js`
- riga 7-8: `CHAR_SPRITE_W = 32` → **larghezza del frame nuovo**; `CHAR_SPRITE_H = 36` → **46**.
  ⚠️ con i file singoli la larghezza **non è costante**: le tele vanno da 15 a 45 px
  (`FRAME_46/MANIFEST_46.json`, campo `larghezza`). Va usato il `larghezza` del
  manifest per ogni frame (o si disegna sempre a larghezza fissa centrando).
- `PORTRAIT_SIZE = 64` (riga 9): i ritratti **non cambiano** (i 5 ritratti v4 non
  esistono ancora; il foglio ritratti resta 64×64). Da toccare solo se si
  rifanno anche i ritratti.
- `CHARACTERS[cid].row` (righe ~60-140): **il foglio v4 non ha righe**: ogni frame è
  un file. Il campo `row` resta utile solo per i ritratti (via `PORTRAIT_ROWS`).
  Va aggiunto un campo tipo `file: "daniele"` o si ricava l'eroe da `id`.
- aggiungere la mappa **posa → numero frame** (vedi §3.4), così tutti i chiamanti
  usano gli stessi numeri.

### 3.2 `src/render/renderer.js` — 4 funzioni, 6 punti di disegno
| riga | funzione | cosa c'è oggi | da fare |
|---|---|---|---|
| 1364-1382 | `drawDialogueNPCs` | `pose * CHAR_SPRITE_W`, offset `dx = round(dg.x) - 8`, `dy = - 18` | file del frame; l'offset cablato **-8/-18** era per 32×36 → va ricalcolato (-8 → -larghezza/2, -18 → -altezza+6 circa) |
| 1441-1468 | `drawCompanions` | `ctx.drawImage(characters, walk*32, row*36, 32, 36, px, py, 32, 36)`; alone `fillRect(px-3, py-4, 38, 44)`; ombra `fillRect(px+8, py+34, 16, 3)`; sigla a `py-12` | i **32/36 sono cablati**; anche alone, ombra e sigla vanno riallineati all'altezza 46 |
| 1473-1490 | `drawAssistAndPlayer` (assist) | `10*32` = posa azione, `-8/-9`, flip con `translate(ax+CHAR_SPRITE_W)` | come sopra |
| 1492-1529 | `drawAssistAndPlayer` (giocatore) | ancoraggio **al piede** `(p.x+p.w/2, p.y+p.h)`, `ctx.scale(facing,1)`, disegno a `-W/2, -H+2` | è **il punto migliore** del motore (già parametrico): con H=46 il personaggio "cresce" di 10 px sopra la testa e i piedi restano sul pavimento. Le pose 0-12 vanno rimappate sui 30 numeri |
| — | `drawEnemiesAndBoss` | usa `enemiesProps` a 32×32, invariato | nessun intervento |

**Rischio principale:** con H=46 la figura è 10 px più alta ma la **hitbox resta 15×27**;
visivamente i piedi restano a terra (ancoraggio al piede) ma la testa "sbuca" di 10 px
sopra il vecchio ingombro. Va verificato che non entri dentro i soffitti bassi e che
non copra le piattaforme sopra (i tile sono 16 px: 46 px = **2,9 tile**, prima 2,25).
Se dà fastidio: o si alza la hitbox a ~15×34 e si ricontrollano i livelli, oppure si
disegna a 46 px **ma ancorati al piede con scala 0,85** (≈39 px) — decisione da
prendere prima di toccare i livelli.

### 3.3 `src/minigames/specialChallenges.js` — 6 `drawImage` cablati
| riga | funzione | personaggio | oggi |
|---|---|---|---|
| 1282 | `renderBasket` | Carlo (riga 1) | `pose*32, 1*36, 32,36` a `(68,175)` |
| 1394 | `renderPiano` | Francesco (riga 2) | `pose*32, 2*36` a `(418,148)` |
| 1497-1506 | `renderAthletics` | Ruggero (riga 3) | `pose*32, 3*36` a `(runnerScreenX-8, 173-jumpY)` |
| 1576 | `renderMath` | Ranaldo (riga 0) | `pose*32, 0*36` a `(388,182)` |
| 1650 | `renderDance` | Daniele (riga 4) | `pose*32, 4*36` a `(404, 112-bob)` |
| 1795 | `renderMathSprint` | Ranaldo (riga 0) | `10*32, 0, 32,36` a `(414,96)` |

Tutti usano `pose` come `0`/`4+…`/`8`/`9`/`11` (stessa logica del renderer) → con i
nuovi frame vanno riscritti con la mappa §3.4. Le **posizioni a schermo** sono
tarate sullo sprite di 32×36: con 46 px i personaggi sono più alti e vanno
riabbassati di ~10 px e ricentrati in orizzontale.

### 3.4 Mappa posa → numero frame (da mettere in `constants.js`)
```js
export const POSE = {
  idle:     [1, 2, 3, 4],
  walk:     [5, 6, 7, 8, 9, 10, 11, 12],
  run:      [13, 14, 15, 16, 17, 18],
  jumpUp:   20,   // ascesa
  jumpDown: 22,   // caduta
  action:   [23, 24],
  victory:  [25, 26],
  hurt:     [27, 28],
  crouch:   29,
  ready:    30,
};
```
Nel motore attuale le pose sono 13; i nuovi frame sono 30 e con più varianti
(8 di camminata, 6 di corsa, 2 di azione/vittoria/danno). Conviene **usare le
varianti in più** invece di scartarle: la camminata a 8 frame è molto più fluida
delle 4 attuali.

### 3.5 `src/ui/hudAndMenus.js` — 5 punti
| riga | cosa | nota |
|---|---|---|
| 13-15 | importa `CHAR_SPRITE_W`, `CHAR_SPRITE_H`, `PORTRAIT_SIZE` | — |
| 105-125 | **pedana del titolo**: 5 sprite con `slotW = 26`, `startX` calcolato su pannello largo 178 a `y=190`, sigle a `y=230` | con 26 px di slot e sprite alti 46 si sovrappongono: va rifatto il pannello (o scalati a ~24 px di altezza) |
| 849-862 | **schermata crediti**: pose 11, `slotW = 32`, sigla a `y + CHAR_SPRITE_H + 3` | parametrizzato, si adatta; controllare che 5×46 = 230 px stiano in 480 |
| 1011-1027 | **schermata finale**: 5 sprite da 30 px in colonna sinistra (x 14-176) a `y=54` | 5 sprite alti 46 a 30 px di slot: serve più spazio o scala ridotta |
| 314-320, 341-355, 503-514 | ritratti (`1*PORTRAIT_SIZE`, `expr*64`, `pRow*64`) | **invariati** se i ritratti restano 64×64 |

Regola pratica: nei menù gli sprite vanno disegnati **scalati** (es. 46 px → 30/32 px)
perché i pannelli sono tarati su 480×270; nel mondo di gioco vanno a **46 px pieni**.

### 3.6 Altri punti che leggono le pose (da controllare, non da riscrivere)
- `src/engine/world.js:1507` → `CHARACTERS[dg.npcChar]?.shortName` solo per il nome.
- `src/levels/levelBuilder.js:181-188` → `dialogueTrigger(..., npcChar)` (nessuna dimensione).
- `src/narrative/dialogues.js` → `speaker: "sofia" / "mimmo"` (solo ritratti).

---

## 4. Il foglio da costruire (e il problema di Sofia e Mimmo)

Il foglio `characters_sheet.png` ha **7 righe**: i 5 protagonisti **+ Sofia (5) + Mimmo (6)**.
Sofia e Mimmo sono **comprimari che si vedono nel mondo** (`npc_sofia_pegaso`,
`npc_mimmo_atrio` in `dialogues.js`), quindi non si possono eliminare.

I nuovi sprite v4 coprono **solo i 5 protagonisti**: se si sostituisce il foglio
con uno a 5 righe, Sofia e Mimmo **spariscono dal gioco** (o restano al foglio
vecchio, ma con due misure diverse nello stesso disegno).

Tre strade possibili:
1. **foglio misto** (consigliata): righe 0-4 = sprite nuovi a 46 px, righe 5-6 =
   Sofia e Mimmo vecchi **riscalati a 46 px** (upscale nearest 32×36 → 41×46, con
   pixel art 2:1 pulita) → un solo foglio, una sola misura;
2. **due fogli separati** (`characters` e `characters_comparsas`) con due costanti
   di altezza diverse: più lavoro nel renderer, ma nessun ritocco ai vecchi sprite;
3. rigenerare anche Sofia e Mimmo in stile v4 (3 blocco di generazioni, coerenza da
   mantenere). Fuori dal perimetro attuale.

## 5. Misure del foglio nuovo (`FRAME_46`)

| dato | valore |
|---|---|
| frame totali | **300** (150 destri + 150 specchiati) |
| altezza utile | **46 px** (+2 px di margine sopra e sotto = tela 50) |
| larghezza utile | da **15 a 45 px** (dipende dalla posa: corsa e salto larghi) |
| ancoraggio | **piede** al centro-basso della tela |
| trasparenza | sfondo **trasparente**, angolo sempre `alpha=0` |
| tela del foglio (se riga per eroe, 30 colonne) | larghezza = 30 × 48 = **1440 px**, altezza = 5 × 50 = **250 px** |

> Se si tiene l'indicizzazione a "celle fisse", la cella deve essere **48 × 50**
> (48 = larghezza massima 45 + 3 di aria) e i frame larghi meno vanno **centrati**
> nella cella, non incollati a sinistra, altrimenti la corsa "scivola" di lato.

## 6. Ordine di intervento consigliato

1. **costruire il foglio** `characters_sheet_46.png` (5 eroi × 30 colonne) + decidere
   §4 per Sofia/Mimmo;
2. aggiungere in `constants.js` `CHAR_SPRITE_W/H`, `CHAR_CELL_W/H` e la mappa `POSE`;
3. riscrivere **solo** `drawAssistAndPlayer` (è quello che si vede giocando) e
   provare il gioco: la figura cresce, i piedi restano a terra;
4. verificare **soffitti e piattaforme** (§3.2, rischio 46 px = 2,9 tile);
5. passare a `drawCompanions`, `drawDialogueNPCs`, poi ai minigiochi (6 punti, §3.3);
6. per ultimi i menù (§3.5: titolo, crediti, finale);
7. rigenerare `embeddedSprites.js` **alla fine** (un solo giro, non a ogni prova):
   durante lo sviluppo conviene caricare i PNG da file (`assets/sprites/...`) e
   incorporarli solo nella build finale.

## 7. Controlli da fare dopo il passaggio

- [ ] nessun personaggio "affonda" nel pavimento o resta sospeso (ancoraggio al piede)
- [ ] nessuno sprite tagliato dal bordo superiore dello schermo quando salta
- [ ] i 5 personaggi hanno la **stessa altezza** a schermo (daniele, ruggero, carlo,
      francesco, ranaldo → tutti 46 px, verificato sul `MANIFEST_46.json`)
- [ ] la camminata a 8 frame non "scatta" (walkTimer deve arrivare a 8, non a 4)
- [ ] nei minigiochi le posizioni a schermo non escono dalla finestra
- [ ] nei menù gli sprite stanno dentro i pannelli (titolo: 5 × 26 px)
- [ ] le pose sinistre (`_sx_`) sono usate quando `facing < 0` — oggi il motore fa
      `ctx.scale(-1, 1)`, che **funziona lo stesso**: i 150 file `_sx_` sono una
      ridondanza utile solo se si vuole evitare il flip a runtime
- [ ] Sofia e Mimmo si vedono ancora (se si è scelta la strada 1 o 2 di §4)

## STATO FINALE — Implementazione completata (2026-11-26)

**Backup della versione con sprite piccoli (32×36):** `backups_pre_46px/` = HEAD `ff266c5` completo (src/ 15 JS, foglio `characters_sheet.png` 416×252, embedded originale). Verificato prima di procedere.

**Foglio consegnato:** `assets/sprites/characters_sheet_46.png` (1440×250, 5 eroi × 30 pose, celle 48×50) + `characters_sheet_46.json`. Foglio vecchio INESTRATO.

**Motore — tutti i punti implementati (con fallback sul vecchio):**
- `constants.js`: `CHAR_SPRITE_W46=48`, `CHAR_SPRITE_H46=50`, `SHEET_46_W=1440`, `CHAR_ROW_46`, `CHAR_POSE_46`.
- `main.js`: caricamento URL `characters_sheet_46.png` → fallback embedded `EMBEDDED_SPRITES.characters46` → vecchio foglio.
- `renderer.js`: `drawAssistAndPlayer` (giocatore), `drawCompanions` (compagni), `drawDialogueNPCs` (NPC dialogo).
- `specialChallenges.js`: helper `drawMiniChar()` + 6 minigiochi (basket Carlo, piano Francesco, atletica Ruggero, math Ranaldo, dance Daniele, mathsprint Ranaldo).
- `hudAndMenus.js`: helper `drawMenuChar()` + 3 menù (pedana squad titolo, crediti, finale) — sprite SCALATI con stesso ancoraggio.
- `embeddedSprites.js`: rigenerato con foglio 46 embedded (`characters46`); `generate_assets.py` aggiornato.

**Test reali (Playwright/Chromium, 0 errori console):**
- Titolo / intro / camminata / pausa / ritorno: 0 errori, sprite 46 caricato (1440).
- Fallback embedded: URL bloccato → foglio 46 embedded caricato, 0 errori (solo il try abortato atteso).
- Verifica forma matematica: giocatore idle/walk/jump 100% match; 6 minigiochi 100% match forma (posizioni coerenti con i punti legacy).
- Rendering diretto finale e crediti: OK.

**Evidenza:** `/home/user/verifiche/46px/` (titolo, partita, camminata, pausa, crediti, finale, 6 minigiochi, fallback, sprite in gioco).
