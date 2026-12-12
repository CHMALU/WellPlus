import Link from "next/link";
import { Obraz } from "@/components/Obraz";
import { Strona } from "@/components/Strona";
import { GLOWNA, LISTA, sciezka } from "@/i18n/sciezki";

/**
 * Strona 404 (jedna dla wszystkich języków, po polsku, z odnośnikami do wersji en i de). Renderuje ją
 * app/global-not-found.tsx: przy kilku root layoutach (pl i [lang]) to jedyny sposób na wspólne out/404.html.
 */
export function NieZnaleziono() {
  return (
    <Strona>
      <div className="mx-auto grid max-w-strona gap-10 px-5 pt-10 pb-24 md:grid-cols-2 md:items-center md:px-8 md:pt-16">
        <div>
          <h1 className="text-tytul leading-[0.95] tracking-[-0.03em]">Nie ma takiej strony</h1>
          <p className="mt-5 max-w-[46ch] text-wiekszy">
            Adres mógł się zmienić przy przebudowie strony. Wszystkie opony WellPlus są w&nbsp;tabeli rozmiarów.
          </p>
          <p className="mt-8 flex flex-wrap gap-3">
            <Link
              href={sciezka("pl", LISTA)}
              className="inline-flex min-h-12 items-center rounded-pigulka bg-marka px-7 font-marka font-medium text-bialy hover:bg-marka-ciemna"
            >
              Rozmiary
            </Link>
            <Link
              href={sciezka("pl", GLOWNA)}
              className="inline-flex min-h-12 items-center rounded-pigulka border border-linia-mocna bg-bialy px-7 font-marka font-medium hover:border-tekst"
            >
              Strona główna
            </Link>
          </p>
          <ul className="mt-8 space-y-1 text-cichy">
            <li lang="en">
              Page not found.{" "}
              <a href={sciezka("en", GLOWNA)} hrefLang="en" className="underline underline-offset-2 hover:text-tekst">
                WellPlus in English
              </a>
            </li>
            <li lang="de">
              Seite nicht gefunden.{" "}
              <a href={sciezka("de", GLOWNA)} hrefLang="de" className="underline underline-offset-2 hover:text-tekst">
                WellPlus auf Deutsch
              </a>
            </li>
          </ul>
        </div>
        <div className="overflow-hidden rounded-t-karta rounded-b-[56px] border-b-[6px] border-marka">
          <Obraz
            nazwa="trasa-swiatlo"
            alt="Ciągnik siodłowy we mgle na pustej drodze (zdjęcie z katalogu WellPlus)"
            sizes="(min-width: 48rem) 36rem, 90vw"
            className="h-64 w-full object-cover object-left md:h-96"
          />
        </div>
      </div>
    </Strona>
  );
}
