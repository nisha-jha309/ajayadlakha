import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import './PrivacyPolicyPage.css';

export default function PrivacyPolicyPage() {
  useDocumentTitle('Privacy Policy | BrandShaala.ai');
  return (
    <section className="section">
      <div className="wrap">
        <div className="eyebrow">Migration Ready</div>
        <h1>Privacy Policy</h1>
        <p className="lead">
          Scaffold for <code>frontend/privacy-policy.html</code>.
        </p>
      </div>
    </section>
  );
}
