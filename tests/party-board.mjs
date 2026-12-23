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

test("Samarie's moonscorched kill can roll either of its two challenges, and PT has both", async page => {
  await page.goto(base);
  const seen = await page.evaluate(() => { const o = findObjective("fh2", "kill_samarie"), s = new Set(); for (let i = 0; i < 60; i++) s.add(moonCond("fh2", o)); return [...s].sort(); });
  eq(seen, ["Destroy only one of her arms", "Kill through the torso, without attacking the head"]);
  await page.evaluate(() => localStorage.setItem("fh-run-planner-lang", "pt"));
  await page.reload();
  eq(await page.evaluate(() => ["Destroy only one of her arms", "Kill through the torso, without attacking the head"].map(c => tr(c))), ["Destrua só um dos braços dela", "Mate pelo torso, sem atacar a cabeça"]);
  eq(await page.evaluate(() => moonCond("fh2", findObjective("fh2", "kill_marcoh"))), "No blinding");
});

/* ---- souls (Termina) ---- */
const soulRun = (diff, party, start = "Levi (Ex-soldier)") => ({ ...run(party, "fh2", diff), start });
const soulFixture = [person("s1", "Marina", "moonscorched"), person("s2", "Tanaka", "dead"), person("s3", "Abella", "train"), person("s4", "Pav", "dead")];
const chips = page => page.locator("#party .soulchip");

test("souls: nothing taken yet, your own start counts, and the list names all 14", async page => {
  await seedRun(page, soulRun("Fear & Hunger", soulFixture));
  eq(await page.locator("#party .soullist h3").textContent(), "Souls (1 of 14)");
  eq(await chips(page).count(), 14);
  await chips(page).last().scrollIntoViewIfNeeded();
  await page.waitForFunction(() => [...document.querySelectorAll("#party .soulchip img")].every(i => i.naturalWidth > 0)); // every soul image exists
  eq(await page.locator("#party .soulchip.got").evaluateAll(n => n.map(x => x.dataset.soul)), ["levi"]);
});
test("souls: button works from Alive not with you (1-click dead + soul) and for moonscorched/dead, not in party slots", async page => {
  await seedRun(page, soulRun("Fear & Hunger", [person("s0", "Daan", "with"), ...soulFixture]));
  eq(await page.locator("#party .slots .person .soulbtn").count(), 0); // active party member: no soul button
  await tile(page, "s3").click(); // alive on the train: 1-click kill marks dead + takes soul
  await panel(page).locator(".soulbtn").click();
  eq(await panel(page).count(), 0);
  const ab = (await savedParty(page)).find(p => p.id === "s3");
  eq([ab.state, ab.soul], ["dead", true]);
  eq(await page.locator("#party .soullist h3").textContent(), "Souls (2 of 14)");
  await tile(page, "s1").click(); // moonscorched
  await panel(page).locator(".soulbtn").click();
  eq(await page.locator("#party .soullist h3").textContent(), "Souls (3 of 14)");
  eq((await savedParty(page)).find(p => p.id === "s1").soul, true);
  eq(await panel(page).locator(".soulbtn").getAttribute("aria-pressed"), "true"); // the panel stays open
  await panel(page).locator(".soulbtn").click(); // undo
  eq(await page.locator("#party .soullist h3").textContent(), "Souls (2 of 14)");
});
test("souls: moving them back to alive drops the soul, and Pav's soul only comes from his death", async page => {
  await seedRun(page, soulRun("Fear & Hunger", [{ ...person("s1", "Marina", "moonscorched"), soul: true }, person("s4", "Pav", "dead")]));
  eq(await page.locator("#party .soullist h3").textContent(), "Souls (2 of 14)");
  await tile(page, "s4").click();
  await panel(page).locator(".soulbtn").click();
  eq(await page.locator("#party .soulchip.got").evaluateAll(n => n.map(x => x.dataset.soul)), ["levi", "marina", "pav"]);
  await tile(page, "s1").click();
  await panel(page).locator(".fate", { hasText: "Left on the train" }).click();
  eq((await savedParty(page)).find(p => p.id === "s1").soul, undefined);
});
test("souls: Masochist crosses out Pav and August and offers no button for them", async page => {
  await seedRun(page, soulRun("Masoχ-S/M", [person("m1", "Pav", "dead"), person("m2", "August", "dead"), person("m3", "Marina", "moonscorched")]));
  eq(await page.locator("#party .soulchip.none").evaluateAll(n => n.map(x => x.dataset.soul)), ["pav", "august"]);
  await tile(page, "m1").click();
  eq(await panel(page).locator(".soulbtn").count(), 0);
  await tile(page, "m3").click();
  eq(await panel(page).locator(".soulbtn").count(), 1);
});
test("souls: a run saved before this field existed still loads, and the field survives a reload", async page => {
  await seedRun(page, run([{ id: "o1", name: "Henryk", ref: "henryk", state: "moonscorched" }]));
  eq((await savedParty(page))[0].soul, undefined);
  await tile(page, "o1").click();
  await panel(page).locator(".soulbtn").click();
  await page.reload();
  eq((await savedParty(page))[0].soul, true);
  eq(await page.locator("#party .soulchip.got").evaluateAll(n => n.map(x => x.dataset.soul)), ["henryk"]);
});
test("souls: Portuguese labels, clicking a soul chip opens that person's card, and Fear & Hunger 1 has no soul list", async page => {
  await seedRun(page, soulRun("Fear & Hunger", soulFixture), "pt");
  eq(await page.locator("#party .soullist h3").textContent(), "Almas (1 de 14)");
  await page.locator('#party button.soulchip[data-soul="marina"]').click();
  eq(await panel(page).locator("h4").allTextContents(), ["Marina"]);
  eq(await panel(page).locator(".soulbtn").textContent(), "Matei");
  await page.locator('#party button.soulchip[data-soul="daan"]').click();
  eq(await page.locator("#party .restpanel h4").allTextContents(), ["Daan"]);
  eq(await page.locator('#party span.soulchip.own[data-soul="levi"]').count(), 1);
});
test("souls: no soul list outside Termina", async page => {
  await seedRun(page, run([person("f1", "Cahara", "with")], "fh1", "Fear & Hunger"));
  eq(await page.locator("#party .soullist").count(), 0);
});

