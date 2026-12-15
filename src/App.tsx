// Top level: decides which screen to show.
//   not onboarded yet -> onboarding (welcome, name, topics, cards per day)
//   otherwise         -> three tabs: Today (the feed), Library, Profile

import { lazy, Suspense, type ReactNode } from "react";
import { useAppState } from "./hooks/useAppState";
import { currentStreak } from "./lib/streak";
import { cn } from "./lib/utils";
import Feed from "./components/Feed";
import Library from "./components/Library";
import Profile from "./components/Profile";
import TabBar from "./components/TabBar";

// Code splitting: onboarding (and motion, the animation library only it uses) is a separate file
// that is only downloaded on first launch. Returning users skip about a fifth of the JavaScript.
const Onboarding = lazy(() => import("./components/Onboarding"));

export default function App() {
  const app = useAppState();
  const { tab, setTab } = app;

  if (!app.settings) {
    return (
      <Suspense fallback={null}>
        <Onboarding initial={app.savedDraft} onDone={app.completeOnboarding} />
      </Suspense>
    );
  }

  if (!app.ready || !app.session) return null; // one render while today's deck is built

  const streak = currentStreak(app.stats, app.today);
  const todayLeft = app.session.cardIds.filter((id) => !app.session!.ratings[id]).length;

  return (
    <div className="mx-auto flex h-dvh max-w-md flex-col">
      <main className="relative min-h-0 flex-1">
        <Panel active={tab === "today"}>
          <Feed
            session={app.session}
            progress={app.progress}
            settings={app.settings}
            streak={streak}
            today={app.today}
            active={tab === "today"}
            onAnswer={app.answer}
            onPosition={app.setPosition}
            onSeen={app.markSeen}
            onDone={app.markDayComplete}
            onOpenLibrary={() => setTab("library")}
            onOpenProfile={() => setTab("profile")}
          />
        </Panel>
        <Panel active={tab === "library"}>
          <Library history={app.history} progress={app.progress} today={app.today} onOpenToday={() => setTab("today")} />
        </Panel>
        <Panel active={tab === "profile"}>
          <Profile
            settings={app.settings}
            history={app.history}
            progress={app.progress}
            streak={streak}
            today={app.today}
            onSave={app.updateSettings}
            onReset={app.resetEverything}
          />
        </Panel>
      </main>
      <TabBar active={tab} onChange={setTab} todayLeft={todayLeft} />
    </div>
  );
}

// All three tabs stay mounted and are hidden with visibility, not unmounted or display:none.
// That way the feed keeps its place and the library keeps its search when you come back.
// `inert` stops hidden tabs from getting focus or taps.
function Panel({ active, children }: { active: boolean; children: ReactNode }) {
  return (
    <div className={cn("absolute inset-0", !active && "invisible")} inert={!active}>
      {children}
    </div>
  );
}
