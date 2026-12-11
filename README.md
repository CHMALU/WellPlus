# well-plus.pl

Strona marki opon ciężarowych WellPlus (importer: Hurtownia Ogumienia i Szyb Chmal sp.j., Żary).
Next.js 16 ze statycznym eksportem (`out/`), serwowana przez Apache na hostingu DirectAdmin (serwer `chmal`).
Stara strona z 2023: gałąź `legacy`, tag `legacy-2023`.

## Praca lokalna

```bash
npm install
npm run dev          # http://localhost:3000 (najpierw generuje obrazy)
npm run build        # obrazy + next build + kontrola linków i meta (scripts/po-buildzie.mjs)
npm run lint         # ESLint + TypeScript
npm run podglad      # out/ na Apache 2.4 w Dockerze (http://localhost:8091) + test przekierowań z .htaccess
npm run zrzuty       # zrzuty desktop i telefon każdej strony + axe → docs/zrzuty/ (po npm run podglad)
```

Na laptopie z Ubuntu ciężkie polecenia (build, zrzuty, Lighthouse) uruchamiaj przez
`systemd-run --user --scope --slice=ciezkie.slice <polecenie>`. Po każdym `npm run build` uruchom ponownie
`npm run podglad` (kontener trzyma stary katalog `out/`).

## Treść

- Dane opon: `src/dane/modele.ts` (źródło: katalog producenta 2023 w `public/katalog/`). Nowy model albo rozmiar
  dopisujesz tylko tam; strony, tabele, sitemap i obrazy OG biorą dane z tego pliku.
- Obrazy źródłowe: `zasoby/obrazy/` (nazwa pliku = nazwa w kodzie, małe litery i myślniki). `npm run obrazy`
  robi AVIF i WebP w kilku szerokościach do `public/obrazy/` (poza repo).
- Obrazy udostępniania i ikony: `python3 -I scripts/og.py <katalog z Barlow-Medium.ttf i Barlow-SemiBold.ttf>`,
  wynik w `public/og/` i `public/` (w repo).
- Kontakt i adres importera: `src/lib/strona.ts`.

## Wdrożenie

Skrypt `scripts/wdrozenie.sh` (wzór: `~/Websites/oponyipc-next/docs/wdrozenie.md`) wgrywa `out/` jako nowe wydanie
w `~/wdrozenia/well-plus.pl/wydania/<ID>/` i przełącza `~/domains/well-plus.pl/public_html` (rsync `--delete`).
Przy pierwszym wdrożeniu zapisuje kopię starej strony w `~/wdrozenia/well-plus.pl/kopie/stara/`. Nie rusza
`.well-known/` (certyfikat), `cgi-bin/` i `.user.ini`. Po przełączeniu sprawdza `/` i `/opony-ciezarowe`
(kod 200); gdy coś nie działa, sam wraca na poprzednią wersję.

```bash
bash scripts/wdrozenie.sh --dry-run wdroz      # tylko podgląd: co by się zmieniło (serwer tylko do odczytu)
bash scripts/wdrozenie.sh wdroz                # build + wgranie + przełączenie (wymaga czystego commita)
bash scripts/wdrozenie.sh status               # aktywne wydanie, lista wydań i kopii
bash scripts/wdrozenie.sh wycofaj              # powrót na poprzednie wydanie
bash scripts/wdrozenie.sh wycofaj stara        # powrót na stronę z 2023
bash scripts/wdrozenie.sh --cel /tmp/serwer wdroz   # test na katalogu lokalnym udającym serwer
```

Hook `.claude/hooks/straznik-wdrozenia.mjs` pyta o zgodę, zanim Claude uruchomi wdrożenie bez `--dry-run`.

Po wdrożeniu: sprawdź stare adresy (`/opony-ciezarowe.html`, `/index.html`, `/assets/WellPlus%20Katalog.pdf`
dają 301) i zgłoś `https://well-plus.pl/sitemap.xml` w Google Search Console.
