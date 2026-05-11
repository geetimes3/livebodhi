import { defineConfig } from 'astro/config';

// Static site for Cloudflare Pages deployment.
// Build output goes to ./dist; deploy command: `npm run build`.
export default defineConfig({
  site: 'https://livebodhi.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
