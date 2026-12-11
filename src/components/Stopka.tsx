import Link from "next/link";
import { IMPORTER, KATALOG_PDF } from "@/lib/strona";
import { sierotki } from "@/lib/typografia";

/** Stopka. Pełny kontakt jest w sekcji Kontakt nad nią (na każdej stronie), tu tylko skrót i linki. */
export function Stopka() {
  return (
    <footer className="bg-noc text-noc-tekst">
      <div className="mx-auto flex max-w-strona flex-col gap-8 px-5 py-10 md:flex-row md:items-start md:justify-between md:px-8">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo-jasne.svg" alt="WellPlus" width={168} height={25} className="h-6 w-auto" />
          <p className="mt-4 max-w-[40ch]">
            Importer: {sierotki(IMPORTER.nazwa)}, Żary.{" "}
            <a href={IMPORTER.mapa} className="underline underline-offset-2 hover:text-bialy">
              Mapa
            </a>
          </p>
        </div>
        <ul className="space-y-1">
          <li>
            <Link href="/opony-ciezarowe" className="inline-block py-1 hover:text-bialy hover:underline">
              Wszystkie rozmiary
            </Link>
          </li>
          <li>
            <a href={KATALOG_PDF.href} className="inline-block py-1 hover:text-bialy hover:underline">
              {KATALOG_PDF.opis}
            </a>
          </li>
          <li>
            <a href={IMPORTER.www} className="inline-block py-1 hover:text-bialy hover:underline">
              chmal.pl
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
