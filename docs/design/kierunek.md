# Kierunek wizualny: well-plus.pl (v2)

Ostatnia zmiana: 2026-12-12. Decyduje: Dawid. **Stan: propozycja tymczasowa** (sesja bez nadzoru; decyzje
w `~/Projects/prywatne/sesje-w-tle/stan/wizytowki-v2.md`). v1 (gałąź `main`) Dawid ocenił jako gorszą od starej
strony: „wszystko kwadratowe, bez duszy”. v2 **unowocześnia starą stronę (gałąź `legacy`) zamiast ją zastępować**
(skill ui-bez-slopu, `odswiezanie.md`) i zachowuje zyski techniczne v1.

## Charakter starej strony (2023, zrzuty `docs/porownanie/zrzuty/stara-*`)
| Element | Jak było | v2: zachowujemy / poprawiamy |
|---|---|---|
| Nastrój i kolory | jasno, dużo powietrza, tło biel z różowym tintem (`#fceef0` na 30 %), czerwień marki w pigułkach i podkreśleniach | **zachowujemy**: ciepła biel z tintem czerwieni, czerwień tylko na akcjach i nazwach modeli |
| Pierwszy ekran | podział: po lewej „Jeśli opony to tylko / WellPlus” i hasło, po prawej wysokie zdjęcie ciężarówki w ramie wiszącej od góry, dół zaokrąglony `0 0 80px 80px`, czerwona krawędź na dole | **zachowujemy** układ i ramę; **poprawiamy**: zdjęcie bez wtopionego tekstu (okładka katalogu 2023 zamiast plakatu z napisami), h1 i fakty w HTML, obraz z priorytetem (LCP było 8 s) |
| Modele (12.12: zastąpione półką opon, dziennik niżej) | przełącznik: duża opona na białej karcie z cieniem (r15–20), strzałki, zakładki-pigułki POWER S…D+ pod kartą, po lewej nazwa i cechy | **zachowujemy** przełącznik; **poprawiamy**: wszystkie modele w HTML, zakładki dostępne z klawiatury, jeden zaplanowany ruch (pasek czasu jak w Bezpiecznym Seniorze) z pauzą i reduced-motion |
| Pismo | Poppins: duże nagłówki w grubości 400, mały szary tekst | **zachowujemy** Poppins 400 na dużych nagłówkach; **poprawiamy**: tekst i tabele w Barlow (Poppins nie ma cyfr tabelarycznych, `skan.py font`: proporcjonalne), kontrast tekstu ≥ 4,5:1 |
| Kształty | pigułki (r17), karty r15–20, rama zdjęcia z dużym zaokrągleniem, kształty dekoracyjne (siatki kropek, trójkąty, koła) | **zachowujemy** pigułki, karty r24–28, ramę `0 0 80 80`, jedną siatkę kropek przy zdjęciu; trójkąty i koła odpadają (szum) |
| Sekcje | hero → oferta → „O nas” z kartami-ikonami → mapa → formularz | **poprawiamy**: karty-ikony bez treści i formularz EmailJS odpadają (decyzje v1), mapa = link; dochodzą zdjęcia z katalogu i rozmiary |
| Ruch | ScrollReveal: treść wjeżdża przy przewijaniu (na zrzutach była niewidoczna) | **poprawiamy**: bez wjazdu treści; jeden ruch w przełączniku modeli |

Zyski v1, które zostają: dane z katalogu (`src/dane/modele.ts`), tabele rozmiarów i filtr, strony modeli,
SEO i przekierowania 301, wydajność (AVIF/WebP, eksport statyczny), skrypt wdrożenia, polszczyzna.

## Przedmiot (bez zmian od v1)
Strona marki opon ciężarowych importowanej przez hurtownię z Żar. Czyta ją zaopatrzeniowiec floty, właściciel
serwisu albo kierowca. Zadania: **dobrać** bieżnik do osi, **sprawdzić** rozmiar i etykietę UE, **zadzwonić**
do importera, **pobrać** katalog.

## Atrybuty v2
| Atrybut | W jaki sposób? | Konsekwencja wizualna |
|---|---|---|
| rozpoznawalna (ta sama marka co w 2023) | układ i kształty starej strony | rama zdjęcia z zaokrąglonym dołem i czerwoną krawędzią, przełącznik modeli, pigułki, Poppins 400 |
| energiczna, z drogi | zdjęcia marki z katalogu: ciągnik w oponie, trasa nocą, wywrotka na budowie | zdjęcie na 1. ekranie, panoramy w sekcjach, ciemna płyta z nocnym zdjęciem |
| rzeczowa | dane są treścią | tabele i rozmiary z v1, cyfry tabelaryczne (Barlow), fakty w leadzie |
| lekka i ciepła | jak stara: dużo powietrza, ciepła biel | tint czerwieni w tle sekcji, karty r24–28, miękki cień tylko pod kartą opony |

