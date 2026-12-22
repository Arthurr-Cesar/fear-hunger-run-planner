/* Browser checks for the Run Death counter, quick causes, undo and Ironman flow.
   Run: PLAYWRIGHT_MODULE=<path to playwright/index.mjs> node tests/deaths.mjs */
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
const mkRun = (rules = [], game = "fh1") => ({
  id: "r1", game, start: game === "fh1" ? "Cahara (Mercenary)" : "Levi (Ex-soldier)",
  diff: "Fear & Hunger", ending: "random", started: "2026-12-22",
  rules, items: [], keep: [], notes: "", phase: 0,
  log: [{ id: "l0", at: "2026-12-22 18:00", ph: -1, k: "start", n: game === "fh1" ? "Cahara" : "Levi", r: game === "fh1" ? "cahara" : "levi", s: "", t: "", x: "" }],
  party: []
});
const ironmanRule = () => ({ id: "im1", kind: "rule", ref: "ironman", text: "Ironman", detail: "No reloading after a death. The run ends where it ends.", broken: false, brokenAt: "", brokenBy: "", brokenReason: "", brokenDeathId: "" });

async function seedRun(page, active, lang = "en", query = "") {
  await page.addInitScript(([key, a, l]) => {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, JSON.stringify({ version: 2, game: a.game, g: {}, plan: {}, active: a, history: [] }));
    localStorage.setItem("fh-run-planner-lang", l);
  }, [KEY, active, lang]);
  await page.goto(base + query);
}
const getSaved = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test("clicking + Death / reset opens panel with quick chips including Reset, logs and updates count & journal", async page => {
  await seedRun(page, mkRun());
  eq(await page.locator("#deathsPill").count(), 0);
  eq(await page.locator("#undoDeathBtn").count(), 0);
  await page.locator("#deathBtn").click();
  eq(await page.locator(".deathbox").count(), 1);
  assert.ok(await page.locator(".deathchip").count() >= 6);
  eq(await page.locator(".deathchip", { hasText: "Reset" }).count(), 1);
  await page.locator(".deathchip", { hasText: "Coin flip" }).click();
  eq(await page.locator('[data-note="death-cause"]').inputValue(), "Coin flip");
  await page.locator("#confirmDeathBtn").click();
  eq(await page.locator(".deathbox").count(), 0);
  eq(await page.locator("#deathsPill").textContent(), "Deaths / resets1");
  eq(await page.locator("#deathBtn").textContent(), "+ Death / reset (1)");
  eq(await page.locator("#undoDeathBtn").count(), 1);
  eq(await page.locator("#journal .jentry.k-death .jtext").textContent(), "Death / reset: Coin flip");
});

test("logging a Reset chip and a blank death / reset, and undoing reverts count and journal", async page => {
  await seedRun(page, mkRun());
  await page.locator("#deathBtn").click();
  await page.locator(".deathchip", { hasText: "Reset" }).click();
  await page.locator("#confirmDeathBtn").click();
  eq(await page.locator("#deathsPill").textContent(), "Deaths / resets1");
  eq(await page.locator("#journal .jentry.k-death .jtext").textContent(), "Death / reset: Reset");
  await page.locator("#deathBtn").click();
  await page.locator("#confirmDeathBtn").click();
  eq(await page.locator("#deathsPill").textContent(), "Deaths / resets2");
  eq(await page.locator("#journal .jentry.k-death .jtext").first().textContent(), "Death / reset");
  await page.locator("#undoDeathBtn").click();
  await page.locator("#undoDeathBtn").click();
  eq(await page.locator("#deathsPill").count(), 0);
  eq(await page.locator("#undoDeathBtn").count(), 0);
  eq(await page.locator("#journal .jentry.k-death").count(), 0);
});

test("Ironman: logging a death breaks Ironman, asks Run lost?, and Undo restores Ironman", async page => {
  await seedRun(page, mkRun([ironmanRule()]));
  await page.locator("#deathBtn").click();
  assert.ok(await page.locator(".deathwarn").count() === 1);
  await page.locator(".deathchip", { hasText: "Trap" }).click();
  await page.locator("#confirmDeathBtn").click();
  // Ironman prompt appears
  eq(await page.locator(".deathbox.ironman-prompt").count(), 1);
  eq(await page.locator(".deathprompt-q").textContent(), "Ironman broken. Run lost?");
  // Ironman rule is marked broken with reason
  let saved = await getSaved(page);
  eq(saved.active.rules[0].broken, true);
  eq(saved.active.rules[0].brokenReason, "Trap");
  // Undo death restores Ironman!
  await page.locator("#imUndoBtn").click();
  eq(await page.locator(".deathbox.ironman-prompt").count(), 0);
  saved = await getSaved(page);
  eq(saved.active.rules[0].broken, false);
  eq(saved.active.rules[0].brokenReason, "");
  eq(saved.active.log.filter(e => e.k === "death").length, 0);
  eq(saved.active.log.filter(e => e.k === "broken").length, 0);
});

