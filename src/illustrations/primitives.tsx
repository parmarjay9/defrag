// Small reusable SVG building blocks so each illustration stays short.
// All illustrations use the same 320 x 180 coordinate space (the viewBox),
// and the SVG scales to fit whatever width the phone has.

import type { ReactNode } from "react";

export const INK = "#e8ebf2";
export const MUTED = "#8b93a7";
export const LINE = "#3a4252";
export const PANEL = "#1c212c";

export function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg
      className="illo h-full w-full"
      viewBox="0 0 320 180"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
    >
      {children}
    </svg>
  );
}

export function Box({
  x,
  y,
  w,
  h,
  text,
  stroke = LINE,
  fill = PANEL,
  color = INK,
  size = 11,
  r = 6,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  text?: string;
  stroke?: string;
  fill?: string;
  color?: string;
  size?: number;
  r?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={1.5} />
      {text && (
        <text
          x={x + w / 2}
          y={y + h / 2}
          fill={color}
          fontSize={size}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {text}
        </text>
      )}
    </g>
  );
}

export function Node({
  x,
  y,
  text,
  stroke = LINE,
  fill = PANEL,
  r = 13,
  color = INK,
  size = 11,
}: {
  x: number;
  y: number;
  text?: string;
  stroke?: string;
  fill?: string;
  r?: number;
  color?: string;
  size?: number;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={1.5} />
      {text && (
        <text x={x} y={y} fill={color} fontSize={size} textAnchor="middle" dominantBaseline="central">
          {text}
        </text>
      )}
    </g>
  );
}

// A line with a hand-drawn arrowhead (no <marker>, so colors never clash between cards)
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = MUTED,
  dashed = false,
  head = true,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  dashed?: boolean;
  head?: boolean;
}) {
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={1.5}
        strokeDasharray={dashed ? "4 3" : undefined}
      />
      {head && (
        <polygon
          points="0,0 -7,-3.5 -7,3.5"
          fill={color}
          transform={`translate(${x2} ${y2}) rotate(${angle})`}
        />
      )}
    </g>
  );
}

export function Label({
  x,
  y,
  text,
  color = MUTED,
  size = 10,
  anchor = "middle",
}: {
  x: number;
  y: number;
  text: string;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} fill={color} fontSize={size} textAnchor={anchor} dominantBaseline="central">
      {text}
    </text>
  );
}
