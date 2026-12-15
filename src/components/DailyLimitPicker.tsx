// "How many cards a day" control: a big animated number plus a slider.
// NumberFlow animates the digits when the value changes instead of the text just swapping.

import NumberFlow from "@number-flow/react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

export const MIN_CARDS = 5;
export const MAX_CARDS = 10;

interface Props {
  value: number;
  onChange: (n: number) => void;
  size?: "lg" | "sm";
  className?: string;
}

export default function DailyLimitPicker({ value, onChange, size = "lg", className }: Props) {
  const minutes = Math.max(1, Math.round(value * 0.6)); // a card takes about 35 seconds
  const ticks = Array.from({ length: MAX_CARDS - MIN_CARDS + 1 }, (_, i) => MIN_CARDS + i);

  return (
    <div className={className}>
      <div className={cn("flex items-baseline gap-2", size === "lg" ? "justify-center" : "justify-between")}>
        <span className="flex items-baseline gap-2">
          <NumberFlow
            value={value}
            className={cn(
              "font-semibold tracking-tight text-primary tabular-nums",
              size === "lg" ? "text-6xl" : "text-3xl",
            )}
          />
          <span className={cn("text-muted-foreground", size === "lg" ? "text-lg" : "text-sm")}>cards a day</span>
        </span>
        {size === "sm" && <span className="text-sm text-muted-foreground">about {minutes} min</span>}
      </div>
      {size === "lg" && (
        <p className="mt-1 text-center text-sm text-muted-foreground">about {minutes} minutes a day</p>
      )}

      <Slider
        min={MIN_CARDS}
        max={MAX_CARDS}
        step={1}
        value={[value]}
        onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : (v as number))}
        aria-label="Cards per day"
        className={size === "lg" ? "mt-6" : "mt-4"}
      />
      {/* Tappable tick labels: easier than dragging for a one-step change */}
      <div className="mt-2 flex justify-between">
        {ticks.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            aria-label={`${n} cards a day`}
            className={cn(
              "-mx-2 h-9 w-9 text-sm tabular-nums transition-colors duration-150",
              n === value ? "font-semibold text-foreground" : "text-muted-foreground",
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
