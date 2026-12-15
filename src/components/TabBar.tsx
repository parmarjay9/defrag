// The bottom navigation: Today, Library, Profile.
// A plain <nav> with buttons rather than a tabs widget: it switches whole screens, like a
// native app's tab bar, and aria-current tells screen readers which screen is showing.

import { BookOpen, UserRound, Zap, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type Tab = "today" | "library" | "profile";

const TABS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: "today", label: "Today", icon: Zap },
  { id: "library", label: "Library", icon: BookOpen },
  { id: "profile", label: "Profile", icon: UserRound },
];

interface Props {
  active: Tab;
  onChange: (tab: Tab) => void;
  todayLeft: number; // unrated cards left today, shown as a badge
}

export default function TabBar({ active, onChange, todayLeft }: Props) {
  return (
    <nav aria-label="Main" className="shrink-0 border-t bg-background/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-md">
      <ul className="grid grid-cols-3">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = id === active;
          const badge = id === "today" && todayLeft > 0 ? todayLeft : null;
          return (
            <li key={id}>
              <button
                onClick={() => onChange(id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex w-full flex-col items-center gap-1 pt-2 pb-1.5 text-[11px] font-medium transition-colors duration-150",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {/* No slide animation between tabs: people switch tabs constantly, so it's instant */}
                <span
                  className={cn(
                    "relative flex h-7 w-14 items-center justify-center rounded-full transition-[background-color,color,transform] duration-150 ease-(--ease-out) active:scale-[0.94]",
                    isActive && "bg-primary/15 text-primary",
                  )}
                >
                  <Icon className="size-5" strokeWidth={isActive ? 2.25 : 1.75} />
                  {badge !== null && (
                    <span
                      className="absolute -top-1 right-1.5 min-w-4 rounded-full bg-primary px-1 text-center text-[10px] leading-4 font-semibold text-primary-foreground tabular-nums"
                      aria-label={`${badge} cards left today`}
                    >
                      {badge}
                    </span>
                  )}
                </span>
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
