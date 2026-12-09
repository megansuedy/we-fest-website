import { readFile, writeFile } from 'node:fs/promises';
import html from 'next/dist/compiled/node-html-parser/index.js';

const pages = JSON.parse(await readFile('lib/page-registry.json', 'utf8'));
const entries = [];

function cleanText(node) {
  return node?.structuredText.replace(/\s+/g, ' ').trim() ?? '';
}

for (const page of pages) {
  if (page.slug === 'design-system') continue;

  const filename = page.slug === 'home' ? 'index' : page.slug;
  const href = page.slug === 'home' ? '/' : '/' + page.slug;
  const document = html.parse(await readFile(`.next/server/app/${filename}.html`, 'utf8'));
  const main = document.querySelector('main');
  if (!main) throw new Error('Missing main content for ' + page.slug);
  for (const element of main.querySelectorAll('script, style, svg, .sr-only, .wf-festival-gallery, .wf-festival-banner')) {
    element.remove();
  }

  entries.push({title: page.title, page: page.title, href, text: cleanText(main)});
  for (const block of main.querySelectorAll('section[id], article[id]')) {
    const heading = block.querySelector('h2, h3, .wf-ticket-card-title');
    const title = cleanText(heading);
    if (!title) continue;
    entries.push({title, page: page.title, href: href + '#' + block.id, text: cleanText(block)});
  }
}

// Keep the index in public so Vercel can deploy it independently of prerender storage.
await writeFile('public/site-search-index.json', '[\n' + entries.map(entry => JSON.stringify(entry)).join(',\n') + '\n]\n');
console.log(`Indexed ${entries.length} pages and sections for site search.`);
