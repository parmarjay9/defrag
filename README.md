# defrag

A phone-first web app for revising CS and software engineering concepts. A short welcome flow asks your name, your topics and how many cards a day you want (5 to 10). Then you swipe up through a short daily feed of quiz cards (100 in all): each card asks a question with four options first, then always shows the answer with a diagram, three key points and a video link. Wrong answers come back tomorrow, right ones wait longer (spaced repetition). Every topic starts with its basics, harder cards unlock week by week, and every card you've seen is kept in a searchable Library tab.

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

> "I built a phone-first revision app that works like a finite Instagram feed. Onboarding asks your name, topics and a daily limit, then you swipe through bite sized quiz cards. Each card asks a multiple choice question first, so you have to recall before you see the answer, and the result feeds a spaced repetition algorithm (the Leitner system): miss it and it's back tomorrow, get it right and it waits longer. Every topic starts with its basics, and harder cards unlock week by week. Three bottom tabs: Today's feed, a Library of everything you've seen, and a Profile with stats and settings. It's React and TypeScript with Vite and Tailwind, the UI uses shadcn/ui on Base UI, the swipe is a small custom pager that moves exactly one card per gesture, everything persists in localStorage so closing the site loses nothing, and the logic is unit tested with Vitest."

---

## Tech stack and why each piece

| Tech | What it does here | Why this and not something else |
|---|---|---|
| **React 19** | Builds the UI out of components | Industry standard, component model fits "a feed of cards" |
| **TypeScript** | Adds types to JavaScript | Catches bugs like passing a wrong card shape before running the app |
| **Vite** | Dev server and production bundler | Very fast startup and hot reload. Create React App is deprecated |
| **Tailwind CSS v4** | Styling with utility classes | Fast to build mobile layouts, no separate CSS files per component |
| **shadcn/ui on Base UI** | Buttons, inputs, slider, tabs, toggle, drawer (bottom sheet), alert dialog, progress | shadcn copies component source into `src/components/ui/`, so we own and can edit it (we did: bigger slider thumb, visible drawer handle). Base UI underneath handles the hard parts: keyboard focus, ARIA, swipe-to-close drawers. Alternative was Radix, which shadcn also supports; Base UI is its newer default |
| **Sonner** | Toasts ("Settings saved") | One `<Toaster />` at the root, call `toast()` anywhere. Never hand-roll toasts |
| **motion** (`motion/react`) | Onboarding step slides, the welcome card fan | Enter/exit animations for elements leaving the DOM (`AnimatePresence`) are hard in plain CSS |
| **NumberFlow** | Animated numbers (cards per day, stats) | Digits roll instead of the text just swapping |
| **lucide-react** | Icons | shadcn's default icon set, tree-shaken so only used icons ship |
| **Pointer events + CSS transforms** | The vertical swipe (`hooks/usePager.ts`) | Exactly one card per swipe on every device, no library. The browser's own scroll snap could skip cards on a hard flick |
| **tw-animate-css** | The answer face fading in after a quiz | Ready-made `animate-in fade-in` classes, comes with shadcn |
| **localStorage** | Saves settings and progress | No backend needed for one user on one device |
| **Vitest** | Unit tests | Works with Vite config out of the box, same API as Jest |
| **Inline SVG** | The illustrations | Sharp at any size, tiny file size, colors can change per topic |

---

## Folder structure

