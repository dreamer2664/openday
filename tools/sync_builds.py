#!/usr/bin/env python3
"""
Sincronizza TUTTE le build del gioco con un solo comando (§2.7 della review esterna).

Unica sorgente (index.html + src/) = versione NUOVA (personaggi 46px). La build
VECCHIA (personaggi 32x36) è immagazzinata come artifact precompilato e
self-contained in `old_build/` e viene servita come versione PRINCIPALE.

Scopo dell'ordinamento (richiesto):
  - la versione VECCHIA (personaggi piccoli) è la pagina principale al root
    (docs/index.html ...);
  - la versione NUOVA (personaggi 46px) è in una cartella dedicata docs/nuova/.

Questo script:
  1. rigenera la build NUOVA (build_bundle -> release/ + AVVIA_GIOCO*.html);
  2. monta la NUOVA in docs/nuova/;
  3. monta la VECCHIA (old_build/) in docs/ (root);
  4. verifica che ogni copia sia identica alla sorgente (md5).

  python3 tools/sync_builds.py

Output:
  release/index.html, AVVIA_GIOCO.html        (build standalone 100% offline)
  AVVIA_GIOCO_PC_V3.html                      (layout desktop / kiosk)
  AVVIA_GIOCO_MOBILE_V3.html                  (controlli touch sempre attivi)
  docs/index.html, docs/AVVIA_GIOCO_PC_V3.html, docs/AVVIA_GIOCO_MOBILE_V3.html  (VECCHIA)
  docs/nuova/index.html, docs/nuova/AVVIA_GIOCO_PC_V3.html, docs/nuova/AVVIA_GIOCO_MOBILE_V3.html  (NUOVA)
"""

import filecmp
import os
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))

import build as build_mod  # noqa: E402


# Copie della build NUOVA (generata da build_bundle) in docs/nuova/
NUOVA_FILES = [
    "index.html",
    "AVVIA_GIOCO_PC_V3.html",
    "AVVIA_GIOCO_MOBILE_V3.html",
    "LEGGIMI.md",
]

# Copie della build VECCHIA (artifact precompilato, self-contained) in docs/ (root)
VECCHIA_FILES = [
    "index.html",
    "AVVIA_GIOCO_PC_V3.html",
    "AVVIA_GIOCO_MOBILE_V3.html",
    "LEGGIMI.md",
]


def mount(src_dir, dst_dir, files):
    """Copia `files` da src_dir in dst_dir, creando la cartella se serve."""
    os.makedirs(dst_dir, exist_ok=True)
    for fn in files:
        s = os.path.join(ROOT, src_dir, fn)
        d = os.path.join(ROOT, dst_dir, fn)
        if not os.path.exists(s):
            raise FileNotFoundError(f"sorgente mancante: {s}")
        shutil.copyfile(s, d)


def verify(src_dir, dst_dir, files):
    bad = []
    for fn in files:
        s = os.path.join(ROOT, src_dir, fn)
        d = os.path.join(ROOT, dst_dir, fn)
        if not os.path.exists(d) or not filecmp.cmp(s, d, shallow=False):
            bad.append(f"{src_dir}/{fn} != {dst_dir}/{fn}")
    return bad


def main():
    # 1. build NUOVA
    build_mod.build_bundle()

    # 1b. §6 N1: pagina accessibile "Ripasso EIPASS" generata dai dati del gioco
    import subprocess
    subprocess.run(
        ["node", os.path.join(ROOT, "tools", "genera_ripasso.mjs")],
        check=True,
    )

    # 1c. §6 P10: CHANGELOG pubblico coerente con la versione del gioco
    CHANGELOG = os.path.join(ROOT, "CHANGELOG.md")
    if os.path.exists(CHANGELOG):
        shutil.copy2(CHANGELOG, os.path.join(ROOT, "docs", "CHANGELOG.md"))
    else:
        print("AVVERTENZA: CHANGELOG.md non trovato")

    # 2. monta la build NUOVA (release/ + root) in docs/nuova/
    #    build_bundle crea: release/index.html, AVVIA_GIOCO.html (root),
    #    AVVIA_GIOCO_PC_V3.html, AVVIA_GIOCO_MOBILE_V3.html (root).
    #    LEGGIMI.md non è generato da build_bundle; è identico in entrambe le
    #    versioni, lo prendiamo da old_build/.
    mount("release", "docs/nuova", ["index.html"])
    for fn in ("AVVIA_GIOCO_PC_V3.html", "AVVIA_GIOCO_MOBILE_V3.html"):
        shutil.copyfile(
            os.path.join(ROOT, fn),
            os.path.join(ROOT, "docs/nuova", fn),
        )
    shutil.copyfile(
        os.path.join(ROOT, "old_build", "LEGGIMI.md"),
        os.path.join(ROOT, "docs/nuova", "LEGGIMI.md"),
    )
    # §6 N1/P10: ripasso.html e CHANGELOG.md serviti anche nella NUOVA
    for fname in ("ripasso.html", "CHANGELOG.md"):
        spath = os.path.join(ROOT, "docs", fname)
        if os.path.exists(spath):
            shutil.copy2(spath, os.path.join(ROOT, "docs/nuova", fname))

    # 3. monta la build VECCHIA (old_build/) in docs/ (root principale)
    mount("old_build", "docs", VECCHIA_FILES)

    # 4. verifica coerenza
    bad = verify("old_build", "docs", VECCHIA_FILES)
    bad += verify("release", "docs/nuova", ["index.html"])
    for fn in ("AVVIA_GIOCO_PC_V3.html", "AVVIA_GIOCO_MOBILE_V3.html"):
        if not filecmp.cmp(
            os.path.join(ROOT, fn), os.path.join(ROOT, "docs/nuova", fn), shallow=False
        ):
            bad.append(f"{fn} != docs/nuova/{fn}")
    if not filecmp.cmp(
        os.path.join(ROOT, "old_build", "LEGGIMI.md"),
        os.path.join(ROOT, "docs/nuova", "LEGGIMI.md"),
        shallow=False,
    ):
        bad.append("old_build/LEGGIMI.md != docs/nuova/LEGGIMI.md")
    if bad:
        print("COPIE DIVERGENTI:")
        for b in bad:
            print("  " + b)
        sys.exit(1)
    print("\nBuild sincronizzate: root=VECCHIA (32x36), docs/nuova=NUOVA (46px).")


if __name__ == "__main__":
    main()
