// Shared types. Keeping them in one file makes the data model easy to explain.

export type TopicId = "ds" | "algo" | "sys" | "os" | "net" | "db" | "oop";

export interface Topic {
  id: TopicId;
  name: string;
  color: string; // used for the chip and the illustration strokes
}

export interface Card {
  id: string;
  topic: TopicId;
  title: string;
  summary: string; // one or two sentences
  points: string[]; // 3 key points max, so it stays bite sized
  illustration: string; // key into the illustrations map
  videoQuery: string; // YouTube search terms
  videoUrl?: string; // optional: a specific video that overrides the search
}

// "got" = I remembered it, "fuzzy" = I need to see this again soon
export type Rating = "got" | "fuzzy";

// Spaced repetition state for one card (Leitner system)
export interface CardProgress {
  box: number; // 1..5, higher = knows it better
  due: string; // YYYY-MM-DD, the day it should come back
}

export interface Settings {
  topics: TopicId[];
  dailyLimit: number; // 5..10
}

// Today's fixed deck. Stored so a refresh does not reshuffle the day.
export interface DailySession {
  date: string;
  cardIds: string[];
  ratings: Record<string, Rating>;
}

export interface Stats {
  streak: number;
  lastCompleted: string | null; // date the user last reached the end of a deck
}
