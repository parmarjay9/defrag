// The vertical swipe feed.
// Swiping itself is pure CSS (scroll-snap, see index.css). JavaScript only does two things here:
//   1. Tracks which card is on screen (IntersectionObserver) to drive the progress bar
//   2. Scrolls to the next card after you rate one

import { useEffect, useRef, useState } from "react";
import type { CardProgress, DailySession, Rating, Settings } from "../types";
import { CARDS } from "../data/content";
import CardView from "./CardView";
import DoneView from "./DoneView";

interface Props {
  session: DailySession;
  progress: Record<string, CardProgress>;
  settings: Settings;
  streak: number;
  today: string;
  onRate: (id: string, r: Rating) => void;
  onDone: () => void;
  onSettings: () => void;
}

export default function Feed({ session, progress, settings, streak, today, onRate, onDone, onSettings }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const cards = session.cardIds
    .map((id) => CARDS.find((c) => c.id === id))
    .filter((c): c is (typeof CARDS)[number] => Boolean(c));
  const doneIndex = cards.length;

  // IntersectionObserver tells us when a section is mostly visible,
  // which is cheaper and simpler than listening to every scroll event.
  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { root, threshold: 0.6 },
    );
    root.querySelectorAll("section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [cards.length]);

  useEffect(() => {
    // Reaching the end counts toward the streak, as long as at least one card was rated
    if (active === doneIndex && Object.keys(session.ratings).length > 0) onDone();
  }, [active, doneIndex, onDone, session.ratings]);

  const goTo = (i: number) => {
    const target = scrollerRef.current?.querySelector(`section[data-index="${i}"]`);
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleRate = (id: string, i: number, r: Rating) => {
    onRate(id, r);
    setTimeout(() => goTo(i + 1), 350); // short pause so you see your choice register
  };

  return (
    <div className="relative mx-auto h-dvh max-w-md">
      {/* Story-style progress bar, floats above the cards */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center gap-3 bg-gradient-to-b from-ink via-ink/80 to-transparent px-5 pb-3 pt-[calc(env(safe-area-inset-top)+12px)]">
        <div className="flex flex-1 gap-1">
          {cards.map((c, i) => {
            const r = session.ratings[c.id];
            const color = r === "got" ? "#7cf0c5" : r === "fuzzy" ? "#ffb86b" : i <= active ? "#e8ebf2" : "#262c38";
            return <div key={c.id} className="h-1 flex-1 rounded-full transition-colors" style={{ background: color }} />;
          })}
        </div>
        <button
          onClick={onSettings}
          aria-label="Settings"
          className="pointer-events-auto -mr-2 p-2 text-muted active:opacity-60"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
      </div>

      <div ref={scrollerRef} className="feed">
        {cards.map((card, i) => (
          <CardView
            key={card.id}
            card={card}
            index={i}
            total={cards.length}
            rating={session.ratings[card.id]}
            onRate={(r) => handleRate(card.id, i, r)}
            showHint={i === 0 && active === 0 && Object.keys(session.ratings).length === 0}
          />
        ))}
        <section data-index={doneIndex} className="flex">
          <DoneView
            session={session}
            progress={progress}
            settings={settings}
            streak={streak}
            today={today}
            onSettings={onSettings}
          />
        </section>
      </div>
    </div>
  );
}
