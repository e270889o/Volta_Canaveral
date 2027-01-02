"""Comparar dos series de capturas locales de bench.mjs por píxel."""
from pathlib import Path
import sys
import numpy as np
from PIL import Image

light = "--light" in sys.argv
ref, *variants = [Path(arg) for arg in sys.argv[1:] if arg != "--light"]
files = sorted(p.name for p in ref.glob("*.png"))
if not files or not variants:
    raise SystemExit("Indica una referencia con capturas y al menos una variante")
for folder in variants:
    assert sorted(p.name for p in folder.glob("*.png")) == files
    print(folder)
    for name in files:
        images = [np.asarray(Image.open(path/name).convert("RGB"), dtype=np.int16)
                  for path in (ref, folder)]
        assert images[0].shape == images[1].shape
        delta = np.abs(images[0] - images[1])
        if light:
            values = []
            for image in images:
                # Luma de pantalla, no iluminancia física. Recorte central
                # para reducir la influencia del cielo y del pavimento.
                h, w = image.shape[:2]
                y = image[h//4:3*h//4, w//4:3*w//4] @ [.2126, .7152, .0722]
                values.append(round(y.mean(), 2))
            print(name, *values, "p99 delta", np.percentile(delta.max(axis=2), 99))
            continue
        print(name, "media", round(delta.mean(), 4), "máxima", delta.max(),
              "píxeles con diferencia > 3", (delta.max(axis=2) > 3).sum())
