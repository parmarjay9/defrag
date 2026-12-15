// The Profile tab: who you are, how you're doing, and your settings.

import { useState, type ReactNode } from "react";
import NumberFlow from "@number-flow/react";
import { toast } from "sonner";
import { Flame } from "lucide-react";
import type { CardProgress, Settings, TopicId } from "@/types";
import type { History } from "@/lib/history";
import { formatDay } from "@/lib/dates";
import { DIFFICULTY_LABEL, planStatus } from "@/lib/plan";
import { STRONG_BOX } from "@/lib/library";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import TopicPicker from "./TopicPicker";
import DailyLimitPicker from "./DailyLimitPicker";

interface Props {
  settings: Settings;
  history: History;
  progress: Record<string, CardProgress>;
  streak: number;
  today: string;
  onSave: (s: Settings) => void;
  onReset: () => void;
}

const STAGE_LABEL = { 1: "Basics", 2: "Basics + core", 3: "All levels" } as const;

export default function Profile({ settings, history, progress, streak, today, onSave, onReset }: Props) {
  const [name, setName] = useState(settings.name);
  const [topics, setTopics] = useState<TopicId[]>(settings.topics);
  const [limit, setLimit] = useState(settings.dailyLimit);

  const plan = planStatus(settings.startedOn, today);
  const seen = Object.keys(history).length;
  const strong = Object.values(progress).filter((p) => p.box >= STRONG_BOX).length;

  const trimmed = name.trim();
  const dirty =
    trimmed !== settings.name ||
    limit !== settings.dailyLimit ||
    topics.length !== settings.topics.length ||
    topics.some((t) => !settings.topics.includes(t));
  const valid = trimmed.length > 0 && topics.length > 0;

  const save = () => {
    onSave({ ...settings, name: trimmed, topics, dailyLimit: limit });
    toast.success("Settings saved", { description: "Today's remaining cards were updated." });
  };

  return (
    <div className="h-full overflow-y-auto overscroll-contain px-5 pt-[calc(env(safe-area-inset-top,0px)+20px)] pb-10">
      <header className="flex items-center gap-4">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xl font-semibold text-primary uppercase">
          {settings.name.charAt(0)}
        </span>
        <div className="min-w-0">
          <h1 className="truncate text-[28px] leading-tight font-bold tracking-[-0.02em]">{settings.name}</h1>
          <p className="text-sm text-muted-foreground">Learning since {formatDay(settings.startedOn)}</p>
        </div>
      </header>

      <section className="mt-6 grid grid-cols-3 gap-2" aria-label="Stats">
        <StatTile value={streak} label="day streak" icon={<Flame className="size-3.5 text-primary" />} />
        <StatTile value={seen} label="cards seen" />
        <StatTile value={strong} label="strong" />
      </section>

      <section className="mt-3 rounded-2xl border bg-card p-4" aria-label="Learning plan">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[15px] font-medium">
            Week {plan.week} · {STAGE_LABEL[plan.cap]}
          </span>
          <span className="text-xs text-muted-foreground tabular-nums">Day {plan.day}</span>
        </div>
        <Progress value={plan.next ? Math.round(plan.next.progress * 100) : 100} className="mt-3" aria-label="Progress to the next level" />
        <p className="mt-2 text-[13px] text-muted-foreground">
          {plan.next
            ? `${DIFFICULTY_LABEL[plan.next.cap]} cards unlock in ${plan.next.inDays} day${plan.next.inDays === 1 ? "" : "s"}.`
            : "Every level is unlocked. Reviews now pick from all difficulties."}
        </p>
      </section>

      <section className="mt-9" aria-labelledby="settings-heading">
        <h2 id="settings-heading" className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Settings
        </h2>

        <div className="mt-4 space-y-2">
          <Label htmlFor="profile-name">Name</Label>
          <Input
            id="profile-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
            autoComplete="given-name"
            autoCapitalize="words"
            enterKeyHint="done"
            className="h-12 rounded-xl px-4 text-base md:text-base"
          />
        </div>

        <div className="mt-7">
          <Label>Topics</Label>
          <TopicPicker value={topics} onChange={setTopics} className="mt-1" />
        </div>

        <div className="mt-7">
          <Label>Cards per day</Label>
          <DailyLimitPicker value={limit} onChange={setLimit} size="sm" className="mt-3" />
        </div>

        <Button disabled={!dirty || !valid} onClick={save} className="mt-7 h-12 w-full rounded-xl text-base">
          {!valid && dirty ? (trimmed ? "Pick at least one topic" : "Add your name") : "Save changes"}
        </Button>
      </section>

      <section className="mt-10 border-t pt-6">
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive" className="h-11 w-full rounded-xl" />}>
            Reset all progress
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Start over?</AlertDialogTitle>
              <AlertDialogDescription>
                This erases your name, streak, library and every card's spaced repetition progress on this device. It
                can't be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="h-10">Keep my progress</AlertDialogCancel>
              <AlertDialogAction variant="destructive" className="h-10" onClick={onReset}>
                Erase everything
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    </div>
  );
}

function StatTile({ value, label, icon }: { value: number; label: string; icon?: ReactNode }) {
  return (
    <div className="rounded-2xl border bg-card px-3 py-3.5">
      <div className="flex items-center gap-1 text-2xl font-bold tabular-nums">
        <NumberFlow value={value} />
        {icon}
      </div>
      <div className="mt-0.5 text-[12px] text-muted-foreground">{label}</div>
    </div>
  );
}
