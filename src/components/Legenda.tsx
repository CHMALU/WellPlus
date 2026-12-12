import type { Jezyk } from "@/i18n/jezyki";
import { slownik } from "@/i18n/slownik";

/** Jak czytać oznaczenia w tabelach. Definicje ogólne (norma i etykieta UE), bez twierdzeń o produkcie. */
export function Legenda({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const id = t.kotwice.legenda;
  return (
    <section aria-labelledby={id} className="scroll-mt-4 text-maly md:scroll-mt-36">
      <h2 id={id} className="scroll-mt-4 text-wiekszy font-semibold md:scroll-mt-36">
        {t.legenda.tytul}
      </h2>
      <dl className="mt-3 gap-x-10 md:columns-2 [&>div]:mb-3 [&>div]:break-inside-avoid">
        {t.legenda.pozycje.map((p) => (
          <div key={p.dt}>
            <dt className="font-semibold">{p.dt}</dt>
            <dd className="text-cichy">{p.dd}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
