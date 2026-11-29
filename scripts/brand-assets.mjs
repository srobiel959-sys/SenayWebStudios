// Lager alle PNG- og ICO-filene fra logo-SVG-ene (kjør etter scripts/brand/make-logo.py).
//
//   node scripts/brand-assets.mjs
//
// Bruker sharp (devDependency). favicon.ico pakkes her uten ekstra pakke: en ICO-fil er bare
// en liten innholdsfortegnelse foran vanlige PNG-bilder.

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const p = (...parts) => path.join(root, ...parts);
const brand = (name) => p("public", "brand", name);

async function png(svgFile, outFile, width, height = width) {
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  // Høy tetthet, så tynne streker blir skarpe når bildet skaleres ned.
  await sharp(svgFile, { density: 600 }).resize(width, height, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ compressionLevel: 9 }).toFile(outFile);
  return outFile;
}

function ico(pngBuffers, sizes, outFile) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // 1 = ikon
  header.writeUInt16LE(pngBuffers.length, 4);
  const entries = [];
  let offset = 6 + 16 * pngBuffers.length;
  pngBuffers.forEach((buf, i) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], 0);
    e.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], 1);
    e.writeUInt8(0, 2); // ingen palett
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4); // fargeplan
    e.writeUInt16LE(32, 6); // bit per piksel
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    entries.push(e);
  });
  fs.writeFileSync(outFile, Buffer.concat([header, ...entries, ...pngBuffers]));
}

const made = [];

// Favicon: forenklet ikon, 16/32/48 i én .ico, pluss SVG-en for moderne nettlesere.
const favSvg = brand("frontdor-icon-favicon.svg");
const favSizes = [16, 32, 48];
const favPngs = await Promise.all(favSizes.map((s) => sharp(favSvg, { density: 600 }).resize(s, s).png().toBuffer()));
ico(favPngs, favSizes, p("src", "app", "favicon.ico"));
fs.copyFileSync(favSvg, p("src", "app", "icon.svg"));
made.push("src/app/favicon.ico", "src/app/icon.svg");

// App-ikoner: full versjon av ikonet på mørkeblå.
made.push(await png(brand("frontdor-app-icon.svg"), p("src", "app", "apple-icon.png"), 180));
made.push(await png(brand("frontdor-app-icon.svg"), brand("icon-192.png"), 192));
made.push(await png(brand("frontdor-app-icon.svg"), brand("icon-512.png"), 512));
made.push(await png(brand("frontdor-maskable-icon.svg"), brand("maskable-512.png"), 512));

// Delingsbilder (Next-konvensjonen opengraph-image / twitter-image), ett per språk.
const og = { no: p("src", "app", "(no)"), en: p("src", "app", "(en)", "en") };
const ogAlt = { no: "Frontdør – Kundene dømmer deg ved døra.", en: "Frontdør – Websites for businesses" };
for (const [lang, dir] of Object.entries(og)) {
  const src = p("brand-kit", "og", `frontdor-og-${lang}.svg`);
  for (const name of ["opengraph-image", "twitter-image"]) {
    made.push(await png(src, path.join(dir, `${name}.png`), 1200, 630));
    fs.writeFileSync(path.join(dir, `${name}.alt.txt`), ogAlt[lang]);
  }
}

// Sosiale medier
for (const file of fs.readdirSync(p("brand-kit", "social")).filter((f) => f.endsWith(".svg"))) {
  const [w, h] = (file.match(/(\d+)x(\d+)/)?.slice(1) ?? [file.match(/(\d+)\.svg$/)[1], file.match(/(\d+)\.svg$/)[1]]).map(Number);
  made.push(await png(p("brand-kit", "social", file), p("brand-kit", "social", file.replace(/\.svg$/, ".png")), w, h));
}

// Logoene som PNG i brand-kit, til bruk der SVG ikke går (e-postsignatur, dokumenter).
for (const file of ["frontdor-lockup-horizontal-light.svg", "frontdor-lockup-horizontal-dark.svg", "frontdor-lockup-stacked-light.svg", "frontdor-lockup-stacked-dark.svg", "frontdor-icon-light.svg", "frontdor-icon-dark.svg"]) {
  const meta = await sharp(brand(file)).metadata();
  const width = 1600;
  made.push(await png(brand(file), p("brand-kit", "logo", file.replace(/\.svg$/, ".png")), width, Math.round((width * meta.height) / meta.width)));
}

console.log(`${made.length} filer laget:`);
for (const f of made) console.log("  " + path.relative(root, f));
