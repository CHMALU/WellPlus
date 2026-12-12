import type { Model } from "@/dane/modele";
import { Obraz } from "@/components/Obraz";

/**
 * Opona na białej karcie z cieniem (jak przełącznik na starej stronie), postawiona na kole w tincie marki
 * (wzór: produkt na własnym podkładzie, Sleep Foundation). Przy dwóch wariantach bieżnika obie opony obok siebie.
 */
export function OponaNaKole({
  m,
  priorytet = false,
  wysokosc = "h-[19rem] sm:h-[24rem] lg:h-[28rem]",
}: {
  m: Model;
  priorytet?: boolean;
  wysokosc?: string;
}) {
  const dwie = m.zdjecia.length > 1;
  return (
    <figure className="relative overflow-hidden rounded-karta bg-bialy px-6 pt-8 pb-6 shadow-karta">
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-[46%] rounded-full bg-tint"
      />
      <div className={`relative flex items-end justify-center gap-4 ${wysokosc}`}>
        {m.zdjecia.map((z) => (
          <Obraz
            key={z.obraz}
            nazwa={z.obraz}
            alt={`Opona WellPlus ${m.nazwa}${z.podpis ? `, bieżnik: ${z.podpis}` : ""}`}
            sizes={dwie ? "(min-width: 48rem) 12rem, 30vw" : "(min-width: 48rem) 16rem, 45vw"}
            priorytet={priorytet}
            className={`h-full w-auto max-w-none ${dwie ? "max-h-[92%]" : ""} drop-shadow-[0_20px_16px_rgb(60_10_15/0.22)]`}
          />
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
