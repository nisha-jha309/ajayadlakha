import { useParams } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import './InsightDetailPage.css';

export default function InsightDetailPage() {
  const { slug } = useParams();
  useDocumentTitle(`${slug || 'Blog'} | Ajay Adlakha`);

  return (
    <section className="section">
      <div className="wrap">
        <div className="eyebrow">Migration Ready</div>
        <h1>Blog Detail</h1>
        <p className="lead">
          Dynamic template scaffold for{' '}
          <code>foundation.html</code>, <code>identity.html</code>, and{' '}
          <code>positioning.html</code> (slug: <code>{slug}</code>).
        </p>
      </div>
    </section>
  );
}
