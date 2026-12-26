import { getWhatsAppUrl } from '@/services/config';

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="wrap split">
        <div>
          <div className="eyebrow">Meet your brand guide</div>
          <h2>Experience that goes beyond advertising.</h2>
          <p className="lead">“I deliver because I live and breathe branding.”</p>
          <a className="btn" href={getWhatsAppUrl()}>
            Talk to Ajay ↗
          </a>
        </div>
        <div>
          <h3>Ajay Adlakha</h3>
          <p>
            Managing Director of Infinity Advertising Services Pvt. Ltd.,
            creator of BRANDSHAALA and author. An engineer by education and
            alumnus of IIM Bangalore and MICA, Ajay brings 30+ years of
            experience across industries.
          </p>
          <p>
            A pioneer in rural marketing, he founded Rural &amp; Marketing and
            received the ACEF Gold as Most Admired Rural Marketing Professional
            (2020).
          </p>
        </div>
      </div>
    </section>
  );
}
