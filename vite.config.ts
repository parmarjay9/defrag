import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" makes the built files use relative paths,
// so the app works no matter which URL folder it is hosted under.
// The "@" alias lets imports say "@/components/ui/button" instead of "../../components/ui/button".
// shadcn/ui generates components that import this way, and tsconfig.json has the matching "paths".
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
