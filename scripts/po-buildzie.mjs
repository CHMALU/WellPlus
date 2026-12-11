// Kontrola out/ po `next build`: .htaccess na miejscu, każdy wewnętrzny link i zasób istnieje,
// każda strona ma <title>, opis, canonical i jeden <h1>. Kod wyjścia 1 przy błędzie.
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

const istnieje = (u) => {
  const czysty = decodeURIComponent(u.split(/[?#]/)[0]);
  if (czysty === "/") return fs.existsSync(path.join(OUT, "index.html"));
  const p = path.join(OUT, czysty);
  return (fs.existsSync(p) && fs.statSync(p).isFile()) || fs.existsSync(p + ".html");
};

let linki = 0;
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
  if (plik.endsWith("404.html") || plik.includes("_not-found")) continue;
  if (!/<title>[^<]{10,}<\/title>/.test(t)) bledy.push(`${strona}: brak <title>`);
  if (!/<meta name="description" content="[^"]{50,}"/.test(t)) bledy.push(`${strona}: brak/krótki opis`);
  if (!/<link rel="canonical"/.test(t)) bledy.push(`${strona}: brak canonical`);
  const h1 = (t.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) bledy.push(`${strona}: ${h1} × <h1>`);
}
console.log(`po-buildzie: ${html.length} stron, ${linki} linków i zasobów sprawdzonych`);
if (bledy.length) {
  console.error(bledy.join("\n"));
  process.exit(1);
}
