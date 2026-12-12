"use client";

import { usePathname } from "next/navigation";
import type { Jezyk } from "@/i18n/jezyki";
import { JEZYKI, LOKALE } from "@/i18n/jezyki";
import { GLOWNA, rozpoznaj, sciezka } from "@/i18n/sciezki";

/**
 * Przełącznik języka „PL EN DE”: zwykłe linki (pełne wczytanie strony, bo każdy język ma własny root layout)
 * do odpowiednika bieżącej strony, z `hreflang` i `lang`; bieżący język ma `aria-current`. Bez automatycznych
 * przekierowań po języku przeglądarki. Adres strony z `usePathname` (jest też w HTML z builda).
 * Od md na białej pigułce jak numer telefonu: na głównej nagłówek leży wtedy na zdjęciu (kontrast tekstu).
 */
export function PrzelacznikJezyka({ j, etykieta, naGlowna }: { j: Jezyk; etykieta: string; naGlowna: boolean }) {
  const sciezkaTeraz = usePathname();
  const strona = naGlowna ? GLOWNA : rozpoznaj(sciezkaTeraz ?? "/");
  return (
    <nav aria-label={etykieta} className="ml-auto shrink-0">
      <ul className="flex font-marka text-[0.8125rem] font-medium sm:text-[0.9375rem] md:rounded-pigulka md:bg-bialy md:px-1.5 md:shadow-[0_2px_10px_rgb(60_10_15/0.12)]">
        {JEZYKI.map((x) => (
          <li key={x}>
            <a
              href={sciezka(x, strona)}
              hrefLang={x}
              lang={x}
              aria-current={x === j ? "page" : undefined}
              className="inline-flex min-h-11 min-w-7 items-center justify-center decoration-2 underline-offset-[6px] hover:text-marka hover:underline aria-[current=page]:text-marka aria-[current=page]:underline sm:min-w-10"
            >
              {x.toUpperCase()}
              <span className="sr-only"> – {LOKALE[x].nazwa}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
