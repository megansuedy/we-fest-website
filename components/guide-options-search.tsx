'use client';

import {useId, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {SearchField} from '@/components/inner-ui';

export type GuideOption = {
  title: string;
  category: string;
  href: string;
  description: string;
  keywords?: string;
  badge?: string;
};

function searchWords(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
    .replaceAll('+', ' plus ').match(/[a-z0-9]+/g) ?? [];
}

export function GuideOptionsSearch({options}: {options: readonly GuideOption[]}) {
  const resultsId = useId();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [browseAll, setBrowseAll] = useState(false);
  const terms = searchWords(query);
  const categories = [...new Set(options.map(option => option.category))];
  const filtering = Boolean(query.trim() || category);
  const showResults = filtering || browseAll;
  const results = showResults ? options.filter(option => {
    if (category && option.category !== category) return false;
    const words = searchWords([option.title, option.category, option.description, option.keywords].join(' '));
    return terms.every(term => words.some(word => word.startsWith(term)));
  }) : [];

  function toggleResults() {
    if (filtering) {
      setQuery('');
      setCategory('');
      setBrowseAll(false);
    } else {
      setBrowseAll(open => !open);
    }
  }

  return <div className="wf-guide-options">
    <div className="wf-filter-bar">
      <SearchField label="Search WE Fest options" value={query} onChange={setQuery}
        placeholder="Search tickets, camping, food, and more…" />
      <label>Category
        <select value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">All options</option>
          {categories.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <button type="button" className="wf-guide-options-toggle" aria-expanded={showResults}
        aria-controls={resultsId} onClick={toggleResults}>
        {filtering ? 'Reset filters' : browseAll ? 'Hide options' : 'Browse all options'}
      </button>
    </div>
    <div id={resultsId} className="wf-page-search-results" hidden={!showResults}>
      <div className="wf-search-results-heading">
        <p role="status">{showResults ? `${results.length} ${results.length === 1 ? 'option' : 'options'}` : ''}</p>
      </div>
      {results.length ? <ul aria-label="Matching WE Fest options" tabIndex={0}>
        {results.map(option => <li key={option.href}>
          <a href={option.href}>
            <span>{option.category}{option.badge && ' · ' + option.badge}</span>
            <h3>{option.title}</h3>
            <p>{option.description}</p>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </li>)}
      </ul> : <p>No options match. Try another search or category.</p>}
    </div>
  </div>;
}