```
src/
  main.tsx                 entry point, mounts <App/> and the toast container
  App.tsx                  onboarding, or the three tabs
  index.css                Tailwind + shadcn imports, color tokens (orange theme), mobile baseline
  types.ts                 all the data shapes in one place

  data/content.ts          topics + 100 cards with quizzes (the learning content, as plain data)
  data/content.test.ts     checks the content rules (basics first, 4 options, a diagram each)
  illustrations/
    primitives.tsx         reusable SVG pieces: Box, Node, Arrow, Label
    index.tsx              one diagram per concept + a lookup map
    more.tsx               the diagrams added with the 50-card update
    extra.tsx              the 50 diagrams added with the 100-card update, plus two layout helpers

  lib/                     pure logic, no React, easy to test
    dates.ts               "YYYY-MM-DD" date helpers
    srs.ts                 spaced repetition (Leitner boxes)
    deck.ts                builds today's fixed set of cards, basics first in every topic
    plan.ts                the difficulty ramp (basics week 1, core week 2, all after)
    quiz.ts                grading + a seeded shuffle of the four options
    pager.ts               swipe math: one card per gesture, rubber banding, flick speed
    history.ts             records which cards you've seen, for the Library
    library.ts             filters, search and "due in N days" labels for the Library
    streak.ts              daily streak counting
    storage.ts             safe localStorage wrapper
    utils.ts               cn() for merging Tailwind classes (shadcn)
    logic.test.ts          tests for all of the above

  hooks/useAppState.ts     all state + actions, saves to localStorage
  hooks/usePager.ts        the swipe gesture: pointer, wheel/trackpad and arrow keys
  components/
    ui/                    shadcn/ui components (generated, then owned and edited)
    Onboarding.tsx         welcome, name, topics, cards per day
    TopicPicker.tsx        topic chips + "Select all" (onboarding and Profile)
    DailyLimitPicker.tsx   cards-per-day slider (onboarding and Profile)
    TabBar.tsx             bottom navigation: Today, Library, Profile
    Feed.tsx               Today tab: the slides, greeting, progress bar
    CardView.tsx           one full height card: quiz face, then answer face
    CardParts.tsx          pieces shared by the feed card and the Library drawer
    DoneView.tsx           end of feed screen
    Library.tsx            Library tab: search, filters, card detail drawer
    Profile.tsx            Profile tab: stats, learning plan, settings, reset
```

**Design idea to mention:** logic (`lib/`) is separated from UI (`components/`). The logic is plain functions that take inputs and return outputs, so they're tested without a browser. The UI just calls them.

---

## How each feature works

### 1. Vertical swipe feed: one card per swipe

The feed is a **pager**, not a scrolling list. All of today's slides sit in a tall "track", and the track is moved with `transform: translate3d(...)`.

- **While your finger is down** (`hooks/usePager.ts`), the track follows it 1:1. That's done by writing `element.style.transform` directly, not through React state, so React doesn't re-render 60 times a second.
- **When you let go**, `settleIndex()` in `lib/pager.ts` decides: dragged past 18% of the screen, or flicked faster than 0.35 px/ms? Go to the next (or previous) card. Otherwise snap back. It can only ever return `index - 1`, `index` or `index + 1`, so even the hardest flick moves exactly one card.
- **The glide** is a CSS transition, 440 ms with an ease-out curve (`cubic-bezier(0.22, 1, 0.36, 1)`): fast at first, soft landing. Pulling past the first or last card rubber bands like iOS (`rubberBand()`).
- **Taps vs drags**: a touch only becomes a drag after it moves 8 px. Pointer capture starts then, not on touch down, otherwise the answer buttons would never get their taps. A drag that ends over a button is swallowed so it doesn't press it.
- **Mouse wheel and trackpad**: a trackpad swipe fires a long stream of wheel events (momentum). After one flip, the rest of the stream is ignored until it goes quiet for 180 ms. Arrow keys, Page Up/Down and j/k work too.
- `touch-action: none` on the feed tells the browser not to scroll it, so our handlers get every move. Off-screen slides are `inert`: no focus, no taps.
- If your phone asks for reduced motion, cards switch instantly instead of gliding.

**Interview question: "Why not CSS scroll snap, or a swipe library?"** The first version used scroll snap (pure CSS, `scroll-snap-stop: always`). It's less code, but a hard flick or a trackpad's momentum could still fly past several cards, and it behaved differently on iOS, Android and desktop. The pager is about 150 lines, has no dependency, and its decision logic is plain functions with unit tests. **Trade-off:** we own the gesture code, and a slide can't scroll inside itself, so every card is laid out to fit the screen (the diagram shrinks on short phones, and tapping it opens it full width in a bottom sheet).

### 2. The quiz, then the answer

Each card has a `quiz: { question, options }`. In `content.ts` the right answer is always `options[0]`, which makes the data easy to write and check. On screen the options are shuffled by `optionOrder(cardId)` in `lib/quiz.ts`.

The shuffle is **seeded by the card id** (a tiny hash, FNV-1a, feeds a tiny random generator, mulberry32). Same card, same order, every time. `Math.random()` would reshuffle on every render and after a reload, so "you picked B" would point at a different answer.

