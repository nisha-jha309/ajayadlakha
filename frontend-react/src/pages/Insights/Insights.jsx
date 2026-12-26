import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { BLOG_ARTICLES, BLOG_FILTERS } from './blogData.jsx';
import './Insights.css';

export default function Insights() {
  useDocumentTitle('Blogs | Ajay Adlakha');

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const cardRefs = useRef({});

  const visibleIds = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return new Set(
      BLOG_ARTICLES.filter((article) => {
        const matchesCategory =
          activeFilter === 'all' || activeFilter === article.category;
        const searchable =
          `${article.categoryLabel} ${article.date} ${article.readTime} ${article.title} ${article.excerpt} Read article`.toLowerCase();
        return matchesCategory && searchable.includes(term);
      }).map((article) => article.id)
    );
  }, [activeFilter, searchQuery]);

  const count = visibleIds.size;

  function handleRecentClick(e, targetId) {
    e.preventDefault();
    setActiveFilter('all');
    setSearchQuery('');
    requestAnimationFrame(() => {
      const card = cardRefs.current[targetId];
      if (card) {
        card.focus({ preventScroll: true });
        card.scrollIntoView({ block: 'center' });
      }
    });
  }

  return (
    <div className="insights-page">
      <div className="mobile-nav">
        <Link to="/">Home</Link> &nbsp; / &nbsp; Blogs
      </div>

      <section className="blog-hero">
        <div className="wrap">
          <div className="crumb">
            <Link to="/">Home</Link> &nbsp; / &nbsp; Blogs
          </div>
          <div className="eyebrow">Thought leadership</div>
          <h1>
            Ideas for ambitious
            <br />
            entrepreneurs.
          </h1>
          <p>
            Perspectives on brand strategy, differentiation and business growth
            — inspired by the BRANDSHAALA framework.
          </p>
        </div>
      </section>

      <section className="listing">
        <div className="wrap">
          <div className="toolbar">
            <div aria-label="Filter articles" className="filters">
              {BLOG_FILTERS.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  aria-pressed={activeFilter === filter.key}
                  className="filter"
                  onClick={() => setActiveFilter(filter.key)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <input
              aria-label="Search insights"
              className="search"
              placeholder="Search insights…"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div aria-live="polite" className="results">
            {count} article{count === 1 ? '' : 's'}
          </div>

          <div className="listing-layout">
            <div className="blog-grid">
              {BLOG_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  ref={(el) => {
                    cardRefs.current[article.id] = el;
                  }}
                  className="blog-card"
                  data-category={article.category}
                  hidden={!visibleIds.has(article.id)}
                  id={article.id}
                  tabIndex={-1}
                >
                  <div className="art">{article.illustration}</div>
                  <div className="article-copy">
                    <div className="category">{article.categoryLabel}</div>
                    <div className="meta">
                      <span>{article.date}</span>
                      <span className="dot" />
                      <span>{article.readTime}</span>
                    </div>
                    <Link
                      className="blog-card-link"
                      to={`/insights/${article.slug}`}
                    >
                      <h2>{article.title}</h2>
                    </Link>
                    <p className="excerpt">{article.excerpt}</p>
                    <Link
                      className="read-more"
                      to={`/insights/${article.slug}`}
                    >
                      Read article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <aside aria-labelledby="recent-heading" className="recent-blogs">
              <div className="eyebrow">FROM THE JOURNAL</div>
              <h2 id="recent-heading">Recent Blogs</h2>
              <p className="recent-intro">
                Explore the latest additions to our insights collection.
              </p>
              <div className="recent-items">
                {BLOG_ARTICLES.map((article) => (
                  <Link
                    key={`recent-${article.id}`}
                    className="recent-item"
                    data-target={article.id}
                    to={`/insights/${article.slug}`}
                    onClick={(e) => handleRecentClick(e, article.id)}
                  >
                    <span className="recent-number">{article.number}</span>
                    <span className="recent-body">
                      <span className="recent-category">
                        {article.categoryLabel}
                      </span>
                      <strong>{article.title}</strong>
                      <span className="recent-meta">
                        {article.date} · {article.readTime}
                      </span>
                    </span>
                    <span aria-hidden="true" className="recent-arrow">
                      ↗
                    </span>
                  </Link>
                ))}
              </div>
              <p className="recent-note">
                Preview order · publication dates pending.
              </p>
            </aside>
          </div>

          <p className="preview-note">
            Editorial preview: publication dates and estimated reading times are
            placeholders until the complete articles are supplied.
          </p>
        </div>
      </section>
    </div>
  );
}
