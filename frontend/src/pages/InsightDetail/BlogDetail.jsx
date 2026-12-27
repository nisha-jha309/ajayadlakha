import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import authorPortrait from '@/assets/images/ajay-adlakha-portrait.webp';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { publicCmsApi } from '@/services/publicCmsApi';
import {
  getAllBlogs,
  getBlogBySlug,
  getRelatedBlogs,
} from '@/data/blogsData.jsx';
import './BlogDetail.css';

const REACTIONS = [
  'Insightful',
  'Agree',
  'Disagree',
  'Thought-provoking',
  'Promising',
  'Worth Reading',
];

function loadComments(storageKey) {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || '[]');
  } catch {
    return [];
  }
}

function saveComments(storageKey, list) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

export default function BlogDetail() {
  const { slug } = useParams();
  const staticArticle = getBlogBySlug(slug);
  const [article, setArticle] = useState(staticArticle);

  useEffect(() => {
    let active = true;
    setArticle(getBlogBySlug(slug));

    publicCmsApi.getBlogBySlug(slug).then((res) => {
      if (!active || !res?.item) return;
      const doc = res.item;
      const allStatic = getAllBlogs();
      const match = allStatic.find(
        (b) => b.slug === doc.illustrationKey || b.slug === doc.slug
      );
      const illustration = doc.coverImage ? (
        <img
          src={doc.coverImage}
          alt={doc.title}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      ) : (
        match?.illustration || allStatic[0]?.illustration
      );

      const formattedDate =
        doc.date && /^\d{4}-\d{2}-\d{2}$/.test(doc.date)
          ? new Date(`${doc.date}T00:00:00`).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })
          : doc.date || 'Date to be confirmed';

      setArticle({
        slug: doc.slug,
        storageKey:
          match?.storageKey || `brandshaala-comments-${doc.slug}`,
        title: doc.title,
        detailTitle: doc.title,
        pageTitle: doc.seoTitle || `${doc.title} | Ajay Adlakha`,
        crumbLabel: doc.crumbLabel || doc.categoryLabel || doc.category,
        categorySubtitle:
          doc.categorySubtitle ||
          `${doc.categoryLabel || doc.category} · BRANDSHAALA`,
        date: formattedDate,
        detailReadTime: doc.detailReadTime || doc.readTime || '1 min read (draft)',
        lead: doc.lead || doc.excerpt || '',
        draftNote: doc.draftNote || '',
        illustration,
        sections: doc.sections || [],
        relatedSlugs: doc.relatedSlugs || [],
      });
    });

    return () => {
      active = false;
    };
  }, [slug]);

  useDocumentTitle(
    article ? article.pageTitle : 'Blog | Ajay Adlakha'
  );

  const [comments, setComments] = useState([]);
  const [reaction, setReaction] = useState('');
  const [name, setName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [drawerText, setDrawerText] = useState('');
  const [sortOrder, setSortOrder] = useState('relevant');
  const [commentStatus, setCommentStatus] = useState('');
  const [drawerStatus, setDrawerStatus] = useState('');
  const [shareStatus, setShareStatus] = useState('');
  const [activeSection, setActiveSection] = useState('');

  const drawerRef = useRef(null);
  const sectionRefs = useRef({});

  // Load comments from MongoDB first (fallback to localStorage if backend is unreachable)
  useEffect(() => {
    let active = true;
    const localList = article ? loadComments(article.storageKey) : [];
    setComments(localList);
    setReaction('');
    setName('');
    setCommentText('');
    setDrawerText('');
    setCommentStatus('');
    setDrawerStatus('');
    setShareStatus('');
    setActiveSection(article?.sections[0]?.id || '');

    if (article?.slug) {
      publicCmsApi.getComments(article.slug).then((res) => {
        if (!active || !res?.items) return;
        const voteMap = new Map(
          localList.map((c) => [c._id, c.vote]).filter(([id]) => Boolean(id))
        );
        setComments(
          res.items.map((c) => ({
            ...c,
            date: c.createdAt || c.date,
            vote: voteMap.get(c._id) || '',
          }))
        );
      });
    }

    return () => {
      active = false;
    };
  }, [article]);

  // Observe article sections for active TOC link highlighting
  useEffect(() => {
    if (!article) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '0px 0px -65% 0px' }
    );

    article.sections.forEach((sec) => {
      const el = sectionRefs.current[sec.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [article]);

  const sortedComments = useMemo(() => {
    const entries = comments.map((c, i) => ({ c, i }));
    const time = (c) => new Date(c.date).getTime() || 0;

    entries.sort((a, b) => {
      const x = a.c;
      const y = b.c;
      const recent = time(y) - time(x) || b.i - a.i;
      if (sortOrder === 'newest') return recent;
      if (sortOrder === 'oldest') return -recent;
      if (sortOrder === 'upvoted') return (y.up || 0) - (x.up || 0) || recent;
      if (sortOrder === 'downvoted')
        return (y.down || 0) - (x.down || 0) || recent;
      return (
        (y.up || 0) - (y.down || 0) - ((x.up || 0) - (x.down || 0)) || recent
      );
    });

    return entries;
  }, [comments, sortOrder]);

  if (!article) {
    return (
      <div className="blog-detail-page">
        <section className="section">
          <div className="wrap" style={{ textAlign: 'center' }}>
            <div className="eyebrow">Coming Soon</div>
            <h1>Blog not yet migrated.</h1>
            <p className="lead" style={{ marginInline: 'auto' }}>
              No migrated article found for <code>{slug}</code>.
            </p>
            <Link className="btn" to="/blogs">
              Back to Blogs
            </Link>
          </div>
        </section>
      </div>
    );
  }

  async function addComment(text, tag) {
    const authorName = name.trim() || 'Guest';
    const res = await publicCmsApi.postComment(article.slug, {
      name: authorName,
      text,
      reaction: tag,
    });
    if (res?.item) {
      const saved = {
        ...res.item,
        date: res.item.createdAt || new Date().toISOString(),
        vote: '',
      };
      const next = [saved, ...comments];
      setComments(next);
      return 'saved-db';
    }

    const next = [
      {
        name: authorName,
        text,
        reaction: tag,
        date: new Date().toISOString(),
        up: 0,
        down: 0,
        vote: '',
      },
      ...comments,
    ];
    setComments(next);
    return saveComments(article.storageKey, next) ? 'saved-local' : 'session';
  }

  async function handleInlineSubmit(e) {
    e.preventDefault();
    const text = commentText.trim();
    if (!text) return;
    const status = await addComment(text, reaction);
    setCommentStatus(
      status === 'saved-db'
        ? 'Comment posted.'
        : status === 'saved-local'
          ? 'Comment saved in this browser.'
          : 'Comment added for this session only.'
    );
    setCommentText('');
    setReaction('');
  }

  async function handleDrawerSubmit(e) {
    e.preventDefault();
    const text = drawerText.trim();
    if (!text) return;
    const status = await addComment(text, '');
    setDrawerStatus(
      status === 'saved-db'
        ? 'Comment posted.'
        : status === 'saved-local'
          ? 'Comment saved in this browser.'
          : 'Comment added for this session only.'
    );
    setDrawerText('');
  }

  async function handleVote(index, direction) {
    const target = comments[index];
    if (!target) return;
    const prevVote = target.vote || '';
    const nextVote = prevVote === direction ? '' : direction;

    const next = comments.map((c, i) => {
      if (i !== index) return c;
      let up = c.up || 0;
      let down = c.down || 0;
      if (prevVote === 'up') up = Math.max(0, up - 1);
      if (prevVote === 'down') down = Math.max(0, down - 1);
      if (nextVote === 'up') up += 1;
      if (nextVote === 'down') down += 1;
      return { ...c, up, down, vote: nextVote };
    });

    setComments(next);
    saveComments(article.storageKey, next);

    if (target._id) {
      await publicCmsApi.voteComment(target._id, {
        direction: nextVote,
        prevVote,
      });
    }
  }

  function openDrawer() {
    drawerRef.current?.showModal();
  }

  function closeDrawer() {
    drawerRef.current?.close();
  }

  function handleDrawerClick(e) {
    if (e.target === drawerRef.current) {
      closeDrawer();
    }
  }

  async function handleCopyLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setShareStatus('Link copied');
    } catch {
      window.prompt('Copy this link', url);
    }
  }

  function handleSocialShare(base) {
    if (window.location.protocol === 'file:') {
      setShareStatus('Publish this page to share a public link.');
      return;
    }
    window.open(
      base + encodeURIComponent(window.location.href),
      '_blank',
      'noopener,noreferrer'
    );
  }

  function handleEmailShare() {
    if (window.location.protocol === 'file:') {
      setShareStatus('Publish this page to share a public link.');
      return;
    }
    window.location.href =
      'mailto:?subject=' +
      encodeURIComponent(document.title) +
      '&body=' +
      encodeURIComponent(window.location.href);
  }

  const relatedArticles = getRelatedBlogs(article);

  return (
    <div className="blog-detail-page">
      <section className="detail-head">
        <div className="wrap">
          <div className="crumb">
            <Link to="/">Home</Link> / <Link to="/blogs">Blogs</Link> /{' '}
            {article.crumbLabel}
          </div>
          <div className="category">{article.categorySubtitle}</div>
          <h1>{article.detailTitle || article.title}</h1>
          <div className="meta">
            {article.date} <span className="dot" /> {article.detailReadTime}
          </div>
          <p className="lead">{article.lead}</p>
          <p className="draft-note">{article.draftNote}</p>
          <div className="share">
            <strong>Share</strong>
            <button type="button" onClick={handleCopyLink}>
              Copy link
            </button>
            <button
              type="button"
              onClick={() => handleSocialShare('https://wa.me/?text=')}
            >
              WhatsApp
            </button>
            <button
              type="button"
              onClick={() =>
                handleSocialShare(
                  'https://www.linkedin.com/sharing/share-offsite/?url='
                )
              }
            >
              LinkedIn
            </button>
            <button type="button" onClick={handleEmailShare}>
              Email
            </button>
            <span role="status">{shareStatus}</span>
          </div>
        </div>
      </section>

      <div className="wrap detail-grid">
        <div>
          <article className="article-body">
            <div className="article-hero">{article.illustration}</div>
            {article.sections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                ref={(el) => {
                  sectionRefs.current[sec.id] = el;
                }}
              >
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
              </section>
            ))}
          </article>

          <section className="conversation" id="conversation">
            <div className="conversation-top">
              <div>
                <h3>Join the conversation</h3>
                <p>Share your thoughts in the comments.</p>
              </div>
              <button type="button" className="textbtn" onClick={openDrawer}>
                View All Comments ({comments.length}) →
              </button>
            </div>

            <div className="reactions">
              {REACTIONS.map((label) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={reaction === label}
                  className="reaction"
                  onClick={() =>
                    setReaction((prev) => (prev === label ? '' : label))
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            <form className="comment-form" onSubmit={handleInlineSubmit}>
              <input
                aria-label="Your name"
                maxLength={80}
                placeholder="Your name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <textarea
                aria-label="Add your thoughts"
                maxLength={1500}
                placeholder="Add your thoughts…"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button
                type="submit"
                className="btn"
                disabled={!commentText.trim()}
              >
                Post Comment
              </button>
            </form>

            <p className="guidance">
              Be respectful · Prototype comments are saved only in this browser
              where supported.
            </p>
            <p className="guidance" role="status">
              {commentStatus}
            </p>
          </section>

          <section className="author">
            <div className="author-id">
              <img alt="Supplied author portrait" src={authorPortrait} />
              <div>
                <small>About the Author</small>
                <br />
                <strong>Ajay Adlakha</strong>
              </div>
            </div>
            <div>
              <p>
                Brand and Business Upscaling Specialist with 30+ years of
                brand-building experience. Creator of BRANDSHAALA and author of
                Why Nobody Cares For Your Brand.
              </p>
              <details>
                <summary>Read more</summary>
                <p>
                  Ajay is Managing Director of Infinity Advertising Services and
                  an alumnus of IIM Bangalore and MICA, as described in the
                  supplied brand brief.
                </p>
              </details>
            </div>
          </section>
        </div>

        <aside aria-label="Article contents" className="toc">
          <div className="eyebrow">IN THIS ARTICLE</div>
          <h3>Contents</h3>
          {article.sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={activeSection === sec.id ? 'active' : ''}
            >
              {sec.heading}
            </a>
          ))}
        </aside>
      </div>

      <section className="related">
        <div className="wrap">
          <div className="eyebrow">CONTINUE READING</div>
          <h2>Recent Blogs</h2>
          <p className="lead">More perspectives on building valuable brands.</p>
          <div className="blog-grid">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                className="blog-card"
                to={`/blogs/${item.slug}`}
              >
                <div className="art">{item.illustration}</div>
                <div className="article-copy">
                  <div className="category">{item.categoryLabel}</div>
                  <div className="meta">
                    Date to be confirmed · 1 min read (draft)
                  </div>
                  <h2>{item.title}</h2>
                  <p className="excerpt">{item.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="draft-note">Preview order; publication dates pending.</p>
          <Link className="btn alt" to="/blogs" style={{ marginTop: 28 }}>
            View all blogs →
          </Link>
        </div>
      </section>

      <dialog
        ref={drawerRef}
        aria-labelledby="drawer-title"
        className="drawer"
        onClick={handleDrawerClick}
      >
        <div className="drawer-inner">
          <div className="drawer-top">
            <h3 id="drawer-title">Comments ({comments.length})</h3>
            <select
              aria-label="Sort comments"
              className="sort-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="relevant">Most Relevant</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="upvoted">Upvoted</option>
              <option value="downvoted">Downvoted</option>
            </select>
            <button
              type="button"
              aria-label="Close comments"
              className="textbtn drawer-close"
              onClick={closeDrawer}
            >
              ×
            </button>
          </div>

          <form className="drawer-compose" onSubmit={handleDrawerSubmit}>
            <textarea
              aria-label="Share what's on your mind"
              maxLength={1500}
              placeholder="Share what’s on your mind"
              value={drawerText}
              onChange={(e) => setDrawerText(e.target.value)}
            />
            <button
              aria-label="Post comment"
              className="drawer-send"
              disabled={!drawerText.trim()}
              type="submit"
            >
              <svg
                fill="none"
                height="23"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="23"
              >
                <path d="M12 20V4M5 11l7-7 7 7" />
              </svg>
            </button>
          </form>

          <details className="drawer-policy">
            <summary>ⓘ Please follow our community guidelines</summary>
            <p>
              Be respectful. Do not post spam, threats, harassment or private
              information. Prototype comments and votes are stored only in this
              browser.
            </p>
          </details>

          <p className="guidance" role="status">
            {drawerStatus}
          </p>

          <div>
            {sortedComments.length === 0 ? (
              <p className="drawer-empty">
                No comments yet. Be the first to share your thoughts.
              </p>
            ) : (
              sortedComments.map(({ c, i }) => (
                <div className="comment-item" key={`${c.date}-${i}`}>
                  <strong>{c.name}</strong>
                  <p>{c.text}</p>
                  <small>
                    {new Date(c.date).toLocaleString()}
                    {c.reaction ? ` · ${c.reaction}` : ''}
                  </small>
                  <div className="vote-row">
                    <button
                      type="button"
                      aria-label="Upvote"
                      aria-pressed={c.vote === 'up'}
                      onClick={() => handleVote(i, 'up')}
                    >
                      ↑ {c.up || 0}
                    </button>
                    <button
                      type="button"
                      aria-label="Downvote"
                      aria-pressed={c.vote === 'down'}
                      onClick={() => handleVote(i, 'down')}
                    >
                      ↓ {c.down || 0}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
