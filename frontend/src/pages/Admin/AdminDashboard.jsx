import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogsApi, homepageApi, worksApi } from '@/services/adminApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function AdminDashboard() {
  useDocumentTitle('Dashboard | BrandShaala CMS');
  const [stats, setStats] = useState({
    worksTotal: 0,
    worksPublished: 0,
    blogsTotal: 0,
    blogsPublished: 0,
    sectionsTotal: 0,
    sectionsVisible: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [worksRes, blogsRes, homeRes] = await Promise.all([
          worksApi.list(),
          blogsApi.list(),
          homepageApi.list(),
        ]);
        if (!active) return;
        const works = worksRes.items || [];
        const blogs = blogsRes.items || [];
        const sections = homeRes.items || [];
        setStats({
          worksTotal: works.length,
          worksPublished: works.filter((w) => w.status === 'published').length,
          blogsTotal: blogs.length,
          blogsPublished: blogs.filter((b) => b.status === 'published').length,
          sectionsTotal: sections.length,
          sectionsVisible: sections.filter((s) => s.visible).length,
        });
      } catch (err) {
        if (active) setError(err.message || 'Unable to load dashboard stats.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of CMS-managed works, blogs, and homepage sections.</p>
        </div>
      </div>

      {error && (
        <div className="admin-alert admin-alert--error" role="alert">
          {error}
        </div>
      )}

      <div className="admin-stats">
        <div className="admin-card">
          <div className="admin-stat__label">Works / Case Studies</div>
          <div className="admin-stat__value">
            {loading ? '—' : stats.worksTotal}
          </div>
          <div className="admin-stat__sub">
            {stats.worksPublished} published
          </div>
          <Link
            to="/admin/works"
            className="admin-btn admin-btn--sm"
            style={{ marginTop: 14 }}
          >
            Manage Works
          </Link>
        </div>

        <div className="admin-card">
          <div className="admin-stat__label">Blogs / Insights</div>
          <div className="admin-stat__value">
            {loading ? '—' : stats.blogsTotal}
          </div>
          <div className="admin-stat__sub">
            {stats.blogsPublished} published
          </div>
          <Link
            to="/admin/blogs"
            className="admin-btn admin-btn--sm"
            style={{ marginTop: 14 }}
          >
            Manage Blogs
          </Link>
        </div>

        <div className="admin-card">
          <div className="admin-stat__label">Homepage Sections</div>
          <div className="admin-stat__value">
            {loading ? '—' : stats.sectionsTotal}
          </div>
          <div className="admin-stat__sub">{stats.sectionsVisible} visible</div>
          <Link
            to="/admin/homepage"
            className="admin-btn admin-btn--sm"
            style={{ marginTop: 14 }}
          >
            Edit Homepage
          </Link>
        </div>
      </div>

      <div className="admin-card">
        <p style={{ margin: 0, fontSize: 14, color: '#526360' }}>
          All changes are saved to MongoDB. Public website integration can be
          connected later without changing these CMS APIs.
        </p>
      </div>
    </div>
  );
}
