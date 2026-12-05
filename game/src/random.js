// A small seeded random generator (mulberry32): the same seed deals the same
// seeds and pollen, which is what makes the screenshot scenes repeatable.

/** Return a function giving the next number in [0, 1) for `seed`. */
export function createRandom(seed) {
  let state = seed | 0;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one item from `items` using `random`. */
export function pickOne(random, items) {
  return items[Math.floor(random() * items.length)];
}

/** Shuffle a copy of `items` using `random`. */
export function shuffled(random, items) {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    const held = copy[index];
    copy[index] = copy[swap];
    copy[swap] = held;
  }
  return copy;
}
