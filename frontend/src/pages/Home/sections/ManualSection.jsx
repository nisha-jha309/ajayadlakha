import { useSiteSettings } from '@/context/SiteSettingsContext';

const PLANS = [
  {
    name: 'Standard',
    price: '₹2.5 Lakh',
    featured: false,
    enquiry: 'I am interested in the Standard Brand Manual',
    items: [
      'Brand Purposing — vision, mission, value proposition, principles and personality',
      'Brand Identity — logo, colour, typography, iconography and patterns',
      'Retail — signage, standees, banners, posters and facilities',
    ],
  },
  {
    name: 'Advanced',
    price: '₹5 Lakh',
    featured: false,
    enquiry: 'I am interested in the Advanced Brand Manual',
    items: [
      'Everything in Standard',
      'Merchandising — stationery and templates',
      'Marketing — external and internal communication',
    ],
  },
  {
    name: 'Signature',
    price: '₹9 Lakh',
    featured: true,
    enquiry: 'I am interested in the Signature Brand Manual',
    items: [
      'Everything in Advanced',
      'Photography — people, product, environment and video guidelines',
      'Legal — trademarks, registrations, resolutions and contracts',
      'Team Workshop with Ajay — included',
    ],
  },
];

export default function ManualSection({ data }) {
  const { getWhatsAppUrl } = useSiteSettings();
  const eyebrow = data?.eyebrow || 'The offering';
  const heading = data?.heading || 'Your BRANDSHAALA Brand Manual.';
  const lead =
    data?.lead ||
    'One document your team and every agency can follow. Choose the depth your business needs.';
  const plans = data?.plans?.length ? data.plans : PLANS;
  const workshopTitle = data?.workshopTitle || 'Team Workshop';
  const workshopText =
    data?.workshopText ||
    'Hands-on leadership alignment with Ajay. Priced on request.';
  const workshopCtaLabel = data?.workshopCtaLabel || 'Ask about the workshop';
  const deliveredNote =
    data?.deliveredNote ||
    'Brand manuals delivered for: J&K Bank · Surya · Gravity · StelMax · Saffron · Pujashree';
  const whatsappNumber = data?.whatsappNumber || '';

  return (
    <section className="section soft" id="manual">
      <div className="wrap">
        <div className="eyebrow">{eyebrow}</div>
        <h2>{heading}</h2>
        <p className="lead">{lead}</p>

        <div className="pricing">
          {plans.map((plan) => (
            <article
              className={`plan${plan.featured ? ' feature' : ''}`}
              key={plan.name}
            >
              <h3>{plan.name}</h3>
              <small>STARTING AT</small>
              <div className="price">{plan.price}</div>
              <small>+ GST</small>
              <ul>
                {(plan.items || []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                className="btn"
                href={getWhatsAppUrl(
                  plan.enquiry,
                  plan.whatsappNumber || whatsappNumber
                )}
              >
                {plan.ctaLabel || 'Enquire on WhatsApp ↗'}
              </a>
            </article>
          ))}
        </div>

        <div className="workshop">
          <div>
            <h3>{workshopTitle}</h3>
            <p style={{ margin: 0 }}>{workshopText}</p>
          </div>
          <a className="btn alt" href={getWhatsAppUrl('', whatsappNumber)}>
            {workshopCtaLabel}
          </a>
        </div>

        <p className="delivered-note">{deliveredNote}</p>
      </div>
    </section>
  );
}
