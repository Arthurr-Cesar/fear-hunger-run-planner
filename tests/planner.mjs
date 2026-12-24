/* Browser checks for the planning page: rolls, house rules, goals, conflicts, tracker, history and keyboard focus.
   Run: PLAYWRIGHT_MODULE=<path to playwright/index.mjs> node tests/planner.mjs */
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
const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const open = async (page, state, lang = "en") => {
  await page.addInitScript(([k, s, l]) => {
    if (s && !localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(s));
    localStorage.setItem("fh-run-planner-lang", l);
  }, [KEY, state, lang]);
  await page.goto(base);
};

for (const gm of ["fh1", "fh2"]) test("rolls never conflict, and every new rule and goal can come up: " + gm, async page => {
  await open(page);
  const res = await page.evaluate(gm => {
    const bad = [], seen = new Set();
    render = () => {}; save = () => {}; syncLatest = () => {}; // the draw alone, without redrawing the page
    S.game = gm;
    const targets = DATA[gm].diffs.flatMap(d => ["random", ...openEndings(gm, d.id)].map(e => [d.id, e]));
    for (let i = 0; i < targets.length * 40; i++) {
      const [diff, ending] = targets[i % targets.length];
      S.g[gm] = { ...S.g[gm], avoidRecent: false, rollDiff: false, diff, nChall: String(Math.floor(i / targets.length) % 6), intensity: ["light", "standard", "heavy"][Math.floor(i / targets.length) % 3], ending, autoEnding: false };
      doRoll();
      planConflicts().forEach(c => bad.push(S.g[gm].start + " " + S.g[gm].diff + ": " + c.text));
      S.plan[gm].rules.concat(S.plan[gm].items).forEach(x => seen.add(x.ref));
    }
    const want = gm === "fh1" ? ["nofasttravel", "nocoins", "noarmor", "noaccess", "oneweapon", "norun", "vegetarian", "sober", "onegod", "loyal", "onehand", "nothrow", "penance", "maxaff"]
      : ["nofasttravel", "nomagic", "ownsoul", "notrade", "nocoins", "noarmor", "noaccess", "oneweapon", "norun", "vegetarian", "sober", "onegod", "loyal", "onehand", "nopocketcat", "souls5", "maxaff"];
    if (seen.has("pacifist")) bad.push("retired rule rolled");
    return { bad: [...new Set(bad)], missing: want.filter(x => !seen.has(x)) };
  }, gm);
  eq(res, { bad: [], missing: [] });
});

test("new conflicts: accessories, armor, rituals and magic", async page => {
  await open(page);
  const n = await page.evaluate(() => {
    const cf = (gm, st, rules, items, diff = "fh", ending = "random") => collectConflicts(gm, st, rules.map(r => ({ id: "r" + r, kind: "rule", ref: r, text: r })), items.map(([kind, ref], i) => ({ id: "i" + i, kind, ref, text: ref })), [], [], true, { diff, ending }).length;
    const o = r => ["objective", r];
    return [
      cf("fh1", "cahara", ["noaccess"], [["recruit", "nashrah"]]), cf("fh1", "enki", ["noaccess"], [], "hard", "S"), cf("fh1", "cahara", ["noaccess"], [], "hard", "S"),
      cf("fh1", "cahara", ["noarmor"], [o("penance")]),
      cf("fh1", "cahara", [], [o("penance"), o("sac_undead")]), cf("fh1", "cahara", [], [o("marry_darce"), o("penance")]), cf("fh1", "cahara", [], [o("penance"), o("miasma")]),
      cf("fh1", "cahara", ["nomagic", "nofasttravel"], []), cf("fh2", "levi", ["nomagic", "ownsoul"], []), cf("fh2", "levi", ["nomagic", "nofasttravel"], []),
      cf("fh2", "marina", ["nomagic", "skiphist"], []), cf("fh2", "levi", ["nomagic", "skiphist"], []), cf("fh2", "levi", ["nomagic"], [["recruit", "ghoul"]]), cf("fh2", "levi", ["pacifist"], [o("souls5")])
    ];
  });
  eq(n, [1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1]);
});

test("Portuguese covers the new texts and the conflict label keeps its space", async page => {
  await open(page, null, "pt");
  const left = await page.evaluate(() => {
    const out = [], chk = s => { if (s && tr(s) === s) out.push(s); };
    ["fh1", "fh2"].forEach(g => { DATA[g].challenges.forEach(c => { if (c.name !== "Ironman") chk(c.name); chk(c.rule); }); objectivesFor(g).forEach(o => { chk(o.title); chk(objectiveDetail(g, o)); }); });
    OBJ_GROUPS.forEach(([t]) => t !== "Marriage" && chk(t)); Object.values(INTENSITY_HINT).forEach(chk);
    ruleLevelConflicts("fh2", ["nomagic", "skiphist", "ownsoul", "onegod", "solo", "loyal", "notrade", "nopocketcat", "onehand", "nogrinder"], "osaa", "fh").concat(ruleLevelConflicts("fh1", ["nomagic", "nofasttravel"], "cahara", "fh")).forEach(c => { chk(c.short); chk(c.text); chk(c.fix.label); });
    return out;
  });
  eq(left, []);
  await page.locator('[data-boss="gull"]').click();
  assert.match(await page.locator(".warnmsg").first().textContent(), /Conflito\. \S/);
});

