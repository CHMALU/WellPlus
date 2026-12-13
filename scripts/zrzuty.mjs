// Zrzuty każdej podstrony (desktop 1440×900, telefon 390×844 @2x) + axe + kontrola poziomego przewijania.
//   node scripts/zrzuty.mjs [adres bazowy=http://localhost:8091] [katalog=docs/zrzuty]
// Lista stron z out/sitemap.xml, plus strona 404. Uruchamiaj przez ciezkie.slice (CLAUDE.md).
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import fs from "node:fs";
import sharp from "sharp";

const [baza = "http://localhost:8091", katalog = "docs/zrzuty"] = process.argv.slice(2);
const mapa = fs.readFileSync("out/sitemap.xml", "utf8");
const sciezki = [...mapa.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)?<\/loc>/g)].map((m) => m[1] || "/");
sciezki.push("/nie-ma-takiej-strony");
fs.mkdirSync(katalog, { recursive: true });

const uruchom = async () => {
  try {
    return await chromium.launch();
  } catch {
    // Przeglądarka z innej wersji Playwrighta (na tym laptopie: chromium-1255).
    return chromium.launch({
      executablePath:
        process.env.CHROME_PATH || `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`,
    });
  }
};
const przegladarka = await uruchom();
const widoki = [
  ["desktop", { width: 1440, height: 900 }, 1],
  ["telefon", { width: 390, height: 844 }, 2],
];
let bledy = 0;
for (const s of sciezki) {
  const nazwa = s === "/" ? "glowna" : s === "/nie-ma-takiej-strony" ? "404" : s.slice(1).replace(/\//g, "--");
  for (const [w, viewport, dpr] of widoki) {
    const ctx = await przegladarka.newContext({
      viewport,
      deviceScaleFactor: dpr,
      isMobile: w === "telefon",
      hasTouch: w === "telefon",
      locale: "pl-PL",
    });
    const strona = await ctx.newPage();
    const konsola = [];
    // Na stronie 404 sam dokument zwraca 404, a przeglądarka zapisuje to jako błąd konsoli.
    strona.on(
      "console",
      (m) => m.type() === "error" && !(nazwa === "404" && m.text().includes("404")) && konsola.push(m.text()),
    );
    strona.on("pageerror", (e) => konsola.push(e.message));
    await strona.goto(baza + s, { waitUntil: "networkidle" });
    // Wejście sekcji sterowane przewijaniem (.wejscie) na zrzucie całej strony: stan końcowy (klatki ruchu: ruch.mjs).
    await strona.addStyleTag({ content: ".wejscie{animation:none!important}" });
    await strona.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 80));
      }
      // instant: przy scroll-behavior: smooth zrzut wychodził w połowie powrotu na górę (przegląd 13.12).
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    // Leniwe obrazy muszą się doczytać, inaczej na długich zrzutach zostają dziury.
    await strona.evaluate(() => document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager")));
    await strona.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 });
    // decoding="async": obraz wczytany, ale jeszcze nie zdekodowany, wychodzi na zrzucie pusty.
    await strona.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
    await strona.waitForTimeout(300);
    // PNG z paletą: tekst zostaje ostry, a plik jest kilka razy mniejszy (zrzuty są w repo).
    const zrzut = await strona.screenshot({ fullPage: true });
    await sharp(zrzut).png({ palette: true, quality: 85, effort: 8 }).toFile(`${katalog}/${nazwa}-${w}.png`);
    const przewijanie = await strona.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const axe = await new AxeBuilder({ page: strona })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    const uwagi = [
      ...axe.violations.map((v) => `axe ${v.id} (${v.nodes.length}): ${v.help}`),
      ...(przewijanie > 0 ? [`poziome przewijanie ${przewijanie}px`] : []),
      ...konsola.map((k) => `konsola: ${k}`),
    ];
    bledy += uwagi.length;
    console.log(`${uwagi.length ? "UWAGI" : "ok   "} ${nazwa} ${w}${uwagi.length ? "\n  " + uwagi.join("\n  ") : ""}`);
    await ctx.close();
  }
}
await przegladarka.close();
process.exit(bledy ? 1 : 0);
