import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MODELE, OS_NA, OS_NAZWA, ZASTOSOWANIE_DO, model as znajdz } from "@/dane/modele";
import { Obraz } from "@/components/Obraz";
import { TabelaRozmiarow } from "@/components/TabelaRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { porzadekRozmiarow, pozycji, rozmiarow, zakresObreczy } from "@/lib/format";
import { sierotki } from "@/lib/typografia";
import { KATALOG_PDF, STRONA } from "@/lib/strona";

export const dynamicParams = false;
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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <nav aria-label="Ścieżka" className="pt-6 text-maly text-cichy">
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

        <div className="grid gap-10 pt-6 pb-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:pt-10">
          {/* Stała wysokość: na telefonie zdjęcia nie spychają nazwy modelu poza pierwszy ekran. */}
          <div className="flex items-end justify-center gap-6">
            {m.zdjecia.map((z) => (
              <figure key={z.obraz} className="flex flex-col items-center">
                <div className="flex h-52 items-end sm:h-72 md:h-[26rem]">
                  <Obraz
                    nazwa={z.obraz}
                    alt={`Opona WellPlus ${m.nazwa}${z.podpis ? `, bieżnik: ${z.podpis}` : ""}`}
                    sizes="(min-width: 48rem) 16rem, 8rem"
                    priorytet
                    className="h-full w-auto max-w-none"
                  />
                </div>
                {z.podpis && <figcaption className="mt-2 text-maly text-cichy">{z.podpis}</figcaption>}
              </figure>
            ))}
          </div>

          <div>
            <h1 className="text-tytul font-semibold tracking-[-0.02em]">{m.nazwa}</h1>
            <p className="mt-3 text-wiekszy">
              Opona na {OS_NA[m.os]} {ZASTOSOWANIE_DO[m.zastosowanie]}.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-linia py-4 sm:grid-cols-4">
              <div>
                <dt className="text-maly text-cichy">Rozmiary</dt>
                <dd className="font-semibold">{new Set(m.rozmiary.map((r) => r.rozmiar)).size}</dd>
              </div>
              <div>
                <dt className="text-maly text-cichy">Obręcze</dt>
                <dd className="font-semibold">{zakresObreczy(m.rozmiary)}</dd>
              </div>
              <div>
                <dt className="text-maly text-cichy">Oś</dt>
                <dd className="font-semibold">{OS_NAZWA[m.os].replace(/^oś /, "")}</dd>
              </div>
              <div>
                <dt className="text-maly text-cichy">Oznaczenia</dt>
                <dd className="font-semibold">{[m.mPlusS && "M+S", m.pmsf && "3PMSF"].filter(Boolean).join(", ")}</dd>
              </div>
            </dl>
            <h2 className="sr-only">Cechy</h2>
            <ul className="mt-6 max-w-[60ch] space-y-2.5">
              {m.cechy.map((c) => (
                <li
                  key={c}
                  className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-0.5 before:w-2.5 before:bg-linia-mocna"
                >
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
        </div>

        <section aria-labelledby="rozmiary" className="pb-12">
          <h2 id="rozmiary" className="text-naglowek font-semibold">
            Rozmiary {m.nazwa}
          </h2>
          <p className="mt-1 mb-5 text-cichy">
            {rozmiarow(m.rozmiary)}
            {wiersze.length > new Set(wiersze.map((r) => r.rozmiar)).size &&
              `, ${pozycji(wiersze.length)}: ten sam rozmiar bywa w\u00a0kilku wersjach PR i\u00a0indeksu`}
            .
          </p>
          <TabelaRozmiarow wiersze={wiersze} podpis={`Rozmiary opony WellPlus ${m.nazwa}`} zWariantem={zWariantem} />
        </section>

        <div className="border-t border-linia py-10">
          <Legenda />
        </div>
      </div>

      <Kontakt tytul={`Zapytaj o\u00a0${m.nazwa}`} />

      <nav aria-labelledby="inne" className="mx-auto max-w-strona px-5 py-12 md:px-8">
        <h2 id="inne" className="text-naglowek font-semibold">
          Inne modele
        </h2>
        <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {inne.map((x) => (
            <li key={x.slug}>
              <Link href={`/opony-ciezarowe/${x.slug}`} className="group block">
                <span className="text-wiekszy font-semibold text-marka group-hover:underline">{x.nazwa}</span>
                <span className="block text-maly text-cichy">{OS_NAZWA[x.os]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
