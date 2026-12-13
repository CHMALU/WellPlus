import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTYKULY, artykul as znajdz } from "@/dane/poradnik";
import { Artykul, metadaneArtykulu } from "@/widoki/Poradnik";

export const dynamicParams = false;
export const generateStaticParams = () => ARTYKULY.map((a) => ({ artykul: a.slug }));

type Props = { params: Promise<{ artykul: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = znajdz((await params).artykul);
  return a ? metadaneArtykulu(a) : {};
}

export default async function StronaArtykulu({ params }: Props) {
  const a = znajdz((await params).artykul);
  if (!a) notFound();
  return <Artykul a={a} />;
}
