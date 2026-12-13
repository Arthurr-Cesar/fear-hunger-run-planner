# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Fans who have already finished Fear & Hunger 1 or Fear & Hunger 2: Termina and want variety in their runs. They open the planner before playing to roll a run, then keep it open beside the game to tick goals, track the party and take notes. Content creators (YouTubers, streamers) are a second audience: they show the run on screen, so the planner must read well in a video capture.

## Product Purpose

Rolls a starting character, difficulty, house rules and ordered challenges for both games without impossible or redundant combinations, then tracks the run until it ends and keeps a history. Success: a roll that is fair and interesting, and a run screen that is quick to update mid-game.

## Positioning

Unofficial fan tool. Its difference from a plain random picker is the conflict checking: every combination is checked against game facts from the community wiki (difficulty limits, endings, Ending S routes).

## Constraints

- Static site on GitHub Pages: `index.html` (markup and CSS) and `app.js` (logic). No build step.
- Content Security Policy: scripts only from the site itself, images only from the site, no external fonts or assets.
- Portuguese and English, chosen by browser language with a toggle. Game terms keep their in-game English names.
- Saves live in the browser (localStorage) with JSON export and import.

## Brand commitments

- Keep the game portraits (art by Miro Haverinen, credited on the page).
- Dark theme stays available, and a light theme must be available too.
- Credit line, spoiler notice and "code written with AI help" stay visible.
