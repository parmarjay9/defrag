// Small building blocks shared by the feed card and the Library detail drawer,
// so a card looks the same wherever it shows up.

import type { Card, Difficulty } from "@/types";
import { topicById, youtubeLink } from "@/data/content";
import { ILLUSTRATIONS } from "@/illustrations";
import { DIFFICULTY_LABEL } from "@/lib/plan";
import { MAX_BOX } from "@/lib/srs";
import { cn } from "@/lib/utils";

export function TopicChip({ card }: { card: Card }) {
  const topic = topicById[card.topic];
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-medium"
      style={{ color: topic.color, background: `${topic.color}1a` }}
    >
      {topic.name}
    </span>
  );
}

export function DifficultyBadge({ level }: { level: Difficulty }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
      {/* 1, 2 or 3 filled bars, like a signal meter */}
      <span className="flex items-end gap-px" aria-hidden>
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={cn("w-[3px] rounded-[1px]", n <= level ? "bg-foreground/80" : "bg-foreground/20")}
            style={{ height: 3 + n * 2 }}
          />
        ))}
      </span>
      {DIFFICULTY_LABEL[level]}
    </span>
  );
}

export function CardIllustration({ card, className }: { card: Card; className?: string }) {
  const Illustration = ILLUSTRATIONS[card.illustration];
  const topic = topicById[card.topic];
  return (
    <div className={cn("rounded-2xl border bg-card/60 p-2", className)}>
      {Illustration && <Illustration c={topic.color} />}
    </div>
  );
}

export function KeyPoints({ card }: { card: Card }) {
  const topic = topicById[card.topic];
  return (
    <ul className="space-y-1">
      {card.points.map((p) => (
        <li key={p} className="flex gap-2 text-[14px] leading-snug">
          <span className="mt-[7px] size-1.5 shrink-0 rounded-full" style={{ background: topic.color }} />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

export function VideoLink({ card, className }: { card: Card; className?: string }) {
  return (
    <a
      href={youtubeLink(card)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "flex items-center gap-2 self-start text-[14px] font-medium text-muted-foreground transition-opacity active:opacity-60",
        className,
      )}
    >
      <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden>
        <rect width="20" height="14" rx="4" fill="#ff3b30" />
        <path d="M8 4l5 3-5 3z" fill="white" />
      </svg>
      Watch a video
    </a>
  );
}

// Five little bars for the Leitner box (0 = seen but never rated)
export function StrengthMeter({ box, className }: { box: number; className?: string }) {
  return (
    <span className={cn("flex gap-0.5", className)} role="img" aria-label={`Strength ${box} of ${MAX_BOX}`}>
      {Array.from({ length: MAX_BOX }, (_, i) => (
        <span key={i} className={cn("h-1.5 w-3 rounded-full", i < box ? "bg-primary" : "bg-input")} />
      ))}
    </span>
  );
}

