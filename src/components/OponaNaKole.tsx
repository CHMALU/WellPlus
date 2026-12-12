import type { Model } from "@/dane/modele";
import { opisDanych } from "@/dane/tlumaczenia";
import { Obraz } from "@/components/Obraz";
import type { Jezyk } from "@/i18n/jezyki";
import { slownik } from "@/i18n/slownik";

/**
 * Opona na białej karcie z cieniem (jak przełącznik na starej stronie), postawiona na kole w tincie marki
 * (wzór: produkt na własnym podkładzie, Sleep Foundation). Przy dwóch wariantach bieżnika obie opony obok siebie,
 * każda z podpisem pod sobą.
 */
export function OponaNaKole({
  j,
  m,
  priorytet = false,
  wysokosc = "h-[17rem] sm:h-[24rem] lg:h-[28rem]",
}: {
  j: Jezyk;
  m: Model;
  priorytet?: boolean;
  wysokosc?: string;
}) {
  const dwie = m.zdjecia.length > 1;
  const wariant = opisDanych(j).wariant;
  return (
    <div className="relative overflow-hidden rounded-karta bg-bialy px-4 pt-8 pb-5 shadow-karta sm:px-6">
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-[50%] rounded-full bg-tint"
      />
      <div className="relative flex justify-center gap-3 sm:gap-4">
        {m.zdjecia.map((z) => (
          <figure key={z.obraz} className={`flex min-w-0 flex-col items-center ${dwie ? "flex-1" : ""}`}>
            {/* Pole na oponę: obraz mieści się w nim w całości (dwie opony obok siebie także na telefonie). */}
            <div className={`flex w-full items-end justify-center ${wysokosc} ${dwie ? "pt-[6%]" : ""}`}>
              <Obraz
                nazwa={z.obraz}
                alt={slownik(j).altOpony(m.nazwa, wariant(z.podpis))}
                sizes={dwie ? "(min-width: 48rem) 12rem, 40vw" : "(min-width: 48rem) 16rem, 60vw"}
                priorytet={priorytet}
                className="h-auto max-h-full w-auto max-w-full drop-shadow-[0_20px_16px_rgb(60_10_15/0.22)]"
              />
            </div>
            {dwie && z.podpis && (
              <figcaption className="mt-3 rounded-pigulka bg-bialy/80 px-3 text-maly text-cichy">{wariant(z.podpis)}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}
