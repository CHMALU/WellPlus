import { Obraz } from "@/components/Obraz";
import { IMPORTER } from "@/lib/strona";
import { sierotki } from "@/lib/typografia";

/** Pasek kontaktu z importerem. Ten sam układ na każdej stronie (WCAG 3.2.6). */
export function Kontakt({ tytul = "Kontakt z importerem" }: { tytul?: string }) {
  return (
    <section id="kontakt" aria-labelledby="kontakt-tytul" className="scroll-mt-4 border-t border-linia bg-tlo-2">
      <div className="mx-auto grid max-w-strona gap-10 px-5 py-14 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">
        <div>
          <h2 id="kontakt-tytul" className="text-naglowek font-semibold">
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
                  className={`inline-flex min-h-12 min-w-[13rem] items-center justify-center rounded-przycisk px-5 text-wiekszy font-semibold tabular-nums max-sm:w-full ${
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
              className="text-wiekszy underline underline-offset-4 hover:no-underline"
            >
              {IMPORTER.email}
            </a>
          </p>
        </div>
        <figure>
          <Obraz
            nazwa="siedziba-zary"
            alt="Budynek firmy Chmal przy ul. Gospodarczej w Żarach: hala serwisu z sześcioma bramami i biuro obsługi"
            sizes="(min-width: 76rem) 36rem, (min-width: 48rem) 45vw, 90vw"
            className="h-auto w-full rounded-przycisk"
          />
          <figcaption className="mt-3 text-cichy">
            <address className="not-italic">
              {sierotki(IMPORTER.nazwa)}
              <br />
              {IMPORTER.ulica}, {IMPORTER.kodMiasto}
            </address>
            <a href={IMPORTER.mapa} className="mt-1 inline-block underline underline-offset-4 hover:no-underline">
              Pokaż na mapie Google
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
