/// <reference types="vitest/config" />
import { defineConfig } from 'vite';

// The world is served from the hub repo at /world/, so the build goes straight into ../world.
export default defineConfig({
  base: './',
  build: {
    outDir: '../world',
    emptyOutDir: true,
    // lang.ts waits for the English text before anything is drawn; these are the first browsers that can.
    target: ['chrome89', 'edge89', 'firefox89', 'safari15'],
    chunkSizeWarningLimit: 900,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'ranking/*.test.ts'],
  },
});
