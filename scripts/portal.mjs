// Pierwszy ekran v3: okładka katalogu 2023 („ciągnik w oponie”) wycięta na dwie warstwy z przezroczystością.
//   hero-portal.webp   opona jako brama: jej bok od barku, niebo i droga w środku, BEZ ciągnika (za nim domalowane niebo,
//                      droga i prawa strona opony, widoczne tylko przez ułamek sekundy, gdy ciągnik wyjeżdża);
//                      dół przechodzi w przezroczystość (na oryginale w biel), więc droga wychodzi na tło strony
//   hero-ciagnik.webp  sam ciągnik z naczepą w tym samym kadrze: przy skali 1 składa się z portalem w oryginał,
//                      skalowany od punktu zbiegu drogi wyjeżdża z opony (globals.css, .hero-ciagnik)
// Kontury obrysowane ręcznie na oryginale 2516×3437 (piksele źródła). Uruchamiane ręcznie:
//   systemd-run --user --scope --slice=ciezkie.slice node scripts/portal.mjs [katalog wyników]
import sharp from "sharp";

const ZRODLO = "zasoby/biblioteka/zdjecia/okladka-2023-ciagnik-w-oponie.jpg";
const [katalog = "zasoby/obrazy"] = process.argv.slice(2);
const W = 2516;
const H = 3437;
/** Kadr wyniku: od barku opony do prawej krawędzi zdjęcia, do końca drogi. */
const KADR = { left: 160, top: 0, width: 2356, height: 2760 };

const sciezka = (p) => "M" + p.map((q) => q.join(",")).join("L") + "Z";
/** Gładka krzywa przez punkty (Catmull-Rom → Bézier) dla łuków opony. */
const luk = (p) =>
  p.slice(1).map((q, i) => {
    const [a, b, c, d] = [p[Math.max(0, i - 1)], p[i], q, p[Math.min(p.length - 1, i + 2)]];
    return `C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (d[0] - b[0]) / 6},${c[1] - (d[1] - b[1]) / 6} ${c[0]},${c[1]}`;
  }).join("");

const BARK = [[362, -10], [300, 200], [250, 400], [214, 600], [192, 800], [181, 1000], [178, 1200], [184, 1400], [201, 1600], [228, 1800], [268, 2000], [325, 2200], [398, 2400], [490, 2600], [610, 2800]];
const PRAWY = [[1955, -10], [2015, 160], [2062, 340], [2098, 520], [2120, 680], [2131, 800], [2138, 900]];
const opona = `M${BARK[0]}${luk(BARK)}L2516,2800L2516,2060L2058,2060L2098,1860L2120,1700L2131,1580L2143,1190L2131,800${luk([...PRAWY.slice(0, -1)].reverse())}Z`;

const CIAGNIK = [
  [716, 1512], [760, 1428], [845, 1273], [925, 1128], [1000, 992], [1048, 902], [1068, 853], [1084, 846], [1134, 850], [1141, 828],
  [1156, 809], [1200, 795], [1268, 762], [1338, 748], [1420, 723], [1500, 713], [1570, 716], [1620, 722], [1740, 729],
  [1850, 741], [1950, 756], [1998, 766], [2020, 783], [2034, 801], [2130, 813], [2200, 823], [2234, 833], [2249, 850],
  [2261, 886], [2271, 937], [2286, 944], [2312, 970], [2333, 1005], [2302, 1008], [2300, 1034], [2332, 1040], [2337, 1055],
  [2358, 1060], [2374, 1170], [2378, 1206], [2371, 1219], [2355, 1224], [2354, 1240], [2376, 1245], [2399, 1264], [2406, 1288],
  [2403, 1310], [2389, 1324], [2372, 1329], [2371, 1350], [2361, 1369], [2350, 1380], [2355, 1500], [2368, 1513], [2381, 1523],
  [2386, 1545], [2391, 1700], [2385, 1735], [2371, 1754], [2366, 1772], [2369, 1850], [2366, 1960], [2370, 1993], [2380, 2008],
  [2380, 2084], [2374, 2097], [2358, 2110], [2280, 2128], [2196, 2144], [2182, 2185], [2146, 2212], [2090, 2222], [2020, 2200],
  [1990, 2180], [1400, 2222], [1372, 2262], [1300, 2292], [1240, 2280], [1205, 2215], [1150, 2150], [1080, 2150], [1010, 2110], [985, 2020],
  [880, 1980], [840, 1935], [740, 1905], [716, 1800],
];

