import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Zastosowanie } from "@/dane/modele";
import { MODELE, OS_NA, OS_NAZWA, ZASTOSOWANIE_DO, model as znajdz } from "@/dane/modele";
import { Obraz } from "@/components/Obraz";
import { OponaNaKole } from "@/components/OponaNaKole";
import { TabelaRozmiarow } from "@/components/TabelaRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { porzadekRozmiarow, pozycji, rozmiarow, zakresObreczy } from "@/lib/format";
import { sierotki } from "@/lib/typografia";
import { KATALOG_PDF, STRONA } from "@/lib/strona";
import { Strona } from "@/components/Strona";

export const dynamicParams = false;

const ZDJECIE_ZASTOSOWANIA: Record<Zastosowanie, { obraz: string; alt: string; podpis: string }> = {
  regionalne: {
    obraz: "trasa-zmierzch",
    alt: "Ciągnik siodłowy z naczepą na drodze o zmierzchu",
    podpis: "Zdjęcie z katalogu WellPlus 2023",
  },
  "on-off": {
    obraz: "budowa-zmierzch",
    alt: "Wywrotka na żwirowym placu budowy o zmierzchu",
    podpis: "Zdjęcie z katalogu WellPlus 2023",
  },
};
export const generateStaticParams = () => MODELE.map((m) => ({ model: m.slug }));