test("Ironman: Yes, end run (Death) saves run to history with deaths count and reason", async page => {
  await seedRun(page, mkRun([ironmanRule()]));
  await page.locator("#deathBtn").click();
  await page.locator('[data-note="death-cause"]').fill("Crow Mauler");
  await page.locator("#confirmDeathBtn").click();
  await page.locator("#imEndBtn").click();
  const saved = await getSaved(page);
  eq(saved.active, null);
  eq(saved.history.length, 1);
  eq(saved.history[0].outcome, "death");
  eq(saved.history[0].deaths, 1);
  eq(saved.history[0].rules[0].broken, true);
  eq(saved.history[0].rules[0].brokenReason, "Crow Mauler");
});

test("Ironman: No, keep playing keeps Ironman broken and allows later Undo from button", async page => {
  await seedRun(page, mkRun([ironmanRule()]));
  await page.locator("#deathBtn").click();
  await page.locator("#confirmDeathBtn").click();
  // Add reason on the Run lost? prompt
  await page.locator('[data-note="im-reason"]').fill("Guard cleaver");
  await page.locator("#imKeepBtn").click();
  eq(await page.locator(".deathbox").count(), 0);
  let saved = await getSaved(page);
  eq(saved.active.rules[0].broken, true);
  eq(saved.active.rules[0].brokenReason, "Guard cleaver");
  // Later undo via Undo death button still restores Ironman
  await page.locator("#undoDeathBtn").click();
  saved = await getSaved(page);
  eq(saved.active.rules[0].broken, false);
  eq(saved.active.log.filter(e => e.k === "death").length, 0);
});

test("Portuguese UI labels and chips", async page => {
  await seedRun(page, mkRun([ironmanRule()]), "pt");
  eq(await page.locator("#deathBtn").textContent(), "+ Morte / reset");
  await page.locator("#deathBtn").click();
  assert.ok((await page.locator(".deathwarn").textContent()).includes("Ironman ativo"));
  await page.locator(".deathchip", { hasText: "Armadilha" }).click();
  await page.locator("#confirmDeathBtn").click();
  eq(await page.locator(".deathprompt-q").textContent(), "Ironman quebrado. Run perdida?");
  eq(await page.locator("#imEndBtn").textContent(), "Sim, encerrar run (Morte)");
  eq(await page.locator("#imKeepBtn").textContent(), "Não, continuar jogando");
  eq(await page.locator("#imUndoBtn").textContent(), "Desfazer morte / reset");
});

test("Mini standalone view (?mini=1) supports death / reset logging and undo", async page => {
  await seedRun(page, mkRun(), "en", "?mini=1");
  eq(await page.locator(".mini-deathcount").textContent(), "Deaths / resets: 0");
  await page.locator("#miniDeathBtn").click();
  await page.locator(".deathchip", { hasText: "Ambush" }).click();
  await page.locator("#miniConfirmDeathBtn").click();
  eq(await page.locator(".mini-deathcount").textContent(), "Deaths / resets: 1");
  await page.locator("#miniUndoDeathBtn").click();
  eq(await page.locator(".mini-deathcount").textContent(), "Deaths / resets: 0");
});

test("fits 390px phone with death panel open", async page => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seedRun(page, mkRun([ironmanRule()]));
  await page.locator("#deathBtn").click();
  eq(await page.evaluate(() => document.documentElement.scrollWidth), 390);
});

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || "msedge" });
let failed = 0;
try {
  for (const [name, fn] of tests) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await context.route(u => u.hostname !== "127.0.0.1", r => r.abort());
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    try {
      await fn(page);
      eq(errors, []);
      console.log("PASS", name);
    } catch (err) {
      failed++;
      console.error("FAIL", name, "\n", err);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
console.log((tests.length - failed) + "/" + tests.length + " passed");
if (failed) process.exit(1);
