import Link from "next/link";
import { IMPORTER, KATALOG_PDF } from "@/lib/strona";
import { sierotki } from "@/lib/typografia";

/** Stopka: ciemna „noc”, zaokrąglona góra zachodzi na pas kontaktu. Pełny kontakt jest w sekcji nad nią. */
export function Stopka() {
  return (
    <footer className="relative -mt-10 rounded-t-[40px] bg-noc text-noc-tekst md:-mt-14 md:rounded-t-[64px]">
      <div className="mx-auto flex max-w-strona flex-col gap-8 px-5 pt-12 pb-10 md:flex-row md:items-start md:justify-between md:px-8 md:pt-16">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo-jasne.svg" alt="WellPlus" width={168} height={25} className="h-7 w-auto" />
          <p className="mt-4 max-w-[40ch] text-noc-cichy">
            Importer: {sierotki(IMPORTER.nazwa)}, {IMPORTER.ulica}, {IMPORTER.kodMiasto}.{" "}
            <a href={IMPORTER.mapa} className="underline underline-offset-2 hover:text-bialy">
              Mapa
            </a>
          </p>
        </div>
        <ul className="space-y-1 font-marka">
          <li>
            <Link href="/opony-ciezarowe" className="inline-block py-1.5 hover:text-bialy hover:underline">
              Wszystkie rozmiary
            </Link>
          </li>
          <li>
            <a href={KATALOG_PDF.href} className="inline-block py-1.5 hover:text-bialy hover:underline">
              {KATALOG_PDF.opis}
            </a>
          </li>
          <li>
            <a href={IMPORTER.www} className="inline-block py-1.5 hover:text-bialy hover:underline">
              chmal.pl
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
