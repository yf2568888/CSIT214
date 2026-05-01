import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Use relative asset URLs so the bundle works under any base path
  // (root or behind a reverse proxy on /<sub-path>/). The actual base path
  // is injected at runtime by the Go backend via the <base href="..."> tag.
  base: "./",
  build: {
    // Embed-friendly output: the Go backend uses //go:embed all:dist on
    // internal/static/dist, so vite must write the bundle there.
    outDir: "../internal/static/dist",
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
  },
});