const svg = (tresc) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${tresc}</svg>`);
const maska = (tresc) => sharp(svg(`<rect width="100%" height="100%" fill="#000"/>${tresc}`)).greyscale().toColourspace("b-w").raw().toBuffer();

/** Dół: od y=2180 wygasa do zera przed 2740, z prawej strony ciągnika szybciej (droga nie kończy się krawędzią kadru). */
const ZANIK = `<defs>
  <linearGradient id="d" x1="0" y1="2150" x2="0" y2="2680" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#999"/><stop offset="1" stop-color="#000"/></linearGradient>
  <linearGradient id="p" x1="2130" y1="0" x2="2500" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
  <linearGradient id="g" x1="0" y1="2060" x2="0" y2="2200" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
  <filter id="m1"><feGaussianBlur stdDeviation="1.1"/></filter></defs>`;

const ksztaltOpony = await maska(`${ZANIK}<path d="${opona}" fill="#fff" filter="url(#m1)"/>`);
const dol = await maska(`${ZANIK}<rect width="${W}" height="${H}" fill="url(#d)"/>`);
const bok = await maska(`${ZANIK}<rect width="${W}" height="${H}" fill="url(#p)"/>`);
const drogaGora = await maska(`${ZANIK}<rect width="${W}" height="${H}" fill="url(#g)"/>`);
const ciagnik = await maska(`${ZANIK}<path d="${sciezka(CIAGNIK)}" fill="#fff" stroke="#000" stroke-width="2" filter="url(#m1)"/>`);

const { data: rgb } = await sharp(ZRODLO).removeAlpha().raw().toBuffer({ resolveWithObject: true });
// Lakier: na okładce czerwień kabiny ucieka w magentę (odcień 320–350°), a logo i strona mają #e60013 (355°).
// Nasycone magenty ciągnika dostają odcień marki; jasność i nasycenie bez zmian, reszta zdjęcia bez zmian.
for (let i = 0; i < W * H; i++) {
  if (!ciagnik[i]) continue;
  const [r, g, b] = [rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]];
  const max = Math.max(r, g, b);
  const roz = max - Math.min(r, g, b);
  if (max !== r || b <= g || roz < 24) continue;
  const odcien = 360 - (60 * (b - g)) / roz; // 300–360
  const waga = Math.min(1, (odcien - 300) / 20) * Math.min(1, (roz - 24) / 50);
  const cel = g + (roz * 5) / 60; // odcień 355°
  if (b > cel) rgb[i * 3 + 2] = Math.round(b + (cel - b) * waga);
}
const zapisz = async (nazwa, alfa) => {
  const px = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    px[i * 4] = rgb[i * 3];
    px[i * 4 + 1] = rgb[i * 3 + 1];
    px[i * 4 + 2] = rgb[i * 3 + 2];
    px[i * 4 + 3] = alfa(i);
  }
  const plik = `${katalog}/${nazwa}.webp`;
  await sharp(px, { raw: { width: W, height: H, channels: 4 } }).extract(KADR).webp({ quality: 92, alphaQuality: 100, effort: 5 }).toFile(plik);
  console.log(plik);
};
// Pod podwoziem i kołami warstwa bierze też kilkanaście px cienia z oryginału, z miękkim brzegiem: twarda maska
// zostawiała jasną obwódkę między kołem a domalowaną drogą.
const brzeg = await sharp(ciagnik, { raw: { width: W, height: H, channels: 1 } }).blur(16).toColourspace("b-w").raw().toBuffer();
await zapisz("hero-ciagnik", (i) => {
  const y = Math.floor(i / W);
  const cien = Math.min(1, (brzeg[i] / 255) * 2.4) * Math.min(1, Math.max(0, (y - 1720) / 120));
  return Math.max(ciagnik[i], Math.round(cien * 255));
});

// ---- Tło za ciągnikiem (portal bez ciągnika). ----
const px = (x, y) => (y * W + x) * 3;
/** x krzywej (łuku opony) na wysokości y. */
const naLuku = (p, y) => {
  const i = Math.max(1, p.findIndex((q) => q[1] >= y));
  const [[x0, y0], [x1, y1]] = [p[i - 1], p[i]];
  return x0 + ((x1 - x0) * (y - y0)) / (y1 - y0);
};
/** Prawy łuk poniżej dachu kabiny: odbicie górnej połowy względem środka opony (najszersze miejsce ok. y = 1190). */
const SRODEK = 1190;
const prawyX = (y) => {
  if (y <= 800) return naLuku(PRAWY, y);
  const g = y > SRODEK ? 2 * SRODEK - y : y; // 800–1190 prawie pion
  return g <= 800 ? naLuku(PRAWY, g) : 2131 + (12 * (g - 800)) / (SRODEK - 800);
};
const zaslona = await sharp(ciagnik, { raw: { width: W, height: H, channels: 1 } }).blur(6).toColourspace("b-w").raw().toBuffer();
const miekka = await sharp(ciagnik, { raw: { width: W, height: H, channels: 1 } }).blur(45).toColourspace("b-w").raw().toBuffer(); // niebo: szeroki szew
const SZER_BOKU = 370; // bok opony po prawej (od krawędzi zewnętrznej do środka) przy y ok. 640
const WZOR = 640;
/** Niebo za ciągnikiem: przejście od koloru nad kabiną (y = 640) do koloru nad mostem (y = 1330), niżej jaśniej ku horyzontowi. */
const srednia = (x0, x1, y0, y1) => {
  const s = [0, 0, 0];
  let n = 0;
  for (let y = y0; y < y1; y += 6) for (let x = x0; x < x1; x += 6, n++) for (let c = 0; c < 3; c++) s[c] += rgb[px(x, y) + c];
  return s.map((v) => v / n);
};
const [NIEBO_GORA, NIEBO_DOL] = [srednia(1300, 1600, 640, 690), srednia(720, 800, 1180, 1260)];
const niebo = (y) => {
  const t = Math.min(1, Math.max(0, (y - 640) / 690));
  const j = Math.max(0, (y - 1330) / 430) * 45;
  return NIEBO_GORA.map((g, c) => Math.min(235, g + (NIEBO_DOL[c] - g) * t + j));
};
const DROGA_GORA = [96, 99, 108];
const DROGA_DOL = [92, 90, 95];
const portal = Buffer.from(rgb);
for (let y = 560; y < 2320; y++) {
  const n = niebo(y);
  for (let x = 640; x < W; x++) {
    const odBrzegu = prawyX(y) - x;
    const wNiebie = odBrzegu >= SZER_BOKU && y < 1300 ? Math.min(1, miekka[y * W + x] / 120) * Math.min(1, (1300 - y) / 80) : 0;
    const z = Math.max(Math.min(1, zaslona[y * W + x] / 40), wNiebie);
    if (!z) continue;
    let kolor;
    if (odBrzegu > 0 && odBrzegu < SZER_BOKU) {
      // Bok opony: wiersz z góry, przesunięty po łuku; drobne przesunięcie w pionie, żeby nie było jednolitych pasów.
      const wy = WZOR - Math.abs(((y * 0.12) % 24) - 12);
      const k = px(Math.max(0, Math.min(W - 1, Math.round(naLuku(PRAWY, wy) - Math.max(2, odBrzegu)))), Math.round(wy));
      const cien = y > 1700 ? Math.max(0.55, 1 - (y - 1700) / 1200) : 1;
      kolor = [portal[k] * cien, portal[k + 1] * cien, portal[k + 2] * cien];
    } else if (y < 1770) kolor = n;
    else {
      const t = Math.min(1, (y - 1770) / 500);
      kolor = DROGA_GORA.map((g, c) => g + (DROGA_DOL[c] - g) * t);
    }
    const k = px(x, y);
    for (let c = 0; c < 3; c++) portal[k + c] = Math.round(portal[k + c] * (1 - z) + kolor[c] * z);
  }
}
rgb.set(portal);
await zapisz("hero-portal", (i) => {
  const x = i % W;
  const y = (i - x) / W;
  let a = (ksztaltOpony[i] * dol[i]) / 255;
  if (y > 2000 && y < 2300 && x > prawyX(y)) a = (a * drogaGora[i]) / 255; // droga obok opony wchodzi miękko
  return x > 2130 ? (a * bok[i]) / 255 : a;
});