test("Not met yet: clicking a face opens its action menu, marking Moonscorched/Killed never recruits or triggers No companions, and train/Bop only appear once recruited", async page => {
  const active = run([]);
  active.rules = [{ id: "r1", kind: "rule", ref: "solo", text: "No companions" }];
  await seedRun(page, active, "pt");
  /* Abella: opens action menu with Recrutei, Moonscorched, Morreu, Matei — no train/Bop/Sacrificed before recruiting */
  await page.locator('#party [data-rest-tile="abella"]').click();
  const rp = page.locator("#party .restpanel");
  eq(await rp.locator(".fates button").allTextContents(), ["Recrutei", "Moonscorched", "Morreu", "Matei"]);
  await rp.getByRole("button", { name: "Moonscorched", exact: true }).click();
  eq(await rp.count(), 0);
  const ab = (await savedParty(page)).find(p => p.ref === "abella");
  eq([ab.state, ab.joined], ["moonscorched", false]);
  /* No "No companions" conflict on Abella because she was never recruited */
  eq(await tile(page, ab.id).locator(".pflag").count(), 0);
  await tile(page, ab.id).click();
  eq(await panel(page).locator(".warn").count(), 0);
  eq(await panel(page).locator(".fates button").allTextContents(), ["Recrutei", "Moonscorched", "Morreu", "Matei", "Limpar"]);

  /* Direct 1-click Matei from Not met yet (Marina) -> dead + soul, joined: false, no conflict */
  await page.locator('#party [data-rest-tile="marina"]').click();
  await rp.getByRole("button", { name: "Matei", exact: true }).click();
  const ma = (await savedParty(page)).find(p => p.ref === "marina");
  eq([ma.state, ma.joined, ma.soul], ["dead", false, true]);
  eq(await tile(page, ma.id).locator(".pflag").count(), 0);

  /* Caligura: non-joiner opens menu and can be marked Moonscorched */
  await page.locator('#party [data-rest-tile="caligura"]').click();
  eq(await rp.locator(".fates button").allTextContents(), ["Moonscorched", "Morreu", "Matei"]);
  await rp.getByRole("button", { name: "Moonscorched", exact: true }).click();
  const cal = (await savedParty(page)).find(p => p.ref === "caligura");
  eq([cal.state, cal.joined], ["moonscorched", false]);

  /* Recruiting Levi unlocks train / PRHVL Bop / Sacrificado */
  await page.locator('#party [data-rest-tile="levi"]').click();
  await rp.getByRole("button", { name: "Recrutei", exact: true }).click();
  const lv = (await savedParty(page)).find(p => p.ref === "levi");
  eq([lv.state, lv.joined], ["with", true]);
  const slotBtns = await page.locator("#party .slots .person .fates button").allTextContents();
  assert.ok(slotBtns.includes("Deixado no trem") && slotBtns.includes("Deixado no PRHVL Bop"), String(slotBtns));
});

