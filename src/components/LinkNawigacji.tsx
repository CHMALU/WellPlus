"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Link w nagłówku z `aria-current="page"` na swojej podstronie (i jej podstronach). Stan aktywny jest w HTML od
 * razu, więc przy przejściu podstrony nagłówek nie mruga między „najechany” a „zwykły”. Kotwice (`/#…`) nie mają
 * stanu aktywnego.
 */
export function LinkNawigacji({ href, children }: { href: string; children: React.ReactNode }) {
  const sciezka = usePathname();
  const aktywny = !href.includes("#") && (sciezka === href || sciezka.startsWith(`${href}/`));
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
