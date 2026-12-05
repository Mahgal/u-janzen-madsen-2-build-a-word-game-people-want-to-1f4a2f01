// Bloomword's rules and state, with no drawing in it: the seed word, the
// pollen dealt each turn, insertion scoring, hearts, streak and the two
// endings (bloom at seven letters, wilt at no hearts or a dead end).
import { BLOOM_LENGTH, SEED_WORDS, allGrowths, insertLetter, isGrowth, letterRarityPoints, waysToGrow } from './words.js';
import { pickOne, shuffled } from './random.js';

export const HEARTS_PER_ROUND = 3;
export const POLLEN_PER_TURN = 3;
export const BLOOM_BONUS = 100;

/** Points for one successful growth: length, letter rarity and streak. */
export function scoreGrowth(newWord, letter, streak) {
  return 10 * newWord.length + letterRarityPoints(letter) + 5 * streak;
}

/**
 * Deal three pollen letters for `word`: at least one can grow it, the rest
 * are a mix of other growing letters and decoys that grow nothing.
 */
export function dealPollen(random, word) {
  const growths = allGrowths(word);
  const growingLetters = [...new Set(growths.map((growth) => growth.letter))];
  if (growingLetters.length === 0) return [];
  const decoyLetters = [];
  for (let code = 65; code <= 90; code += 1) {
    const letter = String.fromCharCode(code);
    if (!growingLetters.includes(letter)) decoyLetters.push(letter);
  }
  const pollen = [pickOne(random, growingLetters)];
  while (pollen.length < POLLEN_PER_TURN) {
    const pool = random() < 0.45 ? growingLetters : decoyLetters;
    const letter = pickOne(random, pool);
    if (!pollen.includes(letter)) pollen.push(letter);
  }
  return shuffled(random, pollen);
}

/** Create one round: a seed word, three hearts, and the first pollen deal. */
export function createRound(random) {
  const seed = pickOne(random, SEED_WORDS);
  const state = {
    word: seed,
    chain: [{ word: seed, letter: null, gap: null, points: 0 }],
    pollen: [],
    selectedPollen: -1,
    chosenGap: -1,
    score: 0,
    hearts: HEARTS_PER_ROUND,
    streak: 0,
    over: false,
    bloomed: false,
    feedback: 'Pick a pollen letter, then pick a gap.',
    feedbackKind: '',
    freshGap: -1,
  };
  state.pollen = dealPollen(random, state.word);
  return state;
}

/** Select pollen by index; selecting again clears the choice. */
export function selectPollen(state, index) {
  state.selectedPollen = state.selectedPollen === index ? -1 : index;
  state.chosenGap = -1;
}

/**
 * Try to insert the selected pollen at `gap`. Returns 'grew', 'wilted'
 * (a non-word), 'bloomed', 'dead-end', 'out-of-hearts' or 'no-pollen'.
 */
export function tryInsert(state, random, gap) {
  if (state.over) return 'over';
  if (state.selectedPollen < 0) return 'no-pollen';
  const letter = state.pollen[state.selectedPollen];
  const attempt = insertLetter(state.word, letter, gap);
  state.selectedPollen = -1;
  state.chosenGap = -1;
  if (!isGrowth(state.word, letter, gap)) {
    state.hearts -= 1;
    state.streak = 0;
    state.freshGap = -1;
    state.feedback = `${attempt} is not a word in the garden. One heart wilts.`;
    state.feedbackKind = 'bad';
    if (state.hearts <= 0) {
      state.over = true;
      return 'out-of-hearts';
    }
    state.pollen = dealPollen(random, state.word);
    return 'wilted';
  }
  const points = scoreGrowth(attempt, letter, state.streak);
  state.streak += 1;
  state.score += points;
  state.word = attempt;
  state.freshGap = gap;
  state.chain.push({ word: attempt, letter, gap, points });
  if (attempt.length >= BLOOM_LENGTH) {
    state.score += BLOOM_BONUS;
    state.over = true;
    state.bloomed = true;
    state.feedback = `${attempt} blooms! +${points} and a ${BLOOM_BONUS} bloom bonus.`;
    state.feedbackKind = 'good';
    return 'bloomed';
  }
  state.feedback = `${attempt} grows! +${points} for inserting ${letter}.`;
  state.feedbackKind = 'good';
  state.pollen = dealPollen(random, state.word);
  if (state.pollen.length === 0) {
    state.over = true;
    state.feedback = `${attempt} cannot grow any further. The garden rests.`;
    return 'dead-end';
  }
  return 'grew';
}

/** Ways the current word can grow, for the hint line. */
export function currentWays(state) {
  return waysToGrow(state.word);
}
