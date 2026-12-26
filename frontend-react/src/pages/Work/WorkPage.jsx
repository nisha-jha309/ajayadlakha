import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import './WorkPage.css';

export default function WorkPage() {
  useDocumentTitle('Case Studies | BrandShaala.ai');
  return (
    <section className="section">
      <div className="wrap">
        <div className="eyebrow">Migration Ready</div>
        <h1>Work</h1>
        <p className="lead">
          Scaffold for <code>frontend/workList.html</code>. Convert search,
          load-more, and grid cards to React state.
        </p>
      </div>
    </section>
  );
}