## Referencje v2 (skill ui-bez-slopu `wzorce.md`)
| Referencja | Co bierzemy | Czego nie |
|---|---|---|
| Stara well-plus.pl (gałąź `legacy`) | rama zdjęcia, przełącznik modeli, pigułki, Poppins, tint | wtopiony tekst, szary tekst, ScrollReveal, ikony-karty bez treści |
| Bezpieczny Senior `/oferta/` | rytm: jasne tła na zmianę, ciemny kolor 2 razy (płyta i stopka); pasek czasu pod aktywnym modułem 7 s z pauzą | cennik |
| Sleep Foundation | coś na krawędzi hero (karta szybkiego wyboru osi), produkt na kole w kolorze marki, stopka z zaokrągloną górą | modal, rząd statystyk |
| Thaumatec | produkt wycięty na własnym tle w zaokrąglonej karcie; matowa płyta z tytułem na zdjęciu (podstrona) | 6 × h1 |
| Rise360 (makieta chmal.pl) | telefon zawsze pod ręką; opona wychodząca poza krawędź płyty | placeholdery liczb |

## Tokeny (źródło prawdy: `src/app/globals.css`, `@theme`)
- Kolory: papier `#fdf9f8` (ciepła biel z tintem czerwieni, jak stara), biały `#ffffff`, tint `#fbefee` (pasma
  sekcji, koło pod oponą), tekst `#1d1517`, cichy `#5f5457` (≥ 5:1 na papierze), linia `#eadfdf`, czerwień marki
  `#e60013` (z logo), ciemna czerwień `#b8000f`, noc `#1a1318` (płyta rozmiarów i stopka), tekst nocy `#e8dfe2`.
- Pismo: Poppins 400/500/600 (nagłówki, nazwy modeli, przyciski, nawigacja) + Barlow 400/500/600 (tekst, tabele,
  cyfry `tabular-nums`). Duże nagłówki 400, jak na starej stronie.
- Promienie według ról: pigułka (przyciski, zakładki, chipy rozmiarów), karta 28 (karta opony, płyty, zdjęcia
  w sekcjach), mały 12 (pola, klasy UE 4), rama hero `0 0 80 80` (telefon `0 0 40 40`), 0 (tabele, linie).
- Cień: jeden, miękki, tylko pod kartą opony w przełączniku (jak na starej stronie).
- Element podpisowy: rama zdjęcia z zaokrąglonym dołem i czerwoną krawędzią + przełącznik modeli z oponą na kole.
  **Od v3 (22.12, dziennik na końcu):** opona-brama z ciągnikiem na pierwszym ekranie i czerwona scena bieżników.

## Wyjątki od anty-listy (świadome)
- Czerwień z logo dla akcji i nazw modeli; kolory klas etykiety UE (jak v1).
- Mała etykieta z czerwoną kreską nad h1 („Jeśli opony, to tylko”): to hasło marki ze starej strony, występuje raz.
- Ciemna płyta `#1a1318` z nocnym zdjęciem: kolor wzięty ze zdjęć katalogu, użyty 2 razy (płyta, stopka).
- Ruch (od 12.12, uwaga Dawida „więcej ruchu z umiarem”): odpowiedź na działanie — wjazd opony z kierunku wyboru,
  kreska wyboru jedzie pod półką, wejście sekcji przy przewijaniu, hover 2–4 px, przejścia podstron; bez automatów;
  reduced motion wyłącza wszystko. Od v3 także jeden ruch bez działania: przy wejściu ciągnik wyjeżdża z opony.

## Nie tego
- Kwadratowych kadrów i szarych pudeł v1; strony bez zdjęcia na pierwszym ekranie.
- Tekstu wtopionego w grafikę (plakat POWER D tylko jako źródło, na stronie wycinek bez napisów albo wcale).
- Karuzel i przełączników z automatem; dużych wjazdów treści (najwyżej 2,5 rem, tylko bloki, nie tabele).

## Dziennik decyzji
- 2026-12-11: Barlow (znaki drogowe → transport), cyfry tabelaryczne sprawdzone (`skan.py font`: ma `tnum`).
- 2026-12-11: jasne tło, ciemna tylko stopka i pasek kontaktu — strona do czytania tabel w dzień, na telefonie.
- 2026-12-11: bez formularza kontaktowego (telefon i e-mail); formularz to decyzja Dawida.
- 2026-12-11: bez Barlow Condensed: research wzorców (skill `wzorce.md`/`zrodla.md`) wskazał wąski krój wersalikami
  jako szablon sklepów; jeden krój w 3 grubościach (wniosek 5 z `wzorce.md`).
