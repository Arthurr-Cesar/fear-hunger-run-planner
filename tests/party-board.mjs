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

const titles = page => page.locator("#party .pband h3").allTextContents();
const tile = (page, id) => page.locator('#party .ptile[data-tile="' + id + '"]');
const panel = page => page.locator("#party .fatepanel");

test("slots keep 3 cards and bands come in order with counts", async page => {
  await seedRun(page, partyFixture);
  eq(await page.locator("#party .slots .person").count(), 3);
  eq(await titles(page), ["Alive, not with you (2)", "Moonscorched (2)", "Dead (2)"]);
  eq(await page.locator("#party").getByText("Nobody.").count(), 0);
  eq(await page.locator("#party .ptile .pwhere").allTextContents(), ["Left at PRHVL Bop", "Left at PRHVL Bop", "Died", "Sacrificed"]);
});
test("no bands when nobody is outside the party", async page => {
  await seedRun(page, run(partyFixture.party.slice(0, 3)));
  eq(await page.locator("#party .slots .person").count(), 3);
  eq(await titles(page), []);
});
test("a tile opens its panel and a second click closes it", async page => {
  await seedRun(page, partyFixture);
  await tile(page, "p4").click();
  eq(await panel(page).locator("h4").allTextContents(), ["Marina"]);
  eq(await tile(page, "p4").getAttribute("aria-expanded"), "true");
  await tile(page, "p4").click();
  eq(await panel(page).count(), 0);
});
test("choosing a fate moves the person, closes the panel and saves the same state name", async page => {
  await seedRun(page, partyFixture);
  await tile(page, "p4").click();
  await panel(page).getByRole("button", { name: "Moonscorched", exact: true }).click();
  eq(await panel(page).count(), 0);
  eq(await titles(page), ["Alive, not with you (1)", "Moonscorched (3)", "Dead (2)"]);
  eq((await savedParty(page)).find(p => p.id === "p4").state, "moonscorched");
});
test("opening and closing a tile does not change the saved party", async page => {
  await seedRun(page, partyFixture);
  await tile(page, "p8").click();
  await tile(page, "p8").click();
  eq((await savedParty(page)).map(p => [p.id, p.name, p.ref, p.state]), partyFixture.party.map(p => [p.id, p.name, p.ref, p.state]));
});
test("two Ghouls open one at a time", async page => {
  await seedRun(page, run([person("g1", "Ghoul", "train", "ghoul"), person("g2", "Ghoul 2", "train", "ghoul")]));
  await tile(page, "g2").click();
  eq(await panel(page).count(), 1);
  eq(await panel(page).locator("input.allyname").inputValue(), "Ghoul 2");
  eq(await tile(page, "g1").getAttribute("aria-expanded"), "false");
  eq(await page.locator("#party .ptile .tname").allTextContents(), ["Ghoul", "Ghoul 2"]);
});
test("a full party refuses With you and keeps the panel open", async page => {
  await seedRun(page, partyFixture);
  await tile(page, "p4").click();
  await panel(page).getByRole("button", { name: "With you", exact: true }).click();
  eq(await page.locator("#toast").textContent(), "Your party is full. Leave someone behind first.");
  eq(await panel(page).count(), 1);
  eq((await savedParty(page)).find(p => p.id === "p4").state, "bop");
});
test("Clear removes the person and closes the panel", async page => {
  await seedRun(page, partyFixture);
  await tile(page, "p4").click();
  await panel(page).getByRole("button", { name: "Clear Marina" }).click();
  eq(await panel(page).count(), 0);
  eq(await titles(page), ["Alive, not with you (1)", "Moonscorched (2)", "Dead (2)"]);
});
test("a closed tile shows that its person has a rule conflict", async page => {
  const active = run([person("p4", "Marina", "bop")]);
  active.rules = [{ id: "q1", kind: "rule", ref: "solo", text: "No companions" }];
  await seedRun(page, active);
  eq(await tile(page, "p4").locator(".pflag").count(), 1);
  await tile(page, "p4").click();
  assert.ok(await panel(page).locator(".warn").count() > 0);
});
test("Fear & Hunger 1 has its own bands", async page => {
  await seedRun(page, run([person("a", "Cahara", "left"), person("b", "The Girl", "sacrificed", "girl"), person("c", "D'arce", "married", "darce"), person("d", "Enki", "dead")], "fh1"));
  eq(await titles(page), ["Left behind (1)", "Ritual circle (2)", "Dead (1)"]);
});
test("Portuguese titles", async page => {
  await seedRun(page, partyFixture, "pt");
  eq(await titles(page), ["Vivos, fora do grupo (2)", "Moonscorched (2)", "Mortos (2)"]);
});
test("fits a 390px phone, panel open", async page => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seedRun(page, partyFixture);
  await tile(page, "p4").click();
  eq(await page.evaluate(() => document.documentElement.scrollWidth), 390);
});

