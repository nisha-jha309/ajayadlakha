import bookCover from '@/assets/images/book-cover.webp';
import { useSiteSettings } from '@/context/SiteSettingsContext';

export default function BookSection({ data }) {
  const { getWhatsAppUrl } = useSiteSettings();
  const eyebrow = data?.eyebrow || 'The book';
  const heading = data?.heading || "The brand isn't born. It's created.";
  const lead =
    data?.lead ||
    'Explore the myths of branding, human brands versus logo brands, brand value and nine actionable laws for entrepreneurs.';
  const coverSrc = data?.coverImageUrl || bookCover;
  const coverAlt =
    data?.coverImageAlt || 'Why Nobody Cares For Your Brand by Ajay Adlakha';
  const ctaLabel = data?.ctaLabel || 'Book now · ₹499';
  const whatsappMessage =
    data?.whatsappMessage || 'I would like to order the book';
  const whatsappNumber = data?.whatsappNumber || '';

  return (
    <section className="section soft" id="book">
      <div className="wrap split">
        <div className="book-art">
          <img alt={coverAlt} src={coverSrc} />
        </div>
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h2>{heading}</h2>
          <p className="lead">{lead}</p>
          <a
            className="btn"
            href={getWhatsAppUrl(whatsappMessage, whatsappNumber)}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