- 2026-12-11: zdjęcia z katalogu producenta (ciężarówki w fioletowym filtrze) nie trafiły na stronę: wyglądają jak
  stock; zostają rendery opon i prawdziwe zdjęcie siedziby importera.
- 2026-12-11: kontakt jasny (`#f2f1ef`), bo stał tuż nad ciemną stopką i zlewał się z nią.
- 2026-12-12 (v2): powrót do charakteru starej strony (powyżej), zdjęcia z biblioteki `zasoby/biblioteka/`,
  Poppins + Barlow (Poppins bez cyfr tabelarycznych), promienie według ról zamiast 2–6 px.
- 2026-12-12 (v2): na telefonie zakładki pokazują sam kod bieżnika (S, D, T, A, D+), nazwa dostępna pełna;
  pięć pełnych nazw nie mieści się w 390 px bez przewijania.
- 2026-12-12 (po ocenie Dawida): przełącznik z czerwonym paskiem i automatem zastąpiony półką pięciu opon w jednej
  skali (miniatury) i sceną modelu; nagłówek przyklejony; ruch jak wyżej (Dawid: „suwak nie siedzi”, „za bardzo
  kopiuje starą stronę”, „więcej ruchu, nie pokaz slajdów”).
- 2026-12-12 (wersje językowe): przełącznik „PL EN DE” w nagłówku (kody, aktywny czerwony z podkreśleniem jak link
  nawigacji, `aria-current`), przed numerem telefonu; od 768 px na białej pigułce jak numer (na głównej nagłówek
  leży na zdjęciu: bez pigułki kontrast tekstu 2,7:1). Żeby nagłówek był zawsze jednym rzędem (wcześniej przy
  360 px i 768–900 px elementy wychodziły poza rząd albo numer wylewał się z pigułki): poniżej 768 px bez linku
  „Modele” (modele są na pierwszym ekranie głównej i na stronach modeli), poniżej 388 px także bez „Rozmiary”,
  logo 17 px na telefonie i 24 px do 1024 px, odstępy 12/20 px; „Kontakt”, napis „Importer” przy numerze, logo
  28 px i odstępy 40 px od 1024 px. Elementy nagłówka się nie ściskają (`shrink-0`). Bez zmian w kolorach, krojach
  i ruchu. Niemiecka tabela na telefonie: etykieta „Rollwid.” (pełna nazwa w nagłówku tabeli i legendzie), długie
  nagłówki kolumn z miękkim dzieleniem (`Roll&shy;widerstand`, `Profil&shy;tiefe`). Tymczasowe (decyzje
  w `docs/SPEC.md`).
- 2026-12-13 (uwagi Dawida): „Na trasę i na budowę” i „Znajdź swój rozmiar” wyglądały jak trzy takie same kafle
  zdjęcie + panel pod rząd. Karty zastosowań są teraz mniejsze, obok siebie (telefon: jedna pod drugą, zdjęcie z boku)
  i stoją między pierwszym ekranem a „Bieżniki WellPlus”; klik przewija do półki, pasujące opony podnoszą się
  i jaśnieją, reszta przygasa, wiersz pod półką zdejmuje wyróżnienie. Bez slidera (przy dwóch kartach karuzela tylko
  chowa drugą). Pierwszy ekran wybiera oś, karty trasę: w „Na jaką oś?” zamiast „budowa i teren” jest „wszystkie
  osie” (POWER A), żeby nie dublować karty budowy. Rozmiary stoją po bieżnikach. h1 głównej ze spacją przed
  podtytułem (tekst nie skleja się w „WellPlusopony”), kontrola w `scripts/po-buildzie.mjs`.

