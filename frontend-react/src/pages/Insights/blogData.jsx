export const BLOG_FILTERS = [
  { key: 'all', label: 'All articles' },
  { key: 'foundation', label: 'Foundation' },
  { key: 'positioning', label: 'Positioning' },
  { key: 'identity', label: 'Identity' },
];

export const BLOG_ARTICLES = [
  {
    id: 'blog-1',
    number: '01',
    slug: 'foundation',
    category: 'foundation',
    categoryLabel: 'Foundation',
    date: 'Date to be confirmed',
    readTime: '4 min read (est.)',
    title: "What is your brand's role beyond money?",
    excerpt:
      'Discover how a clear purpose gives your business a direction beyond profit.',
    illustration: (
      <svg
        aria-label="Conceptual foundation illustration"
        role="img"
        viewBox="0 0 360 210"
      >
        <rect fill="#173b36" height="210" width="360" />
        <g fill="none" stroke="#7dc6b6" strokeWidth="1.4">
          <circle cx="180" cy="104" r="71" />
          <circle cx="180" cy="104" r="48" />
          <circle cx="180" cy="104" r="25" />
          <path d="M180 22V186M98 104H262" opacity=".5" />
        </g>
        <circle cx="180" cy="104" fill="#d5f4eb" r="10" />
      </svg>
    ),
  },
  {
    id: 'blog-2',
    number: '02',
    slug: 'positioning',
    category: 'positioning',
    categoryLabel: 'Positioning',
    date: 'Date to be confirmed',
    readTime: '5 min read (est.)',
    title: 'Find a different position — or be ignored.',
    excerpt:
      'Explore why meaningful differentiation matters in a crowded marketplace.',
    illustration: (
      <svg
        aria-label="Conceptual positioning illustration"
        role="img"
        viewBox="0 0 360 210"
      >
        <rect fill="#e8f0ed" height="210" width="360" />
        <g fill="#c6dcd6" opacity=".65">
          <rect height="31" rx="2" width="31" x="70" y="45" />
          <rect height="31" rx="2" width="31" x="70" y="91" />
          <rect height="31" rx="2" width="31" x="70" y="137" />
          <rect height="31" rx="2" width="31" x="116" y="45" />
          <rect height="31" rx="2" width="31" x="116" y="91" />
          <rect height="31" rx="2" width="31" x="116" y="137" />
          <rect height="31" rx="2" width="31" x="162" y="45" />
          <rect height="31" rx="2" width="31" x="162" y="91" />
          <rect height="31" rx="2" width="31" x="162" y="137" />
          <rect height="31" rx="2" width="31" x="208" y="45" />
          <rect height="31" rx="2" width="31" x="208" y="137" />
          <rect height="31" rx="2" width="31" x="254" y="45" />
          <rect height="31" rx="2" width="31" x="254" y="91" />
          <rect height="31" rx="2" width="31" x="254" y="137" />
        </g>
        <circle cx="223" cy="106" fill="#087e70" r="17" />
      </svg>
    ),
  },
  {
    id: 'blog-3',
    number: '03',
    slug: 'identity',
    category: 'identity',
    categoryLabel: 'Identity',
    date: 'Date to be confirmed',
    readTime: '4 min read (est.)',
    title: 'Why your logo should be the last thing you design.',
    excerpt:
      'Understand how strategy shapes a visual identity with clarity and consistency.',
    illustration: (
      <svg
        aria-label="Conceptual identity illustration"
        role="img"
        viewBox="0 0 360 210"
      >
        <rect fill="#16332f" height="210" width="360" />
        <g fill="none" stroke="#8dd1bf" strokeWidth="1.6">
          <path d="M100 161L180 35L260 161Z M140 161L180 98L220 161Z" />
          <circle cx="180" cy="105" r="78" />
          <path d="M90 161H270M180 24V184" opacity=".45" />
        </g>
        <circle cx="180" cy="35" fill="#e3f5ef" r="5" />
      </svg>
    ),
  },
];
