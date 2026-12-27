import surya from '@/assets/images/surya.webp';
import gravityBath from '@/assets/images/gravity-bath.webp';
import pujashree from '@/assets/images/pujashree.svg';
import stelmax from '@/assets/images/stelmax.webp';

const DEFAULT_BRANDS = [
  { alt: 'Surya', src: surya },
  { alt: 'Gravity Bath', src: gravityBath },
  { alt: 'Pujashree', src: pujashree },
  { alt: 'Stelmax', src: stelmax },
];

const FALLBACK_BY_NAME = {
  surya,
  'gravity bath': gravityBath,
  pujashree,
  stelmax,
};

export default function TrustSection({ data }) {
  const eyebrow = data?.eyebrow || 'Brands we have worked for';
  const brands = data?.brands?.length
    ? data.brands.map((b, i) => ({
        alt: b.name || `Brand ${i + 1}`,
        src:
          b.logoUrl ||
          FALLBACK_BY_NAME[(b.name || '').toLowerCase()] ||
          DEFAULT_BRANDS[i % DEFAULT_BRANDS.length].src,
      }))
    : DEFAULT_BRANDS;

  return (
    <section className="trust">
      <div className="wrap">
        <span className="eyebrow" style={{ margin: 0 }}>
          {eyebrow}
        </span>
        <div className="brand-marquee" aria-label="Client brands">
          <div className="brand-track">
            <div className="brand-set">
              {brands.map((brand) => (
                <img
                  key={brand.alt}
                  alt={brand.alt}
                  className="client-logo"
                  src={brand.src}
                />
              ))}
            </div>
            <div className="brand-set" aria-hidden="true">
              {brands.map((brand) => (
                <img
                  key={`dup-${brand.alt}`}
                  alt={brand.alt}
                  className="client-logo"
                  src={brand.src}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
