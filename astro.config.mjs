import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// ---------------------------------------------------------------------------
// GitHub Pages setup
// ---------------------------------------------------------------------------
// Right now this assumes you'll deploy this as its OWN repo (a "project site"),
// e.g. github.com/tanishqt7/4t7k-site -> https://tanishqt7.github.io/4t7k-site/
//
// 1. Update `site` below to match your GitHub username.
// 2. Update `base` below to match your repo name (must start AND end with "/").
// 3. Once you buy a custom domain:
//      - set `site` to your domain, e.g. "https://4t7k.com"
//      - delete the `base` line entirely
//      - add a `public/CNAME` file containing just your domain name
// ---------------------------------------------------------------------------
export default defineConfig({
  site: 'https://tanishqt7.github.io',
  base: '/4t7k-site/',
  integrations: [mdx(), sitemap()],
});
