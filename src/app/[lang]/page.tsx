import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { czyJezykObcy } from "@/i18n/jezyki";
import { GLOWNA } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { metadaneStrony } from "@/lib/seo";
import { Glowna } from "@/widoki/Glowna";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!czyJezykObcy(lang)) return {};
  const t = slownik(lang);
  return metadaneStrony(lang, GLOWNA, { tytul: undefined, opis: t.meta.opis, tytulOg: t.meta.tytul });
}

export default async function StronaGlownaJezyka({ params }: Props) {
  const { lang } = await params;
  if (!czyJezykObcy(lang)) notFound();
  return <Glowna j={lang} />;
}
