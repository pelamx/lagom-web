import type { APIRoute } from 'astro';
import { products } from '../data/products';
import { solutions } from '../data/solutions';
import { href, locales, pageKeys } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const paths = locales.flatMap((l) => [
    ...pageKeys.map((key) => href(l, key)),
    ...products.map((p) => href(l, 'products', p.slug)),
    ...solutions.map((s) => href(l, 'solutions', s.id)),
  ]);
  const urls = paths.map((p) => `<url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
