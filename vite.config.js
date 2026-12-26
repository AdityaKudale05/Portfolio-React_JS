import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative paths work on any host, including a GitHub Pages subfolder.
  base: "./",
  // Same output folder as the old Create React App build.
  build: { outDir: "build" },
});
