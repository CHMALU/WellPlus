// Poradnik (tylko po polsku; tłumaczenia to opcja na później, docs/SPEC.md). Teksty napisane na podstawie katalogu
// producenta 2023 (src/dane/modele.ts) i przepisów (rozporządzenie w sprawie warunków technicznych pojazdów,
// Dz.U. 2024 poz. 502; regulaminy EKG ONZ nr 54 i 109); źródła faktów w docs/poradnik-zrodla.md. Bez dat: to nie blog.

/** Teksty interfejsu poradnika (tylko pl, więc poza słownikiem trzech języków). */
export const PORADNIK_TEKSTY = {
  tytul: "Poradnik",
  metaTytul: "Poradnik: opony ciężarowe w praktyce",
  lead: "Jak dobrać bieżnik do trasy i\u00a0kiedy wymienić oponę ciężarową. Konkretnie, z\u00a0danymi z\u00a0katalogu WellPlus i\u00a0z\u00a0przepisami.",
  metaOpis:
    "Poradnik WellPlus o oponach ciężarowych: dobór bieżnika do trasy regionalnej i budowy, minimalna głębokość bieżnika, pogłębianie i bieżnikowanie.",
  czytaj: "Czytaj",
  okruszki: "Ścieżka",
  modeleTytul: "Opony z tego poradnika",
  inne: "Inne teksty w poradniku",
  naStronieModelu: "Z poradnika",
};

export type Artykul = {
  slug: string;
  tytul: string;
  metaOpis: string;
  lead: string;
  /** Modele opisane w artykule: z ich stron prowadzi link do artykułu. */
  modele: string[];
  /** Markdown (src/lib/markdown.tsx). */
  tresc: string;
};

