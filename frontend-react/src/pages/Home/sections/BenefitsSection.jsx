const BENEFITS = [
  {
    title: 'Brand valuation',
    text: 'Build a strategically positioned brand as a business asset.',
    icon: (
      <path d="M3 21h18M5 18v-5h4v5m3 0V9h4v9m3 0V4h2v14M4 9l6-4 4 1 6-4" />
    ),
  },
  {
    title: 'Premium pricing',
    text: 'Move beyond discounts and enter new territories.',
    icon: (
      <>
        <path d="M3 4h10l8 8-9 9-9-9z" />
        <circle cx="7.5" cy="8" r="1.5" />
        <path d="m11 15 5-5m-4 0h.01m4 5h.01" />
      </>
    ),
  },
  {
    title: 'Talent & succession',
    text: 'Give your team and the next generation a clear direction.',
    icon: (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-3a6 6 0 0 1 12 0v3m1-17a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v3" />
      </>
    ),
  },
  {
    title: 'Consistent growth',
    text: 'Align marketing investments with one coherent brand.',
    icon: <path d="M3 3v18h18M6 16l5-5 4 3 6-8m-5 0h5v5" />,
  },
];

export default function BenefitsSection() {
  return (
    <section className="section soft">
      <div className="wrap">
        <div className="eyebrow">What changes</div>
        <h2>Clarity. Control. Growth.</h2>
        <div className="cards">
          {BENEFITS.map(({ title, text, icon }) => (
            <div className="card" key={title}>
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
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
