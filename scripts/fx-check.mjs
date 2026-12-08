// Sjekker de levende bakgrunnene og pekereffektene i eksempelsidene (src/components/demo/fx/)
// i en ekte nettleser:
//   - pekereffektene (PC): magneten trekker 0,5–6 px og glir tilbake, spotlight følger pekeren,
//     glansen stryker over bildet; ingen effekter i forhåndsvisningene (/, /demoer, bransjesidene)
//   - PC (1440×900, mus): lerretet kommer etter lasting, og løkka står stille når toppen er
//     scrollet bort eller fanen er skjult
//   - mobil og «redusert bevegelse»: ingen effektkode lastes og ingen lerret
//   - uten WebGL: det stille laget står igjen, og konsollen er ren
//   - kontrast: tekst i toppen mot bakgrunnen bak den, i flere bilder mens effekten går
//     (≥ 4,5:1, stor tekst ≥ 3:1), og mot det stille laget på mobil
//
//   npm run build && npx next start -p 3200 &
//   node scripts/fx-check.mjs                 (ett eksempel per mal)
//   node scripts/fx-check.mjs --all           (alle 30)
//   BASE=http://localhost:3200 SLUGS=frisor,barber node scripts/fx-check.mjs
//
// Bruker Playwright som er installert globalt (slik det er i skyøktene). WebGL går i programvare
// (SwiftShader) her, så bildefrekvensen sier ingenting om ytelsen på en ekte maskin.
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const npmRoot = process.env.NPM_ROOT ?? execSync("npm root -g").toString().trim();
const { chromium, devices } = createRequire(npmRoot + "/")("playwright");
const BASE = process.env.BASE ?? "http://localhost:3200";

const allSlugs = [...readFileSync("src/content/demos.ts", "utf8").matchAll(/^\s{4}slug: "([a-z-]+)"/gm)].map((m) => m[1]);
// Ett eksempel per mal (og to plakater: én med mørk tekst på lys farge, én med hvit tekst).
const sample = ["treningssenter", "pizzeria", "frisor", "barber", "tannlege", "neglsalong"];
const slugs = process.env.SLUGS ? process.env.SLUGS.split(",") : process.argv.includes("--all") ? allSlugs : sample;

const fails = [];
const notes = [];
const ok = (cond, msg) => {
  if (!cond) fails.push(msg);
};
const SHADER = "#version 300 es"; // står bare i effektkoden

