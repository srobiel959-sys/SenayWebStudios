// Personvernsjekk i nettleseren: hva lagrer siden, og hvor sender den forespørsler?
//
//   npm run build && npx next start -p 3200
//   node scripts/privacy-check.mjs [http://localhost:3200]
//
// En ny nettleserprofil (ingen informasjonskapsler eller lagring fra før) besøker sidene, scroller,
// bruker byggeren, chatten og kontaktskjemaet med oppdiktede data. Forventet (se personvernsiden):
//   - 0 informasjonskapsler, tom localStorage, ingen IndexedDB, CacheStorage eller service worker;
//   - sessionStorage er tom til byggeren er brukt, og har da bare «frontdor:skisse»;
//   - alle forespørsler går til egen server (ingen tredjeparter, ingen analyse);
//   - chatten sender ingenting (svarene kommer fra kunnskapsbasen i nettleseren);
//   - kontaktskjemaet uten Formspree-ID åpner e-postprogrammet (mailto) og sender ingenting selv.
// Playwright brukes globalt, som i demo-shots.mjs.

import { createRequire } from "node:module";
import { execSync } from "node:child_process";

const { chromium } = createRequire(execSync("npm root -g").toString().trim() + "/")("playwright");
const BASE = (process.argv[2] ?? process.env.BASE ?? "http://localhost:3200").replace(/\/$/, "");
const ORIGIN = new URL(BASE).origin;
const ALLOWED_SESSION_KEYS = ["frontdor:skisse"];
const SECRET_TEXT = "privacy-check-9f3a"; // står i alt vi skriver, så vi ser om det sendes noe sted

const pages = [
  "/", "/en", "/priser", "/tjenester", "/om", "/kontakt", "/personvern", "/demoer", "/en/demos",
  "/en/pricing", "/en/contact", "/en/privacy", "/demo/frisor", "/demo/restaurant", "/nettside-for/frisor", "/finnes-ikke",
];

const problems = [];
const requests = [];
const consoleErrors = [];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
page.on("request", (r) => requests.push({ url: r.url(), method: r.method(), body: r.postData() ?? "" }));
page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text().slice(0, 160)));
page.on("pageerror", (e) => consoleErrors.push(`pageerror: ${e.message.slice(0, 160)}`));

async function storage() {
  return page.evaluate(async () => ({
    local: Object.keys(localStorage),
    session: Object.keys(sessionStorage),
    idb: indexedDB.databases ? (await indexedDB.databases()).map((d) => d.name) : [],
    caches: "caches" in window ? await caches.keys() : [],
    workers: navigator.serviceWorker ? (await navigator.serviceWorker.getRegistrations()).length : 0,
  }));
}

async function expectStorage(label, sessionKeys) {
  const cookies = await ctx.cookies();
  const s = await storage();
  const line = `cookies ${cookies.length}, localStorage [${s.local}], sessionStorage [${s.session}], IndexedDB [${s.idb}], CacheStorage [${s.caches}], service workers ${s.workers}`;
  console.log(`${label}: ${line}`);
  if (cookies.length) problems.push(`${label}: informasjonskapsler ${cookies.map((c) => c.name).join(", ")}`);
  if (s.local.length) problems.push(`${label}: localStorage ${s.local.join(", ")}`);
  if (s.idb.length || s.caches.length || s.workers) problems.push(`${label}: IndexedDB, CacheStorage eller service worker`);
  const unexpected = s.session.filter((k) => !sessionKeys.includes(k));
  if (unexpected.length) problems.push(`${label}: uventet i sessionStorage: ${unexpected.join(", ")}`);
  return s;
}

const step = async (label, fn) => {
  try {
    await fn();
  } catch (error) {
    problems.push(`${label}: ${error.message.split("\n")[0]}`);
  }
};

// 1. Bla gjennom sidene uten å gjøre noe.
for (const path of pages) {
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.mouse.wheel(0, 5000);
  await page.waitForTimeout(300);
}
await expectStorage("Etter 16 sider", []);

