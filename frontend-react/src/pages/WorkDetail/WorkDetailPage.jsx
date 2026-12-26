import { useParams } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import './WorkDetailPage.css';

export default function WorkDetailPage() {
  const { slug } = useParams();
  useDocumentTitle(`${slug || 'Case Study'} | BrandShaala.ai`);

  return (
    <section className="section">
      <div className="wrap">
        <div className="eyebrow">Migration Ready</div>
        <h1>Work Detail</h1>
        <p className="lead">
          Scaffold for <code>frontend/workDetail.html</code> (slug:{' '}
          <code>{slug}</code>).
        </p>
      </div>
    </section>
  );
}
