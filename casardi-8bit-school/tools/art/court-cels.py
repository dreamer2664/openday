"""Compile the drawn court wardrobe. Offline tool: Pillow only, no photos/network.
Run from the project root. Indexed cels contain material IDs (not final RGB).
Front/profile faces are cropped from our *illustrations*; rear skull, directional
jerseys, joints, fingers and shoes are authored here in the actual sprite grid.
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageChops
import json, base64

ROOT = Path(__file__).resolve().parents[2]
BASE = ROOT / "tools/art/hoops-bases"
OUT = ROOT / "src/assets/hoops/court-cels.dat"
IDS = ["coach", "rug", "a", "b", "c", "jolly"]
# 0 transparent; 1 ink, 2 deep; 3..6 skin, 7..9 hair; 10..12 shirt;
# 13..15 secondary piping; 16..18 trim; 19..21 socks; 22..24 trunks; 25..27 shoe.
I, D = 1, 2
SD, SS, SB, SL = 3, 4, 5, 6
HD, HM, HL = 7, 8, 9
UD, UM, UL = 10, 11, 12
AD, AM, AL = 13, 14, 15
TD, TM, TL = 16, 17, 18
GD, GM, GL = 19, 20, 21
KD, KM, KL = 22, 23, 24
FD, FM, FL = 25, 26, 27
# bases for material classification of the illustrated heads/jerseys. Runtime
# palettes are intentionally separate, including the fixed 2C03 table.
HAIR = {
    "coach": ["45414a", "888687", "d7d2b9"],
    "rug": ["302020", "6a3325", "ae6035"],
    "a": ["201f28", "423133", "675046"],
    "b": ["28232b", "463331", "705547"],
    "c": ["261f27", "52312d", "8a5139"],
}
SHIRT = {
    "coach": ["17233f", "253455", "405370"],
    "rug": ["737684", "c1c2b7", "f4f1d8"],
    "a": ["133d32", "206442", "438351"],
    "b": ["15151f", "272532", "464452"],
    "c": ["16151f", "282333", "4c3845"],
}
ACC = {
    "coach": ["7a512d", "d39b43", "f5d187"],
    "rug": ["7b2838", "c83d41", "f26a4b"],
    "a": ["8a2931", "c64337", "f46443"],
    "b": ["846a51", "dcb680", "f7e3b8"],
    "c": ["651935", "a42345", "d95362"],
}
TRIM = {
    "coach": ACC["coach"],
    "rug": ["1d324a", "35475b", "54718a"],
    "a": ["938261", "d8cc97", "f8efd0"],
    "b": ACC["b"],
    "c": ["88838e", "ccc3b1", "f0ead8"],
}
PANTS = {
    "coach": SHIRT["coach"],
    "rug": ["171a27", "292b37", "484652"],
    "a": SHIRT["a"],
    "b": SHIRT["b"],
    "c": SHIRT["c"],
}
SHOES = {
    "coach": ["1c2840", "9c773e", "efc572"],
    "rug": ["4a2835", "a83946", "edc399"],
    "a": ["273d35", "457154", "d4c89a"],
    "b": ["24232d", "4c4646", "e2c997"],
    "c": ["28212a", "82233d", "d64854"],
}
SKINS = ["653937", "a85d43", "da8e5c", "f7be89"]
SKINS_B = ["583a35", "955e46", "c9865b", "eeb483"]
SAMPLE = {
    k: ["000000", "252536", "1c1922"]
    + (SKINS_B if k == "b" else SKINS)
    + HAIR[k]
    + SHIRT[k]
    + ACC[k]
    + TRIM[k]
    + ["776f7b", "c5c4b7", "fcf3da"]
    + PANTS[k]
    + SHOES[k]
    for k in IDS[:-1]
}


def bare(w, h):
    return Image.new("L", (w, h), 0)


def poly(im, n, *xy):
    ImageDraw.Draw(im).polygon(list(xy), fill=n)


def line(im, n, *xy):
    ImageDraw.Draw(im).line(list(xy), fill=n)


def dot(im, x, y, n):
    if 0 <= x < im.width and 0 <= y < im.height:
        im.putpixel((x, y), n)


def flip(im):
    return im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)


def crop_mask(im, xy):
    m = bare(*im.size)
    poly(m, 255, *xy)
    new = im.copy()
    new.putalpha(ImageChops.multiply(new.getchannel("A"), m))
    return new.crop(new.getbbox())


def colors(rgb):
    return tuple(bytes.fromhex(rgb))


def index(im, k, wh, candidates):
    im = im.resize(wh, Image.Resampling.LANCZOS)
    o = bare(*wh)
    pal = [(i, colors(SAMPLE[k][i])) for i in candidates]
    for y in range(wh[1]):
        for x in range(wh[0]):
            r, g, b, a = im.getpixel((x, y))
            if a < 120:
                continue
            if r > g + 60 and b > g + 45 and b > r * 0.68:
                r, g, b = 40, 33, 40
            n = min(
                pal,
                key=lambda t: (r - t[1][0]) ** 2 * 0.32
                + (g - t[1][1]) ** 2 * 0.49
                + (b - t[1][2]) ** 2 * 0.19,
            )[0]
            dot(o, x, y, n)
    return o


# Photo-free front heads: manually traced perimeter of the five existing mugshots.
MUG = {
    "coach": [
        (22, 32),
        (22, 19),
        (27, 13),
        (25, 7),
        (33, 8),
        (30, 3),
        (42, 6),
        (44, 2),
        (54, 4),
        (58, 9),
        (65, 7),
        (71, 18),
        (73, 30),
        (70, 37),
        (73, 42),
        (68, 54),
        (65, 55),
        (64, 65),
        (57, 73),
        (49, 77),
        (41, 75),
        (33, 69),
        (29, 61),
        (26, 52),
        (22, 47),
    ],
    "rug": [
        (19, 28),
        (22, 15),
        (27, 12),
        (27, 7),
        (37, 9),
        (44, 2),
        (53, 2),
        (60, 8),
        (65, 9),
        (71, 13),
        (74, 21),
        (77, 30),
        (73, 39),
        (71, 50),
        (66, 54),
        (64, 63),
        (60, 71),
        (53, 75),
        (45, 72),
        (38, 65),
        (32, 56),
        (27, 53),
        (24, 46),
        (21, 40),
    ],
    "a": [
        (15, 30),
        (15, 22),
        (21, 12),
        (28, 5),
        (38, 1),
        (56, 1),
        (70, 7),
        (77, 20),
        (78, 32),
        (75, 40),
        (78, 46),
        (73, 55),
        (69, 59),
        (68, 68),
        (60, 75),
        (50, 80),
        (39, 75),
        (30, 66),
        (27, 57),
        (21, 53),
        (18, 44),
        (16, 39),
    ],
    "b": [
        (23, 29),
        (25, 17),
        (30, 8),
        (38, 4),
        (52, 2),
        (63, 8),
        (69, 17),
        (72, 30),
        (70, 36),
        (73, 42),
        (68, 51),
        (64, 54),
        (62, 65),
        (53, 73),
        (46, 75),
        (39, 72),
        (32, 65),
        (28, 57),
        (23, 52),
        (20, 44),
        (21, 38),
    ],
    "c": [
        (17, 28),
        (18, 17),
        (24, 9),
        (32, 5),
        (40, 2),
        (47, 4),
        (54, 2),
        (61, 7),
        (69, 8),
        (76, 19),
        (79, 28),
        (74, 40),
        (70, 45),
        (71, 50),
        (67, 57),
        (64, 60),
        (62, 68),
        (56, 75),
        (48, 78),
        (41, 75),
        (34, 67),
        (31, 60),
        (27, 58),
        (24, 49),
        (21, 45),
        (20, 37),
    ],
}
# Nose/jaw: these are the individual cel boundaries on our 160x200 source plates.
JAW = {
    "coach": (71, 96, 30, 77, 36, 86, 39),
    "rug": (64, 104, 33, 75, 39, 88, 43),
    "a": (67, 97, 29, 74, 35, 87, 38),
    "b": (75, 103, 28, 80, 33, 95, 37),
    "c": (65, 109, 35, 75, 41, 95, 47),
}
BACKJ = {
    "coach": (70, 98, 30, 76, 35, 89, 37),
    "rug": (62, 102, 34, 71, 39, 92, 43),
    "a": (67, 98, 30, 73, 34, 89, 37),
    "b": (61, 90, 30, 83, 35, 65, 38),
    "c": (65, 110, 36, 73, 42, 98, 47),
}
BASESIZE = {
    "coach": (14, 15),
    "rug": (14, 15),
    "a": (12, 14),
    "b": (12, 13),
    "c": (14, 15),
    "jolly": (12, 13),
}


def person_head(k, view):
    w, h = BASESIZE[k]
    cand = [I, D, SD, SS, SB, SL, HD, HM, HL]
    if view == 0:
        mug = Image.open(ROOT / f"src/assets/hoops/{k}.png").convert("RGBA")
        im = index(crop_mask(mug, MUG[k]), k, (w - 1, h), cand)
    elif view in [1, 2]:
        # Each side ear/brow was drawn on the reverse master, not a flattened front.
        rear = view == 2
        base = Image.open(BASE / (("back-" if rear else "") + k + ".png")).convert(
            "RGBA"
        )
        l, r, y, lx, ly, cx, cy = (BACKJ if rear else JAW)[k]
        if rear and k == "b":
            pts = [
                (l - 1, 4),
                (r + 2, 4),
                (r + 2, y - 4),
                (lx, ly),
                (cx, cy),
                (l + 1, cy - 2),
                (l - 1, y - 2),
            ]
        else:
            pts = [
                (l - 1, 4),
                (r + 1, 4),
                (r + 1, cy - 4),
                (cx + 3, cy),
                (cx, cy),
                (lx, ly),
                (l, y - 2),
            ]
        im = index(crop_mask(base, pts), k, (w if view == 1 else w - 1, h), cand)
        if rear and k == "b":
            im = flip(im)
    else:
        # Redraw the nape/ears for a receding view. No mouth or front-facing eyes behind.
        front = person_head(k, 1)
        im = bare(w - 1, h)
        ww = im.width
        # Rear fall of the hair is drawn, not a frontal face hidden by a stripe.
        # Asymmetric lobes make the turning skull distinguishable from the full back.
        occ = 3 if view == 3 else 1
        hairline = h - 4 if k in ["rug", "c"] else h - 6
        poly(
            im,
            SS,
            (2, 6),
            (ww - 3, 5),
            (ww - 2, 8),
            (ww - 3, h - 3),
            (ww - 5, h - 1),
            (4, h - 1),
            (2, h - 4),
        )
        poly(
            im,
            SB,
            (ww - 5, h - 5),
            (ww - 3, h - 6),
            (ww - 3, h - 3),
            (ww - 5, h - 2),
            (ww - 6, h - 2),
        )
        poly(
            im,
            HD,
            (0, 4),
            (2, 2),
            (ww // 2, 0),
            (ww - 4, 0),
            (ww - 2, 2),
            (ww - 1, 5),
            (ww - occ, 7),
            (ww - occ - 1, hairline),
            (5, hairline + 2),
            (2, hairline + 1),
            (1, hairline - 1),
        )
        poly(
            im,
            HM,
            (1, 4),
            (3, 2),
            (ww - 5, 1),
            (ww - 3, 2),
            (ww - 4, 4),
            (ww // 2, 5),
            (3, 7),
            (2, 7),
        )
        if k == "coach":
            line(im, HL, (2, 5), (4, 2), (6, 1))
            line(im, HL, (6, 4), (9, 1))
            line(im, HM, (3, 7), (5, 9), (ww - 5, 8))
            dot(im, ww - 3, 4, HL)
        if k == "rug":
            for x, y in [
                (1, 3),
                (4, 1),
                (7, 2),
                (9, 1),
                (2, 7),
                (5, 5),
                (4, 9),
                (8, 8),
            ]:
                dot(im, x, y, HL)
                dot(im, x + 1, y + 1, HM)
            dot(im, 0, 7, HD)
            dot(im, 1, 9, HM)
            dot(im, ww - 4, hairline + 1, HD)
        if k == "c":
            line(im, HL, (1, 5), (3, 3), (6, 2))
            line(im, HM, (4, 8), (6, 5), (9, 4))
            dot(im, 3, hairline + 2, HD)
        if k == "a":
            line(im, HM, (1, 5), (3, 3), (6, 2))
        if k == "b":
            line(im, HM, (2, 7), (ww - 5, 7), (ww - 3, 6))
            line(im, SS, (3, 9), (ww - 4, 8))
            dot(im, ww // 2, 2, HM)
        if view == 3:
            poly(
                im,
                SS,
                (ww - 4, 7),
                (ww - 3, 5),
                (ww - 2, 6),
                (ww - 1, 8),
                (ww - 2, 9),
                (ww - 2, 11),
                (ww - 4, 12),
            )
            dot(im, ww - 4, 8, SL)
            dot(im, ww - 3, 8, SB)
            dot(im, ww - 3, 9, SS)
            dot(im, ww - 2, 10, SB)
            if k in ["a", "b", "rug"]:
                line(im, I, (ww - 5, 6), (ww - 2, 6), (ww - 1, 7))
        else:
            dot(im, 1, h - 6, SB)
            dot(im, ww - 2, h - 6, SB)
            dot(im, 2, h - 4, SD)
        return im
    if view in [0, 1, 2]:
        # Pixel-scale eye-line repairs survive the lower-resolution framebuffer.
        ww, hh = im.size
        ey = {"coach": 7, "rug": 8, "a": 7, "b": 6, "c": 8}[k]
        if k in ["a", "b", "rug"]:
            if view == 0:
                for left, right in [(2, ww // 2 - 1), (ww // 2 + 1, ww - 2)]:
                    line(im, I, (left, ey - 1), (right, ey - 1))
                    dot(im, left, ey, I)
                    dot(im, right, ey, I)
                    dot(im, left + 1, ey, GM if k == "b" else SL)
                    line(im, HD, (left + 1, ey + 1), (right - 1, ey + 1))
                dot(im, ww // 2, ey - 1, HD)
            else:
                line(im, I, (ww // 2 - 2, ey - 1), (ww - 2, ey - 1))
                dot(im, ww - 4, ey, D)
                dot(im, ww - 3, ey, GM if k == "b" else SL)
                dot(im, ww - 2, ey, I)
            if k == "a":
                line(
                    im,
                    HD,
                    (ww // 2 - 1 + (view != 0) * 2, hh - 4),
                    (ww // 2 + 1 + (view != 0) * 2, hh - 4),
                )
        if k == "coach":
            line(im, HM, (2, hh - 6), (3, hh - 3), (ww // 2, hh - 2))
            dot(im, ww // 2 + 1, hh - 2, HM)
            dot(im, ww // 2 - 1, hh - 3, HL)
            dot(im, 3, 2, HL)
        if k == "rug":
            for x, y in [(2, 3), (4, 1), (7, 2), (5, 4), (9, 4), (2, 6)]:
                dot(im, x, y, HL)
                dot(im, x + 1, y, HM)
        if k == "c":
            line(im, HM, (2, 4), (4, 2), (7, 1))
            dot(im, 4, 3, HL)
            dot(im, ww // 2 + 2, hh - 4, SL)
        if view == 2:
            dot(im, ww - 1, ey + 2, SB)
            dot(im, ww - 2, ey + 2, SL)
            dot(im, ww - 2, ey + 3, SS)
    return im


# Each torso mask follows the actual armhole, shirt hem and shoulder strap. All
# plate numbers are re-lettered AFTER direction/mirroring, including rear views.
# left/right outer shoulder, neck x, top, bottom, waist left/right.
TORS = {
    "coach": [(60, 97, 80, 34, 91, 60, 97), (61, 98, 81, 35, 91, 61, 98)],
    "rug": [(63, 95, 80, 43, 94, 61, 94), (61, 92, 80, 43, 94, 61, 93)],
    "a": [(59, 94, 80, 35, 90, 58, 94), (59, 95, 79, 36, 90, 60, 95)],
    "b": [(58, 95, 84, 32, 89, 56, 93), (60, 99, 77, 36, 90, 59, 98)],
    "c": [(58, 96, 83, 44, 102, 55, 96), (58, 94, 81, 46, 102, 56, 95)],
}
GLYPH = {
    "0": ["111", "101", "101", "101", "111"],
    "1": ["010", "110", "010", "010", "111"],
    "2": ["111", "001", "111", "100", "111"],
    "3": ["111", "001", "011", "001", "111"],
    "4": ["101", "101", "111", "001", "001"],
    "6": ["111", "100", "111", "101", "111"],
    "7": ["111", "001", "010", "010", "010"],
}
NUM = {"coach": "00", "rug": "1", "a": "03", "b": "24", "c": "7", "jolly": "6"}


def print_num(im, k, x, y, col):
    for j, n in enumerate(NUM[k]):
        for dy, row in enumerate(GLYPH[n]):
            for dx, v in enumerate(row):
                if v == "1":
                    dot(im, x + j * 4 + dx, y + dy, col)


def side_shirt(k):
    im = bare(14, 24)
    poly(
        im,
        UD,
        (4, 0),
        (8, 0),
        (10, 2),
        (10, 4),
        (12, 7),
        (13, 10),
        (12, 13),
        (10, 17),
        (10, 20),
        (11, 22),
        (8, 23),
        (1, 22),
        (1, 19),
        (2, 15),
        (1, 11),
        (0, 8),
        (1, 4),
    )
    poly(
        im,
        UM,
        (4, 1),
        (8, 1),
        (8, 4),
        (10, 6),
        (12, 10),
        (11, 13),
        (9, 17),
        (9, 20),
        (6, 21),
        (3, 20),
        (4, 15),
        (2, 10),
        (2, 5),
    )
    poly(im, UL, (7, 6), (9, 7), (10, 10), (9, 12), (7, 13), (8, 10))
    line(im, TD, (6, 0), (9, 2), (10, 5))
    # Broad cutaway armhole; front of ribcage projects beyond it.
    poly(im, SD, (3, 1), (6, 1), (7, 3), (6, 6), (4, 8), (2, 7), (2, 4))
    line(im, AM, (2, 7), (3, 10), (3, 13), (4, 16), (3, 20))
    line(im, UD, (11, 13), (7, 16))
    line(im, UL, (7, 19), (9, 18))
    line(im, UD, (2, 22), (9, 22))
    if k == "rug":
        line(im, AM, (5, 19), (6, 16), (6, 19))
        line(im, TD, (2, 10), (3, 13), (3, 18))
    return im


def jersey(k, view, mirror):
    if view == 2:
        im = side_shirt(k)
        return flip(im) if mirror else im
    rear = view >= 3
    obl = view in [1, 3]
    src = Image.open(BASE / (("back-" if rear else "") + k + ".png")).convert("RGBA")
    l, r, n, y, base, wl, wr = TORS[k][rear]
    h = base - y
    pts = [
        (l, y + 8),
        (l + 6, y + 4),
        (n - 5, y + 1),
        (n - 3, y + 5),
        (n + 4, y + 7),
        (r - 2, y + 4),
        (r, y + 7),
        (r - 1, y + 15),
        (r - 2, y + 21),
        (wr, base - 3),
        (wr - 1, base),
        (wl + 1, base),
        (wl, base - 4),
        (l + 2, y + 23),
        (l + 3, y + 16),
    ]
    # sample graphic cloth away from the busy print; deliberately leave negative space for new lettering
    masked = crop_mask(src, pts)
    w = (17 if obl else 20) + (1 if k == "coach" else -1 if k == "rug" else 0)
    hh = 23
    im = index(
        masked, k, (w, hh), [D, SD, SS, SB, SL, UD, UM, UL, AD, AM, AL, TD, TM, TL]
    )
    # Redraw armhole taper and collar anatomy, cloth folds, readable hems.
    cl = w // 2 + (2 if obl else 0)
    for yy in range(6, 19):
        for xx in range(2, w - 2):
            if im.getpixel((xx, yy)) and (2 < xx < w - 2 or yy > 8):
                dot(im, xx, yy, UM)
    for yy in range(6, 22):
        for xx in range(w):
            if im.getpixel((xx, yy)) and xx < max(2, 4 - (yy - 6) // 5):
                dot(im, xx, yy, UD)
    line(im, UL, (w - 4, 7), (w - 3, 10), (w - 3, 12))
    line(im, UD, (2, 15), (5, 18))
    line(im, UL, (w - 4, 17), (w - 7, 19))
    line(im, UD, (6, 20), (9, 19))
    line(im, UD, (2, 21), (w - 3, 22))
    line(im, AM, (1, 11), (2, 16), (1, 20))
    if not rear:
        poly(im, SS, (cl - 4, 2), (cl + 3, 2), (cl + 2, 4), (cl, 6), (cl - 2, 5))
        line(im, TM, (cl - 5, 2), (cl - 3, 5), (cl, 7), (cl + 3, 4), (cl + 3, 3))
        if k == "coach":
            line(im, TD, (cl - 4, 3), (cl - 2, 6), (cl, 9), (cl + 2, 6))
            dot(im, cl, 9, GM)
        if k == "rug":
            poly(im, AM, (2, 19), (3, 16), (4, 17), (5, 14), (5, 18), (7, 16), (6, 19))
    else:
        line(im, TM, (cl - 4, 2), (cl - 2, 3), (cl + 2, 3), (cl + 4, 2))
    if mirror:
        im = flip(im)
        cl = w - 1 - cl
    if k == "c" and not rear:
        x = cl - 2
        poly(im, TL, (x, 8), (x + 3, 8), (x + 3, 11), (x, 11))
        dot(im, x + 2, 9, UD)
    # Numerals are pinned as their own native-resolution cel at runtime.
    return im


# Canonical limb paint in bone space. Artist draws contour stations; (0,length)
# are the two articulation pins. Caps overlap, but do not acquire a ring outline.
def muscle(kind, k):
    im = bare(12, 22)
    profile = {
        "upper": [
            (2, 5, 7),
            (3, 3, 8),
            (5, 2, 9),
            (8, 2, 9),
            (11, 3, 9),
            (14, 3, 8),
            (17, 4, 8),
            (19, 4, 7),
            (20, 5, 7),
        ],
        "fore": [
            (1, 5, 7),
            (2, 4, 8),
            (4, 3, 8),
            (7, 3, 9),
            (10, 3, 8),
            (13, 4, 7),
            (16, 4, 7),
            (19, 5, 7),
            (20, 5, 6),
        ],
        "thigh": [
            (0, 4, 7),
            (2, 2, 9),
            (5, 1, 10),
            (8, 0, 10),
            (12, 1, 11),
            (14, 1, 10),
            (16, 3, 9),
            (18, 3, 8),
            (20, 4, 8),
            (21, 5, 7),
        ],
        "calf": [
            (0, 4, 7),
            (1, 3, 8),
            (4, 3, 8),
            (7, 3, 9),
            (9, 3, 9),
            (12, 4, 9),
            (15, 5, 8),
            (18, 5, 8),
            (20, 5, 7),
            (21, 5, 7),
        ],
    }[kind]
    pts = [(lo, y) for y, lo, hi in profile] + [
        (hi, y) for y, lo, hi in reversed(profile)
    ]
    poly(im, SS, *pts)
    if kind == "upper":
        poly(im, SB, (4, 3), (6, 2), (8, 4), (8, 7), (6, 10), (4, 11), (3, 8))
        poly(im, SL, (4, 4), (6, 3), (7, 5), (6, 7), (3, 8))
        poly(im, SB, (6, 10), (8, 8), (8, 12), (6, 16), (4, 17), (4, 15))
        line(im, SD, (8, 14), (7, 17))
        dot(im, 5, 18, SB)
    if kind == "fore":
        poly(
            im,
            SB,
            (4, 3),
            (6, 3),
            (8, 6),
            (7, 10),
            (5, 14),
            (5, 18),
            (4, 18),
            (4, 13),
            (3, 8),
        )
        line(im, SL, (4, 5), (4, 9), (5, 8))
        line(im, SD, (8, 9), (7, 12))
    if kind == "thigh":
        poly(im, SB, (2, 12), (9, 12), (8, 16), (7, 18), (5, 20), (4, 18), (3, 16))
        line(im, SL, (3, 14), (5, 16), (6, 16))
        dot(im, 4, 18, SL)
        poly(
            im,
            KD,
            *(
                [(lo, y) for y, lo, hi in profile if y <= 12]
                + [(1, 13), (4, 14), (10, 12)]
                + [(hi, y) for y, lo, hi in reversed(profile) if y <= 12]
            ),
        )
        poly(
            im,
            KM,
            (4, 1),
            (7, 1),
            (9, 5),
            (8, 7),
            (9, 10),
            (8, 11),
            (2, 12),
            (2, 9),
            (3, 6),
        )
        line(im, KL, (3, 5), (6, 3))
        line(im, KD, (6, 7), (4, 11))
        line(im, AM, (9, 3), (9, 6), (10, 11))
        line(im, TM if k in ["a", "b"] else KL, (2, 12), (4, 13), (9, 11))
    if kind == "calf":
        poly(
            im,
            SB,
            (4, 1),
            (6, 1),
            (8, 4),
            (7, 8),
            (6, 11),
            (5, 13),
            (4, 12),
            (4, 8),
            (3, 5),
        )
        line(im, SL, (4, 3), (4, 7))
        line(im, SD, (8, 10), (7, 13))
        poly(im, GD, (4, 13), (9, 12), (8, 18), (8, 21), (5, 21), (5, 17))
        poly(im, GM, (4, 13), (8, 13), (7, 17), (7, 20), (5, 20))
        line(im, GL, (5, 15), (5, 19))
        line(im, TM if k != "rug" else AM, (4, 13), (8, 13))
    return im


def palm(which):
    # Distal end oriented towards the ball / fingertip, proximal end towards wrist.
    im = bare(9, 10)
    if which == "open":
        poly(im, SS, (3, 1), (5, 1), (6, 3), (6, 5), (5, 7), (3, 7), (2, 6), (2, 3))
        poly(im, SB, (3, 1), (5, 1), (5, 3), (4, 5), (2, 5), (2, 3))
        line(im, SB, (2, 4), (1, 6), (0, 6))
        line(im, SB, (2, 6), (2, 8))
        line(im, SL, (3, 3), (4, 3))
        line(im, SS, (4, 6), (4, 9))
        line(im, SD, (6, 5), (6, 7))
    elif which == "release":
        poly(im, SB, (2, 0), (4, 1), (5, 3), (8, 4), (7, 5), (4, 5), (3, 4), (1, 3))
        line(im, SL, (4, 2), (7, 3))
        line(im, SS, (5, 5), (6, 7))
        line(im, SD, (7, 5), (8, 6))
    else:
        poly(im, SS, (2, 1), (5, 1), (7, 3), (7, 6), (5, 8), (2, 7), (1, 4))
        poly(im, SB, (3, 1), (5, 1), (6, 3), (5, 4), (2, 5), (2, 3))
        line(im, SL, (3, 2), (5, 3))
        dot(im, 6, 6, SD)
    return im


def shoe(view, k):
    im = bare(14, 9)
    if view in [1, 2, 3]:
        # Achille's notch, toe box, lace bridge, separate forefoot/heel, sole bevel.
        poly(
            im,
            FD,
            (1, 3),
            (2, 0),
            (4, 0),
            (4, 2),
            (6, 1),
            (7, 2),
            (7, 3),
            (9, 4),
            (12, 5),
            (13, 6),
            (13, 7),
            (11, 8),
            (1, 8),
            (0, 6),
        )
        poly(
            im,
            FM,
            (2, 3),
            (4, 4),
            (6, 2),
            (7, 4),
            (11, 5),
            (11, 6),
            (7, 6),
            (5, 5),
            (4, 7),
            (1, 6),
        )
        line(im, FL, (2, 2), (3, 3))
        line(im, GM, (6, 3), (7, 3))
        dot(im, 8, 4, GM)
        line(im, FL, (1, 7), (4, 7))
        line(im, GM, (6, 7), (12, 7))
        if view != 2:
            im = im.resize((11, 9), Image.Resampling.NEAREST)
    else:
        poly(
            im,
            FD,
            (4, 1),
            (5, 0),
            (6, 1),
            (8, 0),
            (9, 2),
            (9, 4),
            (10, 6),
            (10, 7),
            (8, 8),
            (4, 8),
            (3, 7),
            (3, 4),
        )
        poly(im, FM, (4, 2), (6, 3), (8, 2), (8, 5), (9, 6), (8, 7), (4, 6))
        line(im, FL, (4, 7), (9, 7))
        line(im, GD if view == 0 else FM, (5, 4), (8, 4))
        if view == 0:
            line(im, GM, (5, 3), (7, 3))
            dot(im, 7, 5, GL)
        else:
            line(im, GM, (5, 2), (8, 2))
            line(im, FL, (6, 4), (7, 5))
        im = im.crop((3, 0, 11, 9))
    return im


def robot_head(view):
    im = bare(13 if view != 2 else 11, 13)
    w = im.width
    poly(
        im,
        HD,
        (1, 4),
        (3, 2),
        (8, 2),
        (w - 2, 3),
        (w - 1, 5),
        (w - 2, 10),
        (w - 4, 12),
        (3, 12),
        (1, 10),
    )
    poly(im, HM, (2, 4), (3, 3), (w - 3, 3), (w - 2, 5), (w - 3, 10), (4, 10), (2, 8))
    line(im, HL, (3, 3), (7, 3))
    line(im, GM, (5, 1), (5, 3))
    dot(im, 5, 0, TM)
    if view < 3:
        poly(im, D, (3 if view else 1, 5), (w - 1, 5), (w - 2, 8), (3, 8))
        line(im, TM, (5 if view else 2, 6), (w - 3, 6))
        dot(im, w - 3, 6, GL)
        line(im, HD, (5, 10), (w - 4, 10))
    else:
        line(im, HD, (3, 6), (w - 3, 6))
        line(im, TD, (3, 7), (6, 7))
    return im


def robot_shirt(view, mirror):
    if view == 2:
        return flip(side_shirt("jolly")) if mirror else side_shirt("jolly")
    w = 17 if view in [1, 3] else 20
    im = bare(w, 23)
    poly(
        im,
        UD,
        (3, 1),
        (6, 0),
        (w - 5, 0),
        (w - 2, 2),
        (w - 1, 6),
        (w - 3, 14),
        (w - 4, 19),
        (w - 3, 22),
        (2, 22),
        (3, 16),
        (0, 8),
    )
    poly(im, UM, (3, 3), (w - 4, 2), (w - 3, 8), (w - 6, 13), (5, 15), (3, 10))
    line(im, UL, (3, 3), (w - 6, 3))
    line(im, TD, (4, 17), (w - 5, 17))
    line(im, TD, (4, 20), (w - 5, 20))
    if mirror:
        im = flip(im)
    return im


plates = {}


def put(name, im):
    plates[name] = [im.width, im.height, base64.b64encode(im.tobytes()).decode()]


for k in IDS:
    num = bare(len(NUM[k]) * 4 - 1, 5)
    print_num(num, k, 0, 0, AM if k in ["rug", "c"] else TM)
    put(k + "/number", num)
    for v in range(5):
        h = robot_head(v) if k == "jolly" else person_head(k, v)
        put(f"{k}/h{v}", h)
        for mir in range(2 if v in [1, 2, 3] else 1):
            im = robot_shirt(v, mir) if k == "jolly" else jersey(k, v, mir)
            put(f"{k}/s{8-v if mir else v}", im)
for kind in ["upper", "fore", "thigh", "calf"]:
    for k in (IDS if kind in ["thigh", "calf"] else ["coach"]):
        put((k + "/" if kind in ["thigh", "calf"] else "") + kind, muscle(kind, k))
for v in range(5):
    put("shoe" + str(v), shoe(v, "coach"))
for kind in ["open", "release", "fist"]:
    put(kind, palm(kind))
OUT.write_text(json.dumps(plates, separators=(",", ":")) + "\n")
print(len(plates), "indexed cels;", OUT.stat().st_size, "bytes")
