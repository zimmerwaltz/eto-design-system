import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    emptyOutDir: false,
    lib: {
      entry: resolve(fileURLToPath(new URL(".", import.meta.url)), "src/library.ts"),
      formats: ["es"],
      fileName: "eto-design-system",
      cssFileName: "eto-design-system",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
    },
  },
});