export const ARTYKULY: Artykul[] = [
  {
    slug: "bieznik-regionalny-czy-budowa",
    tytul: "Jak dobrać bieżnik: trasa regionalna czy budowa",
    metaOpis:
      "Bieżnik regionalny czy on/off road? Czym różnią się rzeźba, mieszanka i głębokość bieżnika oraz który z pięciu modeli WellPlus pasuje do twojej trasy.",
    lead: "Bieżnik dobiera się do nawierzchni, po której auto jeździ na co dzień. Na przykładzie pięciu modeli WellPlus pokazujemy, czym różnią się opony do transportu regionalnego od opon na drogi i teren.",
    modele: ["power-s", "power-d", "power-t", "power-a", "power-d-plus"],
    tresc: `## Asfalt i plac budowy niszczą oponę na różne sposoby

Na trasie regionalnej opona pracuje głównie na asfalcie: hamuje, rusza, skręca na rondach i skrzyżowaniach. Bieżnik ściera się stopniowo. Liczą się przebieg i przyczepność na mokrej nawierzchni.

Na budowie, w żwirowni czy na drodze gruntowej bieżnik nie tyle się ściera, ile kaleczy. Kamienie go tną i wykruszają, wbijają się w rowki i z czasem powodują pęknięcia na ich dnie. Jeśli uszkodzenie sięgnie karkasu, opony zwykle nie da się już bieżnikować.

Dlatego opony do tych dwóch zastosowań mają inne bieżniki:

- **regionalne**: żebra i rowki wzdłużne albo drobniejsze bloki z lamelami, mieszanka dobrana na przebieg po asfalcie;
- **on/off road, czyli na drogi i teren**: masywne bloki, otwarte barki, głębszy bieżnik, guma odporna na przecięcia i wykruszanie, mocniejszy karkas.

Bieżnik terenowy na suchym, gorącym asfalcie zużywa się szybciej, bo do jezdni przylega mniej gumy, a grubsza konstrukcja mocniej się grzeje. Z kolei opona drogowa w terenie łapie przecięcia i traci kawałki bloków.

## Pięć bieżników WellPlus w jednej tabeli

Dane pochodzą z katalogu producenta z 2023 roku. Głębokość bieżnika dotyczy nowej opony; gdy model ma kilka rozmiarów, podajemy zakres.

| Model | Oś | Przeznaczenie w katalogu | Głębokość bieżnika | Etykieta UE: opór toczenia / przyczepność na mokrym / hałas |
|---|---|---|---|---|
| [POWER S](/opony-ciezarowe/power-s) | prowadząca | transport regionalny | 13–16 mm | D / C / 71 dB |
| [POWER D](/opony-ciezarowe/power-d) | napędowa | transport regionalny | 15–20 mm | D / C / 72 dB |
| [POWER T](/opony-ciezarowe/power-t) | naczepa | transport regionalny | 15,5 mm (385/65 R22.5) | B / B / 70 dB (385/65 R22.5) |
| [POWER A](/opony-ciezarowe/power-a) | wszystkie osie | drogi i teren | 18,5–19 mm | C / B / 70 dB |
| [POWER D+](/opony-ciezarowe/power-d-plus) | napędowa | drogi i teren | 22 mm | D / A / 73 dB |

Każdy z pięciu modeli ma oznaczenia M+S i 3PMSF. Dla pozostałych rozmiarów POWER T katalog nie podaje głębokości bieżnika ani etykiety UE.

Różnicę najlepiej widać w jednym rozmiarze. Rozmiar [315/80 R22.5](/opony-ciezarowe#r-315-80r22-5) występuje w czterech bieżnikach: POWER S ma 16 mm bieżnika, POWER A 19 mm, POWER D 20 mm, a POWER D+ 22 mm.

## Trasy regionalne: POWER S, POWER D i POWER T

Te trzy modele katalog przypisuje do transportu regionalnego, każdy na inną oś.

[POWER S na oś prowadzącą](/opony-ciezarowe/power-s) ma wielokątne rowki, które usztywniają bieżnik i zmniejszają hałas toczenia, oraz lamele poprawiające przyczepność na mokrym i hamowanie na śniegu. Żebra mają dobraną szerokość, żeby zużywały się równomiernie. Model ma wersje z 3 i 4 rowkami, na obręcze 17,5, 19,5 i 22,5 cala.

[POWER D na oś napędową](/opony-ciezarowe/power-d) ma kierunkową rzeźbę z lamelami, która trzyma trakcję na mokrym podłożu i na śniegu. Lamele 3D usztywniają bieżnik, a rowki boczne wyrównują zużycie i wyciszają jazdę.

[POWER T na naczepę](/opony-ciezarowe/power-t) to szeroka opona pojedyncza (wide base). Katalog wymienia opasanie ze stali o podwyższonej wytrzymałości, wzmocnione barki, mieszankę odporną na ścieranie i rowki w środku bieżnika, które odprowadzają ciepło.

## Budowa i drogi gruntowe: POWER A i POWER D+

[POWER A](/opony-ciezarowe/power-a) katalog dopuszcza na wszystkie osie. Opona ma zygzakowate rowki dla trakcji, wzmocniony karkas oraz gęstą rzeźbę z małą ilością pustych przestrzeni, która razem z mieszanką odporną na ścieranie ma dawać większy przebieg.

[POWER D+](/opony-ciezarowe/power-d-plus) to opona na oś napędową. Ma masywne bloki z mostkami, które chronią przed kamieniami i przecięciami, gumę odporną na ścieranie, wykruszanie i przecięcia, wzmocnioną stopkę i poszerzony bieżnik. Jej 22 mm bieżnika to najwięcej spośród pięciu opisanych tu modeli.

Opisy w katalogu rozkładają akcenty inaczej. Przy POWER A chodzi o przebieg i równe zużycie, przy POWER D+ o odporność na kamienie i przecięcia. Wybierając między nimi na oś napędową, zastanów się, co dziś częściej kończy życie twoich opon: ścieranie na asfalcie czy uszkodzenia w terenie.

## Jak wybrać bieżnik do swojej trasy

Przed zamówieniem odpowiedz sobie na kilka pytań:

- **Ile jest jazdy w terenie?** Krótki dojazd utwardzoną drogą do bazy nie wymaga bieżnika terenowego. Codzienne wjazdy na plac budowy, do żwirowni albo na kamienistą drogę już tak.
- **Z czym zdejmujesz zużyte opony?** Jeśli są zjechane równo do minimum, liczy się przebieg. Jeśli mają przecięcia, wyrwane bloki albo uszkodzony bok, potrzebujesz bieżnika odpornego na kamienie.
- **Na jaką oś?** Spośród tych pięciu modeli oponą on/off road na oś prowadzącą jest tylko POWER A. Na oś napędową masz do wyboru POWER A i POWER D+.
- **Czy chcesz bieżnikować?** Karkas pocięty w terenie zwykle się do tego nie nadaje.

Etykieta UE niewiele tu pomoże: podaje opór toczenia, przyczepność na mokrym asfalcie i hałas, a o odporności na kamienie i trakcji w błocie nie mówi nic.

Pamiętaj też o przepisach: na jednej osi wszystkie opony muszą mieć tę samą konstrukcję i rzeźbę bieżnika (§ 11 ust. 7 pkt 1 rozporządzenia w sprawie warunków technicznych pojazdów). Zmiana bieżnika z regionalnego na terenowy oznacza więc wymianę kompletu na osi.

Rozmiary wszystkich modeli znajdziesz na [liście rozmiarów opon WellPlus](/opony-ciezarowe). Jeśli bieżnik zbliża się już do granicy, przeczytaj, [kiedy wymienić oponę ciężarową](/poradnik/kiedy-wymienic-opone-ciezarowa). W razie wątpliwości [zadzwoń do importera](/#kontakt) i opisz swoją trasę.`,
  },
  {
    slug: "kiedy-wymienic-opone-ciezarowa",
    tytul: "Kiedy wymienić oponę ciężarową",
    metaOpis:
      "Ile bieżnika wymaga polskie prawo, jak go mierzyć, co przyspiesza zużycie opon ciężarowych i kiedy oponę można pogłębić albo bieżnikować.",
    lead: "Przepisy dopuszczają jazdę do wskaźnika zużycia albo do 1,6 mm bieżnika, ale oponę ciężarową często zdejmuje się wcześniej: z powodu uszkodzenia, nierównego zużycia albo żeby zachować karkas do bieżnikowania.",
    modele: ["power-s", "power-d", "power-t", "power-a", "power-d-plus"],
    tresc: `## Minimalna głębokość bieżnika w Polsce

Pojazd nie może mieć opon, których wskaźniki pokazują graniczne zużycie bieżnika. Jeśli opona nie ma wskaźników, rzeźba bieżnika musi mieć co najmniej 1,6 mm głębokości. Mówi o tym § 11 ust. 7 pkt 4 rozporządzenia Ministra Infrastruktury z 31 grudnia 2002 r. w sprawie warunków technicznych pojazdów oraz zakresu ich niezbędnego wyposażenia (tekst jednolity: Dz.U. 2024 poz. 502).

Przepis dotyczy każdego pojazdu, także ciężarówki powyżej 3,5 t i naczepy. Wyższego minimum, 3 mm, rozporządzenie wymaga tylko od autobusów dopuszczonych do jazdy z prędkością 100 km/h.

## Ile bieżnika ma nowa opona WellPlus

Głębokość nowego bieżnika podaje katalog producenta z 2023 roku. Od niej zależy, ile milimetrów zostaje do zjechania, zanim opona dojdzie do 1,6 mm.

| Model | Rozmiar | Bieżnik nowej opony | Zapas do 1,6 mm |
|---|---|---|---|
| [POWER S](/opony-ciezarowe/power-s) | 315/80 R22.5 | 16 mm | 14,4 mm |
| [POWER D](/opony-ciezarowe/power-d) | 315/80 R22.5 | 20 mm | 18,4 mm |
| [POWER T](/opony-ciezarowe/power-t) | 385/65 R22.5 | 15,5 mm | 13,9 mm |
| [POWER A](/opony-ciezarowe/power-a) | 315/80 R22.5 | 19 mm | 17,4 mm |
| [POWER D+](/opony-ciezarowe/power-d-plus) | 315/80 R22.5 | 22 mm | 20,4 mm |

Głębokość pozostałych rozmiarów jest w tabelach na stronach modeli i na [liście rozmiarów opon ciężarowych](/opony-ciezarowe).

## Jak mierzyć bieżnik

- Używaj głębokościomierza. Wsuń go w główny rowek i dociśnij stopkę do bloku bieżnika. Nie mierz na wskaźniku zużycia ani na mostku w rowku.
- Mierz w kilku miejscach na obwodzie, przy obu barkach i w środku. Różnica między barkiem a środkiem to pierwszy znak nierównego zużycia.
- Przesuń dłonią po bieżniku w poprzek. Wyczuwalne ząbki na krawędziach bloków zwykle wskazują na złą zbieżność kół.
- Zapisuj wyniki dla każdej pozycji koła. Po kilku pomiarach widać, które auto albo która oś zjada opony szybciej.

## Co przyspiesza zużycie

| Objaw | Możliwa przyczyna | Co sprawdzić |
|---|---|---|
| Oba barki starte bardziej niż środek | za niskie ciśnienie, przeciążenie | ciśnienie na zimnej oponie, masę ładunku |
| Środek starty bardziej niż barki | za wysokie ciśnienie | ciśnienie względem obciążenia osi |
| Jeden bark starty, ząbki na krawędziach bloków | zła zbieżność lub pochylenie koła, krzywo ustawiona oś | geometrię ciągnika i naczepy, zawieszenie |
| Bloki starte schodkowo | poślizg opony, w kołach bliźniaczych różne ciśnienie albo obwód toczenia | dobór opon w parze, ciśnienie, geometrię |
| Płaskie wytarcie w jednym miejscu | koło zablokowane przy hamowaniu | układ hamulcowy |

**Ciśnienie.** Rozporządzenie wymaga, żeby ciśnienie odpowiadało zaleceniom producenta dla danej opony i obciążenia pojazdu (§ 11 ust. 5). Mierz je na zimnych oponach, bo w czasie jazdy rośnie. Producenci opon zalecają kontrolę najrzadziej raz w miesiącu, niektórzy co tydzień i przed dłuższą trasą. Za niskie ciśnienie podnosi temperaturę opony i osłabia jej konstrukcję, za wysokie przenosi ciężar na środek bieżnika.

**Przeciążenie.** Ten sam przepis wymaga, żeby nośność opony pasowała do nacisku koła. Przeciążona opona się przegrzewa, co może uszkodzić jej konstrukcję od środka i skończyć się nagłą awarią. Nośność odczytasz z indeksu na boku opony; jak go czytać, wyjaśniamy w [legendzie oznaczeń](/opony-ciezarowe#legenda).

**Geometria.** Gdy opony na osi prowadzącej ścierają się z jednej strony albo po mocnym uderzeniu koła, sprawdź ustawienie kół i osi, także w naczepie. Inaczej nowy komplet może zużyć się tak samo.

## Uszkodzenia, z którymi nie wolno czekać

Niezależnie od głębokości bieżnika oponę trzeba od razu pokazać w serwisie, gdy ma:

- pęknięcia odsłaniające albo naruszające osnowę (z takimi oponami jazda jest zakazana, § 11 ust. 7 pkt 5)
- wybrzuszenie na boku
- głębokie przecięcia, wyrwane kawałki bieżnika albo wbite przedmioty
- bok zniszczony jazdą na zbyt niskim ciśnieniu albo bez powietrza

Kamienie, które zostają w rowkach, z czasem powodują pęknięcia na ich dnie, więc w autach jeżdżących po budowach warto je regularnie usuwać. Jeśli opony często schodzą z przecięciami, sprawdź, czy bieżnik pasuje do trasy. Piszemy o tym w poradniku [jak dobrać bieżnik do trasy](/poradnik/bieznik-regionalny-czy-budowa).

Wymieniając jedną oponę, pamiętaj, że na jednej osi wszystkie muszą mieć tę samą konstrukcję i rzeźbę bieżnika (§ 11 ust. 7 pkt 1). W kołach bliźniaczych opony powinny mieć zbliżoną głębokość bieżnika i równe ciśnienie. Inaczej toczą się z różną prędkością i zużywają nierówno.

## Pogłębianie i bieżnikowanie

Pogłębianie, czyli nacinanie rowków, przywraca kilka milimetrów rzeźby. Wolno je robić tylko na oponach do tego przystosowanych. Według Regulaminu nr 54 EKG ONZ taka opona ma na każdym boku napis „REGROOVABLE” albo symbol o średnicy co najmniej 20 mm.

Producenci opon zalecają pogłębianie, gdy zostało około 2–4 mm bieżnika. Nacięcie musi zostawić nad opasaniem co najmniej 2 mm gumy, a robić je powinien przeszkolony serwis. Bieżnika z dziurami, przecięciami czy odsłoniętym kordem się nie pogłębia. W autobusach dopuszczonych do 100 km/h pogłębione opony są zakazane na wszystkich osiach; dla samochodów ciężarowych rozporządzenie takiego zakazu nie zawiera.

Bieżnikowanie to nałożenie nowego bieżnika na sprawdzony karkas. W Unii Europejskiej bieżnikowane opony do pojazdów użytkowych muszą od 13 września 2006 r. spełniać Regulamin nr 109 EKG ONZ. O tym, czy karkas się nadaje, decydują oględziny. Wykluczyć go mogą przecięcia sięgające kordu, rdza na opasaniu i długa jazda na zbyt niskim ciśnieniu. Zbyt głębokie pogłębienie też może zamknąć drogę do bieżnikowania, dlatego obie decyzje warto planować razem.

Katalog WellPlus 2023 nie podaje, czy opony są przystosowane do pogłębiania i bieżnikowania. Oznaczenie „REGROOVABLE” albo symbol znajdziesz na boku opony, a o konkretny rozmiar [zapytaj importera](/#kontakt).`,
  },
];

export const artykul = (slug: string) => ARTYKULY.find((a) => a.slug === slug);
