// Kontrola out/ po `next build`: .htaccess na miejscu, każdy wewnętrzny link i zasób istnieje,
// każda strona ma <title>, opis, canonical i jeden <h1>. SEO wersji językowych: <html lang> zgodny z adresem,
// canonical na siebie, hreflang pl/en/de/x-default (z sobą, zwrotnie), pełny Open Graph, JSON-LD (parsowanie,
// typy, wymagane pola), sitemap (każda strona z xhtml:link). Kod wyjścia 1 przy błędzie.
import fs from "node:fs";
import path from "node:path";

const OUT = "out";
const bledy = [];
if (!fs.existsSync(path.join(OUT, ".htaccess"))) fs.copyFileSync("public/.htaccess", path.join(OUT, ".htaccess"));

const html = [];
(function chodz(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) chodz(p);
    else if (e.name.endsWith(".html")) html.push(p);
  }
})(OUT);

const BAZA = "https://well-plus.pl";
const JEZYKI = ["pl", "en", "de"];
/** Strony z canonical: adres → { lang, alternates } (do sprawdzenia zwrotności hreflang). */
const strony = {};
const typyLd = new Set();
/** Strony poradnika (tylko pl, bez hreflang). */
const poradnik = new Set();
const atrybut = (tag, nazwa) => tag.match(new RegExp(`\\s${nazwa}="([^"]*)"`, "i"))?.[1];
const zPliku = (u) => (u.startsWith(BAZA) ? u.slice(BAZA.length) || "/" : null);

function seo(strona, t) {
  const blad = (b) => bledy.push(`${strona}: ${b}`);
  const jezyk = strona.match(/^\/(en|de)(\/|$)/)?.[1] ?? "pl";
  const url = BAZA + (strona === "/" ? "" : strona);
  if (atrybut(t.match(/<html[^>]*>/)[0], "lang") !== jezyk) blad(`<html lang> ≠ ${jezyk}`);
  const kanon = t.match(/<link rel="canonical"[^>]*>/g) ?? [];
  if (kanon.length !== 1 || atrybut(kanon[0], "href") !== url) blad(`canonical ≠ ${url}`);
  const alt = {};
  for (const l of t.match(/<link rel="alternate"[^>]*hreflang[^>]*>/gi) ?? [])
    alt[atrybut(l, "hreflang")] = atrybut(l, "href");
  const klucze = Object.keys(alt).sort().join(",");
  // Poradnik jest tylko po polsku: bez hreflang (nie ma wersji, na które mógłby wskazywać).
  const tylkoPl = /^\/poradnik(\/|$)/.test(strona);
  if (tylkoPl) {
    if (klucze) blad(`hreflang na stronie tylko po polsku: ${klucze}`);
    poradnik.add(url);
  } else {
    if (klucze !== "de,en,pl,x-default") blad(`hreflang: ${klucze}`);
    if (alt[jezyk] !== url) blad(`hreflang ${jezyk} nie wskazuje siebie`);
    strony[url] = { jezyk, alt };
  }
  const og = {};
  for (const m of t.matchAll(/<meta property="(og:[^"]+)" content="([^"]*)"/g)) og[m[1]] ??= m[2];
  for (const k of ["og:type", "og:locale", "og:site_name", "og:url", "og:image", "og:title", "og:description"])
    if (!og[k]) blad(`brak ${k}`);
  if (og["og:url"] && og["og:url"] !== url) blad(`og:url ≠ canonical`);
  if (og["og:locale"] && !og["og:locale"].startsWith(jezyk)) blad(`og:locale ${og["og:locale"]}`);
  if (og["og:image"] && !istnieje(zPliku(og["og:image"]) ?? "")) blad(`og:image nie istnieje: ${og["og:image"]}`);
  for (const m of t.matchAll(/<script type="application\/ld\+json"[^>]*>([^<]*)<\/script>/g)) {
    let d;
    try {
      d = JSON.parse(m[1]);
    } catch {
      blad("JSON-LD nie parsuje się");
      continue;
    }
    if (d["@context"] !== "https://schema.org") blad("JSON-LD bez @context schema.org");
    for (const w of d["@graph"] ?? [d]) {
      typyLd.add(w["@type"]);
      const brak = (pola) => pola.filter((p) => w[p] == null);
      const wymagane = {
        WebSite: ["name", "url"],
        Organization: ["name", "url", "address", "brand"],
        Product: ["name", "brand", "image", "description", "url"],
        BreadcrumbList: ["itemListElement"],
        Article: ["headline", "description", "url", "author", "publisher", "inLanguage"],
      }[w["@type"]];
      if (!wymagane) blad(`JSON-LD: nieoczekiwany typ ${w["@type"]}`);
      else if (brak(wymagane).length) blad(`JSON-LD ${w["@type"]}: brak ${brak(wymagane).join(", ")}`);
      if (w.offers || w.aggregateRating || w.review) blad(`JSON-LD ${w["@type"]}: oferty/oceny (nie ma ich na stronie)`);
      if (w["@type"] === "Product" && !istnieje(zPliku(w.image) ?? "")) blad(`Product.image nie istnieje`);
      if (w["@type"] === "Product" && w.url !== url) blad(`Product.url ≠ canonical`);
      if (w["@type"] === "Article" && w.url !== url) blad(`Article.url ≠ canonical`);
      if (w["@type"] === "BreadcrumbList") {
        const el = w.itemListElement ?? [];
        if (el.length < 2 || el.some((e, i) => e.position !== i + 1 || !e.name || (i < el.length - 1 && !e.item)))
          blad("BreadcrumbList: pozycje, name, item");
        if (el.at(-1)?.item !== url) blad("BreadcrumbList: ostatni element ≠ strona");
      }
    }
  }
}