test("a rule the target ending cannot live with is locked and says why", async page => {
  await open(page);
  const box = id => page.locator("#rules .chall").filter({ hasText: id }).first().locator("input");
  const setup = (game, start, diff, ending) => page.evaluate(([gm, start, diff, ending]) => { S.game = gm; S.plan[gm].rules = []; upd(g => ({ ...g, start, diff, ending, autoEnding: false })); }, [game, start, diff, ending]);
  await setup("fh1", "enki", "hard", "S");
  eq(await box("No accessories").isDisabled(), true);
  eq(await box("No magic").isDisabled(), true);
  eq(await page.locator("#rules").getByText("Pacifist-ish").count(), 0);
  assert.match(await page.locator(".chall.locked").filter({ hasText: "No accessories" }).textContent(), /Ending S is impossible with this rule: the route ends with the Soul Anchor equipped/);
  await setup("fh1", "enki", "hard", "random");
  eq(await box("No accessories").isDisabled(), true);
  await setup("fh1", "cahara", "hard", "S");
  eq(await box("No accessories").isDisabled(), false);
  await setup("fh2", "levi", "fh", "B");
  eq(await box("No sleep").isDisabled(), true);
  await setup("fh2", "levi", "fh", "A");
  eq(await page.locator(".chall.locked").count(), 0);
  // ticked before the target changes: the dialog appears and rerolling takes the rule out
  await setup("fh1", "enki", "hard", "D");
  await box("No accessories").check();
  await page.locator('#setup .seg button[data-value="S"]').click();
  await page.locator("dialog[open]").getByRole("button", { name: /Reroll/ }).click();
  eq(await page.evaluate(() => [planHasRule("noaccess"), planConflicts().length]), [false, 0]);
  // same for a rule kept while the target is Random: shuffling never brings Ending S in
  const bad = await page.evaluate(() => { let n = 0; S.g.fh1 = { ...S.g.fh1, ending: "random" }; for (let i = 0; i < 60; i++) { S.plan.fh1 = randomizePlanItems("fh1", { ...S.plan.fh1, items: [], rules: [{ id: "x", kind: "rule", ref: "noaccess", text: "No accessories" }] }, "enki"); n += planConflicts().length + S.plan.fh1.items.filter(isRoute).length; } return n; });
  eq(bad, 0);
});

test("a plan and a run that already have Pacifist-ish keep it, and it can be taken off", async page => {
  const rule = { id: "p", kind: "rule", ref: "pacifist", text: "Pacifist-ish" };
  await open(page, { version: 6, game: "fh2", g: {}, plan: { fh2: { rules: [rule], items: [], keep: [] } }, history: [] });
  const box = page.locator("#rules .chall").filter({ hasText: "Pacifist-ish" }).locator("input");
  eq(await box.isChecked(), true);
  await box.click(); // the row leaves the page with it
  eq(await page.locator("#rules").getByText("Pacifist-ish").count(), 0);
  await page.evaluate(r => { localStorage.setItem("fh-run-planner-v2", JSON.stringify({ version: 6, game: "fh2", g: {}, plan: {}, history: [], active: { id: "r1", game: "fh2", start: "Levi (Ex-soldier)", diff: "Fear & Hunger", ending: "A", started: "2026-12-23", rules: [r], items: [], keep: [], notes: "", phase: 0, log: [], party: [] } })); }, rule);
  await page.reload();
  eq(await page.locator(".ruleitem .rtext").first().textContent(), "Pacifist-ish");
});

test("light rules: a light roll uses only them, and impossible or idle pairs are caught", async page => {
  await open(page);
  const res = await page.evaluate(() => {
    render = () => {}; save = () => {}; syncLatest = () => {};
    const heavier = [];
    for (const gm of ["fh1", "fh2"]) { S.game = gm; for (let i = 0; i < 60; i++) { S.g[gm] = { ...S.g[gm], avoidRecent: false, rollDiff: false, diff: "fh", nChall: "3", intensity: "light", ending: "random", autoEnding: false }; doRoll(); S.plan[gm].rules.forEach(x => ruleTier(gm, x.ref) !== "light" && heavier.push(x.ref)); } }
    const cf = (gm, st, rules, items, ending = "random") => collectConflicts(gm, st, rules.map(r => ({ id: "r" + r, kind: "rule", ref: r, text: r })), items.map(ref => ({ id: ref, kind: "objective", ref, text: ref })), [], [], true, { diff: "fh", ending }).length;
    return { heavier, n: [cf("fh1", "cahara", ["loyal"], ["sac_girl"]), cf("fh2", "levi", ["loyal"], [], "B"), cf("fh2", "levi", ["loyal"], ["endC"]), cf("fh2", "levi", ["loyal"], [], "A"), cf("fh1", "cahara", ["nomagic", "onegod"], []), cf("fh2", "levi", ["solo", "loyal"], []), cf("fh2", "levi", ["notrade", "nopocketcat"], []), cf("fh2", "levi", ["onehand", "nogrinder"], [])] };
  });
  eq(res, { heavier: [], n: [1, 1, 1, 0, 1, 1, 1, 1] });
});

