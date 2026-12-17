import { defineConfig } from "vite";

// base './' supaya hasil build jalan di subfolder GitHub Pages /bursa-dhiks/game/
// Data kota (data.js, kota-data.js) sengaja TIDAK dibundle: dimuat dari ../
// supaya tetap satu sumber dengan web Bursa dan update tanpa rebuild game.
export default defineConfig({
  base: "./",
  build: {
    outDir: "dist",
    chunkSizeWarningLimit: 900,
  },
});
