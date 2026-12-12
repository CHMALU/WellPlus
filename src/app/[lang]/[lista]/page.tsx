import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { JezykObcy } from "@/i18n/jezyki";
import { czyJezykObcy } from "@/i18n/jezyki";
import { LISTA, SEGMENT_LISTY } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { metadaneStrony } from "@/lib/seo";
import { Rozmiary } from "@/widoki/Rozmiary";

// Segment listy przetłumaczony: tylko /en/truck-tyres i /de/lkw-reifen (inne pary 404).
export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { lang: string } }) => [
  { lista: SEGMENT_LISTY[params.lang as JezykObcy] },
];

type Props = { params: Promise<{ lang: string; lista: string }> };

const sprawdz = async (params: Props["params"]) => {
  const { lang, lista } = await params;
  return czyJezykObcy(lang) && lista === SEGMENT_LISTY[lang] ? lang : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const j = await sprawdz(params);
  if (!j) return {};
  const t = slownik(j);
  return metadaneStrony(j, LISTA, {
    tytul: t.meta.rozmiaryTytul,
    opis: t.meta.rozmiaryOpis,
    tytulOg: t.meta.rozmiaryOgTytul,
  });
}

export default async function StronaRozmiarowJezyka({ params }: Props) {
  const j = await sprawdz(params);
  if (!j) notFound();
  return <Rozmiary j={j} />;
}
