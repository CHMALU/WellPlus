# Mapa plików

- `src/dane/modele.ts` — modele, rozmiary, etykieta UE (jedyne źródło danych opon); `indeksy.ts` — tabela LI/SI.
- `src/lib/strona.ts` — adres strony, dane importera, katalog PDF; `format.ts` — zapis rozmiarów, odmiana, kotwice;
  `typografia.ts` — twarde spacje (sierotki, liczba–jednostka).
- `src/app/` — `page.tsx` (główna), `opony-ciezarowe/page.tsx` (wszystkie rozmiary),
  `opony-ciezarowe/[model]/page.tsx` (szablon modelu), `not-found.tsx`, `sitemap.ts`, `robots.ts`,
  `layout.tsx` (fonty Poppins + Barlow, meta, nagłówek, stopka), `globals.css` (tokeny `@theme`).
- `src/components/` — `WyborModelu` (półka modeli na głównej, klient: ARIA tabs, hash `#power-x`, kierunek wjazdu), `Strona` (React
  ViewTransition wokół treści strony), `NaglowekPrzyklejony` (klient: tło po przewinięciu), `OponaNaKole`
  (opona na białej karcie), `TabelaRozmiarow` (tabela, na telefonie wiersze),
  `KatalogRozmiarow` (filtr osi, klient), `Kontakt`, `Legenda`, `KlasaEU`, `Obraz` (`<picture>` AVIF/WebP),
  `Naglowek`, `Stopka`.
- `scripts/` — `obrazy.mjs` (sharp), `po-buildzie.mjs` (linki, title, description, canonical, h1),
  `apache-test.sh` (Docker httpd + test `.htaccess`), `zrzuty.mjs` (Playwright + axe), `og.py` (OG i ikony),
  `wdrozenie.sh` (wydania, kopia, powrót, `--dry-run`).
- `public/.htaccess` — adresy bez `.html`, 301 ze starych adresów, cache, 404.
- `zasoby/` — obrazy źródłowe (opony z katalogu PDF, zdjęcia z katalogu 2023, zdjęcie siedziby), logo i znak marki;
  `zasoby/biblioteka/` — biblioteka materiałów marki (największe oryginały, opisane źródła w `README.md`).
- `docs/porownanie/` — porównanie trzech wersji (stara, v1, v2): `index.html` + zrzuty; `scripts/porownanie.sh`
  (podgląd na portach 8101–8103) i `scripts/porownanie.mjs` (zrzuty).
- `docs/` — `SPEC.md`, `PLAN.md`, `design/kierunek.md`, `zrzuty/`, `lighthouse/`.