`CardView.tsx` has two faces:

1. **Quiz face**: topic, the question, four options near your thumb. No diagram or summary yet, so nothing gives the answer away.
2. **Answer face**: after any pick, right or wrong. For 0.75 s the options show which was right (orange check) and what you picked (rose cross), then the card turns into the full explanation: "Correct" or "Not quite" with your pick struck through, the right answer, when it comes back ("Back in 3 days"), the diagram, summary, key points, video link and a Next button.

The pick is saved the moment you tap, so closing the site mid-card is safe: it reopens on the answer face. You can also swipe past a question without answering; it stays in the pool.

**Why a quiz first?** Retrieving an answer (active recall) makes it stick far better than rereading it. The four options keep it fast on a phone; typing answers would be slow and hard to grade.

### 3. Finite daily deck

`lib/deck.ts` `buildDeck()` picks today's cards:

1. Cards that are **due** for review (oldest first)
2. **New** cards at or below this week's difficulty cap, **basics first in every topic** (see below)
3. If still short, reviewed cards that are **not due yet**
4. Last resort: new cards **above** the cap, so picking one small topic never gives an empty deck

Then it takes only the first `dailyLimit`. The list is saved as today's `session`, so refreshing the page doesn't reshuffle. A new date means a new deck.

**Basics first:** `content.ts` lists each topic's cards in teaching order (arrays before hash maps before tries; Big-O before binary search before dynamic programming). New cards are taken round robin: the first card of every topic, then the second of every topic, and so on (`roundRobin()`), then stable sorted by difficulty. So a day-one deck with all topics is the first basic of each one, and nothing advanced shows up before its basics. Only which topic goes first is shuffled. `content.test.ts` fails if a topic doesn't start with a basic card or gets easier further down.

### 4. Spaced repetition (the "don't forget" part)

`lib/srs.ts` implements the **Leitner system**:

- Every card sits in a box from 1 to 5.
- Box waiting times: 1, 3, 7, 14, 30 days.
- **Right answer** moves the card up one box, so it waits longer.
- **Wrong answer** sends it back to box 1, so it returns tomorrow.
- A brand new card answered right starts in box 2 (back in 3 days). Without that, a right and a wrong first answer would both come back tomorrow, and a test checks right always waits longer than wrong.

The quiz result **is** the rating: there are no "Got it / Still fuzzy" buttons anymore. Grading is objective, so people can't talk themselves into "I sort of knew that".

This is based on the "forgetting curve": reviewing right before you'd forget is the most efficient way to remember. Anki uses a more complex algorithm (SM-2 / FSRS); Leitner is the simple version and is easy to explain.

