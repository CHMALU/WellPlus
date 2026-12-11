# Kierunek wizualny: well-plus.pl

Ostatnia zmiana: 2026-12-11. Decyduje: Dawid. **Stan: propozycja tymczasowa** (sesja bez nadzoru; atrybuty
i referencje do potwierdzenia, lista decyzji w `~/Projects/prywatne/sesje-w-tle/stan/wizytowki.md`).

## Przedmiot
- Co to jest i dla kogo: strona marki opon ciężarowych importowanej przez hurtownię z Żar. Czyta ją
  zaopatrzeniowiec floty, właściciel serwisu albo kierowca, który zobaczył WellPlus w ofercie i sprawdza,
  czy marka jest poważna i czy ma jego rozmiar. Często na telefonie, na placu albo w warsztacie.
- Główne zadania: **dobrać** bieżnik do osi; **sprawdzić** rozmiar, indeks i etykietę UE; **zadzwonić** do importera;
  **pobrać** katalog.
- Najważniejsza informacja: model → oś → tabela rozmiarów; numer telefonu.
- Słownictwo i materiały dziedziny (źródło wyróżnika): oznaczenie rozmiaru „315/80 R22.5 156/150L”, osie
  (prowadząca, napędowa, naczepa), etykieta UE (klasy A–E, dB), symbole M+S i 3PMSF, rendery opon z katalogu
  producenta, czerwień z logo.

## Atrybuty
| Atrybut | W jaki sposób? | Konsekwencja wizualna |
|---|---|---|
| rzeczowy jak karta katalogowa | dane są treścią, nie dodatkiem | tabele pierwszoplanowe, cyfry tabelaryczne, krótkie zdania, zero „sekcji zaufania” |
| warsztatowy, mocny | to opony do ciężarówek, nie kosmetyki | kanciasty grotesk z rodziny znaków drogowych (Barlow), nazwy modeli w czerwieni marki, promienie małe (2–6 px) |
| lokalny i konkretny | za marką stoi znana firma w Żarach | kontakt z prawdziwym adresem, telefonem i zdjęciem budynku; nazwa importera w nagłówku strony |
| szybki na telefonie | czytany w terenie | brak wideo i animacji wejścia, obrazy AVIF/WebP, tabela zwija się w wiersze, duże pola dotyku |

## Referencje
| Referencja | Co bierzemy | Czego nie bierzemy |
|---|---|---|
| Katalog WellPlus 2023 (PDF producenta) | czerwień marki, rendery opon, układ „model → cechy → tabela” | czerwone paski tabel na całą szerokość, fioletowe zdjęcia w każdej sekcji |
| Nokian Tyres PL, strona modelu (`wzorce.md` skilla) | wiersz rozmiaru z rozszyfrowanym indeksem („4000/3350 kg, do 120 km/h”), filtr po obręczy | wersaliki z rozstrzałem, wyszukiwarka auta nad produktem |
| Vredestein PL, katalog | opony w identycznym kadrze i skali, liczba rozmiarów przy modelu | tekst w grafice, „60 Rozmiary” |
| Polestar UK, siatka modeli | modele rozdzielone liniami 1 px, bez kart i cieni | — |
| Volvo PL, parametry | duże liczby w grubości regularnej z małą etykietą (modele, rozmiary, obręcze) | pigułki |
| Dębica, strona modelu | pełna tabela na stronie modelu, na telefonie wiersze | błędy w danych, brak h1 |
| Znaki drogowe (rodowód kroju Barlow) | czytelność z daleka, wysoka czytelność cyfr w tabelach | stylizacja „drogowa” (pasy, żółto-czarne) |

## Tokeny (źródło prawdy: `src/app/globals.css`, `@theme`)
- Kolory: papier `#fafaf9` (chłodna szarość, nie krem), tekst `#1c1917`, tekst cichy `#57534e`, linie `#e7e5e4`,
  czerwień marki `#e60013` (z logo; 4,8:1 na białym, wystarcza dla tekstu i białego napisu na przycisku),
  hover `#b8000f`, ciemne tło stopki `#1c1917`, tło sekcji kontaktu `#f2f1ef`. Klasy etykiety UE: skala od zieleni do czerwieni tylko przy literach A–E.
- Pismo: jeden krój, Barlow 400/500/600 (tekst 16/1.55, tabele 15, cyfry `tabular-nums`, nagłówki 600, duże
  liczby 400). Wersaliki tylko w nazwach modeli (tak je pisze producent).
- Odstępy: skala 4/8 (4, 8, 12, 16, 24, 32, 48, 72, 96).
- Promienie: 2 px (oznaczenia klas, chipy), 6 px (przyciski, obrazy w ramce), 0 (sekcje, tabela).
- Element podpisowy: **rząd prawdziwych renderów opon** (cała linia modeli obok siebie, podpisane osią) i zapis
  rozmiaru „315/80 R22.5” jako główny element tabel i wyszukiwarki.

## Wyjątki od anty-listy (świadome)
- Czerwień z logo dla akcji i nazw modeli: to kolor marki.
- Kolory klas etykiety UE: koduje prawdziwą informację (klasa A–E).

## Nie tego
- Ciemnej strony z niebieską poświatą jak stary maxxopony.pl ani „tech” gradientów.
- Kart z ikonkami „Wykwalifikowana załoga / Zweryfikowani dostawcy” bez treści.
- Liczników i zmyślonych statystyk, karuzel, animacji przy przewijaniu.

## Dziennik decyzji
- 2026-12-11: Barlow (znaki drogowe → transport), cyfry tabelaryczne sprawdzone (`skan.py font`: ma `tnum`).
- 2026-12-11: jasne tło, ciemna tylko stopka i pasek kontaktu — strona do czytania tabel w dzień, na telefonie.
- 2026-12-11: bez formularza kontaktowego (telefon i e-mail); formularz to decyzja Dawida.
- 2026-12-11: bez Barlow Condensed: research wzorców (skill `wzorce.md`/`zrodla.md`) wskazał wąski krój wersalikami
  jako szablon sklepów; jeden krój w 3 grubościach (wniosek 5 z `wzorce.md`).
- 2026-12-11: zdjęcia z katalogu producenta (ciężarówki w fioletowym filtrze) nie trafiły na stronę: wyglądają jak
  stock; zostają rendery opon i prawdziwe zdjęcie siedziby importera.
- 2026-12-11: kontakt jasny (`#f2f1ef`), bo stał tuż nad ciemną stopką i zlewał się z nią.
