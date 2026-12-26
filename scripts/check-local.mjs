// Run from the repository root after npm run build.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = file => readFileSync('dist/' + file, 'utf8');
const paths = new Set(readdirSync('dist', { recursive: true }).map(p => p.replaceAll('\\', '/')));
const slugs = readdirSync('src/data/localidades').map(f => f.replace(/\.json$/, ''));
const site = 'https://711500800.es';
const sitemap = read('sitemap.xml');
const titles = new Set(), descriptions = new Set(), paragraphs = new Set();
assert.doesNotMatch(read('_headers'), /X-Robots-Tag:.*noindex/i);
assert.doesNotMatch(read('robots.txt'), /Disallow:\s*\//i);
assert(read('robots.txt').includes('Sitemap: ' + site + '/sitemap.xml'));
const featured = slugs.filter(slug => slug !== 'almoradi');
assert(slugs.includes('almoradi') && featured.includes('la-zenia'));
assert.equal(featured.length, 18);
assert.equal(sitemap.match(/<loc>/g)?.length, 12 + slugs.length);

for (const page of paths) {
  if (!page.endsWith('.html')) continue;
  const html = read(page);
  if (page === '404.html') assert.match(html, /<meta name="robots" content="noindex/);
  else assert.doesNotMatch(html, /<meta [^>]*noindex/i);
  for (const [,value] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
    if (value.startsWith('tel:')) assert.equal(value, 'tel:+34711500800');
    if (value.startsWith('https://wa.me/')) assert.equal(value, 'https://wa.me/34711500800');
    for (const item of value.split(', ')) {
      const url = new URL(item.split(' ')[0], site + '/' + page);
      if (url.origin !== site) continue;
      const file = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
      assert(paths.has(file), page + ' → ' + file);
      if (url.hash) assert(read(file).includes('id="' + url.hash.slice(1) + '"'), url.href);
    }
  }
}

for (const slug of slugs) {
  const route = '/transporte/' + slug + '/';
  const page = read(route.slice(1) + 'index.html');
  for (const prefix of ['', 'en/', 'uk/', 'fr/']) {
    const html = read(prefix + 'index.html');
    assert.equal(html.includes('href="' + route + '"'), featured.includes(slug), prefix + route);
    assert.equal(html.includes('data-city="' + page.match(/<h1>CargaTaxi en (.+?) <span>/)[1] + '"'), featured.includes(slug));
  }
  assert(sitemap.includes('<loc>' + site + route + '</loc>'));
  assert(page.includes('rel="canonical" href="' + site + route + '"'));
  assert.equal(page.match(/<h1\b/g)?.length, 1);
  assert.match(page, /<h1>CargaTaxi en /);
  titles.add(page.match(/<title>(.+?)<\/title>/)[1]);
  descriptions.add(page.match(/<meta name="description" content="([^"]+)"/)[1]);
  const article = page.match(/<article\b[^>]*>([\s\S]+?)<\/article>/)[1];
  for (const [,p] of article.matchAll(/<p>([\s\S]+?)<\/p>/g)) {
    const text = p.replace(/<[^>]+>/g, '').trim();
    assert(!paragraphs.has(text), 'Repeated paragraph in ' + slug);
    paragraphs.add(text);
  }
  const graph = JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
  assert.deepEqual(graph.map(item => item['@type']), ['MovingCompany','Service','BreadcrumbList']);
  assert.equal(graph[1].provider['@id'], graph[0]['@id']);
}
assert.equal(titles.size, slugs.length);
assert.equal(descriptions.size, slugs.length);
console.log(slugs.length, 'local pages verified,', paragraphs.size, 'unique paragraphs');