**Possible upgrades to talk about:** switch to SM-2, which gives each card its own "ease" number instead of fixed boxes. Or re-ask a missed card at the end of the same session (Anki's "learning steps") instead of only tomorrow.

### 5. Basics first week (difficulty ramp)

Every card has `difficulty: 1 | 2 | 3` (basics, core, advanced). Onboarding stores `startedOn`, the date you finished it. `lib/plan.ts` turns "days since startedOn" into a cap:

| Days since start | Cap | New cards you get |
|---|---|---|
| 0 to 6 (week 1) | 1 | basics only |
| 7 to 13 (week 2) | 2 | basics + core |
| 14+ | 3 | everything |

The ramp lives in one array (`RAMP`), so changing "one week" to "ten days" is a one-line edit. The cap only limits **new** cards: an advanced card you already know still comes back for review. It is a soft cap: `buildDeck` would rather show you a basic card again early (step 3) than jump ahead to a harder one, and only goes above the cap when nothing else is left. The Profile tab shows where you are ("Week 1 · Basics", "Core cards unlock in 4 days"). The 100 cards are 38 basics, 44 core and 18 advanced, 14 or 15 per topic, with at least five basics per topic. That matters for week one: with 7 topics and a 10-card day, two basics per topic would run out in a day or two and the feed would fill up with early repeats.

**Trade-off:** time-based, not skill-based. Someone who aces every basic card on day 2 still waits until day 8 for core ones. A skill-based version would unlock the next level once most basic cards reach box 2 or 3. Time-based is simpler, predictable, and easy to explain.

### 6. Onboarding and the three tabs

- **Onboarding** (`Onboarding.tsx`): welcome, name, topics (with a **Select all** button), cards per day. Each step slides in with motion's `AnimatePresence`; going back slides the other way because the direction is passed in as `custom`. If your phone asks for reduced motion, `MotionConfig reducedMotion="user"` drops the movement and keeps the fades. The name is used everywhere after: the feed greeting ("Good evening, Jay"), the done screen, the Profile header.
- **Tabs** (`App.tsx`, `TabBar.tsx`): all three tabs stay mounted and the hidden ones get `visibility: hidden` plus `inert`. That keeps the feed's place and the Library's search when you switch back. Unmounting would lose them, and `display: none` resets scroll positions in some browsers. Tab switches are instant on purpose: people switch tabs constantly, and an animation you see 50 times a day starts to feel slow.
- **Library** (`Library.tsx`): every card you've had on screen, answered or skipped, newest first. Search, filter by All / Due / Shaky (last quiz missed) / Strong (box 3+), and tap a card to open it in a bottom sheet with its quiz and answer, diagram, points, video and spaced repetition stats. The Library shows the answer straight away: it's for reviewing, the feed is for testing.
- **Profile** (`Profile.tsx`): streak, cards seen, strong cards, the learning plan, and settings (name, topics, cards per day). Reset asks in an alert dialog first.

**Code splitting:** `App.tsx` loads `Onboarding` with `React.lazy`, so it and motion (only onboarding uses it) are a separate file downloaded on first launch only. Returning users skip about a fifth of the JavaScript (208 kB down to 169 kB gzipped).

### 7. State and persistence

`hooks/useAppState.ts` is a **custom hook**. It holds six pieces of state, and every one is saved to localStorage the moment it changes, so closing the tab (or the phone killing it) loses nothing:

| Key | Shape | Purpose |
|---|---|---|
| `settings` | name, topics, daily limit, startedOn | your choices + day 1 of the ramp |
| `progress` | card id → box + due date | spaced repetition state |
| `history` | card id → first seen, last seen, times seen, last rating | the Library |
| `session` | today's card ids, ratings, the option picked per card, which slide you're on | the fixed daily deck, and exactly where you left it |
| `stats` | streak + last completed date | streak |
| `tab` | today, library or profile | reopens on the tab you left |

`history` is separate from `progress` because you can see a card without rating it (you just swipe past). `recordView` returns the **same object** if the card was already counted today; React compares state by reference, so "same object" means no re-render, even though the feed calls it every time a card scrolls into view.

Settings saved by older versions (before names existed) don't count as onboarded, but they prefill the onboarding form, so nothing you picked is lost. Sessions saved before quizzes existed get empty `answers` and `position: 0` filled in on load (`loadSession()`), a tiny **migration**.

After onboarding the app calls `navigator.storage.persist()`. Browsers may clear localStorage when the disk is low, and Safari clears it after 7 days without a visit; "persistent" asks the browser to keep it. The browser can say no. Installing the app to the home screen (a PWA, on the ideas list) is the surest fix.

Pattern used for each: `useState(() => load(key))` reads from localStorage once on first render, and `useEffect(() => save(key, value), [value])` writes back whenever it changes.

`lib/storage.ts` wraps localStorage in `try/catch`, because it can throw (storage full, private mode). Keys are prefixed `defrag:v1:` so if the data shape changes later, bumping to `v2` avoids reading old incompatible data. The app used to be called Bytes, so on startup `migrateOldKeys()` moves anything saved under the old `bytes:v1:` prefix to the new one: renaming the app never wipes anyone's progress.

**Interview question: "Why no database?"** It's a single-user app and all data is tiny. localStorage means zero backend, zero cost, works offline. The trade-off: progress doesn't sync across devices. The next step would be a backend (e.g. Supabase or Firebase) with user accounts.

### 8. Illustrations

Each diagram is a React component returning SVG, all in a shared `320 x 180` coordinate space (`viewBox`). The SVG stretches to fit any width. The card's `illustration` field (like `"hashMap"`) is looked up in the `ILLUSTRATIONS` map. This is a simple **registry pattern**: content refers to illustrations by name, so content stays plain data.

Arrows are drawn with a small rotated triangle instead of SVG `<marker>`, because markers are looked up by id across the whole page and different colored cards would clash.

### 9. YouTube links

Each card has a `videoQuery`, turned into a YouTube search link. You can add `videoUrl` to any card to point to one specific video you like; it takes priority.

### 10. Phone-first details

- `viewport-fit=cover` + `env(safe-area-inset-top/bottom)` padding keeps content clear of the notch and home bar on iPhones. The tab bar owns the bottom inset.
- Primary buttons and the tab bar sit at the bottom, where your thumb is. Exception: the name step puts Continue right under the input, because the iPhone keyboard would cover a bottom button.
- The diagram on the answer face uses `flex-1` with a small `min-h` so it shrinks on short phones instead of pushing the Next button off screen; tap it to see it full width. Onboarding steps scroll in the middle so the main button never gets pushed off a short screen.
- `overscroll-behavior: none` stops the iOS rubber band effect on the whole page (the feed does its own, gentler one).
- Inputs are at least 16px, otherwise iOS zooms in on focus and never zooms back out.
- `touch-action: manipulation` on buttons removes the double-tap-to-zoom delay; `-webkit-tap-highlight-color: transparent` removes the grey tap flash, and every button has its own `:active` press state (a small `scale(0.97)`).
- `interactive-widget=resizes-content` in the viewport tag makes the Android keyboard shrink the layout, so `100dvh` follows it.
- Slider thumb and tick labels are sized for thumbs (44px touch targets), and the tick labels are tappable.
- On a laptop the app stays a centered phone-width column (`max-w-md`).

### 11. Theming

shadcn components read CSS variables like `--background`, `--primary`, `--muted`. `index.css` sets them once to the defrag dark palette: an **orange** primary (`#ff8a3d`) for right answers, progress, buttons and the active tab, on warm near-black neutrals (a cool blue-gray would fight the orange). Wrong answers use a rose `--destructive` (`#fb7185`) rather than a pure red, so it never reads as "another orange". Every right/wrong mark also has an icon (check or cross), so it doesn't rely on color alone. Changing the whole theme is editing those few lines. `index.html` has `class="dark"` because some shadcn classes use the `dark:` variant. The `@/` import alias (in `tsconfig.json` and `vite.config.ts`) is what shadcn's generated files use.

---

## Adding a card

1. Add an object to `CARDS` in `src/data/content.ts`, in its topic's **teaching order** (basics before core before advanced), with `difficulty` (1 basics, 2 core, 3 advanced) and a `quiz` whose **first option is the right answer**. Keep wrong options plausible and about as long as the right one, or the length gives it away.
2. Either reuse an existing illustration key, or write a new component in `src/illustrations/extra.tsx` (its `Cells` helper draws an array row, `Seq` a message sequence between two or three actors) and add it to `ILLUSTRATIONS` in `index.tsx`.
3. Run `npm test`: `content.test.ts` checks ids, four distinct options, that the right answer is never more than 10 characters longer than the longest wrong one (a longer right answer is a tell, and on a phone it is the only option that wraps to two lines), basics-first order, enough basics per topic and that the diagram exists.

---

## Testing

`src/lib/logic.test.ts` covers: date math across month, year and daylight saving boundaries, every Leitner transition (including "a wrong answer always comes back sooner than a right one"), deck priority and limits, basics first in every topic (teaching order kept, round robin across topics), the difficulty ramp (basics only in week 1, harder cards only as a last resort, core from week 2), the quiz shuffle (every option once, same order after a reload), the swipe math (never more than one card, flicks, rubber banding, release speed), view history (counted once a day, same object when nothing changed), Library filters, search and due labels, keeping rated cards when settings change, and streak growth and reset. Shuffling takes an injectable `random` function so tests are deterministic. That's a small example of **dependency injection**, which ties back to the SOLID card.

---

## Ideas for next versions

- **PWA**: add a manifest and service worker so it installs to the home screen and works offline.
- **Accounts + sync**: backend so progress follows you across devices.
- **Daily reminder**: push notification at a time you pick.
- **More content / content from JSON**: load cards from a file or a headless CMS.
- **Re-ask missed cards** at the end of the same session, not only tomorrow.
- **SM-2 algorithm** instead of fixed Leitner boxes.
