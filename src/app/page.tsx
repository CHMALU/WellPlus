import type { Metadata } from "next";
import Link from "next/link";
import type { Model, Zastosowanie } from "@/dane/modele";
import { MODELE, OS_NAZWA, OS_NA, ZASTOSOWANIE_NAZWA, obrecz, wszystkieRozmiary } from "@/dane/modele";
import { Obraz } from "@/components/Obraz";
import { Kontakt } from "@/components/Kontakt";
import { PrzelacznikModeli } from "@/components/PrzelacznikModeli";
import { OponaNaKole } from "@/components/OponaNaKole";
import { cale, kotwicaObreczy, kotwicaRozmiaru, odmiana, pokazRozmiar, rozmiarow, zakresObreczy } from "@/lib/format";
import { IMPORTER, KATALOG_PDF, STRONA } from "@/lib/strona";
import { sierotki } from "@/lib/typografia";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const rozmiary = wszystkieRozmiary();
const obrecze = [...new Set(rozmiary.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));
const liczbaRozmiarow = new Set(rozmiary.map((r) => r.rozmiar)).size;
const unikalne = (o: string) =>
  [...new Set(rozmiary.filter((r) => obrecz(r.rozmiar) === o).map((r) => r.rozmiar))].sort();
const oznaczenia = (m: Model) => [m.mPlusS && "M+S", m.pmsf && "3PMSF"].filter(Boolean).join(" i ");

/** Szybki wybór na krawędzi zdjęcia: oś → zakładka przełącznika modeli (#power-…). */
const SZYBKI_WYBOR: { tekst: string; slug: string }[] = [
  { tekst: "prowadząca", slug: "power-s" },
  { tekst: "napędowa", slug: "power-d" },
  { tekst: "naczepa", slug: "power-t" },
  { tekst: "budowa i teren", slug: "power-a" },
];

const ZASTOSOWANIA: { klucz: Zastosowanie; zdjecie: string; alt: string; zdanie: string }[] = [
  {
    klucz: "regionalne",
    zdjecie: "trasa-zmierzch",
    alt: "Ciągnik siodłowy z naczepą na pustej drodze o zmierzchu (zdjęcie z katalogu WellPlus)",
    zdanie: "Bieżniki na oś prowadzącą, napędową i naczepę do codziennych tras.",
  },
  {
    klucz: "on-off",
    zdjecie: "budowa-wywrotka",
    alt: "Czerwona wywrotka na budowie, spod kół leci ziemia (zdjęcie z katalogu WellPlus)",
    zdanie: "Bieżniki na drogi i teren budowy (w katalogu: on&off road).",
  },
];

function PanelModelu({ m, pierwszy }: { m: Model; pierwszy: boolean }) {
  const liczba = new Set(m.rozmiary.map((r) => r.rozmiar)).size;
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-14 lg:gap-20">
      <div className="max-md:order-2">
        <h3 className="font-marka text-[clamp(2.5rem,1.6rem+3vw,4rem)] leading-none text-marka">{m.nazwa}</h3>
        <p className="mt-3 text-wiekszy">
          Opona na {OS_NA[m.os]}, {liczba === 1 ? "1 rozmiar" : rozmiarow(m.rozmiary)} na obręcze{" "}
          {zakresObreczy(m.rozmiary)}, z&nbsp;oznaczeniami {oznaczenia(m)}.
        </p>
        <ul className="mt-6 max-w-[52ch] space-y-3">
          {m.cechy.slice(0, 3).map((c) => (
            <li key={c} className="relative pl-6">
              <span aria-hidden="true" className="absolute top-[0.55em] left-0 size-2.5 rounded-pigulka bg-marka" />
              {sierotki(c)}
            </li>
          ))}
        </ul>
        <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href={`/opony-ciezarowe/${m.slug}`}
            className="inline-flex min-h-12 items-center rounded-pigulka bg-marka px-7 font-marka font-medium text-bialy hover:bg-marka-ciemna"
          >
            Rozmiary i&nbsp;dane {m.nazwa}
          </Link>
          <a
            href={KATALOG_PDF.href}
            className="font-marka font-medium text-marka underline decoration-2 underline-offset-[6px] hover:text-marka-ciemna"
          >
            Katalog (PDF)
          </a>
        </p>
      </div>
      <OponaNaKole m={m} priorytet={pierwszy} />
    </div>
  );
}

