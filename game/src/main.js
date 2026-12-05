// Boot and input: mouse clicks and keyboard both drive the same two
// choices (pick a pollen letter, pick a gap). ?seed=N fixes the deal;
// ?shot=howto|play|near|bloom stages that scene through the real rules
// and sets window.__shotReady for a screenshot.
import { createRandom } from './random.js';
import { allGrowths } from './words.js';
import { createRound, dealPollen, selectPollen, tryInsert } from './game.js';
import { renderEnd, renderPlay, showScreen } from './render.js';

const BEST_KEY = 'bloomword.best';
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
const random = createRandom(seed);

let best = 0;
try {
  best = Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
} catch {
  best = 0;
}

let state = createRound(random);
let screen = 'howto';

function saveBest() {
  if (state.score <= best) return;
  best = state.score;
  try {
    window.localStorage.setItem(BEST_KEY, String(best));
  } catch {
    // Storage can be off: the best score then lasts this visit only.
  }
}

function paint() {
  if (screen === 'play') renderPlay(state, best, handlers);
  else if (screen === 'end') renderEnd(state, best);
  else renderPlay(state, best, handlers);
}

function startRound() {
  state = createRound(random);
  screen = 'play';
  showScreen('play');
  paint();
}

function finishRound() {
  saveBest();
  screen = 'end';
  showScreen('end');
  paint();
}

const handlers = {
  onPollen(index) {
    if (screen !== 'play' || state.over) return;
    selectPollen(state, index);
    state.chosenGap = state.selectedPollen >= 0 ? 0 : -1;
    paint();
  },
  onGap(gap) {
    if (screen !== 'play' || state.over) return;
    if (state.selectedPollen < 0) {
      state.feedback = 'Pick a pollen letter first, then pick a gap.';
      state.feedbackKind = '';
      paint();
      return;
    }
    const outcome = tryInsert(state, random, gap);
    if (outcome === 'bloomed' || outcome === 'dead-end' || outcome === 'out-of-hearts') finishRound();
    else paint();
  },
};

function onKey(event) {
  if (event.key === 'r' || event.key === 'R') {
    startRound();
    return;
  }
  if (screen === 'howto' || screen === 'end') {
    if (event.key === 'Enter' || event.key === ' ') startRound();
    return;
  }
  if (screen !== 'play' || state.over) return;
  if (event.key >= '1' && event.key <= '3') {
    handlers.onPollen(Number(event.key) - 1);
  } else if (event.key === 'ArrowLeft' && state.selectedPollen >= 0) {
    state.chosenGap = Math.max(0, state.chosenGap - 1);
    paint();
  } else if (event.key === 'ArrowRight' && state.selectedPollen >= 0) {
    state.chosenGap = Math.min(state.word.length, state.chosenGap + 1);
    paint();
  } else if (event.key === 'Enter' && state.selectedPollen >= 0) {
    handlers.onGap(Math.max(0, state.chosenGap));
  } else if (event.key === 'Escape') {
    state.selectedPollen = -1;
    state.chosenGap = -1;
    paint();
  }
}

/** Force one growth step for a screenshot scene, through the real rules. */
function stageGrowth(letter, gap) {
  state.pollen = [letter];
  state.selectedPollen = 0;
  tryInsert(state, random, gap);
}

/** Select a pollen letter that grows the staged word, at its growing gap. */
function selectGrowingPollen() {
  const growth = allGrowths(state.word)[0];
  state.selectedPollen = Math.max(0, state.pollen.indexOf(growth.letter));
  state.chosenGap = growth.gap;
}

function stageShot(name) {
  if (name === 'howto') {
    screen = 'howto';
    showScreen('howto');
    paint();
    return;
  }
  state = createRound(random);
  state.word = 'EAR';
  state.chain = [{ word: 'EAR', letter: null, gap: null, points: 0 }];
  state.score = 0;
  state.streak = 0;
  state.hearts = 3;
  state.pollen = dealPollen(random, state.word);
  stageGrowth('H', 0); // EAR -> HEAR
  stageGrowth('T', 4); // HEAR -> HEART
  if (name === 'play') {
    selectGrowingPollen();
    screen = 'play';
    showScreen('play');
    paint();
    return;
  }
  stageGrowth('H', 5); // HEART -> HEARTH
  if (name === 'near') {
    selectGrowingPollen();
    screen = 'play';
    showScreen('play');
    paint();
    return;
  }
  stageGrowth('S', 6); // HEARTH -> HEARTHS, blooms
  saveBest();
  screen = 'end';
  showScreen('end');
  paint();
}

document.getElementById('start-button').addEventListener('click', startRound);
document.getElementById('again-button').addEventListener('click', startRound);
document.getElementById('restart-button').addEventListener('click', startRound);
window.addEventListener('keydown', onKey);

if (shot) {
  stageShot(shot);
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
} else {
  showScreen('howto');
  paint();
}
