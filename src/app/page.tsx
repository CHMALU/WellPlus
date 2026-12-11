import type { Metadata } from "next";
import Link from "next/link";
import { MODELE, obrecz, wszystkieRozmiary } from "@/dane/modele";
import { ModeleRzad } from "@/components/ModeleRzad";
import { Kontakt } from "@/components/Kontakt";
import { cale, kotwicaObreczy, kotwicaRozmiaru, odmiana, pokazRozmiar, rozmiarow } from "@/lib/format";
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
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <section aria-labelledby="tytul" className="pt-8 pb-10 md:pt-12 md:pb-12">
          <h1 id="tytul" className="max-w-[16ch] text-tytul leading-[1.02] font-semibold tracking-[-0.02em]">
            Opony ciężarowe WellPlus
          </h1>
          {/* Liczby z danych (src/dane/modele.ts), nie wpisane ręcznie. */}
          <p className="mt-5 max-w-[56ch] text-wiekszy">
            {odmiana(MODELE.length, ["bieżnik", "bieżniki", "bieżników"])} na oś prowadzącą, napędową, naczepę i&nbsp;do
            jazdy w&nbsp;terenie, {rozmiarow(liczbaRozmiarow)} na obręcze {obrecze[0].replace(".", ",")}–
            {cale(obrecze.at(-1)!)}
            {MODELE.every((m) => m.mPlusS && m.pmsf) ? ", każdy z\u00a0oznaczeniami M+S i\u00a03PMSF" : ""}. Do Polski
            sprowadza je {sierotki(IMPORTER.nazwa)} z&nbsp;Żar.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/opony-ciezarowe"
              className="inline-flex min-h-12 items-center justify-center rounded-przycisk bg-marka px-6 font-semibold text-bialy hover:bg-marka-ciemna"
            >
              Znajdź swój rozmiar
            </Link>
            <a
              href={KATALOG_PDF.href}
              className="inline-flex min-h-12 items-center justify-center rounded-przycisk border border-linia-mocna bg-bialy px-6 font-semibold hover:border-tekst"
            >
              Katalog producenta (PDF)
            </a>
          </div>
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
                Rozmiar znajdziesz na boku opony. Po kliknięciu zobaczysz modele w&nbsp;tym rozmiarze, z&nbsp;indeksem
                i&nbsp;etykietą UE.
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
