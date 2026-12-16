# Party Board Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redraw the run screen's Party section so alive, moonscorched and dead people are separate groups, with fewer buttons on screen.

**Architecture:** A pure function groups the non-"with" party members into ordered bands. `rosterBoard` renders the up-to-3 "with you" cards as today, then one band per non-empty group, each person a small face tile. Clicking a tile opens that person's existing `personCard` in a panel under the band; which tile is open is a module variable that is never saved.

**Tech Stack:** Plain JS (`app.js`, no build) and CSS (`assets/plate.css`). No test framework exists, so checks are a Playwright script (`tests/party-board.mjs`) driving the real page. Playwright is in the npx cache; Chromium is not installed, so the script launches Edge (`channel: "msedge"`).

**Spec:** `docs/superpowers/specs/2026-12-16-party-board-design.md`

## Global Constraints

- Saved data format and fate state names (`with, left, train, bop, met, moonscorched, sacrificed, married, dead`) do not change. Rendering must not modify the saved run.
- Do not touch the mini run view, the history screen, or the "Not met yet" block.
- Which destinations each person may have stays decided by `validFatesFor`; do not change it.
- Every new visible string goes through the existing translation table (English key, Portuguese value) near `"Lost": "Perdidos"`.
- Must work at 390px wide, in light and dark theme.
- Bump the cache query strings in `index.html` (`plate.css?v=53` to `54`, `app.js?v=57` to `58`).
- Commit with the noreply git email already configured; end commit messages with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. Do not push.

## Review Focus

- A run saved with the old `met` state still shows that person (in "Alive, not with you"), not nowhere.
- Two summoned allies sharing a ref (`ghoul` "Ghoul" and "Ghoul 2") open independently: open state is keyed by entry id, not ref.
- Everyone is "with you" or nobody is outside the slots: no empty band headings and no "Nobody." text.
- Choosing "With you" on a tile while 3 are already with you is refused with the toast; nothing moves.
- Clearing a person while their panel is open closes the panel and does not crash.

---

### Task 1: Test harness and the pure grouping function

**Files:**
- Create: `tests/party-board.mjs`
- Modify: `app.js` (add `partyBands` just above `function personCard`, about line 4023)

**Interfaces:**
- Produces: `partyBands(game: "fh1" | "fh2", party: Array<{id, name, ref, state}>) -> Array<{key: string, title: string, tone: "" | "moon" | "dead", people: Array<entry>}>`. Only non-empty bands, never includes state `with`. English titles (translated at render).
  - `fh2`: `away` "Alive, not with you" (states `train`, `bop`, `met`), `moonscorched` "Moonscorched" (tone `moon`), `dead` "Dead" (states `dead`, `sacrificed`; tone `dead`), in that order.
  - `fh1`: `left` "Left behind" (`left`), `ritual` "Ritual circle" (`sacrificed`, `married`), `dead` "Dead" (`dead`; tone `dead`).
  - People keep their party order within a band.
- Produces (test harness, used by Task 2): `seedRun(page, active, lang)` sets localStorage before load; `test(name, fn)`; `partyFixture` (fh2 run: Abella, Levi, Marcoh `with`; Marina and Olivia `bop`; Henryk and Samarie `moonscorched`; Tanaka `dead`; Karin `sacrificed`, all with `ref` = lowercase name).

- [ ] **Step 1: Write `tests/party-board.mjs`**

