import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { publicCmsApi } from '@/services/publicCmsApi';
import { BLOG_FILTERS, getAllBlogs } from '@/data/blogsData.jsx';
import './Insights.css';

function formatBlogDate(dateStr) {
  if (!dateStr) return 'Date to be confirmed';
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const parsed = new Date(`${dateStr}T00:00:00`);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    }
  }
  return dateStr;
}

function normalizeCmsBlog(doc, fallbackList, idx) {
  const match = fallbackList.find(
    (b) => b.slug === doc.illustrationKey || b.slug === doc.slug
  );
  const illustration = doc.coverImage ? (
    <img
      src={doc.coverImage}
      alt={doc.title}
      style={{ width: '100%', height: 'auto', display: 'block' }}
    />
  ) : (
    match?.illustration || fallbackList[0]?.illustration
  );

  return {
    id: doc._id || `cms-blog-${idx + 1}`,
    number: String(idx + 1).padStart(2, '0'),
    slug: doc.slug,
    category: doc.category,
    categoryLabel: doc.categoryLabel || doc.category,
    date: formatBlogDate(doc.date),
    readTime: doc.readTime || '4 min read (est.)',
    title: doc.title,
    excerpt: doc.excerpt || '',
    illustration,
  };
}

export default function Insights() {
  useDocumentTitle('Blogs | Ajay Adlakha');

  const staticBlogs = getAllBlogs();
  const [articles, setArticles] = useState(staticBlogs);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const cardRefs = useRef({});

  useEffect(() => {
    let active = true;
    publicCmsApi.getBlogs().then((res) => {
      if (active && res?.items?.length) {
        setArticles(
          res.items.map((doc, idx) => normalizeCmsBlog(doc, staticBlogs, idx))
        );
      }
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visibleIds = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return new Set(
      articles.filter((article) => {
        const matchesCategory =
          activeFilter === 'all' || activeFilter === article.category;
        const searchable =
          `${article.categoryLabel} ${article.date} ${article.readTime} ${article.title} ${article.excerpt} Read article`.toLowerCase();
        return matchesCategory && searchable.includes(term);
      }).map((article) => article.id)
    );
  }, [activeFilter, articles, searchQuery]);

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
              {articles.map((article) => (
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
                      to={`/blogs/${article.slug}`}
                    >
                      <h2>{article.title}</h2>
                    </Link>
                    <p className="excerpt">{article.excerpt}</p>
                    <Link
                      className="read-more"
                      to={`/blogs/${article.slug}`}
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
                {articles.map((article) => (
                  <Link
                    key={`recent-${article.id}`}
                    className="recent-item"
                    data-target={article.id}
                    to={`/blogs/${article.slug}`}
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
