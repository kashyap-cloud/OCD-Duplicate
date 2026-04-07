// @ts-nocheck
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { apiPlugin } from "./vite-api";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "/ocd_moments",
  server: {
    host: "::",
    port: 8080,
    hmr: {
      // Note: BrowserRouter basename should be configured in your application's entry point (e.g., App.tsx or main.tsx)
      // For example: <BrowserRouter basename="/ocd_moments">
      overlay: false,
    },
  },
  plugins: [react(), apiPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

