import surya from '@legacy-assets/images/surya.webp';
import gravityBath from '@legacy-assets/images/gravity-bath.webp';
import pujashree from '@legacy-assets/images/pujashree.svg';
import stelmax from '@legacy-assets/images/stelmax.webp';

const BRANDS = [
  { alt: 'Surya', src: surya },
  { alt: 'Gravity Bath', src: gravityBath },
  { alt: 'Pujashree', src: pujashree },
  { alt: 'Stelmax', src: stelmax },
];

export default function TrustSection() {
  return (
    <section className="trust">
      <div className="wrap">
        <span className="eyebrow" style={{ margin: 0 }}>
          Brands we have worked for
        </span>
        <div className="brand-marquee" aria-label="Client brands">
          <div className="brand-track">
            <div className="brand-set">
              {BRANDS.map((brand) => (
                <img
                  key={brand.alt}
                  alt={brand.alt}
                  className="client-logo"
                  src={brand.src}
                />
              ))}
            </div>
            <div className="brand-set" aria-hidden="true">
              {BRANDS.map((brand) => (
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