test("renaming a Ghoul in the panel updates its tile at once", async page => {
  await seedRun(page, run([person("g1", "Ghoul", "train", "ghoul"), person("g2", "Ghoul 2", "train", "ghoul")]));
  await tile(page, "g2").click();
  await panel(page).locator("input.allyname").fill("Zed");
  eq(await tile(page, "g2").locator(".tname").textContent(), "Zed");
  eq((await savedParty(page)).find(p => p.id === "g2").name, "Zed");
  eq(await panel(page).count(), 1);
});
test("changing someone else keeps the open panel", async page => {
  await seedRun(page, partyFixture);
  await tile(page, "p4").click();
  await page.locator("#party .slots .person").first().getByRole("button", { name: "Died", exact: true }).click();
  eq((await savedParty(page)).find(p => p.id === "p1").state, "dead");
  eq(await panel(page).locator("h4").allTextContents(), ["Marina"]);
});

/* ---- Day 3 Night: every contestant moonscorches ---- */
const night3Run = phase => {
  const a = run([
    person("p1", "Abella", "with"), person("p2", "Levi", "train"), person("p3", "Marina", "bop"), person("p4", "Karin", "met"),
    person("p5", "Tanaka", "dead"), person("p6", "Daan", "sacrificed"), person("p7", "Henryk", "moonscorched"),
    person("g1", "Ghoul", "with", "ghoul"), person("x1", "Pav", "train", "pav"), person("a1", "August", "met", "august")
  ]);
  a.phase = phase;
  return a;
};
const stateOf = async (page, id) => (await savedParty(page)).find(p => p.id === id).state;

test("sleeping into Day 3 Night moonscorches every living contestant, kills Pav and August, leaves the dead and summons", async page => {
  await seedRun(page, night3Run(7));
  await page.locator("#sleepBtn").click();
  const saved = await savedParty(page);
  eq(saved.map(p => [p.id, p.state]), [["p1", "moonscorched"], ["p2", "moonscorched"], ["p3", "moonscorched"], ["p4", "moonscorched"],
    ["p5", "dead"], ["p6", "sacrificed"], ["p7", "moonscorched"], ["g1", "with"], ["x1", "dead"], ["a1", "dead"]]);
  eq(await titles(page), ["Moonscorched (5)", "Dead (4)"]);
});
test("jumping the clock to Day 3 Night by hand does the same", async page => {
  await seedRun(page, night3Run(1));
  await page.locator('button.phase[aria-label="Day 3 Night"]').click();
  eq(await stateOf(page, "p1"), "moonscorched");
  eq(await stateOf(page, "p5"), "dead");
});
test("earlier phases and going back leave the party alone", async page => {
  await seedRun(page, night3Run(1));
  await page.locator("#sleepBtn").click();
  eq(await stateOf(page, "p1"), "with");
  await page.locator('button.phase[aria-label="Day 3 Night"]').click();
  await page.locator('button.phase[aria-label="Day 2 Night"]').click();
  eq(await stateOf(page, "p1"), "moonscorched");
});
test("the journal records who turned moonscorched", async page => {
  await seedRun(page, night3Run(7));
  await page.locator("#sleepBtn").click();
  const log = await page.evaluate(k => JSON.parse(localStorage.getItem(k)).active.log, KEY);
  eq(log.filter(e => e.k === "fate").map(e => [e.n, e.s]), [["Abella", "moonscorched"], ["Levi", "moonscorched"], ["Marina", "moonscorched"], ["Karin", "moonscorched"], ["Pav", "dead"], ["August", "dead"]]);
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
