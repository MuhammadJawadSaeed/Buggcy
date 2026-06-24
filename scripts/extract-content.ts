import fetch from 'node-fetch';
import * as cheerio from 'cheerio';
import { promises as fs } from 'fs';
import path from 'path';

const BASE_URL = 'https://www.buggcy.com';

/**
 * Resolve a relative href to an absolute URL. Ignores external links.
 */
function resolveUrl(href: string): string | null {
  if (!href) return null;
  // absolute URL on same domain
  if (href.startsWith('http')) {
    try {
      const u = new URL(href);
      if (u.origin === BASE_URL) return u.toString();
    } catch {}
    return null;
  }
  // relative path – ensure it starts with /
  const clean = href.startsWith('/') ? href : `/${href}`;
  return `${BASE_URL}${clean}`;
}

/**
 * Extract visible textual content from a page.
 * Returns an ordered array of objects containing the element tag and its trimmed text.
 */
function extractText(html: string): { tag: string; text: string }[] {
  const $ = cheerio.load(html);
  const elements: { tag: string; text: string }[] = [];
  // Grab headings, paragraphs, list items – in document order
  $('h1, h2, h3, h4, h5, h6, p, li').each((_i, el) => {
    const txt = $(el).text().trim();
    if (txt) elements.push({ tag: el.tagName.toLowerCase(), text: txt });
  });
  return elements;
}

/**
 * Write JSON data to src/data/content/<slug>.json
 */
async function writeContent(slug: string, data: unknown) {
  const outDir = path.resolve('src', 'data', 'content');
  await fs.mkdir(outDir, { recursive: true });
  const filePath = path.join(outDir, `${slug}.json`);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  console.log(`✓ wrote ${filePath}`);
}

/**
 * Main orchestrator – crawl homepage, discover internal pages, extract text.
 */
async function main() {
  const visited = new Set<string>();
  const queue: string[] = [BASE_URL];
  // Ensure we also crawl known sections even if not linked on the homepage
  const additionalPaths = [
    '/about',
    '/services',
    '/industries',
    '/why-buggcy',
    '/portfolio',
    '/blog',
    '/careers',
    '/contact',
  ];
  additionalPaths.forEach(p => queue.push(`${BASE_URL}${p}`));

  while (queue.length) {
    const url = queue.shift()!;
    if (visited.has(url)) continue;
    visited.add(url);
    console.log(`Fetching ${url}`);
    try {
      const res = await fetch(url);
      const html = await res.text();
      const $ = cheerio.load(html);

      // Determine slug for storage (home => index)
      const pathname = new URL(url).pathname.replace(/^\//, '').replace(/\/.+$/, '');
      const slug = pathname === '' ? 'index' : pathname.replace(/\//g, '-');

      const content = {
        url,
        title: $('title').text().trim(),
        extracted: extractText(html),
      };
      await writeContent(slug, content);

      // Discover further internal links (limit to first‑level navigation to avoid deep crawl)
      $('a[href]').each((_i, el) => {
        const href = $(el).attr('href');
        const resolved = resolveUrl(href || '');
        if (resolved && !visited.has(resolved) && !queue.includes(resolved)) {
          // Only enqueue pages that match one of the required sections (simple keyword filter)
          const keywords = ['about', 'services', 'industries', 'why', 'portfolio', 'blog', 'careers', 'contact'];
          if (keywords.some(k => resolved.toLowerCase().includes(k))) {
            queue.push(resolved);
          }
        }
      });
    } catch (e) {
      console.error(`⚠️ error fetching ${url}:`, e);
    }
  }
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
