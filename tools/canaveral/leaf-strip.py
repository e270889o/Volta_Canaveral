"""Empaquetar las celdas que usa el piloto sin reducir la resolución."""
from hashlib import sha256
from pathlib import Path
import json
from PIL import Image

source = Path("public/data/green-leaf.webp")
output = Path("work/canaveral")
output.mkdir(exist_ok=True, parents=True)
tiles = [1, 3, 5, 8, 11, 24, 25]  # planeB, lime, cherry, box, laurel, holm, holmB en src/green/mat.js
sheet = Image.open(source).convert("RGBA")
size = sheet.width // 4
assert sheet.size == (4 * size, 7 * size)
strip = Image.new("RGBA", (len(tiles) * size, size))
for i, tile in enumerate(tiles):
    x, y = tile % 4 * size, tile // 4 * size
    strip.paste(sheet.crop((x, y, x + size, y + size)), (i * size, 0))

path = output / "leaf-strip.webp"
strip.save(path, lossless=True, exact=True, method=5)
assert Image.open(path).convert("RGBA").tobytes() == strip.tobytes()
light = output / "leaf-light.webp"
strip.save(light, quality=96, method=6)
decoded = Image.open(light).convert("RGBA")
assert decoded.size == strip.size
assert decoded.getchannel("A").tobytes() == strip.getchannel("A").tobytes()
digest = lambda file: sha256(file.read_bytes()).hexdigest()
(output / "leaf-strip.json").write_text(json.dumps({
    "source": digest(source), "strip": digest(path), "light": digest(light), "tiles": tiles
}))
print(sheet.size, source.stat().st_size, strip.size, path.stat().st_size, light.stat().st_size)
