// Tomromsvakten: finner «[fyll inn: …]» i tekstene (src/content) og sier fra før bygget.
//
//   node scripts/check-blanks.mjs        (kjører i prebuild)
//
// - Lister alle tomrom med fil og linje, så Senay ser hva som mangler.
// - Feiler alltid hvis et tomrom står der det ikke hører hjemme: i chatten (chat*.ts), i
//   metadata (meta: sidetittel og beskrivelse) eller i about.paragraphs (som også er chatsvaret).
// - Feiler bare produksjonsbygget på Vercel (VERCEL=1 og VERCEL_ENV=production) så lenge det
//   finnes tomrom. Lokale bygg og forhåndsvisninger går gjennom, så utkastet kan vises.
// - Sier også fra (uten å feile) hvis portrettet på Om oss mangler (brand.portrait).

import fs from "node:fs";
import path from "node:path";

const dir = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "src", "content");
const blank = /\[fyll inn:[^\]]*\]/g;
const production = process.env.VERCEL === "1" && process.env.VERCEL_ENV === "production";

const found = [];
const misplaced = [];

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".ts")).sort()) {
  const lines = fs.readFileSync(path.join(dir, file), "utf8").split("\n");
  // Nøklene vi står inne i, etter innrykk: «  meta: {» (2 mellomrom), «    paragraphs: [» (4) osv.
  const keys = [];
  lines.forEach((line, i) => {
    const key = line.match(/^( *)([A-Za-z]\w*): [{[`"]/);
    if (key) {
      const depth = key[1].length / 2;
      keys.length = depth;
      keys[depth - 1] = key[2];
    }
    if (/^\s*(\/\/|\/?\*)/.test(line)) return; // kommentarer teller ikke
    for (const match of line.matchAll(blank)) {
      const where = `src/content/${file}:${i + 1}`;
      found.push(`${where}  ${match[0]}`);
      const inChat = file.startsWith("chat");
      const inMeta = keys[0] === "meta";
      const inParagraphs = keys[0] === "about" && keys[1] === "paragraphs";
      if (inChat || inMeta || inParagraphs) misplaced.push(`${where}  (${inChat ? "chatten" : inMeta ? "meta" : "about.paragraphs"})`);
    }
  });
}

const brandFile = fs.readFileSync(path.join(dir, "brand.ts"), "utf8");
const noPortrait = /\bportrait: null\b/.test(brandFile);

if (found.length) {
  console.log(`Tomrom som må fylles ut før lansering (${found.length}):`);
  for (const f of found) console.log(`  ${f}`);
} else {
  console.log("Ingen tomrom i tekstene.");
}
if (noPortrait) console.log("Merk: Om oss har ikke portrett ennå (brand.portrait i src/content/brand.ts).");

if (misplaced.length) {
  console.error("\nTomrom der de ikke kan stå (chat, meta eller about.paragraphs):");
  for (const m of misplaced) console.error(`  ${m}`);
  process.exit(1);
}
if (production && found.length) {
  console.error("\nProduksjonsbygget stopper: fyll ut tomrommene over først.");
  process.exit(1);
}
