// Checks the rules the app relies on in the learning content (see the top of content.ts).

import { describe, expect, it } from "vitest";
import { CARDS, TOPICS } from "./content";
import { ILLUSTRATIONS } from "../illustrations";

describe("content", () => {
  it("has 100 cards with unique ids", () => {
    expect(CARDS).toHaveLength(100);
    expect(new Set(CARDS.map((c) => c.id)).size).toBe(100);
  });

  it("gives every card a quiz with four different options", () => {
    for (const c of CARDS) {
      expect(c.quiz.question, c.id).not.toBe("");
      expect(new Set(c.quiz.options).size, c.id).toBe(4);
    }
  });

  it("never makes the right answer stand out by length", () => {
    // A right answer much longer than the rest is a tell, and on a phone it is also the only
    // option that wraps to two lines. 10 characters of slack is about one short word.
    for (const c of CARDS) {
      const [right, ...wrong] = c.quiz.options;
      expect(right.length, c.id).toBeLessThanOrEqual(Math.max(...wrong.map((o) => o.length)) + 10);
    }
  });

  it("starts every topic with basics and never gets easier inside a topic", () => {
    for (const t of TOPICS) {
      const levels = CARDS.filter((c) => c.topic === t.id).map((c) => c.difficulty);
      expect(levels[0], t.id).toBe(1);
      expect(levels, t.id).toEqual([...levels].sort());
    }
  });

  it("gives every topic at least five basics, so week one has enough", () => {
    for (const t of TOPICS) {
      expect(CARDS.filter((c) => c.topic === t.id && c.difficulty === 1).length, t.id).toBeGreaterThanOrEqual(5);
    }
  });

  it("has a drawing for every card", () => {
    for (const c of CARDS) expect(ILLUSTRATIONS[c.illustration], c.id).toBeDefined();
  });

  it("never uses an em dash", () => {
    expect(JSON.stringify(CARDS)).not.toContain("\u2014");
  });
});
