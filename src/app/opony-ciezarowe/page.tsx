import type { Metadata } from "next";
import { obrecz, wszystkieRozmiary } from "@/dane/modele";
import { KatalogRozmiarow } from "@/components/KatalogRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { Obraz } from "@/components/Obraz";
import { KATALOG_PDF } from "@/lib/strona";
import { porzadekRozmiarow } from "@/lib/format";
import { Strona } from "@/components/Strona";

export const metadata: Metadata = {
  title: "Rozmiary opon ciężarowych",
  description:
    "Wszystkie rozmiary opon ciężarowych WellPlus w jednej tabeli: obręcze 17,5, 19,5 i 22,5 cala, indeksy nośności, głębokość bieżnika i etykieta UE.",
  alternates: { canonical: "/opony-ciezarowe" },
  openGraph: { url: "/opony-ciezarowe", title: "Rozmiary opon ciężarowych WellPlus" },
};

export default function Rozmiary() {
  const wszystkie = wszystkieRozmiary();
  const obrecze = [...new Set(wszystkie.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));
  const grupy = obrecze.map((o) => ({
    obrecz: o,
    wiersze: wszystkie.filter((r) => obrecz(r.rozmiar) === o).sort((a, b) => porzadekRozmiarow(a.rozmiar, b.rozmiar)),
  }));

  return (
    <Strona>
      {/* Nagłówek podstrony: zdjęcie z katalogu w zaokrąglonej ramie i biała płyta z tytułem (wzór: Thaumatec). */}
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <div className="relative">
          <div className="overflow-hidden rounded-karta">
            <Obraz
              nazwa="trasa-swiatlo"
              alt="Ciągnik siodłowy we mgle na pustej drodze (zdjęcie z katalogu WellPlus)"
              sizes="(min-width: 76rem) 72rem, 96vw"
              priorytet
              className="h-48 w-full object-cover object-[20%_50%] sm:h-64 md:h-[22rem]"
            />
          </div>
          <div className="relative mx-4 -mt-14 rounded-karta bg-bialy/95 p-6 shadow-karta md:absolute md:right-8 md:bottom-8 md:m-0 md:w-[30rem] md:p-8">
            <h1 className="text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] leading-[1] tracking-[-0.02em]">Rozmiary opon WellPlus</h1>
            <p className="mt-3">
              Wszystkie opony WellPlus z&nbsp;katalogu producenta 2023. Rozmiar znajdziesz na boku opony, np.
              315/80&nbsp;R22.5.
            </p>
            <p className="mt-2 text-maly text-cichy">
              Źródło danych:{" "}
              <a href={KATALOG_PDF.href} className="underline underline-offset-2 hover:text-tekst">
                {KATALOG_PDF.opis}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-strona px-5 pt-8 md:px-8">
        <KatalogRozmiarow grupy={grupy} />
        <div className="mt-12 mb-16 rounded-karta bg-tint p-6 md:p-8">
          <Legenda />
        </div>
      </div>
      <Kontakt />
    </Strona>
  );
}
