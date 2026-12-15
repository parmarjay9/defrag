// Builds the day's deck: a fixed, small list of cards. This is what makes
// the feed finite instead of endless.
//
// Order of priority:
//   1. Cards that are due for review (oldest due date first)
//   2. Brand new cards the user has never seen (shuffled)
//   3. If still short, reviewed cards that are not due yet (soonest first)

import type { Card, CardProgress, Settings } from "../types";
import { isDue } from "./srs";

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

  const fresh = shuffle(
    pool.filter((c) => !progress[c.id]),
    random,
  );

  const notYetDue = pool
    .filter((c) => progress[c.id] && !isDue(progress[c.id], today))
    .sort((a, b) => progress[a.id].due.localeCompare(progress[b.id].due));

  return [...due, ...fresh, ...notYetDue]
    .slice(0, settings.dailyLimit)
    .map((c) => c.id);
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
