import type { Stats } from "../types";
import { addDays } from "./dates";

// Called when the user reaches the end of today's deck.
export function completeDay(stats: Stats, today: string): Stats {
  if (stats.lastCompleted === today) return stats; // already counted today
  const continued = stats.lastCompleted === addDays(today, -1);
  return { streak: continued ? stats.streak + 1 : 1, lastCompleted: today };
}

// A streak is still "alive" if the last finished day was today or yesterday.
export function currentStreak(stats: Stats, today: string): number {
  const alive =
    stats.lastCompleted === today || stats.lastCompleted === addDays(today, -1);
  return alive ? stats.streak : 0;
}