test("mini panel: optgroups allow marking moonscorched or dead without recruiting, and souls can be toggled in the mini window", async page => {
  await page.setViewportSize({ width: 380, height: 640 });
  await page.addInitScript(([key, a]) => {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, JSON.stringify({ version: 2, game: a.game, g: {}, plan: {}, active: a, history: [] }));
    localStorage.setItem("fh-run-planner-lang", "en");
    localStorage.setItem("fh-run-planner-mini-sec", JSON.stringify({ party: true }));
  }, [KEY, soulRun("Fear & Hunger", [person("h1", "Henryk", "train")])]);
  await page.goto(base + "?mini=1");
  const sel = page.locator(".mini-addsel");
  const groups = await sel.locator("optgroup").evaluateAll(gs => gs.map(g => [g.label, [...g.querySelectorAll("option")].map(o => [o.value, o.textContent])]));
  eq(groups.map(g => g[0]), ["Add / mark", "Mark as moonscorched", "Mark as dead"]);
  const moonLabels = groups[1][1].map(x => x[1]);
  assert.ok(moonLabels.includes("Abella"), "Abella in " + moonLabels);
  assert.ok(!moonLabels.includes("August"));
  const deadLabels = groups[2][1].map(x => x[1]);
  for (const n of ["Abella", "Caligura", "Pav", "Samarie", "Tanaka"]) assert.ok(deadLabels.includes(n), n + " in " + deadLabels);
  assert.ok(!deadLabels.includes("August")); // plain August already means dead
  assert.ok(!deadLabels.some(l => l.includes("(died)")));
  await sel.selectOption("abella:moonscorched");
  await sel.selectOption("caligura:dead");
  await sel.selectOption("pav:dead");
  const saved = await savedParty(page);
  eq(saved.map(p => [p.ref, p.state, p.joined]), [["henryk", "train", true], ["abella", "moonscorched", false], ["caligura", "dead", false], ["pav", "dead", false]]);
  /* Abella was never recruited -> her mini-fatesel does not offer Left on the train or PRHVL Bop */
  const abOpts = await page.locator(".mini-person", { hasText: "Abella" }).locator(".mini-fatesel option").allTextContents();
  assert.ok(!abOpts.includes("Left on the train") && !abOpts.includes("Left at PRHVL Bop"), String(abOpts));

  /* Henryk is alive on the train -> 1-click soul button marks him dead + soul; Caligura is dead -> toggles soul */
  eq(await page.locator(".mini-souls-count").textContent(), "Souls: 1 of 14");
  const henBtn = page.locator(".mini-person", { hasText: "Henryk" }).locator(".soulbtn");
  eq(await henBtn.textContent(), "I killed them");
  await henBtn.click();
  const hk = (await savedParty(page)).find(p => p.ref === "henryk");
  eq([hk.state, hk.soul], ["dead", true]);
  eq(await page.locator(".mini-souls-count").textContent(), "Souls: 2 of 14");
  const calBtn = page.locator(".mini-person", { hasText: "Caligura" }).locator(".soulbtn");
  eq(await calBtn.textContent(), "I killed them");
  await calBtn.click();
  eq((await savedParty(page)).find(p => p.ref === "caligura").soul, true);
  eq(await calBtn.textContent(), "I killed them ✓");
  eq(await page.locator(".mini-souls-count").textContent(), "Souls: 3 of 14");
  eq(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);

  /* Portuguese labels + narrow width (320px) */
  await page.setViewportSize({ width: 320, height: 640 });
  await page.evaluate(() => { localStorage.setItem("fh-run-planner-lang", "pt"); });
  await page.reload();
  eq(await page.locator(".mini-addsel optgroup").evaluateAll(gs => gs.map(g => g.label)), ["Adicionar / marcar", "Marcar como moonscorched", "Marcar como morto"]);
  eq(await page.locator(".mini-person", { hasText: "Caligura" }).locator(".soulbtn").textContent(), "Matei ✓");
  eq(await page.locator(".mini-souls-count").textContent(), "Almas: 3 de 14");
  eq(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
});