// 2. Byggeren på forsiden.
await step("Byggeren", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const form = page.locator("form").filter({ has: page.locator("input") }).first();
  await form.locator("input").first().fill(`Testfirma ${SECRET_TEXT}`);
  await form.locator("button[type=submit]").click();
  await page.waitForTimeout(2000);
  const s = await expectStorage("Etter byggeren", ALLOWED_SESSION_KEYS);
  if (!s.session.includes("frontdor:skisse")) problems.push("Byggeren: «frontdor:skisse» ble ikke lagret (er byggeren endret?)");
});

// 3. Chatten: åpne og spør. Ingen forespørsel skal ha med teksten, og ingen skal gå ut.
await step("Chatten", async () => {
  const before = requests.length;
  await page.getByRole("button", { name: /Åpne chat/ }).click();
  const box = page.locator("textarea").last();
  await box.fill(`Hva koster det? ${SECRET_TEXT} test@example.invalid`);
  await box.press("Enter");
  await page.waitForTimeout(1500);
  const sent = requests.slice(before);
  const posts = sent.filter((r) => r.method !== "GET");
  console.log(`Chatten: ${sent.length} forespørsler (${posts.length} som ikke er GET), alle til egen server: ${sent.every((r) => r.url.startsWith(ORIGIN))}`);
  if (posts.length) problems.push(`Chatten sendte ${posts.map((r) => `${r.method} ${r.url}`).join(", ")}`);
});

// 4. Kontaktskjemaet: uten Formspree-ID skal det åpne e-postprogrammet og ikke sende noe selv.
await step("Kontaktskjemaet", async () => {
  await page.goto(BASE + "/kontakt", { waitUntil: "networkidle" });
  const prefilled = await page.locator("#bedrift").inputValue();
  console.log(`Kontaktskjemaet: bedriftsnavnet er fylt ut fra skissen: ${prefilled.includes(SECRET_TEXT)}`);
  // Stopp mailto-navigasjonen, så nettleseren ikke prøver å åpne et e-postprogram.
  await page.evaluate(() => {
    window.__mailto = null;
    const original = Object.getOwnPropertyDescriptor(Location.prototype, "href");
    Object.defineProperty(window.location, "href", { set: (v) => (window.__mailto = String(v)), get: () => original.get.call(window.location), configurable: true });
  }).catch(() => {});
  const before = requests.length;
  await page.fill("#kontakt", "test@example.invalid");
  await page.fill("#melding", `Hei ${SECRET_TEXT}`);
  await page.locator("form button[type=submit]").last().click();
  await page.waitForTimeout(1500);
  const sent = requests.slice(before).filter((r) => !r.url.startsWith("mailto:"));
  const status = (await page.locator("[role=status]").first().innerText().catch(() => "")).trim();
  console.log(`Kontaktskjemaet: ${sent.length} forespørsler etter Send, status: «${status}»`);
  const leaked = sent.filter((r) => r.url.includes(SECRET_TEXT) || r.body.includes(SECRET_TEXT));
  if (leaked.length) problems.push(`Kontaktskjemaet sendte teksten: ${leaked.map((r) => r.url).join(", ")}`);
});

await expectStorage("Til slutt", ALLOWED_SESSION_KEYS);
await browser.close();

// 5. Alle forespørsler: bare egen server (data: og blob: er i nettleseren).
const hosts = {};
for (const r of requests) {
  if (r.url.startsWith("data:") || r.url.startsWith("blob:") || r.url.startsWith("mailto:")) continue;
  const origin = new URL(r.url).origin;
  hosts[origin] = (hosts[origin] ?? 0) + 1;
  if (origin !== ORIGIN) problems.push(`Forespørsel til tredjepart: ${r.method} ${r.url}`);
  if (r.url.includes(SECRET_TEXT) || r.body.includes(SECRET_TEXT)) problems.push(`Teksten vi skrev, ble sendt: ${r.method} ${r.url}`);
}
console.log(`Forespørsler: ${requests.length}, til ${Object.entries(hosts).map(([h, n]) => `${h} (${n})`).join(", ")}`);
if (consoleErrors.length) console.log(`Feil i konsollen (én 404 er /finnes-ikke med vilje): ${consoleErrors.slice(0, 5).join(" | ")}`);

console.log(problems.length ? `\n${problems.length} avvik:\n - ${[...new Set(problems)].join("\n - ")}` : "\nAlt i orden: ingen informasjonskapsler, ingen tredjeparter, bare «frontdor:skisse» etter byggeren.");
process.exit(problems.length ? 1 : 0);
