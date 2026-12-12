import Link from "next/link";
import { NaglowekPrzyklejony } from "@/components/NaglowekPrzyklejony";
import { IMPORTER } from "@/lib/strona";

const LINKI = [
  { href: "/#modele", tekst: "Modele", tylkoSzerokie: false },
  { href: "/opony-ciezarowe", tekst: "Rozmiary", tylkoSzerokie: false },
  { href: "/#kontakt", tekst: "Kontakt", tylkoSzerokie: true },
];

/**
 * Nagłówek przyklejony u góry (wysokość w `--naglowek`, globals.css). Na telefonie jeden rząd: logo, dwa linki
 * i słuchawka (kontakt jest w stopce każdej strony); od `sm` pełny numer w białej pigułce czytelnej na zdjęciu.
 */
export function Naglowek() {
  const tel = IMPORTER.telefony[0];
  return (
    <NaglowekPrzyklejony>
      <div className="mx-auto flex h-(--naglowek) max-w-strona items-center gap-x-5 px-5 md:gap-x-10 md:px-8">
        <Link href="/" className="shrink-0" aria-label="WellPlus, strona główna">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo.svg" alt="" width={168} height={25} className="h-[19px] w-auto sm:h-[24px] md:h-[28px]" />
        </Link>
        <nav aria-label="Główna">
          <ul className="flex gap-5 font-marka text-[0.9375rem] font-medium sm:gap-7">
            {LINKI.map((l) => (
              <li key={l.href} className={l.tylkoSzerokie ? "max-sm:hidden" : undefined}>
                <Link href={l.href} className="inline-block py-2 underline-offset-[6px] hover:text-marka hover:underline">
                  {l.tekst}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={tel.href}
          className="ml-auto inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-pigulka bg-bialy font-marka text-[0.9375rem] font-medium tabular-nums whitespace-nowrap shadow-[0_2px_10px_rgb(60_10_15/0.12)] hover:text-marka sm:px-4"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current text-marka sm:hidden">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
          </svg>
          <span className="hidden font-normal text-cichy sm:inline">Importer</span>
          <span className="max-sm:sr-only">{tel.wyswietl}</span>
        </a>
      </div>
    </NaglowekPrzyklejony>
  );
}
