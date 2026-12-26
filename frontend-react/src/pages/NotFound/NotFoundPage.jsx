import Button from '@/components/ui/Button/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found | BrandShaala.ai');
  return (
    <section className="section not-found">
      <div className="wrap">
        <div className="eyebrow">404</div>
        <h1>Page not found.</h1>
        <p className="lead">
          The page you are looking for does not exist or has moved.
        </p>
        <Button to="/">Back to Home</Button>
      </div>
    </section>
  );
}