test("undo the roll brings the plan back and keeps notes typed after it", async page => {
  await open(page);
  const plan = () => page.evaluate(() => JSON.stringify([S.g[S.game].start, S.g[S.game].ending, S.plan[S.game]]));
  const before = await plan();
  await page.getByRole("button", { name: "Roll a run" }).click();
  assert.notEqual(await plan(), before);
  await page.locator('[data-note="run"]').fill("keep me");
  await page.locator("#setup .undoroll").click();
  eq(await plan(), before);
  eq(await page.locator('[data-note="run"]').inputValue(), "keep me");
  eq(await page.locator(".undoroll").count(), 0);
});

test("add all bosses only adds the ones that fit", async page => {
  await open(page);
  await page.getByRole("button", { name: "Add all bosses that fit" }).click();
  eq(await page.evaluate(() => [planConflicts().length, plan().items.length > 3, planHas("boss", "gull")]), [0, true, false]);
});

test("keyboard focus stays on the control after the page redraws", async page => {
  await open(page);
  for (const sel of ['#setup .picker button >> nth=3', '#setup .seg button[data-value="maso"]', '#rules input[type=checkbox] >> nth=5', '#objChips [data-obj="souls5"]']) {
    const el = page.locator(sel);
    await el.focus();
    const label = await page.evaluate(() => focusLabel(document.activeElement));
    await page.keyboard.press("Space");
    if (await page.locator("dialog[open]").count()) await page.keyboard.press("Escape");
    eq(await page.evaluate(() => focusLabel(document.activeElement)), label);
  }
});

const active = (game, over) => ({ version: 6, game, g: {}, plan: {}, history: [], active: { id: "r1", game, start: "Ragnvaldr (Outlander)", diff: "Hard Mode", ending: "S", started: "2026-12-23", rules: [], items: [], keep: [], notes: "", phase: 0, log: [], party: [], ...over } });
test("Ragnvaldr's Ending S: the list starts at 1 and the current goal is the same in the mini window", async page => {
  await open(page, active("fh1", { items: [{ id: "a", kind: "objective", ref: "s_ragnvaldr_1", text: "Crow Mauler soul", status: "open" }, { id: "b", kind: "custom", text: "Mine", status: "open" }, { id: "c", kind: "custom", text: "Second", status: "open" }] }));
  eq(await page.locator("#activechallenges .pnum").allTextContents(), ["1.", "2."]);
  eq(await page.locator(".runitem.current .rtext").textContent(), "Mine");
  assert.match(await page.locator("#active .heroinfo").textContent(), /Current 1: Mine/);
  await page.goto(base + "?mini=1");
  assert.match(await page.locator(".mini-cur").textContent(), /#1/);
});
test("tracker shows the levels each god has and keeps marks saved before", async page => {
  await open(page, active("fh1", { track: { affinity: { gro: 1, alll: 3 }, counts: {}, checks: {} } }));
  const marks = () => page.locator("#tracker .aff-row").evaluateAll(r => r.map(x => x.querySelectorAll(".mark").length));
  eq(await marks(), [3, 2, 3, 2]);
  await page.locator("#tracker .aff-row").nth(2).locator(".mark").nth(0).click();
  eq(await marks(), [3, 2, 1, 2]);
});
test("one run can be deleted from the history", async page => {
  const run = (id, start) => ({ id, date: "2026-12-20", game: "fh2", start, diff: "Fear & Hunger", results: [], rules: [], party: [], outcome: "win" });
  await open(page, { version: 6, game: "fh2", g: {}, plan: {}, history: [run("h1", "Levi (Ex-soldier)"), run("h2", "Marina (Occultist)")] });
  const del = page.locator('[data-hist="h1"]').getByRole("button", { name: /^Delete run/ });
  page.once("dialog", d => d.dismiss()); await del.click();
  eq(await page.locator(".hist-entry").count(), 2);
  page.once("dialog", d => d.accept()); await del.click();
  eq(await page.evaluate(k => JSON.parse(localStorage.getItem(k)).history.map(x => x.id), KEY), ["h2"]);
});
for (const lang of ["en", "pt"]) test("plan fits a 390px phone: " + lang, async page => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, null, lang);
  eq(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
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
