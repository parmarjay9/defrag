// The Today feed's swipe: one card per gesture, never more.
//
// How it works: every slide is stacked in a tall "track", and the track is moved with a CSS
// transform. While your finger is down the track follows it 1:1 (no animation, set directly on
// the element so React does not re-render 60 times a second). When you let go, lib/pager.ts
// decides: next card, previous card, or snap back. Then a CSS transition glides it there.
//
// Why not native scroll snap? A hard flick (or a trackpad's momentum) can fly past several
// cards, and how far it goes differs between iOS, Android and desktop. Here a swipe is a swipe.
// Trade-off: we own the gesture code, and a slide can't scroll inside itself, so cards are
// laid out to fit the screen.
//
// Also handles the mouse wheel / trackpad (one card per gesture) and the arrow keys.

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { releaseVelocity, rubberBand, settleIndex } from "@/lib/pager";

const DURATION = 440; // ms for the glide to the next card
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"; // fast start, soft landing (ease-out quint)
const DRAG_START = 8; // px a finger must move before it is a drag, not a tap
const WHEEL_STEP = 24; // wheel delta that flips one card
const WHEEL_QUIET = 180; // ms without wheel events that ends one trackpad gesture

interface Options {
  count: number;
  index: number;
  onChange: (index: number) => void;
  active: boolean; // is the Today tab showing? (arrow keys only then)
}

interface Drag {
  id: number;
  x0: number;
  y0: number;
  samples: { y: number; t: number }[];
  mode: "pending" | "drag" | "ignore";
}

export function usePager({ count, index, onChange, active }: Options) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const swallowClick = useRef(false);

  // Event handlers read the latest values from refs, so they never go stale
  const latest = useRef({ count, index, onChange });
  useLayoutEffect(() => {
    latest.current = { count, index, onChange };
  });

  const place = useCallback((i: number, offset: number, animate: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.style.transition = animate && !reduce ? `transform ${DURATION}ms ${EASE}` : "none";
    track.style.transform = `translate3d(0, calc(${-i * 100}% + ${offset}px), 0)`;
  }, []);

  // Glide whenever the index changes. The very first placement (e.g. restoring card 4 after
  // a reload) jumps there without animating.
  const placedOnce = useRef(false);
  useLayoutEffect(() => {
    place(index, 0, placedOnce.current);
    placedOnce.current = true;
  }, [index, place]);

  const go = useCallback(
    (target: number) => {
      const { count, index, onChange } = latest.current;
      const next = Math.min(count - 1, Math.max(0, target));
      if (next === index) place(index, 0, true);
      else onChange(next);
    },
    [place],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    if (drag.current || (e.pointerType === "mouse" && e.button !== 0)) return;
    // React passes events up through portals, so a drag inside a bottom sheet opened from a
    // card would reach us too. Only drags that start on the feed itself count.
    if (!viewportRef.current?.contains(e.target as Node)) return;
    drag.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, samples: [{ y: e.clientY, t: e.timeStamp }], mode: "pending" };
    swallowClick.current = false;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const viewport = viewportRef.current;
    if (!d || e.pointerId !== d.id || !viewport) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (d.mode === "pending") {
      if (Math.hypot(dx, dy) < DRAG_START) return; // still a tap
      d.mode = Math.abs(dy) > Math.abs(dx) ? "drag" : "ignore";
      if (d.mode === "drag") {
        // Capture only now: capturing on pointerdown would steal taps from the buttons
        viewport.setPointerCapture(e.pointerId);
        swallowClick.current = true; // a drag that ends on a button must not press it
      }
    }
    if (d.mode !== "drag") return;
    d.samples.push({ y: e.clientY, t: e.timeStamp });
    if (d.samples.length > 20) d.samples.shift();
    const { count, index } = latest.current;
    const pastEnd = (index === 0 && dy > 0) || (index === count - 1 && dy < 0);
    place(index, pastEnd ? rubberBand(dy, viewport.clientHeight) : dy, false);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    if (d.mode !== "drag" || !viewportRef.current) return;
    d.samples.push({ y: e.clientY, t: e.timeStamp });
    const { count, index } = latest.current;
    const offset = e.clientY - d.y0;
    go(settleIndex(index, count, offset, releaseVelocity(d.samples), viewportRef.current.clientHeight));
  };

  const onPointerCancel = (e: React.PointerEvent) => {
    if (drag.current?.id !== e.pointerId) return;
    drag.current = null;
    place(latest.current.index, 0, true);
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (!swallowClick.current) return;
    swallowClick.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  // Mouse wheel and trackpad. A trackpad swipe sends a long stream of wheel events (with
  // momentum), so after one flip we ignore the rest of the stream until it goes quiet.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    let total = 0;
    let locked = false;
    let quiet = 0;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      window.clearTimeout(quiet);
      quiet = window.setTimeout(() => {
        locked = false;
        total = 0;
      }, WHEEL_QUIET);
      if (locked) return;
      total += e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY; // deltaMode 1 = lines, not pixels
      if (Math.abs(total) >= WHEEL_STEP) {
        locked = true;
        go(latest.current.index + Math.sign(total));
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(quiet);
    };
  }, [go]);

  // Arrow keys, Page Up/Down, and j / k, only while the Today tab is showing
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target instanceof HTMLInputElement) return;
      if (document.querySelector("[role=dialog]")) return; // a sheet is open on top of the feed
      const step = ["ArrowDown", "PageDown", "j"].includes(e.key) ? 1 : ["ArrowUp", "PageUp", "k"].includes(e.key) ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      go(latest.current.index + step);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, go]);

  return {
    viewportRef,
    trackRef,
    go,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClickCapture },
  };
}
