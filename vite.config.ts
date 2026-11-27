import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves this project site from /<repo-name>/
  base: '/Portfolio/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
  },
});
