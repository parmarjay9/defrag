// Builds the day's deck: a fixed, small list of cards. This is what makes
// the feed finite instead of endless.
//
// Order of priority:
//   1. Cards that are due for review (oldest due date first)
//   2. New cards at or below this week's difficulty cap, basics first (see below)
//   3. If still short, reviewed cards that are not due yet (soonest first)
//   4. Last resort: new cards above the cap, so a small topic pick never gives an empty deck
//
// "Basics first": content.ts lists each topic's cards in teaching order (arrays before hash maps,
// Big-O before binary search). New cards are taken from the front of every topic's list in turn
// (round robin), then sorted by difficulty, so every topic starts with its basics.

import type { Card, CardProgress, Settings } from "../types";
import { isDue } from "./srs";
import { difficultyCap } from "./plan";

export function shuffle<T>(items: T[], random: () => number = Math.random): T[] {
  // Fisher-Yates: walk backwards, swap each item with a random earlier one
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildDeck(
  cards: Card[],
  settings: Settings,
  progress: Record<string, CardProgress>,
  today: string,
  random: () => number = Math.random,
): string[] {
  const pool = cards.filter((c) => settings.topics.includes(c.topic));

  const due = pool
    .filter((c) => progress[c.id] && isDue(progress[c.id], today))
    .sort((a, b) => progress[a.id].due.localeCompare(progress[b.id].due));

  const cap = difficultyCap(settings.startedOn, today);
  // Which topic goes first is shuffled daily; the order inside a topic never is.
  const queues = shuffle(settings.topics, random).map((t) =>
    pool.filter((c) => c.topic === t && !progress[c.id]),
  );
  // sort() is stable, so cards of equal difficulty keep their round robin order
  const fresh = roundRobin(queues).sort((a, b) => a.difficulty - b.difficulty);
  const freshWithinCap = fresh.filter((c) => c.difficulty <= cap);
  const freshAboveCap = fresh.filter((c) => c.difficulty > cap);

  const notYetDue = pool
    .filter((c) => progress[c.id] && !isDue(progress[c.id], today))
    .sort((a, b) => progress[a.id].due.localeCompare(progress[b.id].due));

  return [...due, ...freshWithinCap, ...notYetDue, ...freshAboveCap]
    .slice(0, settings.dailyLimit)
    .map((c) => c.id);
}

// Takes the first item of every list, then the second of every list, and so on.
// roundRobin([[a1, a2], [b1], [c1, c2]]) -> [a1, b1, c1, a2, c2]
export function roundRobin<T>(lists: T[][]): T[] {
  const out: T[] = [];
  const longest = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < longest; i++) {
    for (const list of lists) if (i < list.length) out.push(list[i]);
  }
  return out;
}

// When settings change mid-day, keep the cards already rated today
// and refill the rest from a freshly built deck.
export function rebuildKeepingRated(
  rated: string[],
  fresh: string[],
  limit: number,
): string[] {
  const kept = rated.slice(0, limit);
  const rest = fresh.filter((id) => !kept.includes(id));
  return [...kept, ...rest].slice(0, limit);
}
