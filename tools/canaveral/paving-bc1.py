"""Generar bloques BC1 para el banco KTX2, sin modificar los WebP originales."""
import base64
import hashlib
import io
import json
import sys
from pathlib import Path
from PIL import Image

raw = Path("tools/canaveral/data/paving.json").read_bytes()
images = json.loads(raw)[:11]
size = int(sys.argv[1])
assert size in (512, 1024)
out = Path("work/canaveral")
out.mkdir(parents=True, exist_ok=True)
for part, layers in enumerate((images[:6], images[6:])):
    tiles = [Image.open(io.BytesIO(base64.b64decode(raw))).convert("RGBA") for raw in layers]
    if size == 512:
        for i, tile in enumerate(tiles):
            small = tile.resize((size, size), Image.Resampling.BOX)
            small.save(out / f"paving-{part*6+i}.webp", quality=94, method=5)
    with (out / f"paving-{size}-{part}.bc1").open("wb") as stream:
        width = size
        while width:
            for tile in tiles:
                image = tile.resize((width, width), Image.Resampling.BOX)
                buf = io.BytesIO()
                image.save(buf, format="DDS", pixel_format="DXT1")
                data = buf.getvalue()
                assert data[84:88] == b"DXT1" and len(data) == 128 + ((width+3)//4)**2 * 8
                stream.write(data[128:])
            width //= 2
(out / f"paving-{size}.sha256").write_text(hashlib.sha256(raw).hexdigest())
