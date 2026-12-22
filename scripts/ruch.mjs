// Ruch i nagłówek: klatki animacji (zmiana modelu, przejście podstrony, nagłówek po przewinięciu) + testy:
// kotwice nie chowają się pod przyklejonym nagłówkiem (desktop i telefon), wybór modelu z klawiatury,
// brak ruchu przy prefers-reduced-motion; wersje en/de (lang, kotwice, wybór modelu, przełącznik języka do
// odpowiednika strony, przejście podstrony). Wynik: klatki w <katalog>, linie „ok”/„BŁĄD”, kod wyjścia 1 przy błędzie.
//   node scripts/ruch.mjs [adres=http://localhost:8091] [katalog=docs/ruch]
// Uruchamiaj przez ciezkie.slice (CLAUDE.md). Jedna przeglądarka.
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import sharp from "sharp";

const [baza = "http://localhost:8091", katalog = "docs/ruch"] = process.argv.slice(2);
await mkdir(katalog, { recursive: true });

const uruchom = async () => {
  try {
    return await chromium.launch();
  } catch {
    return chromium.launch({
      executablePath:
        process.env.CHROME_PATH || `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`,
    });
  }
};
const przegladarka = await uruchom();
let bledy = 0;
const wynik = (ok, opis) => {
  console.log(`${ok ? "ok   " : "BŁĄD "} ${opis}`);
  if (!ok) bledy++;
};

/** Klatki z jednego zdarzenia: zrzuty obszaru w podanych chwilach (ms czasu animacji), sklejone w jeden pas.
 *  Animacje są spowolnione 5× (CDP Animation.setPlaybackRate), bo sam zrzut trwa ~100 ms i bez tego czasy klatek
 *  byłyby fikcją. */
const ZWOLNIENIE = 5;
async function klatki(strona, nazwa, akcja, obszar, czasy = [0, 80, 160, 260, 400, 700]) {
  const cdp = await strona.context().newCDPSession(strona);
  await cdp.send("Animation.enable");
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 / ZWOLNIENIE });
  const obrazy = [];
  const start = Date.now();
  await akcja();
  for (const t of czasy) {
    const czekaj = start + t * ZWOLNIENIE - Date.now();
    if (czekaj > 0) await strona.waitForTimeout(czekaj);
    obrazy.push(await strona.screenshot({ clip: obszar, animations: "allow" }));
  }
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 });
  await cdp.detach();
  const skala = 360 / obszar.width;
  const w = Math.round(obszar.width * skala);
  const h = Math.round(obszar.height * skala);
  const male = await Promise.all(obrazy.map((b) => sharp(b).resize(w, h).toBuffer()));
  await sharp({ create: { width: w * male.length + 8 * (male.length - 1), height: h, channels: 3, background: "#ffffff" } })
    .composite(male.map((input, i) => ({ input, left: i * (w + 8), top: 0 })))
    .jpeg({ quality: 78 })
    .toFile(`${katalog}/${nazwa}.jpg`);
  console.log(`klatki ${katalog}/${nazwa}.jpg (${czasy.join(", ")} ms)`);
}

