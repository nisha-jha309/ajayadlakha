import { Link } from 'react-router-dom';
import { SiteIcon } from '@/components/common/IconRegistry';

const DEFAULT_ARTICLES = [
  {
    category: 'Foundation',
    title: "What is your brand's role beyond money?",
    iconKey: 'idea',
  },
  {
    category: 'Positioning',
    title: 'Find a different position — or be ignored.',
    iconKey: 'position',
  },
  {
    category: 'Identity',
    title: 'Why your logo should be the last thing you design.',
    iconKey: 'identity',
  },
];

export default function InsightsSection({ data }) {
  const eyebrow = data?.eyebrow || 'Thought leadership';
  const heading = data?.heading || 'Ideas for ambitious entrepreneurs.';
  const ctaLabel = data?.ctaLabel || 'View all articles →';
  const ctaHref = data?.ctaHref || '/blogs';
  const articles = data?.articles?.length ? data.articles : DEFAULT_ARTICLES;

  return (
    <section className="section" id="insights">
      <div className="wrap">
        <div className="eyebrow">{eyebrow}</div>
        <h2>{heading}</h2>
        <div className="steps" style={{ marginTop: 25 }}>
          {articles.map(({ category, title, iconKey }, i) => (
            <article className="step" key={`${category}-${title}`}>
              <SiteIcon
                name={iconKey === 'foundation' && i === 0 ? 'idea' : iconKey}
                fallback={DEFAULT_ARTICLES[i % DEFAULT_ARTICLES.length].iconKey}
              />
              <div className="eyebrow">{category}</div>
              <h3>{title}</h3>
            </article>
          ))}
        </div>
        <Link className="btn" to={ctaHref} style={{ marginTop: 28 }}>
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
