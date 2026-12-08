// Sjekker at vakten foran forhåndsvisningene (src/proxy.ts) aldri sender noen videre til et annet nettsted.
//
//   npm run build
//   node scripts/redirect-check.mjs
//
// Skriptet starter selv `next start` mot det ferdige bygget med vakten slått på, og en liten
// etterligning av Upstash-databasen (bare i minnet, ingenting sendes ut). Så sender det knappen på
// bekreftelsessiden (POST /preview-access) med farlige verdier i «next», både uten og med tilgang,
// og åpner lenken med farlige stier (GET). Hver videresending skal bli på samme nettsted.
//
// Variantene er de åtte fra sikkerhetsrevisjonen (desember 2026), pluss noen flere av samme slag.

import http from "node:http";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";

const PORT = Number(process.env.PORT ?? 3210);
const BASE = `http://localhost:${PORT}`;
const TOKEN = "redirect-check-token";

// De åtte fra revisjonen. Nr. 1 slapp gjennom før rettelsen (SEC-01).
const audit = [
  ["/..//evil.example", "punkt-segmenter som blir //"],
  ["//evil.example", "to skråstreker"],
  ["/\\evil.example", "omvendt skråstrek"],
  ["/\t/evil.example", "tab"],
  ["https://evil.example", "full adresse"],
  ["/%2F%2Fevil.example", "kodede skråstreker"],
  ["/%2f/evil.example", "kodet skråstrek etter /"],
  ["/\r\n/evil.example", "CRLF"],
];
const extra = [
  ["/./..//evil.example", "flere punkt-segmenter"],
  ["/a/../..//evil.example", "punkt-segmenter dypere"],
  ["/%2e%2e//evil.example", "kodede punkter"],
  ["/.%2e//evil.example", "halvveis kodede punkter"],
  ["/en/../..//evil.example/x?y=1", "med spørring"],
  ["///evil.example", "tre skråstreker"],
  ["/\\/evil.example", "omvendt og vanlig skråstrek"],
  ["javascript:alert(1)", "javascript:"],
  ["", "tom"],
  ["/en?ok=1", "vanlig sti (skal beholdes)"],
];

// ---------------------------------------------------------------- Etterligning av databasen

const store = new Map();
const db = http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    res.setHeader("Content-Type", "application/json");
    if (req.headers.authorization !== `Bearer ${TOKEN}`) {
      res.statusCode = 401;
      return res.end(JSON.stringify({ error: "Unauthorized" }));
    }
    const [cmd, key] = JSON.parse(body || "[]");
    const C = String(cmd).toUpperCase();
    if (C === "GETDEL") {
      const value = store.get(key) ?? null;
      store.delete(key);
      return res.end(JSON.stringify({ result: value }));
    }
    if (C === "EXISTS") return res.end(JSON.stringify({ result: store.has(key) ? 1 : 0 }));
    res.statusCode = 400;
    res.end(JSON.stringify({ error: `ERR unknown command ${C}` }));
  });
});
await new Promise((resolve) => db.listen(0, "127.0.0.1", resolve));
const dbUrl = `http://127.0.0.1:${db.address().port}`;
const newLink = () => {
  const id = randomBytes(16).toString("hex");
  store.set(`preview-link:${id}`, new Date().toISOString());
  return id;
};

// ---------------------------------------------------------------- Serveren med vakten på

const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
  env: {
    ...process.env,
    PREVIEW_ACCESS_GATE: "on",
    KV_REST_API_URL: dbUrl,
    KV_REST_API_TOKEN: TOKEN,
    PREVIEW_ACCESS_SECRET: randomBytes(32).toString("hex"),
  },
  stdio: ["ignore", "pipe", "pipe"],
  detached: true,
});
let serverLog = "";
server.stdout.on("data", (d) => (serverLog += d));
server.stderr.on("data", (d) => (serverLog += d));
const stop = async () => {
  const exited = new Promise((resolve) => server.once("exit", resolve));
  try {
    process.kill(-server.pid, "SIGTERM");
  } catch {}
  await Promise.race([exited, new Promise((r) => setTimeout(r, 3000))]);
  db.close();
};

