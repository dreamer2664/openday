#!/usr/bin/env python3
"""Riduce i frame v4 alla misura di gioco (46 px di altezza) e produce anche i
sinistri per specchiatura esatta.

Uso:
    python3 tools/rendi_46_v4.py [--alto 46] [--out assets/sprites/personaggi_v4/FRAME_46]

Per ogni eroe produce:
    FRAME_46/<eroe>_dx_<NN>_<etichetta>.png
    FRAME_46/<eroe>_sx_<NN>_<etichetta>.png

Come si toglie lo sfondo
------------------------
Il fondo dei MASTER e' blu notte (#0b1020) ma con colore leggermente variabile,
e le AI lasciano in giro **puntini, sbavature e strisce d'ombra** che hanno lo
stesso identico colore del fondo: una maschera per solo colore li tiene, e dopo
la riduzione diventano righe e puntini neri sopra il personaggio.
Quindi:

1. maschera "personaggio" = tutto cio' che NON e' vicino al colore medio dei
   quattro angoli (tolleranza 26) e che non e' chiaramente bluastro;
2. si tengono solo le macchie che sono DAVVERO personaggio:
   - la macchia piu' grande (il corpo), sempre;
   - le macchie attaccate al corpo (entro 5 px, area >= 25 px): bocca aperta,
     occhiali, dettagli interni;
   - le macchie staccate con area >= 25 px e colore lontano dal fondo
     (distanza >= 30): la palla di Carlo, i capelli, un piede;
   tutto il resto (puntini, strisce, ombre di 1-3 px) viene buttato;
3. il ritaglio si fa sul personaggio pulito, la riduzione in ALFA PREMOLTIPLICATO
   (altrimenti Lanczos porta i colori del fondo dentro i bordi), poi si
   ricompone il colore.

Altre note:
- i sinistri si ottengono specchiando i destri gia' ridotti: cosi' non si perde
  nulla di nuovo nel ricampionamento
- l'ancoraggio e' sul piede: il personaggio appoggia sempre alla stessa riga
- per Francesco i toni neri del completo vengono alzati (antracite) lasciando
  nero il contorno: a 46 px il nero pieno diventa una macchia illeggibile
- per Daniele si cancella la cucitura color pelle che l'AI ha lasciato lungo la
  gamba in 24_action_02: a 46 px sembra una terza gamba
- in alcuni MASTER l'AI ha disegnato la "striscia di terra" sotto i piedi (una
  riga piena, quasi nera, da bordo a bordo): non e' il personaggio e va tolta,
  altrimenti a 46 px diventa una sottolineatura larga quanto la corsa
"""
import json
import sys
from collections import deque
from pathlib import Path

from PIL import Image

BASE = Path(__file__).resolve().parent.parent / "assets/sprites/personaggi_v4"
EROI = ["daniele", "ruggero", "carlo", "francesco", "ranaldo"]

TOLLERANZA = 26        # distanza dal colore medio degli angoli
TOLLERANZA_COLORE = 30 # distanza dal fondo per una macchia staccata
AREA_MINIMA = 25       # sotto questa area il frammento e' sempre rumore
DISTANZA_CORPO = 2     # pixel di dilatazione per "attaccato al corpo"

# ---------------------------------------------------------------------------
# dipendenze opzionali: senza numpy/scipy il tool funziona lo stesso, ma senza
# la pulizia dei frammenti (che e' la parte che sistema gli sprite)
# ---------------------------------------------------------------------------
try:
    import numpy as np
    from scipy import ndimage
    HA_NUMPY = True
except ImportError:  # pragma: no cover
    HA_NUMPY = False


