#!/usr/bin/env python3
"""Obrazy udostępniania (Open Graph 1200×630) i ikony strony. Uruchamiane ręcznie, wynik jest w repo.

    python3 -I scripts/og.py KATALOG_Z_FONTAMI [JĘZYKI]   # Barlow-Medium.ttf, Barlow-SemiBold.ttf (Google Fonts, OFL)

JĘZYKI: lista po przecinku, domyślnie „pl” (public/og/ + ikony); en i de trafiają do public/og/en/, public/og/de/
(napisy w języku strony, nazwy osi jak w src/dane/tlumaczenia.ts). Pillow czyta też .woff2 (plik może mieć
nazwę .ttf); dla en/de wystarcza podzbiór latin, bo napisy nie mają polskich znaków.

Źródła: zasoby/marka (logo i znak ze starej strony), zasoby/obrazy (rendery opon), dane z src/dane/modele.ts.
"""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

KORZEN = Path(__file__).resolve().parent.parent
FONTY = Path(sys.argv[1])
JEZYKI = (sys.argv[2] if len(sys.argv) > 2 else "pl").split(",")
PAPIER, TEKST, CICHY, MARKA = (250, 250, 249), (28, 25, 23), (87, 83, 78), (230, 0, 19)

modele = json.loads(subprocess.check_output(
    ["node", "--experimental-strip-types", "--no-warnings", "-e",
     "import('./src/dane/modele.ts').then(m=>console.log(JSON.stringify(m.MODELE)))"], cwd=KORZEN))
OS = {
    "pl": {"prowadząca": "oś prowadząca", "napędowa": "oś napędowa", "naczepa": "naczepa", "wszystkie": "wszystkie osie"},
    "en": {"prowadząca": "steer axle", "napędowa": "drive axle", "naczepa": "trailer", "wszystkie": "all positions"},
    "de": {"prowadząca": "Lenkachse", "napędowa": "Antriebsachse", "naczepa": "Trailerachse", "wszystkie": "Allposition"},
}
GLOWNA = {
    "pl": ("Opony ciężarowe\nWellPlus", f"{len(modele)} modeli, importer w Żarach"),
    "en": ("WellPlus\ntruck tyres", f"{len(modele)} models, importer in Poland"),
    "de": ("WellPlus\nLKW-Reifen", f"{len(modele)} Modelle, Importeur in Polen"),
}

def font(waga, rozmiar):
    return ImageFont.truetype(str(FONTY / f"Barlow-{waga}.ttf"), rozmiar)

def opona(nazwa, wys):
    im = Image.open(KORZEN / "zasoby/obrazy" / f"{nazwa}.png").convert("RGBA")
    im = im.crop(im.getbbox())
    return im.resize((round(im.width * wys / im.height), wys), Image.LANCZOS)

def plansza(tytul, podtytul, opony, wys_opony=470, stopien=76):
    c = Image.new("RGBA", (1200, 630), PAPIER + (255,))
    logo = Image.open(KORZEN / "zasoby/marka/logo-1600.png").convert("RGBA")
    logo = logo.resize((300, round(logo.height * 300 / logo.width)), Image.LANCZOS)
    c.alpha_composite(logo, (72, 72))
    d = ImageDraw.Draw(c)
    y = 250
    for linia in tytul.split("\n"):
        d.text((72, y), linia, font=font("SemiBold", stopien), fill=TEKST)
        y += round(stopien * 1.1)
    d.text((72, y + 14), podtytul, font=font("Medium", 34), fill=CICHY)
    d.rectangle((72, 560, 1128, 563), fill=MARKA)
    x = 1128
    # Opony od prawej krawędzi; muszą się zmieścić na prawo od tytułu.
    for n in reversed(opony):
        o = opona(n, wys_opony)
        x -= o.width
        c.alpha_composite(o, (x, 70))
        x -= 16
    return c.convert("RGB")

for jezyk in JEZYKI:
    wyj = KORZEN / "public/og" / ("" if jezyk == "pl" else jezyk)
    wyj.mkdir(parents=True, exist_ok=True)
    tytul, podtytul = GLOWNA[jezyk]
    plansza(tytul, podtytul, [m["zdjecia"][0]["obraz"] for m in modele[:2]], wys_opony=400, stopien=68).save(
        wyj / "wellplus.png", optimize=True)
    for m in modele:
        plansza(m["nazwa"], OS[jezyk][m["os"]], [m["zdjecia"][0]["obraz"]]).save(wyj / f"{m['slug']}.png", optimize=True)
    print(f"og {jezyk}:", sorted(p.name for p in wyj.iterdir() if p.is_file()))
if "pl" not in JEZYKI:
    sys.exit(0)

# Ikony: znak marki na białym kwadracie (czytelny także na ciemnym pasku kart).
znak = Image.open(KORZEN / "zasoby/marka/znak.png").convert("RGBA")
def ikona(bok, margines):
    c = Image.new("RGBA", (bok, bok), (255, 255, 255, 255))
    z = znak.copy(); z.thumbnail((bok - 2 * margines, bok - 2 * margines), Image.LANCZOS)
    c.alpha_composite(z, ((bok - z.width) // 2, (bok - z.height) // 2))
    return c
ikona(180, 22).convert("RGB").save(KORZEN / "public/apple-touch-icon.png", optimize=True)
ikona(512, 56).save(KORZEN / "public/icon-512.png", optimize=True)
ikona(64, 4).save(KORZEN / "public/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
