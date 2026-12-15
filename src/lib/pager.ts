// The math behind the Today feed's swipe. Pure functions, so they are unit tested.
//
// The feed is a "pager": one card fills the screen and a swipe moves exactly one card,
// however hard you flick. (Native CSS scroll snap can skip several cards on a fast flick or a
// trackpad, which is why the feed moved off it.)

// A drag must cover this fraction of the screen height to count as a swipe...
export const SWIPE_DISTANCE = 0.18;
// ...or be a quick flick, faster than this many pixels per millisecond.
export const SWIPE_VELOCITY = 0.35;

/**
 * Where a vertical drag should land.
 * offset: how far the finger moved (negative = up = next card). velocity: px per ms at release.
 * Returns index + 1, index - 1 or index. Never jumps two cards.
 */
export function settleIndex(
  index: number,
  count: number,
  offset: number,
  velocity: number,
  height: number,
): number {
  const far = Math.abs(offset) > height * SWIPE_DISTANCE;
  // A flick only counts if it goes the same way the finger moved overall
  const flick = Math.abs(velocity) > SWIPE_VELOCITY && Math.sign(velocity) === Math.sign(offset);
  if (offset === 0 || (!far && !flick)) return index;
  const next = offset < 0 ? index + 1 : index - 1;
  return Math.min(count - 1, Math.max(0, next));
}

/**
 * Rubber banding past the first or last card, like iOS: the further you pull,
 * the less the card moves, and it can never move more than `height`.
 */
export function rubberBand(offset: number, height: number, resistance = 0.55): number {
  const distance = Math.abs(offset);
  return Math.sign(offset) * (1 - 1 / ((distance * resistance) / height + 1)) * height;
}

/** Release velocity from the last few pointer samples (px per ms). */
export function releaseVelocity(samples: { y: number; t: number }[]): number {
  if (samples.length < 2) return 0;
  const last = samples[samples.length - 1];
  // Only the last 100 ms matter: a finger that stopped before lifting is not a flick
  const first = samples.find((s) => last.t - s.t <= 100) ?? samples[0];
  const dt = last.t - first.t;
  return dt > 0 ? (last.y - first.y) / dt : 0;
}
