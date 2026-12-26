import { BLOG_ARTICLES } from '@/pages/Insights/blogData.jsx';

export const BLOG_DETAILS = {
  foundation: {
    slug: 'foundation',
    storageKey: 'brandshaala-comments-1',
    title: 'What is your brand’s role beyond money?',
    pageTitle: 'What is your brand’s role beyond money? | Ajay Adlakha',
    crumbLabel: 'Foundation',
    category: 'Foundation · BRANDSHAALA',
    metaDate: 'Date to be confirmed',
    readTime: '1 min read (draft)',
    lead: 'Discover how a clear purpose gives your business a direction beyond profit.',
    draftNote:
      'Editorial draft for design review · not yet approved for publication.',
    heroIllustration: BLOG_ARTICLES.find((a) => a.slug === 'foundation')
      .illustration,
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
  positioning: {
    slug: 'positioning',
    storageKey: 'brandshaala-comments-2',
    title: 'Find a different position — or be ignored.',
    pageTitle: 'Find a different position — or be ignored. | Ajay Adlakha',
    crumbLabel: 'Positioning',
    category: 'Positioning · BRANDSHAALA',
    metaDate: 'Date to be confirmed',
    readTime: '1 min read (draft)',
    lead: 'Explore why meaningful differentiation matters in a crowded marketplace.',
    draftNote:
      'Editorial draft for design review · not yet approved for publication.',
    heroIllustration: BLOG_ARTICLES.find((a) => a.slug === 'positioning')
      .illustration,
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
  identity: {
    slug: 'identity',
    storageKey: 'brandshaala-comments-3',
    title: 'Why your logo should be the last thing you design.',
    pageTitle:
      'Why your logo should be the last thing you design. | Ajay Adlakha',
    crumbLabel: 'Identity',
    category: 'Identity · BRANDSHAALA',
    metaDate: 'Date to be confirmed',
    readTime: '1 min read (draft)',
    lead: 'Understand how strategy shapes a visual identity with clarity and consistency.',
    draftNote:
      'Editorial draft for design review · not yet approved for publication.',
    heroIllustration: BLOG_ARTICLES.find((a) => a.slug === 'identity')
      .illustration,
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
};
