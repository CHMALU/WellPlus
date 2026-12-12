import type { Metadata } from "next";
import Link from "next/link";
import type { Model, Zastosowanie } from "@/dane/modele";
import { MODELE, OS_NAZWA, OS_NA, ZASTOSOWANIE_NAZWA, obrecz, wszystkieRozmiary } from "@/dane/modele";
import { Obraz } from "@/components/Obraz";
import { Kontakt } from "@/components/Kontakt";
import { WyborModelu } from "@/components/WyborModelu";
import { cale, kotwicaObreczy, kotwicaRozmiaru, odmiana, pokazRozmiar, rozmiarow, zakresObreczy } from "@/lib/format";
import { IMPORTER, KATALOG_PDF, STRONA } from "@/lib/strona";
import { sierotki } from "@/lib/typografia";
import { Strona } from "@/components/Strona";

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
  const dwie = m.zdjecia.length > 1;
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-center md:gap-14 lg:gap-20">
      {/* Scena: opona (albo dwa warianty bieżnika) na białym kole, cień na podłodze; wjeżdża przy zmianie modelu. */}
      <div className="relative flex h-[18rem] items-end justify-center gap-4 sm:h-[24rem] sm:gap-8 lg:h-[28rem]">
        <span
          aria-hidden="true"
          className="absolute top-[46%] left-1/2 aspect-square h-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bialy"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[1.6rem] left-1/2 h-6 w-[70%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(60_10_15/0.22),transparent)] sm:bottom-[1.9rem]"
        />
        {m.zdjecia.map((z) => (
          <figure key={z.obraz} className="scena-opona relative flex h-full min-w-0 flex-col items-center justify-end">
            <Obraz
              nazwa={z.obraz}
              alt={`Opona WellPlus ${m.nazwa}${z.podpis ? `, bieżnik: ${z.podpis}` : ""}`}
              sizes={dwie ? "(min-width: 48rem) 13rem, 40vw" : "(min-width: 48rem) 18rem, 60vw"}
              priorytet={pierwszy}
              className="h-auto max-h-[calc(100%-2.25rem)] w-auto max-w-full drop-shadow-[0_18px_14px_rgb(60_10_15/0.18)]"
            />
            <figcaption className={`mt-3 h-6 text-maly text-cichy ${z.podpis ? "" : "invisible"}`}>{z.podpis || "–"}</figcaption>
          </figure>
        ))}
      </div>
      <div className="scena-tekst">
        <h3 className="font-marka text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] leading-none tracking-[-0.02em] text-marka">{m.nazwa}</h3>
        <p className="mt-3 text-wiekszy">
          Opona na {OS_NA[m.os]}, {liczba === 1 ? "1 rozmiar" : rozmiarow(m.rozmiary)} na obręcze{" "}
          {zakresObreczy(m.rozmiary)}, z&nbsp;oznaczeniami {oznaczenia(m)}.
        </p>
        <ul className="mt-6 max-w-[52ch] space-y-3">
          {m.cechy.slice(0, 3).map((c) => (
            <li key={c} className="relative pl-6">
              <span aria-hidden="true" className="absolute top-[0.6em] left-0 size-2.5 rounded-pigulka bg-marka" />
              {sierotki(c)}
            </li>
          ))}
        </ul>
        <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href={`/opony-ciezarowe/${m.slug}`}
            className="inline-flex min-h-12 items-center rounded-pigulka bg-marka px-7 font-marka font-medium text-bialy hover:-translate-y-0.5 hover:bg-marka-ciemna hover:shadow-karta"
          >
            Rozmiary i&nbsp;dane {m.nazwa}
          </Link>
          <a
            href={KATALOG_PDF.href}
            className="font-marka font-medium underline decoration-marka decoration-2 underline-offset-[6px] hover:text-marka-ciemna"
          >
            Katalog (PDF)
          </a>
        </p>
      </div>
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
    <Strona>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Pierwszy ekran jak w 2023: tekst po lewej, zdjęcie w ramie wiszącej od góry strony po prawej.
          Na telefonie: hasło i nazwa, pod nimi zdjęcie z kartą osi, potem opis (nazwa marki w pierwszym ekranie). */}
      <section aria-labelledby="tytul" className="mx-auto max-w-strona md:px-8">
        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:grid-rows-[auto_1fr] md:gap-x-12 lg:gap-x-16">
          <div className="px-5 pt-4 md:col-start-1 md:row-start-1 md:px-0 md:pt-24 lg:pt-32">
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
          </div>

          <div className="relative mt-7 px-5 md:col-start-2 md:row-span-2 md:row-start-1 md:-mt-(--naglowek) md:px-0">
            <div className="overflow-hidden rounded-t-karta rounded-b-[40px] border-b-[6px] border-marka md:rounded-t-none md:rounded-b-[80px]">
              <Obraz
                nazwa="hero-ciagnik-w-oponie"
                alt="Czerwony ciągnik z naczepą na autostradzie, widziany przez wnętrze opony WellPlus POWER S (okładka katalogu 2023)"
                sizes="(min-width: 76rem) 40rem, (min-width: 48rem) 52vw, 92vw"
                priorytet
                className="h-[min(21rem,48vh)] w-full object-cover object-[62%_50%] md:h-[min(46rem,calc(100vh-2rem))] md:object-[70%_35%]"
              />
            </div>
            {/* Szybki wybór osi na krawędzi zdjęcia (wzór: karty wejścia Sleep Foundation). */}
            <nav
              aria-labelledby="szybki-wybor"
              className="relative mx-4 -mt-10 rounded-karta bg-bialy p-5 shadow-karta md:absolute md:bottom-12 md:-left-16 md:m-0 md:w-[22rem]"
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
          </div>

          <div className="px-5 pt-8 pb-14 md:col-start-1 md:row-start-2 md:px-0 md:pt-6 md:pb-24">
            {/* Liczby z danych (src/dane/modele.ts), nie wpisane ręcznie. */}
            <p className="max-w-[46ch] text-wiekszy">
              {odmiana(MODELE.length, ["bieżnik", "bieżniki", "bieżników"])} na oś prowadzącą, napędową, naczepę
              i&nbsp;do jazdy w&nbsp;terenie, {rozmiarow(liczbaRozmiarow)} na obręcze {obrecze[0].replace(".", ",")}–
              {cale(obrecze.at(-1)!)}
              {MODELE.every((m) => m.mPlusS && m.pmsf) ? ", każdy z oznaczeniami M+S i 3PMSF" : ""}. Do Polski
              sprowadza je {sierotki(IMPORTER.nazwa)} z&nbsp;Żar.
            </p>
            <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#modele"
                className="inline-flex min-h-12 items-center rounded-pigulka bg-marka px-7 font-marka font-medium text-bialy hover:bg-marka-ciemna"
              >
                Dobierz bieżnik
              </a>
              <Link
                href="/opony-ciezarowe"
                className="font-marka font-medium underline decoration-marka decoration-2 underline-offset-[6px] hover:text-marka"
              >
                Wszystkie rozmiary
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Bieżniki: półka ze wszystkimi oponami w jednej skali, pod nią scena wybranego modelu. */}
      <section
        id="modele"
        aria-labelledby="modele-tytul"
        className="scroll-mt-2 rounded-t-[40px] bg-tint pt-12 pb-16 md:rounded-t-[64px] md:pt-20 md:pb-24"
      >
        <div className="mx-auto max-w-strona px-5 md:px-8">
          <div className="wejscie mb-8 md:mb-10 md:flex md:items-end md:justify-between md:gap-10">
            <h2 id="modele-tytul" className="text-naglowek">
              Bieżniki WellPlus
            </h2>
            <p className="mt-2 max-w-[48ch] text-cichy md:mt-0 md:text-right">
              {odmiana(MODELE.length, ["model", "modele", "modeli"])}, każdy na inną oś albo trasę. Wybierz oponę,
              żeby zobaczyć, do czego służy.
            </p>
          </div>
          <WyborModelu
            modele={MODELE.map((m) => ({
              id: m.slug,
              kod: m.nazwa.replace(/^POWER\s+/, ""),
              nazwa: m.nazwa,
              os: OS_NAZWA[m.os],
              miniatura: <Obraz nazwa={m.zdjecia[0].obraz} alt="" sizes="(min-width: 48rem) 6rem, 15vw" />,
            }))}
          >
            {MODELE.map((m, i) => (
              <PanelModelu key={m.slug} m={m} pierwszy={i === 0} />
            ))}
          </WyborModelu>
        </div>
      </section>

      {/* Zdjęcia z katalogu: trasa i budowa, opony stoją na dolnej krawędzi zdjęcia. */}
      <section aria-labelledby="zastosowania-tytul" className="mx-auto max-w-strona px-5 pt-16 pb-8 md:px-8 md:pt-24">
        <h2 id="zastosowania-tytul" className="wejscie text-naglowek">
          Na trasę i&nbsp;na budowę
        </h2>
        <div className="mt-8 space-y-16 md:mt-10 md:space-y-24">
          {ZASTOSOWANIA.map((z) => {
            const modele = MODELE.filter((m) => m.zastosowanie === z.klucz);
            return (
              <article key={z.klucz} aria-labelledby={`zast-${z.klucz}`} className="wejscie relative">
                <div className="overflow-hidden rounded-karta">
                  <Obraz
                    nazwa={z.zdjecie}
                    alt={z.alt}
                    sizes="(min-width: 76rem) 72rem, 94vw"
                    className="h-60 w-full object-cover object-left sm:h-80 md:h-[27rem]"
                  />
                </div>
                <div className="relative mx-4 -mt-10 rounded-karta bg-bialy p-6 shadow-karta md:absolute md:top-6 md:right-6 md:m-0 md:w-[23rem] md:p-7">
                  <h3 id={`zast-${z.klucz}`} className="font-marka text-[1.5rem] leading-tight first-letter:uppercase">
                    {ZASTOSOWANIE_NAZWA[z.klucz]}
                  </h3>
                  <p className="mt-2 text-cichy">{z.zdanie}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {modele.map((m) => (
                      <li key={m.slug}>
                        <Link
                          href={`/opony-ciezarowe/${m.slug}`}
                          title={`${m.nazwa}: ${OS_NAZWA[m.os]}`}
                          className="inline-flex min-h-11 items-center rounded-pigulka border border-linia-mocna px-4 font-marka font-medium text-marka hover:border-marka hover:bg-marka hover:text-bialy"
                        >
                          {m.nazwa}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Opony grupy stoją na dolnej krawędzi zdjęcia, pod płytą (desktop): przechodzą przez krawędź. */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-10 -bottom-12 hidden items-end gap-3 md:flex"
                >
                  {modele.map((m) => (
                    <Obraz
                      key={m.slug}
                      nazwa={m.zdjecia[0].obraz}
                      alt=""
                      sizes="8rem"
                      className="h-44 w-auto drop-shadow-[0_18px_18px_rgb(0_0_0/0.35)] lg:h-52"
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Ciemna płyta z rozmiarami i nocnym zdjęciem z katalogu (ciemny kolor użyty drugi raz w stopce). */}
      <section aria-labelledby="rozmiary-tytul" className="mx-auto max-w-strona px-5 py-16 md:px-8 md:py-24">
        <div className="wejscie relative overflow-hidden rounded-karta bg-noc text-noc-tekst">
          <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block">
            <Obraz
              nazwa="trasa-noc"
              alt=""
              sizes="34rem"
              className="h-full w-full object-cover object-[15%_55%]"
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
    </Strona>
  );
}
