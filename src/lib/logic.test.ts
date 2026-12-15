// Unit tests for the pure logic. Run with: npm test
// These functions have no React and no browser APIs, which is why they are easy to test.

import { afterEach, describe, expect, it, vi } from "vitest";
import { addDays, daysBetween, greeting } from "./dates";
import { review } from "./srs";
import { buildDeck, rebuildKeepingRated, roundRobin } from "./deck";
import { completeDay, currentStreak } from "./streak";
import { difficultyCap, planStatus } from "./plan";
import { recordRating, recordView } from "./history";
import { backLabel, dueLabel, libraryItems, matchesFilter, searchItems } from "./library";
import { isCorrect, optionOrder, seededRandom } from "./quiz";
import { releaseVelocity, rubberBand, settleIndex } from "./pager";
import { load, migrateOldKeys } from "./storage";
import type { Card, CardProgress, Difficulty, Settings } from "../types";

const card = (id: string, topic: Card["topic"] = "ds", difficulty: Difficulty = 1): Card => ({
  id,
  topic,
  difficulty,
  title: id,
  summary: "",
  points: [],
  quiz: { question: "", options: ["right", "a", "b", "c"] },
  illustration: "",
  videoQuery: "",
});

const settings = (over: Partial<Settings> = {}): Settings => ({
  name: "Jay",
  topics: ["ds"],
  dailyLimit: 3,
  startedOn: "2026-12-01",
  ...over,
});

describe("dates", () => {
  it("adds days across month and year boundaries", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });
  it("counts whole days between two dates, including across DST changes", () => {
    expect(daysBetween("2026-12-01", "2026-12-08")).toBe(7);
    expect(daysBetween("2026-03-01", "2026-04-01")).toBe(31);
    expect(daysBetween("2026-12-08", "2026-12-01")).toBe(-7);
  });
  it("greets by time of day", () => {
    expect(greeting(8)).toBe("Good morning");
    expect(greeting(13)).toBe("Good afternoon");
    expect(greeting(21)).toBe("Good evening");
  });
});

describe("plan (difficulty ramp)", () => {
  it("is easy-only in week 1, adds medium in week 2, everything from week 3", () => {
    expect(difficultyCap("2026-12-01", "2026-12-01")).toBe(1);
    expect(difficultyCap("2026-12-01", "2026-12-07")).toBe(1); // day 7 is still week 1
    expect(difficultyCap("2026-12-01", "2026-12-08")).toBe(2);
    expect(difficultyCap("2026-12-01", "2026-12-15")).toBe(3);
  });
  it("reports the day, week and countdown to the next unlock", () => {
    expect(planStatus("2026-12-01", "2026-12-03")).toEqual({
      day: 3,
      week: 1,
      cap: 1,
      next: { cap: 2, inDays: 5, progress: 3 / 7 },
    });
    expect(planStatus("2026-12-01", "2027-01-30").next).toBeNull();
  });
});

describe("review (Leitner)", () => {
  it("sends a new card answered right to box 2, back in 3 days", () => {
    expect(review(undefined, "got", "2026-12-01")).toEqual({ box: 2, due: "2026-12-04" });
  });
  it("brings a wrong answer back sooner than a right one, always", () => {
    for (const box of [undefined, 1, 2, 3, 4, 5]) {
      const prev = box ? { box, due: "x" } : undefined;
      const wrong = review(prev, "fuzzy", "2026-12-01").due;
      const right = review(prev, "got", "2026-12-01").due;
      expect(wrong).toBe("2026-12-02");
      expect(right > wrong).toBe(true);
    }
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
    const deck = buildDeck(cards, settings(), {}, today, noShuffle);
    expect(deck).toHaveLength(3);
    expect(deck).not.toContain("z");
  });

  it("puts due reviews before new cards", () => {
    const progress: Record<string, CardProgress> = {
      c: { box: 2, due: "2026-11-30" },
      d: { box: 1, due: "2026-12-05" }, // not due yet
    };
    const deck = buildDeck(cards, settings({ dailyLimit: 4 }), progress, today, noShuffle);
    expect(deck[0]).toBe("c");
    expect(deck[deck.length - 1]).toBe("d"); // not-due cards only fill leftover space
  });

  it("only introduces easy new cards in week 1, unless there is nothing else", () => {
    const mixed = [card("hard", "ds", 3), card("med", "ds", 2), card("easy1"), card("easy2")];
    const deck = buildDeck(mixed, settings({ dailyLimit: 2 }), {}, today, noShuffle);
    expect(deck.sort()).toEqual(["easy1", "easy2"]);
    // Asking for more cards than there are easy ones: harder cards fill the gap, easiest first
    const bigger = buildDeck(mixed, settings({ dailyLimit: 4 }), {}, today, noShuffle);
    expect(bigger.slice(2)).toEqual(["med", "hard"]);
  });

  it("prefers a not-yet-due easy review over a new card above the cap", () => {
    const mixed = [card("med", "ds", 2), card("easy")];
    const progress = { easy: { box: 2, due: "2026-12-04" } };
    expect(buildDeck(mixed, settings({ dailyLimit: 1 }), progress, today, noShuffle)).toEqual(["easy"]);
  });

  it("lets medium cards in from week 2", () => {
    const mixed = [card("hard", "ds", 3), card("med", "ds", 2)];
    const week2 = settings({ dailyLimit: 1, startedOn: "2026-11-20" });
    expect(buildDeck(mixed, week2, {}, today, noShuffle)).toEqual(["med"]);
  });
});

