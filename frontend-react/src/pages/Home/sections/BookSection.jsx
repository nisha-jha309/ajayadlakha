import bookCover from '@legacy-assets/images/book-cover.webp';
import { getWhatsAppUrl } from '@/services/config';

export default function BookSection() {
  return (
    <section className="section soft" id="book">
      <div className="wrap split">
        <div className="book-art">
          <img
            alt="Why Nobody Cares For Your Brand by Ajay Adlakha"
            src={bookCover}
          />
        </div>
        <div>
          <div className="eyebrow">The book</div>
          <h2>The brand isn&apos;t born. It&apos;s created.</h2>
          <p className="lead">
            Explore the myths of branding, human brands versus logo brands,
            brand value and nine actionable laws for entrepreneurs.
          </p>
          <a
            className="btn"
            href={getWhatsAppUrl('I would like to order the book')}
          >
            Book now · ₹499
          </a>
        </div>
      </div>
    </section>
  );
}
