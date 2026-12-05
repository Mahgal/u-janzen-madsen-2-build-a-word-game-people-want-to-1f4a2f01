// Drawing only: the round state in, DOM out. The word row shows a gap
// button before, between and after the letter tiles; gaps light up once a
// pollen letter is selected, so the next click is always obvious.
import { BLOOM_LENGTH, letterRarityPoints } from './words.js';
import { currentWays } from './game.js';

function element(id) {
  return document.getElementById(id);
}

/** Show exactly one of the three screens: howto, play or end. */
export function showScreen(name) {
  element('screen-howto').hidden = name !== 'howto';
  element('screen-play').hidden = name !== 'play';
  element('screen-end').hidden = name !== 'end';
}

/** Paint the score, best and hearts in the top bar. */
export function renderHud(state, best) {
  element('hud-score').textContent = String(state.score);
  element('hud-best').textContent = String(Math.max(best, state.score));
  element('hud-hearts').textContent = '♥'.repeat(state.hearts) + '♡'.repeat(Math.max(0, 3 - state.hearts));
}

/** Paint the seven growth petals and the length label. */
export function renderGrowth(state) {
  const petals = element('petals');
  petals.replaceChildren();
  for (let index = 0; index < BLOOM_LENGTH; index += 1) {
    const petal = document.createElement('span');
    petal.className = index < state.word.length ? 'petal filled' : 'petal';
    petals.append(petal);
  }
  element('growth-label').textContent = `${state.word.length} / ${BLOOM_LENGTH} letters`;
}

/** Paint the word tiles and the insertion gaps between them. */
export function renderWord(state, onGap) {
  const row = element('word-row');
  row.replaceChildren();
  const armed = state.selectedPollen >= 0;
  for (let gap = 0; gap <= state.word.length; gap += 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gap' + (armed ? ' armed' : '') + (state.chosenGap === gap ? ' chosen' : '');
    button.textContent = armed ? '+' : '';
    button.setAttribute('aria-label', `Insert at gap ${gap + 1}`);
    button.addEventListener('click', () => onGap(gap));
    row.append(button);
    if (gap < state.word.length) {
      const tile = document.createElement('span');
      tile.className = 'tile' + (state.freshGap === gap ? ' fresh' : '');
      tile.textContent = state.word[gap];
      row.append(tile);
    }
  }
}

/** Paint the three pollen letters with their rarity points. */
export function renderPollen(state, onPollen) {
  const row = element('pollen-row');
  row.replaceChildren();
  state.pollen.forEach((letter, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pollen' + (state.selectedPollen === index ? ' selected' : '');
    const points = letterRarityPoints(letter);
    button.innerHTML = `${letter}<small>${index + 1} · +${points}</small>`;
    button.setAttribute('aria-label', `Pollen letter ${letter}`);
    button.addEventListener('click', () => onPollen(index));
    row.append(button);
  });
}

/** Paint the feedback line, ways-to-grow hint, streak and growth chain. */
export function renderMeta(state) {
  const feedback = element('feedback');
  feedback.textContent = state.feedback;
  feedback.className = state.feedbackKind;
  element('ways').textContent = `Ways to grow: ${currentWays(state)}`;
  element('streak').textContent = `Streak: ${state.streak}`;
  const chain = element('chain');
  chain.replaceChildren();
  state.chain.forEach((step, index) => {
    if (index > 0) {
      const arrow = document.createElement('span');
      arrow.className = 'arrow';
      arrow.textContent = '→';
      chain.append(arrow);
    }
    const chip = document.createElement('span');
    chip.className = 'step';
    if (step.letter === null) chip.textContent = step.word;
    else chip.innerHTML = `${step.word.slice(0, step.gap)}<b>${step.letter}</b>${step.word.slice(step.gap + 1)}`;
    chain.append(chip);
  });
}

/** Paint the whole play screen from the round state. */
export function renderPlay(state, best, handlers) {
  renderHud(state, best);
  renderGrowth(state);
  renderWord(state, handlers.onGap);
  renderPollen(state, handlers.onPollen);
  renderMeta(state);
}

/** Paint the end screen: bloom or wilt, final word, chain and score. */
export function renderEnd(state, best) {
  renderHud(state, best);
  element('end-flower').textContent = state.bloomed ? '🌸' : '🥀';
  element('end-title').textContent = state.bloomed ? 'Bloom!' : 'Wilted';
  element('end-line').textContent = state.bloomed
    ? 'Seven letters. Your word opened like a flower.'
    : state.hearts <= 0
      ? 'Three guesses wilted. The garden keeps your growth.'
      : 'This word could grow no further. A fine garden anyway.';
  const wordRow = element('end-word');
  wordRow.replaceChildren();
  for (const letter of state.word) {
    const tile = document.createElement('span');
    tile.className = 'tile' + (state.bloomed ? ' grown' : '');
    tile.textContent = letter;
    wordRow.append(tile);
  }
  element('end-chain').textContent = state.chain.map((step) => step.word).join(' → ');
  element('end-score').textContent = `Score ${state.score} · Best ${Math.max(best, state.score)}`;
}
