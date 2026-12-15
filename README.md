# Bytes

A phone-first web app for revising CS and software engineering concepts. You swipe up through a short daily feed (5 to 10 cards you choose), each card has a diagram, three key points and a video link, and you rate yourself so the app knows what to show you again.

This README is written so you can explain every part of the project in an interview.

---

## Run it

```bash
npm install
npm run dev        # local dev server, open the "Network" URL on your phone (same wifi)
npm test           # unit tests for the core logic
npm run typecheck  # TypeScript check
npm run build      # production build into dist/
```

Deploy: push to GitHub, import the repo on Vercel, it detects Vite automatically. Same as your portfolio.

---

## The 30 second pitch

> "I built a phone-first revision app that works like a finite Instagram feed. You pick topics and a daily limit, then swipe through bite sized cards with diagrams. Each card you rate as 'got it' or 'fuzzy', and a spaced repetition algorithm (the Leitner system) decides when it comes back, so weak concepts show up more often. It's React and TypeScript with Vite and Tailwind, the swiping is pure CSS scroll snap, state persists in localStorage, and the scheduling logic is unit tested with Vitest."

---

## Tech stack and why each piece

| Tech | What it does here | Why this and not something else |
|---|---|---|
| **React 19** | Builds the UI out of components | Industry standard, component model fits "a feed of cards" |
| **TypeScript** | Adds types to JavaScript | Catches bugs like passing a wrong card shape before running the app |
| **Vite** | Dev server and production bundler | Very fast startup and hot reload. Create React App is deprecated |
| **Tailwind CSS v4** | Styling with utility classes | Fast to build mobile layouts, no separate CSS files per component |
| **CSS scroll snap** | The vertical swipe | Native browser feature, no library, smooth on every phone |
| **IntersectionObserver** | Knows which card is on screen | Cheaper than listening to every scroll event |
| **localStorage** | Saves settings and progress | No backend needed for one user on one device |
| **Vitest** | Unit tests | Works with Vite config out of the box, same API as Jest |
| **Inline SVG** | The illustrations | Sharp at any size, tiny file size, colors can change per topic |

---

## Folder structure

```
src/
  main.tsx                 entry point, mounts <App/> into index.html
  App.tsx                  decides which screen to show
  index.css                Tailwind import, color tokens, scroll snap rules
  types.ts                 all the data shapes in one place

  data/content.ts          topics + cards (the learning content, as plain data)
  illustrations/
    primitives.tsx         reusable SVG pieces: Box, Node, Arrow, Label
    index.tsx              one diagram per concept + a lookup map

  lib/                     pure logic, no React, easy to test
    dates.ts               "YYYY-MM-DD" date helpers
    srs.ts                 spaced repetition (Leitner boxes)
    deck.ts                builds today's fixed set of cards
    streak.ts              daily streak counting
    storage.ts             safe localStorage wrapper
    logic.test.ts          tests for all of the above

  hooks/useAppState.ts     all state + actions, saves to localStorage
  components/
    Setup.tsx              onboarding and settings (same component)
    Feed.tsx               the swipe container + progress bar
    CardView.tsx           one full screen card
    DoneView.tsx           end of feed screen
```

**Design idea to mention:** logic (`lib/`) is separated from UI (`components/`). The logic is plain functions that take inputs and return outputs, so they're tested without a browser. The UI just calls them.

---

## How each feature works

### 1. Vertical swipe feed (no library)

In `index.css`:

```css
.feed { height: 100dvh; overflow-y: auto; scroll-snap-type: y mandatory; }
.feed > section { height: 100dvh; scroll-snap-align: start; scroll-snap-stop: always; }
```

- The feed is a scrollable box exactly one screen tall.
- Each card is also exactly one screen tall.
- `scroll-snap-type: y mandatory` tells the browser: whenever scrolling stops, land exactly on a card.
- `scroll-snap-stop: always` stops a fast flick from skipping several cards.
- `100dvh` ("dynamic viewport height") is used instead of `100vh` because on phones `vh` ignores the browser's address bar, which pushes content off screen.

**Interview question: "Why not a swipe library?"** The browser already does this natively, with real momentum scrolling and accessibility (keyboard, screen readers). Less code, less to break.

### 2. Knowing which card is visible

