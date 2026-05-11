import { defineConfig } from 'astro/config';

// Static site for GitHub Pages deployment.
// Build output goes to ./dist; deploy command: `npm run build`.
export default defineConfig({
  site: 'https://geetimes3.github.io',
  base: '/livebodhi',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
