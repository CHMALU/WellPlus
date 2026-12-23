import type { Zastosowanie } from "@/dane/modele";
import { MODELE } from "@/dane/modele";
import { opisDanych } from "@/dane/tlumaczenia";
import { Obraz } from "@/components/Obraz";
import type { Jezyk } from "@/i18n/jezyki";
import { FORMY, odmiana } from "@/i18n/liczebniki";
import { slownik } from "@/i18n/slownik";

/** Zastosowania w kolejności na stronie (z tej listy powstają też grupy slidera). */
export const ZASTOSOWANIA: { klucz: Zastosowanie }[] = [{ klucz: "regionalne" }, { klucz: "on-off" }];

/**
 * „Na trasę i na budowę”: dwa wejścia według zastosowania, między pierwszym ekranem a sliderem bieżników. Klik przewija
 * do slidera i wybiera pierwszy bieżnik grupy (kotwica z t.kotwice.zastosowanie). Wiersz to jeden odnośnik.
 *
 * Jedno zdjęcie na całą szerokość okna: ciągnik po lewej, tytuł i dwa wejścia na pustej drodze po prawej, bez kafli.
 * Telefon: zdjęcie u góry, wejścia pod nim na ciemnym tle.
 */
export function Zastosowania({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const g = t.glowna;
  const d = opisDanych(j);
  return (
    <section
      aria-labelledby="zastosowania-tytul"
      className="relative isolate mt-12 overflow-hidden bg-noc text-bialy md:mt-16 lg:flex lg:min-h-[max(36rem,38.9vw)] lg:items-center"
    >
      {/* Od 1024 px zdjęcie jest szersze niż okno i przycięte z lewej: naczepa kończy się przed tekstem. */}
      <Obraz
        nazwa="trasa-zmierzch"
        alt={g.zastosowania.regionalne.alt}
        sizes="(min-width: 64rem) max(118vw, 93rem), 58rem"
        className="relative -z-20 h-[17rem] w-full object-cover object-[22%_50%] md:h-[22rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[118%] lg:max-w-none lg:object-[60%_50%]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[17rem] bg-linear-to-t from-noc from-12% to-transparent to-60% md:h-[22rem] lg:inset-0 lg:h-full lg:bg-linear-to-r lg:from-transparent lg:from-35% lg:via-noc/75 lg:via-58% lg:to-noc/75"
      />
      <div className="mx-auto w-full max-w-strona px-5 pb-10 md:px-8 lg:py-16">
        <div className="wejscie max-lg:-mt-8 lg:ml-auto lg:w-[31rem]">
          <h2 id="zastosowania-tytul" className="text-naglowek">
            {g.zastosowaniaTytul}
          </h2>
          <ul className="mt-6 lg:mt-8">
            {ZASTOSOWANIA.map((z) => {
              const modele = MODELE.filter((m) => m.zastosowanie === z.klucz);
              return (
                <li
                  key={z.klucz}
                  className="group relative border-t border-bialy/30 py-6 outline-offset-4 outline-bialy has-[a:focus-visible]:outline-3 md:py-7"
                >
                  <h3 className="font-marka text-[1.5rem] leading-tight first-letter:uppercase md:text-[1.75rem]">
                    <a
                      href={`#${t.kotwice.zastosowanie[z.klucz]}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {d.zastosowanie[z.klucz]}
                    </a>
                  </h3>
                  <p className="mt-1.5 text-noc-tekst">{g.zastosowania[z.klucz].zdanie}</p>
                  <p className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 font-marka font-medium">
                    <span>POWER {modele.map((m) => m.nazwa.replace(/^POWER\s+/, "")).join(", ")}</span>
                    <span className="inline-flex min-h-11 items-center rounded-pigulka bg-bialy px-5 text-[0.9375rem] text-tekst transition-colors group-hover:bg-marka group-hover:text-bialy">
                      {g.pokazBiezniki(odmiana(j, modele.length, FORMY.bieznik[j]))}
                    </span>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
