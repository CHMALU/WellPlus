import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { JEZYKI_OBCE, czyJezykObcy } from "@/i18n/jezyki";
import { metadaneUkladu } from "@/lib/seo";
import { Uklad } from "@/widoki/Uklad";

// Root layout wersji en i de (/en, /de): własny <html lang>. Przejście z pl i między językami to pełne wczytanie.
export const dynamicParams = false;
export const generateStaticParams = () => JEZYKI_OBCE.map((lang) => ({ lang }));

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  return czyJezykObcy(lang) ? metadaneUkladu(lang) : {};
}

export const viewport: Viewport = { themeColor: "#1a1318" };

export default async function UkladJezyka({ params, children }: Props) {
  const { lang } = await params;
  if (!czyJezykObcy(lang)) notFound();
  return <Uklad j={lang}>{children}</Uklad>;
}
