// The Library tab: every card you've seen, searchable and filterable.
// Tapping one opens it in a bottom sheet (shadcn Drawer, built on Base UI's Drawer).

import { useMemo, useState, type ReactNode } from "react";
import { BookOpen, Check, Search } from "lucide-react";
import type { CardProgress } from "@/types";
import { CARDS, topicById } from "@/data/content";
import type { History } from "@/lib/history";
import { formatDay } from "@/lib/dates";
import { DIFFICULTY_LABEL } from "@/lib/plan";
import { correctAnswer } from "@/lib/quiz";
import { dueLabel, libraryItems, matchesFilter, searchItems, type LibraryFilter, type LibraryItem } from "@/lib/library";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { CardIllustration, DifficultyBadge, KeyPoints, StrengthMeter, TopicChip, VideoLink } from "./CardParts";

interface Props {
  history: History;
  progress: Record<string, CardProgress>;
  today: string;
  onOpenToday: () => void;
}

const FILTERS: { id: LibraryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "due", label: "Due" },
  { id: "shaky", label: "Shaky" },
  { id: "strong", label: "Strong" },
];

export default function Library({ history, progress, today, onOpenToday }: Props) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<LibraryFilter>("all");
  // The selected card is kept separately from `open` so the drawer still has content
  // while its closing animation plays.
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const all = useMemo(() => libraryItems(CARDS, history, progress), [history, progress]);
  const searched = useMemo(() => searchItems(all, query), [all, query]);
  const visible = searched.filter((i) => matchesFilter(i, filter, today));
  const count = (f: LibraryFilter) => searched.filter((i) => matchesFilter(i, f, today)).length;
  const selected = all.find((i) => i.card.id === selectedId);

  const openCard = (id: string) => {
    setSelectedId(id);
    setOpen(true);
  };

  return (
    <div className="h-full overflow-y-auto overscroll-contain">
      <header className="sticky top-0 z-10 bg-background/90 px-5 pt-[calc(env(safe-area-inset-top,0px)+16px)] pb-3 backdrop-blur-md">
        <div className="flex items-baseline justify-between">
          <h1 className="text-[28px] font-bold tracking-[-0.02em]">Library</h1>
          <span className="text-sm text-muted-foreground tabular-nums">
            {all.length} {all.length === 1 ? "card" : "cards"} seen
          </span>
        </div>

        {all.length > 0 && (
          <>
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cards"
                enterKeyHint="search"
                aria-label="Search cards"
                className="h-11 rounded-xl pl-10 text-base md:text-base"
              />
            </div>
            <Tabs value={filter} onValueChange={(v) => setFilter(v as LibraryFilter)} className="mt-3">
              <TabsList className="h-10 w-full rounded-xl group-data-horizontal/tabs:h-10">
                {FILTERS.map((f) => (
                  <TabsTrigger key={f.id} value={f.id} className="rounded-lg text-[13px]">
                    {f.label}
                    <span className="text-[11px] opacity-60 tabular-nums">{count(f.id)}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </>
        )}
      </header>

      {all.length === 0 ? (
        <EmptyState
          title="Nothing here yet"
          body="Every card you see in Today lands here, so you can look it up again any time."
          action={
            <Button className="mt-6 h-11 rounded-full px-5" onClick={onOpenToday}>
              Start today's cards
            </Button>
          }
        />
      ) : visible.length === 0 ? (
        <EmptyState
          title="No cards match"
          body={query ? `Nothing in this list matches "${query.trim()}".` : emptyFilterText[filter]}
        />
      ) : (
        <ul className="px-3 pb-6">
          {visible.map((item) => (
            <li key={item.card.id}>
              <LibraryRow item={item} today={today} onOpen={() => openCard(item.card.id)} />
            </li>
          ))}
        </ul>
      )}

      <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
        <DrawerContent>{selected && <CardDetail item={selected} today={today} />}</DrawerContent>
      </Drawer>
    </div>
  );
}

const emptyFilterText: Record<LibraryFilter, string> = {
  all: "",
  due: "Nothing is due today. Spaced repetition will bring cards back when it's time.",
  shaky: "No shaky cards. Any quiz you miss shows up here.",
  strong: "Cards you answer right a few times in a row show up here.",
};

function LibraryRow({ item, today, onOpen }: { item: LibraryItem; today: string; onOpen: () => void }) {
  const topic = topicById[item.card.topic];
  const seen = item.seen.timesSeen === 1 ? "Seen once" : `Seen ${item.seen.timesSeen}×`;
  return (
    <button
      onClick={onOpen}
      className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition-[background-color,transform] duration-150 ease-(--ease-out) active:scale-[0.99] active:bg-muted"
    >
      <span className="size-2.5 shrink-0 rounded-full" style={{ background: topic.color }} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-medium">{item.card.title}</span>
        <span className="mt-0.5 block truncate text-[12px] text-muted-foreground">
          {topic.name} · {DIFFICULTY_LABEL[item.card.difficulty]} · {seen}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1.5">
        <StrengthMeter box={item.progress?.box ?? 0} />
        <span className="text-[11px] text-muted-foreground">{dueLabel(item.progress, today)}</span>
      </span>
    </button>
  );
}

function CardDetail({ item, today }: { item: LibraryItem; today: string }) {
  const { card, seen, progress } = item;
  const rating = seen.lastRating === "got" ? "Correct" : seen.lastRating === "fuzzy" ? "Missed" : "Not answered";
  return (
    <div className="flex min-h-0 flex-col">
      <DrawerHeader className="items-start px-5 pt-3 text-left group-data-[swipe-axis=y]/drawer-popup:text-left">
        <div className="flex items-center gap-2">
          <TopicChip card={card} />
          <DifficultyBadge level={card.difficulty} />
        </div>
        <DrawerTitle className="mt-2 text-2xl font-bold tracking-[-0.02em]">{card.title}</DrawerTitle>
        <DrawerDescription className="text-left text-[15px] text-foreground/85">{card.summary}</DrawerDescription>
      </DrawerHeader>

      {/* Its own scroll area: the sheet is capped at the screen height minus a margin */}
      <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pt-4 pb-[calc(env(safe-area-inset-bottom,0px)+24px)]">
        {/* The quiz, answer included: the Library is for reviewing, not testing */}
        <div className="rounded-xl border bg-background/40 px-3 py-2.5 text-[14px]">
          <p className="text-[11px] text-muted-foreground">Quiz</p>
          <p className="mt-0.5">{card.quiz.question}</p>
          <p className="mt-1.5 flex gap-1.5 font-medium text-primary">
            <Check className="mt-0.5 size-4 shrink-0" strokeWidth={3} /> {correctAnswer(card)}
          </p>
        </div>
        <CardIllustration card={card} className="mt-4 aspect-[16/9]" />
        <div className="mt-4">
          <KeyPoints card={card} />
        </div>
        <VideoLink card={card} className="mt-4" />

        <dl className="mt-5 grid grid-cols-2 gap-2 text-[13px]">
          <Fact label="Strength">
            <StrengthMeter box={progress?.box ?? 0} className="mt-1" />
          </Fact>
          <Fact label="Comes back">{dueLabel(progress, today)}</Fact>
          <Fact label="Last answer">{rating}</Fact>
          <Fact label="First seen">{formatDay(seen.firstSeen)}</Fact>
        </dl>
      </div>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border bg-background/40 px-3 py-2.5">
      <dt className="text-[11px] text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium">{children}</dd>
    </div>
  );
}

function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-8 pt-16 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
        <BookOpen className="size-6" />
      </span>
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <p className="mt-1.5 max-w-[32ch] text-[14px] leading-relaxed text-muted-foreground">{body}</p>
      {action}
    </div>
  );
}
