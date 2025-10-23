import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), vue(), tsconfigPaths()],
  resolve: {
    alias: {
      "~": "/src",
      "@": "/src",
    },
  },
});
