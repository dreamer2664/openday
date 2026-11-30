"""Caption *actual* gameplay crops (never rescale the players), assemble A/B film.
After hoops-replay.mjs; needs Pillow, DejaVu fonts and ffmpeg (or Playwright's).
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from io import BytesIO
import os, shutil, subprocess

root = Path(__file__).resolve().parents[2]
b = root / ".cache/redraw/replay"
out = root / "docs/hoops"
fnt = Path("/usr/share/fonts/truetype/dejavu")
face = lambda name, n: ImageFont.truetype(str(fnt / (name + ".ttf")), n)
head = face("DejaVuSans-Bold", 21)
mono = face("DejaVuSansMono-Bold", 12)
sm = face("DejaVuSansMono", 12)
lg = face("DejaVuSans-Bold", 26)
navy = "#172b35"
muted = "#a9bcb8"
gold = "#f0bd72"
light = "#fbefda"
mint = "#a5d4b6"
edge = "#3b5158"
w = 816
pad = 16
col = 398


def txt(d, pos, s, fill, font):
    d.text(pos, s, fill=fill, font=font, stroke_width=0, anchor="la")


def mast(im, title):
    d = ImageDraw.Draw(im)
    d.rectangle((16, 16, 19, 49), fill=gold)
    txt(d, (29, 13), "CASARDI  /  ATHLETIC CLUB", muted, mono)
    txt(d, (28, 29), title, light, head)
    d.line((16, 60, w - 17, 60), fill=edge)
    return d


def panels(d, y):
    for j, (v, c) in enumerate([("PRIMA", muted), ("ADESSO", mint)]):
        x = pad + j * col
        d.rectangle((x, y + 5, x + 5, y + 10), fill=c)
        txt(d, (x + 12, y), v, c, mono)


def shot(im, i, y):
    for j, v in enumerate(["prima", "adesso"]):
        im.paste(Image.open(b / v / f"{i:03d}.png").convert("RGB"), (pad + j * col, y))


def film(i):
    im = Image.new("RGB", (w, 410), navy)
    d = mast(im, "Sprite in movimento")
    txt(d, (598, 24), "REPLAY  /  PARQUET", gold, mono)
    panels(d, 69)
    shot(im, i, 90)
    if i < 45:
        n = "01 / PALLEGGIO E CAMBIO DI MANO"
        person = "RUGGERO"
    elif i < 106:
        n = "02 / RACCOLTA E TIRO"
        person = "RUGGERO"
    else:
        n = "03 / STACCO E WINDMILL"
        person = "DANIELE · SLOT B"
    d.rectangle((16, 369, 799, 370), fill=edge)
    d.rectangle((16, 369, 16 + int(i / 158 * 783), 370), fill=gold)
    txt(d, (16, 381), n, light, mono)
    d.text((799, 381), person, font=sm, fill=muted, anchor="ra")
    return im


# JPEG is only the input pipe for Playwright's small VP8 encoder. The comparison
# still below takes its pixels directly from the lossless gameplay capture.
ff = (
    os.environ.get("FFMPEG")
    or shutil.which("ffmpeg")
    or str(next(Path.home().glob(".cache/ms-playwright/ffmpeg-*/ffmpeg-linux")))
)
p = subprocess.Popen(
    [
        ff,
        "-v",
        "error",
        "-y",
        "-f",
        "image2pipe",
        "-r",
        "30",
        "-c:v",
        "mjpeg",
        "-i",
        "pipe:0",
        "-an",
        "-c:v",
        "libvpx",
        "-b:v",
        "1800k",
        "-pix_fmt",
        "yuv420p",
        str(out / "sprite-in-movimento.webm"),
    ],
    stdin=subprocess.PIPE,
)
for i in range(159):
    buf = BytesIO()
    film(i).save(buf, "JPEG", quality=97, subsampling=0)
    p.stdin.write(buf.getvalue())
p.stdin.close()
assert p.wait() == 0
# Keep players at exactly one screen pixel per output pixel; no retouched poses.
im = Image.new("RGB", (w, 645), navy)
d = mast(im, "I giocatori sul parquet")
txt(d, (583, 24), "CONFRONTO  /  1:1", gold, mono)
panels(d, 70)
for row, (i, y, title, who, ylim) in enumerate(
    [
        (21, 93, "01   CAMBIO DI MANO", "RUGGERO", (23, 214)),
        (125, 340, "02   WINDMILL", "DANIELE · SLOT B", (14, 257)),
    ]
):
    for j, v in enumerate(["prima", "adesso"]):
        c = Image.open(b / v / f"{i:03d}.png").convert("RGB")
        im.paste(c.crop((0, ylim[0], 386, ylim[1])), (pad + j * col, y))
    cap = y + ylim[1] - ylim[0] + 8
    txt(d, (16, cap), title, light, mono)
    d.text((799, cap), who, fill=muted, font=sm, anchor="ra")
    d.line((16, cap + 25, 799, cap + 25), fill=edge)
txt(
    d,
    (16, 622),
    "Stessi comandi, stesso istante di gioco. Ritagli a scala di visualizzazione.",
    muted,
    sm,
)
im.save(out / "sprite-prima-dopo.png", optimize=True)
print("Film e confronto in", out)
