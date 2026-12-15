// The last "card" in the feed. This is what makes the feed finite.

import { BookOpen, Check } from "lucide-react";
import type { CardProgress, DailySession, Settings } from "@/types";
import { CARDS } from "@/data/content";
import { addDays } from "@/lib/dates";
import { DIFFICULTY_LABEL, planStatus } from "@/lib/plan";
import { Button } from "@/components/ui/button";

interface Props {
  session: DailySession;
  progress: Record<string, CardProgress>;
  settings: Settings;
  streak: number;
  today: string;
  onOpenLibrary: () => void;
  onOpenProfile: () => void;
}

export default function DoneView({ session, progress, settings, streak, today, onOpenLibrary, onOpenProfile }: Props) {
  const ratings = Object.values(session.ratings);
  const right = ratings.filter((r) => r === "got").length;
  const missed = ratings.filter((r) => r === "fuzzy").length;
  const skipped = session.cardIds.length - ratings.length;

  const tomorrow = addDays(today, 1);
  const inTopics = CARDS.filter((c) => settings.topics.includes(c.topic));
  const dueTomorrow = inTopics.filter((c) => progress[c.id] && progress[c.id].due <= tomorrow).length;
  const unseen = inTopics.filter((c) => !progress[c.id]).length;
  const plan = planStatus(settings.startedOn, today);

  return (
    // Top padding clears the floating greeting bar so nothing hides under it on short phones
    <div className="flex flex-1 flex-col items-center justify-center px-6 pt-[calc(env(safe-area-inset-top,0px)+52px)] pb-4 text-center">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
        <Check className="size-6" strokeWidth={2.5} />
      </div>
      <h2 className="mt-3 max-w-full text-[28px] font-bold tracking-[-0.02em] break-words">
        Nice work, {settings.name}
      </h2>
      <p className="mt-2 text-[15px] text-muted-foreground">That's today's feed. No endless scroll here.</p>

      <div className="mt-5 grid w-full max-w-xs grid-cols-3 gap-3">
        <Stat value={right} label="correct" color="var(--primary)" />
        <Stat value={missed} label="missed" color="var(--destructive)" />
        <Stat value={streak} label="day streak" color="var(--foreground)" />
      </div>

      <p className="mt-5 max-w-xs text-[14px] leading-snug text-muted-foreground">
        {missed > 0 && "Missed ones come back tomorrow, correct ones later. "}
        {dueTomorrow > 0 ? `${dueTomorrow} review${dueTomorrow === 1 ? "" : "s"} due tomorrow` : "No reviews due tomorrow"}
        {unseen > 0 ? `, ${unseen} new card${unseen === 1 ? "" : "s"} to go.` : "."}
        {skipped > 0 && ` ${skipped} skipped, they stay in the pool.`}
        {plan.next &&
          ` ${DIFFICULTY_LABEL[plan.next.cap]} cards unlock in ${plan.next.inDays} day${plan.next.inDays === 1 ? "" : "s"}.`}
      </p>

      <div className="mt-5 flex flex-col items-center gap-1">
        <Button variant="outline" className="h-11 rounded-full px-5 text-[14px]" onClick={onOpenLibrary}>
          <BookOpen data-icon="inline-start" /> Review in your library
        </Button>
        <Button variant="ghost" className="h-10 rounded-full px-4 text-[13px] text-muted-foreground" onClick={onOpenProfile}>
          Change topics or daily cards
        </Button>
      </div>
    </div>
  );
}

function Stat({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div className="rounded-2xl border bg-card py-3">
      <div className="text-2xl font-bold tabular-nums" style={{ color }}>
        {value}
      </div>
      <div className="mt-1 text-[12px] text-muted-foreground">{label}</div>
    </div>
  );
}
