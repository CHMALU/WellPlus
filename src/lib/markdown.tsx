import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Mały Markdown artykułów poradnika (renderowany przy buildzie, bez zależności): `## nagłówek`, akapity, listy
 * `- ` i `1. `, tabele `| … |`, `**pogrubienie**`, `[tekst](adres)`. Adresy wewnętrzne („/…”) jako <Link>.
 * Wygląd w CSS (`.artykul` w globals.css), tu tylko semantyczny HTML. Tabela w przewijanym regionie z fokusem
 * (szeroka tabela nie rozpycha strony; WCAG: region przewijany musi być osiągalny klawiaturą). Na telefonie CSS
 * układa wiersze jako bloki „nazwa kolumny: wartość” (nazwa w komórce, ukryta przed czytnikiem, który ma nagłówek);
 * role ARIA trzymają semantykę tabeli mimo zmiany `display`.
 */
export function Markdown({ tekst }: { tekst: string }) {
  const bloki: ReactNode[] = [];
  const linie = tekst.trim().split("\n");
  let i = 0;
  let klucz = 0;
  while (i < linie.length) {
    const l = linie[i];
    if (!l.trim()) {
      i++;
      continue;
    }
    if (l.startsWith("## ")) {
      const t = l.slice(3).trim();
      bloki.push(
        <h2 key={klucz++} id={kotwica(t)}>
          {wiersz(t)}
        </h2>,
      );
      i++;
    } else if (/^- /.test(l) || /^\d+\. /.test(l)) {
      const numerowana = /^\d+\. /.test(l);
      const wzor = numerowana ? /^\d+\. / : /^- /;
      const pozycje: string[] = [];
      while (i < linie.length && wzor.test(linie[i])) pozycje.push(linie[i++].replace(wzor, ""));
      const Lista = numerowana ? "ol" : "ul";
      bloki.push(
        <Lista key={klucz++}>
          {pozycje.map((p, k) => (
            <li key={k}>{wiersz(p)}</li>
          ))}
        </Lista>,
      );
    } else if (l.startsWith("|")) {
      const wiersze: string[][] = [];
      while (i < linie.length && linie[i].startsWith("|")) {
        const komorki = linie[i++]
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((k) => k.trim());
        if (!komorki.every((k) => /^:?-{3,}:?$/.test(k))) wiersze.push(komorki);
      }
      const [naglowek, ...reszta] = wiersze;
      bloki.push(
        <div
          key={klucz++}
          className="artykul-tabela"
          role="region"
          aria-label={naglowek.filter(Boolean).join(", ")}
          tabIndex={0}
        >
          <table role="table">
            <thead role="rowgroup">
              <tr role="row">
                {/* Pusta komórka narożna (tabela z nagłówkami wierszy) to <td>: pusty <th> nic nie nazywa. */}
                {naglowek.map((k, n) =>
                  k ? (
                    <th key={n} scope="col" role="columnheader">
                      {wiersz(k)}
                    </th>
                  ) : (
                    <td key={n} role="cell" />
                  ),
                )}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {reszta.map((w, n) => (
                <tr key={n} role="row">
                  {w.map((k, m) =>
                    m === 0 ? (
                      <th key={m} scope="row" role="rowheader">
                        {wiersz(k)}
                      </th>
                    ) : (
                      <td key={m} role="cell">
                        {naglowek[m] && (
                          <span className="artykul-etykieta" aria-hidden="true">
                            {wiersz(naglowek[m])}
                          </span>
                        )}
                        <span>{wiersz(k)}</span>
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
    } else {
      const akapit: string[] = [];
      while (i < linie.length && linie[i].trim() && !/^(## |- |\d+\. |\|)/.test(linie[i]))
        akapit.push(linie[i++].trim());
      bloki.push(<p key={klucz++}>{wiersz(akapit.join(" "))}</p>);
    }
  }
  return <>{bloki}</>;
}

/** Kotwica nagłówka: małe litery bez znaków diakrytycznych, myślniki (do linków w obrębie strony). */
export const kotwica = (t: string) =>
  t
    .replace(/\*\*|\[|\]\([^)]*\)/g, "")
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Wiersz tekstu: pogrubienia i linki. */
function wiersz(t: string): ReactNode[] {
  const wynik: ReactNode[] = [];
  const wzor = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let ostatni = 0;
  let k = 0;
  for (const m of t.matchAll(wzor)) {
    if (m.index > ostatni) wynik.push(t.slice(ostatni, m.index));
    if (m[1] !== undefined) wynik.push(<strong key={k++}>{wiersz(m[1])}</strong>);
    else {
      const [, , tresc, href] = m;
      wynik.push(
        href.startsWith("/") ? (
          <Link key={k++} href={href}>
            {wiersz(tresc)}
          </Link>
        ) : (
          <a key={k++} href={href}>
            {wiersz(tresc)}
          </a>
        ),
      );
    }
    ostatni = m.index + m[0].length;
  }
  if (ostatni < t.length) wynik.push(t.slice(ostatni));
  return wynik;
}
