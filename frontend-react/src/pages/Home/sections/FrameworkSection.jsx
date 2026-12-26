const STEPS = [
  {
    num: '01',
    title: 'Lay the internal foundation',
    text: 'Define your purpose, direction, commitments and behaviour.',
    icon: <path d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-7h6v7M3 11l9-8 9 8" />,
  },
  {
    num: '02',
    title: 'Map the brand battlefield',
    text: 'Understand your audience, competitors and customer experience.',
    icon: <path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16" />,
  },
  {
    num: '03',
    title: 'Find a different position — or be ignored',
    text: 'Define the difference that drives all your messaging.',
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
    num: '04',
    title: 'Humanise your brand',
    text: 'Establish your archetype, personality, language and tone.',
    icon: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2M9 7h.01M15 7h.01" />
      </>
    ),
  },
  {
    num: '05',
    title: 'Develop a core message framework',
    text: 'Connect audience pain points, differentiation and benefits.',
    icon: <path d="M3 4h18v13H10l-5 4v-4H3zM7 8h10M7 12h7" />,
  },
  {
    num: '06',
    title: 'Develop a storytelling framework',
    text: 'Make your customer the hero of a meaningful transformation.',
    icon: (
      <path d="M12 5C8 2 5 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-6-2-10 1zM12 5v16M5 8h4m6 0h4M5 12h4m6 0h4" />
    ),
  },
  {
    num: '07',
    title: 'Design your identity from strategy',
    text: 'Translate strategy into your logo, typography, colours, imagery and experience.',
    icon: (
      <>
        <path d="m12 3 9 9-9 9-9-9zM12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
];

const MNEMONIC_HEIGHTS = [12, 20, 28, 36, 44, 52, 60];

export default function FrameworkSection() {
  return (
    <section className="section" id="framework">
      <div className="wrap">
        <div className="mnemonic">
          {MNEMONIC_HEIGHTS.map((h) => (
            <span key={h} style={{ height: `${h}px` }} />
          ))}
        </div>
        <div className="eyebrow">The proprietary seven-step framework</div>
        <h2>
          Strategy first.
          <br />
          Design last.
        </h2>
        <p className="lead">
          Six strategic steps lay the foundation. The seventh translates the
          strategy into a coherent brand identity.
        </p>
        <div className="steps">
          {STEPS.map(({ num, title, text, icon }) => (
            <article className="step" key={num}>
              <div className="step-marker">
                <span className="num">{num}</span>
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
              </div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
