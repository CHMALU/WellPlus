# Spec: nowa strona well-plus.pl (2026-12)

## Cel
Wizytówka marki opon ciężarowych WellPlus prowadzona przez importera (Hurtownia Ogumienia i Szyb Chmal sp.j., Żary).
Zastępuje statyczny HTML z 2023 (gałąź `legacy`, tag `legacy-2023`). Ma wyglądać świeżo i po ludzku, nie jak
wygenerowana przez AI (proces: skill `ui-bez-slopu`, kierunek w `docs/design/kierunek.md`).

## Odbiorca i zadania
- Właściciel floty, zaopatrzeniowiec, serwis opon, kierowca: zobaczył WellPlus w ofercie i sprawdza markę.
- Zadania: dobrać bieżnik do osi; sprawdzić, czy jest rozmiar, z jakim indeksem i etykietą UE; zadzwonić albo
  napisać do importera; pobrać katalog PDF.
- Często na telefonie (plac, warsztat).

## Zakres
- `/` marka, modele według osi, skrót wyszukiwarki rozmiarów, o marce, kontakt.
- `/opony-ciezarowe` wszystkie rozmiary w jednej tabeli (grupy po średnicy obręczy, filtr osi). Adres zostaje
  ze starej strony.
- `/opony-ciezarowe/<model>` strona modelu z jednego szablonu i danych (`src/dane/modele.ts`).
- 404, sitemap.xml, robots.txt, OG, JSON-LD (Organization, Product bez cen).
- Katalog PDF producenta (2023) do pobrania.
- Wersje językowe (od 2026-12-12): pl bez prefiksu (adresy bez zmian), en pod `/en` (`/en/truck-tyres`,
  `/en/truck-tyres/<model>`), de pod `/de` (`/de/lkw-reifen`, `/de/lkw-reifen/<model>`). Przełącznik PL/EN/DE
  w nagłówku prowadzi do odpowiednika strony; bez automatycznych przekierowań po języku przeglądarki.

## Poza zakresem
- Formularz kontaktowy (stary szedł przez EmailJS) — decyzja Dawida; teraz telefon i e-mail.
- Ceny, sklep, dostępność na stanie.

## Dane i treść
- Wartości techniczne: katalog producenta 2023 (PDF). Zestaw modeli i opisy: stara strona. Bez rozmiarów
  „Developing”. Brak wartości w katalogu = puste pole, nic nie dopisujemy.
- Nic nie zmyślamy o firmie ani produktach. Braki i sprzeczności idą do listy decyzji
  (`~/Projects/prywatne/sesje-w-tle/stan/wizytowki.md`).

## Technika
- Next.js 16.5 (App Router), `output: 'export'`, `trailingSlash: false` → `out/<ścieżka>.html`.
- Apache na serwerze: `.htaccess` (adresy bez `.html`, 301 ze starych adresów, cache, 404).
- Obrazy: `scripts/obrazy.mjs` (sharp) → AVIF/WebP w kilku szerokościach + manifest; komponent `<Obraz>`.
- Fonty przez `next/font` (pliki w buildzie, bez Google w przeglądarce).
- Tailwind 4, tokeny w `src/app/globals.css` (`@theme`, domyślna paleta wyłączona).
- Bez JS tam, gdzie niepotrzebny; filtr tabeli działa bez JS (pokazuje wszystko).

## Jakość (warunek „gotowe”)
- `npm run build` i `npm run lint` bez błędów.
- Zrzuty desktop 1440 i telefon 390 każdej podstrony (`npm run zrzuty` → `docs/zrzuty/`).
- axe (WCAG 2.1 A/AA) bez naruszeń; Lighthouse nowej (lokalnie) i starej (produkcja) w `docs/lighthouse/`.
- Przegląd skillem ui-bez-slopu (skan + checklista + ocena zrzutów świeżym okiem).
- Skrypt wdrożenia z `--dry-run` i rollbackiem, sprawdzony na katalogu lokalnym; na serwerze uruchamia Dawid.

## Decyzje do potwierdzenia przez Dawida (wersje językowe, 2026-12-12, przyjęte tymczasowo)
1. **x-default → en** (`X_DEFAULT` w `src/i18n/jezyki.ts`): przeglądarki w innych językach dostają wersję
   angielską. Alternatywa: pl.
