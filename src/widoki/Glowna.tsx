import Link from "next/link";
import type { Model, Zastosowanie } from "@/dane/modele";
import { MODELE, obrecz, wszystkieRozmiary } from "@/dane/modele";
import { opisDanych } from "@/dane/tlumaczenia";
import { Obraz } from "@/components/Obraz";
import { Kontakt } from "@/components/Kontakt";
import { WyborModelu } from "@/components/WyborModelu";
import { Strona } from "@/components/Strona";
import type { Jezyk } from "@/i18n/jezyki";
import { FORMY, odmiana } from "@/i18n/liczebniki";
import { LISTA, sciezka } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { jsonLdGlowna, skryptJsonLd } from "@/lib/daneStrukturalne";
import { cale, kotwicaObreczy, kotwicaRozmiaru, pokazRozmiar, rozmiarow, srednica, zakresObreczy } from "@/lib/format";
import { IMPORTER, KATALOG_PDF } from "@/lib/strona";
import { typografia } from "@/lib/typografia";

const rozmiary = wszystkieRozmiary();
const obrecze = [...new Set(rozmiary.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));
const liczbaRozmiarow = new Set(rozmiary.map((r) => r.rozmiar)).size;
const unikalne = (o: string) =>
  [...new Set(rozmiary.filter((r) => obrecz(r.rozmiar) === o).map((r) => r.rozmiar))].sort();

/** Szybki wybór na krawędzi zdjęcia: oś → zakładka przełącznika modeli (#power-…). Napisy w słowniku. */
const SZYBKI_WYBOR = ["power-s", "power-d", "power-t", "power-a"] as const;

/** Karty zastosowań: zdjęcie z katalogu i kadr (ciężarówka po lewej stronie obu zdjęć). */
const ZASTOSOWANIA: { klucz: Zastosowanie; zdjecie: string; pozycja: string }[] = [
  { klucz: "regionalne", zdjecie: "trasa-zmierzch", pozycja: "object-[22%_50%]" },
  { klucz: "on-off", zdjecie: "budowa-wywrotka", pozycja: "object-[30%_60%]" },
];

