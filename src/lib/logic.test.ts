// Unit tests for the pure logic. Run with: npm test
// These functions have no React and no browser APIs, which is why they are easy to test.

import { describe, expect, it } from "vitest";
import { addDays } from "./dates";
import { review } from "./srs";
import { buildDeck, rebuildKeepingRated } from "./deck";
import { completeDay, currentStreak } from "./streak";
import type { Card, CardProgress } from "../types";

const card = (id: string, topic: Card["topic"] = "ds"): Card => ({
  id,
  topic,
  title: id,
  summary: "",
  points: [],
  illustration: "",
  videoQuery: "",
});

describe("dates", () => {
  it("adds days across month and year boundaries", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });
});

describe("review (Leitner)", () => {
  it("moves a new card to box 1, due tomorrow, when remembered", () => {
    expect(review(undefined, "got", "2026-12-01")).toEqual({ box: 1, due: "2026-12-02" });
  });
  it("moves up one box and waits longer each time", () => {
    expect(review({ box: 2, due: "x" }, "got", "2026-12-01")).toEqual({
      box: 3,
      due: "2026-12-08",
    });
  });
  it("caps at the top box", () => {
    expect(review({ box: 5, due: "x" }, "got", "2026-12-01").box).toBe(5);
  });
  it("drops back to box 1 when fuzzy", () => {
    expect(review({ box: 4, due: "x" }, "fuzzy", "2026-12-01")).toEqual({
      box: 1,
      due: "2026-12-02",
    });
  });
});

describe("buildDeck", () => {
  const today = "2026-12-01";
  const cards = [card("a"), card("b"), card("c"), card("d"), card("z", "net")];
  const noShuffle = () => 0.999; // keeps order stable for the test

  it("only uses chosen topics and respects the daily limit", () => {
    const deck = buildDeck(cards, { topics: ["ds"], dailyLimit: 3 }, {}, today, noShuffle);
    expect(deck).toHaveLength(3);
    expect(deck).not.toContain("z");
  });

  it("puts due reviews before new cards", () => {
    const progress: Record<string, CardProgress> = {
      c: { box: 2, due: "2026-11-30" },
      d: { box: 1, due: "2026-12-05" }, // not due yet
    };
    const deck = buildDeck(cards, { topics: ["ds"], dailyLimit: 4 }, progress, today, noShuffle);
    expect(deck[0]).toBe("c");
    expect(deck[deck.length - 1]).toBe("d"); // not-due cards only fill leftover space
  });
});

describe("rebuildKeepingRated", () => {
  it("keeps already rated cards first and fills the rest", () => {
    expect(rebuildKeepingRated(["x"], ["a", "x", "b"], 3)).toEqual(["x", "a", "b"]);
  });
});

describe("streak", () => {
  it("grows on consecutive days and resets after a gap", () => {
    let s = completeDay({ streak: 0, lastCompleted: null }, "2026-12-01");
    s = completeDay(s, "2026-12-02");
    expect(s.streak).toBe(2);
    expect(currentStreak(s, "2026-12-03")).toBe(2);
    expect(currentStreak(s, "2026-12-05")).toBe(0);
    expect(completeDay(s, "2026-12-05").streak).toBe(1);
  });
});
