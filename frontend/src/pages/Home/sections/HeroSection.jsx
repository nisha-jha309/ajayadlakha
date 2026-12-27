import portrait from '@/assets/images/ajay-adlakha-portrait.webp';

export default function HeroSection({ data }) {
  const eyebrow =
    data?.eyebrow || 'Ajay Adlakha · Brand & business upscaling specialist';
  const heading = data?.heading || 'Build a brand.';
  const headingAccent = data?.headingAccent || 'Build value.';
  const description =
    data?.description ||
    'Turn your business into a distinctive, scalable and valuable brand with a strategic seven-step framework and a Brand Manual your whole company can run on.';
  const ctaLabel = data?.ctaLabel || 'Get your Brand Clarity Score →';
  const ctaHref = data?.ctaHref || '#diagnosis';
  const proofNumber = data?.proofNumber || '30+';
  const proofTitle = data?.proofTitle || 'Years of brand-building experience';
  const proofSubtitle = data?.proofSubtitle || 'IIM Bangalore & MICA alumnus';
  const portraitSrc = data?.portraitUrl || portrait;
  const portraitAlt = data?.portraitAlt || 'Supplied executive portrait';
  const credentialName = data?.credentialName || 'Ajay Adlakha';
  const credentialSubtitle =
    data?.credentialSubtitle || 'Creator of BRANDSHAALA';

  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-copy">
          <div className="eyebrow">{eyebrow}</div>
          <h1>
            {heading}
            <br />
            <span className="accent">{headingAccent}</span>
          </h1>
          <p>{description}</p>
          <div className="actions">
            <a className="btn" href={ctaHref}>
              {ctaLabel}
            </a>
          </div>
          <div className="hero-proof">
            <strong>{proofNumber}</strong>
            <span>
              <b>{proofTitle}</b>
              {proofSubtitle}
            </span>
          </div>
        </div>

        <div className="portrait">
          <div aria-hidden="true" className="hero-steps">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <i key={n} style={{ '--n': n }} />
            ))}
          </div>
          <img alt={portraitAlt} src={portraitSrc} />
          <div className="credential">
            <strong>{credentialName}</strong>
            {credentialSubtitle}
          </div>
        </div>
      </div>
    </section>
  );
}
