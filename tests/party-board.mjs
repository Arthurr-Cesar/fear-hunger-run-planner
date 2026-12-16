/* Browser checks for the Party section.
   Run: PLAYWRIGHT_MODULE=<path to playwright/index.mjs> node tests/party-board.mjs */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]), name = url === "/" ? "index.html" : url;
  fs.readFile(path.join(root, name), (err, data) => {
    res.writeHead(err ? 404 : 200, { "content-type": TYPES[path.extname(name)] || "application/octet-stream" });
    res.end(err ? "" : data);
  });
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const base = "http://127.0.0.1:" + server.address().port + "/";

const KEY = "fh-run-planner-v2";
const eq = (a, b) => assert.deepEqual(a, b);
const person = (id, name, state, ref) => ({ id, name, ref: ref || name.toLowerCase(), state });
const run = (party, game = "fh2", diff = "Fear & Hunger") => ({ id: "r1", game, start: "", diff, ending: "random", started: "2026-12-16", rules: [], items: [], keep: [], notes: "", phase: 0, log: [], party });
const partyFixture = run([
  person("p1", "Abella", "with"), person("p2", "Levi", "with"), person("p3", "Marcoh", "with"),
  person("p4", "Marina", "bop"), person("p5", "Olivia", "bop"),
  person("p6", "Henryk", "moonscorched"), person("p7", "Samarie", "moonscorched"),
  person("p8", "Tanaka", "dead"), person("p9", "Karin", "sacrificed")
]);
/* Opens the page with this run already saved. */
async function seedRun(page, active, lang = "en") {
  await page.addInitScript(([key, a, l]) => {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, JSON.stringify({ version: 2, game: a.game, g: {}, plan: {}, active: a, history: [] }));
    localStorage.setItem("fh-run-planner-lang", l);
  }, [KEY, active, lang]);
  await page.goto(base);
}
const savedParty = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)).active.party, KEY);

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test("fh2 bands: order, membership", async page => {
  await page.goto(base);
  const bands = await page.evaluate(p => partyBands("fh2", p), partyFixture.party);
  eq(bands.map(b => b.key), ["away", "moonscorched", "dead"]);
  eq(bands.map(b => b.people.map(x => x.name)), [["Marina", "Olivia"], ["Henryk", "Samarie"], ["Tanaka", "Karin"]]);
});
test("fh2 bands: old met state is kept, with-you and empty bands are left out", async page => {
  await page.goto(base);
  const met = await page.evaluate(() => partyBands("fh2", [{ id: "a", name: "X", ref: "x", state: "met" }, { id: "b", name: "Y", ref: "y", state: "with" }]));
  eq(met.map(b => [b.key, b.people.map(x => x.name)]), [["away", ["X"]]]);
  eq(await page.evaluate(() => partyBands("fh2", [{ id: "b", name: "Y", ref: "y", state: "with" }])), []);
});
test("fh1 bands: left behind, ritual circle, dead", async page => {
  await page.goto(base);
  const bands = await page.evaluate(() => partyBands("fh1", [
    { id: "1", name: "A", ref: "a", state: "left" }, { id: "2", name: "B", ref: "b", state: "sacrificed" },
    { id: "3", name: "C", ref: "c", state: "married" }, { id: "4", name: "D", ref: "d", state: "dead" }]));
  eq(bands.map(b => [b.title, b.people.map(x => x.name)]), [["Left behind", ["A"]], ["Ritual circle", ["B", "C"]], ["Dead", ["D"]]]);
});

/* ---- runner ---- */
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || "msedge" });
let failed = 0;
for (const [name, fn] of tests) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route(u => u.hostname !== "127.0.0.1", r => r.abort()); // keeps test visits out of Analytics
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  try { await fn(page); eq(errors, []); console.log("PASS " + name); }
  catch (e) { failed++; console.log("FAIL " + name + "\n  " + String(e.message).split("\n").slice(0, 12).join("\n  ")); }
  await ctx.close();
}
await browser.close();
server.close();
console.log((tests.length - failed) + "/" + tests.length + " passed");
process.exit(failed ? 1 : 0);
