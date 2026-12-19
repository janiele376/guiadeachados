import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// Troque pela URL final do site (usada no sitemap e nas tags canônicas).
export default defineConfig({
  site: 'https://guiadeachados.netlify.app/',
  integrations: [sitemap(), icon()],
});
