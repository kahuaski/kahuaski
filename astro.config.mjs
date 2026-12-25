// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import { siteConfig } from './src/config/site.ts';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  site: siteConfig.url,
  integrations: [
    sitemap({
      serialize(item) {
        const isHome = item.url === `${siteConfig.url}/` || item.url === siteConfig.url;
        return {
          ...item,
          lastmod: new Date().toISOString(),
          changefreq: isHome ? 'weekly' : 'monthly',
          priority: isHome ? 1.0 : 0.8,
        };
      },
    }),
    react(),
  ],
});
