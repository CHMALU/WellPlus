import Link from "next/link";
import type { Model } from "@/dane/modele";
import { MODELE, obrecz, wszystkieRozmiary } from "@/dane/modele";
import { opisDanych } from "@/dane/tlumaczenia";
import { Obraz } from "@/components/Obraz";
import { Kontakt } from "@/components/Kontakt";
import { SliderBieznikow } from "@/components/SliderBieznikow";
import { Strona } from "@/components/Strona";
import { ZASTOSOWANIA, Zastosowania } from "@/components/Zastosowania";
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
            {/* Para przycisków równej szerokości: obok siebie, gdy mieści się w kolumnie, inaczej jeden pod drugim. */}
            <div className="@container mt-8">
              <p className="grid gap-3 sm:w-fit @min-[26.5rem]:grid-cols-2">
                <a
                  href={`#${t.kotwice.modele}`}
                  className="inline-flex min-h-13 items-center justify-center rounded-pigulka bg-marka px-6 font-marka font-medium text-bialy hover:-translate-y-0.5 hover:bg-marka-ciemna"
                >
                  {g.dobierz}
                </a>
                <Link
                  href={lista}
                  className="inline-flex min-h-13 items-center justify-center rounded-pigulka border border-linia-mocna bg-bialy px-6 font-marka font-medium hover:-translate-y-0.5 hover:border-tekst"
                >
                  {g.wszystkieRozmiary}
                </Link>
              </p>
            </div>
            <p className="mt-8 text-maly text-balance text-cichy">{g.importerWPolsce(typo(IMPORTER.nazwaWTekscie))}</p>
          </div>
        </div>
      </section>

      <Zastosowania j={j} />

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
            id: t.kotwice.zastosowanie[z],
            modele: MODELE.filter((m) => m.zastosowanie === z).map((m) => m.slug),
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
          Wywrotka (koła, opony), nie ciągnik: ciągnik nocą jest już w pasie zastosowań wyżej.
          `sizes` większe niż pół okna: kadr jest wysoki, więc obraz skaluje się do wysokości pasa (ok. 2,6 × 900 px). */}
      <section aria-labelledby="rozmiary-tytul" className="relative mt-16 overflow-hidden bg-noc text-noc-tekst md:mt-24">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
          <Obraz
            nazwa="budowa-wywrotka"
            alt=""
            sizes="(min-width: 64rem) 144rem, 1px"
            className="h-full w-full object-cover object-[42%_50%]"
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
            {/* Ta sama para co na pierwszym ekranie; krótka nazwa katalogu, żeby oba przyciski miały równą szerokość. */}
            <div className="@container mt-10">
              <p className="grid gap-3 sm:w-fit @min-[38rem]:grid-cols-2">
                <Link
                  href={lista}
                  className="inline-flex min-h-12 items-center justify-center rounded-pigulka bg-bialy px-4 font-marka font-medium text-noc hover:bg-tint sm:px-7"
                >
                  {g.tabelaWszystkich}
                </Link>
                <a
                  href={KATALOG_PDF.href}
                  className="inline-flex min-h-12 items-center justify-center rounded-pigulka border border-bialy px-4 font-marka font-medium text-bialy hover:bg-bialy hover:text-noc sm:px-7"
                >
                  {t.katalog.krotko}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Kontakt j={j} />
    </Strona>
  );
}
