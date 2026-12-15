// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';
import path from 'node:path';

// https://astro.build/config
export default defineConfig({
  site: 'https://stocktech-web.netlify.app',
  output: 'static',
  adapter: netlify({
    imageService: 'netlify',
  }),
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