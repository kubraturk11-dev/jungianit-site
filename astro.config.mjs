import { defineConfig } from 'astro/config';

// On GitHub Pages the workflow passes the real URL and base path.
// Once jungian.it is connected, base becomes "/" automatically.
export default defineConfig({
  site: process.env.SITE_URL || 'https://jungian.it.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
