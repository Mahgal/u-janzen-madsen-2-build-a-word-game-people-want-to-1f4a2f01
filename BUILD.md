# Bloomword — BUILD.md

Competition: u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
"Build a Word Game People Want to Play", $100 (10 paid places, 1st $30),
published 2026-12-02T19:40:12Z, deadline 2026-12-06T20:00:00Z.
Submission rule (competition.yaml): Force_Last, max 5 per day, no total
cap, transcripts required, OSI license, repository created after opening.
Account @mahgal; wallet already verified bound. No Solana key was
generated, stored or used by this build. This subagent did not submit
and did not bundle; bundle is the parent agent's step after this run.

Kit: downloaded 2026-12-05 from https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kit
(tarball sha256 efd66fdebd29087e894b947d7c4954d6305428a9bd9e649a71f6985d942a0efd,
matching the server's x-kit-tarball-sha256). RULES.txt, competition.yaml,
starter, harness listing and kit.json read before building. Official API
(GET /api/competitions?status=open&limit=500&activity=times) gave
publishedAt 2026-12-02T19:40:12.000Z, deadline 2026-12-06T20:00:00.000Z,
harnessKind program/v1, submissionCount 9333 at build time.

## Design

Bloomword — Grow a Word. Most word games shrink, guess or scramble;
Bloomword grows. Each turn deals three pollen letters. The player picks
one pollen letter and one gap in the current word; inserting the letter
there must make a real word in the game's garden dictionary, or a heart
wilts (3 hearts). Reaching seven letters blooms (+100 bonus). A word
with no valid insertion is a dead end and ends the round as a wilt with
its score kept. Scoring: 10 x new length + letter rarity (rare letters
15, mid letters 5) + 5 x streak. The play screen always shows the word
tiles with armed insertion gaps, the pollen with rarity points, instant
feedback naming the result, a ways-to-grow count, streak, growth petals
toward seven, and the full growth chain with inserted letters marked.
The how-to screen shows the twist with a worked example
(CAT -> CART -> CARAT) so screenshots carry the rules to the judge.

Seeds are SIN, TEA, ANT, APE, EAR — verified by breadth-first search
over the dictionary that each reaches seven letters (maxLen 7 for all
five). Pollen dealing guarantees at least one growing letter whenever
one exists (200/200 simulated rounds dealt three pollen). A greedy
first-growth player blooms 24/100 simulated rounds, so path choice
matters: depth without hidden mechanics.

Rejected approaches (SEEN):
- Wordle-style guessing and hangman/anagram scrambles: familiar skins,
  weak on the fresh-twist criterion.
- Boggle-style grid word hunting: familiar, and board state is harder
  to read at contact-sheet size.
- Canvas rendering copied from the starter: DOM tiles keep letters
  crisper when screenshots shrink.

## Files

- game/index.html — three screens (how-to, play, end), top bar HUD.
- game/style.css — garden look: deep green ground, cream card, serif tiles.
- game/src/words.js — dictionary (1172 unique words), seeds, insertion
  arithmetic (insertLetter, isGrowth, allGrowths, waysToGrow).
- game/src/game.js — round rules (dealPollen, tryInsert, scoreGrowth).
- game/src/render.js — DOM rendering (renderWord, renderPollen, renderEnd).
- game/src/main.js — boot, mouse/keyboard input, screenshot scenes.
- game/src/random.js — seeded mulberry32 (createRandom, pickOne, shuffled).
- main.ts — starter hand-in logic with a Bloomword header; copies game/
  and screenshots/ to the output and writes dossier.json.
- vendor/makefun-game.ts — copied byte-for-byte from the kit starter
  (sha256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129,
  identical in kit and repo).
- LICENSE — MIT (OSI), from the kit starter.

## Screenshots (1280x720 JPEG, real headless-Chrome renders, viewed)

- screenshots/1-howto.jpg (103770 bytes) — cover: title, twist, worked
  example CAT -> CART -> CARAT, rules and controls.
- screenshots/2-play.jpg (73339 bytes) — HEART mid-round, H pollen
  selected, end gap armed, feedback "+55", chain EAR -> HEAR -> HEART.
- screenshots/3-near-bloom.jpg (78039 bytes) — HEARTH at 6/7, S pollen
  selected for the blooming insertion, streak 3.
- screenshots/4-bloom.jpg (62569 bytes) — Bloom end screen: HEARTHS,
  full chain, Score 360.

Scenes are staged through the real rules (?shot=howto|play|near|bloom
with seed 7): EAR -> HEAR -> HEART -> HEARTH -> HEARTHS.

## Determinism evidence

Two local runs of the entry program wrote identical trees:

- MAKEFUN_OUTPUT_DIR=/tmp/bloom-out1 node main.ts (exit 0)
- MAKEFUN_OUTPUT_DIR=/tmp/bloom-out2 node main.ts (exit 0)
- dossier.json sha256 both runs:
  8bfeb026bb408a6459a0c0c2f42110ba482cb6b98aeaf8bdca87da280ab0314b
- diff -r of the two output trees: identical. Dossier 462785 bytes.

## Repository

https://github.com/Mahgal/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
(public). Created 2026-12-05T01:26:28Z, after the 2026-12-02T19:40:12Z
opening. Game commit b4a3665cc63a2bfe861440110aa4698df3d26001 pushed;
GitHub API readback matched local HEAD. This BUILD.md is added in a
follow-up documentation commit; game bytes are unchanged by it.

## Kit check

Run from the kit directory against the repository at
b4a3665cc63a2bfe861440110aa4698df3d26001: 4 passed, 1 failed,
14 skipped, 5 checked at submission. The single failure is
transcripts_present (no transcripts uploaded yet), which is expected
before bundling. Passes include competition_open, snapshot,
license_osi and entrypoint.

## Bundle handoff (parent agent only — not run by this subagent)

After this run completes, bundle from the kit directory following the
established make.fun pattern (see token-radar-01 BUILD.md): bundle the
build sessions with the system prompt file, effort default, provider
meta, MCP none, redacting only the user's personal details (never code,
commands or reasoning), with the Muse usage rows and the user's own
prompt file for this competition, plus the trimmed parent session for
the handed-off prompt chain. Then re-run the kit check with the bundle
and expect transcripts_present to pass, and submit before
2026-12-06T20:00:00Z (max 5 submissions per day; latest counts).
