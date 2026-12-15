import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" makes the built files use relative paths,
// so the app works no matter which URL folder it is hosted under.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
