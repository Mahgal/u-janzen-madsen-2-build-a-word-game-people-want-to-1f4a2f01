# Bloomword — Grow a Word

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Mahgal/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Mahgal/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Most word games shrink, guess or scramble. **Bloomword grows**: insert one
letter into your word to make a new real word, again and again, until it
reaches seven letters and blooms.

## How to play

1. Pick a pollen letter (click it, or press 1–3).
2. Pick a gap in your word (click a gap, or ← → then Enter) to insert it.
3. A real word grows and scores — longer words, rare letters and streaks
   pay more. A non-word costs one of your 3 hearts.
4. Reach 7 letters to bloom. Beware dead ends: some words cannot grow
   further, and the "Ways to grow" hint tells you how open your word is.

Example: `CAT` → insert R → `CART` → insert A → `CARAT`.

## Run it

Serve `game/` with any static HTTP server and open `index.html` — no
install, no network, keyboard and mouse. Locally:

```
node serve.ts
```

then open http://localhost:8080. `?seed=N` fixes the deal.

## Layout

- `game/index.html`, `game/style.css` — page and garden look
- `game/src/words.js` — the word garden, seeds and insertion arithmetic
- `game/src/game.js` — round rules: pollen deals, scoring, hearts, endings
- `game/src/render.js` — DOM rendering of word, gaps, pollen and chain
- `game/src/main.js` — boot, input and screenshot scenes
- `main.ts` — hands the entry in (copies `game/` + `screenshots/`, writes
  `dossier.json` with the vendored make.fun library)

MIT licensed. Built for the make.fun bounty "Build a Word Game People Want
to Play".
