import registry from '@/lib/page-registry.json';
import type {Progress} from '@/lib/page-tracker';

type SitemapPage = Progress & {title: string; parent: string | null};
const pageBySlug = new Map(registry.map(page => [page.slug, page]));
const branches = registry.filter(page => page.parent === 'home');

function branchSlug(page: SitemapPage) {
  let root = page.slug;
  let parent = page.parent;
  while (parent && parent !== 'home') {
    root = parent;
    parent = pageBySlug.get(parent)?.parent ?? null;
  }
  return root;
}

type EditPage = (page: Progress) => void;

function PageTile({page, onEdit}: {page: SitemapPage; onEdit?: EditPage}) {
  const href = page.slug === 'home' ? '/' : '/' + page.slug;

  return <li className="tracker-page-tile">
    <a href={href} target="_blank" rel="noreferrer">
      <img src={'/assets/tracker-thumbnails/' + page.slug + '.webp'} alt=""
        width={480} height={300} loading="lazy" decoding="async" />
      <span>{page.title} <span aria-hidden="true">↗</span></span>
    </a>
    <div>
      <span className={'tracker-status status-' + page.status.toLowerCase().replaceAll(' ', '-')}>{page.status}</span>
      {onEdit && <button type="button" className="tracker-button" onClick={() => onEdit(page)}
        aria-label={'Update ' + page.title}>Update</button>}
    </div>
  </li>;
}

export function PageTrackerSitemap({pages, onEdit}: {pages: SitemapPage[]; onEdit?: EditPage}) {
  const home = pages.find(page => page.slug === 'home');

  return <div className="tracker-sitemap">
    {home && <ul className="tracker-sitemap-home" aria-label="Homepage">
      <PageTile page={home} onEdit={onEdit} />
    </ul>}
    <div className="tracker-sitemap-branches">
      {branches.map(branch => {
        const entries = pages.filter(page => branchSlug(page) === branch.slug);
        if (!entries.length) return null;
        const landing = entries.find(page => page.slug === branch.slug);
        const children = entries.filter(page => page.slug !== branch.slug);
        const headingId = 'tracker-branch-' + branch.slug;

        return <section key={branch.slug} aria-labelledby={headingId}>
          <h2 id={headingId}>{branch.title}</h2>
          <ul className="tracker-sitemap-grid">
            {landing && <PageTile page={landing} onEdit={onEdit} />}
            {children.map(page => <PageTile key={page.slug} page={page} onEdit={onEdit} />)}
          </ul>
        </section>;
      })}
    </div>
  </div>;
}