/** hreflang zwrotnie: każda wersja istnieje i wymienia ten sam zestaw adresów. */
function sprawdzKlastry() {
  for (const [url, { alt }] of Object.entries(strony))
    for (const j of JEZYKI) {
      const druga = strony[alt[j]];
      if (!druga) bledy.push(`${url}: hreflang ${j} → ${alt[j]} (brak takiej strony)`);
      else if (JSON.stringify(druga.alt) !== JSON.stringify(alt)) bledy.push(`${url}: hreflang niezwrotny z ${alt[j]}`);
    }
}

/** Sitemap: każda strona raz, przy każdym wpisie xhtml:link dla pl/en/de/x-default. */
function sprawdzSitemap() {
  const mapa = fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
  const wpisy = [...mapa.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  const adresy = wpisy.map((w) => w.match(/<loc>([^<]+)<\/loc>/)[1]);
  if (adresy.sort().join() !== [...Object.keys(strony), ...poradnik].sort().join()) bledy.push("sitemap: adresy ≠ strony z canonical");
  for (const w of wpisy) {
    const loc = w.match(/<loc>([^<]+)/)[1];
    const linki = (w.match(/<xhtml:link rel="alternate" hreflang="(pl|en|de|x-default)"/g) ?? []).length;
    if (poradnik.has(loc) ? linki !== 0 : linki !== 4) bledy.push(`sitemap: zła liczba xhtml:link (${linki}) przy ${loc}`);
  }
  console.log(`po-buildzie sitemap: ${wpisy.length} wpisów, ${(mapa.match(/<xhtml:link/g) ?? []).length} xhtml:link`);
}

const istnieje = (u) => {
  const czysty = decodeURIComponent(u.split(/[?#]/)[0]);
  if (czysty === "/") return fs.existsSync(path.join(OUT, "index.html"));
  const p = path.join(OUT, czysty);
  return (fs.existsSync(p) && fs.statSync(p).isFile()) || fs.existsSync(p + ".html");
};

let linki = 0;
let naglowki = 0;
for (const plik of html) {
  const t = fs.readFileSync(plik, "utf8");
  const strona =
    "/" +
    path
      .relative(OUT, plik)
      .replace(/\.html$/, "")
      .replace(/^index$/, "");
  for (const m of t.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    linki++;
    if (!istnieje(m[1])) bledy.push(`${strona}: brak celu ${m[1]}`);
  }
  for (const m of t.matchAll(/\ssrcSet="([^"]+)"/gi))
    for (const kand of m[1].split(",")) {
      const u = kand.trim().split(/\s+/)[0];
      if (u.startsWith("/")) {
        linki++;
        if (!istnieje(u)) bledy.push(`${strona}: brak ${u}`);
      }
    }
  // Nagłówki: słowa z sąsiednich elementów nie mogą się skleić w tekście strony (było „WellPlusopony ciężarowe”
  // w h1: wyszukiwarka i czytnik ekranu czytały jedno słowo). Litera, same znaczniki bez <br> i znowu litera =
  // sklejenie; <wbr> jest celowo w środku słowa.
  for (const m of t.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/g)) {
    naglowki++;
    const s = m[2].match(/[\p{L}\p{N}](?:<(?!br\b|wbr\b)[^>]*>)+[\p{L}\p{N}]/u);
    if (s) bledy.push(`${strona}: sklejone słowa w <${m[1]}>: „${m[2].replace(/<br\b[^>]*>/g, " ").replace(/<[^>]*>/g, "")}”`);
  }
  if (plik.endsWith("404.html") || plik.includes("_not-found")) continue;
  seo(strona, t);
  if (!/<title>[^<]{10,}<\/title>/.test(t)) bledy.push(`${strona}: brak <title>`);
  if (!/<meta name="description" content="[^"]{50,}"/.test(t)) bledy.push(`${strona}: brak/krótki opis`);
  if (!/<link rel="canonical"/.test(t)) bledy.push(`${strona}: brak canonical`);
  const h1 = (t.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) bledy.push(`${strona}: ${h1} × <h1>`);
}
sprawdzKlastry();
sprawdzSitemap();
console.log(`po-buildzie: ${html.length} stron, ${linki} linków i zasobów sprawdzonych`);
console.log(`po-buildzie nagłówki: ${naglowki} sprawdzonych pod kątem sklejonych słów`);
console.log(`po-buildzie SEO: ${Object.keys(strony).length} stron z hreflang, ${poradnik.size} stron poradnika (tylko pl), JSON-LD: ${[...typyLd].sort().join(", ")}`);
if (bledy.length) {
  console.error(bledy.join("\n"));
  process.exit(1);
}
