import type { Model } from "@/dane/modele";
import { Obraz } from "@/components/Obraz";

/**
 * Opona na białej karcie z cieniem (jak przełącznik na starej stronie), postawiona na kole w tincie marki
 * (wzór: produkt na własnym podkładzie, Sleep Foundation). Przy dwóch wariantach bieżnika obie opony obok siebie.
 */
export function OponaNaKole({
  m,
  priorytet = false,
  wysokosc = "h-[17rem] sm:h-[24rem] lg:h-[28rem]",
}: {
  m: Model;
  priorytet?: boolean;
  wysokosc?: string;
}) {
  const dwie = m.zdjecia.length > 1;
  return (
    <figure className="relative overflow-hidden rounded-karta bg-bialy px-4 pt-8 pb-6 shadow-karta sm:px-6">
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-[46%] rounded-full bg-tint"
      />
      <div className={`relative flex items-end justify-center gap-3 sm:gap-4 ${wysokosc}`}>
        {m.zdjecia.map((z) => (
          // Pole na oponę: obraz mieści się w nim w całości (dwie opony obok siebie także na telefonie).
          <div key={z.obraz} className={`flex h-full min-w-0 items-end justify-center ${dwie ? "flex-1 pt-[6%]" : ""}`}>
            <Obraz
              nazwa={z.obraz}
              alt={`Opona WellPlus ${m.nazwa}${z.podpis ? `, bieżnik: ${z.podpis}` : ""}`}
              sizes={dwie ? "(min-width: 48rem) 12rem, 30vw" : "(min-width: 48rem) 16rem, 45vw"}
              priorytet={priorytet}
              className="h-auto max-h-full w-auto max-w-full drop-shadow-[0_20px_16px_rgb(60_10_15/0.22)]"
            />
          </div>
        ))}
      </div>
      {dwie && (
        <figcaption className="relative mt-3 flex justify-center gap-10 text-maly text-cichy">
          {m.zdjecia.map((z) => (
            <span key={z.obraz}>{z.podpis}</span>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
