// Optymalizacja obrazów przed buildem: zasoby/obrazy/<nazwa>.(png|jpg) -> public/obrazy/<nazwa>-<szer>.(avif|webp)
// i manifest src/generated/obrazy.json (wymiary, szerokości). Komponent <Obraz> buduje z niego <picture>.
// Pomija pliki, które już są aktualne (porównanie dat), więc kolejne buildy są szybkie.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ZRODLA = "zasoby/obrazy";
const WYJSCIE = "public/obrazy";
const MANIFEST = "src/generated/obrazy.json";
const SZEROKOSCI = [320, 480, 640, 800, 1080, 1280, 1600, 1920, 2400];

fs.mkdirSync(WYJSCIE, { recursive: true });
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });

const pliki = fs
  .readdirSync(ZRODLA)
  .filter((f) => /\.(png|jpe?g|webp|tiff?)$/i.test(f))
  .sort();
const manifest = {};
let nowe = 0;

async function przetworz(plik) {
  const nazwa = plik.replace(/\.[^.]+$/, "");
  if (!/^[a-z0-9-]+$/.test(nazwa)) throw new Error(`Nazwa obrazu tylko [a-z0-9-]: ${plik}`);
  const src = path.join(ZRODLA, plik);
  const meta = await sharp(src).metadata();
  const szer = meta.width;
  const wys = meta.height;
  let szerokosci = SZEROKOSCI.filter((w) => w < szer);
  if (!szerokosci.length || szer - szerokosci.at(-1) > 120) szerokosci.push(Math.min(szer, 2400));
  const mtime = fs.statSync(src).mtimeMs;
  for (const w of szerokosci) {
    for (const [fmt, opcje] of [
      ["avif", { quality: 55, effort: 3 }],
      ["webp", { quality: 78, effort: 4 }],
    ]) {
      const cel = path.join(WYJSCIE, `${nazwa}-${w}.${fmt}`);
      if (fs.existsSync(cel) && fs.statSync(cel).mtimeMs >= mtime) continue;
      await sharp(src).resize({ width: w, withoutEnlargement: true })[fmt](opcje).toFile(cel);
      nowe++;
    }
  }
  manifest[nazwa] = { szer, wys, szerokosci, alfa: Boolean(meta.hasAlpha) };
}

// 3 obrazy naraz (sharp i tak używa kilku wątków na obraz)
const kolejka = [...pliki];
await Promise.all(
  Array.from({ length: 3 }, async () => {
    while (kolejka.length) await przetworz(kolejka.shift());
  }),
);
const posortowany = Object.fromEntries(
  Object.keys(manifest)
    .sort()
    .map((k) => [k, manifest[k]]),
);

// usuń pliki po obrazach, których już nie ma w źródłach
const znane = new Set(
  Object.entries(manifest).flatMap(([n, m]) => m.szerokosci.flatMap((w) => [`${n}-${w}.avif`, `${n}-${w}.webp`])),
);
for (const f of fs.readdirSync(WYJSCIE)) if (!znane.has(f)) fs.rmSync(path.join(WYJSCIE, f));

fs.writeFileSync(MANIFEST, JSON.stringify(posortowany, null, 1) + "\n");
console.log(`obrazy: ${pliki.length} źródeł, ${nowe} nowych plików`);
