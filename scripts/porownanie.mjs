// Zrzuty czterech wersji (stara, v1, v2, v3) i strona porównawcza docs/porownanie/index.html.
//   node scripts/porownanie.mjs [wersje=stara,v1,v2,v3]
// Wymaga działającego podglądu: bash scripts/porownanie.sh. Uruchamiaj przez ciezkie.slice (CLAUDE.md).
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const REPO = path.basename(process.cwd());
const KONF = {
  wellplus: {
    nazwa: "WellPlus",
    porty: { stara: 8101, v1: 8102, v2: 8103, v3: 8104 },
    strony: [
      ["glowna", "Strona główna", { stara: "/", v1: "/", v2: "/", v3: "/" }],
      ["rozmiary", "Rozmiary / katalog", { stara: "/opony-ciezarowe", v1: "/opony-ciezarowe", v2: "/opony-ciezarowe", v3: "/opony-ciezarowe" }],
      ["model", "Strona modelu (POWER D)", { v1: "/opony-ciezarowe/power-d", v2: "/opony-ciezarowe/power-d", v3: "/opony-ciezarowe/power-d" }],
    ],
  },
  maxx: {
    nazwa: "MÄXX",
    porty: { stara: 8111, v1: 8112, v2: 8113 },
    strony: [
      ["glowna", "Strona główna", { stara: "/", v1: "/", v2: "/", v3: "/" }],
      ["lista", "Lista rozmiarów", { v1: "/opony", v2: "/opony", v3: "/opony" }],
      ["model", "Strona modelu (MT3420)", { stara: "/MT3420", v1: "/opony/mt3420", v2: "/opony/mt3420", v3: "/opony/mt3420" }],
    ],
  },
}[REPO];
const wersje = (process.argv[2] || "stara,v1,v2,v3").split(",");
const KAT = "docs/porownanie";
fs.mkdirSync(`${KAT}/zrzuty`, { recursive: true });

const przegladarka = await chromium.launch().catch(() =>
  chromium.launch({ executablePath: `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome` }),
);
const widoki = [
  ["desktop", { width: 1440, height: 900 }, 1],
  ["telefon", { width: 390, height: 844 }, 2],
];
for (const w of wersje) {
  for (const [klucz, , adresy] of KONF.strony) {
    if (!adresy[w]) continue;
    for (const [widok, viewport, dpr] of widoki) {
      const ctx = await przegladarka.newContext({ viewport, deviceScaleFactor: dpr, isMobile: widok === "telefon", hasTouch: widok === "telefon", locale: "pl-PL" });
      const s = await ctx.newPage();
      await s.goto(`http://localhost:${KONF.porty[w]}${adresy[w]}`, { waitUntil: "networkidle" });
      // Powolne przewinięcie (leniwe obrazy, animacje przy przewijaniu), potem wyłączenie przejść,
      // żeby elementy „wjeżdżające” (ScrollReveal na starej stronie) były w stanie końcowym.
      await s.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 300) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      await s.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation-play-state:paused!important} [data-sr-id],[data-aos],.wejscie{opacity:1!important;visibility:visible!important;transform:none!important;translate:none!important;animation:none!important}" });
      await s.evaluate(() => document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager")));
      await s.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {});
      // decoding="async": wczytany, ale niezdekodowany obraz wychodzi na zrzucie pusty.
      await s.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
      await s.waitForTimeout(600);
      const zrzut = await s.screenshot({ fullPage: true });
      const plik = `${KAT}/zrzuty/${w}-${klucz}-${widok}.jpg`;
      // Zrzuty są w repo: JPEG, telefon w 1× (390 px), desktop 1440 px.
      await sharp(zrzut).resize({ width: widok === "telefon" ? 390 : 1440 }).jpeg({ quality: 78, mozjpeg: true }).toFile(plik);
      console.log("ok", plik);
      await ctx.close();
    }
  }
}
await przegladarka.close();

// Strona porównawcza: wiersz = strona, kolumny = wersje; przełącznik desktop/telefon.
const kol = ["stara", "v1", "v2", "v3"];
const opis = { stara: "Stara (2023, gałąź legacy)", v1: "v1 (2026-12-11, gałąź main wtedy)", v2: "v2 (2026-12-12, gałąź main)", v3: "v3 (gałąź v3)" };
const wiersze = KONF.strony
  .map(([klucz, tytul, adresy]) => {
    const komorki = kol
      .map((w) => {
        const d = `zrzuty/${w}-${klucz}-desktop.jpg`, t = `zrzuty/${w}-${klucz}-telefon.jpg`;
        if (!adresy[w] || !fs.existsSync(`${KAT}/${d}`)) return `<td class="brak">${adresy[w] ? "brak zrzutu" : "brak takiej strony"}</td>`;
        return `<td><a href="${d}" class="d"><img src="${d}" alt="${opis[w]}: ${tytul}, desktop" loading="lazy"></a><a href="${t}" class="t"><img src="${t}" alt="${opis[w]}: ${tytul}, telefon" loading="lazy"></a><div class="adres">localhost:${KONF.porty[w]}${adresy[w]}</div></td>`;
      })
      .join("");
    return `<tr><th scope="row">${tytul}</th>${komorki}</tr>`;
  })
  .join("\n");
fs.writeFileSync(
  `${KAT}/index.html`,
  `<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${KONF.nazwa}: stara, v1, v2, v3</title>
<style>body{font:15px/1.5 system-ui,sans-serif;margin:0;padding:16px;background:#eee}h1{font-size:20px;margin:0 0 4px}
p{margin:0 0 12px;max-width:70ch}table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{vertical-align:top;padding:8px;border:1px solid #ccc;background:#fff}
thead th{position:sticky;top:0;z-index:1}th[scope=row]{width:110px;text-align:left}img{width:100%;display:block}
.t{display:none}body.tel .d{display:none}body.tel .t{display:block;max-width:390px;margin:auto}.adres{font-size:12px;color:#555;margin-top:4px}.brak{color:#777;text-align:center}
label{display:inline-block;margin-bottom:12px;font-weight:600}</style>
<h1>${KONF.nazwa}: stara strona, v1, v2 i v3 obok siebie</h1>
<p>Zrzuty całych stron (desktop 1440 px, telefon 390 px). Kliknij zrzut, żeby otworzyć w pełnym rozmiarze. Na żywo: <code>bash scripts/porownanie.sh</code>, potem adresy pod zrzutami.</p>
<label><input type="checkbox" onchange="document.body.classList.toggle('tel',this.checked)"> pokaż telefon</label>
<table><thead><tr><th></th>${kol.map((w) => `<th scope="col">${opis[w]}</th>`).join("")}</tr></thead><tbody>
${wiersze}
</tbody></table></html>\n`,
);
console.log(`ok ${KAT}/index.html`);
