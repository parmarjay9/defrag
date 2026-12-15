// Records which cards the user has seen, for the Library tab.
// Both functions return the SAME object when nothing changed. React compares state by
// reference, so returning the old object means "no update, no re-render". That matters
// because the feed calls recordView every time a card scrolls into view.

import type { HistoryEntry, Rating } from "../types";

export type History = Record<string, HistoryEntry>;

export function recordView(history: History, cardId: string, today: string): History {
  const prev = history[cardId];
  if (prev?.lastSeen === today) return history; // already counted today
  return {
    ...history,
    [cardId]: {
      ...prev,
      firstSeen: prev?.firstSeen ?? today,
      lastSeen: today,
      timesSeen: (prev?.timesSeen ?? 0) + 1,
    },
  };
}

export function recordRating(
  history: History,
  cardId: string,
  rating: Rating,
  today: string,
): History {
  const seen = recordView(history, cardId, today);
  return { ...seen, [cardId]: { ...seen[cardId], lastRating: rating } };
}
