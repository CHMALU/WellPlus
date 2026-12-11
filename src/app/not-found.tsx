import Link from "next/link";

export const metadata = { title: "Nie ma takiej strony" };

export default function NieZnaleziono() {
  return (
    <div className="mx-auto max-w-[76rem] px-5 py-20 md:px-8">
      <h1 className="text-tytul font-semibold tracking-[-0.02em] leading-[1.02]">Nie ma takiej strony</h1>
      <p className="mt-4 max-w-[52ch] text-wiekszy">
        Adres mógł się zmienić przy przebudowie strony. Wszystkie opony WellPlus są w&nbsp;tabeli rozmiarów.
      </p>
      <p className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/opony-ciezarowe"
          className="inline-flex min-h-12 items-center rounded-przycisk bg-marka px-6 font-semibold text-bialy hover:bg-marka-ciemna"
        >
          Rozmiary
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-12 items-center rounded-przycisk border border-linia-mocna bg-bialy px-6 font-semibold hover:border-tekst"
        >
          Strona główna
        </Link>
      </p>
    </div>
  );
}