- 2026-12-22 (v3, uwagi Dawida: „nie robi wow”, opis rozjechany, odstępy, półka „rozlana”, więcej animacji):
  - **Pierwszy ekran**: okładka katalogu rozcięta na dwie warstwy (`scripts/portal.mjs`), opona stoi na tle strony jak
    brama od górnej krawędzi, a ciągnik wyjeżdża z niej przy wejściu (1,25 s), mruga światłami i podjeżdża przy
    przewijaniu. Za ciągnikiem domalowane niebo, droga i prawa strona opony, widoczne tylko w pierwszych ułamkach
    sekundy. Magenta lakieru z okładki przesunięta na czerwień logo. Koniec ramy z czerwoną krawędzią.
  - Tekst: jedno krótkie zdanie, importer osobnym wierszem. Karta „Na jaką oś?” usunięta: oś jest w zakładkach slidera.
  - Odstępy: 96 px przed „Na trasę i na budowę”, 80 px przed bieżnikami (telefon 64/64).
  - **Bieżniki**: slider na jednej czerwonej scenie (`SliderBieznikow`); wybrana opona wystaje ponad scenę, następne
    czekają na tej samej taśmie. Strzałki, zakładki, klik w oponę, przeciągnięcie, klawiatura,
    wariant bieżnika. Bez automatu (uwaga z 12.12). Półka, miniatury i wyróżnianie grup usunięte.
  - Jeden kierunek zamiast dwóch wariantów: żaden drugi pomysł z obecnych materiałów nie był równorzędny.
  - Po przeglądzie świeżym okiem: litera modelu za oponą usunięta (z „T” zostawały prostokąty jak usterka), telefon:
    opona wychodzi spod nagłówka strony i tekst jest pod nią (rozmyty wierzch opony wyglądał na mgłę), miękki cień pod kołami.
- 2026-12-23 (uwaga znajomego Dawida: sekcje poza pierwszym ekranem to same prostokąty): „Znajdź swój rozmiar” jest ciemnym
  pasem na całą szerokość okna, bez ramki i promienia, zdjęcie dochodzi do prawej krawędzi, a pas przechodzi wprost
  w kontakt. Karty zastosowań i czerwona scena bez zmian.
- 2026-12-23 (uwaga Dawida i jego znajomego: karty zastosowań i czerwona scena to pod rząd dwa takie same zaokrąglone prostokąty):
  „Na trasę i na budowę” jest pasem dwóch zdjęć od krawędzi do krawędzi okna, bez promieni i przerwy (telefon: jedno pod
  drugim). Tekst trzyma krawędzie treści strony, wysokość 26–40 rem zależnie od okna, fokus białą ramką wewnątrz połówki
  (czerwona ginęła na ciemnym zdjęciu). Pas wchodzi jako całość. Rytm strony: pas zdjęć → czerwona karta → ciemny pas.
  Pas między kartami a bieżnikami odrzucony: zdjęcia wybierają bieżnik w scenie tuż pod nimi.
- 2026-12-23 (uwaga Dawida: tytuł nad zdjęciami „nie siedzi”, pas zdjęć na całą szerokość „niezbyt”, zaokrąglone kafle były
  dobre, brakowało odgraniczenia od czerwonej sceny): kafle wróciły i leżą na pasie `tint-mocny` na całą szerokość okna,
  tytuł stoi obok nich (poniżej 1024 px nad nimi). Różowy, a nie noc: ciemne zdjęcia giną na ciemnym tle, a ciemny pas
  jest już niżej („Znajdź swój rozmiar”); zwykły `tint` prawie nie różni się od papieru. Rytm: różowy pas → czerwona
  karta na papierze → ciemny pas. To była wersja A z trzech; **Dawid wybrał B** (niżej), A i C zostały w historii gałęzi
  `zastosowania-tlo` (`4e4a2a6`, `263abe0`).
- 2026-12-23 (decyzja Dawida: wersja B): „Na trasę i na budowę” to jedno zdjęcie na całą szerokość okna, ciągnik po lewej,
  tytuł i dwa wejścia na pustej drodze po prawej, rozdzielone linią, bez kafli (telefon: zdjęcie u góry, wejścia pod nim).
  Zdjęcie od 1024 px ma 126 % szerokości okna, żeby naczepa kończyła się przed tekstem; przyciemnienie pod tekstem 75 %
  (kontrast tekstu co najmniej 7:1). Pas „Znajdź swój rozmiar” miał prawie taki sam kadr (przód ciągnika nocą), więc
  dostał wywrotkę na budowie: koła i opony obok zdania „Rozmiar jest na boku opony”, a przy okazji budowa, której brakuje
  na zdjęciu wyżej. Rytm: zdjęcie trasy → czerwona karta na papierze → ciemny pas z budową.
- 2026-12-24 (uwaga Dawida: przycisk i podkreślony link pod nim wyglądały nierówno): dwa wejścia obok siebie to zawsze
  para przycisków tej samej szerokości i wysokości, główny wypełniony, drugi obrysowany (pierwszy ekran, „Znajdź swój
  rozmiar”); obok siebie, gdy mieszczą się w kolumnie, inaczej jeden pod drugim, na telefonie na całą szerokość.
