# well-plus.pl — CLAUDE.md

Strona marki opon ciężarowych WellPlus (importer: Hurtownia Ogumienia i Szyb Chmal, Żary). Next.js 16.5,
statyczny eksport do `out/`, wgrywany na Apache (serwer `chmal`, `~/domains/well-plus.pl/public_html`).
Spec: `docs/SPEC.md`, plan: `docs/PLAN.md`, mapa plików: `filemap.md`, kierunek wyglądu: `docs/design/kierunek.md`.
Stara strona: gałąź `legacy` (tag `legacy-2023`).

## Języki (od 2026-12-12)
- pl bez prefiksu (adresy z 2023 i 301 bez zmian), en `/en` (`/en/truck-tyres/<model>`), de `/de`
  (`/de/lkw-reifen/<model>`). Root layouty `src/app/(pl)` i `src/app/[lang]` (osobny `<html lang>`), strony
  w `src/widoki/` z parametrem języka, pliki tras cienkie; 404 w `src/app/global-not-found.tsx` (jedna, pl).
- Teksty interfejsu: słownik `src/i18n/{pl,en,de}.tsx` (typ `Slownik` w `slownik.tsx`; nowy tekst = klucz we
  wszystkich trzech, TypeScript pilnuje), adresy `src/i18n/sciezki.ts`, liczebniki `liczebniki.ts`. Tłumaczenia
  danych opon (cechy, osie, warianty): `src/dane/tlumaczenia.ts`; liczby tylko z `modele.ts`.
- SEO: `src/lib/seo.ts` (canonical, hreflang z x-default = en, pełny Open Graph), `src/lib/daneStrukturalne.ts`
  (JSON-LD). `scripts/po-buildzie.mjs` sprawdza lang, hreflang (zwrotność), OG, JSON-LD i sitemap.
- Poradnik (`/poradnik`) jest tylko po polsku (`src/dane/poradnik.ts`): bez hreflang, en/de bez odpowiednika.
- Polski tekst bez zmian przy pracy nad en/de; EN/DE czeka na native speakera (decyzje w `docs/SPEC.md`).

## Zasady
- Nic nie zmyślamy o produktach ani firmie. Dane opon tylko z `src/dane/modele.ts` (źródło w nagłówku pliku).
- Polszczyzna: „cudzysłowy”, półpauza w zakresach, twarda spacja po jednoliterowych spójnikach i między liczbą
  a jednostką (`nbsp` w danych, `&nbsp;` w JSX).
- Ciężkie polecenia (build, zrzuty, Lighthouse, `next dev`) przez
  `systemd-run --user --scope --slice=ciezkie.slice <polecenie>`.
- **Nie uruchamiaj `npm run wdrozenie` na serwerze** (bez `--dry-run`) bez zgody Dawida; pilnuje tego hook
  w `.claude/settings.json`.
- Commity bez atrybucji AI.

## Wygląd
Known model defaults (reviewed 2026-12-10) — do not use unless this project's design docs ask for them:
cream/off-white backgrounds near #F4F1EA, serif display with one italic accent word, terracotta near #D97757;
near-black with one acid accent; hairline "broadsheet" layouts with zero radius;
identical rounded cards with one radius and one soft shadow, cards inside cards;
tracked ALL-CAPS eyebrow labels, monospace for labels and ordinary numbers, "A · B · C" meta, "→" on links,
01/02/03 on non-sequences; Inter/Space Grotesk/Geist/Instrument Serif by reflex; purple/indigo gradients,
glows, pulsing dots, emoji icons; invented names, metrics and testimonials.
Swapping one default for another (cream -> sage, cards -> zero-radius hairlines) is not a fix.
Every visual decision must trace to this project's design direction; ask when it does not.
A report that something is fixed is not evidence: verify with a screenshot, a scan or a test.

Wyjątki projektu (v3, `docs/design/kierunek.md`): charakter starej strony z 2023 zachowany na prośbę właściciela:
ciepła biel z różowym tintem, Poppins (400 w nagłówkach, też tekst; Barlow w tabelach i danych), opona-brama z wyjeżdżającym
ciągnikiem na pierwszym ekranie (warstwy z `scripts/portal.mjs`), opona na białej karcie z cieniem (cień tylko na kartach leżących na zdjęciu albo nad sekcją),
slider bieżników na jednej czerwonej scenie, bez automatu (`SliderBieznikow`); nad nim jedno zdjęcie ciągnika
na całą szerokość okna z tytułem i dwoma wejściami na drodze, bez kafli (`Zastosowania`, wybór Dawida 23.12); wejścia wybierają w sliderze
pierwszy bieżnik grupy. Ciemny pas rozmiarów niżej ma wywrotkę z kołami, nie drugi ciągnik. Promienie według ról: pigułka (przyciski, chipy), karta 28,
pole 12, klasa 3; 0 tylko w tabelach i pasach na całą szerokość okna. Ruch z umiarem, uwagi Dawida 12.12 i 22.12: wyjazd ciągnika przy wejściu (raz), przesunięcie
taśmy z oponami, wejście sekcji przy przewijaniu (`.wejscie`, CSS), hover, przejścia podstron (React
`<ViewTransition>` w `Strona`); bez automatów; wszystko wyłączone przy reduced motion. Nagłówek przyklejony
(`--naglowek`, `scroll-padding-top`). Test ruchu: `scripts/ruch.mjs`.
Kolory klas etykiety UE (A–E) tylko przy wartościach etykiety; czerwień marki (#e60013 z logo) dla akcji
i oznaczeń modelu, nie dla błędów.
