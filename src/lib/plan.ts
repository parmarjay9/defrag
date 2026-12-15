// The difficulty ramp: new learners start with the basics, harder cards unlock week by week.
//
//   Week 1 (days 0-6)   basics only
//   Week 2 (days 7-13)  basics + core
//   Week 3 onwards      everything, advanced included
//
// It is a soft cap, not a wall: lib/deck.ts only reaches for a card above the cap
// when there is nothing else left to show, so a deck is never empty.

import type { Difficulty } from "../types";
import { daysBetween } from "./dates";

export const DIFFICULTY_LABEL: Record<Difficulty, string> = { 1: "Basics", 2: "Core", 3: "Advanced" };

// fromDay is days since onboarding (0 = the first day)
export const RAMP: { fromDay: number; cap: Difficulty }[] = [
  { fromDay: 0, cap: 1 },
  { fromDay: 7, cap: 2 },
  { fromDay: 14, cap: 3 },
];

export function dayIndex(startedOn: string, today: string): number {
  return Math.max(0, daysBetween(startedOn, today));
}

export function difficultyCap(startedOn: string, today: string): Difficulty {
  const day = dayIndex(startedOn, today);
  let cap: Difficulty = 1;
  for (const step of RAMP) if (day >= step.fromDay) cap = step.cap;
  return cap;
}

export interface PlanStatus {
  day: number; // 1-based, for display ("Day 3")
  week: number; // 1-based
  cap: Difficulty;
  next: { cap: Difficulty; inDays: number; progress: number } | null; // null once everything is unlocked
}

export function planStatus(startedOn: string, today: string): PlanStatus {
  const day = dayIndex(startedOn, today);
  const cap = difficultyCap(startedOn, today);
  const currentStep = RAMP.filter((s) => day >= s.fromDay).at(-1) ?? RAMP[0];
  const nextStep = RAMP.find((s) => s.fromDay > day);
  return {
    day: day + 1,
    week: Math.floor(day / 7) + 1,
    cap,
    next: nextStep
      ? {
          cap: nextStep.cap,
          inDays: nextStep.fromDay - day,
          // how far through the current stage we are, counting today, so day 1 of 7 is 1/7 (never an empty bar)
          progress: (day - currentStep.fromDay + 1) / (nextStep.fromDay - currentStep.fromDay),
        }
      : null,
  };
}
