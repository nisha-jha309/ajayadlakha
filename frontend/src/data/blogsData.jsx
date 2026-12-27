/**
 * Single flexible data source for Blog Listing (/blogs) and Blog Detail (/blogs/:slug).
 * Every existing value is preserved verbatim from the original blog pages.
 * New blogs can be added here (or fetched from CMS/API with the same shape).
 */

export const BLOG_FILTERS = [
  { key: 'all', label: 'All articles' },
  { key: 'foundation', label: 'Foundation' },
  { key: 'positioning', label: 'Positioning' },
  { key: 'identity', label: 'Identity' },
];

export const BLOGS = [
  {
    id: 'blog-1',
    number: '01',
    slug: 'foundation',
    storageKey: 'brandshaala-comments-1',
    category: 'foundation',
    categoryLabel: 'Foundation',
    categorySubtitle: 'Foundation · BRANDSHAALA',
    crumbLabel: 'Foundation',
    date: 'Date to be confirmed',
    readTime: '4 min read (est.)',
    detailReadTime: '1 min read (draft)',
    title: "What is your brand's role beyond money?",
    detailTitle: 'What is your brand’s role beyond money?',
    pageTitle: 'What is your brand’s role beyond money? | Ajay Adlakha',
    excerpt:
      'Discover how a clear purpose gives your business a direction beyond profit.',
    lead: 'Discover how a clear purpose gives your business a direction beyond profit.',
    draftNote:
      'Editorial draft for design review · not yet approved for publication.',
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
    sections: [
      {
        id: 'part-1',
        heading: 'Purpose is not a tagline',
        body: 'A business needs revenue to survive, but revenue alone does not explain why customers should choose it. A clear purpose defines the change a business wants to create for the people it serves.',
      },
      {
        id: 'part-2',
        heading: 'Start with the people you serve',
        body: 'Look beyond product specifications. What problem does your customer face? What would a better experience look like? Speak to customers and employees to understand where your business makes a meaningful difference.',
      },
      {
        id: 'part-3',
        heading: 'Turn purpose into everyday decisions',
        body: 'A purpose becomes useful when it guides decisions about products, service, hiring and communication. Define the behaviours that support your promise and the commitments your team can realistically keep.',
      },
      {
        id: 'part-4',
        heading: 'Build value through consistency',
        body: 'When leaders and teams act on the same principles, customers can develop a clearer understanding of what the brand stands for. Review the promise regularly and measure whether the experience lives up to it.',
      },
    ],
    relatedSlugs: ['positioning', 'identity'],
  },
  {
    id: 'blog-2',
    number: '02',
    slug: 'positioning',
    storageKey: 'brandshaala-comments-2',
    category: 'positioning',
    categoryLabel: 'Positioning',
    categorySubtitle: 'Positioning · BRANDSHAALA',
    crumbLabel: 'Positioning',
    date: 'Date to be confirmed',
    readTime: '5 min read (est.)',
    detailReadTime: '1 min read (draft)',
    title: 'Find a different position — or be ignored.',
    detailTitle: 'Find a different position — or be ignored.',
    pageTitle: 'Find a different position — or be ignored. | Ajay Adlakha',
    excerpt:
      'Explore why meaningful differentiation matters in a crowded marketplace.',
    lead: 'Explore why meaningful differentiation matters in a crowded marketplace.',
    draftNote:
      'Editorial draft for design review · not yet approved for publication.',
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
    sections: [
      {
        id: 'part-1',
        heading: 'Understand the competitive landscape',
        body: 'Start by identifying the alternatives customers actually consider. Study their promises, strengths and weaknesses before choosing how to position your own business.',
      },
      {
        id: 'part-2',
        heading: 'Find a meaningful difference',
        body: 'Being different is useful only when the difference matters to the audience. Identify a strength that solves a real problem and can be supported by evidence.',
      },
      {
        id: 'part-3',
        heading: 'Make the choice clear',
        body: 'Explain who you serve, what you offer and why that offer is a better fit for them. A simple message should make it easier for customers to understand your value.',
      },
      {
        id: 'part-4',
        heading: 'Deliver on the position',
        body: 'Align your products, service and communications with the chosen position. Test the message with customers and refine it as you learn.',
      },
    ],
    relatedSlugs: ['foundation', 'identity'],
  },
  {
    id: 'blog-3',
    number: '03',
    slug: 'identity',
    storageKey: 'brandshaala-comments-3',
    category: 'identity',
    categoryLabel: 'Identity',
    categorySubtitle: 'Identity · BRANDSHAALA',
    crumbLabel: 'Identity',
    date: 'Date to be confirmed',
    readTime: '4 min read (est.)',
    detailReadTime: '1 min read (draft)',
    title: 'Why your logo should be the last thing you design.',
    detailTitle: 'Why your logo should be the last thing you design.',
    pageTitle:
      'Why your logo should be the last thing you design. | Ajay Adlakha',
    excerpt:
      'Understand how strategy shapes a visual identity with clarity and consistency.',
    lead: 'Understand how strategy shapes a visual identity with clarity and consistency.',
    draftNote:
      'Editorial draft for design review · not yet approved for publication.',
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
    sections: [
      {
        id: 'part-1',
        heading: 'Strategy before design',
        body: 'A logo is an expression of a brand, not its entire strategy. Establish the purpose, audience and competitive position before developing the visual identity.',
      },
      {
        id: 'part-2',
        heading: 'Define the personality',
        body: 'Decide how the brand should behave and speak. A clear personality helps designers choose typography, colours and imagery that reflect the intended experience.',
      },
      {
        id: 'part-3',
        heading: 'Build a coherent visual system',
        body: 'Develop a wordmark, colour palette, typography and graphic language that work together across print, digital and physical environments.',
      },
      {
        id: 'part-4',
        heading: 'Make consistency practical',
        body: 'Document the identity and communication principles in a Brand Manual. Give teams practical examples so that every touchpoint can express the same strategic direction.',
      },
    ],
    relatedSlugs: ['foundation', 'positioning'],
  },
];

export function getAllBlogs() {
  return BLOGS;
}

export function getBlogBySlug(slug) {
  return BLOGS.find((blog) => blog.slug === slug) || null;
}

export function getRelatedBlogs(blog) {
  if (!blog) return [];
  if (Array.isArray(blog.relatedSlugs) && blog.relatedSlugs.length) {
    return blog.relatedSlugs.map((s) => getBlogBySlug(s)).filter(Boolean);
  }
  return BLOGS.filter((b) => b.slug !== blog.slug).slice(0, 2);
}
