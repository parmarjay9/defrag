import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { Toaster } from "./components/ui/sonner";
import { migrateOldKeys } from "./lib/storage";
import "./index.css";

migrateOldKeys(); // before the first render, so the app reads data saved under the old name

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    {/* One Toaster for the whole app. Top center so toasts never cover the tab bar or the rating buttons. */}
    <Toaster position="top-center" />
  </StrictMode>,
);
