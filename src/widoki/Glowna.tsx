import Link from "next/link";
import type { Model, Zastosowanie } from "@/dane/modele";
import { MODELE, obrecz, wszystkieRozmiary } from "@/dane/modele";
import { opisDanych } from "@/dane/tlumaczenia";
import { Obraz } from "@/components/Obraz";
import { Kontakt } from "@/components/Kontakt";
import { SliderBieznikow } from "@/components/SliderBieznikow";
import { Strona } from "@/components/Strona";
import type { Jezyk } from "@/i18n/jezyki";
import { FORMY, odmiana } from "@/i18n/liczebniki";
import { LISTA, sciezka } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { jsonLdGlowna, skryptJsonLd } from "@/lib/daneStrukturalne";
import { cale, kotwicaObreczy, kotwicaRozmiaru, pokazRozmiar, rozmiarow, srednica, zakresObreczy } from "@/lib/format";
import { IMPORTER, KATALOG_PDF } from "@/lib/strona";
import { typografia } from "@/lib/typografia";

const rozmiary = wszystkieRozmiary();
const obrecze = [...new Set(rozmiary.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));
const liczbaRozmiarow = new Set(rozmiary.map((r) => r.rozmiar)).size;
const unikalne = (o: string) =>
  [...new Set(rozmiary.filter((r) => obrecz(r.rozmiar) === o).map((r) => r.rozmiar))].sort();

/** Pas zastosowań: zdjęcie z katalogu i kadr (ciężarówka po lewej stronie obu zdjęć). */
const ZASTOSOWANIA: { klucz: Zastosowanie; zdjecie: string; pozycja: string }[] = [
  { klucz: "regionalne", zdjecie: "trasa-zmierzch", pozycja: "object-[22%_50%]" },
  { klucz: "on-off", zdjecie: "budowa-wywrotka", pozycja: "object-[30%_60%]" },
];

/** Tekst modelu w sliderze: oś, nazwa, zdanie z danych, trzy cechy z katalogu, przejście do rozmiarów. */
function PanelModelu({ j, m }: { j: Jezyk; m: Model }) {
  const t = slownik(j);
  const d = opisDanych(j);
  const typo = typografia(j);
  const oznaczenia = [m.mPlusS && "M+S", m.pmsf && "3PMSF"].filter(Boolean).join(t.glowna.oraz);
  return (
    <>
      <h3 className="font-marka text-[clamp(2.5rem,1.7rem+2.6vw,4rem)] leading-none tracking-[-0.03em] whitespace-nowrap">
        {m.nazwa}
      </h3>
      <p className="mt-4 text-wiekszy leading-normal font-medium text-pretty">
        {t.glowna.panelOpis({
          osNa: d.osNa[m.os],
          rozmiarow: rozmiarow(m.rozmiary, j),
          zakres: zakresObreczy(m.rozmiary, j),
          oznaczenia,
        })}
      </p>
      <ul className="mt-5 space-y-2.5">
        {d.cechy(m).slice(0, 3).map((c) => (
          <li key={c} className="relative pl-5 leading-normal text-pretty">
            <span aria-hidden="true" className="absolute top-[0.55em] left-0 size-2 rounded-pigulka bg-bialy" />
            {typo(c)}
          </li>
        ))}
      </ul>
      <p className="mt-7">
        <Link
          href={sciezka(j, { typ: "model", slug: m.slug })}
          className="inline-flex min-h-12 items-center rounded-pigulka bg-bialy px-7 font-marka font-medium text-marka-ciemna hover:-translate-y-0.5 hover:bg-tint"
        >
          {t.glowna.rozmiaryIDane(m.nazwa)}
        </Link>
      </p>
    </>
  );
}

