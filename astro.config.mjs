import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub supplies the actual target URL, including any custom domain, to CI.
const pages = new URL(process.env.PAGES_URL || 'https://varun1524.github.io/varunshah.github.io/');

export default defineConfig({
  site: pages.origin,
  base: pages.pathname,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  vite: {
    server: {
      fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/*.docx', '**/*.pdf'] },
    },
  },
});
