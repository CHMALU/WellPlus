import type { Metadata } from "next";
import Link from "next/link";
import { MODELE, obrecz, wszystkieRozmiary } from "@/dane/modele";
import { ModeleRzad } from "@/components/ModeleRzad";
import { Kontakt } from "@/components/Kontakt";
import { cale, kotwicaObreczy, kotwicaRozmiaru, pokazRozmiar } from "@/lib/format";
import { KATALOG_PDF, STRONA } from "@/lib/strona";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const rozmiary = wszystkieRozmiary();
const obrecze = [...new Set(rozmiary.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));
const liczbaRozmiarow = new Set(rozmiary.map((r) => r.rozmiar)).size;
const unikalne = (o: string) =>
  [...new Set(rozmiary.filter((r) => obrecz(r.rozmiar) === o).map((r) => r.rozmiar))].sort();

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
      <div className="mx-auto max-w-[76rem] px-5 md:px-8">
        <section
          aria-labelledby="tytul"
          className="grid gap-10 pt-10 pb-12 md:pt-16 md:pb-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-16"
        >
          <div>
            <h1 id="tytul" className="max-w-[16ch] text-tytul font-semibold tracking-[-0.02em] leading-[1.02]">
              Opony ciężarowe WellPlus
            </h1>
            <p className="mt-5 max-w-[52ch] text-wiekszy">
              {MODELE.length}&nbsp;bieżników na oś prowadzącą, napędową, naczepę i&nbsp;do jazdy w&nbsp;terenie.
              W&nbsp;tabelach rozmiarów: indeks nośności, głębokość bieżnika i&nbsp;wartości z&nbsp;etykiety UE.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/opony-ciezarowe"
                className="inline-flex min-h-12 items-center rounded-przycisk bg-marka px-6 font-semibold text-bialy hover:bg-marka-ciemna"
              >
                Znajdź swój rozmiar
              </Link>
              <a
                href={KATALOG_PDF.href}
                className="inline-flex min-h-12 items-center rounded-przycisk border border-linia-mocna bg-bialy px-6 font-semibold hover:border-tekst"
              >
                Katalog producenta (PDF)
              </a>
            </div>
          </div>
          {/* Liczby z danych (src/dane/modele.ts), nie wpisane ręcznie. */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-linia pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <dt className="text-maly text-cichy">Modele</dt>
              <dd className="text-naglowek tabular-nums">{MODELE.length}</dd>
            </div>
            <div>
              <dt className="text-maly text-cichy">Rozmiary</dt>
              <dd className="text-naglowek tabular-nums">{liczbaRozmiarow}</dd>
            </div>
            <div>
              <dt className="text-maly text-cichy">Obręcze</dt>
              <dd className="text-naglowek tabular-nums">
                {obrecze[0].replace(".", ",")}–{cale(obrecze.at(-1)!)}
              </dd>
            </div>
            {MODELE.every((m) => m.mPlusS && m.pmsf) && (
              <div>
                <dt className="text-maly text-cichy">Na każdym modelu</dt>
                <dd className="text-naglowek">M+S, 3PMSF</dd>
              </div>
            )}
          </dl>
        </section>

        <section id="modele" aria-labelledby="modele-tytul" className="scroll-mt-4 border-t border-tekst pt-6 pb-16">
          <h2 id="modele-tytul" className="sr-only">
            Modele
          </h2>
          <ModeleRzad />
        </section>

        <section aria-labelledby="rozmiary-tytul" className="border-t border-linia py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
            <div>
              <h2 id="rozmiary-tytul" className="text-naglowek font-semibold">
                Rozmiary
              </h2>
              <p className="mt-2 text-cichy">
                Wybierz rozmiar z&nbsp;boku opony. Zobaczysz, które modele go mają, z&nbsp;indeksem i&nbsp;etykietą UE.
              </p>
            </div>
            <div className="space-y-6">
              {obrecze.map((o) => (
                <div key={o}>
                  <h3 className="font-semibold">
                    <Link href={`/opony-ciezarowe#${kotwicaObreczy(o)}`} className="hover:underline">
                      Obręcz {cale(o)}
                    </Link>
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {unikalne(o).map((r) => (
                      <li key={r}>
                        <Link
                          href={`/opony-ciezarowe#${kotwicaRozmiaru(r)}`}
                          className="inline-flex min-h-11 items-center rounded-chip border border-linia-mocna bg-bialy px-3 font-medium tabular-nums hover:border-tekst"
                        >
                          {pokazRozmiar(r)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Kontakt />
    </>
  );
}