/** Strona główna w języku `j` (pl: /, en: /en, de: /de). */
export function Glowna({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const g = t.glowna;
  const d = opisDanych(j);
  const typo = typografia(j);
  const lista = sciezka(j, LISTA);
  return (
    <Strona>
      <script type="application/ld+json" dangerouslySetInnerHTML={skryptJsonLd(jsonLdGlowna(j))} />

      {/* Pierwszy ekran v3 (uwaga Dawida: „nie robi wow”): okładka katalogu wycięta z tła (scripts/portal.mjs), opona stoi na
          stronie jak brama, a ciągnik wyjeżdża z niej w stronę czytelnika i raz mruga światłami. Po lewej tylko hasło,
          nazwa, jedno zdanie i dwa przejścia; wybór osi jest w sliderze bieżników niżej. Telefon: opona wychodzi spod
          nagłówka strony, tekst pod nią (kolejność w HTML bez zmian: najpierw h1). */}
      <section aria-labelledby="tytul" className="relative isolate overflow-x-clip md:-mt-(--naglowek)">
        <div className="mx-auto max-w-strona px-5 max-md:flex max-md:flex-col md:grid md:min-h-[clamp(38rem,min(100svh,62vw),58rem)] md:grid-rows-[1fr_auto_auto_1.2fr] md:px-8 md:pt-(--naglowek)">
          <div className="max-md:-mt-14 md:row-start-2">
            <p className="flex items-center gap-3 font-marka font-medium md:text-wiekszy">
              <span aria-hidden="true" className="h-6 w-1 rounded-pigulka bg-marka" />
              {g.haslo}
            </p>
            <h1 id="tytul" className="mt-3 text-tytul leading-[0.95] tracking-[-0.04em]">
              {/* Spacja przed blokiem: bez niej tekst h1 skleja się w „WellPlusopony ciężarowe” (wyszukiwarka, czytnik
                  ekranu); w układzie nic nie zmienia, bo podtytuł jest blokiem. */}
              WellPlus{" "}
              <span className="mt-2 block text-podtytul tracking-[-0.02em]">{g.podtytul}</span>
            </h1>
          </div>

          <div className="hero-scena -z-10 max-md:relative max-md:order-first max-md:-mr-6 max-md:-ml-5 md:absolute md:top-0 md:left-[calc(50%-2rem)] md:w-[54vw] min-[80rem]:left-[calc(50%-5.5rem)] min-[80rem]:w-[min(57vw,56rem)]">
            <Obraz
              nazwa="hero-portal"
              alt={g.altHero}
              sizes="(min-width: 48rem) min(57vw, 56rem), 110vw"
              priorytet
              className="hero-opona h-auto w-full"
            />
            <div className="hero-ciagnik absolute inset-0">
              <Obraz
                nazwa="hero-ciagnik"
                alt=""
                sizes="(min-width: 48rem) min(57vw, 56rem), 110vw"
                priorytet
                className="h-auto w-full"
              />
              <span aria-hidden="true" className="hero-reflektor top-[71.5%] left-[56.5%]" />
              <span aria-hidden="true" className="hero-reflektor top-[70%] left-[91.4%]" />
            </div>
          </div>

          <div className="mt-4 md:row-start-3 md:mt-7 md:max-w-[min(27rem,38vw)]">
            {/* Liczby z danych (src/dane/modele.ts), nie wpisane ręcznie. */}
            <p className="text-wiekszy text-pretty">
              {g.lead({
                bieznikow: odmiana(j, MODELE.length, FORMY.bieznik[j]),
                rozmiarow: rozmiarow(liczbaRozmiarow, j),
                zakres: (
                  <span className="whitespace-nowrap">
                    {srednica(obrecze[0], j)}–{cale(obrecze.at(-1)!, j)}
                  </span>
                ),
                oznaczone: MODELE.every((m) => m.mPlusS && m.pmsf),
              })}
            </p>
            <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={`#${t.kotwice.modele}`}
                className="inline-flex min-h-13 items-center rounded-pigulka bg-marka px-8 font-marka font-medium text-bialy hover:-translate-y-0.5 hover:bg-marka-ciemna"
              >
                {g.dobierz}
              </a>
              <Link
                href={lista}
                className="font-marka font-medium underline decoration-marka decoration-2 underline-offset-[6px] hover:text-marka"
              >
                {g.wszystkieRozmiary}
              </Link>
            </p>
            <p className="mt-8 text-maly text-balance text-cichy">{g.importerWPolsce(typo(IMPORTER.nazwaWTekscie))}</p>
          </div>
        </div>
      </section>

      {/* Dwa wejścia według zastosowania: zdjęcia z katalogu z tekstem na nich; klik przewija do slidera i wybiera
          pierwszy bieżnik grupy (kotwica z t.kotwice.zastosowanie). Połówka to jeden odnośnik (nazwa w h3, rozciągnięta).
          Jeden pas od krawędzi do krawędzi okna, bez zaokrągleń i przerwy (uwaga z 23.12: karty i czerwona scena były
          takimi samymi prostokątami). Tekst mieści się w połowie szerokości treści (38rem), więc trzyma jej krawędzie.
          Odstępy (uwagi Dawida): od pierwszego ekranu wyraźny, do bieżników mniejszy, bo pas do nich prowadzi. */}
      <section aria-labelledby="zastosowania-tytul" className="pt-16 md:pt-24">
        <h2 id="zastosowania-tytul" className="mx-auto max-w-strona px-5 text-naglowek md:px-8">
          {g.zastosowaniaTytul}
        </h2>
        {/* Krótsze wejście niż w reszcie sekcji: na telefonie pas ma 640 px i pierwsza połówka byłaby długo przygaszona. */}
        <ul className="wejscie mt-6 grid [animation-range:entry_0%_entry_35%]! md:mt-8 md:grid-cols-2">
          {ZASTOSOWANIA.map((z) => {
            const modele = MODELE.filter((m) => m.zastosowanie === z.klucz);
            return (
              <li
                key={z.klucz}
                className="group relative isolate flex min-h-[20rem] flex-col justify-end overflow-hidden bg-noc text-bialy -outline-offset-8 outline-bialy has-[a:focus-visible]:outline-3 md:min-h-[clamp(26rem,36vw,40rem)]"
              >
                {/* `sizes`: zdjęcie (2,57:1) wypełnia 78% wysokości, więc jest szersze niż połówka: ok. 2 × wysokość pasa. */}
                <Obraz
                  nazwa={z.zdjecie}
                  alt={g.zastosowania[z.klucz].alt}
                  sizes="(min-width: 160rem) 53vw, (min-width: 111rem) 84rem, (min-width: 72rem) 76vw, (min-width: 48rem) 55rem, (min-width: 42rem) 50rem, 42rem"
                  className={`absolute inset-x-0 top-0 -z-20 h-[78%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${z.pozycja}`}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-linear-to-t from-noc from-24% via-noc/70 via-45% to-transparent to-70%"
                />
                <div className="w-full px-5 pt-5 pb-7 md:max-w-[38rem] md:px-8 md:pb-10 md:group-odd:self-end">
                  <h3 className="font-marka text-[1.5rem] leading-tight first-letter:uppercase md:text-[1.75rem]">
                    <a
                      href={`#${t.kotwice.zastosowanie[z.klucz]}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {d.zastosowanie[z.klucz]}
                    </a>
                  </h3>
                  <p className="mt-1.5 text-noc-tekst">{g.zastosowania[z.klucz].zdanie}</p>
                  <p className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 font-marka font-medium">
                    <span>POWER {modele.map((m) => m.nazwa.replace(/^POWER\s+/, "")).join(", ")}</span>
                    <span className="inline-flex min-h-11 items-center rounded-pigulka bg-bialy px-5 text-[0.9375rem] text-tekst transition-colors group-hover:bg-marka group-hover:text-bialy">
                      {g.pokazBiezniki(odmiana(j, modele.length, FORMY.bieznik[j]))}
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Bieżniki: slider na jednej scenie w czerwieni marki (SliderBieznikow). */}
      <section
        id={t.kotwice.modele}
        aria-labelledby="modele-tytul"
        className="mx-auto max-w-strona overflow-x-clip px-5 pt-16 md:px-8 md:pt-20"
      >
        <h2 id="modele-tytul" className="wejscie mb-5 text-naglowek md:mb-6">
          {g.modeleTytul}
        </h2>
        <SliderBieznikow
          etykieta={g.modeleTytul}
          napisy={g.slider}
          grupy={ZASTOSOWANIA.map((z) => ({
            id: t.kotwice.zastosowanie[z.klucz],
            modele: MODELE.filter((m) => m.zastosowanie === z.klucz).map((m) => m.slug),
          }))}
          modele={MODELE.map((m) => ({
            id: m.slug,
            kod: m.nazwa.replace(/^POWER\s+/, ""),
            nazwa: m.nazwa,
            os: d.osKrotko[m.os],
            opony: m.zdjecia.map((z) => ({
              podpis: d.wariant(z.podpis) ?? "",
              obraz: (
                <Obraz nazwa={z.obraz} alt={t.altOpony(m.nazwa, d.wariant(z.podpis))} sizes="(min-width: 48rem) 21rem, 12rem" />
              ),
            })),
          }))}
        >
          {MODELE.map((m) => (
            <PanelModelu key={m.slug} j={j} m={m} />
          ))}
        </SliderBieznikow>
      </section>

      {/* Ciemny pas z rozmiarami na całą szerokość, zdjęcie z katalogu dochodzi do prawej krawędzi okna. Bez ramki
          i zaokrągleń (uwaga z 23.12: trzy takie same prostokąty pod rząd); przechodzi wprost w kontakt.
          `sizes` większe niż pół okna: kadr jest wysoki, więc obraz skaluje się do wysokości pasa (ok. 2,6 × 900 px). */}
      <section aria-labelledby="rozmiary-tytul" className="relative mt-16 overflow-hidden bg-noc text-noc-tekst md:mt-24">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
          <Obraz
            nazwa="trasa-noc"
            alt=""
            sizes="(min-width: 64rem) 144rem, 1px"
            className="h-full w-full object-cover object-[15%_55%]"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-noc via-noc/40 to-transparent" />
        </div>
        <div className="wejscie relative mx-auto max-w-strona px-5 py-16 md:px-8 md:py-24">
          <div className="lg:w-[56%]">
            <h2 id="rozmiary-tytul" className="text-naglowek text-bialy">
              {g.znajdzRozmiar}
            </h2>
            <p className="mt-3 max-w-[50ch] text-noc-cichy">{g.znajdzRozmiarTekst}</p>
            <div className="mt-8 space-y-6">
              {obrecze.map((o) => (
                <div key={o}>
                  <h3 className="font-sans text-maly font-semibold text-noc-cichy">
                    <Link href={`${lista}#${kotwicaObreczy(o, t.kotwice.obrecz)}`} className="hover:text-bialy hover:underline">
                      {g.obrecz(cale(o, j))}
                    </Link>
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {unikalne(o).map((r) => (
                      <li key={r}>
                        <Link
                          href={`${lista}#${kotwicaRozmiaru(r)}`}
                          className="inline-flex min-h-11 items-center rounded-pigulka border border-noc-cichy/60 px-4 font-dane font-medium tabular-nums text-bialy hover:border-bialy hover:bg-bialy hover:text-noc"
                        >
                          {pokazRozmiar(r)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href={lista}
                className="inline-flex min-h-12 items-center rounded-pigulka bg-bialy px-7 font-marka font-medium text-noc hover:bg-tint"
              >
                {g.tabelaWszystkich}
              </Link>
              <a
                href={KATALOG_PDF.href}
                className="font-marka font-medium text-bialy underline decoration-marka decoration-2 underline-offset-[6px]"
              >
                {t.katalog.opis}
              </a>
            </p>
          </div>
        </div>
      </section>

      <Kontakt j={j} />
    </Strona>
  );
}
