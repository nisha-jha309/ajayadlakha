import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { publicCmsApi } from '@/services/publicCmsApi';
import { WORK_ITEMS } from './workData';
import './Work.css';

const INITIAL_VISIBLE = 7; // First 2 full rows (3 + 4 cards)

export default function Work() {
  useDocumentTitle('Work — Case Studies');

  const [works, setWorks] = useState(WORK_ITEMS);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const searchInputRef = useRef(null);

  useEffect(() => {
    let active = true;
    publicCmsApi.getWorks().then((res) => {
      if (active && res?.items?.length) {
        setWorks(res.items);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const term = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    if (!term) return works;
    return works.filter(
      (item) =>
        item.client.toLowerCase().includes(term) ||
        item.title.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)
    );
  }, [term, works]);

  const hasMore = !term && visibleCount < filteredItems.length;

  function handleToggleSearch() {
    setSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        requestAnimationFrame(() => searchInputRef.current?.focus());
      } else {
        setQuery('');
      }
      return next;
    });
  }

  function handleClearSearch() {
    setQuery('');
    searchInputRef.current?.focus();
  }

  return (
    <div className="work-page">
      {/* Minimal Search Bar */}
      <div className="work-toolbar">
        <div className={`search-box${searchOpen ? ' active' : ''}`}>
          <button
            type="button"
            className="search-toggle"
            aria-label="Search work"
            aria-expanded={searchOpen}
            onClick={handleToggleSearch}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <div className="search-input-wrap">
            <input
              ref={searchInputRef}
              type="text"
              className="search-input"
              placeholder="Search client, campaign, or category..."
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="button"
              className={`search-clear${query.length > 0 ? ' visible' : ''}`}
              aria-label="Clear search"
              onClick={handleClearSearch}
            >
              ×
            </button>
          </div>
        </div>

        <span className="results-count">
          {term
            ? `${filteredItems.length} ${filteredItems.length === 1 ? 'project' : 'projects'}`
            : ''}
        </span>
      </div>

      {/* Asymmetric Work Grid */}
      <section className="work-grid" aria-label="Featured Work">
        {filteredItems.map((item, idx) => {
          const isHidden = !term && idx >= visibleCount;
          return (
            <Link
              key={item.slug}
              to={`/work/${item.slug}`}
              className={`work-card ${item.span}${isHidden ? ' is-hidden' : ''}`}
              data-client={item.client.toLowerCase()}
              data-title={item.title.toLowerCase()}
              data-category={item.category.toLowerCase()}
            >
              <img
                src={item.image}
                alt={`${item.client} — ${item.title}`}
                className="work-card__media"
                loading="lazy"
              />
              <div className="work-card__overlay">
                <div className="work-card__content">
                  <span className="work-card__client">{item.client}</span>
                  <h2 className="work-card__title">{item.title}</h2>
                </div>
                <div className="work-card__footer">
                  <span className="work-card__tag">{item.category}</span>
                  <span className="work-card__arrow" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Empty Search State */}
      {filteredItems.length === 0 && (
        <div className="empty-state">
          No matching case studies found. Try a different client or keyword.
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div className="load-more-wrap">
          <button
            type="button"
            className="load-more-btn"
            onClick={() => setVisibleCount((prev) => prev + 6)}
          >
            Load More Work
          </button>
        </div>
      )}
    </div>
  );
}
