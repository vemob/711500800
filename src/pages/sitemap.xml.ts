import { cities, cityPath } from '../data/cities';
import type { APIRoute } from 'astro';
import { languages, home } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const links = languages.flatMap((lang) =>
    ['', 'legal/', 'privacy/'].map(
      (path) => '<url><loc>' + new URL(home(lang) + path, site).href + '</loc></url>',
    ),
  );
  for (const {slug} of cities) {
    links.push('<url><loc>' + new URL(cityPath(slug), site).href + '</loc></url>');
  }
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      links.join('\n') +
      '\n</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
