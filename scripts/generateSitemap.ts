import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { routeManifest, DOMAIN } from '../src/data/routeManifest';

function fmtDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

export async function generateSitemap(_projectRoot: string, outDir: string) {
  const today = fmtDate(new Date());
  const canonicalRoutes = routeManifest.filter((r) => r.isCanonical);

  const urls = canonicalRoutes.map((route) => {
    const lastMod = route.lastModified || today;
    const priority =
      route.path === '/'
        ? '1.00'
        : route.path === '/works' || route.path === '/works/examflow-os'
        ? '0.95'
        : route.path.startsWith('/works/') && !route.path.includes('/blog/')
        ? '0.90'
        : '0.85';
    const changefreq = route.path === '/about' || route.path === '/contact' || route.path.includes('/blog/') || route.path.startsWith('/writing/')
      ? 'monthly'
      : 'weekly';

    return `  <url>\n    <loc>${route.canonicalUrl}</loc>\n    <lastmod>${lastMod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap, 'utf8');
}

// Allow direct CLI execution: `npx tsx scripts/generateSitemap.ts`
const isMain = import.meta.url === pathToFileURL(process.argv[1] || '').href;
if (isMain) {
  const root = process.cwd();
  generateSitemap(root, path.join(root, 'public')).then(() => {
    const count = routeManifest.filter((r) => r.isCanonical).length;
    console.log(`[sitemap] Successfully generated canonical public/sitemap.xml (${count} URLs from ${DOMAIN})`);
  });
}
