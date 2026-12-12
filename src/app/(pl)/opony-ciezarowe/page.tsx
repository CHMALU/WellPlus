import type { Metadata } from "next";
import { LISTA } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { metadaneStrony } from "@/lib/seo";
import { Rozmiary } from "@/widoki/Rozmiary";

const t = slownik("pl");
export const metadata: Metadata = metadaneStrony("pl", LISTA, {
  tytul: t.meta.rozmiaryTytul,
  opis: t.meta.rozmiaryOpis,
  tytulOg: t.meta.rozmiaryOgTytul,
});

export default function StronaRozmiarow() {
  return <Rozmiary j="pl" />;
}
