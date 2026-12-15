# Bytes

Phone-first web app for revising CS and software engineering concepts. A finite, Instagram-style vertical swipe feed: the user picks topics and a daily limit (5 to 10 cards), each card has an SVG illustration, three key points and a YouTube link, and "Got it" / "Still fuzzy" ratings feed a Leitner spaced repetition scheduler.

## Commands

- `npm run dev` : dev server (`--host`, so it opens on a phone on the same wifi)
- `npm test` : Vitest unit tests for `src/lib/`
- `npm run typecheck` : `tsc --noEmit`
- `npm run build` : production build into `dist/`

## Stack

React 19, TypeScript, Vite, Tailwind CSS v4 (via `@tailwindcss/vite`, tokens in `src/index.css` `@theme`), Vitest. No backend: state persists in localStorage.

## Layout

- `src/lib/` : pure logic, no React. `srs.ts` (Leitner boxes, intervals 1/3/7/14/30 days), `deck.ts` (daily deck: due, then new, then not-yet-due), `streak.ts`, `dates.ts` (local `YYYY-MM-DD` strings), `storage.ts` (localStorage with `bytes:v1:` prefix, try/catch).
- `src/hooks/useAppState.ts` : all app state and actions.
- `src/components/` : `Setup` (onboarding + settings), `Feed` (scroll-snap container, IntersectionObserver, progress bar), `CardView`, `DoneView`.
- `src/data/content.ts` : topics and cards as plain data.
- `src/illustrations/` : one SVG component per card in a shared 320x180 viewBox; `primitives.tsx` has Box, Node, Arrow, Label. Arrows are drawn polygons, not `<marker>`, to avoid id clashes.
- `README.md` : the full learning guide explaining every tech choice.

## Conventions

- The swipe is pure CSS scroll snap (`.feed` in `index.css`). Don't add a swipe library.
- Keep logic in `src/lib/` and covered by tests; components stay thin.
- Mobile first: safe-area insets, `100dvh`, thumb-reach buttons, test at small heights (about 375x600).
- Never use em dashes in code, copy or docs.

## Working with Jay

Jay wants to understand everything that gets built so he can explain it in interviews. When adding or changing something, briefly explain what it does, why this approach, and the trade-off, and update `README.md` if a tech choice changes.

## Next ideas

PWA (manifest + service worker, install to home screen), daily reminder, quiz-style cards (question first, tap to reveal), SM-2 instead of fixed Leitner boxes, accounts and sync, specific `videoUrl`s per card instead of YouTube search links.
