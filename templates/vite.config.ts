import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // base: 'https://agro-chatai-v7.onrender.com/',  // ← URL ABSOLUTA completa
  base: 'https://agro-chatai-v8.onrender.com/',  // ← URL ABSOLUTA completa
  server: {
    fs: {
      allow: ['..'] // ← Para desarrollo
    },
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  build: {
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: undefined // ← Evita chunking complejo
      }
    }
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
