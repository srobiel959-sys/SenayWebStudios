// Skjermbilder av eksempelsidene til utstillingsvinduet på forsiden (components/home/DemoShowcase.tsx).
// Ekte bilder av de ferdige sidene, ikke illustrasjoner: én PC-utgave (1280×800) og én mobil (390×844)
// per eksempel, i dobbel oppløsning.
//
//   npm run build && npx next start -p 3200 &
//   node scripts/demo-shots.mjs            (BASE=http://localhost:3200)
//   node scripts/demo-shots.mjs --check    (kjører i prebuild: sier fra hvis bildene er eldre enn koden)
//
// Bildene havner i public/shots/, og kartet i src/content/demo-shots.generated.ts, sammen med et
// fingeravtrykk av koden og tekstene bak eksemplene. Endres de, sier --check fra (uten å stoppe bygget).
// Bruker Playwright som er installert globalt (slik det er i skyøktene).

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

/** Eksemplene i utstillingsvinduet (fire maler, fire farger). Hvor de står, bestemmer `rows` i DemoShowcase.tsx. */
const featured = ["restaurant", "treningssenter", "tannlege", "neglsalong"];
const out = "src/content/demo-shots.generated.ts";

/** Filer i components/demo som bare gjelder forhåndsvisningene (byggeren og galleriet), ikke selve sidene. */
const previewOnly = new Set(["DemoGallery.tsx", "DemoPreview.tsx", "PreviewBar.tsx", "ScaledPreview.tsx"]);

/** Fingeravtrykk av alt som bestemmer hvordan eksemplene ser ut. */
function fingerprint() {
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir).sort()) {
      const full = path.join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (/\.(tsx?|css)$/.test(name) && !previewOnly.has(name)) files.push(full);
    }
  };
  walk("src/components/demo");
  files.push("src/content/demos.ts", "src/content/demo-copy.ts", "src/content/demo-photos.generated.ts");
  const hash = createHash("sha256");
  for (const file of files) hash.update(file).update(readFileSync(file));
  hash.update(featured.join(","));
  return hash.digest("hex").slice(0, 16);
}

if (process.argv.includes("--check")) {
  const saved = existsSync(out) ? readFileSync(out, "utf8").match(/demoShotsHash = "([0-9a-f]+)"/)?.[1] : null;
  if (saved !== fingerprint()) {
    console.log("demo-shots: skjermbildene i utstillingsvinduet er eldre enn eksemplene. Kjør node scripts/demo-shots.mjs mot et ferdig bygg.");
  } else {
    console.log("demo-shots: skjermbildene er oppdatert");
  }
  process.exit(0);
}

const { createRequire } = await import("node:module");
const { execSync } = await import("node:child_process");
const npmRoot = process.env.NPM_ROOT ?? execSync("npm root -g").toString().trim();
const { chromium } = createRequire(npmRoot + "/")("playwright");
const sharp = (await import("sharp")).default;
const BASE = process.env.BASE ?? "http://localhost:3200";

const views = {
  pc: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, width: 1600 },
  mob: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, width: 780 },
};

mkdirSync("public/shots", { recursive: true });
const browser = await chromium.launch();
const map = {};
for (const [kind, { width, ...options }] of Object.entries(views)) {
  const context = await browser.newContext({ ...options, reducedMotion: "reduce" });
  const page = await context.newPage();
  for (const slug of featured) {
    await page.goto(`${BASE}/demo/${slug}`, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const frame = document.querySelector(".demo-motion");
      // Bare eksempelet: Frontdor-menyen, chatknappen og annet som ligger fast over siden skjules.
      for (const el of document.querySelectorAll("body *")) {
        if (frame.contains(el)) continue;
        const { position } = getComputedStyle(el);
        if (position === "fixed" || position === "sticky") el.style.visibility = "hidden";
      }
      window.scrollTo(0, frame.getBoundingClientRect().top + window.scrollY);
    });
    // Vent til bildene i første skjerm er lastet.
    await page.waitForFunction(() => [...document.images].filter((i) => i.getBoundingClientRect().top < innerHeight && i.getBoundingClientRect().bottom > 0).every((i) => i.complete && i.naturalWidth > 0));
    await page.waitForTimeout(300);
    const file = `public/shots/${slug}-${kind}.jpg`;
    await sharp(await page.screenshot()).resize({ width }).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
    (map[slug] ??= {})[kind] = `/${file.replace(/^public\//, "")}`;
    console.log(`demo-shots: ${file}`);
  }
  await context.close();
}
await browser.close();

writeFileSync(
  out,
  `// Generert av scripts/demo-shots.mjs – ikke rediger for hånd.\n\nexport const demoShotsHash = "${fingerprint()}";\n\n` +
    `export const demoShots: Record<string, { pc: string; mob: string }> = ${JSON.stringify(map, null, 2)};\n`,
);
console.log(`demo-shots: ${featured.length} eksempler, kart i ${out}`);
