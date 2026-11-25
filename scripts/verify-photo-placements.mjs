import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import html from 'next/dist/compiled/node-html-parser/index.js';

const directory = '.next/server/app';
const photos = JSON.parse(await readFile('lib/festival-photos.json', 'utf8'));
const manifest = new Map(Object.values(photos).map(photo => ['/assets/' + photo.file, photo]));
const used = new Map();
let placements = 0;

for (const page of (await readdir(directory)).filter(file => !file.startsWith('_') && file.endsWith('.html'))) {
  const document = html.parse(await readFile(`${directory}/${page}`, 'utf8'));
  const pathnames = [
    ...document.querySelectorAll('img[src]').map(image => image.getAttribute('src')),
    ...document.querySelectorAll('video[poster]').map(video => video.getAttribute('poster')),
    ...document.querySelectorAll('[style]').flatMap(element =>
      [...element.getAttribute('style').matchAll(/url\(["']?([^"')]+)["']?\)/g)].map(match => match[1]),
    ),
  ];

  for (const path of pathnames) {
    const photo = manifest.get(path);
    if (!photo?.id) continue; // Shared artwork and official artist portraits are outside the editorial library.
    const content = await readFile('public' + path);
    const placement = `${page} ${path}`;
    const identities = [
      photo.id,
      photo.filename?.toLowerCase().replace(/^copy of /, ''),
      createHash('sha256').update(content).digest('hex'),
    ];
    for (const identity of new Set(identities.filter(Boolean))) {
      const previous = used.get(identity);
      if (previous) throw new Error(`Reused editorial photo: ${previous} and ${placement}`);
      used.set(identity, placement);
    }
    placements++;
  }
}

console.log(`Verified ${placements} distinct editorial photo placements across the rendered site.`);
