// Polska typografia w treści: twarda spacja po jednoliterowych spójnikach i przyimkach (sierotki)
// oraz między liczbą a jednostką. Stosowane do tekstów z danych przed renderowaniem.
const NBSP = " ";

export function sierotki(tekst: string): string {
  return tekst
    .replace(/(?<=^|[\s(„])([aiouwzAIOUWZ])\s+/g, `$1${NBSP}`)
    .replace(/(\d)\s+(mm|kg|dB|km\/h|MB|%)/g, `$1${NBSP}$2`);
}
