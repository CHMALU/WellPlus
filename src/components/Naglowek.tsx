import Link from "next/link";
import { LinkNawigacji } from "@/components/LinkNawigacji";
import { NaglowekPrzyklejony } from "@/components/NaglowekPrzyklejony";
import { PrzelacznikJezyka } from "@/components/PrzelacznikJezyka";
import type { Jezyk } from "@/i18n/jezyki";
import { GLOWNA, LISTA, naGlownej, sciezka } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { IMPORTER } from "@/lib/strona";

/**
 * Nagłówek przyklejony u góry (wysokość w `--naglowek`, globals.css). Zawsze jeden rząd: logo, link do
 * rozmiarów, przełącznik języka „PL EN DE” i słuchawka (kontakt jest w stopce każdej strony; modele są na
 * pierwszym ekranie głównej i na każdej stronie modelu); poniżej 388 px bez linku do rozmiarów. Od `sm` pełny
 * numer w białej pigułce czytelnej na zdjęciu, od `md` link do modeli, od `lg` link do kontaktu, napis
 * „Importer” przy numerze i szersze odstępy (węższy rząd nie mieści ich obok przełącznika języka; elementy się
 * nie ściskają, więc za długi rząd widać jako przewijanie w kontroli szerokości).
 */
export function Naglowek({ j, przelacznikNaGlowna = false }: { j: Jezyk; przelacznikNaGlowna?: boolean }) {
  const t = slownik(j);
  const tel = IMPORTER.telefony[0];
  const linki = [
    { href: naGlownej(j, t.kotwice.modele), tekst: t.uklad.modele, ukryj: "max-md:hidden", aktywnyDla: `${sciezka(j, LISTA)}/` },
    { href: sciezka(j, LISTA), tekst: t.uklad.rozmiary, ukryj: "max-[24.25rem]:hidden", aktywnyDla: sciezka(j, LISTA) },
    { href: naGlownej(j, t.kotwice.kontakt), tekst: t.uklad.kontakt, ukryj: "max-lg:hidden", aktywnyDla: undefined },
  ];
  return (
    <NaglowekPrzyklejony>
      <div className="mx-auto flex h-(--naglowek) max-w-strona items-center gap-x-3 px-5 sm:gap-x-5 md:px-8 lg:gap-x-10">
        <Link href={sciezka(j, GLOWNA)} className="shrink-0" aria-label={t.uklad.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo.svg" alt="" width={168} height={25} className="h-[17px] w-auto sm:h-[24px] lg:h-[28px]" />
        </Link>
        <nav aria-label={t.uklad.nawigacja} className="shrink-0">
          <ul className="flex gap-5 font-marka text-[0.9375rem] font-medium sm:gap-7">
            {linki.map((l) => (
              <li key={l.href} className={l.ukryj}>
                <LinkNawigacji href={l.href} aktywnyDla={l.aktywnyDla}>
                  {l.tekst}
                </LinkNawigacji>
              </li>
            ))}
          </ul>
        </nav>
        <PrzelacznikJezyka j={j} etykieta={t.uklad.jezyk} naGlowna={przelacznikNaGlowna} />
        <a
          href={tel.href}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-pigulka bg-bialy font-marka text-[0.9375rem] font-medium tabular-nums whitespace-nowrap shadow-[0_2px_10px_rgb(60_10_15/0.12)] hover:text-marka sm:px-4"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current text-marka sm:hidden">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
          </svg>
          <span className="hidden font-normal text-cichy lg:inline">{t.uklad.importer}</span>
          <span className="max-sm:sr-only">{tel.wyswietl}</span>
        </a>
      </div>
    </NaglowekPrzyklejony>
  );
}
