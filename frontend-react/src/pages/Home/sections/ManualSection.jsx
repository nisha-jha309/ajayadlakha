import { getWhatsAppUrl } from '@/services/config';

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

export default function ManualSection() {
  return (
    <section className="section soft" id="manual">
      <div className="wrap">
        <div className="eyebrow">The offering</div>
        <h2>Your BRANDSHAALA Brand Manual.</h2>
        <p className="lead">
          One document your team and every agency can follow. Choose the depth
          your business needs.
        </p>

        <div className="pricing">
          {PLANS.map((plan) => (
            <article
              className={`plan${plan.featured ? ' feature' : ''}`}
              key={plan.name}
            >
              <h3>{plan.name}</h3>
              <small>STARTING AT</small>
              <div className="price">{plan.price}</div>
              <small>+ GST</small>
              <ul>
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="btn" href={getWhatsAppUrl(plan.enquiry)}>
                Enquire on WhatsApp ↗
              </a>
            </article>
          ))}
        </div>

        <div className="workshop">
          <div>
            <h3>Team Workshop</h3>
            <p style={{ margin: 0 }}>
              Hands-on leadership alignment with Ajay. Priced on request.
            </p>
          </div>
          <a className="btn alt" href={getWhatsAppUrl()}>
            Ask about the workshop
          </a>
        </div>

        <p className="delivered-note">
          Brand manuals delivered for: J&amp;K Bank · Surya · Gravity · StelMax
          · Saffron · Pujashree
        </p>
      </div>
    </section>
  );
}
