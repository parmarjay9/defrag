// The last "card" in the feed. This is what makes the feed finite.

import type { CardProgress, DailySession, Settings } from "../types";
import { CARDS } from "../data/content";
import { addDays } from "../lib/dates";

interface Props {
  session: DailySession;
  progress: Record<string, CardProgress>;
  settings: Settings;
  streak: number;
  today: string;
  onSettings: () => void;
}

export default function DoneView({ session, progress, settings, streak, today, onSettings }: Props) {
  const ratings = Object.values(session.ratings);
  const got = ratings.filter((r) => r === "got").length;
  const fuzzy = ratings.filter((r) => r === "fuzzy").length;
  const skipped = session.cardIds.length - ratings.length;

  const tomorrow = addDays(today, 1);
  const dueTomorrow = CARDS.filter(
    (c) => settings.topics.includes(c.topic) && progress[c.id] && progress[c.id].due <= tomorrow,
  ).length;
  const unseen = CARDS.filter((c) => settings.topics.includes(c.topic) && !progress[c.id]).length;

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/15 text-4xl text-accent">✓</div>
      <h2 className="mt-5 text-[28px] font-bold tracking-tight">Done for today</h2>
      <p className="mt-2 text-[15px] text-muted">That's the whole feed. No endless scroll here.</p>

      <div className="mt-8 grid w-full max-w-xs grid-cols-3 gap-3">
        <Stat value={got} label="got it" color="#7cf0c5" />
        <Stat value={fuzzy} label="fuzzy" color="#ffb86b" />
        <Stat value={streak} label="day streak" color="#e8ebf2" />
      </div>

      <p className="mt-8 max-w-xs text-[14px] leading-relaxed text-muted">
        {fuzzy > 0 && "Fuzzy cards come back tomorrow. "}
        {dueTomorrow > 0 ? `${dueTomorrow} review${dueTomorrow === 1 ? "" : "s"} due tomorrow` : "No reviews due tomorrow"}
        {unseen > 0 ? `, ${unseen} new card${unseen === 1 ? "" : "s"} left to learn.` : "."}
        {skipped > 0 && ` You skipped ${skipped} without rating, they stay in the pool.`}
      </p>

      <button onClick={onSettings} className="mt-10 rounded-full border border-line px-5 py-2.5 text-[14px] text-muted">
        Change topics or daily limit
      </button>
    </div>
  );
}

function Stat({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div className="rounded-2xl border border-line bg-panel py-4">
      <div className="text-2xl font-bold" style={{ color }}>
        {value}
      </div>
      <div className="mt-1 text-[12px] text-muted">{label}</div>
    </div>
  );
}
