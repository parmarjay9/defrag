// The Today tab: a vertical feed of quiz cards, one per screen.
// The swipe itself lives in hooks/usePager.ts. This component lays out the slides and:
//   1. Saves which slide you are on (session.position), so reopening the site lands there
//   2. Tells the app a card was seen, so it lands in the Library
//   3. Counts the day toward your streak when you reach the end

import { useEffect } from "react";
import { Flame } from "lucide-react";
import type { Card, CardProgress, DailySession, Settings } from "@/types";
import { CARDS } from "@/data/content";
import { greeting } from "@/lib/dates";
import { usePager } from "@/hooks/usePager";
import { cn } from "@/lib/utils";
import CardView from "./CardView";
import DoneView from "./DoneView";

interface Props {
  session: DailySession;
  progress: Record<string, CardProgress>;
  settings: Settings;
  streak: number;
  today: string;
  active: boolean;
  onAnswer: (id: string, choice: number) => void;
  onPosition: (index: number) => void;
  onSeen: (id: string) => void;
  onDone: () => void;
  onOpenLibrary: () => void;
  onOpenProfile: () => void;
}

export default function Feed({
  session,
  progress,
  settings,
  streak,
  today,
  active,
  onAnswer,
  onPosition,
  onSeen,
  onDone,
  onOpenLibrary,
  onOpenProfile,
}: Props) {
  const cards = session.cardIds
    .map((id) => CARDS.find((c) => c.id === id))
    .filter((c): c is Card => Boolean(c));
  const doneIndex = cards.length; // the "all done" slide comes after the last card
  const index = Math.min(session.position, doneIndex); // the deck can shrink after a settings change

  const pager = usePager({ count: doneIndex + 1, index, onChange: onPosition, active });

  // The card on screen counts as "seen" (recordView ignores repeats on the same day)
  const activeCardId = cards[index]?.id;
  useEffect(() => {
    if (activeCardId) onSeen(activeCardId);
  }, [activeCardId, onSeen]);

  // Reaching the end counts toward the streak, as long as at least one card was answered
  const answeredCount = Object.keys(session.ratings).length;
  useEffect(() => {
    if (index === doneIndex && answeredCount > 0) onDone();
  }, [index, doneIndex, answeredCount, onDone]);

  return (
    <div className="relative h-full">
      {/* Greeting + story-style progress bar, floats above the cards */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-linear-to-b from-background via-background/90 to-transparent px-5 pt-[calc(env(safe-area-inset-top,0px)+10px)] pb-4">
        <div className="flex items-center justify-between gap-3 text-[13px]">
          <span className="min-w-0 truncate text-muted-foreground">
            {greeting(new Date().getHours())}, <span className="font-medium text-foreground">{settings.name}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1 text-muted-foreground tabular-nums" aria-label={`${streak} day streak`}>
            <Flame className="size-3.5 text-primary" /> {streak}
          </span>
        </div>
        <div className="mt-2 flex gap-1">
          {cards.map((c, i) => {
            const r = session.ratings[c.id];
            const color =
              r === "got" ? "var(--primary)" : r === "fuzzy" ? "var(--destructive)" : i <= index ? "var(--foreground)" : "var(--border)";
            return <div key={c.id} className="h-1 flex-1 rounded-full transition-colors duration-200" style={{ background: color }} />;
          })}
        </div>
      </div>

      {/* touch-none: the browser does no panning here, our pointer handlers do all of it */}
      <div
        ref={pager.viewportRef}
        {...pager.handlers}
        className="h-full touch-none overflow-hidden overscroll-none select-none"
        aria-label="Today's cards"
      >
        <div ref={pager.trackRef} className="h-full will-change-transform">
          {cards.map((card, i) => (
            <Slide key={card.id} current={i === index} label={`Card ${i + 1} of ${cards.length}`}>
              <CardView
                card={card}
                index={i}
                total={cards.length}
                rating={session.ratings[card.id]}
                choice={session.answers[card.id]}
                progress={progress[card.id]}
                today={today}
                onAnswer={(choice) => onAnswer(card.id, choice)}
                onNext={() => pager.go(i + 1)}
              />
            </Slide>
          ))}
          <Slide current={index === doneIndex} label="All done">
            <DoneView
              session={session}
              progress={progress}
              settings={settings}
              streak={streak}
              today={today}
              onOpenLibrary={onOpenLibrary}
              onOpenProfile={onOpenProfile}
            />
          </Slide>
        </div>
      </div>
    </div>
  );
}

// Off-screen slides are inert: no focus, no taps, hidden from screen readers
function Slide({ current, label, children }: { current: boolean; label: string; children: React.ReactNode }) {
  return (
    <section className={cn("flex h-full flex-col")} inert={!current} aria-roledescription="slide" aria-label={label}>
      {children}
    </section>
  );
}
