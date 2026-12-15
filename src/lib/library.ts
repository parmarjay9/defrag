// Turns raw history + spaced repetition progress into the list the Library tab shows.

import type { Card, CardProgress, HistoryEntry } from "../types";
import type { History } from "./history";
import { daysBetween } from "./dates";

export type LibraryFilter = "all" | "due" | "shaky" | "strong";

// Box 3+ means remembered three times in a row, with gaps of 1, 3 and 7 days. Call that strong.
export const STRONG_BOX = 3;

export interface LibraryItem {
  card: Card;
  seen: HistoryEntry;
  progress?: CardProgress; // missing if the card was seen but never rated
}

export function matchesFilter(item: LibraryItem, filter: LibraryFilter, today: string): boolean {
  switch (filter) {
    case "all":
      return true;
    case "due":
      return !!item.progress && item.progress.due <= today;
    case "shaky":
      return item.seen.lastRating === "fuzzy";
    case "strong":
      return (item.progress?.box ?? 0) >= STRONG_BOX;
  }
}

// Every seen card, most recently seen first. Cards deleted from content.ts are skipped.
export function libraryItems(
  cards: Card[],
  history: History,
  progress: Record<string, CardProgress>,
): LibraryItem[] {
  return cards
    .filter((c) => history[c.id])
    .map((c) => ({ card: c, seen: history[c.id], progress: progress[c.id] }))
    .sort(
      (a, b) =>
        b.seen.lastSeen.localeCompare(a.seen.lastSeen) || a.card.title.localeCompare(b.card.title),
    );
}

export function searchItems(items: LibraryItem[], query: string): LibraryItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (i) =>
      i.card.title.toLowerCase().includes(q) ||
      i.card.summary.toLowerCase().includes(q) ||
      i.card.points.some((p) => p.toLowerCase().includes(q)),
  );
}

export function dueLabel(progress: CardProgress | undefined, today: string): string {
  if (!progress) return "Not answered";
  const days = daysBetween(today, progress.due);
  if (days <= 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days} days`;
}

// Shown right after a quiz answer: when spaced repetition will bring the card back
export function backLabel(progress: CardProgress | undefined, today: string): string {
  if (!progress) return "";
  const days = daysBetween(today, progress.due);
  if (days <= 1) return "Back tomorrow";
  return `Back in ${days} days`;
}
