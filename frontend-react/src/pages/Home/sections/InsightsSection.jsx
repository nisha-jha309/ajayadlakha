import { Link } from 'react-router-dom';

const ARTICLES = [
  {
    category: 'Foundation',
    title: "What is your brand's role beyond money?",
    icon: (
      <path d="M9 18h6m-5 3h4M8 15c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7v1H8zM12 1v-1" />
    ),
  },
  {
    category: 'Positioning',
    title: 'Find a different position — or be ignored.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
        <path d="m12 12 9-9" />
      </>
    ),
  },
  {
    category: 'Identity',
    title: 'Why your logo should be the last thing you design.',
    icon: (
      <>
        <path d="m12 3 9 9-9 9-9-9zM12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
];

export default function InsightsSection() {
  return (
    <section className="section" id="insights">
      <div className="wrap">
        <div className="eyebrow">Thought leadership</div>
        <h2>Ideas for ambitious entrepreneurs.</h2>
        <div className="steps" style={{ marginTop: 25 }}>
          {ARTICLES.map(({ category, title, icon }) => (
            <article className="step" key={category}>
              <svg
                aria-hidden="true"
                className="line-icon"
                fill="none"
                height="40"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
                viewBox="0 0 24 24"
                width="40"
                xmlns="http://www.w3.org/2000/svg"
              >
                {icon}
              </svg>
              <div className="eyebrow">{category}</div>
              <h3>{title}</h3>
            </article>
          ))}
        </div>
        <Link className="btn" to="/insights" style={{ marginTop: 28 }}>
          View all articles →
        </Link>
      </div>
    </section>
  );
}
