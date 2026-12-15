// All app state lives in this one custom hook.
// Components call it and get back data + actions; they never touch localStorage directly.
// Pattern: useState for the value, useEffect to save it whenever it changes.

import { useCallback, useEffect, useState } from "react";
import type { CardProgress, DailySession, Rating, Settings, Stats } from "../types";
import { CARDS } from "../data/content";
import { buildDeck, rebuildKeepingRated } from "../lib/deck";
import { review } from "../lib/srs";
import { completeDay } from "../lib/streak";
import { todayKey } from "../lib/dates";
import { clearAll, load, save } from "../lib/storage";

export function useAppState() {
  // Passing a function to useState means localStorage is read once, on first render only
  const [settings, setSettings] = useState<Settings | null>(() => load("settings", null));
  const [progress, setProgress] = useState<Record<string, CardProgress>>(() => load("progress", {}));
  const [stats, setStats] = useState<Stats>(() => load("stats", { streak: 0, lastCompleted: null }));
  const [session, setSession] = useState<DailySession | null>(() => load("session", null));
  const [today, setToday] = useState(todayKey);

  // Persist each piece whenever it changes
  useEffect(() => save("settings", settings), [settings]);
  useEffect(() => save("progress", progress), [progress]);
  useEffect(() => save("stats", stats), [stats]);
  useEffect(() => save("session", session), [session]);

  // If the app stays open overnight, pick up the new day when the user comes back to it
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") setToday(todayKey());
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  // Make sure there is a deck for today. A new day means a new deck.
  useEffect(() => {
    if (!settings) return;
    if (session && session.date === today) return;
    setSession({ date: today, cardIds: buildDeck(CARDS, settings, progress, today), ratings: {} });
    // progress is intentionally left out: rating a card must not rebuild today's deck
  }, [settings, today, session]);

  const rate = useCallback(
    (cardId: string, rating: Rating) => {
      if (!session || session.ratings[cardId]) return; // one rating per card per day
      setProgress((p) => ({ ...p, [cardId]: review(p[cardId], rating, today) }));
      setSession({ ...session, ratings: { ...session.ratings, [cardId]: rating } });
    },
    [session, today],
  );

  const updateSettings = useCallback(
    (next: Settings) => {
      setSettings(next);
      if (session && session.date === today) {
        const rated = session.cardIds.filter((id) => session.ratings[id]);
        const fresh = buildDeck(CARDS, next, progress, today);
        setSession({ ...session, cardIds: rebuildKeepingRated(rated, fresh, next.dailyLimit) });
      }
    },
    [session, progress, today],
  );

  const markDayComplete = useCallback(() => setStats((s) => completeDay(s, today)), [today]);

  const resetEverything = useCallback(() => {
    clearAll();
    window.location.reload();
  }, []);

  const ready = settings !== null && session !== null && session.date === today;

  return {
    settings,
    progress,
    stats,
    session,
    today,
    ready,
    rate,
    updateSettings,
    markDayComplete,
    resetEverything,
  };
}
