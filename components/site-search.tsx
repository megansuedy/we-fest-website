"use client";

import {useEffect, useId, useRef, useState} from 'react';
import {ArrowUpRight, Search} from 'lucide-react';
import {loadSiteSearchIndex, searchSite, siteSearchFallback} from '@/lib/site-search';

const campingExample = 'Camping passes';
const wristbandExample = 'Wristband help';
const placeholderFrames = [
  ...Array.from(campingExample, (_, index) => campingExample.slice(0, index + 1)),
  ...Array<string>(9).fill(campingExample),
  ...Array.from(campingExample, (_, index) => campingExample.slice(0, -index - 1)),
  ...Array.from(wristbandExample, (_, index) => wristbandExample.slice(0, index + 1)),
];

function SiteSearchField({demo = false, onNavigate, inputRef}: {
  demo?: boolean;
  onNavigate: () => void;
  inputRef?: React.Ref<HTMLInputElement>;
}) {
  const id = useId();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(siteSearchFallback);
  const [focused, setFocused] = useState(false);
  const [example, setExample] = useState('');
  const results = searchSite(query, index);
  const visibleResults = results.slice(0, 8);

  useEffect(() => {
    let active = true;
    loadSiteSearchIndex().then(entries => {
      if (active) setIndex(entries);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!demo || focused || query || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const timer = window.setInterval(() => {
      setExample(placeholderFrames[frame++]);
      if (frame === placeholderFrames.length) window.clearInterval(timer);
    }, 90);
    return () => window.clearInterval(timer);
  }, [demo, focused, query]);

  return (
    <form className="wf-site-search" role="search" aria-label="WE Fest site search" onSubmit={event => {
      event.preventDefault();
      if (results[0]) {
        onNavigate();
        window.location.assign(results[0].href);
      }
    }}>
      <div className="wf-site-search-input">
        <label className="sr-only" htmlFor={id}>Search the WE Fest site</label>
        <input id={id} ref={inputRef} type="search" value={query}
          onChange={event => setQuery(event.target.value)} onFocus={() => setFocused(true)}
          placeholder={demo && !focused && example ? example : 'Search the site…'}
          autoComplete="off" />
        <button type="submit" aria-label="Search"><Search aria-hidden="true" /></button>
      </div>
      {query.trim() && (
        <div className="wf-site-search-results">
          <p role="status">
            {results.length === 0 ? 'No matches found.' : `${results.length} ${results.length === 1 ? 'result' : 'results'}${results.length > visibleResults.length ? ', showing top 8' : ''}`}
          </p>
          {visibleResults.length > 0 && (
            <ul>
              {visibleResults.map(result => (
                <li key={result.href}>
                  <a href={result.href} onClick={onNavigate}>
                    <span><strong>{result.title}</strong>{result.page !== result.title && <small>{result.page}</small>}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </form>
  );
}

export function MenuSiteSearch({onNavigate}: {onNavigate: () => void}) {
  return <SiteSearchField onNavigate={onNavigate} />;
}

export function HeaderSiteSearch() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <div className="wf-header-search"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setOpen(true); }}
      onPointerLeave={event => {
        if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) setOpen(false);
      }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation();
          setOpen(false);
          button.current?.focus();
        }
      }}>
      <button type="button" className="wf-header-search-toggle" ref={button}
        aria-label="Open site search" aria-controls={id} aria-expanded={open} onClick={() => {
          setOpen(true);
          requestAnimationFrame(() => input.current?.focus());
        }}>
        <Search aria-hidden="true" />
      </button>
      <div className="wf-header-search-panel" id={id} hidden={!open}>
        {open && <SiteSearchField demo onNavigate={() => setOpen(false)} inputRef={input} />}
      </div>
    </div>
  );
}
