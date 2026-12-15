// All app state lives in this one custom hook.
// Components call it and get back data + actions; they never touch localStorage directly.
// Pattern: useState for the value, useEffect to save it whenever it changes. Every change is
// written to localStorage right away, so closing the tab mid-card loses nothing.

import { useCallback, useEffect, useState } from "react";
import type { CardProgress, DailySession, Settings, Stats } from "../types";
import type { Tab } from "../components/TabBar";
import { CARDS } from "../data/content";
import { buildDeck, rebuildKeepingRated } from "../lib/deck";
import { review } from "../lib/srs";
import { completeDay } from "../lib/streak";
import { todayKey } from "../lib/dates";
import { recordRating, recordView, type History } from "../lib/history";
import { isCorrect } from "../lib/quiz";
import { clearAll, load, requestPersistentStorage, save } from "../lib/storage";

// What onboarding collects. startedOn is added here, not asked for.
export type OnboardingAnswers = Pick<Settings, "name" | "topics" | "dailyLimit">;

function isComplete(s: Partial<Settings> | null): s is Settings {
  return !!s && !!s.name && !!s.startedOn && !!s.topics?.length && !!s.dailyLimit;
}

// Sessions saved by older versions have no answers or position yet: fill them in
function loadSession(): DailySession | null {
  const s = load<Partial<DailySession> | null>("session", null);
  if (!s?.date || !s.cardIds) return null;
  return { date: s.date, cardIds: s.cardIds, ratings: s.ratings ?? {}, answers: s.answers ?? {}, position: s.position ?? 0 };
}

function newSession(date: string, cardIds: string[]): DailySession {
  return { date, cardIds, ratings: {}, answers: {}, position: 0 };
}

export function useAppState() {
  // Settings saved before names existed are incomplete. They don't count as onboarded,
  // but they prefill the onboarding form so nothing the user picked is lost.
  const [savedDraft] = useState(() => load<Partial<Settings> | null>("settings", null));

  // Passing a function to useState means localStorage is read once, on first render only
  const [settings, setSettings] = useState<Settings | null>(() =>
    isComplete(savedDraft) ? savedDraft : null,
  );
  const [progress, setProgress] = useState<Record<string, CardProgress>>(() => load("progress", {}));
  const [history, setHistory] = useState<History>(() => load("history", {}));
  const [stats, setStats] = useState<Stats>(() => load("stats", { streak: 0, lastCompleted: null }));
  const [session, setSession] = useState<DailySession | null>(loadSession);
  const [today, setToday] = useState(todayKey);
  // Even the open tab is remembered, so the app reopens exactly where you left it
  const [tab, setTab] = useState<Tab>(() => load("tab", "today"));

  // Persist each piece whenever it changes. Settings only once onboarding has filled them in,
  // so an old incomplete draft is not overwritten with null before the user finishes.
  useEffect(() => {
    if (settings) save("settings", settings);
  }, [settings]);
  useEffect(() => save("progress", progress), [progress]);
  useEffect(() => save("history", history), [history]);
  useEffect(() => save("stats", stats), [stats]);
  useEffect(() => save("session", session), [session]);
  useEffect(() => save("tab", tab), [tab]);

  // Once someone has onboarded, ask the browser not to clear our storage when space runs low
  const onboarded = settings !== null;
  useEffect(() => {
    if (onboarded) requestPersistentStorage();
  }, [onboarded]);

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
    setSession(newSession(today, buildDeck(CARDS, settings, progress, today)));
    // progress is intentionally left out: rating a card must not rebuild today's deck
  }, [settings, today, session]);

  // The quiz answer IS the spaced repetition rating: right = "got" (box up, comes back later),
  // wrong = "fuzzy" (box 1, comes back tomorrow). One answer per card per day.
  const answer = useCallback(
    (cardId: string, choice: number) => {
      if (!session || session.ratings[cardId]) return;
      const rating = isCorrect(choice) ? "got" : "fuzzy";
      setProgress((p) => ({ ...p, [cardId]: review(p[cardId], rating, today) }));
      setHistory((h) => recordRating(h, cardId, rating, today));
      setSession({
        ...session,
        ratings: { ...session.ratings, [cardId]: rating },
        answers: { ...session.answers, [cardId]: choice },
      });
    },
    [session, today],
  );

  // Which slide the feed is on. Saved so reopening the site lands on the same card.
  const setPosition = useCallback(
    (position: number) => setSession((s) => (s && s.position !== position ? { ...s, position } : s)),
    [],
  );

  // Called by the feed whenever a card is on screen, rated or not. Feeds the Library tab.
  const markSeen = useCallback(
    (cardId: string) => setHistory((h) => recordView(h, cardId, today)),
    [today],
  );

  const updateSettings = useCallback(
    (next: Settings) => {
      setSettings(next);
      // Today's deck changes too, but cards already rated today stay in it
      if (session && session.date === today) {
        const rated = session.cardIds.filter((id) => session.ratings[id]);
        const fresh = buildDeck(CARDS, next, progress, today);
        setSession({ ...session, cardIds: rebuildKeepingRated(rated, fresh, next.dailyLimit) });
      }
    },
    [session, progress, today],
  );

  const completeOnboarding = useCallback(
    (answers: OnboardingAnswers) => {
      // startedOn is "day 1" of the basics-first ramp. Keep an older one if there is one.
      updateSettings({ ...answers, startedOn: savedDraft?.startedOn ?? today });
    },
    [updateSettings, savedDraft, today],
  );

  const markDayComplete = useCallback(() => setStats((s) => completeDay(s, today)), [today]);

  const resetEverything = useCallback(() => {
    clearAll();
    window.location.reload();
  }, []);

  const ready = settings !== null && session !== null && session.date === today;

  return {
    settings,
    savedDraft,
    progress,
    history,
    stats,
    session,
    today,
    ready,
    tab,
    setTab,
    answer,
    setPosition,
    markSeen,
    updateSettings,
    completeOnboarding,
    markDayComplete,
    resetEverything,
  };
}
