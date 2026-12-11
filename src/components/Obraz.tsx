import manifest from "@/generated/obrazy.json";

type Wpis = { szer: number; wys: number; szerokosci: number[]; alfa: boolean };
const M = manifest as Record<string, Wpis>;

/**
 * Obraz z potoku scripts/obrazy.mjs: <picture> z AVIF i WebP w kilku szerokościach.
 * `sizes` opisuje szerokość obrazu w układzie (jak w atrybucie HTML), np. "(min-width: 64rem) 30vw, 60vw".
 */
export function Obraz({
  nazwa,
  alt,
  sizes,
  priorytet = false,
  className,
}: {
  nazwa: string;
  alt: string;
  sizes: string;
  priorytet?: boolean;
  className?: string;
}) {
  const m = M[nazwa];
  if (!m) throw new Error(`Brak obrazu „${nazwa}” w zasoby/obrazy`);
  const zestaw = (fmt: string) => m.szerokosci.map((w) => `/obrazy/${nazwa}-${w}.${fmt} ${w}w`).join(", ");
  const domyslna = m.szerokosci.find((w) => w >= 800) ?? m.szerokosci.at(-1);
  return (
    <picture>
      <source type="image/avif" srcSet={zestaw("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={zestaw("webp")} sizes={sizes} />
      <img
        src={`/obrazy/${nazwa}-${domyslna}.webp`}
        width={m.szer}
        height={m.wys}
        alt={alt}
        loading={priorytet ? "eager" : "lazy"}
        fetchPriority={priorytet ? "high" : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
