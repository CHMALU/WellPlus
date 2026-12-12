# Użycie: python3 -I scripts/grafit.py <źródło> <cel> [k=0.12]. Zdjęcia z katalogu 2023 mają fioletowy filtr
# producenta, który gryzie się z czerwienią i różem marki; po obróbce zostaje grafit + czerwień (v2, 2026-12-12).
# Obróbka zdjęć z katalogu: odcienie niebieskie i fioletowe -> grafit (nasycenie x k), reszta bez zmian.
import sys
from PIL import Image, ImageChops, ImageFilter
src, dst, k = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 0.12
im = Image.open(src).convert("RGB")
h, s, v = im.convert("HSV").split()
# Hue w PIL 0-255: czerwień ~0/255, żółty ~43, zieleń ~85, cyjan ~128, niebieski ~170, fiolet ~200, magenta ~213.
def waga(x):
    if 110 <= x <= 225: return 255
    if 95 <= x < 110: return int((x - 95) / 15 * 255)
    if 225 < x <= 240: return int((240 - x) / 15 * 255)
    return 0
maska = h.point(waga).filter(ImageFilter.GaussianBlur(2))
s_nis = s.point(lambda x: int(x * k))
s2 = Image.composite(s_nis, s, maska)
wynik = Image.merge("HSV", (h, s2, v)).convert("RGB")
# Lekko ciepły grafit: odrobina czerwieni marki w cieniach (multiply z bardzo jasnym różem).
ton = Image.new("RGB", wynik.size, (255, 246, 244))
wynik = ImageChops.multiply(wynik, ton)
wynik.save(dst, quality=92)