`Feed.tsx` uses an `IntersectionObserver` with `threshold: 0.6`. The browser tells us when a card is at least 60% on screen, and we store its index in state. That index drives the progress bar at the top and detects when you reach the "Done" screen.

### 3. Finite daily deck

`lib/deck.ts` `buildDeck()` picks today's cards:

1. Cards that are **due** for review (oldest first)
2. **New** cards, shuffled (Fisher-Yates shuffle)
3. If still short, reviewed cards that are **not due yet**

Then it takes only the first `dailyLimit`. The list is saved as today's `session`, so refreshing the page doesn't reshuffle. A new date means a new deck.

### 4. Spaced repetition (the "don't forget" part)

`lib/srs.ts` implements the **Leitner system**:

- Every card sits in a box from 1 to 5.
- Box waiting times: 1, 3, 7, 14, 30 days.
- **Got it** moves the card up one box, so it waits longer.
- **Still fuzzy** sends it back to box 1, so it returns tomorrow.

This is based on the "forgetting curve": reviewing right before you'd forget is the most efficient way to remember. Anki uses a more complex algorithm (SM-2 / FSRS); Leitner is the simple version and is easy to explain.

**Possible upgrade to talk about:** switch to SM-2, which gives each card its own "ease" number instead of fixed boxes.

### 5. State and persistence

`hooks/useAppState.ts` is a **custom hook**. It holds four pieces of state:

| Key | Shape | Purpose |
|---|---|---|
| `settings` | topics + daily limit | your choices |
| `progress` | card id → box + due date | spaced repetition state |
| `session` | today's card ids + ratings | the fixed daily deck |
| `stats` | streak + last completed date | streak |

Pattern used for each: `useState(() => load(key))` reads from localStorage once on first render, and `useEffect(() => save(key, value), [value])` writes back whenever it changes.

`lib/storage.ts` wraps localStorage in `try/catch`, because it can throw (storage full, private mode). Keys are prefixed `bytes:v1:` so if the data shape changes later, bumping to `v2` avoids reading old incompatible data.

**Interview question: "Why no database?"** It's a single-user app and all data is tiny. localStorage means zero backend, zero cost, works offline. The trade-off: progress doesn't sync across devices. The next step would be a backend (e.g. Supabase or Firebase) with user accounts.

### 6. Illustrations

Each diagram is a React component returning SVG, all in a shared `320 x 180` coordinate space (`viewBox`). The SVG stretches to fit any width. The card's `illustration` field (like `"hashMap"`) is looked up in the `ILLUSTRATIONS` map. This is a simple **registry pattern**: content refers to illustrations by name, so content stays plain data.

Arrows are drawn with a small rotated triangle instead of SVG `<marker>`, because markers are looked up by id across the whole page and different colored cards would clash.

### 7. YouTube links

Each card has a `videoQuery`, turned into a YouTube search link. You can add `videoUrl` to any card to point to one specific video you like; it takes priority.

### 8. Phone-first details

- `viewport-fit=cover` + `env(safe-area-inset-top/bottom)` padding keeps content clear of the notch and home bar on iPhones.
- Buttons are at the bottom, where your thumb is.
- Illustration area uses `flex-1` with `min-h-0` so it shrinks on short phones instead of pushing buttons off screen.
- `overscroll-behavior: none` stops the iOS rubber band effect on the whole page.
- On a laptop the app stays a centered phone-width column (`max-w-md`).

---

## Adding a card

1. Add an object to `CARDS` in `src/data/content.ts`.
2. Either reuse an existing illustration key, or write a new component in `src/illustrations/index.tsx` and add it to `ILLUSTRATIONS`.

---

## Testing

`src/lib/logic.test.ts` covers: date math across month and year boundaries, every Leitner transition, deck priority and limits, keeping rated cards when settings change, and streak growth and reset. Shuffling takes an injectable `random` function so tests are deterministic. That's a small example of **dependency injection**, which ties back to the SOLID card.

---

## Ideas for next versions

- **PWA**: add a manifest and service worker so it installs to the home screen and works offline.
- **Accounts + sync**: backend so progress follows you across devices.
- **Daily reminder**: push notification at a time you pick.
- **More content / content from JSON**: load cards from a file or a headless CMS.
- **Quiz cards**: a question side first, tap to reveal the answer (active recall is stronger than rereading).
- **SM-2 algorithm** instead of fixed Leitner boxes.
