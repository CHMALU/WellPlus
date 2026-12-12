import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MODELE, model as znajdz } from "@/dane/modele";
import { Model, metadaneModelu } from "@/widoki/Model";

export const dynamicParams = false;
export const generateStaticParams = () => MODELE.map((m) => ({ model: m.slug }));

type Props = { params: Promise<{ model: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = znajdz((await params).model);
  return m ? metadaneModelu("pl", m) : {};
}

export default async function StronaModelu({ params }: Props) {
  const m = znajdz((await params).model);
  if (!m) notFound();
  return <Model j="pl" m={m} />;
}
