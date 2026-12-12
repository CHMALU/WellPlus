import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MODELE, model as znajdz } from "@/dane/modele";
import type { JezykObcy } from "@/i18n/jezyki";
import { czyJezykObcy } from "@/i18n/jezyki";
import { SEGMENT_LISTY } from "@/i18n/sciezki";
import { Model, metadaneModelu } from "@/widoki/Model";

export const dynamicParams = false;
// Parametr lang przychodzi z layoutu [lang]; segment listy (bez własnego layoutu) trzeba podać tutaj.
export const generateStaticParams = ({ params }: { params: { lang: string } }) =>
  MODELE.map((m) => ({ lista: SEGMENT_LISTY[params.lang as JezykObcy], model: m.slug }));

type Props = { params: Promise<{ lang: string; lista: string; model: string }> };

const sprawdz = async (params: Props["params"]) => {
  const { lang, lista, model } = await params;
  const m = znajdz(model);
  return czyJezykObcy(lang) && lista === SEGMENT_LISTY[lang] && m ? { j: lang, m } : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await sprawdz(params);
  return s ? metadaneModelu(s.j, s.m) : {};
}

export default async function StronaModeluJezyka({ params }: Props) {
  const s = await sprawdz(params);
  if (!s) notFound();
  return <Model j={s.j} m={s.m} />;
}