describe("buildDeck: basics first, every topic", () => {
  const today = "2026-12-01";
  const keepOrder = () => 0.999;

  it("keeps each topic's teaching order instead of shuffling inside a topic", () => {
    const cards = [card("arrays"), card("stacks"), card("hashing")];
    const reverseIfShuffled = () => 0; // a random() that would reorder anything it touched
    const deck = buildDeck(cards, settings({ dailyLimit: 3 }), {}, today, reverseIfShuffled);
    expect(deck).toEqual(["arrays", "stacks", "hashing"]);
  });

  it("takes the first basics of every topic before second ones", () => {
    const cards = [card("ds1"), card("ds2"), card("net1", "net"), card("net2", "net")];
    const deck = buildDeck(cards, settings({ topics: ["ds", "net"], dailyLimit: 2 }), {}, today, keepOrder);
    expect(deck.sort()).toEqual(["ds1", "net1"]);
  });

  it("finishes every topic's basics before any core card", () => {
    const cards = [card("ds1"), card("ds2", "ds", 2), card("net1", "net"), card("net2", "net")];
    const deck = buildDeck(
      cards,
      settings({ topics: ["ds", "net"], dailyLimit: 4, startedOn: "2026-11-01" }),
      {},
      today,
      keepOrder,
    );
    expect(deck.indexOf("ds2")).toBe(3);
  });

  it("round robins across lists", () => {
    expect(roundRobin([["a1", "a2"], ["b1"], ["c1", "c2"]])).toEqual(["a1", "b1", "c1", "a2", "c2"]);
  });
});

describe("quiz", () => {
  it("shows every option exactly once", () => {
    expect([...optionOrder("hash-map")].sort()).toEqual([0, 1, 2, 3]);
  });
  it("shows the same order every time for the same card (survives a reload)", () => {
    expect(optionOrder("hash-map")).toEqual(optionOrder("hash-map"));
    expect(seededRandom(42)()).toBe(seededRandom(42)());
  });
  it("does not always put the right answer in the same slot", () => {
    const ids = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l"];
    const slots = new Set(ids.map((id) => optionOrder(id).indexOf(0)));
    expect(slots.size).toBeGreaterThan(2);
  });
  it("treats option 0 as the right answer", () => {
    expect(isCorrect(0)).toBe(true);
    expect(isCorrect(2)).toBe(false);
  });
});

describe("pager", () => {
  const h = 600;
  it("stays put on a short slow drag", () => {
    expect(settleIndex(2, 10, -50, -0.1, h)).toBe(2);
  });
  it("moves one card on a long drag or a quick flick", () => {
    expect(settleIndex(2, 10, -200, -0.1, h)).toBe(3);
    expect(settleIndex(2, 10, -40, -0.8, h)).toBe(3);
    expect(settleIndex(2, 10, 200, 0.1, h)).toBe(1);
  });
  it("never moves more than one card, however hard the flick", () => {
    expect(settleIndex(2, 10, -1500, -9, h)).toBe(3);
  });
  it("ignores a flick that goes against the drag", () => {
    expect(settleIndex(2, 10, -40, 0.8, h)).toBe(2);
  });
  it("stops at the first and last card", () => {
    expect(settleIndex(0, 10, 300, 1, h)).toBe(0);
    expect(settleIndex(9, 10, -300, -1, h)).toBe(9);
  });
  it("rubber bands: moves less than the finger and never more than the screen", () => {
    expect(Math.abs(rubberBand(-100, h))).toBeLessThan(100);
    expect(Math.abs(rubberBand(-100000, h))).toBeLessThan(h);
    expect(rubberBand(50, h)).toBeGreaterThan(0);
  });
  it("measures release speed over the last 100 ms only", () => {
    const samples = [
      { y: 0, t: 0 },
      { y: 10, t: 300 }, // slow start, ignored
      { y: 60, t: 350 },
      { y: 110, t: 400 },
    ];
    expect(releaseVelocity(samples)).toBe(1); // (110 - 10) / (400 - 300)
    expect(releaseVelocity([{ y: 0, t: 0 }])).toBe(0);
  });
});

