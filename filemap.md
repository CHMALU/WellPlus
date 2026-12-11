# Mapa plików

- `src/dane/modele.ts` — modele, rozmiary, etykieta UE (jedyne źródło danych opon); `indeksy.ts` — tabela LI/SI.
- `src/lib/strona.ts` — adres strony, dane importera, katalog PDF; `format.ts` — zapis rozmiarów, odmiana, kotwice;
  `typografia.ts` — twarde spacje (sierotki, liczba–jednostka).
- `src/app/` — `page.tsx` (główna), `opony-ciezarowe/page.tsx` (wszystkie rozmiary),
  `opony-ciezarowe/[model]/page.tsx` (szablon modelu), `not-found.tsx`, `sitemap.ts`, `robots.ts`,
  `layout.tsx` (font Barlow, meta, nagłówek, stopka), `globals.css` (tokeny `@theme`).
- `src/components/` — `ModeleRzad` (rząd opon na głównej), `TabelaRozmiarow` (tabela, na telefonie wiersze),
  `KatalogRozmiarow` (filtr osi, klient), `Kontakt`, `Legenda`, `KlasaEU`, `Obraz` (`<picture>` AVIF/WebP),
  `Naglowek`, `Stopka`.
- `scripts/` — `obrazy.mjs` (sharp), `po-buildzie.mjs` (linki, title, description, canonical, h1),
  `apache-test.sh` (Docker httpd + test `.htaccess`), `zrzuty.mjs` (Playwright + axe), `og.py` (OG i ikony),
  `wdrozenie.sh` (wydania, kopia, powrót, `--dry-run`).
- `public/.htaccess` — adresy bez `.html`, 301 ze starych adresów, cache, 404.
- `zasoby/` — obrazy źródłowe (opony z katalogu PDF, zdjęcie siedziby), logo i znak marki.
- `docs/` — `SPEC.md`, `PLAN.md`, `design/kierunek.md`, `zrzuty/`, `lighthouse/`.