2. **Teksty EN i DE do przejrzenia przez native speakera z branży oponiarskiej** (`src/i18n/en.tsx`,
   `src/i18n/de.tsx`, `src/dane/tlumaczenia.ts`). Cechy en są z katalogu producenta (po angielsku) z poprawioną
   pisownią, de przetłumaczone z en.
3. **Przetłumaczone segmenty adresów**: `truck-tyres`, `lkw-reifen`; slug modelu jak w pl. Kotwice też w języku
   strony (`/en#models`, `/de#modelle`, `#rim-22-5`, `#felge-22-5`); kotwice rozmiarów (`#r-315-80r22-5`)
   wspólne.
4. **en/de bez zdania o obsłudze w tych językach**: tylko fakt (importer w Polsce, Żary, telefon i e-mail).
   Jeśli importer obsługuje klientów po angielsku lub niemiecku, można to dopisać.
5. **Hasło marki**: en „Tyres? Only WellPlus”, de „Wenn Reifen, dann nur WellPlus” (pl „Jeśli opony, to tylko”).
6. **Nagłówek węższy niż 1024 px**: żeby zmieścić przełącznik w jednym rzędzie, poniżej 768 px nie ma linku
   „Modele” (modele są na pierwszym ekranie głównej i na stronach modeli), poniżej 388 px także „Rozmiary”;
   „Kontakt”, napis „Importer” przy numerze, logo 28 px i odstępy 40 px od 1024 px.
7. **Tytuły pl bez zmian** („POWER S, opona na oś prowadzącą | WellPlus”); en/de według wzoru
   „POWER S – steer axle truck tyre | WellPlus”. Ujednolicenie pl („POWER S – opona ciężarowa na oś
   prowadzącą”) do decyzji.
8. **Jedna strona 404 po polsku** z odnośnikami do /en i /de (Apache ma jeden `ErrorDocument`).

## Poradnik i linki do sklepów (decyzje Dawida 2026-12-13)
- Poradnik `/poradnik` (bez dat, to nie blog): 2 artykuły po polsku, `src/dane/poradnik.ts` (Markdown,
  `src/lib/markdown.tsx`), źródła faktów w `docs/poradnik-zrodla.md`. Tematy inne niż na maxxopony.pl (ten sam tekst
  na dwóch domenach to duplikat): dobór bieżnika do trasy (regionalny / on-off), kiedy wymienić oponę. Linki artykuł →
  modele i rozmiary, ze stron modeli (pl) „Z poradnika”, w stopce (pl). JSON-LD Article + BreadcrumbList, w sitemapie
  bez hreflang. **EN/DE bez poradnika** (canonical bez hreflang; przełącznik prowadzi na główną en/de);
  tłumaczenia poradnika to opcja na później.
- „Gdzie kupić” w sekcji kontaktu (wszystkie języki): firmy → oponyipc.pl (portal B2B), klienci indywidualni →
  zielonaopona.pl, kategoria opon ciężarowych (marki WellPlus i MÄXX w filtrach, sprawdzone 2026-12-13). W stopce
  opisowy link do importera (chmal.pl). Uwaga: zielonaopona.pl to stary sklep (PHP 5.6, odpowiedź ok. 3 s).
- Do zrobienia poza tym repo (nie ruszane): linki w drugą stronę z chmal.pl, oponyipc.pl i zielonaopona.pl do
  well-plus.pl (np. przy marce WellPlus), tylko tam, gdzie pomagają klientowi.
- Po niezależnym przeglądzie 13.12 zrobione: tabele poradnika na telefonie jako bloki „kolumna: wartość”, ostre
  zdjęcia kart zastosowań na telefonie (`sizes`), „on/off road” zamiast „(w katalogu: on&off road)”, karty „Z poradnika”
  jak na liście poradnika („Czytaj”), linki „Gdzie kupić” z domeną na początku i dopiskiem o języku w en/de, twarde
  spacje w nazwie importera, `#kontakt` w artykułach. Do decyzji Dawida (niezrobione): okruszki strony modelu
  („Rozmiary”) a aktywne „Modele” w nagłówku; poradnik tylko w stopce; czarno-białe zdjęcia kart; hasło EN
  „Tyres? Only” (native speaker).