describe("history", () => {
  it("counts a card once per day and keeps the first seen date", () => {
    let h = recordView({}, "a", "2026-12-01");
    const same = recordView(h, "a", "2026-12-01");
    expect(same).toBe(h); // same object, so React skips the re-render
    h = recordView(h, "a", "2026-12-03");
    expect(h.a).toEqual({ firstSeen: "2026-12-01", lastSeen: "2026-12-03", timesSeen: 2 });
  });
  it("stores the latest rating and marks the card as seen", () => {
    const h = recordRating({}, "a", "fuzzy", "2026-12-01");
    expect(h.a).toEqual({
      firstSeen: "2026-12-01",
      lastSeen: "2026-12-01",
      timesSeen: 1,
      lastRating: "fuzzy",
    });
    expect(recordRating(h, "a", "got", "2026-12-01").a.lastRating).toBe("got");
  });
});

describe("library", () => {
  const cards = [card("a"), card("b"), card("c")];
  const history = {
    a: { firstSeen: "2026-12-01", lastSeen: "2026-12-01", timesSeen: 1, lastRating: "fuzzy" as const },
    b: { firstSeen: "2026-12-01", lastSeen: "2026-12-03", timesSeen: 2, lastRating: "got" as const },
  };
  const progress = { a: { box: 1, due: "2026-12-02" }, b: { box: 3, due: "2026-12-10" } };

  it("lists only seen cards, most recent first", () => {
    expect(libraryItems(cards, history, progress).map((i) => i.card.id)).toEqual(["b", "a"]);
  });
  it("filters by due, shaky and strong", () => {
    const items = libraryItems(cards, history, progress);
    const ids = (f: Parameters<typeof matchesFilter>[1]) =>
      items.filter((i) => matchesFilter(i, f, "2026-12-03")).map((i) => i.card.id);
    expect(ids("due")).toEqual(["a"]);
    expect(ids("shaky")).toEqual(["a"]);
    expect(ids("strong")).toEqual(["b"]);
  });
  it("searches titles, case insensitive", () => {
    const items = libraryItems([{ ...card("x"), title: "Hash Map" }], { x: history.a }, {});
    expect(searchItems(items, "hash")).toHaveLength(1);
    expect(searchItems(items, "trie")).toHaveLength(0);
  });
  it("describes when a card comes back", () => {
    expect(dueLabel(undefined, "2026-12-01")).toBe("Not answered");
    expect(dueLabel({ box: 1, due: "2026-11-30" }, "2026-12-01")).toBe("Due today");
    expect(dueLabel({ box: 1, due: "2026-12-02" }, "2026-12-01")).toBe("Due tomorrow");
    expect(dueLabel({ box: 3, due: "2026-12-08" }, "2026-12-01")).toBe("Due in 7 days");
  });
  it("says when a just-answered card comes back", () => {
    expect(backLabel({ box: 1, due: "2026-12-02" }, "2026-12-01")).toBe("Back tomorrow");
    expect(backLabel({ box: 2, due: "2026-12-04" }, "2026-12-01")).toBe("Back in 3 days");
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

describe("storage rename (Bytes -> defrag)", () => {
  // Tests run in Node, which has no localStorage: a Map stands in for it
  function fakeStorage(initial: Record<string, string>) {
    const data = new Map(Object.entries(initial));
    const fake = {
      getItem: (k: string) => data.get(k) ?? null,
      setItem: (k: string, v: string) => void data.set(k, v),
      removeItem: (k: string) => void data.delete(k),
    };
    // Object.keys(localStorage) lists the stored keys in a browser; a Proxy does the same here
    vi.stubGlobal("localStorage", new Proxy(fake, { ownKeys: () => [...data.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) }));
    return data;
  }
  afterEach(() => vi.unstubAllGlobals());

  it("moves data saved under the old name to the new one", () => {
    const data = fakeStorage({ "bytes:v1:settings": '{"name":"Jay"}', "other-app": "x" });
    migrateOldKeys();
    expect(load("settings", null)).toEqual({ name: "Jay" });
    expect(data.has("bytes:v1:settings")).toBe(false);
    expect(data.get("other-app")).toBe("x"); // other sites' keys are left alone
  });

  it("never overwrites newer data with old data", () => {
    fakeStorage({ "bytes:v1:settings": '{"name":"Old"}', "defrag:v1:settings": '{"name":"New"}' });
    migrateOldKeys();
    expect(load("settings", null)).toEqual({ name: "New" });
  });
});
