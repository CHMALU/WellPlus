# Mapa plików

- `src/dane/modele.ts` — modele, rozmiary, etykieta UE (jedyne źródło danych opon); `indeksy.ts` — tabela LI/SI;
  `tlumaczenia.ts` — en/de danych opon (cechy z katalogu, osie, zastosowania, warianty bieżnika), `opisDanych(j)`.
- `src/i18n/` — `jezyki.ts` (pl/en/de, lokale, x-default), `sciezki.ts` (adresy stron w językach, segmenty
  `opony-ciezarowe`/`truck-tyres`/`lkw-reifen`, rozpoznanie strony z adresu), `slownik.tsx` (typ `Slownik`,
  `slownik(j)`), `pl.tsx`/`en.tsx`/`de.tsx` (teksty), `liczebniki.ts` (formy liczebników, Intl.PluralRules).
- `src/lib/strona.ts` — adres strony, dane importera, katalog PDF; `format.ts` — zapis rozmiarów, liczby i cale
  w języku, odmiana, kotwice; `typografia.ts` — twarde spacje (sierotki pl, liczba–jednostka); `seo.ts` — canonical,
  hreflang, Open Graph, metadane layoutu; `daneStrukturalne.ts` — JSON-LD (WebSite, Organization, Product,
  BreadcrumbList); `fonty.ts` — Poppins + Barlow (wspólne dla root layoutów).
- `src/widoki/` — strony z parametrem języka: `Uklad` (html/body, nagłówek, stopka), `Glowna`, `Rozmiary`,
  `Model` (+ `metadaneModelu`), `NieZnaleziono` (404).
- `src/app/` — `(pl)/` (root layout pl, `page.tsx`, `opony-ciezarowe/page.tsx`, `opony-ciezarowe/[model]/page.tsx`),
  `[lang]/` (root layout en/de, `page.tsx`, `[lista]/page.tsx`, `[lista]/[model]/page.tsx`), `global-not-found.tsx`
  (404 → `out/404.html`), `sitemap.ts`, `robots.ts`, `globals.css` (tokeny `@theme`).
- Poradnik (tylko pl): `src/dane/poradnik.ts` (artykuły w Markdown + teksty interfejsu), `src/lib/markdown.tsx`
  (renderer), `src/widoki/Poradnik.tsx` (lista i artykuł), trasy `src/app/(pl)/poradnik/`; źródła: `docs/poradnik-zrodla.md`.
- `src/components/` — `SliderBieznikow` (slider modeli na głównej, klient: ARIA tabs, strzałki, przeciąganie, hash `#power-x` i grupy `#na-trase`, `#na-budowe`), `Zastosowania` (dwa wejścia „Na trasę i na budowę” na głównej + lista grup slidera), `Strona` (React
  ViewTransition wokół treści strony), `NaglowekPrzyklejony` (klient: tło po przewinięciu), `PrzelacznikJezyka`
  (klient: PL/EN/DE do odpowiednika strony), `OponaNaKole` (opona na białej karcie), `TabelaRozmiarow` (tabela,
  na telefonie wiersze), `KatalogRozmiarow` (filtr osi, klient), `Kontakt`, `Legenda`, `KlasaEU`, `Obraz`
  (`<picture>` AVIF/WebP), `Naglowek`, `Stopka`, `LinkNawigacji`.
- `scripts/` — `obrazy.mjs` (sharp), `portal.mjs` (warstwy pierwszego ekranu z okładki katalogu → `zasoby/obrazy/hero-*.webp`, uruchamiany ręcznie), `po-buildzie.mjs` (linki, title, description, canonical, h1, lang, hreflang,
  OG, JSON-LD, sitemap), `apache-test.sh` (Docker httpd + test `.htaccess`, adresy pl/en/de), `zrzuty.mjs`
  (Playwright + axe), `ruch.mjs` (ruch, kotwice, en/de, przełącznik), `og.py` (OG pl/en/de i ikony),
  `wdrozenie.sh` (wydania, kopia, powrót, `--dry-run`).
- `public/.htaccess` — adresy bez `.html`, 301 ze starych adresów, cache, 404; `public/og/` (pl), `public/og/en/`,
  `public/og/de/` — obrazy udostępniania.
- `zasoby/` — obrazy źródłowe (opony z katalogu PDF, zdjęcia z katalogu 2023, zdjęcie siedziby), logo i znak marki;
  `zasoby/biblioteka/` — biblioteka materiałów marki (największe oryginały, opisane źródła w `README.md`).
- `docs/porownanie/` — porównanie czterech wersji (stara, v1, v2, v3): `index.html` + zrzuty; `scripts/porownanie.sh`
  (podgląd na portach 8101–8104) i `scripts/porownanie.mjs` (zrzuty).
- `docs/` — `SPEC.md` (z decyzjami wersji językowych), `PLAN.md`, `design/kierunek.md`, `zrzuty/`, `lighthouse/`.
