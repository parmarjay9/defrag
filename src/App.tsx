// Top level: decides which screen to show.
//   no settings yet  -> onboarding
//   settings open    -> settings screen
//   otherwise        -> today's feed

import { useState } from "react";
import { useAppState } from "./hooks/useAppState";
import { currentStreak } from "./lib/streak";
import Setup from "./components/Setup";
import Feed from "./components/Feed";

export default function App() {
  const app = useAppState();
  const [editing, setEditing] = useState(false);

  if (!app.settings) {
    return <Setup onSave={app.updateSettings} />;
  }

  if (editing) {
    return (
      <Setup
        initial={app.settings}
        onSave={(s) => {
          app.updateSettings(s);
          setEditing(false);
        }}
        onCancel={() => setEditing(false)}
        onReset={app.resetEverything}
      />
    );
  }

  if (!app.ready || !app.session) return null; // one render while today's deck is built

  return (
    <Feed
      session={app.session}
      progress={app.progress}
      settings={app.settings}
      streak={currentStreak(app.stats, app.today)}
      today={app.today}
      onRate={app.rate}
      onDone={app.markDayComplete}
      onSettings={() => setEditing(true)}
    />
  );
}
