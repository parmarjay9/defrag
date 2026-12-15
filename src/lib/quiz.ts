// Quiz helpers. In content.ts the right answer is always options[0]; on screen the four
// options are shuffled so the position never gives it away.
//
// The shuffle is SEEDED by the card id: the same card always shows the same order.
// Math.random would reshuffle on every render and after a reload, which would be confusing
// (and would break restoring "you picked B" after closing the site).

import type { Card } from "../types";
import { shuffle } from "./deck";

export const CORRECT = 0;

// FNV-1a: turns a string into a 32-bit number. Same string, same number, every time.
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// mulberry32: a tiny pseudo random generator. Given a seed it returns the same sequence of
// numbers between 0 and 1, which is exactly what a repeatable shuffle needs.
export function seededRandom(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Display order for a card's options, e.g. [2, 0, 3, 1] means "show options[2] first".
export function optionOrder(cardId: string): number[] {
  return shuffle([0, 1, 2, 3], seededRandom(hash(cardId)));
}

export function isCorrect(choice: number): boolean {
  return choice === CORRECT;
}

export function correctAnswer(card: Card): string {
  return card.quiz.options[CORRECT];
}
