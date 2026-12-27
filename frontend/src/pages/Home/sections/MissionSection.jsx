import { useSiteSettings } from '@/context/SiteSettingsContext';

export default function MissionSection({ data }) {
  const { getWhatsAppUrl, telHref } = useSiteSettings();
  const eyebrow = data?.eyebrow || 'The mission';
  const heading = data?.heading || 'Build a brand that matters.';
  const lead =
    data?.lead ||
    'Helping entrepreneurs move beyond daily quick fixes to build magnetic brands — profitable, scalable and valuable.';
  const primaryLabel = data?.primaryLabel || 'Start a conversation ↗';
  const primaryHref = data?.primaryHref || getWhatsAppUrl();
  const secondaryLabel = data?.secondaryLabel || 'Call Ajay';
  const secondaryHref = data?.secondaryHref || telHref;

  return (
    <section className="section soft center" id="contact">
      <div className="wrap">
        <div className="eyebrow">{eyebrow}</div>
        <h2>{heading}</h2>
        <p className="lead">{lead}</p>
        <div className="actions" style={{ justifyContent: 'center' }}>
          <a className="btn" href={primaryHref}>
            {primaryLabel}
          </a>
          <a className="btn alt" href={secondaryHref}>
            {secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
