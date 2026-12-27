import { useEffect, useRef, useState } from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import './PrivacyPolicy.css';

const TOC_ITEMS = [
  { id: 'overview', label: '1. Overview & Scope' },
  { id: 'information-collected', label: '2. Information We Collect' },
  { id: 'how-we-use', label: '3. How We Use Your Data' },
  { id: 'communications', label: '4. Calls, WhatsApp & Inquiries' },
  { id: 'book-orders', label: '5. Book Orders & Delivery' },
  { id: 'cookies', label: '6. Cookies & Analytics' },
  { id: 'sharing', label: '7. Data Sharing & Third Parties' },
  { id: 'retention-security', label: '8. Storage, Security & Retention' },
  { id: 'your-rights', label: '9. Your Privacy Rights' },
  { id: 'children', label: "10. Children's Privacy" },
  { id: 'changes', label: '11. Policy Updates' },
  { id: 'contact', label: '12. Contact & Grievance Officer' },
];

export default function PrivacyPolicy() {
  useDocumentTitle('Privacy Policy — Ajay Adlakha');
  const { contactPhone, telHref } = useSiteSettings();

  const [activeId, setActiveId] = useState('overview');
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    TOC_ITEMS.forEach(({ id }) => {
      const el = sectionRefs.current[id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function setRef(id) {
    return (el) => {
      sectionRefs.current[id] = el;
    };
  }

  return (
    <div className="policy-page">
      {/* Page Title */}
      <header className="policy-hero">
        <span className="policy-eyebrow">Legal &amp; Privacy</span>
        <h1 className="policy-title">Privacy Policy</h1>
        <div className="policy-meta">
          <span>
            <strong>Website:</strong> ajayadlakha.com
          </span>
          <span>
            <strong>Effective Date:</strong> December 26, 2026
          </span>
          <span>
            <strong>Jurisdiction:</strong> India (DPDP Act, 2023)
          </span>
        </div>
      </header>

      <div className="policy-layout">
        {/* Sticky Sidebar Navigation */}
        <nav className="policy-toc" aria-label="Privacy Policy Sections">
          <div className="policy-toc__heading">Contents</div>
          <ol className="policy-toc__list">
            {TOC_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`policy-toc__link${activeId === id ? ' is-active' : ''}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Main Policy Content */}
        <div className="policy-content">
          <section className="policy-section" id="overview" ref={setRef('overview')}>
            <h2>1. Overview &amp; Scope</h2>
            <p>
              Welcome to <strong>ajayadlakha.com</strong> (&quot;Website&quot;,
              &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), the official
              platform of <strong>Ajay Adlakha</strong>, Brand &amp; Business
              Upscaling Specialist and creator of the <strong>SYNC</strong>{' '}
              growth ecosystem framework. We respect your privacy and are
              committed to safeguarding the personal data you share with us.
            </p>
            <p>
              This Privacy Policy explains how we collect, use, store, and
              protect your personal information when you visit{' '}
              <strong>ajayadlakha.com</strong>, inquire about brand strategy or
              SYNC upscaling programs, contact us via phone or WhatsApp, or
              purchase books such as <em>Why Nobody Cares for Your Brand</em>{' '}
              and <em>Brand Dharma of Entrepreneurs</em>.
            </p>
            <p>
              By accessing or using this Website, you agree to the practices
              described in this Privacy Policy in accordance with applicable
              Indian laws, including the Information Technology Act, 2000 and
              the Digital Personal Data Protection Act, 2023 (&quot;DPDP
              Act&quot;).
            </p>
          </section>

          <section
            className="policy-section"
            id="information-collected"
            ref={setRef('information-collected')}
          >
            <h2>2. Information We Collect</h2>
            <h3>A. Information You Provide Voluntarily</h3>
            <ul>
              <li>
                <strong>Identity &amp; Contact Details:</strong> Your full name,
                phone number, WhatsApp number, email address, company name, and
                designation when you reach out for a consultation or submit a
                form.
              </li>
              <li>
                <strong>Business &amp; Consultation Details:</strong> Information
                you choose to share regarding your brand goals, business
                challenges, and upscaling requirements during discovery calls or
                SYNC onboarding.
              </li>
              <li>
                <strong>Order &amp; Shipping Information:</strong> Recipient
                name, delivery address, pin code, phone number, and order
                preferences (such as Cash on Delivery) when ordering books
                through our Website.
              </li>
            </ul>

            <h3>B. Information Collected Automatically</h3>
            <ul>
              <li>
                <strong>Technical &amp; Usage Data:</strong> IP address,
                browser type, device type, operating system, referring URLs,
                pages visited, and timestamps collected automatically to
                maintain Website security and performance.
              </li>
            </ul>
          </section>

          <section
            className="policy-section"
            id="how-we-use"
            ref={setRef('how-we-use')}
          >
            <h2>3. How We Use Your Data</h2>
            <p>
              We process your personal information strictly for lawful, specific
              purposes, including:
            </p>
            <ul>
              <li>
                Responding to your brand consulting, speaking, or SYNC framework
                inquiries.
              </li>
              <li>
                Preparing customised brand and business growth proposals
                requested by you.
              </li>
              <li>
                Processing, confirming, shipping, and supporting your book
                orders.
              </li>
              <li>
                Sending essential service notifications, order updates, or
                appointment confirmations.
              </li>
              <li>
                Improving Website usability, content relevance, and technical
                security.
              </li>
              <li>
                Complying with legal, tax, accounting, or regulatory
                obligations.
              </li>
            </ul>
            <p>
              We do <strong>not</strong> sell, rent, or trade your personal
              information to third-party data brokers or marketers.
            </p>
          </section>

          <section
            className="policy-section"
            id="communications"
            ref={setRef('communications')}
          >
            <h2>4. Calls, WhatsApp &amp; Direct Inquiries</h2>
            <p>
              Our Website provides direct options to connect via phone call or
              WhatsApp. When you initiate a conversation on WhatsApp or call us
              directly, your phone number and message content are used solely to
              respond to your inquiry and provide requested advisory or order
              support.
            </p>
            <p>
              Please note that communications conducted over WhatsApp are also
              subject to WhatsApp&apos;s own Privacy Policy and Terms of
              Service. You may opt out of follow-up communications at any time
              by informing us directly.
            </p>
          </section>

          <section
            className="policy-section"
            id="book-orders"
            ref={setRef('book-orders')}
          >
            <h2>5. Book Orders &amp; Delivery</h2>
            <p>
              When you place an order for books (including Cash on Delivery
              orders), we collect your shipping address and phone number to
              confirm dispatch and ensure successful delivery.
            </p>
            <p>
              Where online payments are enabled, transactions are processed
              through PCI-DSS compliant third-party payment gateways. We do not
              store your credit card, debit card, or UPI PIN details on our
              servers.
            </p>
          </section>

          <section
            className="policy-section"
            id="cookies"
            ref={setRef('cookies')}
          >
            <h2>6. Cookies &amp; Analytics</h2>
            <p>
              We use cookies and similar browser technologies to keep the
              Website functioning smoothly and understand how visitors interact
              with our content:
            </p>
            <ul>
              <li>
                <strong>Essential Cookies:</strong> Required for core
                navigation, shopping cart functionality, and form security.
              </li>
              <li>
                <strong>Analytics Cookies:</strong> Help us measure aggregated
                traffic patterns and page performance so we can improve user
                experience.
              </li>
            </ul>
            <p>
              You can control or disable cookies through your browser settings
              at any time; however, disabling essential cookies may affect
              certain features such as book checkout.
            </p>
          </section>

          <section
            className="policy-section"
            id="sharing"
            ref={setRef('sharing')}
          >
            <h2>7. Data Sharing &amp; Third Parties</h2>
            <p>
              We only share personal information with trusted partners when
              necessary to deliver our services:
            </p>
            <ul>
              <li>
                <strong>Courier &amp; Logistics Partners:</strong> Shipping
                details shared strictly to deliver your ordered books and
                collect Cash on Delivery payments.
              </li>
              <li>
                <strong>Website Hosting &amp; IT Providers:</strong>{' '}
                Infrastructure, email, and analytics providers who process data
                under confidentiality obligations.
              </li>
              <li>
                <strong>Legal &amp; Regulatory Authorities:</strong> When
                required to comply with a valid court order, law enforcement
                request, or statutory obligation.
              </li>
            </ul>
            <p>
              Our Website may contain links to external sites (such as partner
              websites, social profiles, or media appearances). We are not
              responsible for the privacy practices of third-party websites and
              encourage you to review their respective privacy policies.
            </p>
          </section>

          <section
            className="policy-section"
            id="retention-security"
            ref={setRef('retention-security')}
          >
            <h2>8. Storage, Security &amp; Retention</h2>
            <p>
              We implement reasonable technical and organisational
              safeguards—including HTTPS/SSL encryption, access controls, and
              restricted administrative access—to protect your personal data
              against unauthorised access, disclosure, or loss.
            </p>
            <p>
              We retain personal data only for as long as necessary to fulfil
              the purpose for which it was collected (such as completing a book
              delivery, maintaining active client engagements, or meeting
              statutory tax and legal retention periods), after which it is
              securely deleted or anonymised.
            </p>
          </section>

          <section
            className="policy-section"
            id="your-rights"
            ref={setRef('your-rights')}
          >
            <h2>9. Your Privacy Rights</h2>
            <p>
              Under the Digital Personal Data Protection Act, 2023 (India), you
              have the right to:
            </p>
            <ul>
              <li>
                <strong>Access:</strong> Request a summary of the personal data
                we hold about you and how it is processed.
              </li>
              <li>
                <strong>Correction &amp; Updating:</strong> Request correction,
                completion, or updating of inaccurate or incomplete personal
                data.
              </li>
              <li>
                <strong>Erasure:</strong> Request deletion of your personal data
                when it is no longer necessary for the stated purpose or legal
                compliance.
              </li>
              <li>
                <strong>Withdraw Consent:</strong> Withdraw your consent to
                non-essential processing or marketing communications at any
                time.
              </li>
              <li>
                <strong>Grievance Redressal:</strong> Raise a concern or
                complaint with our Grievance Officer using the contact details
                below.
              </li>
            </ul>
          </section>

          <section
            className="policy-section"
            id="children"
            ref={setRef('children')}
          >
            <h2>10. Children&apos;s Privacy</h2>
            <p>
              Our Website, consulting services, and publications are intended
              for entrepreneurs, business leaders, and adults aged 18 years and
              above. We do not knowingly collect personal data from individuals
              under 18 years of age. If you believe a minor has provided us with
              personal information, please contact us immediately for removal.
            </p>
          </section>

          <section
            className="policy-section"
            id="changes"
            ref={setRef('changes')}
          >
            <h2>11. Policy Updates</h2>
            <p>
              We may update this Privacy Policy periodically to reflect changes
              in our services, legal requirements, or data practices. Any
              revisions will be posted on this page with an updated
              &quot;Effective Date&quot; at the top. Continued use of the
              Website after changes are posted constitutes your acknowledgement
              of the updated policy.
            </p>
          </section>

          <section
            className="policy-section"
            id="contact"
            ref={setRef('contact')}
          >
            <h2>12. Contact &amp; Grievance Officer</h2>
            <p>
              If you have any questions about this Privacy Policy, wish to
              exercise your data rights, or need to raise a privacy grievance,
              please reach out to us:
            </p>

            <div className="contact-card">
              <div>
                <div className="contact-card__label">Brand / Data Fiduciary</div>
                <div className="contact-card__value">
                  Ajay Adlakha (ajayadlakha.com)
                </div>
              </div>
              <div>
                <div className="contact-card__label">Phone / Order Support</div>
                <div className="contact-card__value">
                  <a href={telHref}>{contactPhone}</a>
                </div>
              </div>
              <div>
                <div className="contact-card__label">Privacy Email</div>
                <div className="contact-card__value">
                  <a href="mailto:contact@ajayadlakha.com">
                    contact@ajayadlakha.com
                  </a>
                </div>
              </div>
              <div>
                <div className="contact-card__label">Response Timeline</div>
                <div className="contact-card__value">Within 7 working days</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
