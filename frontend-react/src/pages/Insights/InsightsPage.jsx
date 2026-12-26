import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import './InsightsPage.css';

export default function InsightsPage() {
  useDocumentTitle('Blogs | Ajay Adlakha');
  return (
    <section className="section">
      <div className="wrap">
        <div className="eyebrow">Migration Ready</div>
        <h1>Blogs</h1>
        <p className="lead">
          Scaffold for <code>frontend/blog/index.html</code>. Convert category
          filter, search, and recent items to React state.
        </p>
      </div>
    </section>
  );
}
