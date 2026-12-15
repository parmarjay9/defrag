// One full-screen card in the feed.

import type { Card, Rating } from "../types";
import { topicById, youtubeLink } from "../data/content";
import { ILLUSTRATIONS } from "../illustrations";

interface Props {
  card: Card;
  index: number;
  total: number;
  rating?: Rating;
  onRate: (r: Rating) => void;
  showHint: boolean;
}

export default function CardView({ card, index, total, rating, onRate, showHint }: Props) {
  const topic = topicById[card.topic];
  const Illustration = ILLUSTRATIONS[card.illustration];

  return (
    <section
      data-index={index}
      className="flex flex-col px-5 pb-[calc(env(safe-area-inset-bottom)+16px)] pt-[calc(env(safe-area-inset-top)+40px)]"
    >
      <div className="flex items-center justify-between text-[13px]">
        <span
          className="rounded-full px-3 py-1 font-medium"
          style={{ color: topic.color, background: `${topic.color}1a` }}
        >
          {topic.name}
        </span>
        <span className="text-muted">
          {index + 1} / {total}
        </span>
      </div>

      <h2 className="mt-3 text-[26px] font-bold leading-tight tracking-tight">{card.title}</h2>

      {/* flex-1 + min-h-0 lets the picture shrink on short phones instead of pushing buttons off screen */}
      <div className="mt-3 min-h-[110px] flex-1 basis-0 rounded-2xl border border-line bg-panel/60 p-2" style={{ maxHeight: 280 }}>
        {Illustration && <Illustration c={topic.color} />}
      </div>

      <p className="mt-3 text-[15px] leading-snug text-[#cfd5e2]">{card.summary}</p>

      <ul className="mt-3 space-y-1.5">
        {card.points.map((p) => (
          <li key={p} className="flex gap-2 text-[14px] leading-snug">
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: topic.color }} />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      {/* mt-auto pushes the video link and buttons to the bottom, near your thumb */}
      <div className="mt-auto" />
      <a
        href={youtubeLink(card)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center gap-2 self-start text-[14px] font-medium text-muted active:opacity-60"
      >
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden>
          <rect width="20" height="14" rx="4" fill="#ff3b30" />
          <path d="M8 4l5 3-5 3z" fill="white" />
        </svg>
        Watch a video on this
      </a>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <RateButton label="Still fuzzy" active={rating === "fuzzy"} dim={rating === "got"} color="#ffb86b" onClick={() => onRate("fuzzy")} />
        <RateButton label="Got it" active={rating === "got"} dim={rating === "fuzzy"} color="#7cf0c5" onClick={() => onRate("got")} />
      </div>

      {showHint && (
        <p className="mt-2 animate-pulse text-center text-[12px] text-muted">rate it, or swipe up for the next card</p>
      )}
    </section>
  );
}

function RateButton({
  label,
  active,
  dim,
  color,
  onClick,
}: {
  label: string;
  active: boolean;
  dim: boolean;
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={active || dim}
      className="rounded-2xl border py-3.5 text-[15px] font-semibold transition active:scale-[0.97]"
      style={{
        borderColor: active ? color : "var(--color-line)",
        background: active ? color : "transparent",
        color: active ? "var(--color-ink)" : color,
        opacity: dim ? 0.3 : 1,
      }}
    >
      {active ? `✓ ${label}` : label}
    </button>
  );
}