async function waitForServer() {
  for (let i = 0; i < 120; i++) {
    try {
      const res = await fetch(`${BASE}/`, { redirect: "manual" });
      if (res.status === 401) return;
      if (res.status === 200) throw new Error("Vakten er ikke på (siden svarte 200 uten tilgang).");
    } catch (error) {
      if (error.message.startsWith("Vakten")) throw error;
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Serveren svarte ikke på ${BASE}.\n${serverLog}`);
}

// ---------------------------------------------------------------- Testene

/** Er Location på samme nettsted? Gir sti eller grunn. */
function judge(location) {
  if (!location) return { ok: false, where: "(ingen Location)" };
  const resolved = new URL(location, BASE);
  const ok = resolved.origin === BASE && !resolved.pathname.startsWith("//");
  return { ok, where: ok ? resolved.pathname + resolved.search : resolved.href };
}

const post = (fields, cookie) =>
  fetch(`${BASE}/preview-access`, {
    method: "POST",
    body: new URLSearchParams(fields),
    headers: cookie ? { Cookie: cookie } : {},
    redirect: "manual",
  });

let failures = 0;
const rows = [];

try {
  await waitForServer();

  // Én gyldig tilgang til testene «med tilgang».
  const first = await post({ access: newLink(), next: "/" });
  const cookie = first.headers.get("set-cookie")?.split(";")[0];
  if (first.status !== 303 || !cookie) throw new Error(`Fikk ikke tilgang: ${first.status}`);

  for (const [label, list] of [
    ["revisjonen", audit],
    ["flere", extra],
  ]) {
    for (const [next, what] of list) {
      const without = await post({ access: newLink(), next });
      const withAccess = await post({ access: "", next }, cookie);
      const a = judge(without.headers.get("location"));
      const b = judge(withAccess.headers.get("location"));
      const ok = without.status === 303 && withAccess.status === 303 && a.ok && b.ok;
      if (!ok) failures++;
      rows.push({ label, next, what, ok, a: `${without.status} ${a.where}`, b: `${withAccess.status} ${b.where}` });
    }
  }

  // GET: lenken åpnes med en farlig sti. Bekreftelsessiden skal bare ha en trygg sti i skjemaet.
  for (const path of ["/..//evil.example", "//evil.example", "/%2F%2Fevil.example", "/\\evil.example"]) {
    const res = await fetch(`${BASE}${path}?access=${newLink()}`, { redirect: "manual" });
    const html = res.status === 200 ? await res.text() : "";
    const hidden = html.match(/name="next" value="([^"]*)"/)?.[1]?.replace(/&amp;/g, "&");
    const location = res.headers.get("location");
    // Ingen videresending og ikke noe skjema (f.eks. 404) er også trygt.
    const result =
      hidden !== undefined ? judge(hidden) : location ? judge(location) : { ok: true, where: "(ingen videresending)" };
    if (!result.ok) failures++;
    rows.push({ label: "GET", next: path, what: "lenken åpnes", ok: result.ok, a: `${res.status} ${result.where}`, b: "" });
  }
} catch (error) {
  console.error(error.message);
  failures++;
} finally {
  await stop();
}

const show = (s) => JSON.stringify(s).slice(1, -1);
console.log("Vakten på /preview-access: hvor havner man med en farlig «next»?\n");
console.log("ok  gruppe      verdi i «next»                   uten tilgang → / med tilgang →");
for (const r of rows) {
  console.log(
    `${r.ok ? "✓ " : "✗ "}  ${r.label.padEnd(10)}  ${show(r.next).padEnd(32)} ${r.a.padEnd(28)} ${r.b}${r.ok ? "" : `   (${r.what})`}`,
  );
}
console.log(failures ? `\n${failures} sendte noen til et annet nettsted.` : "\nAlle ble på samme nettsted.");
process.exit(failures ? 1 : 0);
