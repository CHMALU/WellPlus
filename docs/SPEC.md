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

## Poza zakresem
- Formularz kontaktowy (stary szedł przez EmailJS) — decyzja Dawida; teraz telefon i e-mail.
- Ceny, sklep, dostępność na stanie.
- Wersje językowe.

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
