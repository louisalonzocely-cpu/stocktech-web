// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import path from 'node:path';

// https://astro.build/config
export default defineConfig({
  site: 'https://stocktech-web.netlify.app',
  output: 'static',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwind()],
    resolve: {
      alias: {
        '@': path.resolve('./src'),
      },
    },
  },
});