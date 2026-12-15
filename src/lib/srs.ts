// Spaced repetition using the Leitner box system.
//
// Every card lives in a box from 1 to 5. Each box has a waiting time.
// Remembered it? The card moves up a box and waits longer before coming back.
// Fuzzy? It drops to box 1 and comes back tomorrow.
// So the things you know well show up rarely, and the shaky ones show up often.

import type { CardProgress, Rating } from "../types";
import { addDays } from "./dates";

// Days to wait before a card in box N comes back (index 0 = box 1)
export const BOX_INTERVALS = [1, 3, 7, 14, 30];
export const MAX_BOX = BOX_INTERVALS.length;

export function review(
  prev: CardProgress | undefined,
  rating: Rating,
  today: string,
): CardProgress {
  const currentBox = prev?.box ?? 0; // 0 = never seen
  const box = rating === "got" ? Math.min(currentBox + 1, MAX_BOX) : 1;
  return { box, due: addDays(today, BOX_INTERVALS[box - 1]) };
}

export function isDue(p: CardProgress, today: string): boolean {
  return p.due <= today;
}
