import type { Zastosowanie } from "@/dane/modele";
import { MODELE } from "@/dane/modele";
import { opisDanych } from "@/dane/tlumaczenia";
import { Obraz } from "@/components/Obraz";
import type { Jezyk } from "@/i18n/jezyki";
import { FORMY, odmiana } from "@/i18n/liczebniki";
import { slownik } from "@/i18n/slownik";

/** Zastosowania: zdjęcie z katalogu i kadr (ciężarówka po lewej stronie obu zdjęć). */
export const ZASTOSOWANIA: { klucz: Zastosowanie; zdjecie: string; pozycja: string }[] = [
  { klucz: "regionalne", zdjecie: "trasa-zmierzch", pozycja: "object-[22%_50%]" },
  { klucz: "on-off", zdjecie: "budowa-wywrotka", pozycja: "object-[30%_60%]" },
];

/**
 * „Na trasę i na budowę”: dwa wejścia według zastosowania, między pierwszym ekranem a sliderem bieżników. Klik przewija
 * do slidera i wybiera pierwszy bieżnik grupy (kotwica z t.kotwice.zastosowanie). Kafel to jeden odnośnik (nazwa w h3,
 * rozciągnięta).
 *
 * Zaokrąglone kafle leżą na różowym pasie na całą szerokość okna (uwaga Dawida z 23.12: kafle były dobre, brakowało
 * odgraniczenia od czerwonej sceny pod spodem). `relative`: pas zakrywa mgłę spod opony pierwszego ekranu. Tytuł stoi obok kafli, nie nad nimi; nad nimi dopiero poniżej 1024 px.
 */
export function Zastosowania({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const g = t.glowna;
  const d = opisDanych(j);
  return (
    <section aria-labelledby="zastosowania-tytul" className="relative mt-12 bg-tint-mocny md:mt-16">
      <div className="mx-auto max-w-strona px-5 py-12 md:px-8 md:py-20 lg:grid lg:grid-cols-[16rem_1fr] lg:items-center lg:gap-10">
        <h2 id="zastosowania-tytul" className="text-naglowek text-balance">
          {g.zastosowaniaTytul}
        </h2>
        <ul className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-6 lg:mt-0">
          {ZASTOSOWANIA.map((z) => {
            const modele = MODELE.filter((m) => m.zastosowanie === z.klucz);
            return (
              <li
                key={z.klucz}
                className="wejscie group relative isolate flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-karta bg-noc text-bialy outline-offset-4 outline-marka has-[a:focus-visible]:outline-3 md:min-h-[26rem]"
              >
                {/* `sizes`: zdjęcie (2,57:1) wypełnia 78% wysokości kafla, więc jest szersze niż kafel. */}
                <Obraz
                  nazwa={z.zdjecie}
                  alt={g.zastosowania[z.klucz].alt}
                  sizes="(min-width: 48rem) 53rem, 44rem"
                  className={`absolute inset-x-0 top-0 -z-20 h-[78%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${z.pozycja}`}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-linear-to-t from-noc from-24% via-noc/70 via-45% to-transparent to-70%"
                />
                <div className="p-5 md:p-7">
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
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
