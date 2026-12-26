import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import './HomePage.css';

export default function HomePage() {
  useDocumentTitle('BrandShaala.ai | Build a Brand. Build Value.');
  return (
    <section className="section">
      <div className="wrap">
        <div className="eyebrow">Migration Ready</div>
        <h1>Home</h1>
        <p className="lead">
          Scaffold for <code>frontend/index.html</code>. Migrate sections and
          page-specific styles here.
        </p>
      </div>
    </section>
  );
}
