import type { MetadataRoute } from "next";
import { MODELE } from "@/dane/modele";
import { STRONA } from "@/lib/strona";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const adresy = ["", "/opony-ciezarowe", ...MODELE.map((m) => `/opony-ciezarowe/${m.slug}`)];
  return adresy.map((a) => ({ url: `${STRONA.url}${a}` }));
}
