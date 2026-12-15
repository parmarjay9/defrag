// Topic chips with a "Select all" shortcut. Used in onboarding and on the Profile tab.

import { Check } from "lucide-react";
import type { TopicId } from "@/types";
import { CARDS, TOPICS } from "@/data/content";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";

interface Props {
  value: TopicId[];
  onChange: (topics: TopicId[]) => void;
  className?: string;
}

export default function TopicPicker({ value, onChange, className }: Props) {
  const allSelected = value.length === TOPICS.length;

  const toggle = (id: TopicId) =>
    onChange(value.includes(id) ? value.filter((t) => t !== id) : [...value, id]);

  return (
    <div className={className}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground tabular-nums">
          {value.length} of {TOPICS.length} selected
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="-mr-2 h-9 px-3 text-sm text-primary"
          onClick={() => onChange(allSelected ? [] : TOPICS.map((t) => t.id))}
        >
          {allSelected ? "Clear all" : "Select all"}
        </Button>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        {TOPICS.map((t) => {
          const on = value.includes(t.id);
          const count = CARDS.filter((c) => c.topic === t.id).length;
          return (
            // Base UI's Toggle is a button with aria-pressed, so screen readers announce on/off
            <Toggle
              key={t.id}
              pressed={on}
              onPressedChange={() => toggle(t.id)}
              className={cn(
                "h-auto min-h-14 justify-start gap-2.5 rounded-xl border px-3 py-2.5 text-left whitespace-normal",
                "transition-[transform,background-color,border-color] duration-150 ease-(--ease-out) active:scale-[0.97]",
                "hover:bg-transparent aria-pressed:bg-transparent",
              )}
              style={on ? { borderColor: t.color, backgroundColor: `${t.color}14` } : undefined}
            >
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: t.color }} />
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] leading-tight font-medium text-foreground">{t.name}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">{count} cards</span>
              </span>
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-150",
                  on ? "border-transparent" : "border-input",
                )}
                style={on ? { background: t.color } : undefined}
              >
                {on && <Check className="size-3 text-background" strokeWidth={3} />}
              </span>
            </Toggle>
          );
        })}
      </div>
    </div>
  );
}
