import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { navLinks } from './src/data/nav';

export default defineConfig({
  // GitHub Pages serves this project site from /<repo-name>/
  base: '/Portfolio/',
  plugins: [
    react(),
    {
      name: 'portfolio-pages',
      apply: 'build',
      generateBundle: {
        order: 'post',
        handler(_options, bundle) {
          const index = bundle['index.html'];
          if (index?.type !== 'asset') this.error('Missing portfolio HTML entry point');

          for (const { id } of navLinks) {
            this.emitFile({ type: 'asset', fileName: `${id}/index.html`, source: index.source });
          }
        },
      },
    },
  ],
  build: {
    chunkSizeWarningLimit: 900,
  },
});
