import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Runs the site inside Cloudflare's real Workers runtime, both in `npm run dev`
// and in production, so local behavior (incl. the D1 database) matches live.
export default defineConfig({
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tsconfigPaths(),
    // TanStack Start must come before the React plugin.
    tanstackStart(),
    react(),
  ],
});