test("souls: taking a moonscorched soul moves them to Dead, keeping the transformed art with the red mark", async page => {
  await seedRun(page, soulRun("Fear & Hunger", [person("s1", "Marina", "moonscorched")]));
  await tile(page, "s1").click();
  await panel(page).locator(".soulbtn").click();
  eq(await titles(page), ["Dead (1)"]);
  eq(await tile(page, "s1").getAttribute("class"), "ptile is-moonscorched is-slain");
  eq(await tile(page, "s1").locator(".face.monster").count(), 1);
  eq(await tile(page, "s1").locator(".face").evaluate(n => ["::before", "::after"].map(p => getComputedStyle(n, p).height)).then(x => x.join()), "3px,3px");
  eq((await savedParty(page))[0].state, "moonscorched");
  await panel(page).locator(".soulbtn").click(); // undo
  eq(await titles(page), ["Moonscorched (1)"]);
});

test("run card: a finished Ending B counts the moonscorched as killed and lists the souls", async page => {
  await page.goto(base);
  const mk = (n, r, s) => ({ n, r, s });
  const entry = { game: "fh2", start: "Daan (Doctor)", diff: "Fear & Hunger", outcome: "win", ending: "B", date: "2026-12-21", rules: [],
    results: [{ text: "Reach Ending B (Day 4)", kind: "objective", status: "done" }],
    snap: { own: "daan", party: ["abella", "levi", "henryk", "samarie", "marina", "olivia", "marcoh", "osaa", "karin", "caligura"].map(r => mk(r[0].toUpperCase() + r.slice(1), r, "moonscorched")).concat([mk("Tanaka", "tanaka", "dead"), mk("Ghoul", "ghoul", "with")]) } };
  for (const theme of ["dark", "light"]) {
    const png = await page.evaluate(async ([e, t]) => { const c = document.createElement("canvas"); await drawRunCard(c, e, t); return c.toDataURL(); }, [entry, theme]);
    if (process.env.SHOT_DIR) fs.writeFileSync(process.env.SHOT_DIR + "/card-" + theme + ".png", Buffer.from(png.split(",")[1], "base64"));
  }
  eq(await page.evaluate(e => [clearedAll(e), clearedAll({ ...e, outcome: "death" }), clearedAll({ ...e, results: [] })], entry), [true, false, false]);
});

