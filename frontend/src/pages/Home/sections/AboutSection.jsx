import { useSiteSettings } from '@/context/SiteSettingsContext';

const DEFAULT_BIO = [
  'Managing Director of Infinity Advertising Services Pvt. Ltd., creator of BRANDSHAALA and author. An engineer by education and alumnus of IIM Bangalore and MICA, Ajay brings 30+ years of experience across industries.',
  'A pioneer in rural marketing, he founded Rural & Marketing and received the ACEF Gold as Most Admired Rural Marketing Professional (2020).',
];

export default function AboutSection({ data }) {
  const { getWhatsAppUrl } = useSiteSettings();
  const eyebrow = data?.eyebrow || 'Meet your brand guide';
  const heading =
    data?.heading || 'Experience that goes beyond advertising.';
  const lead =
    data?.lead || '“I deliver because I live and breathe branding.”';
  const ctaLabel = data?.ctaLabel || 'Talk to Ajay ↗';
  const ctaHref = data?.ctaHref || getWhatsAppUrl();
  const name = data?.name || 'Ajay Adlakha';
  const bioParagraphs = data?.bioParagraphs?.length
    ? data.bioParagraphs
    : DEFAULT_BIO;

  return (
    <section className="section" id="about">
      <div className="wrap split">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h2>{heading}</h2>
          <p className="lead">{lead}</p>
          <a className="btn" href={ctaHref}>
            {ctaLabel}
          </a>
        </div>
        <div>
          <h3>{name}</h3>
          {bioParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
