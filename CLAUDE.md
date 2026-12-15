# defrag

Phone-first web app for revising CS and software engineering concepts. Onboarding asks the user's name, topics (with Select all) and a daily limit (5 to 10 cards). Then three bottom tabs: Today (a finite, Instagram-style vertical swipe feed), Library (every card seen, searchable) and Profile (stats, learning plan, settings). 100 cards (38 basics, 44 core, 18 advanced; 14 or 15 per topic). Each card opens as a 4-option quiz, then always reveals the answer with an SVG illustration, three key points and a YouTube link. The quiz result is the Leitner rating: wrong comes back tomorrow, right waits longer. Every topic starts with its basics; new cards are basics-only in week 1, basics + core in week 2, everything after. Everything (including today's answers, feed position and open tab) persists in localStorage. Orange theme.

## Commands

- `npm run dev` : dev server (`--host`, so it opens on a phone on the same wifi)
- `npm test` : Vitest unit tests for `src/lib/` and the content rules (`src/data/content.test.ts`)
- `npm run typecheck` : `tsc --noEmit`
- `npm run build` : production build into `dist/`

## Stack

React 19, TypeScript, Vite, Tailwind CSS v4 (via `@tailwindcss/vite`), Vitest. UI: shadcn/ui on Base UI (`components.json`, components in `src/components/ui/`, add more with `npx shadcn@latest add <name>`), Sonner for toasts, motion for onboarding animation (lazy loaded with it), tw-animate-css for small enter animations, NumberFlow for animated numbers, lucide-react icons, Geist font. Theme tokens are the shadcn CSS variables in `src/index.css` `:root`, one dark palette (`<html class="dark">`). `@/` alias maps to `src/`. No backend: state persists in localStorage.

## Layout

- `src/lib/` : pure logic, no React. `srs.ts` (Leitner boxes, intervals 1/3/7/14/30 days; a new card answered right starts in box 2), `deck.ts` (daily deck: due, then new within the difficulty cap taken round robin across topics in teaching order, then not-yet-due, then new above the cap), `plan.ts` (difficulty ramp from `settings.startedOn`), `quiz.ts` (grading, seeded per-card option shuffle), `pager.ts` (swipe math: settle to at most one card away, rubber band, release velocity), `history.ts` (cards seen, for the Library), `library.ts` (filters, search, due labels), `streak.ts`, `dates.ts` (local `YYYY-MM-DD` strings), `storage.ts` (localStorage with `defrag:v1:` prefix, try/catch; moves keys from the old `bytes:v1:` name on startup), `utils.ts` (shadcn `cn`).
- `src/hooks/useAppState.ts` : all app state and actions (settings, progress, history, session with answers + position, stats, tab). `answer(cardId, choice)` grades and schedules.
- `src/hooks/usePager.ts` : the Today swipe. Pointer events + `translate3d` on a track, CSS transition to settle, wheel/trackpad (one flip per gesture) and arrow keys.
- `src/components/` : `Onboarding` (lazy loaded), `TabBar`, `Feed` (Today tab: pager slides, greeting, progress bar), `CardView` (quiz face, then answer face with tap-to-enlarge diagram), `CardParts` (shared by feed card and Library drawer), `DoneView`, `Library`, `Profile`, `TopicPicker`, `DailyLimitPicker`, `ui/` (shadcn).
- `src/data/content.ts` : topics and cards as plain data. Each topic's cards are in teaching order (difficulty never goes down). Every card needs a `difficulty` (1 basics, 2 core, 3 advanced) and a `quiz` whose `options[0]` is the right answer, at most 10 characters longer than the longest wrong option (tested: a longer one is a tell and wraps on phones).
- `src/illustrations/` : one SVG component per card in a shared 320x180 viewBox; `primitives.tsx` has Box, Node, Arrow, Label; newer diagrams live in `more.tsx` and `extra.tsx` (the latter has `Cells` and `Seq` helpers for array rows and message sequence diagrams). Arrows are drawn polygons, not `<marker>`, to avoid id clashes.
- `README.md` : the full learning guide explaining every tech choice.

## Conventions

- The swipe is the custom pager (`usePager` + `lib/pager.ts`): exactly one card per gesture. Don't go back to scroll snap or add a swipe library. Slides can't scroll inside, so card content must fit at 375x600.
- Use shadcn/ui components and Sonner `toast()` before hand-rolling UI. The files in `components/ui/` are ours to edit.
- All three tabs stay mounted; hidden ones use `invisible` + `inert` (keeps their place). Tab switches are instant, no animation.
- Keep logic in `src/lib/` and covered by tests; components stay thin.
- Mobile first: safe-area insets, `100dvh`, thumb-reach buttons, test at small heights (about 375x600).
- Right answers use `--primary` (orange) with a check, wrong ones `--destructive` (rose) with a cross. No greens.
- Any new persisted field needs a default for older saves (see `loadSession`).
- Never use em dashes in code, copy or docs.

## Working with Jay

Jay wants to understand everything that gets built so he can explain it in interviews. When adding or changing something, briefly explain what it does, why this approach, and the trade-off, and update `README.md` if a tech choice changes.

## Next ideas

PWA (manifest + service worker, install to home screen), daily reminder, re-ask missed cards later in the same session, SM-2 instead of fixed Leitner boxes, skill-based difficulty unlocks instead of time-based, more basics per topic, accounts and sync, specific `videoUrl`s per card instead of YouTube search links.
