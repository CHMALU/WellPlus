import { Obraz } from "@/components/Obraz";
import type { Jezyk } from "@/i18n/jezyki";
import { slownik } from "@/i18n/slownik";
import { IMPORTER, SKLEPY } from "@/lib/strona";
import { typografia } from "@/lib/typografia";

/** Kontakt z importerem. Ten sam układ na każdej stronie (WCAG 3.2.6), nad ciemną stopką. */
export function Kontakt({
  j,
  tytul,
  tlo = "tint",
}: {
  j: Jezyk;
  tytul?: string;
  /** Tło pasa: tint (domyślnie) albo papier, gdy sekcja nad nim jest już w tincie. */
  tlo?: "tint" | "papier";
}) {
  const t = slownik(j);
  const typo = typografia(j);
  return (
    <section
      id={t.kotwice.kontakt}
      aria-labelledby="kontakt-tytul"
      className={`scroll-mt-4 ${tlo === "tint" ? "bg-tint" : "bg-papier"}`}
    >
      <div className="wejscie mx-auto grid max-w-strona gap-10 px-5 pt-14 pb-24 md:grid-cols-2 md:items-center md:gap-16 md:px-8 md:pt-20 md:pb-32">
        <div>
          <h2 id="kontakt-tytul" className="text-naglowek">
            {tytul ?? t.kontakt.tytul}
          </h2>
          <p className="mt-3 max-w-[46ch]">{t.kontakt.tekst(typo(IMPORTER.nazwaWTekscie))}</p>
          <ul className="mt-8 space-y-3">
            {IMPORTER.telefony.map((tel, i) => (
              <li key={tel.href} className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href={tel.href}
                  className={`inline-flex min-h-12 min-w-[14rem] items-center justify-center rounded-pigulka px-6 font-marka text-wiekszy font-medium tabular-nums max-sm:w-full ${
                    i === 0
                      ? "bg-marka text-bialy hover:bg-marka-ciemna"
                      : "border border-linia-mocna bg-bialy hover:border-tekst"
                  }`}
                >
                  {tel.wyswietl}
                </a>
                <span className="text-cichy">{t.kontakt.telefon[tel.opis] ?? tel.opis}</span>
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
          <div className="mt-8 border-t border-linia-mocna/40 pt-6">
            <h3 className="font-marka text-wiekszy font-medium">{t.kontakt.gdzieKupic.tytul}</h3>
            <ul className="mt-3 space-y-2">
              {(["firmy", "indywidualni"] as const).map((k) => (
                <li key={k}>
                  <span className="text-cichy">{t.kontakt.gdzieKupic[k][0]}</span>{" "}
                  <a
                    href={SKLEPY[k]}
                    className="underline decoration-marka decoration-2 underline-offset-4 hover:text-marka"
                  >
                    {t.kontakt.gdzieKupic[k][1]}
                  </a>
                </li>
              ))}
            </ul>
            {t.kontakt.gdzieKupic.jezykStron && (
              <p className="mt-2 text-maly text-cichy">{t.kontakt.gdzieKupic.jezykStron}</p>
            )}
          </div>
        </div>
        <figure>
          {/* Rama jak zdjęcie na pierwszym ekranie: zaokrąglony dół i czerwona krawędź. */}
          <div className="overflow-hidden rounded-t-karta rounded-b-[56px] border-b-[6px] border-marka">
            <Obraz
              nazwa="siedziba-zary"
              alt={t.kontakt.altSiedziba}
              sizes="(min-width: 76rem) 36rem, (min-width: 48rem) 45vw, 90vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-4 text-cichy">
            <address className="not-italic">
              {typo(IMPORTER.nazwaWTekscie)}
              <br />
              {IMPORTER.ulica}, {IMPORTER.kodMiasto}
            </address>
            <a
              href={IMPORTER.mapa}
              className="mt-1 inline-block underline underline-offset-4 hover:text-tekst hover:no-underline"
            >
              {t.kontakt.mapa}
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
