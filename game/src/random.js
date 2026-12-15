/**
 * random.js - Seeded Pseudo-Random Number Generator and Helper Utilities
 */

export function createRng(seed = 12345) {
  let s = Math.floor(seed) % 2147483647;
  if (s <= 0) s += 2147483646;

  return function next() {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export function pickRange(rng, min, max) {
  return min + rng() * (max - min);
}

// Alias for floating range helper requested by prompt
export function randomRange(rng, min, max) {
  return pickRange(rng, min, max);
}

export function pickInt(rng, min, max) {
  return Math.floor(pickRange(rng, min, max + 1));
}

export function shuffleArray(rng, arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Helper to choose a random element from an array, deterministic per seed
export function randomChoice(rng, arr) {
  if (!arr || arr.length === 0) return undefined;
  const index = Math.floor(rng() * arr.length);
  return arr[index];
}
