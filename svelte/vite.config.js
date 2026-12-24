import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const root = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(root, '..');

export default defineConfig({
  root,
  publicDir: resolve(repoRoot, 'public'),
  base: process.env.BASE_PATH || '/',
  plugins: [svelte()],
  resolve: {
    alias: {
      '@svg-layout': resolve(repoRoot, 'app/lib/svg-layout'),
      '@jsons': resolve(repoRoot, 'app/jsons'),
      '@templates': resolve(repoRoot, 'app/templates')
    }
  },
  server: {
    fs: {
      allow: [repoRoot]
    }
  },
  preview: {
    port: 4174,
    strictPort: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        about: resolve(root, 'about/index.html')
      }
    }
  },
  test: {
    include: ['tests/**/*.test.js']
  }
});
