import Link from "next/link";
import type { Model, Zastosowanie } from "@/dane/modele";
import { MODELE, OS_NAZWA, ZASTOSOWANIE_NAZWA } from "@/dane/modele";
import { Obraz } from "@/components/Obraz";
import { rozmiarow, zakresObreczy } from "@/lib/format";

const GRUPY: { klucz: Zastosowanie; opis: string }[] = [
  { klucz: "regionalne", opis: "Bieżniki na oś prowadzącą, napędową i\u00a0naczepę." },
  { klucz: "on-off", opis: "Bieżniki na wszystkie osie i\u00a0na oś napędową (w\u00a0katalogu: on&off road)." },
];

function Opona({ m, priorytet }: { m: Model; priorytet: boolean }) {
  // Telefon: wiersz z małym renderem (5 modeli na jednym ekranie). Od sm: kolumny w jednym rzędzie i skali.
  return (
    <li className="border-b border-linia max-sm:py-3 sm:border-b-0 sm:border-l sm:pl-5 sm:first:border-l-0 sm:first:pl-0">
      <Link href={`/opony-ciezarowe/${m.slug}`} className="group flex items-center gap-5 sm:block">
        {/* Stała wysokość: rendery mają różne proporcje, a opony mają stać w jednym rzędzie i skali. */}
        <div className="flex h-28 w-20 shrink-0 items-end justify-center sm:h-64 sm:w-auto lg:h-72">
          <Obraz
            nazwa={m.zdjecia[0].obraz}
            alt={`Opona WellPlus ${m.nazwa}`}
            sizes="(min-width: 64rem) 12rem, (min-width: 40rem) 10rem, 5rem"
            priorytet={priorytet}
            className="h-full w-auto max-w-none transition-transform duration-200 motion-safe:group-hover:-translate-y-1"
          />
        </div>
        <span className="block">
          <span className="block text-wiekszy font-semibold text-marka group-hover:underline sm:mt-4">{m.nazwa}</span>
          <span className="block font-medium">{OS_NAZWA[m.os]}</span>
          <span className="block text-maly text-cichy">
            {rozmiarow(m.rozmiary)}, {zakresObreczy(m.rozmiary)}
          </span>
        </span>
      </Link>
    </li>
  );
}

/** Cała linia modeli obok siebie, w jednym kadrze, podzielona zastosowaniem (element podpisowy strony). */
export function ModeleRzad() {
  return (
    <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-0">
      {GRUPY.map((g, gi) => {
        const modele = MODELE.filter((m) => m.zastosowanie === g.klucz);
        return (
          <section
            key={g.klucz}
            aria-labelledby={`grupa-${g.klucz}`}
            className={gi > 0 ? "lg:border-l lg:border-linia-mocna lg:pl-8" : "lg:pr-8"}
          >
            <h3 id={`grupa-${g.klucz}`} className="text-wiekszy font-semibold first-letter:uppercase">
              {ZASTOSOWANIE_NAZWA[g.klucz]}
            </h3>
            <p className="text-cichy">{g.opis}</p>
            <ul
              className={`mt-4 border-t border-linia sm:mt-6 sm:grid sm:border-t-0 ${modele.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"} sm:gap-5`}
            >
              {modele.map((m, i) => (
                <Opona key={m.slug} m={m} priorytet={gi === 0 && i < 3} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
