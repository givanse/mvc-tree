import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root,
  publicDir: resolve(root, 'public'),
  base: process.env.BASE_PATH || '/',
  plugins: [svelte()],
  resolve: {
    alias: {
      '@svg-layout': resolve(root, 'app/lib/svg-layout'),
      '@jsons': resolve(root, 'app/jsons'),
      '@templates': resolve(root, 'app/templates')
    }
  },
  server: {
    fs: {
      allow: [root]
    }
  },
  preview: {
    port: 4173,
    strictPort: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        about: resolve(root, 'about/index.html'),
        notFound: resolve(root, '404.html')
      }
    }
  },
  test: {
    include: ['tests/**/*.test.js']
  }
});
