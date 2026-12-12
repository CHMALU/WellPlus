import { obrecz, wszystkieRozmiary } from "@/dane/modele";
import { opisDanych } from "@/dane/tlumaczenia";
import { KatalogRozmiarow } from "@/components/KatalogRozmiarow";
import type { TekstyKatalogu } from "@/components/KatalogRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { Obraz } from "@/components/Obraz";
import { Strona } from "@/components/Strona";
import type { Jezyk } from "@/i18n/jezyki";
import { slownik } from "@/i18n/slownik";
import { cale, porzadekRozmiarow } from "@/lib/format";
import { KATALOG_PDF } from "@/lib/strona";

/** Obiekt bez podanych kluczy (funkcji słownika, których nie da się przesłać do komponentu klienta). */
function bez<T extends object, K extends keyof T>(o: T, ...klucze: K[]): Omit<T, K> {
  return Object.fromEntries(Object.entries(o).filter(([k]) => !klucze.includes(k as K))) as Omit<T, K>;
}

/** Teksty tabeli w języku strony, bez funkcji (trafiają do komponentu klienta). */
export const tekstyTabeli = (j: Jezyk) => ({
  ...bez(slownik(j).tabela, "podpisModelu", "podpisObreczy"),
  osy: opisDanych(j).os,
});

/** Wszystkie rozmiary (pl: /opony-ciezarowe, en: /en/truck-tyres, de: /de/lkw-reifen). */
export function Rozmiary({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const d = opisDanych(j);
  const wszystkie = wszystkieRozmiary().map((r) => ({ ...r, wariant: d.wariant(r.wariant) }));
  const obrecze = [...new Set(wszystkie.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));
  const grupy = obrecze.map((o) => ({
    obrecz: o,
    naglowek: t.filtr.obreczNaglowek(cale(o, j)),
    podpis: t.tabela.podpisObreczy(cale(o, j)),
    wiersze: wszystkie.filter((r) => obrecz(r.rozmiar) === o).sort((a, b) => porzadekRozmiarow(a.rozmiar, b.rozmiar)),
  }));
  const teksty: TekstyKatalogu = { tabela: tekstyTabeli(j), filtr: bez(t.filtr, "obreczNaglowek"), kotwice: t.kotwice };

  return (
    <Strona>
      {/* Nagłówek podstrony: zdjęcie z katalogu w zaokrąglonej ramie i biała płyta z tytułem (wzór: Thaumatec). */}
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <div className="relative">
          <div className="overflow-hidden rounded-karta">
            <Obraz
              nazwa="trasa-swiatlo"
              alt={t.lista.altZdjecia}
              sizes="(min-width: 76rem) 72rem, 96vw"
              priorytet
              className="h-48 w-full object-cover object-[20%_50%] sm:h-64 md:h-[22rem]"
            />
          </div>
          <div className="relative mx-4 -mt-14 rounded-karta bg-bialy/95 p-6 shadow-karta md:absolute md:right-8 md:bottom-8 md:m-0 md:w-[30rem] md:p-8">
            <h1 className="text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] leading-[1] tracking-[-0.02em]">{t.lista.tytul}</h1>
            <p className="mt-3">{t.lista.tekst}</p>
            <p className="mt-2 text-maly text-cichy">
              {t.katalog.zrodlo}{" "}
              <a href={KATALOG_PDF.href} className="underline underline-offset-2 hover:text-tekst">
                {t.katalog.opis}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-strona px-5 pt-8 md:px-8">
        <KatalogRozmiarow j={j} t={teksty} grupy={grupy} />
        <div className="mt-12 mb-16 rounded-karta bg-tint p-6 md:p-8">
          <Legenda j={j} />
        </div>
      </div>
      <Kontakt j={j} />
    </Strona>
  );
}
