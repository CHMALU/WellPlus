import type { Metadata } from "next";
import { Uklad } from "@/widoki/Uklad";
import { NieZnaleziono } from "@/widoki/NieZnaleziono";
import { STRONA } from "@/lib/strona";

// Jedna strona 404 dla całej witryny (kilka root layoutów: pl i [lang]); eksport zapisuje ją jako out/404.html.
// Po polsku, z odnośnikami do /en i /de; przełącznik języka prowadzi na strony główne.
export const metadata: Metadata = {
  metadataBase: new URL(STRONA.url),
  title: "Nie ma takiej strony | WellPlus",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function GlobalNotFound() {
  return (
    <Uklad j="pl" przelacznikNaGlowna>
      <NieZnaleziono />
    </Uklad>
  );
}
