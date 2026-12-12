"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Link w nagłówku z `aria-current="page"`, gdy bieżąca ścieżka należy do jego działu: `aktywnyDla` to ścieżka
 * dokładna albo prefiks zakończony „/” (np. „Modele” → strony modeli `/opony-ciezarowe/…`, „Rozmiary” → tylko
 * `/opony-ciezarowe`). Stan aktywny jest w HTML od razu, więc przy przejściu podstrony nagłówek nie mruga.
 */
export function LinkNawigacji({
  href,
  aktywnyDla,
  children,
}: {
  href: string;
  aktywnyDla?: string;
  children: React.ReactNode;
}) {
  const sciezka = usePathname();
  const aktywny = !!aktywnyDla && (aktywnyDla.endsWith("/") ? sciezka.startsWith(aktywnyDla) : sciezka === aktywnyDla);
  return (
    <Link
      href={href}
      aria-current={aktywny ? "page" : undefined}
      className="inline-block py-2 decoration-2 underline-offset-[6px] hover:text-marka hover:underline aria-[current=page]:text-marka aria-[current=page]:underline"
    >
      {children}
    </Link>
  );
}
