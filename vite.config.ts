import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  server: {
    proxy: {
      // Прокси для всех запросов, начинающихся с /api
      '/api': {
        target: 'http://localhost:5000', // Порт вашего бэкенда
        changeOrigin: true,
      }
    }
  }
});
