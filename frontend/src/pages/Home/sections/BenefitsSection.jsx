import { SiteIcon } from '@/components/common/IconRegistry';

const DEFAULT_BENEFITS = [
  {
    title: 'Brand valuation',
    text: 'Build a strategically positioned brand as a business asset.',
    iconKey: 'valuation',
  },
  {
    title: 'Premium pricing',
    text: 'Move beyond discounts and enter new territories.',
    iconKey: 'pricing',
  },
  {
    title: 'Talent & succession',
    text: 'Give your team and the next generation a clear direction.',
    iconKey: 'talent',
  },
  {
    title: 'Consistent growth',
    text: 'Align marketing investments with one coherent brand.',
    iconKey: 'growth',
  },
];

export default function BenefitsSection({ data }) {
  const eyebrow = data?.eyebrow || 'What changes';
  const heading = data?.heading || 'Clarity. Control. Growth.';
  const cards = data?.cards?.length ? data.cards : DEFAULT_BENEFITS;

  return (
    <section className="section soft">
      <div className="wrap">
        <div className="eyebrow">{eyebrow}</div>
        <h2>{heading}</h2>
        <div className="cards">
          {cards.map(({ title, text, iconKey }, i) => (
            <div className="card" key={title}>
              <SiteIcon
                name={iconKey}
                fallback={DEFAULT_BENEFITS[i % DEFAULT_BENEFITS.length].iconKey}
              />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