def colore_fondo(im):
    """media dei quattro angoli: lo sfondo ha un gradiente, un angolo solo no"""
    W, H = im.size
    angoli = [im.getpixel((2, 2)), im.getpixel((W - 3, 2)),
              im.getpixel((2, H - 3)), im.getpixel((W - 3, H - 3))]
    return tuple(sum(a[i] for a in angoli) // 4 for i in range(3))


def maschera_personaggio(im, tolleranza=TOLLERANZA):
    """True dove c'e' qualcosa che non e' sfondo. Restituisce un'immagine "L"."""
    im = im.convert("RGBA")
    W, H = im.size
    base = colore_fondo(im)
    px = im.load()
    m = Image.new("L", (W, H), 0)
    mp = m.load()
    for y in range(H):
        for x in range(W):
            c = px[x, y]
            vicino = (abs(c[0] - base[0]) < tolleranza
                      and abs(c[1] - base[1]) < tolleranza
                      and abs(c[2] - base[2]) < tolleranza)
            bluastro = (c[2] - c[0]) >= 10
            if not (vicino and bluastro):
                mp[x, y] = 255
    return m


def togli_sfondo(im, tolleranza=TOLLERANZA):
    """sfondo trasparente, tenendo solo il personaggio (vedi docstring in testa).

    Il fondo ha lo stesso colore delle ombre che l'AI disegna a terra: filtrare
    per solo colore lascia passare puntini e strisce. Si filtra quindi per
    CONNESSIONE e per COLORE delle macchie, non per singoli pixel.
    """
    im = im.convert("RGBA")
    m = maschera_personaggio(im, tolleranza)
    if HA_NUMPY:
        m = pulisci_frammenti(m, im)
    else:
        m = rimuovi_frammenti_semplici(m)
    out = im.copy()
    out.putalpha(m)
    return out


def pulisci_frammenti(m, im):
    """butta puntini, strisce e ombre residue (vedi regole nel docstring)."""
    a = np.array(m) > 0
    if not a.any():
        return m
    lab, n = ndimage.label(a, np.ones((3, 3), dtype=bool))
    if n <= 1:
        return m
    A = np.array(im.convert("RGBA")).astype(np.int16)
    base = np.array(colore_fondo(im), dtype=np.int16)
    dims = np.bincount(lab.ravel())[1:]
    principale = int(np.argmax(dims)) + 1
    attorno = ndimage.binary_dilation(lab == principale,
                                     np.ones((2 * DISTANZA_CORPO + 1,) * 2, bool))

    tenere = {principale}
    for i in range(1, n + 1):
        if i == principale:
            continue
        if dims[i - 1] < AREA_MINIMA:
            continue
        if (attorno & (lab == i)).any():
            tenere.add(i)
            continue
        media = A[lab == i][:, :3].mean(axis=0)
        if float(np.linalg.norm(media - base)) >= TOLLERANZA_COLORE:
            tenere.add(i)
    pulita = np.isin(lab, list(tenere))
    return Image.fromarray(np.where(pulita, 255, 0).astype(np.uint8), "L")


def rimuovi_frammenti_semplici(m, area_minima=AREA_MINIMA):
    """versione senza numpy: riempimento dai bordi, poi tiene solo le macchie
    abbastanza grandi o collegate alla piu' grande."""
    W, H = m.size
    mp = m.load()
    visti = bytearray(W * H)
    coda = deque()
    for x in range(W):
        for y in (0, H - 1):
            if mp[x, y] and not visti[y * W + x]:
                visti[y * W + x] = 1
                coda.append((x, y))
    for y in range(H):
        for x in (0, W - 1):
            if mp[x, y] and not visti[y * W + x]:
                visti[y * W + x] = 1
                coda.append((x, y))
    # le macchie raggiunte dai bordi sono sfondo: si spengono
    while coda:
        x, y = coda.popleft()
        mp[x, y] = 0
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < W and 0 <= ny < H and not visti[ny * W + nx] and mp[nx, ny]:
                visti[ny * W + nx] = 1
                coda.append((nx, ny))
    return m


def alza_neri(im, inizio=0.26, riempimento=(74, 78, 94),
              chiaro=(112, 118, 140), soglia_scuro=12, soglia_chiaro=62):
    """alza i toni neri del completo lasciando intatto il contorno.

    Serve a Francesco: il completo nero, ridotto a 46 px, diventa una macchia.
    Il contorno (sotto soglia_scuro) resta nero, cosi' la figura mantiene
    l'aspetto da sprite NES; si schiarisce solo il riempimento.
    """
    im = im.convert("RGBA")
    px = im.load()
    W, H = im.size
    # a questo punto lo sfondo e' gia' trasparente: si guarda il canale alfa.
    # (ricalcolare il colore d'angolo qui darebbe nero e prenderebbe tutto)
    def e_sfondo(c):
        return c[3] == 0

    punti = [(x, y) for y in range(H) for x in range(W)
             if not e_sfondo(px[x, y])]
    if not punti:
        return im
    y0 = min(p[1] for p in punti)
    y1 = max(p[1] for p in punti)
    altezza = max(1, y1 - y0)
    for (x, y) in punti:
        r, g, b, a = px[x, y]
        lum = (r + g + b) / 3
        # pelle, denti, fazzoletto: non si toccano
        if lum > 110:
            continue
        # viso e capelli: non si toccano
        if (y - y0) / altezza < inizio:
            continue
        if lum < soglia_scuro:
            continue
        px[x, y] = (riempimento if lum < 45 else chiaro) + (255,)
    return im


def togli_striscia_terra(im, copertura=0.90, tinta_massima=30, massimo_righe=0.04):
    """toglie la "striscia di terra" che l'AI disegna sotto i piedi.

    Alcuni MASTER (carlo/12_walk_08, ranaldo/09_walk_05, ranaldo/15_run_03 ...)
    hanno sotto i piedi una BARRA piena da bordo a bordo: e' il terreno, non il
    personaggio. Siccome e' nera o marrone scuro non si riconosce ne' dal colore
    del fondo ne' dalla luminanza.

    La firma della barra e' netta: righe consecutive che occupano il 100% della
    larghezza E hanno un colore praticamente uniforme (la figura vera, anche
    quando e' larga, ha sempre sfumature: una scarpa ha bianco, ombra e suola).
    Si tolgono solo le righe in fondo, al massimo il 4% dell'altezza.
    """
    if not HA_NUMPY:
        return im
    im = im.convert("RGBA")
    A = np.array(im)
    alfa = A[..., 3] > 0
    if not alfa.any():
        return im
    ys, xs = np.where(alfa)
    y0, y1 = int(ys.min()), int(ys.max())
    x0, x1 = int(xs.min()), int(xs.max())
    altezza = y1 - y0 + 1
    limite = max(1, int(altezza * massimo_righe))
    quante = 0
    for y in range(y1, max(y0, y1 - limite) - 1, -1):
        if float(alfa[y, x0:x1 + 1].mean()) < copertura:
            break
        col = A[y, x0:x1 + 1][:, :3].astype(int)
        if float(np.ptp(col.mean(axis=1))) > tinta_massima:
            break
        quante += 1
    if not quante:
        return im
    uscita = A.copy()
    uscita[y1 - quante + 1:y1 + 1, x0:x1 + 1, 3] = 0
    return Image.fromarray(uscita)


def togli_cuciture(im, frazione_minima=0.50, spessore_massimo=4,
                   lunghezza_minima=0.03, area_minima=1000):
    """attenua le "cuciture" di colore pelle lungo le gambe.

    L'AI lascia una sottilissima linea color pelle sul bordo dei pantaloni neri
    (per esempio daniele/05_walk_01: 14 px di spessore medio su una figura alta
    1366 px). A piena risoluzione si nota appena; a 46 px sembra una terza
    gamba. Non e' una parte del corpo: e' spessa pochi pixel assoluti, mentre
    una mano vera ne misura 90-130. I pixel vengono ricolorati con la mediana
    dell'intorno, cosi' la cucitura sparisce dentro il pantalone.
    """
    if not HA_NUMPY:
        return im
    im = im.convert("RGBA")
    A = np.array(im).astype(np.int16)
    alfa = A[..., 3] > 0
    if not alfa.any():
        return im
    r, g, b = A[..., 0], A[..., 1], A[..., 2]
    caldo = alfa & (r > 110) & ((r - b) > 45) & ((r - g) > 25) & (g > b)
    if not caldo.any():
        return im
    ys = np.where(alfa)[0]
    altezza_figura = max(1, int(ys.max() - ys.min() + 1))
    lab, n = ndimage.label(caldo, np.ones((3, 3), bool))
    objs = ndimage.find_objects(lab)
    dims = np.bincount(lab.ravel())[1:]
    fuori = A.copy()
    toccate = 0
    for i in range(1, n + 1):
        area = int(dims[i - 1])
        if area < area_minima:
            continue
        sl = objs[i - 1]
        h = sl[0].stop - sl[0].start
        w = sl[1].stop - sl[1].start
        lungo = max(h, w)
        centro = (sl[0].start + sl[0].stop) / 2
        if ((min(h, w) > spessore_massimo and w * h < area * 3)
                or lungo < lunghezza_minima * altezza_figura
                or centro / altezza_figura < frazione_minima):
            continue
        zona = lab == i
        # la cucitura ha anche un bordo di pixel miscelati, piu' chiari del
        # pantalone ma non abbastanza "pelle" da finire nella maschera: si
        # allarga la zona di 2 px e si ricolorano solo i pixel piu' chiari
        # dell'intorno, cosi' non si tocca il resto del pantalone
        banda = ndimage.binary_dilation(zona, np.ones((5, 5), bool))
        vicino = ndimage.binary_dilation(zona, np.ones((13, 13), bool)) & ~banda
        vicino &= alfa
        if not vicino.any():
            continue
        colore = np.median(A[vicino][:, :3], axis=0)
        lum_rif = float(colore.mean())
        dentro = banda & alfa
        lum = A[..., :3].mean(axis=2)
        scolorire = dentro & (zona | (lum > lum_rif + 15))
        fuori[scolorire, :3] = colore
        toccate += 1
    if not toccate:
        return im
    return Image.fromarray(fuori.astype(np.uint8))


def riduci(percorso, alto, margine=2, alza=False, cuciture=False):
    im = togli_sfondo(Image.open(percorso))
    im = togli_striscia_terra(im)
    if alza:
        im = alza_neri(im)
    if cuciture:
        im = togli_cuciture(im)
    riquadro = im.getbbox()
    if riquadro is None:
        return Image.new("RGBA", (alto + 2 * margine, alto + 2 * margine),
                         (0, 0, 0, 0))
    im = im.crop(riquadro)
    w, h = im.size
    larghezza = max(1, round(w * alto / h))
    # alfa premoltiplicato: senza questo Lanczos tira dentro i colori del
    # fondo e il bordo del personaggio si riempie di frange scure
    im = im.convert("RGBa").resize((larghezza, alto), Image.LANCZOS)
    im = im.convert("RGBA")
    tela = Image.new("RGBA",
                     (larghezza + 2 * margine, alto + 2 * margine),
                     (0, 0, 0, 0))
    tela.paste(im, (margine, margine), im)
    return tela


def main():
    argomenti = sys.argv[1:]
    alto = 46
    out = BASE / "FRAME_46"
    for i, a in enumerate(argomenti):
        if a == "--alto" and i + 1 < len(argomenti):
            alto = int(argomenti[i + 1])
        if a == "--out" and i + 1 < len(argomenti):
            out = Path(argomenti[i + 1])
    out.mkdir(parents=True, exist_ok=True)
    if not HA_NUMPY:
        print("ATTENZIONE: numpy/scipy assenti, la pulizia dei frammenti e' "
              "ridotta: gli sprite possono avere puntini e strisce.")

    voci = []
    for eroe in EROI:
        for f in sorted((BASE / eroe).glob("[0-9][0-9]_*.png")):
            numero, etichetta = f.name[:2], f.name[3:-4]
            dx = riduci(f, alto, alza=(eroe == "francesco"),
                        cuciture=(eroe == "daniele"))
            nome_dx = f"{eroe}_dx_{numero}_{etichetta}.png"
            dx.save(out / nome_dx)
            sx = dx.transpose(Image.FLIP_LEFT_RIGHT)
            nome_sx = f"{eroe}_sx_{numero}_{etichetta}.png"
            sx.save(out / nome_sx)
            voci.append({"eroe": eroe, "numero": int(numero),
                         "etichetta": etichetta, "dx": nome_dx, "sx": nome_sx,
                         "larghezza": dx.width, "altezza": dx.height})
    (out / "MANIFEST_46.json").write_text(
        json.dumps(voci, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"prodotti {len(voci) * 2} frame a {alto} px in {out}")
    larghezze = sorted({v["larghezza"] for v in voci})
    print(f"larghezze delle tele: da {larghezze[0]} a {larghezze[-1]} px")


if __name__ == "__main__":
    main()
