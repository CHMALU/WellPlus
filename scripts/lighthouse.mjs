// Lighthouse (telefon i desktop) dla podanych adresów; wynik zbiorczy dopisywany do docs/lighthouse/wyniki.md,
// pełne raporty JSON w docs/lighthouse/raporty/ (poza repo).
//   node scripts/lighthouse.mjs <etykieta> <adres> [adres...]
// Uruchamiaj przez ciezkie.slice (CLAUDE.md).
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const [etykieta, ...adresy] = process.argv.slice(2);
if (!etykieta || !adresy.length) {
  console.error("Użycie: node scripts/lighthouse.mjs <etykieta> <adres> [adres...]");
  process.exit(2);
}
const chrome =
  process.env.CHROME_PATH || `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`;
fs.mkdirSync("docs/lighthouse/raporty", { recursive: true });
const wiersze = [];
for (const adres of adresy) {
  for (const tryb of ["telefon", "desktop"]) {
    const plik = `docs/lighthouse/raporty/${etykieta}-${new URL(adres).pathname.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "glowna"}-${tryb}.json`;
    execFileSync(
      "node_modules/.bin/lighthouse",
      [
        adres,
        "--quiet",
        "--output=json",
        `--output-path=${plik}`,
        `--chrome-path=${chrome}`,
        "--chrome-flags=--headless=new --no-sandbox",
        ...(tryb === "desktop" ? ["--preset=desktop"] : []),
      ],
      { stdio: "inherit" },
    );
    const r = JSON.parse(fs.readFileSync(plik, "utf8"));
    const k = (id) => Math.round((r.categories[id]?.score ?? 0) * 100);
    const a = (id) => r.audits[id]?.displayValue ?? "–";
    wiersze.push(
      `| ${etykieta} | ${adres} | ${tryb} | ${k("performance")} | ${k("accessibility")} | ${k("best-practices")} | ${k("seo")} | ${a("largest-contentful-paint")} | ${a("cumulative-layout-shift")} | ${a("total-byte-weight")} |`,
    );
    console.log(wiersze.at(-1));
  }
}
const naglowek =
  "| Wersja | Adres | Tryb | Wydajność | Dostępność | Dobre praktyki | SEO | LCP | CLS | Waga |\n|---|---|---|---|---|---|---|---|---|---|\n";
const plik = "docs/lighthouse/wyniki.md";
if (!fs.existsSync(plik))
  fs.writeFileSync(plik, `# Lighthouse ${new Date().toISOString().slice(0, 10)}\n\n${naglowek}`);
fs.appendFileSync(plik, wiersze.join("\n") + "\n");
