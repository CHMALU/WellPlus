import Link from "next/link";
import type { Jezyk } from "@/i18n/jezyki";
import { LISTA, sciezka } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { IMPORTER, KATALOG_PDF } from "@/lib/strona";
import { typografia } from "@/lib/typografia";

/** Stopka: ciemna „noc”, zaokrąglona góra zachodzi na pas kontaktu. Pełny kontakt jest w sekcji nad nią. */
export function Stopka({ j }: { j: Jezyk }) {
  const t = slownik(j);
  return (
    <footer className="relative -mt-10 rounded-t-[40px] bg-noc text-noc-tekst md:-mt-14 md:rounded-t-[64px]">
      <div className="mx-auto flex max-w-strona flex-col gap-8 px-5 pt-12 pb-10 md:flex-row md:items-start md:justify-between md:px-8 md:pt-16">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo-jasne.svg" alt="WellPlus" width={168} height={25} className="h-7 w-auto" />
          <p className="mt-4 max-w-[40ch] text-noc-cichy">
            {t.stopka.importer} {typografia(j)(IMPORTER.nazwaWTekscie)}, {IMPORTER.ulica}, {IMPORTER.kodMiasto}
            {t.stopka.kraj}.{" "}
            <a href={IMPORTER.mapa} className="underline underline-offset-2 hover:text-bialy">
              {t.stopka.mapa}
            </a>
          </p>
        </div>
        <ul className="space-y-1 font-marka">
          <li>
            <Link href={sciezka(j, LISTA)} className="inline-block py-1.5 hover:text-bialy hover:underline">
              {t.stopka.wszystkieRozmiary}
            </Link>
          </li>
          <li>
            <a href={KATALOG_PDF.href} className="inline-block py-1.5 hover:text-bialy hover:underline">
              {t.katalog.opis}
            </a>
          </li>
          {j === "pl" && (
            <li>
              <Link
                href={sciezka("pl", { typ: "poradnik" })}
                className="inline-block py-1.5 hover:text-bialy hover:underline"
              >
                Poradnik
              </Link>
            </li>
          )}
          <li>
            <a href={IMPORTER.www} className="inline-block py-1.5 hover:text-bialy hover:underline">
              {t.stopka.stronaImportera}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
