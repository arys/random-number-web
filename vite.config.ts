import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Note: `css.postcss` is set to an inline empty config so Vite does NOT
// walk up to the repo root and pick up an unrelated `postcss.config.js`
// from a sibling project.
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: { plugins: [] },
  },
});