test("finished run: history and shared view say the player killed the moonscorched", async page => {
  const snap = { v: 1, game: "fh2", start: "Daan (Doctor)", own: "daan", diff: "Fear & Hunger", outcome: "win", ending: "B", items: [{ t: "Reach Ending B (Day 4)", k: "objective", s: "done" }], rules: [], log: [], party: [{ n: "Abella", r: "abella", s: "moonscorched" }, { n: "Levi", r: "levi", s: "train" }] };
  const hist = { id: "h1", date: "2026-12-21", game: "fh2", start: snap.start, diff: snap.diff, challenges: [], results: [{ text: "Reach Ending B (Day 4)", kind: "objective", status: "done" }], rules: [], party: ["Abella (moonscorched)", "Levi (left on the train)"], outcome: "win", ending: "B", note: "", snap };
  await page.addInitScript(([key, h]) => { localStorage.setItem(key, JSON.stringify({ version: 2, game: "fh2", g: {}, plan: {}, active: null, history: [h] })); localStorage.setItem("fh-run-planner-lang", "en"); }, [KEY, hist]);
  await page.goto(base);
  const texts = await page.locator(".hist-party-chip").allTextContents();
  eq(texts.map(t => t.includes("I killed them")), [true, false]);
  const code = await page.evaluate(s => packView(s), snap);
  await page.goto(base + "#view=" + code);
  await page.reload();
  await page.locator(".vtile").first().waitFor();
  const metas = await page.locator(".vtile .meta").allTextContents();
  eq(metas[0], "Moonscorched · I killed them");
  eq(metas[1].includes("killed"), false);
});

test("fh2: redvirtue and hardheart are retired from draws and the picker", async page => {
  await page.addInitScript(() => { localStorage.setItem("fh-run-planner-lang", "pt"); });
  await page.goto(base);
  await page.evaluate(() => { S.game = "fh2"; render(); });
  for (const id of ["redvirtue", "hardheart"]) {
    eq(await page.evaluate(r => genCandidates("fh2", []).some(c => c.kind === "objective" && c.ref === r), id), false);
    eq(await page.evaluate(r => suggestedObjectives("fh2").some(c => c.kind === "objective" && c.ref === r), id), false);
    eq(await page.locator('#objChips [data-obj="' + id + '"]').count(), 0);
    eq(await page.evaluate(r => !!findObjective("fh2", r), id), true);
  }
  const ptDetail = await page.evaluate(() => {
    const b = DATA.fh2.bosses.find(x => x.id === "heartless");
    return tr(bossItem(b, "defeat", false).detail);
  });
  assert.ok(ptDetail.includes("Heart-shaped lock"), ptDetail);
  assert.ok(ptDetail.includes("Moonless"), ptDetail);
  assert.ok(ptDetail.includes("lustre da Church"), ptDetail);
});