Harness: start a static server on a free port over the repo root (serve `index.html` for `/`, content types for html/js/css/svg/png/woff2). Load Playwright from `process.env.PLAYWRIGHT_MODULE` (path to `playwright/index.mjs`), launch `chromium.launch({ channel: process.env.PW_CHANNEL || "msedge" })`. `seedRun` writes `localStorage["fh-run-planner-v2"] = {version: 2, game, g: {}, plan: {}, active, history: []}` and `localStorage["fh-run-planner-lang"] = lang` (default `"en"`; the browser's own locale is Portuguese) via `addInitScript`. Each `test` runs in a fresh page, prints `PASS`/`FAIL name`, and the process exits 1 if any failed. The active-run fixture needs: `id, game, start: "", diff: "Fear & Hunger", ending: "random", started: "2026-12-16", rules: [], items: [], keep: [], notes: "", phase: 0, log: [], party`.

Then the first tests, via `page.evaluate(() => partyBands(...))`:

```js
test("fh2 bands: order, membership, empties omitted", async page => {
  const bands = await page.evaluate(p => partyBands("fh2", p), partyFixture.party);
  eq(bands.map(b => b.key), ["away", "moonscorched", "dead"]);
  eq(bands[0].people.map(x => x.name), ["Marina", "Olivia"]);
  eq(bands[1].people.map(x => x.name), ["Henryk", "Samarie"]);
  eq(bands[2].people.map(x => x.name), ["Tanaka", "Karin"]);
});
test("fh2: legacy met state lands in away; with-you excluded; no bands when nobody else", async page => {
  const met = await page.evaluate(() => partyBands("fh2", [{ id: "a", name: "X", ref: "x", state: "met" }, { id: "b", name: "Y", ref: "y", state: "with" }]));
  eq(met.length, 1); eq(met[0].key, "away"); eq(met[0].people.length, 1);
  eq(await page.evaluate(() => partyBands("fh2", [{ id: "b", name: "Y", ref: "y", state: "with" }])), []);
});
test("fh1 bands: left, ritual circle, dead", async page => {
  const bands = await page.evaluate(() => partyBands("fh1", [
    { id: "1", name: "A", ref: "a", state: "left" }, { id: "2", name: "B", ref: "b", state: "sacrificed" },
    { id: "3", name: "C", ref: "c", state: "married" }, { id: "4", name: "D", ref: "d", state: "dead" }]));
  eq(bands.map(b => b.title), ["Left behind", "Ritual circle", "Dead"]);
  eq(bands[1].people.map(x => x.name), ["B", "C"]);
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `PLAYWRIGHT_MODULE="C:/Users/arthu/AppData/Local/npm-cache/_npx/423231821c231c73/node_modules/playwright/index.mjs" node tests/party-board.mjs`
Expected: three FAIL lines (`partyBands is not defined`), exit code 1.

- [ ] **Step 3: Implement `partyBands(game, party)` in `app.js`**

A small table of band definitions per game (key, title, tone, states), then filter `party` per band in order, dropping empty ones.

- [ ] **Step 4: Run to verify it passes**

Same command. Expected: three PASS lines, exit code 0.

- [ ] **Step 5: Commit**

```bash
git add tests/party-board.mjs app.js
git commit -m "Add partyBands grouping and Playwright check harness"
```

### Task 2: Render the new Party board

**Files:**
- Modify: `app.js` (`rosterBoard` ~line 4036, `setFate` ~line 3065, translation table ~line 2003, new module variable `openMember` beside `viewPlan` ~line 458)
- Modify: `assets/plate.css` (replace the `.places`/`.place` rules at ~262-266 and their entries in the `@media (max-width:860px)` list at ~303; keep `.resthead` and `.soulboard h3` sharing the heading rule at ~267)
- Modify: `index.html` (cache versions)
- Test: `tests/party-board.mjs`

**Interfaces:**
- Consumes: `partyBands` (Task 1); `personCard(a, person, entry, cfs, warn)`; `FATES`; `trFor(ref, label)`; `setFate(entry, state | null)`; `render()`.
- Produces: module variable `let openMember = null` (entry id or null). New DOM contract the tests rely on:
  - section `#party`; with-you cards `#party .slots .person`;
  - each band `#party .pband` (class `moon` / `dead` for tone) with an `h3` of `Title (n)`;
  - each tile `#party .ptile[data-tile="<entry.id>"]` (a `button`, shows portrait, name, and below it the label of its state via `trFor`);
  - the open panel `#party .fatepanel` (contains that person's `personCard`), placed right after its band's tiles.

- [ ] **Step 1: Write the failing tests** (all with `seedRun(page, partyFixture, "en")`, `await page.goto(base)`):

```js
test("slots keep 3 cards; bands render in order with counts; no Nobody.", async page => {
  eq(await page.locator("#party .slots .person").count(), 3);
  eq(await page.locator("#party .pband h3").allTextContents(), ["Alive, not with you (2)", "Moonscorched (2)", "Dead (2)"]);
  eq(await page.locator("#party").getByText("Nobody.").count(), 0);
});
test("only the three slots when nobody is outside the party", async page => { /* seed 3 'with' only */
  eq(await page.locator("#party .pband").count(), 0);
});
test("tile opens its panel, second click closes, fate button moves the person and closes", async page => {
  await page.locator('.ptile[data-tile="p4"]').click();        // Marina, at Bop
  eq(await page.locator("#party .fatepanel").count(), 1);
  await page.locator('.ptile[data-tile="p4"]').click();
  eq(await page.locator("#party .fatepanel").count(), 0);
  await page.locator('.ptile[data-tile="p4"]').click();
  await page.locator('#party .fatepanel button.fate', { hasText: "Moonscorched" }).click();
  eq(await page.locator("#party .fatepanel").count(), 0);
  eq(await page.locator("#party .pband h3").allTextContents(), ["Alive, not with you (1)", "Moonscorched (3)", "Dead (2)"]);
});
test("render does not change the saved run", async page => { /* compare localStorage active.party before and after load */ });
test("two ghouls open independently", async page => { /* ids g1/g2, refs both "ghoul", names Ghoul / Ghoul 2, both `train`; opening one leaves one panel */ });
test("full party refuses With you; nothing moves; panel stays", async page => {
  /* 3 with + Marina at Bop; open Marina, click 'With you': toast appears, Marina still in the Bop band */
});
test("clearing a person with the panel open closes it without errors", async page => { /* Clear button; no pageerror */ });
test("fh1 bands and Portuguese titles", async page => {
  /* fh1 fixture: titles "Left behind (1)", "Ritual circle (2)", "Dead (1)" */
  /* fh2 with lang "pt": titles "Vivos, fora do grupo (2)", "Moonscorched (2)", "Mortos (2)" */
});
```

(`p4` is Marina's id in `partyFixture`; use the ids the fixture defines.)

- [ ] **Step 2: Run to verify they fail**

Same command as Task 1. Expected: the new tests FAIL (no `.pband`), the Task 1 tests still PASS.

- [ ] **Step 3: Implement**
  - `rosterBoard`: keep `slots`; replace `places` with `partyBands(a.game, party)`. Per band render `h("div", {class: "pband " + tone})` with `h3` of `title + " (" + n + ")"`, a `.ptiles` row of tile buttons, and, only if `openMember` is one of the band's people, a `.fatepanel` holding `card(entry)` after the tiles. Tile click toggles `openMember` (id) and calls `render()`. Tile has `aria-expanded` and `aria-label` of the person's name. Reuse the existing `portrait(...)` so moonscorched art, dead strike-through and sacrificed tint keep working (the `.person.is-*` rules are scoped to `.person`; give the tile the same `is-<state>` class so the same face rules apply, or copy the three face rules onto `.ptile.is-*`).
  - `openMember`: add `let openMember = null;`. In `setFate`, set `openMember = null` in the `state === null` path and right before the `updActive` that applies a change; do not reset it on the early "party is full" return.
  - Translations: `"Alive, not with you": "Vivos, fora do grupo"`, `"Dead": "Mortos"`. `"Left behind"`, `"Ritual circle"`, `"Moonscorched"` already exist. Remove `"On the train"`, `"At PRHVL Bop"`, `"Lost"`, `"Met"`, `"Nobody."` entries only if nothing else uses them (check with grep first).
  - CSS: `.pband` (top rule in `--ink`; `.moon` uses `--red`, `.dead` uses `--rule2`), `.ptiles` (flex wrap, gap), `.ptile` (button reset, column layout, ~78px wide, same face size as `.tile`), `.pwhere` (small, `--ink3`), `.fatepanel` (full width, `--field` background, 1px `--rule2` border, padding). In `@media (max-width:860px)` slots already stack; make `.fatepanel` and `.ptiles` fit 390px. Tighten `.slots .fates` spacing so the buttons form two tidy rows. Delete the now-unused `.places*` and `.place` rules.
  - `index.html`: bump both query strings.

- [ ] **Step 4: Run to verify they pass**

Same command. Expected: all tests PASS, exit code 0. Also `node --check app.js` prints nothing.

- [ ] **Step 5: Commit**

```bash
git add app.js assets/plate.css index.html tests/party-board.mjs
git commit -m "Redesign Party section: slots plus Alive, Moonscorched and Dead bands"
```

### Task 3: Look at it, then hand over

**Files:**
- Modify: `assets/plate.css` or `app.js` only to fix what the screenshots show.

- [ ] **Step 1:** With the `partyFixture` run and a longer one (add 4 extra dead and 3 extra moonscorched), take full-section screenshots of `#party` at 1280px and 390px, light and dark theme (theme key `fh-run-planner-theme`), plus one with a panel open and one in Maso mode (`diff` for Masochist, everyone moonscorched or dead). Save them under the OS temp folder, not the repo.
- [ ] **Step 2:** Open each screenshot. Expected: no overlap with the floating feedback button's reserved space, no horizontal scroll (`scrollWidth === innerWidth` at 390px), moonscorched and dead visibly distinct, tile labels readable. Fix anything off, rerun the Task 2 command, and re-take the shots.
- [ ] **Step 3:** Commit any fixes (`git add app.js assets/plate.css`; message "Polish Party board layout") and show the user the screenshots before any push. Pushing is the user's call.