export default function StronaGlowna() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: "WellPlus",
    url: STRONA.url,
    logo: `${STRONA.url}/logo.svg`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Pierwszy ekran jak w 2023: tekst po lewej, zdjęcie w ramie wiszącej od góry strony po prawej. */}
      <section aria-labelledby="tytul" className="mx-auto max-w-strona md:px-8">
        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12 lg:gap-16">
          <div className="relative md:order-2 md:-mt-[5.25rem]">
            <div className="overflow-hidden rounded-b-[40px] border-b-[6px] border-marka md:rounded-b-[80px]">
              <Obraz
                nazwa="hero-ciagnik-w-oponie"
                alt="Czerwony ciągnik z naczepą na autostradzie, widziany przez wnętrze opony WellPlus POWER S (okładka katalogu 2023)"
                sizes="(min-width: 76rem) 40rem, (min-width: 48rem) 52vw, 100vw"
                priorytet
                className="h-[min(30rem,62vh)] w-full object-cover object-[70%_35%] md:h-[min(46rem,calc(100vh-2rem))]"
              />
            </div>
            {/* Szybki wybór osi na krawędzi zdjęcia (wzór: karty wejścia Sleep Foundation). */}
            <nav
              aria-labelledby="szybki-wybor"
              className="relative mx-5 -mt-12 rounded-karta bg-bialy p-5 shadow-karta md:absolute md:bottom-12 md:-left-16 md:m-0 md:w-[19rem]"
            >
              <h2 id="szybki-wybor" className="font-marka text-wiekszy font-medium">
                Na jaką oś?
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SZYBKI_WYBOR.map((w) => (
                  <li key={w.slug}>
                    <a
                      href={`#${w.slug}`}
                      className="inline-flex min-h-11 items-center rounded-pigulka border border-linia-mocna px-4 font-medium hover:border-marka hover:text-marka"
                    >
                      {w.tekst}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <span
              aria-hidden="true"
              className="kropki absolute -left-10 top-28 hidden h-24 w-24 md:block lg:-left-14"
            />
          </div>

          <div className="px-5 pt-10 pb-14 md:px-0 md:pt-24 md:pb-24 lg:pt-32">
            <p className="flex items-center gap-3 font-marka font-medium">
              <span aria-hidden="true" className="h-6 w-1 rounded-pigulka bg-marka" />
              Jeśli opony, to tylko
            </p>
            <h1 id="tytul" className="mt-3 text-tytul leading-[0.95] tracking-[-0.03em]">
              WellPlus
              <span className="mt-3 block text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] tracking-[-0.01em] text-cichy">
                opony ciężarowe
              </span>
            </h1>
            {/* Liczby z danych (src/dane/modele.ts), nie wpisane ręcznie. */}
            <p className="mt-6 max-w-[46ch] text-wiekszy">
              {odmiana(MODELE.length, ["bieżnik", "bieżniki", "bieżników"])} na oś prowadzącą, napędową, naczepę
              i&nbsp;do jazdy w&nbsp;terenie, {rozmiarow(liczbaRozmiarow)} na obręcze {obrecze[0].replace(".", ",")}–
              {cale(obrecze.at(-1)!)}
              {MODELE.every((m) => m.mPlusS && m.pmsf) ? ", każdy z oznaczeniami M+S i 3PMSF" : ""}. Do Polski
              sprowadza je {sierotki(IMPORTER.nazwa)} z&nbsp;Żar.
            </p>
            <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#modele"
                className="inline-flex min-h-12 items-center rounded-pigulka bg-marka px-7 font-marka font-medium text-bialy hover:bg-marka-ciemna"
              >
                Dobierz bieżnik
              </a>
              <a
                href={IMPORTER.telefony[0].href}
                className="font-marka font-medium tabular-nums underline decoration-marka decoration-2 underline-offset-[6px] hover:text-marka"
              >
                {IMPORTER.telefony[0].wyswietl}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Przełącznik modeli na pasie w tincie czerwieni, z zaokrągloną górą. */}
      <section
        id="modele"
        aria-labelledby="modele-tytul"
        className="scroll-mt-2 rounded-t-[40px] bg-tint pt-12 pb-16 md:rounded-t-[64px] md:pt-20 md:pb-24"
      >
        <div className="mx-auto max-w-strona px-5 md:px-8">
          <h2 id="modele-tytul" className="text-naglowek">
            Bieżniki WellPlus
          </h2>
          <p className="mt-2 mb-8 max-w-[56ch] text-cichy md:mb-10">
            {odmiana(MODELE.length, ["model", "modele", "modeli"])}, każdy na inną oś albo trasę. Wybierz model, żeby
            zobaczyć, do czego służy.
          </p>
          <PrzelacznikModeli zakladki={MODELE.map((m) => ({ id: m.slug, nazwa: m.nazwa, opis: OS_NAZWA[m.os] }))}>
            {MODELE.map((m, i) => (
              <PanelModelu key={m.slug} m={m} pierwszy={i === 0} />
            ))}
          </PrzelacznikModeli>
        </div>
      </section>

      {/* Zdjęcia z katalogu: trasa i budowa, opony stoją na dolnej krawędzi zdjęcia. */}
      <section aria-labelledby="zastosowania-tytul" className="mx-auto max-w-strona px-5 pt-16 pb-8 md:px-8 md:pt-24">
        <h2 id="zastosowania-tytul" className="text-naglowek">
          Na trasę i&nbsp;na budowę
        </h2>
        <div className="mt-8 space-y-16 md:mt-10 md:space-y-24">
          {ZASTOSOWANIA.map((z, zi) => {
            const modele = MODELE.filter((m) => m.zastosowanie === z.klucz);
            return (
              <article key={z.klucz} aria-labelledby={`zast-${z.klucz}`} className="relative">
                <div className="overflow-hidden rounded-karta">
                  <Obraz
                    nazwa={z.zdjecie}
                    alt={z.alt}
                    sizes="(min-width: 76rem) 72rem, 94vw"
                    className="h-60 w-full object-cover sm:h-80 md:h-[26rem]"
                  />
                </div>
                <div
                  className={`relative -mt-10 mx-3 rounded-karta bg-bialy p-6 shadow-karta md:absolute md:top-8 md:m-0 md:w-[22rem] md:p-7 ${zi === 0 ? "md:left-8" : "md:right-8"}`}
                >
                  <h3 id={`zast-${z.klucz}`} className="font-marka text-[1.5rem] leading-tight first-letter:uppercase">
                    {ZASTOSOWANIE_NAZWA[z.klucz]}
                  </h3>
                  <p className="mt-2 text-cichy">{z.zdanie}</p>
                  <ul className="mt-4 divide-y divide-linia border-t border-linia">
                    {modele.map((m) => (
                      <li key={m.slug}>
                        <Link
                          href={`/opony-ciezarowe/${m.slug}`}
                          className="group flex min-h-12 items-baseline justify-between gap-4 py-2.5"
                        >
                          <span className="font-marka font-medium text-marka group-hover:underline">{m.nazwa}</span>
                          <span className="text-maly text-cichy">{OS_NAZWA[m.os]}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Opony grupy na dolnej krawędzi zdjęcia (desktop), przechodzą przez krawędź. */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-14 hidden items-end gap-3 md:flex ${zi === 0 ? "right-10" : "left-10"}`}
                >
                  {modele.map((m) => (
                    <Obraz
                      key={m.slug}
                      nazwa={m.zdjecia[0].obraz}
                      alt=""
                      sizes="8rem"
                      className="h-56 w-auto drop-shadow-[0_18px_18px_rgb(0_0_0/0.35)] lg:h-64"
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Ciemna płyta z rozmiarami i nocnym zdjęciem z katalogu (ciemny kolor użyty drugi raz w stopce). */}
      <section aria-labelledby="rozmiary-tytul" className="mx-auto max-w-strona px-3 py-16 md:px-8 md:py-24">
        <div className="relative overflow-hidden rounded-karta bg-noc text-noc-tekst">
          <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block">
            <Obraz
              nazwa="trasa-noc"
              alt=""
              sizes="34rem"
              className="h-full w-full object-cover object-[30%_50%]"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-noc via-noc/40 to-transparent" />
          </div>
          <div className="relative p-6 sm:p-10 lg:w-[62%] lg:p-14">
            <h2 id="rozmiary-tytul" className="text-naglowek text-bialy">
              Znajdź swój rozmiar
            </h2>
            <p className="mt-3 max-w-[50ch] text-noc-cichy">
              Rozmiar jest na boku opony, np. 315/80&nbsp;R22.5. Po kliknięciu zobaczysz modele w&nbsp;tym rozmiarze,
              z&nbsp;indeksem nośności i&nbsp;etykietą UE.
            </p>
            <div className="mt-8 space-y-6">
              {obrecze.map((o) => (
                <div key={o}>
                  <h3 className="font-sans text-maly font-semibold text-noc-cichy">
                    <Link href={`/opony-ciezarowe#${kotwicaObreczy(o)}`} className="hover:text-bialy hover:underline">
                      Obręcz {cale(o)}
                    </Link>
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {unikalne(o).map((r) => (
                      <li key={r}>
                        <Link
                          href={`/opony-ciezarowe#${kotwicaRozmiaru(r)}`}
                          className="inline-flex min-h-11 items-center rounded-pigulka border border-noc-cichy/60 px-4 font-medium tabular-nums text-bialy hover:border-bialy hover:bg-bialy hover:text-noc"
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
                href="/opony-ciezarowe"
                className="inline-flex min-h-12 items-center rounded-pigulka bg-bialy px-7 font-marka font-medium text-noc hover:bg-tint"
              >
                Tabela wszystkich rozmiarów
              </Link>
              <a
                href={KATALOG_PDF.href}
                className="font-marka font-medium text-bialy underline decoration-marka decoration-2 underline-offset-[6px]"
              >
                {KATALOG_PDF.opis}
              </a>
            </p>
          </div>
        </div>
      </section>

      <Kontakt />
    </>
  );
}
