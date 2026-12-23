import type { Zastosowanie } from "@/dane/modele";
import { MODELE } from "@/dane/modele";
import { opisDanych } from "@/dane/tlumaczenia";
import { Obraz } from "@/components/Obraz";
import type { Jezyk } from "@/i18n/jezyki";
import { FORMY, odmiana } from "@/i18n/liczebniki";
import { slownik } from "@/i18n/slownik";

/** Zastosowania: zdjęcie z katalogu i kadr (ciężarówka po lewej stronie obu zdjęć). */
export const ZASTOSOWANIA: { klucz: Zastosowanie; zdjecie: string; pozycja: string }[] = [
  { klucz: "regionalne", zdjecie: "trasa-zmierzch", pozycja: "object-[0%_50%]" },
  { klucz: "on-off", zdjecie: "budowa-wywrotka", pozycja: "object-[20%_60%]" },
];

/**
 * „Na trasę i na budowę”: dwa wejścia według zastosowania, między pierwszym ekranem a sliderem bieżników. Klik przewija
 * do slidera i wybiera pierwszy bieżnik grupy (kotwica z t.kotwice.zastosowanie). Wiersz to jeden odnośnik.
 *
 * Bez osobnego tytułu (h2 tylko dla czytnika ekranu): zdanie „Na trasę / i na budowę” jest rozbite na dwa duże napisy
 * przy zdjęciach. Zdjęcia w kształcie pigułki wjeżdżają zza krawędzi okna: pierwsze z lewej, drugie z prawej.
 */
export function Zastosowania({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const g = t.glowna;
  return (
    <section aria-labelledby="zastosowania-tytul" className="overflow-x-clip pt-14 md:pt-20">
      <h2 id="zastosowania-tytul" className="sr-only">
        {g.zastosowaniaTytul}
      </h2>
      <ul className="grid gap-10 md:gap-8">
        {ZASTOSOWANIA.map((z) => {
          const modele = MODELE.filter((m) => m.zastosowanie === z.klucz);
          return (
            <li
              key={z.klucz}
              className="wejscie group relative grid items-center gap-5 md:grid-cols-2 md:gap-14"
            >
              <span className="block h-44 overflow-hidden bg-noc max-md:group-odd:mr-5 max-md:group-even:ml-5 group-odd:rounded-r-pigulka group-even:rounded-l-pigulka md:h-[clamp(15rem,21vw,24rem)] md:group-even:order-2">
                <Obraz
                  nazwa={z.zdjecie}
                  alt={g.zastosowania[z.klucz].alt}
                  sizes="(min-width: 48rem) max(56vw, 39rem), 30rem"
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${z.pozycja}`}
                />
              </span>
              <div className="w-full px-5 md:max-w-[36.25rem] md:px-0 md:group-odd:pr-8 md:group-even:justify-self-end md:group-even:pl-8">
                <h3 className="font-marka text-podtytul">
                  <a
                    href={`#${t.kotwice.zastosowanie[z.klucz]}`}
                    className="after:absolute after:inset-0 focus-visible:outline-none"
                  >
                    {g.zastosowania[z.klucz].haslo}
                  </a>
                </h3>
                <p className="mt-2 text-cichy md:text-wiekszy">{g.zastosowania[z.klucz].zdanie}</p>
                <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 font-marka font-medium">
                  <span className="inline-flex min-h-12 items-center rounded-pigulka bg-tekst px-6 text-bialy outline-offset-4 outline-marka transition-colors group-has-[a:focus-visible]:outline-3 group-hover:bg-marka">
                    {g.pokazBiezniki(odmiana(j, modele.length, FORMY.bieznik[j]))}
                  </span>
                  <span>POWER {modele.map((m) => m.nazwa.replace(/^POWER\s+/, "")).join(", ")}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
