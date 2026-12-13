# Poradnik: źródła faktów i rzeczy niepewne

Nie do publikacji. Teksty artykułów: `src/dane/poradnik.ts` (tylko pl).

## Źródła faktów

Dane produktów (repo):
- /home/dawid/Websites/wellplus/src/dane/modele.ts: osie, zastosowanie, cechy, rozmiary, głębokość bieżnika, klasy etykiety UE, M+S/3PMSF.
- /home/dawid/Websites/wellplus/public/katalog/wellplus-katalog-2023.pdf, s. 2–6 (POWER S, D, T, A, D+): sprawdzone wizualnie z modele.ts; katalog nic nie mówi o pogłębianiu (REGROOVABLE) ani o bieżnikowaniu.
- /home/dawid/Websites/wellplus/src/i18n/pl.tsx: „pomożemy dobrać bieżnik do osi i trasy” (podstawa linku do kontaktu), on&off road jako „drogi i teren”.
- Adresy i kotwice sprawdzone w /home/dawid/Websites/wellplus/out/: /opony-ciezarowe, /opony-ciezarowe/{power-s,power-d,power-t,power-a,power-d-plus}, /opony-ciezarowe#r-315-80r22-5, /opony-ciezarowe#legenda, /#kontakt (kotwica rozmiaru zgodna z kotwicaRozmiaru w src/lib/format.ts).

Prawo:
- Rozporządzenie Ministra Infrastruktury z 31.12.2002 r. w sprawie warunków technicznych pojazdów oraz zakresu ich niezbędnego wyposażenia, t.j. Dz.U. 2024 poz. 502: https://api.sejm.gov.pl/eli/acts/DU/2024/502/text.html (ISAP: https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20240000502). Użyte: § 11 ust. 5 (nośność do nacisku koła, ciśnienie wg zaleceń wytwórni dla opony i obciążenia), § 11 ust. 7 pkt 1 (ta sama konstrukcja i rzeźba na jednej osi), pkt 4 (wskaźniki zużycia albo 1,6 mm), pkt 5 (pęknięcia odsłaniające/naruszające osnowę), § 23 ust. 4 pkt 3–4 (autobus do 100 km/h: 3 mm, zakaz opon pogłębionych). Nowelizacje po t.j. (Dz.U. 2024 poz. 983 i 1417) nie dotyczą opon: https://api.sejm.gov.pl/eli/acts/DU/2024/502 (stan sprawdzony 2026-12-13).
- Regulamin nr 54 EKG ONZ, pkt 3.1.10 (symbol min. 20 mm albo napis „REGROOVABLE” na każdym boku): https://www.marklines.com/statics/unece/pdf_201904/R054r3am5e.pdf (E/ECE/324/Rev.1/Add.53/Rev.3/Amend.5).
- Decyzja Rady 2006/443/WE, art. 1 (Regulamin nr 109 obowiązkowy przy wprowadzaniu do obrotu bieżnikowanych opon od 13.09.2006): https://www.legislation.gov.uk/eudn/2006/443 ; aktualna wersja R109 w Dz.U. UE: https://eur-lex.europa.eu/eli/reg/2026/308
- Etykieta opon UE (parametry, przyczepność mierzona na mokrym asfalcie): https://energy-efficient-products.ec.europa.eu/product-list/tyres_en

Zalecenia producentów i wiedza ogólna:
- Pogłębianie 2–4 mm, min. 2 mm gumy nad warstwami, nie pogłębiać uszkodzonego bieżnika, zbyt głębokie nacięcie zagraża bieżnikowaniu: https://business.michelin.co.uk/tyres/regrooving
- Pogłębianie przy ok. 3 mm, 2 mm nad opasaniem, do 4 mm zysku, wykonuje fachowiec, rdza opasania szkodzi bieżnikowaniu: https://uniroyal-tyres.com/truck/business-know-how/regrooving-guidelines
- Ciśnienie co najmniej raz w miesiącu, na zimnych oponach; za niskie grzeje i osłabia konstrukcję: https://business.michelin.co.uk/help-advice/truck/when-and-how-to-check-your-truck-tyre-pressure
- Ciśnienie co najmniej raz w tygodniu i przed długą trasą; skutki za niskiego/za wysokiego ciśnienia i przeciążenia; tabela wzorów zużycia z przyczynami; płaskie miejsca od zablokowanych hamulców; wybrzuszenia; bok zniszczony jazdą bez powietrza; pęknięcia od kamieni w rowkach: https://www.hankooktire.com/content/dam/hankooktire/local/pdf/tbr-support/technical-manual/product-information/2023_Technical_Manual_Maintenance_and_Care.pdf
- Zużycie środka (za wysokie ciśnienie), barków (za niskie), „piórka” od zbieżności, dobór kół bliźniaczych: https://business.michelin.co.uk/help-advice/truck/tyre-wear-uneven-truck-tyre-wear
- Pomiar głębokościomierzem, wyczuwanie nierównego zużycia dłonią: https://business.michelin.co.uk/help-advice/truck/tyre-basics-optimise-hgv-tyre-tread-depth
- Bieżniki on/off: otwarte barki, szybsze zużycie na suchym gorącym asfalcie (mniej gumy na jezdni), więcej ciepła w konstrukcji, uszkodzony karkas a bieżnikowanie: https://www.truckinginfo.com/articles/on-off-highway-tires-one-size-wont-fit-all ; https://www.truckinginfo.com/articles/choosing-tires-for-on-and-off-the-road

## Rzeczy niepewne albo pominięte

- Adres artykułów: przyjąłem /poradnik/<slug>; w repo nie ma jeszcze takiej trasy, więc linki między artykułami trzeba dopasować do wybranego adresu.
- Katalog ma jeszcze POWER T+ i POWER A+, których na stronie nie ma (modele.ts ich nie zawiera). Dlatego teksty mówią „z pięciu opisanych tu modeli” zamiast „w ofercie WellPlus”.
- Katalog WellPlus nie podaje, czy opony da się pogłębiać i bieżnikować, więc artykuł 2 pisze o tym ogólnie i odsyła do oznaczenia na boku opony albo do importera.
- „Producenci zalecają 2–4 mm” to uogólnienie z dwóch źródeł (Michelin 2–4 mm, Uniroyal ok. 3 mm). Częstotliwość pomiaru ciśnienia też jest z dwóch źródeł (Michelin: raz w miesiącu, Hankook: raz w tygodniu). Nazw konkurencji nie ma w tekście.
- Ogólne opisy różnic między bieżnikami on/off a regionalnymi pochodzą z amerykańskiej prasy branżowej (truckinginfo) i są podane jakościowo, bez liczb.
- Pominięte, bo niezweryfikowane albo poza zakresem: mandaty i zatrzymanie dowodu rejestracyjnego, wiek opon, progi procentowe jazdy w terenie (Michelin 80/20 dotyczy jego własnych linii), limit 5 mm różnicy bieżnika w kołach bliźniaczych (podaje go tylko Michelin; w tekście jest „zbliżona głębokość”), rotacja opon, zdanie z katalogu o niskim oporze toczenia POWER A (modele.ts celowo je pomija).
- Pełny temat 1 jako tytuł miałby 77 znaków; tytuł skrócony do 47.
