import type { Metadata } from "next";
import { obrecz, wszystkieRozmiary } from "@/dane/modele";
import { KatalogRozmiarow } from "@/components/KatalogRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { KATALOG_PDF } from "@/lib/strona";
import { porzadekRozmiarow } from "@/lib/format";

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
    <>
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <div className="pt-10 pb-6 md:pt-14">
          <h1 className="text-tytul font-semibold tracking-[-0.02em] leading-[1.02]">Rozmiary opon WellPlus</h1>
          <p className="mt-4 max-w-[60ch] text-wiekszy">
            Wszystkie opony WellPlus z&nbsp;katalogu producenta 2023. Rozmiar znajdziesz na boku opony, np.
            315/80&nbsp;R22.5.
          </p>
          <p className="mt-2 text-cichy">
            Źródło danych:{" "}
            <a href={KATALOG_PDF.href} className="underline underline-offset-2 hover:text-tekst">
              {KATALOG_PDF.opis}
            </a>
            .
          </p>
        </div>
        <KatalogRozmiarow grupy={grupy} />
        <div className="mt-12 border-t border-linia py-10">
          <Legenda />
        </div>
      </div>
      <Kontakt />
    </>
  );
}
