// Used twice: as onboarding on first launch, and as the settings screen later.

import { useState } from "react";
import type { Settings, TopicId } from "../types";
import { CARDS, TOPICS } from "../data/content";

interface Props {
  initial?: Settings;
  onSave: (s: Settings) => void;
  onCancel?: () => void;
  onReset?: () => void;
}

export default function Setup({ initial, onSave, onCancel, onReset }: Props) {
  const [topics, setTopics] = useState<TopicId[]>(initial?.topics ?? TOPICS.map((t) => t.id));
  const [limit, setLimit] = useState(initial?.dailyLimit ?? 7);
  const [confirmReset, setConfirmReset] = useState(false);
  const isFirstRun = !initial;

  const toggle = (id: TopicId) =>
    setTopics((cur) => (cur.includes(id) ? cur.filter((t) => t !== id) : [...cur, id]));

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-5 pb-[calc(env(safe-area-inset-bottom)+24px)] pt-[calc(env(safe-area-inset-top)+28px)]">
      <h1 className="text-3xl font-bold tracking-tight">
        {isFirstRun ? (
          <>
            Bytes<span className="text-accent">.</span>
          </>
        ) : (
          "Settings"
        )}
      </h1>
      <p className="mt-2 text-[15px] text-muted">
        {isFirstRun
          ? "A few CS concepts a day, so you never forget them. Swipe up, rate yourself, done."
          : "Changes apply to today's remaining cards."}
      </p>

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-muted">Topics</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {TOPICS.map((t) => {
          const on = topics.includes(t.id);
          const count = CARDS.filter((c) => c.topic === t.id).length;
          return (
            <button
              key={t.id}
              onClick={() => toggle(t.id)}
              aria-pressed={on}
              className="rounded-full border px-4 py-2.5 text-[14px] font-medium transition active:scale-95"
              style={
                on
                  ? { borderColor: t.color, color: t.color, background: `${t.color}1a` }
                  : { borderColor: "var(--color-line)", color: "var(--color-muted)" }
              }
            >
              {t.name} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-muted">Cards per day</h2>
      <div className="mt-3 flex items-center gap-4">
        <input
          type="range"
          min={5}
          max={10}
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          className="flex-1 accent-[var(--color-accent)]"
          aria-label="Cards per day"
        />
        <span className="w-8 text-right text-2xl font-bold text-accent">{limit}</span>
      </div>
      <p className="mt-2 text-[13px] text-muted">About {Math.round(limit * 0.6)} minutes a day.</p>

      <div className="mt-auto flex flex-col gap-3 pt-10">
        <button
          disabled={topics.length === 0}
          onClick={() => onSave({ topics, dailyLimit: limit })}
          className="rounded-2xl bg-accent py-4 text-[16px] font-semibold text-ink transition active:scale-[0.98] disabled:opacity-40"
        >
          {isFirstRun ? "Start today's cards" : "Save"}
        </button>
        {onCancel && (
          <button onClick={onCancel} className="py-3 text-[15px] text-muted">
            Cancel
          </button>
        )}
        {onReset && (
          <button
            // Two-tap confirm instead of window.confirm, which some embedded browsers block
            onClick={() => (confirmReset ? onReset() : setConfirmReset(true))}
            className="py-2 text-[13px] text-red-400/80"
          >
            {confirmReset ? "Tap again to erase everything" : "Reset all progress"}
          </button>
        )}
      </div>
    </div>
  );
}
