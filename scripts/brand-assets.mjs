// Lager alle PNG- og ICO-filene fra FRONTDOR-logoen (kjør etter scripts/brand/make-identity.py).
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
const kit = (...parts) => p("brand-kit", "identitet", ...parts);
const langs = ["no", "en", "sv", "da", "fi"];

async function png(svgFile, outFile, width, height = width) {
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  // Høy tetthet, så tynne kanter blir skarpe når bildet skaleres ned.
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

// Favicon: symbolet på navy med bredere mellomrom (små størrelser), 16/32/48 i én .ico, pluss SVG-en.
const favSvg = brand("frontdor-favicon.svg");
const favSizes = [16, 32, 48];
const favPngs = await Promise.all(favSizes.map((s) => sharp(favSvg, { density: 600 }).resize(s, s).png().toBuffer()));
ico(favPngs, favSizes, p("src", "app", "favicon.ico"));
fs.copyFileSync(favSvg, p("src", "app", "icon.svg"));
made.push("src/app/favicon.ico", "src/app/icon.svg");

// App-ikoner: symbolet på navy, helt ut i kantene (systemet runder av selv).
made.push(await png(brand("frontdor-app-ikon.svg"), p("src", "app", "apple-icon.png"), 180));
made.push(await png(brand("frontdor-app-ikon.svg"), brand("icon-192.png"), 192));
made.push(await png(brand("frontdor-app-ikon.svg"), brand("icon-512.png"), 512));
made.push(await png(brand("frontdor-maskerbar.svg"), brand("maskable-512.png"), 512));

// Delingsbilder, ett per språk, med fast adresse (public/og/frontdor-<språk>.png).
// Ikke Next-konvensjonen opengraph-image: sider som setter egne openGraph-data, overskriver
// den helt, så mange sider ville stått uten bilde. src/lib/meta.ts legger bildet på hver side.
for (const lang of langs) {
  made.push(await png(kit("og", `frontdor-og-${lang}.svg`), p("public", "og", `frontdor-${lang}.png`), 1200, 630));
}

// Sosiale medier
for (const file of fs.readdirSync(kit("sosiale")).filter((f) => f.endsWith(".svg"))) {
  const [w, h] = (file.match(/(\d+)x(\d+)/)?.slice(1) ?? [file.match(/(\d+)\.svg$/)[1], file.match(/(\d+)\.svg$/)[1]]).map(Number);
  made.push(await png(kit("sosiale", file), kit("sosiale", file.replace(/\.svg$/, ".png")), w, h));
}

// Logoene som PNG i brand-kit, til e-post, dokumenter og trykk der SVG ikke går.
for (const file of fs.readdirSync(kit()).filter((f) => f.endsWith(".svg"))) {
  const meta = await sharp(kit(file)).metadata();
  const width = file.includes("symbol") || file.includes("favicon") || file.includes("ikon") ? 1024 : 2400;
  made.push(await png(kit(file), kit("png", file.replace(/\.svg$/, ".png")), width, Math.round((width * meta.height) / meta.width)));
}
for (const s of [16, 32, 48, 180, 192, 512]) {
  made.push(await png(kit(s <= 48 ? "frontdor-favicon.svg" : "frontdor-app-ikon.svg"), kit("png", `frontdor-ikon-${s}.png`), s));
}

console.log(`${made.length} filer laget:`);
for (const f of made) console.log("  " + path.relative(root, f));
