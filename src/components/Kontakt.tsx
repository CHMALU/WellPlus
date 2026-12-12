import { Obraz } from "@/components/Obraz";
import { IMPORTER } from "@/lib/strona";
import { sierotki } from "@/lib/typografia";

/** Kontakt z importerem. Ten sam układ na każdej stronie (WCAG 3.2.6), nad ciemną stopką. */
export function Kontakt({
  tytul = "Kontakt z importerem",
  tlo = "tint",
}: {
  tytul?: string;
  /** Tło pasa: tint (domyślnie) albo papier, gdy sekcja nad nim jest już w tincie. */
  tlo?: "tint" | "papier";
}) {
  return (
    <section id="kontakt" aria-labelledby="kontakt-tytul" className={`scroll-mt-4 ${tlo === "tint" ? "bg-tint" : "bg-papier"}`}>
      <div className="wejscie mx-auto grid max-w-strona gap-10 px-5 pt-14 pb-24 md:grid-cols-2 md:items-center md:gap-16 md:px-8 md:pt-20 md:pb-32">
        <div>
          <h2 id="kontakt-tytul" className="text-naglowek">
            {tytul}
          </h2>
          <p className="mt-3 max-w-[46ch]">
            Opony WellPlus sprowadza do Polski {sierotki(IMPORTER.nazwa)} z&nbsp;Żar. Zadzwoń albo napisz: pomożemy
            dobrać bieżnik do osi i&nbsp;trasy.
          </p>
          <ul className="mt-8 space-y-3">
            {IMPORTER.telefony.map((t, i) => (
              <li key={t.href} className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href={t.href}
                  className={`inline-flex min-h-12 min-w-[14rem] items-center justify-center rounded-pigulka px-6 font-marka text-wiekszy font-medium tabular-nums max-sm:w-full ${
                    i === 0
                      ? "bg-marka text-bialy hover:bg-marka-ciemna"
                      : "border border-linia-mocna bg-bialy hover:border-tekst"
                  }`}
                >
                  {t.wyswietl}
                </a>
                <span className="text-cichy">{t.opis}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <a
              href={`mailto:${IMPORTER.email}`}
              className="font-marka text-wiekszy underline decoration-marka decoration-2 underline-offset-[6px] hover:text-marka"
            >
              {IMPORTER.email}
            </a>
          </p>
        </div>
        <figure>
          {/* Rama jak zdjęcie na pierwszym ekranie: zaokrąglony dół i czerwona krawędź. */}
          <div className="overflow-hidden rounded-t-karta rounded-b-[56px] border-b-[6px] border-marka">
            <Obraz
              nazwa="siedziba-zary"
              alt="Budynek firmy Chmal przy ul. Gospodarczej w Żarach: hala serwisu z sześcioma bramami i biuro obsługi"
              sizes="(min-width: 76rem) 36rem, (min-width: 48rem) 45vw, 90vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-4 text-cichy">
            <address className="not-italic">
              {sierotki(IMPORTER.nazwa)}
              <br />
              {IMPORTER.ulica}, {IMPORTER.kodMiasto}
            </address>
            <a
              href={IMPORTER.mapa}
              className="mt-1 inline-block underline underline-offset-4 hover:text-tekst hover:no-underline"
            >
              Pokaż na mapie Google
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