test("roll intensity switch persists, shapes draws, and uses variety fallback", async page => {
  await page.addInitScript(() => { localStorage.setItem("fh-run-planner-lang", "pt"); });
  await page.goto(base);
  eq(await page.locator("#intensityRow button").allTextContents(), ["Leve", "Padrão", "Pesada"]);
  await page.locator('#intensityRow [data-value="light"]').click();
  eq(await page.evaluate(() => S.g[S.game].intensity), "light");
  await page.reload();
  eq(await page.locator('#intensityRow [data-value="light"]').getAttribute("aria-pressed"), "true");

  const res = await page.evaluate(() => {
    const lightDraws = Array.from({ length: 20 }, () => generateChallenges("fh2", "daan", [], [], { diff: "fh", ending: "A", intensity: "light" }));
    const heavyDraws = Array.from({ length: 15 }, () => generateChallenges("fh2", "daan", [], [], { diff: "fh", ending: "A", intensity: "heavy" }));
    const pacHeavy = generateChallenges("fh2", "marina", [{ id: "r1", kind: "rule", ref: "pacifist", text: "Pacifist-ish" }], [], { diff: "fh", ending: "A", intensity: "heavy" });
    return {
      lightLensOk: lightDraws.every(d => d.length >= 2 && d.length <= 4),
      lightNoHeavy: lightDraws.every(d => d.every(it => itemTier("fh2", it, "fh") !== "heavy")),
      heavyLensOk: heavyDraws.every(d => d.length >= 6 && d.length <= 8),
      pacHeavyLen: pacHeavy.length,
      fh1EndTiers: [endingTier("fh1", "C", "fh"), endingTier("fh1", "C", "ts"), endingTier("fh1", "D", "fh"), endingTier("fh1", "D", "hard"), endingTier("fh1", "A", "ts")],
      crow2Tier: itemTier("fh1", { kind: "objective", ref: "crow2" }, "fh"),
      crow2Ends: itemEndings("fh1", { kind: "objective", ref: "crow2" }),
      crow2Pt: tr(findObjective("fh1", "crow2").title)
    };
  });
  eq(res.lightLensOk, true);
  eq(res.lightNoHeavy, true);
  eq(res.heavyLensOk, true);
  assert.ok(res.pacHeavyLen >= 6, "expected pacifist heavy fallback >= 6, got " + res.pacHeavyLen);
  eq(res.fh1EndTiers, ["standard", "heavy", "standard", "heavy", "standard"]);
  eq(res.crow2Tier, "heavy");
  eq(res.crow2Ends, ["A", "B"]);
  assert.ok(res.crow2Pt.includes("duas cabeças"), res.crow2Pt);
});

test("wiki audit conflict fixes: legtimer+recruit, recruit on B/C, save_tanaka+nosleep, francois on S, pacifist+B", async page => {
  await page.goto(base);
  const res = await page.evaluate(() => {
    const cf = (gm, st, rules, items, diff, ending) =>
      collectConflicts(gm, st, rules.map(r => ({ id: "r_" + r, kind: "rule", ref: r, text: r })), items.map((x, i) => ({ id: "i" + i, ...x, text: x.ref })), [], [], true, { diff, ending }).length;
    const pacB = generateChallenges("fh2", "daan", [{ id: "r1", kind: "rule", ref: "pacifist", text: "Pacifist-ish" }], [], { diff: "fh", ending: "B", intensity: "heavy" });
    return {
      legPair: cf("fh1", "cahara", [], [{ kind: "objective", ref: "legtimer" }, { kind: "recruit", ref: "legarde" }], "fh", "C"),
      recruitOnB: cf("fh2", "daan", [], [{ kind: "recruit", ref: "abella" }, { kind: "objective", ref: "endB" }], "fh", "B"),
      tanakaNoSleep: cf("fh2", "daan", ["nosleep"], [{ kind: "objective", ref: "save_tanaka" }], "fh", "A"),
      francoisCaharaS: cf("fh1", "cahara", [], [{ kind: "boss", ref: "francois", action: "defeat" }], "hard", "S"),
      crow2BlockedOnC: cf("fh1", "cahara", [], [{ kind: "objective", ref: "crow2" }], "fh", "C") > 0,
      crow2BlockedPac: cf("fh1", "cahara", ["pacifist"], [{ kind: "objective", ref: "crow2" }], "fh", "A") > 0,
      tanakaKillEnds: itemEndings("fh2", { kind: "objective", ref: "kill_tanaka" }),
      pacBHasPerkeleOrRher: pacB.some(it => it.kind === "boss" && (it.ref === "perkele" || it.ref === "rher"))
    };
  });
  eq(res, { legPair: 0, recruitOnB: 0, tanakaNoSleep: 0, francoisCaharaS: 0, crow2BlockedOnC: true, crow2BlockedPac: true, tanakaKillEnds: ["A", "B"], pacBHasPerkeleOrRher: false });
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
