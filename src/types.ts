// Shared types. Keeping them in one file makes the data model easy to explain.

export type TopicId = "ds" | "algo" | "sys" | "os" | "net" | "db" | "oop";

export interface Topic {
  id: TopicId;
  name: string;
  color: string; // used for the chip and the illustration strokes
}

// 1 = basics, 2 = core, 3 = advanced. Drives the "basics first" ramp in lib/plan.ts.
export type Difficulty = 1 | 2 | 3;

// Every card opens as a quiz. The right answer is ALWAYS options[0] in content.ts, which keeps
// the data easy to write and check. lib/quiz.ts shuffles the order on screen.
export interface Quiz {
  question: string;
  options: [string, string, string, string];
}

export interface Card {
  id: string;
  topic: TopicId;
  difficulty: Difficulty;
  title: string;
  summary: string; // one or two sentences
  points: string[]; // 3 key points max, so it stays bite sized
  quiz: Quiz;
  illustration: string; // key into the illustrations map
  videoQuery: string; // YouTube search terms
  videoUrl?: string; // optional: a specific video that overrides the search
}

// The quiz result. "got" = answered correctly (comes back later),
// "fuzzy" = answered wrong (comes back tomorrow). Names kept from v1 so saved data still loads.
export type Rating = "got" | "fuzzy";

// Spaced repetition state for one card (Leitner system)
export interface CardProgress {
  box: number; // 1..5, higher = knows it better
  due: string; // YYYY-MM-DD, the day it should come back
}

export interface Settings {
  name: string; // what the app calls you
  topics: TopicId[];
  dailyLimit: number; // 5..10
  startedOn: string; // YYYY-MM-DD of onboarding, the "day 1" of the difficulty ramp
}

// Today's fixed deck. Stored so closing the site does not reshuffle or lose the day.
export interface DailySession {
  date: string;
  cardIds: string[];
  ratings: Record<string, Rating>;
  answers: Record<string, number>; // option picked per card, as an index into quiz.options (0 = right)
  position: number; // which slide the feed is on, so reopening lands on the same card
}

// One entry per card the user has ever had on screen. This is what the Library tab lists.
// It is separate from CardProgress because a card can be seen without being rated (skipped).
export interface HistoryEntry {
  firstSeen: string; // YYYY-MM-DD
  lastSeen: string; // YYYY-MM-DD
  timesSeen: number; // distinct days it was on screen, not raw scroll events
  lastRating?: Rating;
}

export interface Stats {
  streak: number;
  lastCompleted: string | null; // date the user last reached the end of a deck
}
