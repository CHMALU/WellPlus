import Link from "next/link";
import { IMPORTER } from "@/lib/strona";

const LINKI = [
  { href: "/#modele", tekst: "Modele" },
  { href: "/opony-ciezarowe", tekst: "Rozmiary" },
  { href: "/#kontakt", tekst: "Kontakt" },
];

export function Naglowek() {
  const tel = IMPORTER.telefony[0];
  return (
    <header className="border-b border-linia bg-bialy">
      <div className="mx-auto flex max-w-[76rem] flex-wrap items-center gap-x-8 gap-y-2 px-5 py-4 md:px-8">
        <Link href="/" className="shrink-0" aria-label="WellPlus, strona główna">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo.svg" alt="" width={168} height={25} className="h-[22px] w-auto md:h-[26px]" />
        </Link>
        <nav aria-label="Główna" className="order-3 w-full md:order-none md:w-auto">
          <ul className="flex gap-6 text-tresc font-medium">
            {LINKI.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1 underline-offset-4 hover:underline">
                  {l.tekst}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={tel.href}
          className="ml-auto inline-flex items-center gap-2 font-semibold tabular-nums whitespace-nowrap hover:text-marka"
        >
          <span className="hidden text-cichy font-normal sm:inline">Importer:</span>
          {tel.wyswietl}
        </a>
      </div>
    </header>
  );
}