for (const [widok, w, h] of [
  ["desktop", 1440, 900],
  ["telefon", 390, 844],
]) {
  const kontekst = await przegladarka.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const strona = await kontekst.newPage();
  await strona.goto(baza + "/", { waitUntil: "networkidle" });

  // Nagłówek: u góry przezroczysty, po przewinięciu z tłem i nadal na górze.
  const tlo = () => strona.evaluate(() => getComputedStyle(document.querySelector("header")).backgroundColor);
  const tloGora = await tlo();
  await strona.evaluate(() => window.scrollTo({ top: 1400, behavior: "instant" }));
  await strona.waitForTimeout(350);
  const tloDol = await tlo();
  const gora = await strona.evaluate(() => document.querySelector("header").getBoundingClientRect().top);
  wynik(gora === 0 && tloGora !== tloDol, `${widok}: nagłówek przyklejony (top ${gora}), tło po przewinięciu (${tloGora} → ${tloDol})`);
  await strona.screenshot({ path: `${katalog}/naglowek-przewiniety-${widok}.jpg`, quality: 75, type: "jpeg" });

  // Kotwice: cel nie chowa się pod nagłówkiem (link w nagłówku i przycisk pierwszego ekranu).
  const wysNaglowka = await strona.evaluate(() => document.querySelector("header").getBoundingClientRect().height);
  // Na telefonie nagłówek nie ma linków „Modele” i „Kontakt” (miejsce na przełącznik języka).
  for (const [opis, klik, cel] of [
    ...(widok === "desktop" ? [["Modele (nagłówek)", 'header a[href="/#modele"]', "#modele-tytul"]] : []),
    ["Dobierz bieżnik", 'main a[href="#modele"]', "#modele"],
    ...(widok === "desktop" ? [["Kontakt (nagłówek)", 'header a[href="/#kontakt"]', "#kontakt-tytul"]] : []),
  ]) {
    await strona.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await strona.click(klik);
    await strona.waitForTimeout(1200);
    const top = await strona.evaluate((s) => document.querySelector(s).getBoundingClientRect().top, cel);
    wynik(top >= wysNaglowka - 1 && top < h / 2, `${widok}: ${opis} → ${cel} na ${Math.round(top)} px (nagłówek ${Math.round(wysNaglowka)} px)`);
  }
  await strona.evaluate(() => {
    location.hash = "#power-d";
  });
  await strona.waitForTimeout(1000);
  const wybrany = () => strona.evaluate(() => document.querySelector('[role="tab"][aria-selected="true"]').id.replace("zakladka-", ""));
  wynik((await wybrany()) === "power-d", `${widok}: #power-d wybiera POWER D (${await wybrany()})`);

  // Karty zastosowań: klik przewija do slidera i wybiera pierwszy bieżnik grupy; drugi klik w tę samą kartę
  // (bez zmiany adresu) też działa.
  for (const [nr, pierwszy] of [[2, "power-a"], [1, "power-s"]]) {
    for (const raz of [1, 2]) {
      await strona.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await strona.click(`#zastosowania-tytul ~ ul > li:nth-child(${nr}) h3 a`);
      await strona.waitForTimeout(1200);
      const top = await strona.evaluate(() => Math.round(document.querySelector("#modele").getBoundingClientRect().top));
      wynik((await wybrany()) === pierwszy && top >= 0 && top < h / 2, `${widok}: karta ${nr} (klik ${raz}) → ${await wybrany()}, slider na ${top} px`);
    }
  }

  // Slider: strzałki, klik w oponę obok, przeciągnięcie, wariant bieżnika, krańce, jeden dostępny panel.
  const [wstecz, dalej] = [".scena-bieznikow button[aria-label^=Poprzedni]", ".scena-bieznikow button[aria-label^=Następny]"];
  wynik(await strona.isDisabled(wstecz), `${widok}: na pierwszym modelu „Poprzedni” wyłączony`);
  await strona.click(dalej);
  await strona.waitForTimeout(700);
  wynik((await wybrany()) === "power-d", `${widok}: „Następny” → ${await wybrany()}`);
  const punkt = async (id) => {
    await strona.evaluate(() => document.querySelector("#modele [role=tablist]").scrollIntoView({ behavior: "instant" }));
    await strona.waitForTimeout(150);
    const r = await strona.locator(`[data-opona="${id}"]`).boundingBox();
    return [Math.min(r.x + r.width / 2, w - 40), r.y + r.height / 2];
  };
  await strona.mouse.click(...(await punkt("power-t")));
  await strona.waitForTimeout(700);
  wynik((await wybrany()) === "power-t", `${widok}: klik w oponę obok → ${await wybrany()}`);
  const [px, py] = await punkt("power-t");
  await strona.mouse.move(px, py);
  await strona.mouse.down();
  await strona.mouse.move(px - 120, py + 5, { steps: 6 });
  await strona.mouse.up();
  await strona.waitForTimeout(700);
  wynik((await wybrany()) === "power-a", `${widok}: przeciągnięcie w lewo → ${await wybrany()}`);
  await strona.click("#zakladka-power-d-plus");
  await strona.waitForTimeout(700);
  wynik(await strona.isDisabled(dalej), `${widok}: na ostatnim modelu „Następny” wyłączony`);
  const panele = await strona.evaluate(() => [...document.querySelectorAll('[role="tabpanel"]')].filter((x) => !x.inert).map((x) => x.id));
  wynik(panele.join() === "panel-power-d-plus", `${widok}: dostępny tylko panel wybranego modelu (${panele.join()})`);
  await strona.click("#zakladka-power-s");
  await strona.click('.scena-bieznikow [role="group"] button:nth-child(2)');
  await strona.waitForTimeout(400);
  const wariant = await strona.evaluate(() => [...document.querySelectorAll('[data-opona="power-s"] img')].map((i) => getComputedStyle(i.parentElement.closest("span")).opacity).join());
  wynik(wariant === "0,1", `${widok}: przełącznik wariantu pokazuje drugą oponę (${wariant})`);

  // Zmiana modelu: klatki sceny (opona wjeżdża z kierunku wybranej opony).
  const scena = await strona.evaluate(() => {
    const polka = document.querySelector('[role="tablist"]');
    const naglowek = document.querySelector("header").getBoundingClientRect().height;
    window.scrollTo({ top: polka.getBoundingClientRect().top + window.scrollY - naglowek - 8, behavior: "instant" });
    const r = polka.parentElement.getBoundingClientRect();
    return { x: Math.max(0, r.x), y: naglowek, width: Math.min(r.width, innerWidth - Math.max(0, r.x)), height: innerHeight - naglowek };
  });
  await strona.waitForTimeout(300);
  await klatki(strona, `zmiana-modelu-${widok}`, () => strona.click("#zakladka-power-t"), scena);
  await klatki(strona, `zmiana-modelu-wstecz-${widok}`, () => strona.click("#zakladka-power-s"), scena);

  // Klawiatura: strzałka w prawo z POWER S → POWER D, fokus idzie za wyborem.
  await strona.focus("#zakladka-power-s");
  await strona.keyboard.press("ArrowRight");
  const poStrzalce = await strona.evaluate(() => [document.activeElement.id, document.querySelector('[aria-selected="true"]').id]);
  wynik(poStrzalce[0] === "zakladka-power-d" && poStrzalce[1] === "zakladka-power-d", `${widok}: strzałka w prawo → ${poStrzalce.join(", ")}`);

  // Przejście podstrony (React ViewTransition): klatki całego ekranu po kliknięciu „Rozmiary”.
  await strona.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await strona.waitForTimeout(300);
  await klatki(strona, `przejscie-strony-${widok}`, () => strona.click('header a[href="/opony-ciezarowe"]'), { x: 0, y: 0, width: w, height: h }, [0, 80, 160, 260, 400]);
  await strona.waitForURL("**/opony-ciezarowe");
  wynik(true, `${widok}: przejście na /opony-ciezarowe`);

  // Reduced motion: zmiana modelu bez animacji (czas animacji sceny ~0).
  const ciche = await przegladarka.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const s2 = await ciche.newPage();
  await s2.goto(baza + "/#modele", { waitUntil: "networkidle" });
  await s2.click("#zakladka-power-a");
  const czas = await s2.evaluate(() => {
    const el = document.querySelector('[data-opona="power-a"]');
    return parseFloat(getComputedStyle(el).transitionDuration);
  });
  const wejscie = await s2.evaluate(() => getComputedStyle(document.querySelector(".wejscie")).animationName);
  const ciagnik = await s2.evaluate(() => getComputedStyle(document.querySelector(".hero-ciagnik")).animationName);
  wynik(czas < 0.01 && wejscie === "none" && ciagnik === "none", `${widok}: reduced motion — slider ${czas}s, wejście sekcji: ${wejscie}, ciągnik: ${ciagnik}`);
  await ciche.close();

  // Wersje językowe: /de (lang, kotwice), przełącznik z /opony-ciezarowe/power-s na EN
  // (odpowiednik strony, pełne wczytanie), przejście podstrony w obrębie /en.
  await strona.goto(baza + "/de", { waitUntil: "networkidle" });
  wynik((await strona.evaluate(() => document.documentElement.lang)) === "de", `${widok}: /de ma <html lang="de">`);
  for (const [opis, klik, cel] of [
    ...(widok === "desktop" ? [["/de Modelle (nagłówek)", 'header a[href="/de#modelle"]', "#modele-tytul"]] : []),
    ["/de Profil wählen", 'main a[href="#modelle"]', "#modelle"],
  ]) {
    await strona.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await strona.click(klik);
    await strona.waitForTimeout(1200);
    const top = await strona.evaluate((s) => document.querySelector(s).getBoundingClientRect().top, cel);
    wynik(top >= wysNaglowka - 1 && top < h / 2, `${widok}: ${opis} → ${cel} na ${Math.round(top)} px`);
  }
  await strona.goto(baza + "/de#power-d", { waitUntil: "networkidle" });
  await strona.waitForTimeout(500);
  const wybranyDe = await strona.getAttribute('[role="tab"][aria-selected="true"]', "id");
  wynik(wybranyDe === "zakladka-power-d", `${widok}: /de#power-d wybiera POWER D (${wybranyDe})`);
  await strona.goto(baza + "/opony-ciezarowe/power-s", { waitUntil: "networkidle" });
  await strona.click('header a[hreflang="en"]');
  await strona.waitForURL("**/en/truck-tyres/power-s");
  const poZmianie = await strona.evaluate(() => [
    document.documentElement.lang,
    document.querySelector('header [aria-current="page"][hreflang]')?.getAttribute("hreflang"),
  ]);
  wynik(poZmianie.join() === "en,en", `${widok}: PL → EN prowadzi do /en/truck-tyres/power-s (lang, aktywny: ${poZmianie.join(", ")})`);
  await klatki(strona, `przejscie-strony-en-${widok}`, () => strona.click('header a[href="/en/truck-tyres"]'), { x: 0, y: 0, width: w, height: h }, [0, 160, 400]);
  await strona.waitForURL("**/en/truck-tyres");
  wynik(true, `${widok}: przejście na /en/truck-tyres`);
  await kontekst.close();
}

await przegladarka.close();
process.exit(bledy ? 1 : 0);
