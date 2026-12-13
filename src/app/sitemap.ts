import type { MetadataRoute } from "next";
import { MODELE } from "@/dane/modele";
import { ARTYKULY } from "@/dane/poradnik";
import { JEZYKI } from "@/i18n/jezyki";
import type { StronaId } from "@/i18n/sciezki";
import { GLOWNA, LISTA } from "@/i18n/sciezki";
import { adres, wersje } from "@/lib/seo";

export const dynamic = "force-static";

// Każda strona w każdym języku jako osobny wpis z pełną mapą hreflang (z sobą samą i x-default).
// Bez lastModified: nie mamy prawdziwej daty zmiany danych (data buildu wprowadzałaby Google w błąd).
const STRONY: StronaId[] = [GLOWNA, LISTA, ...MODELE.map((m) => ({ typ: "model", slug: m.slug }) as const)];

// Poradnik jest tylko po polsku: wpisy bez hreflang.
const PORADNIK: StronaId[] = [{ typ: "poradnik" }, ...ARTYKULY.map((a) => ({ typ: "artykul", slug: a.slug }) as const)];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STRONY.flatMap((s) => JEZYKI.map((j) => ({ url: adres(j, s), alternates: { languages: wersje(s) } }))),
    ...PORADNIK.map((s) => ({ url: adres("pl", s) })),
  ];
}
