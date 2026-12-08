/**
 * Prefixes an internal path with the site's configured base path
 * (astro.config.mjs -> base), so links keep working whether the site is
 * deployed at a domain root or under /repo-name/ on GitHub Pages.
 *
 * Usage: withBase('/blog/') or withBase('blog')
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL; // e.g. "/" or "/4t7k-site/"
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}
