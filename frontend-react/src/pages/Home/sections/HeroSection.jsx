import portrait from '@legacy-assets/images/ajay-adlakha-portrait.webp';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-copy">
          <div className="eyebrow">
            Ajay Adlakha · Brand &amp; business upscaling specialist
          </div>
          <h1>
            Build a brand.
            <br />
            <span className="accent">Build value.</span>
          </h1>
          <p>
            Turn your business into a distinctive, scalable and valuable brand
            with a strategic seven-step framework and a Brand Manual your whole
            company can run on.
          </p>
          <div className="actions">
            <a className="btn" href="#diagnosis">
              Get your Brand Clarity Score →
            </a>
          </div>
          <div className="hero-proof">
            <strong>30+</strong>
            <span>
              <b>Years of brand-building experience</b>
              IIM Bangalore &amp; MICA alumnus
            </span>
          </div>
        </div>

        <div className="portrait">
          <div aria-hidden="true" className="hero-steps">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <i key={n} style={{ '--n': n }} />
            ))}
          </div>
          <img alt="Supplied executive portrait" src={portrait} />
          <div className="credential">
            <strong>Ajay Adlakha</strong>
            Creator of BRANDSHAALA
          </div>
        </div>
      </div>
    </section>
  );
}
