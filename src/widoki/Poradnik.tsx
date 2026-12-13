import type { Metadata } from "next";
import Link from "next/link";
import { Kontakt } from "@/components/Kontakt";
import { Obraz } from "@/components/Obraz";
import { Strona } from "@/components/Strona";
import { model as modelPoSlugu } from "@/dane/modele";
import type { Artykul as DaneArtykulu } from "@/dane/poradnik";
import { ARTYKULY, PORADNIK_TEKSTY as T } from "@/dane/poradnik";
import { GLOWNA, sciezka } from "@/i18n/sciezki";
import { jsonLdArtykul, jsonLdPoradnik, skryptJsonLd } from "@/lib/daneStrukturalne";
import { Markdown } from "@/lib/markdown";
import { metadanePoradnika } from "@/lib/seo";

const PORADNIK = { typ: "poradnik" } as const;
const doArtykulu = (slug: string) => sciezka("pl", { typ: "artykul", slug });

export const metadanePoradnikaListy = (): Metadata =>
  metadanePoradnika(PORADNIK, { tytul: T.metaTytul, opis: T.metaOpis });

export const metadaneArtykulu = (a: DaneArtykulu): Metadata =>
  metadanePoradnika({ typ: "artykul", slug: a.slug }, { tytul: a.tytul, opis: a.metaOpis });

function Okruszki({ a }: { a?: DaneArtykulu }) {
  return (
    <nav aria-label={T.okruszki} className="pt-4 text-maly text-cichy">
      <Link href={sciezka("pl", GLOWNA)} className="hover:underline">
        WellPlus
      </Link>
      <span aria-hidden="true"> / </span>
      {a ? (
        <>
          <Link href={sciezka("pl", PORADNIK)} className="hover:underline">
            {T.tytul}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{a.tytul}</span>
        </>
      ) : (
        <span aria-current="page">{T.tytul}</span>
      )}
    </nav>
  );
}

/** Karty artykułów: cała karta jest odnośnikiem (nazwa w nagłówku rozciągnięta na kartę). */
export function KartyArtykulow({ artykuly, poziom }: { artykuly: DaneArtykulu[]; poziom: "h2" | "h3" }) {
  const N = poziom;
  return (
    <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
      {artykuly.map((a) => (
        <li
          key={a.slug}
          className="group relative flex flex-col rounded-karta bg-bialy p-6 outline-offset-4 outline-marka has-[a:focus-visible]:outline-2 md:p-8"
        >
          <N className="font-marka text-[1.375rem] leading-tight font-medium md:text-[1.625rem]">
            <Link href={doArtykulu(a.slug)} className="after:absolute after:inset-0 focus-visible:outline-none">
              {a.tytul}
            </Link>
          </N>
          <p className="mt-3 text-cichy">{a.lead}</p>
          <p className="mt-auto pt-5 font-marka font-medium">
            <span className="underline decoration-marka/40 decoration-2 underline-offset-[6px] transition-[text-decoration-color] group-hover:decoration-marka">
              {T.czytaj}
            </span>
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Lista artykułów poradnika (/poradnik, tylko pl). */
export function Poradnik() {
  return (
    <Strona>
      <script type="application/ld+json" dangerouslySetInnerHTML={skryptJsonLd(jsonLdPoradnik())} />
      <div className="mx-auto max-w-strona px-5 pb-16 md:px-8 md:pb-24">
        <Okruszki />
        <h1 className="mt-6 text-tytul leading-[0.95] tracking-[-0.03em] md:mt-10">{T.tytul}</h1>
        <p className="mt-5 max-w-[56ch] text-wiekszy">{T.lead}</p>
        <div className="mt-10 md:mt-14">
          <KartyArtykulow artykuly={ARTYKULY} poziom="h2" />
        </div>
      </div>
      <Kontakt j="pl" />
    </Strona>
  );
}

/** Artykuł poradnika (/poradnik/<slug>): treść, opony z artykułu (linki do modeli), inne teksty, kontakt. */
export function Artykul({ a }: { a: DaneArtykulu }) {
  const modele = a.modele.map(modelPoSlugu).filter((m) => m !== undefined);
  const inne = ARTYKULY.filter((x) => x.slug !== a.slug);
  return (
    <Strona>
      <script type="application/ld+json" dangerouslySetInnerHTML={skryptJsonLd(jsonLdArtykul(a))} />
      <article className="mx-auto max-w-strona px-5 pb-16 md:px-8 md:pb-24">
        <Okruszki a={a} />
        <header className="mt-6 max-w-[68ch] md:mt-10">
          <h1 className="text-[clamp(2.25rem,1.5rem+3vw,3.75rem)] leading-[1.05] tracking-[-0.025em] text-balance">
            {a.tytul}
          </h1>
          <p className="mt-5 text-[1.25rem] leading-relaxed text-cichy">{a.lead}</p>
        </header>
        <div className="artykul mt-8 md:mt-10">
          <Markdown tekst={a.tresc} />
        </div>
      </article>

      <section
        aria-labelledby="poradnik-modele"
        className="rounded-t-[40px] bg-tint pt-12 pb-16 md:rounded-t-[64px] md:pt-16 md:pb-20"
      >
        <div className="mx-auto max-w-strona px-5 md:px-8">
          <h2 id="poradnik-modele" className="text-naglowek">
            {T.modeleTytul}
          </h2>
          <ul className="mt-8 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-5 md:mt-10">
            {modele.map((m) => (
              <li key={m.slug}>
                <Link
                  href={sciezka("pl", { typ: "model", slug: m.slug })}
                  className="group flex flex-col items-center gap-3 text-center font-marka font-medium text-marka-ciemna"
                >
                  <Obraz
                    nazwa={m.zdjecia[0].obraz}
                    alt=""
                    sizes="(min-width: 48rem) 7rem, 25vw"
                    className="h-28 w-auto drop-shadow-[0_10px_8px_rgb(60_10_15/0.18)] transition-[translate] duration-200 group-hover:-translate-y-1 md:h-36"
                  />
                  <span className="underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-marka">
                    {m.nazwa}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {inne.length > 0 && (
            <>
              <h2 className="mt-16 text-naglowek md:mt-20">{T.inne}</h2>
              <div className="mt-8">
                <KartyArtykulow artykuly={inne} poziom="h3" />
              </div>
            </>
          )}
        </div>
      </section>
      <Kontakt j="pl" tlo="papier" />
    </Strona>
  );
}
