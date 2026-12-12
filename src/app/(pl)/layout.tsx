import type { Metadata, Viewport } from "next";
import { metadaneUkladu } from "@/lib/seo";
import { Uklad } from "@/widoki/Uklad";

// Root layout wersji polskiej (adresy bez prefiksu). en i de mają własny root layout w app/[lang].
export const metadata: Metadata = metadaneUkladu("pl");

// Kolor paska przeglądarki = --color-noc (metadane wymagają wartości, nie zmiennej CSS).
export const viewport: Viewport = { themeColor: "#1a1318" };

export default function UkladPl({ children }: { children: React.ReactNode }) {
  return <Uklad j="pl">{children}</Uklad>;
}
