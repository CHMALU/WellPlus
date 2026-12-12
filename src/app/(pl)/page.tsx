import type { Metadata } from "next";
import { GLOWNA } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { metadaneStrony } from "@/lib/seo";
import { Glowna } from "@/widoki/Glowna";

const t = slownik("pl");
export const metadata: Metadata = metadaneStrony("pl", GLOWNA, {
  tytul: undefined,
  opis: t.meta.opis,
  tytulOg: t.meta.tytul,
});

export default function StronaGlowna() {
  return <Glowna j="pl" />;
}
