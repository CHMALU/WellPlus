# Plan (2026-12-11)

1. [x] Stan produkcji na `legacy` + tag `legacy-2023` (serwer był nowszy od GitHuba).
2. [x] Dane z katalogu 2023 zweryfikowane z tabelami (render PDF), opisy ze starej strony → `src/dane/modele.ts`.
3. [x] Obrazy źródłowe: opony z PDF (z kanałem alfa), zdjęcia z katalogu → `zasoby/obrazy/`; potok `scripts/obrazy.mjs`.
4. [x] Kierunek wizualny (`docs/design/kierunek.md`), tokeny, fonty.
5. [x] Strony: `/`, `/opony-ciezarowe`, `/opony-ciezarowe/[model]`, 404; SEO (metadata, OG, sitemap, robots, JSON-LD).
6. [x] `.htaccess` (adresy bez `.html`, 301 starych adresów, cache).
7. [x] Weryfikacja: build, lint, axe, zrzuty, Lighthouse (stara i nowa), przegląd ui-bez-slopu świeżym okiem (18 uwag, poprawione w 8745b04).
8. [x] `scripts/wdrozenie.sh` (`--dry-run`, kopia, rollback) + test na katalogu lokalnym + README. Dry-run i status na serwerze (tylko odczyt) działają.
9. [x] Wersje językowe en i de + SEO (2026-12-12): root layouty `(pl)` i `[lang]`, widoki `src/widoki/`, słownik
   `src/i18n/`, tłumaczenia danych `src/dane/tlumaczenia.ts`, hreflang + x-default, pełny OG, JSON-LD (WebSite,
   Organization, Product, BreadcrumbList), sitemap z `xhtml:link`, kontrola w `scripts/po-buildzie.mjs`, testy
   adresów w `scripts/apache-test.sh`, `scripts/ruch.mjs` z /en i /de. Decyzje do potwierdzenia: `docs/SPEC.md`.
