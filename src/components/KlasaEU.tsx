import type { Klasa } from "@/dane/modele";

const KOLOR: Record<Klasa, string> = {
  A: "bg-eu-a",
  B: "bg-eu-b",
  C: "bg-eu-c",
  D: "bg-eu-d",
  E: "bg-eu-e",
};

/** Klasa etykiety UE: litera w kolorze tekstu, obok kwadrat w kolorze skali etykiety (znaczenie niesie litera). */
export function KlasaEU({ klasa, brak }: { klasa?: Klasa; /** „brak danych” w języku strony. */ brak: string }) {
  if (!klasa)
    return (
      <span className="text-cichy">
        <span aria-hidden="true">–</span>
        <span className="sr-only">{brak}</span>
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 font-semibold">
      <span aria-hidden="true" className={`inline-block size-2.5 rounded-klasa ${KOLOR[klasa]}`} />
      {klasa}
    </span>
  );
}
