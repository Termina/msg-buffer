import { defineConfig } from "vite";
import { respoCssPlugin } from "./.calcit/modules/respo.calcit/vite-plugin-respo-css.mjs";

export default defineConfig({
  plugins: [respoCssPlugin()],
  build: {
    minify: "oxc",
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("@google/genai")) {
            return "genai";
          }

          if (id.includes("/openai/") || id.includes("/openai@")) {
            return "openai";
          }

          if (
            id.includes("/node_modules/respo") ||
            id.includes("/node_modules/reel") ||
            id.includes("/node_modules/@calcit/procs")
          ) {
            return "vendor-core";
          }
        },
      },
    },
  },
});
