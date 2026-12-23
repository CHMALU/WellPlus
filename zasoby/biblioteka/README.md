# Biblioteka zdjęć i materiałów WellPlus

Zebrane 2026-12-12 (sesja wizytowki-v2) ze wszystkich dostępnych źródeł: stara strona (gałąź `legacy`, kopia
serwera `~/Projects/prywatne/sesje-w-tle/wizytowki/serwer/well-plus.pl/`), historia gita, katalog producenta 2023
(`public/katalog/wellplus-katalog-2023.pdf`, obrazy wyjęte `pdfimages`), katalog 2022 (`cgi-bin/assets/WELLPLUS.pdf`
na starej stronie, te same zdjęcia w mniejszej rozdzielczości), partycja Windowsa (`OneDrive/Pulpit/well plus`: ta
sama strona z 07.2023, nic nowego). Każdy plik w największej dostępnej rozdzielczości; zdjęcia bez przezroczystości
zapisane jako JPEG q93–95 (z PNG wyjętego z PDF), rendery z przezroczystością jako PNG.

Prawa: materiały producenta udostępnione importerowi do promocji marki (były na starej stronie i w katalogu
publikowanym na well-plus.pl).

## Zdjęcia (`zdjecia/`)
| Plik | Rozmiar | Źródło | Co widać | Uwagi |
|---|---|---|---|---|
| `okladka-2023-ciagnik-w-oponie.jpg` | 2516×3437 | katalog 2023, s. 1 (obraz 0) | czerwony ciągnik z naczepą jedzie przez wnętrze opony POWER S, autostrada, niebo | najmocniejsze zdjęcie marki; dół przechodzi w biel (pod tekst) |
| `trasa-noc-reflektory.jpg` | 2516×980 | katalog 2023, s. 2 (obraz 4) | ciągnik nocą, reflektory, niebieskie światło, ruch | panorama, filtr niebiesko-fioletowy |
| `trasa-zmierzch-ciagnik.jpg` | 2516×980 | katalog 2023 (obraz 18) | ciągnik z naczepą na pustej drodze o zmierzchu, fioletowe niebo | panorama |
| `trasa-swiatlo-ciagnik.jpg` | 2516×980 | katalog 2023 (obraz 32; obraz 64 to duplikat) | ciągnik w mgle i świetle, droga | panorama |
| `budowa-wywrotka-zmierzch.jpg` | 2516×980 | katalog 2023 (obraz 49; obraz 73 to duplikat) | wywrotka 3-osiowa na żwirze, zmierzch | do opon na budowę (POWER A, D+) |
| `budowa-wywrotka-czerwona.jpg` | 2516×980 | katalog 2023 (obraz 58) | czerwona wywrotka Scania, spod kół leci ziemia | do opon na budowę |
| `plakat-power-d-2023.jpg` | 1080×1920 | stara strona `css/main.jpg` (pierwszy ekran 2023, przycięty jako `main_krotki.jpg`) | srebrny ciągnik w słońcu, opona POWER D, logo | **tekst i logo wtopione** („POWERFUL CONTROL…”, „POWER D”): na stronie tylko wycinek z samą ciężarówką |

## Rendery opon
- `../obrazy/` (już używane w v1): `power-s-3-rowki.png`, `power-s-4-rowki.png`, `power-d-5-blokow.png`,
  `power-d-6-blokow.png`, `power-t.png`, `power-a.png`, `power-d-plus.png` — największe wersje z katalogu 2023
  (do 1155×1772, przezroczyste tło). Stara strona miała te same w 875–954 px szerokości.
- `rendery/katalog-s4-model-spoza-strony-1.png` (895×1371) i `rendery/katalog-s7-model-spoza-strony-2.png`
  (1066×1376): rendery z s. 4 i 7 katalogu, prawdopodobnie POWER T+ i POWER A+ (nie ma ich na stronie, decyzja 4
  z listy v1).

## Marka i inne
- `../marka/logo-1600.png`, `../marka/znak.png` (logo z SVG starej strony).
- `../obrazy/siedziba-zary.jpg` — budynek importera w Żarach (z chmal.pl).
- Stara strona: ikony `icon-szeroko.png`, `icon-wasko.png` (logo w dwóch szerokościach) i kształty dekoracyjne
  `assets/shapes/` (kropki, trójkąt, koło) — zostały na gałęzi `legacy`, nie kopiuję.

## Nie znaleziono
- Zdjęć opon WellPlus w użyciu u klientów (na aucie, w magazynie importera). Kilka zdjęć telefonem byłoby
  najlepszym materiałem (decyzja 9 z listy v1).

**Użycie w v2 (2026-12-12):** panoramy z katalogu trafiły do `zasoby/obrazy/` (`trasa-*`, `budowa-*`) po obróbce
`scripts/szarosc.py` (od 12.12 wieczorem): czysta, neutralna szarość z lekko podniesionym kontrastem; czerwień marki
tylko w interfejsie. Wcześniej `scripts/grafit.py` (fiolet → grafit, czerwień bez zmian): przegląd ocenił czerwoną
kabinę na szarym tle jako „color splash”, a ciepły ton jako mętny. Oryginały są tutaj.

**2026-12-23:** w `zasoby/obrazy/budowa-wywrotka.jpg` zamalowany fragment lustrzanego napisu („OЯ”) na chlapaczu; był
widoczny w kadrze „Znajdź swój rozmiar” na głównej. Oryginał w `zdjecia/budowa-wywrotka-czerwona.jpg` bez zmian. `trasa-noc.jpg` usunięte z
`zasoby/obrazy/` (nieużywane; oryginał: `zdjecia/trasa-noc-reflektory.jpg`).
