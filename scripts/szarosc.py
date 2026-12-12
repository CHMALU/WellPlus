# Użycie: python3 -I scripts/szarosc.py <źródło> <cel>. Zdjęcia z katalogu 2023 (fioletowy filtr producenta) na
# stronie v2: czysta, neutralna szarość z lekko podniesionym kontrastem; czerwień marki zostaje tylko w interfejsie
# (przegląd 2026-12-12: „grafit z czerwoną kabiną” czytał się jak color splash, różowy nalot jak muł).
import sys
from PIL import Image, ImageOps, ImageEnhance
src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("L")
im = ImageOps.autocontrast(im, cutoff=(0.5, 0.3))
im = ImageEnhance.Contrast(im).enhance(1.08)
im.convert("RGB").save(dst, quality=92)