const launch = (args = []) => chromium.launch({ args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", ...args] });

/** Teller requestAnimationFrame-kall i et tidsrom (effektene er de eneste som går i løkke). */
const countFrames = (ms) =>
  new Promise((resolve) => {
    let n = 0;
    const raf = window.requestAnimationFrame;
    window.requestAnimationFrame = (cb) => {
      n++;
      return raf(cb);
    };
    setTimeout(() => {
      window.requestAnimationFrame = raf;
      resolve(n);
    }, ms);
  });

/** Tekst i toppen som ligger rett på bakgrunnen (ikke på en knapp, et bilde eller et kort). */
const textBoxes = () => {
  const host = document.querySelector("[data-fx-backdrop]");
  if (!host) return [];
  const section = host.parentElement;
  const out = [];
  // Tekstfargen som RGBA i sRGB (Tailwind v4 gir oklab(… / 0.8) for text-white/80 osv.).
  const cv = document.createElement("canvas");
  cv.width = cv.height = 1;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  const rgba = (css) => {
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = "#000";
    cx.fillStyle = css;
    cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  };
  const els = section.querySelectorAll("h1, h2, p, li, a, span, time, dd, dt");
  for (const el of els) {
    if (!el.textContent.trim() || el.closest("[aria-hidden=true]")) continue;
    // Bare elementer med egen tekst (ikke foreldre til andre tekstelementer).
    if ([...el.childNodes].every((n) => n.nodeType !== 3 || !n.textContent.trim())) continue;
    let own = false;
    for (let c = el; c && c !== section; c = c.parentElement) {
      const bg = getComputedStyle(c).backgroundColor;
      if (bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") own = true;
    }
    if (own) continue;
    // Bare der teksten faktisk står: linjeboksene til tekstnodene, ikke hele blokken (en <p> kan være
    // 700 px bred med ett ord i). Og bare punkter der toppen ligger øverst (ikke under den faste
    // kontaktlinja eller menyen).
    const rects = [];
    for (const n of el.childNodes) {
      if (n.nodeType !== 3 || !n.textContent.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      rects.push(...range.getClientRects());
    }
    const points = [];
    for (const r of rects) {
      if (r.width < 2 || r.height < 4 || r.bottom < 0 || r.top > innerHeight) continue;
      for (let y = Math.max(0, r.top) + 1; y < Math.min(innerHeight, r.bottom) - 1; y += 2) {
        for (let x = Math.max(0, r.left) + 1; x < Math.min(innerWidth, r.right) - 1; x += 2) {
          const top = document.elementFromPoint(x, y);
          if (top && section.contains(top)) points.push([x, y]);
        }
      }
    }
    if (points.length < 20) continue;
    const st = getComputedStyle(el);
    const size = parseFloat(st.fontSize);
    const bold = Number(st.fontWeight) >= 700;
    out.push({ text: el.textContent.trim().slice(0, 32), color: rgba(st.color), large: size >= 24 || (bold && size >= 18.66), points });
  }
  return out;
};

/**
 * Kontrasten for hver tekst: 10. persentil av pikslene bak den (kornet gjør enkeltpiksler støyete).
 * Måles to ganger: med effekten og med effekten skjult. Effekten skal holde kravet, eller i det minste
 * ikke gjøre det verre: der toppbildet alene er for lyst bak teksten (filmatisk mal), er det et funn i
 * bildet og ikke i effekten, og det står i notatene.
 */
async function contrastOf(page, label) {
  const boxes = await page.evaluate(textBoxes);
  const dpr = await page.evaluate(() => devicePixelRatio);
  // Skjul teksten (layouten står), ta bildet av bakgrunnen, og vis den igjen.
  const hide = await page.addStyleTag({
    content: "[data-fx-backdrop] ~ :is(h1,h2,p,li,a,span,time,dd,dt),[data-fx-backdrop] ~ * :is(h1,h2,p,li,a,span,time,dd,dt){color:transparent!important;text-shadow:none!important}",
  });
  const shot = await page.screenshot({ type: "png" });
  const off = await page.addStyleTag({ content: "[data-fx-backdrop]{visibility:hidden!important}" });
  const bare = await page.screenshot({ type: "png" });
  await off.evaluate((el) => el.remove());
  await hide.evaluate((el) => el.remove());
  const results = await samplePixels(shot, boxes, dpr);
  const without = await samplePixels(bare, boxes, dpr);
  results.forEach((r, i) => {
    r.bare = without[i].p10;
    if (r.p10 >= r.need) return;
    if (r.p10 >= r.bare - 0.05) {
      notes.push(`${label}: «${r.text}» ${r.p10.toFixed(2)}:1 også uten effekten (${r.bare.toFixed(2)}:1), altså bildet`);
      return;
    }
    fails.push(`${label}: «${r.text}» har kontrast ${r.p10.toFixed(2)}:1 (krav ${r.need}:1, ${r.bare.toFixed(2)}:1 uten effekten)`);
  });
  return results;
}

/** Leser pikslene i en egen fane (ingen ekstra pakker) og regner ut kontrasten der. */
let sampler;
async function samplePixels(buffer, boxes, dpr) {
  if (!sampler) {
    const browser = await chromium.launch();
    sampler = await browser.newPage();
    sampler.owner = browser;
  }
  return sampler.evaluate(
    async ({ b64, boxes, dpr }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();
      const c = new OffscreenCanvas(img.width, img.height);
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const { data, width } = ctx.getImageData(0, 0, img.width, img.height);
      const lum = (r, g, b) => {
        const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      return boxes.map((b) => {
        // Gjennomsiktig tekst blandes med pikselen bak, slik nettleseren tegner den.
        const [tr, tg, tb, ta] = b.color;
        const ratios = b.points
          .map(([x, y]) => {
            const i = (Math.floor(y * dpr) * width + Math.floor(x * dpr)) * 4;
            const [r, g, bl] = [data[i], data[i + 1], data[i + 2]];
            const t = lum(tr * ta + r * (1 - ta), tg * ta + g * (1 - ta), tb * ta + bl * (1 - ta));
            const l = lum(r, g, bl);
            return (Math.max(l, t) + 0.05) / (Math.min(l, t) + 0.05);
          })
          .sort((p, q) => p - q);
        return { text: b.text, p10: ratios[Math.floor(ratios.length * 0.1)], need: b.large ? 3 : 4.5 };
      });
    },
    { b64: buffer.toString("base64"), boxes, dpr },
  );
}

// ---------------------------------------------------------------------------- PC med effekter
{
  const browser = await launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  for (const slug of slugs) {
    const page = await context.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(`${BASE}/demo/${slug}`, { waitUntil: "load" });
    const kind = await page.getAttribute("[data-fx-backdrop]", "data-fx-backdrop").catch(() => null);
    if (!kind) {
      notes.push(`${slug}: ingen bakgrunn (backdrop: "none")`);
      await page.close();
      continue;
    }
    const on = await page.waitForSelector("[data-fx-on] > canvas.fx-canvas", { timeout: 15000 }).catch(() => null);
    ok(on, `${slug} (${kind}): lerretet kom ikke på PC`);
    if (!on) {
      await page.close();
      continue;
    }
    await page.waitForTimeout(800); // inntoningen (500 ms)
    let running;
    if (kind === "dotGrid") {
      // Prikkene står stille til pekeren kommer: løkka skal gå mens musa beveger seg og stoppe etterpå.
      const box = await page.locator("[data-fx-backdrop]").boundingBox();
      const idle = await page.evaluate(countFrames, 1000);
      ok(idle === 0, `${slug}: prikkene går uten at pekeren rører seg (${idle} bilder på 1 s)`);
      const counting = page.evaluate(countFrames, 1000);
      await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.4);
      await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.7, { steps: 30 });
      running = await counting;
      ok(running > 5, `${slug}: prikkene svarer ikke på pekeren (${running} bilder på 1 s)`);
      await page.mouse.move(720, 20); // opp i Frontdor-menyen, utenfor flisen
      await page.waitForTimeout(2500);
      const settled = await page.evaluate(countFrames, 1000);
      ok(settled === 0, `${slug}: prikkene roer seg ikke (${settled} bilder på 1 s etter 2,5 s)`);
    } else {
      running = await page.evaluate(countFrames, 1000);
      ok(running > 5, `${slug}: løkka går ikke mens toppen er synlig (${running} bilder på 1 s)`);
    }
    const contrast = [];
    for (let i = 0; i < 3; i++) {
      contrast.push(...(await contrastOf(page, `${slug} PC bilde ${i + 1}`)));
      await page.waitForTimeout(1200);
    }
    const worst = contrast.sort((a, b) => a.p10 / a.need - b.p10 / b.need)[0];
    notes.push(`${slug} (${kind}): ${running} bilder/s synlig, svakeste tekst «${worst?.text}» ${worst?.p10.toFixed(2)}:1 (krav ${worst?.need}:1)`);

    // Scrollet bort: ingen bilder.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1500);
    const away = await page.evaluate(countFrames, 1000);
    ok(away === 0, `${slug}: løkka går når toppen er utenfor skjermen (${away} bilder på 1 s)`);

    // Skjult fane: ingen bilder.
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
      Object.defineProperty(document, "visibilityState", { configurable: true, get: () => "hidden" });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await page.waitForTimeout(300);
    const hidden = await page.evaluate(countFrames, 1000);
    ok(hidden === 0, `${slug}: løkka går med skjult fane (${hidden} bilder på 1 s)`);
    ok(errors.length === 0, `${slug}: feil i konsollen på PC: ${errors.join(" | ")}`);
    await page.close();
  }
  await browser.close();
}

// ---------------------------------------------------------------------------- Pekereffekter (PC)
{
  const browser = await launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  for (const slug of slugs) {
    const page = await context.newPage();
    await page.goto(`${BASE}/demo/${slug}`, { waitUntil: "load" });
    const ready = await page.waitForSelector("html[data-fx-pointer]", { state: "attached", timeout: 15000 }).catch(() => null);
    ok(ready, `${slug}: pekereffektene startet ikke på PC`);
    if (!ready) {
      await page.close();
      continue;
    }

    // Magneten: trekkes mot pekeren, høyst 6 px, og glir tilbake og stopper når pekeren går.
    const magnet = page.locator('[data-fx="magnet"]').first();
    if (await magnet.count()) {
      await magnet.scrollIntoViewIfNeeded();
      const b = await magnet.boundingBox();
      await page.mouse.move(b.x + b.width + 60, b.y + b.height / 2 + 30);
      await page.mouse.move(b.x + b.width + 30, b.y + b.height / 2 + 20, { steps: 8 });
      await page.waitForTimeout(500);
      const pulled = await magnet.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
      const pulledY = await magnet.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42);
      ok(pulled > 0.5 && Math.hypot(pulled, pulledY) <= 6 * Math.SQRT2 + 0.01, `${slug}: magneten trekker ${pulled.toFixed(2)} px (skal være 0,5–6)`);
      await page.mouse.move(720, 20);
      await page.waitForTimeout(800);
      const back = await magnet.evaluate((el) => getComputedStyle(el).transform);
      ok(back === "none", `${slug}: magneten gikk ikke tilbake (${back})`);
      const still = await page.evaluate(countFrames, 600);
      ok(still === 0 || (await page.locator("[data-fx-backdrop]").count()) > 0, `${slug}: magneten står ikke stille (${still} bilder)`);
    } else ok(false, `${slug}: hovedknappen mangler data-fx="magnet"`);

    // Spotlight: lyset kommer der pekeren er.
    const card = page.locator('[data-fx="spotlight"]').first();
    if (await card.count()) {
      await card.scrollIntoViewIfNeeded();
      const b = await card.boundingBox();
      await page.mouse.move(b.x + b.width * 0.3, b.y + b.height * 0.4, { steps: 4 });
      await page.waitForTimeout(400);
      const spot = await card.evaluate((el) => [getComputedStyle(el, "::before").opacity, el.style.getPropertyValue("--fx-x")]);
      ok(spot[0] === "1" && spot[1].endsWith("px"), `${slug}: spotlight svarer ikke (opasitet ${spot[0]}, x ${spot[1] || "–"})`);
    }

    // Glansen: stryker over bildet ved hover.
    const glare = page.locator(".fx-glare").first();
    if (await glare.count()) {
      // Siden scroller mykt (scroll-behavior): hopp rett dit, ellers måles bildet midt i scrollingen.
      await glare.evaluate((el) => el.parentElement.scrollIntoView({ block: "center", behavior: "instant" }));
      await page.waitForTimeout(300);
      await page.mouse.move(5, 5);
      const b = await glare.boundingBox();
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 });
      await page.waitForTimeout(450);
      const pos = await glare.evaluate((el) => getComputedStyle(el).backgroundPosition);
      ok(pos === "100% 100%", `${slug}: glansen gikk ikke over bildet (${pos})`);
    }
    await page.close();
  }
  await browser.close();
}