type Props = { params: Promise<{ model: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = znajdz((await params).model);
  if (!m) return {};
  const opis = `${m.nazwa}: opona ciężarowa WellPlus na ${OS_NA[m.os]} ${ZASTOSOWANIE_DO[m.zastosowanie]}. ${rozmiarow(m.rozmiary)} (${zakresObreczy(m.rozmiary)}) z indeksami i etykietą UE.`;
  return {
    title: `${m.nazwa}, opona na ${OS_NA[m.os]}`,
    description: opis,
    alternates: { canonical: `/opony-ciezarowe/${m.slug}` },
    openGraph: {
      title: `WellPlus ${m.nazwa}`,
      description: opis,
      url: `/opony-ciezarowe/${m.slug}`,
      images: [`/og/${m.slug}.png`],
    },
  };
}

export default async function StronaModelu({ params }: Props) {
  const m = znajdz((await params).model);
  if (!m) notFound();
  const zWariantem = m.rozmiary.some((r) => r.wariant);
  const wiersze = [...m.rozmiary].sort((a, b) => porzadekRozmiarow(a.rozmiar, b.rozmiar));
  const inne = MODELE.filter((x) => x.slug !== m.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `WellPlus ${m.nazwa}`,
    brand: { "@type": "Brand", name: "WellPlus" },
    category: "Opony ciężarowe",
    description: m.cechy.join(" "),
    image: `${STRONA.url}/obrazy/${m.zdjecia[0].obraz}-800.webp`,
    url: `${STRONA.url}/opony-ciezarowe/${m.slug}`,
  };

  const zdjecie = ZDJECIE_ZASTOSOWANIA[m.zastosowanie];
  return (
    <Strona>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <nav aria-label="Ścieżka" className="pt-4 text-maly text-cichy">
          <Link href="/" className="hover:underline">
            WellPlus
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href="/opony-ciezarowe" className="hover:underline">
            Rozmiary
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{m.nazwa}</span>
        </nav>

        <div className="grid gap-10 pt-6 pb-14 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-center md:gap-14 md:pt-10 md:pb-20">
          <div>
            <p className="flex items-center gap-3 font-marka font-medium">
              <span aria-hidden="true" className="h-6 w-1 rounded-pigulka bg-marka" />
              Bieżnik na {OS_NA[m.os]}
            </p>
            <h1 className="mt-3 text-tytul leading-[0.95] tracking-[-0.03em] text-marka">{m.nazwa}</h1>
            <p className="mt-4 text-wiekszy">
              Opona ciężarowa WellPlus {ZASTOSOWANIE_DO[m.zastosowanie]}.
            </p>
            <dl className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Rozmiary", String(new Set(m.rozmiary.map((r) => r.rozmiar)).size)],
                ["Obręcze", zakresObreczy(m.rozmiary)],
                ["Oś", OS_NAZWA[m.os].replace(/^oś /, "")],
                ["Oznaczenia", [m.mPlusS && "M+S", m.pmsf && "3PMSF"].filter(Boolean).join(", ")],
              ].map(([t, w]) => (
                <div key={t} className="rounded-pole bg-tint px-4 py-3">
                  <dt className="text-maly text-cichy">{t}</dt>
                  <dd className="font-marka font-medium">{w}</dd>
                </div>
              ))}
            </dl>
            <h2 className="sr-only">Cechy</h2>
            <ul className="mt-7 max-w-[60ch] space-y-3">
              {m.cechy.map((c) => (
                <li key={c} className="relative pl-6">
                  <span aria-hidden="true" className="absolute top-[0.55em] left-0 size-2.5 rounded-pigulka bg-marka" />
                  {sierotki(c)}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-maly text-cichy">
              Opis i&nbsp;dane według{" "}
              <a href={KATALOG_PDF.href} className="underline underline-offset-2 hover:text-tekst">
                katalogu producenta 2023 (PDF)
              </a>
              .
            </p>
          </div>
          <div className="max-md:order-first">
            <OponaNaKole m={m} priorytet />
          </div>
        </div>
      </div>

      {/* Zdjęcie z katalogu dla zastosowania modelu: pas z zaokrąglonymi rogami, nachodzi na sekcję tabeli. */}
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <figure className="wejscie relative overflow-hidden rounded-karta">
          <Obraz nazwa={zdjecie.obraz} alt={zdjecie.alt} sizes="(min-width: 76rem) 72rem, 96vw" className="h-44 w-full object-cover sm:h-64 md:h-80" />
          <figcaption className="absolute bottom-3 left-4 rounded-pigulka bg-noc/75 px-3 py-1 text-maly text-noc-tekst">
            {zdjecie.podpis}
          </figcaption>
        </figure>
      </div>

      <section aria-labelledby="rozmiary" className="-mt-16 bg-tint pt-28 pb-14 md:-mt-24 md:pt-36">
        <div className="mx-auto max-w-strona px-5 md:px-8">
          <h2 id="rozmiary" className="text-naglowek">
            Rozmiary {m.nazwa}
          </h2>
          <p className="mt-2 mb-6 text-cichy">
            {rozmiarow(m.rozmiary)}
            {wiersze.length > new Set(wiersze.map((r) => r.rozmiar)).size &&
              `, ${pozycji(wiersze.length)}: ten sam rozmiar bywa w\u00a0kilku wersjach PR i\u00a0indeksu`}
            .
          </p>
          <div className="md:rounded-karta md:bg-bialy md:px-7 md:py-5">
            <TabelaRozmiarow wiersze={wiersze} podpis={`Rozmiary opony WellPlus ${m.nazwa}`} zWariantem={zWariantem} />
          </div>
          <div className="mt-6 rounded-karta bg-bialy p-6 md:p-8">
            <Legenda />
          </div>

          <nav aria-labelledby="inne" className="wejscie pt-14">
            <h2 id="inne" className="text-naglowek">
              Inne modele
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {inne.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={`/opony-ciezarowe/${x.slug}`}
                    className="group flex h-full items-center gap-4 rounded-karta bg-bialy p-3 pr-4 hover:-translate-y-1 hover:shadow-karta"
                  >
                    <span className="relative flex h-24 w-16 shrink-0 items-end justify-center">
                      <span aria-hidden="true" className="absolute inset-x-0 top-1/2 aspect-square -translate-y-1/2 rounded-full bg-tint" />
                      <Obraz nazwa={x.zdjecia[0].obraz} alt="" sizes="4rem" className="relative h-full w-auto max-w-none" />
                    </span>
                    <span>
                      <span className="block font-marka font-medium whitespace-nowrap text-marka group-hover:underline">{x.nazwa}</span>
                      <span className="block text-maly text-cichy">{OS_NAZWA[x.os]}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <Kontakt tytul={`Zapytaj o\u00a0${m.nazwa}`} tlo="papier" />
    </Strona>
  );
}
