import pages from '@/lib/page-registry.json';

export type SiteSearchEntry = {
  title: string;
  page: string;
  href: string;
  text: string;
};

const shortcuts: SiteSearchEntry[] = [
  {title: 'Camping passes', page: 'Tickets & Passes', href: '/tickets-passes#camping-passes',
    text: 'Buy campsite and campground access passes, compare standard and electric sites.'},
  {title: 'Wristband help', page: 'Wristband Activation', href: '/wristband-activation',
    text: 'Register your wristband, set up cashless payments, get a replacement, or reset your PIN.'},
];

export const siteSearchFallback = pages.filter(page => page.slug !== 'design-system').map(page => ({
  title: page.title,
  page: page.title,
  href: page.slug === 'home' ? '/' : '/' + page.slug,
  text: [page.description, ...page.sections].join(' '),
}));

function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

function words(text: string) {
  return normalize(text).split(' ').map(word => {
    if (word.endsWith('sses')) return word.slice(0, -2);
    return word.length > 4 && word.endsWith('s') ? word.slice(0, -1) : word;
  });
}

export function searchSite(query: string, entries: readonly SiteSearchEntry[]) {
  const phrase = normalize(query);
  if (!phrase) return [];

  const terms = [...new Set(words(query))];
  const results = new Map<string, {entry: SiteSearchEntry; score: number}>();
  for (const entry of [...shortcuts, ...entries]) {
    const title = normalize(entry.title);
    const titleWords = new Set(words(entry.title));
    const pageWords = new Set(words(entry.page));
    const bodyWords = new Set(words(entry.text));
    let score = title === phrase ? 45 : title.includes(phrase) ? 18 : 0;

    if (terms.some(term => !titleWords.has(term) && !pageWords.has(term) && !bodyWords.has(term))) continue;
    for (const term of terms) {
      score += titleWords.has(term) ? 9 : pageWords.has(term) ? 4 : 1;
    }
    if (normalize(entry.text).includes(phrase)) score += 4;

    if (score > (results.get(entry.href)?.score ?? 0)) results.set(entry.href, {entry, score});
  }
  return [...results.values()].sort((a, b) => b.score - a.score).map(result => result.entry);
}

let searchIndex: Promise<SiteSearchEntry[]> | undefined;

export function loadSiteSearchIndex() {
  searchIndex ??= fetch('/site-search-index.json').then(response => {
    if (!response.ok) throw new Error('Search index unavailable');
    return response.json() as Promise<SiteSearchEntry[]>;
  }).catch(() => {
    searchIndex = undefined;
    return siteSearchFallback;
  });
  return searchIndex;
}