const wielkaLitera = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function PanelModelu({ j, m, pierwszy }: { j: Jezyk; m: Model; pierwszy: boolean }) {
  const t = slownik(j);
  const d = opisDanych(j);
  const typo = typografia(j);
  const dwie = m.zdjecia.length > 1;
  const oznaczenia = [m.mPlusS && "M+S", m.pmsf && "3PMSF"].filter(Boolean).join(t.glowna.oraz);
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-14 lg:gap-20">
      {/* Scena: opona (albo dwa warianty bieżnika) na białej karcie, cień na podłodze; wjeżdża przy zmianie modelu. */}
      <div className="scena relative flex h-[18rem] items-end justify-center gap-4 rounded-karta bg-bialy px-4 pt-6 sm:h-[24rem] sm:gap-8 sm:px-8 lg:h-[28rem]">
        <span
          aria-hidden="true"
          className="absolute bottom-[1.6rem] left-1/2 h-6 w-[70%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(60_10_15/0.22),transparent)] sm:bottom-[1.9rem]"
        />
        {m.zdjecia.map((z) => (
          <figure key={z.obraz} className="scena-opona relative flex h-full min-w-0 flex-col items-center justify-end">
            <Obraz
              nazwa={z.obraz}
              alt={t.altOpony(m.nazwa, d.wariant(z.podpis))}
              sizes={dwie ? "(min-width: 48rem) 13rem, 40vw" : "(min-width: 48rem) 18rem, 60vw"}
              priorytet={pierwszy}
              className="h-auto max-h-[calc(100%-2.25rem)] w-auto max-w-full drop-shadow-[0_18px_14px_rgb(60_10_15/0.18)]"
            />
            <figcaption className={`mt-3 h-6 text-maly text-cichy ${z.podpis ? "" : "invisible"}`}>
              {d.wariant(z.podpis) || "–"}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="scena-tekst md:pt-10 lg:pt-14">
        <h3 className="font-marka text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] leading-none tracking-[-0.02em] text-marka">{m.nazwa}</h3>
        <p className="mt-3 text-wiekszy">
          {t.glowna.panelOpis({
            osNa: d.osNa[m.os],
            rozmiarow: rozmiarow(m.rozmiary, j),
            zakres: zakresObreczy(m.rozmiary, j),
            oznaczenia,
          })}
        </p>
        <ul className="mt-6 max-w-[52ch] space-y-3">
          {d.cechy(m).slice(0, 3).map((c) => (
            <li key={c} className="relative pl-6">
              <span aria-hidden="true" className="absolute top-[0.6em] left-0 size-2.5 rounded-pigulka bg-marka" />
              {typo(c)}
            </li>
          ))}
        </ul>
        <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href={sciezka(j, { typ: "model", slug: m.slug })}
            className="inline-flex min-h-12 items-center rounded-pigulka bg-marka px-7 font-marka font-medium text-bialy hover:-translate-y-0.5 hover:bg-marka-ciemna hover:shadow-karta"
          >
            {t.glowna.rozmiaryIDane(m.nazwa)}
          </Link>
          <a
            href={KATALOG_PDF.href}
            className="font-marka font-medium underline decoration-marka decoration-2 underline-offset-[6px] hover:text-marka-ciemna"
          >
            {t.katalog.krotko}
          </a>
        </p>
      </div>
    </div>
  );
}

/** Strona główna w języku `j` (pl: /, en: /en, de: /de). */
export function Glowna({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const g = t.glowna;
  const d = opisDanych(j);
  const typo = typografia(j);
  const lista = sciezka(j, LISTA);
  return (
    <Strona>
      <script type="application/ld+json" dangerouslySetInnerHTML={skryptJsonLd(jsonLdGlowna(j))} />

      {/* Pierwszy ekran jak w 2023: tekst po lewej, zdjęcie w ramie wiszącej od góry strony po prawej.
          Na telefonie: hasło i nazwa, pod nimi zdjęcie z kartą osi, potem opis (nazwa marki w pierwszym ekranie). */}
      <section aria-labelledby="tytul" className="mx-auto max-w-strona md:px-8">
        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:grid-rows-[auto_1fr] md:gap-x-12 lg:gap-x-16">
          <div className="px-5 pt-4 md:col-start-1 md:row-start-1 md:px-0 md:pt-24 lg:pt-32">
            <p className="flex items-center gap-3 font-marka font-medium">
              <span aria-hidden="true" className="h-6 w-1 rounded-pigulka bg-marka" />
              {g.haslo}
            </p>
            <h1 id="tytul" className="mt-3 text-tytul leading-[0.95] tracking-[-0.03em]">
              {/* Spacja przed blokiem: bez niej tekst h1 skleja się w „WellPlusopony ciężarowe” (wyszukiwarka, czytnik
                  ekranu); w układzie nic nie zmienia, bo podtytuł jest blokiem. */}
              WellPlus{" "}
              <span className="mt-3 block text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] tracking-[-0.01em] text-cichy">
                {g.podtytul}
              </span>
            </h1>
          </div>

          <div className="relative mt-7 px-5 md:col-start-2 md:row-span-2 md:row-start-1 md:-mt-(--naglowek) md:px-0">
            <div className="overflow-hidden rounded-t-karta rounded-b-[40px] border-b-[6px] border-marka md:rounded-t-none md:rounded-b-[80px]">
              <Obraz
                nazwa="hero-ciagnik-w-oponie"
                alt={g.altHero}
                sizes="(min-width: 76rem) 40rem, (min-width: 48rem) 52vw, 92vw"
                priorytet
                className="h-[min(21rem,48vh)] w-full object-cover object-[62%_50%] md:h-[min(46rem,calc(100vh-2rem))] md:object-[70%_35%]"
              />
            </div>
            {/* Szybki wybór osi na krawędzi zdjęcia (wzór: karty wejścia Sleep Foundation). */}
            <nav
              aria-labelledby="szybki-wybor"
              className="relative mx-4 -mt-10 rounded-karta bg-bialy p-5 shadow-karta md:absolute md:bottom-12 md:-left-16 md:m-0 md:w-[22rem]"
            >
              <h2 id="szybki-wybor" className="font-marka text-wiekszy font-medium">
                {g.naJakaOs}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SZYBKI_WYBOR.map((slug) => (
                  <li key={slug}>
                    <a
                      href={`#${slug}`}
                      className="inline-flex min-h-11 items-center rounded-pigulka border border-linia-mocna px-4 font-medium hover:border-marka hover:text-marka"
                    >
                      {g.szybkiWybor[slug]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="px-5 pt-8 pb-14 md:col-start-1 md:row-start-2 md:px-0 md:pt-6 md:pb-24">
            {/* Liczby z danych (src/dane/modele.ts), nie wpisane ręcznie. */}
            <p className="max-w-[46ch] text-wiekszy">
              {g.lead({
                bieznikow: odmiana(j, MODELE.length, FORMY.bieznik[j]),
                rozmiarow: rozmiarow(liczbaRozmiarow, j),
                zakres: (
                  <span className="whitespace-nowrap">
                    {srednica(obrecze[0], j)}–{cale(obrecze.at(-1)!, j)}
                  </span>
                ),
                oznaczone: MODELE.every((m) => m.mPlusS && m.pmsf),
                importer: typo(IMPORTER.nazwaWTekscie),
              })}
            </p>
            <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={`#${t.kotwice.modele}`}
                className="inline-flex min-h-12 items-center rounded-pigulka bg-marka px-7 font-marka font-medium text-bialy hover:bg-marka-ciemna"
              >
                {g.dobierz}
              </a>
              <Link
                href={lista}
                className="font-marka font-medium underline decoration-marka decoration-2 underline-offset-[6px] hover:text-marka"
              >
                {g.wszystkieRozmiary}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Dwa wejścia według zastosowania, zaraz pod pierwszym ekranem i przed półką (uwaga Dawida 13.12: trzy takie
          same kafle zdjęcie + panel pod rząd). Pierwszy ekran wybiera oś, karty wybierają trasę albo budowę; klik
          przewija do półki i wyróżnia na niej pasujące opony (WyborModelu, kotwica z t.kotwice.zastosowanie). Karta
          to jeden odnośnik (nazwa w h3, rozciągnięta na całą kartę). Na telefonie zdjęcie z boku, karta niska.
          Bez .wejscie: na desktopie karty są w pierwszym widoku, a wejście przy ładowaniu to tylko blady tekst. */}
      <section aria-labelledby="zastosowania-tytul" className="mx-auto max-w-strona px-5 pb-14 md:px-8 md:pb-20">
        <h2 id="zastosowania-tytul" className="font-marka text-[1.5rem] leading-tight font-medium md:text-[1.75rem]">
          {g.zastosowaniaTytul}
        </h2>
        <ul className="mt-5 grid gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
          {ZASTOSOWANIA.map((z) => {
            const modele = MODELE.filter((m) => m.zastosowanie === z.klucz);
            return (
              <li
                key={z.klucz}
                className="group relative grid grid-cols-[7.5rem_minmax(0,1fr)] overflow-hidden rounded-karta bg-bialy outline-offset-4 outline-marka has-[a:focus-visible]:outline-2 sm:grid-cols-[11rem_minmax(0,1fr)] md:grid-cols-1 md:grid-rows-[auto_1fr]"
              >
                <div className="overflow-hidden">
                  <Obraz
                    nazwa={z.zdjecie}
                    alt={g.zastosowania[z.klucz].alt}
                    sizes="(min-width: 76rem) 35rem, (min-width: 48rem) 46vw, 34rem"
                    className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] md:h-52 lg:h-60 ${z.pozycja}`}
                  />
                </div>
                <div className="flex flex-col p-4 sm:p-5 md:p-6">
                  <h3 className="font-marka text-[1.25rem] leading-tight font-medium first-letter:uppercase md:text-[1.5rem]">
                    <a
                      href={`#${t.kotwice.zastosowanie[z.klucz]}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {d.zastosowanie[z.klucz]}
                    </a>
                  </h3>
                  <p className="mt-1.5 text-maly text-cichy md:text-[1rem]">{g.zastosowania[z.klucz].zdanie}</p>
                  <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-marka font-medium md:mt-auto md:pt-5">
                    <span className="text-marka">POWER {modele.map((m) => m.nazwa.replace(/^POWER\s+/, "")).join(", ")}</span>
                    <span className="text-maly underline decoration-marka/40 decoration-2 underline-offset-[6px] transition-[text-decoration-color] group-hover:decoration-marka">
                      {g.pokazBiezniki(odmiana(j, modele.length, FORMY.bieznik[j]))}
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Bieżniki: półka ze wszystkimi oponami w jednej skali, pod nią scena wybranego modelu. */}
      <section
        id={t.kotwice.modele}
        aria-labelledby="modele-tytul"
        className="scroll-mt-2 rounded-t-[40px] bg-tint pt-12 pb-16 md:rounded-t-[64px] md:pt-20 md:pb-24"
      >
        <div className="mx-auto max-w-strona px-5 md:px-8">
          <div className="wejscie mb-8 md:mb-10 md:flex md:items-end md:justify-between md:gap-10">
            <h2 id="modele-tytul" className="text-naglowek">
              {g.modeleTytul}
            </h2>
            <p className="mt-2 max-w-[48ch] text-cichy md:mt-0 md:text-right">
              {g.modeleOpis(odmiana(j, MODELE.length, FORMY.model[j]))}
            </p>
          </div>
          <WyborModelu
            etykieta={g.modeleTytul}
            grupy={ZASTOSOWANIA.map((z) => ({
              id: t.kotwice.zastosowanie[z.klucz],
              modele: MODELE.filter((m) => m.zastosowanie === z.klucz).map((m) => m.slug),
              opis: `${wielkaLitera(d.zastosowanie[z.klucz])}: ${MODELE.filter((m) => m.zastosowanie === z.klucz)
                .map((m) => m.nazwa)
                .join(", ")}`,
            }))}
            pokazWszystkie={g.pokazWszystkie}
            modele={MODELE.map((m) => ({
              id: m.slug,
              kod: m.nazwa.replace(/^POWER\s+/, ""),
              nazwa: m.nazwa,
              os: d.os[m.os],
              miniatura: <Obraz nazwa={m.zdjecia[0].obraz} alt="" sizes="(min-width: 48rem) 6rem, 15vw" />,
            }))}
          >
            {MODELE.map((m, i) => (
              <PanelModelu key={m.slug} j={j} m={m} pierwszy={i === 0} />
            ))}
          </WyborModelu>
        </div>
      </section>

      {/* Ciemna płyta z rozmiarami i nocnym zdjęciem z katalogu (ciemny kolor użyty drugi raz w stopce). */}
      <section aria-labelledby="rozmiary-tytul" className="mx-auto max-w-strona px-5 py-16 md:px-8 md:py-24">
        <div className="wejscie relative overflow-hidden rounded-karta bg-noc text-noc-tekst">
          <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block">
            <Obraz
              nazwa="trasa-noc"
              alt=""
              sizes="34rem"
              className="h-full w-full object-cover object-[15%_55%]"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-noc via-noc/40 to-transparent" />
          </div>
          <div className="relative p-6 sm:p-10 lg:w-[62%] lg:p-14">
            <h2 id="rozmiary-tytul" className="text-naglowek text-bialy">
              {g.znajdzRozmiar}
            </h2>
            <p className="mt-3 max-w-[50ch] text-noc-cichy">{g.znajdzRozmiarTekst}</p>
            <div className="mt-8 space-y-6">
              {obrecze.map((o) => (
                <div key={o}>
                  <h3 className="font-sans text-maly font-semibold text-noc-cichy">
                    <Link href={`${lista}#${kotwicaObreczy(o, t.kotwice.obrecz)}`} className="hover:text-bialy hover:underline">
                      {g.obrecz(cale(o, j))}
                    </Link>
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {unikalne(o).map((r) => (
                      <li key={r}>
                        <Link
                          href={`${lista}#${kotwicaRozmiaru(r)}`}
                          className="inline-flex min-h-11 items-center rounded-pigulka border border-noc-cichy/60 px-4 font-dane font-medium tabular-nums text-bialy hover:border-bialy hover:bg-bialy hover:text-noc"
                        >
                          {pokazRozmiar(r)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href={lista}
                className="inline-flex min-h-12 items-center rounded-pigulka bg-bialy px-7 font-marka font-medium text-noc hover:bg-tint"
              >
                {g.tabelaWszystkich}
              </Link>
              <a
                href={KATALOG_PDF.href}
                className="font-marka font-medium text-bialy underline decoration-marka decoration-2 underline-offset-[6px]"
              >
                {t.katalog.opis}
              </a>
            </p>
          </div>
        </div>
      </section>

      <Kontakt j={j} />
    </Strona>
  );
}