// ---------------------------------------------------------------------------- Forhåndsvisningene
// Utstillingsvinduet, byggeren og galleriet viser eksemplene skalert: der skal ingen effekter være.
{
  const browser = await launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  for (const path of ["/", "/demoer", "/nettside-for/frisor"]) {
    const page = await context.newPage();
    await page.goto(`${BASE}${path}`, { waitUntil: "load" });
    await page.waitForTimeout(2500);
    const n = await page.locator("[data-fx], .fx-glare, [data-fx-backdrop], canvas.fx-canvas").count();
    ok(n === 0, `${path}: ${n} effektelementer i forhåndsvisningene`);
    await page.close();
  }
  await browser.close();
}

// ---------------------------------------------------------------------------- Mobil og redusert bevegelse
const quiet = [
  ["mobil", { ...devices["iPhone 13"] }],
  ["redusert bevegelse (PC)", { viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" }],
];
for (const [label, options] of quiet) {
  const browser = await launch();
  const context = await browser.newContext(options);
  for (const slug of slugs) {
    const page = await context.newPage();
    const scripts = [];
    page.on("response", async (r) => {
      if (r.request().resourceType() === "script") scripts.push(r.text().catch(() => ""));
    });
    await page.goto(`${BASE}/demo/${slug}`, { waitUntil: "load" });
    await page.waitForTimeout(2500); // lenger enn ventetiden i FxMount
    const bodies = await Promise.all(scripts);
    ok(!bodies.some((b) => b.includes(SHADER)), `${slug} (${label}): effektkode ble lastet`);
    ok((await page.locator("canvas.fx-canvas").count()) === 0, `${slug} (${label}): lerret finnes`);
    ok(!(await page.evaluate(() => document.documentElement.hasAttribute("data-fx-pointer"))), `${slug} (${label}): pekereffektene startet`);
    const glareShown = await page.evaluate(() => [...document.querySelectorAll(".fx-glare")].some((el) => getComputedStyle(el).display !== "none"));
    ok(!glareShown, `${slug} (${label}): glansen er synlig`);
    if (label === "mobil" && (await page.locator("[data-fx-backdrop]").count())) {
      const res = await contrastOf(page, `${slug} mobil (stille lag)`);
      const worst = res.sort((a, b) => a.p10 / a.need - b.p10 / b.need)[0];
      if (worst) notes.push(`${slug} mobil (stille lag): svakeste tekst «${worst.text}» ${worst.p10.toFixed(2)}:1 (krav ${worst.need}:1)`);
    }
    await page.close();
  }
  await browser.close();
}

// ---------------------------------------------------------------------------- Uten WebGL
{
  const browser = await chromium.launch({ args: ["--disable-webgl", "--disable-3d-apis"] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  for (const slug of slugs.slice(0, 3)) {
    const page = await context.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(`${BASE}/demo/${slug}`, { waitUntil: "load" });
    await page.waitForTimeout(3000);
    ok((await page.locator("canvas.fx-canvas").count()) === 0, `${slug} (uten WebGL): lerret finnes`);
    const still = await page.evaluate(() => {
      const el = document.querySelector(".fx-still");
      return el ? Number(getComputedStyle(el).opacity) : 1;
    });
    ok(still === 1, `${slug} (uten WebGL): det stille laget er ikke synlig (opasitet ${still})`);
    ok(errors.length === 0, `${slug} (uten WebGL): feil i konsollen: ${errors.join(" | ")}`);
    await page.close();
  }
  await browser.close();
}

if (sampler) await sampler.owner.close();
console.log(notes.join("\n"));
if (fails.length) {
  console.log(`\n${fails.length} feil:\n- ${fails.join("\n- ")}`);
  process.exit(1);
}
console.log(`\nAlt i orden (${slugs.length} eksempler).`);
