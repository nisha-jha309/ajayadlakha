import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import HomepageSection from '../models/HomepageSection.js';
import Blog from '../models/Blog.js';
import Work from '../models/Work.js';

const DEFAULT_HOMEPAGE_SECTIONS = [
  {
    key: 'hero',
    label: 'Hero',
    order: 0,
    visible: true,
    content: {
      eyebrow: 'Ajay Adlakha · Brand & business upscaling specialist',
      heading: 'Build a brand.',
      headingAccent: 'Build value.',
      description:
        'Turn your business into a distinctive, scalable and valuable brand with a strategic seven-step framework and a Brand Manual your whole company can run on.',
      ctaLabel: 'Get your Brand Clarity Score →',
      ctaHref: '#diagnosis',
      proofNumber: '30+',
      proofTitle: 'Years of brand-building experience',
      proofSubtitle: 'IIM Bangalore & MICA alumnus',
      portraitUrl: '',
      portraitAlt: 'Supplied executive portrait',
      credentialName: 'Ajay Adlakha',
      credentialSubtitle: 'Creator of BRANDSHAALA',
    },
  },
  {
    key: 'trust',
    label: 'Trust / Client Brands',
    order: 1,
    visible: true,
    content: {
      eyebrow: 'Brands we have worked for',
      brands: [
        { name: 'Surya', logoUrl: '' },
        { name: 'Gravity Bath', logoUrl: '' },
        { name: 'Pujashree', logoUrl: '' },
        { name: 'Stelmax', logoUrl: '' },
      ],
    },
  },
  {
    key: 'challenge',
    label: 'The Challenge',
    order: 2,
    visible: true,
    content: {
      eyebrow: 'The challenge',
      heading: "You've built a business. Is your brand keeping up?",
      lead: 'Upscaling a brand is a science. The right questions are the first step towards realising your business potential.',
      questions: [
        'Can the next generation take your business forward?',
        'Is it hard to attract and retain strong talent?',
        'Does your price fail to reflect the value you deliver?',
        'Does your team lack the passion you have for your vision?',
        'Do you know what your brand is actually worth?',
        'Are you unsure how to take your business to the next level?',
        'Does your marketing spend feel wasted?',
      ],
    },
  },
  {
    key: 'diagnosis',
    label: 'Brand Clarity Score (Diagnosis)',
    order: 3,
    visible: true,
    content: {
      eyebrow: 'Free · 3 minutes · 12 questions',
      heading: 'Clarity changes everything.',
      description:
        'Discover your Brand Clarity Score out of 100, your three weakest areas and a one-page action plan. Scores below 60 qualify for a free 20-minute Brand Diagnosis call.',
      buttonLabel: 'Request my Brand Clarity Score →',
      whatsappPrefix:
        'Hello Ajay, I would like to request my Brand Clarity Score.',
    },
  },
  {
    key: 'benefits',
    label: 'What We Do / What Changes',
    order: 4,
    visible: true,
    content: {
      eyebrow: 'What changes',
      heading: 'Clarity. Control. Growth.',
      cards: [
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
      ],
    },
  },
  {
    key: 'framework',
    label: 'Seven-Step Framework',
    order: 5,
    visible: true,
    content: {
      eyebrow: 'The proprietary seven-step framework',
      heading: 'Strategy first. Design last.',
      lead: 'Six strategic steps lay the foundation. The seventh translates the strategy into a coherent brand identity.',
      steps: [
        {
          num: '01',
          title: 'Lay the internal foundation',
          text: 'Define your purpose, direction, commitments and behaviour.',
          iconKey: 'foundation',
        },
        {
          num: '02',
          title: 'Map the brand battlefield',
          text: 'Understand your audience, competitors and customer experience.',
          iconKey: 'battlefield',
        },
        {
          num: '03',
          title: 'Find a different position — or be ignored',
          text: 'Define the difference that drives all your messaging.',
          iconKey: 'position',
        },
        {
          num: '04',
          title: 'Humanise your brand',
          text: 'Establish your archetype, personality, language and tone.',
          iconKey: 'humanise',
        },
        {
          num: '05',
          title: 'Develop a core message framework',
          text: 'Connect audience pain points, differentiation and benefits.',
          iconKey: 'message',
        },
        {
          num: '06',
          title: 'Develop a storytelling framework',
          text: 'Make your customer the hero of a meaningful transformation.',
          iconKey: 'storytelling',
        },
        {
          num: '07',
          title: 'Design your identity from strategy',
          text: 'Translate strategy into your logo, typography, colours, imagery and experience.',
          iconKey: 'identity',
        },
      ],
    },
  },
  {
    key: 'manual',
    label: 'Brand Manual & Pricing',
    order: 6,
    visible: true,
    content: {
      eyebrow: 'The offering',
      heading: 'Your BRANDSHAALA Brand Manual.',
      lead: 'One document your team and every agency can follow. Choose the depth your business needs.',
      plans: [
        {
          name: 'Standard',
          price: '₹2.5 Lakh',
          featured: false,
          ctaLabel: 'Enquire on WhatsApp ↗',
          whatsappNumber: '',
          enquiry: 'I am interested in the Standard Brand Manual',
          items: [
            'Brand Purposing — vision, mission, value proposition, principles and personality',
            'Brand Identity — logo, colour, typography, iconography and patterns',
            'Retail — signage, standees, banners, posters and facilities',
          ],
        },
        {
          name: 'Advanced',
          price: '₹5 Lakh',
          featured: false,
          ctaLabel: 'Enquire on WhatsApp ↗',
          whatsappNumber: '',
          enquiry: 'I am interested in the Advanced Brand Manual',
          items: [
            'Everything in Standard',
            'Merchandising — stationery and templates',
            'Marketing — external and internal communication',
          ],
        },
        {
          name: 'Signature',
          price: '₹9 Lakh',
          featured: true,
          ctaLabel: 'Enquire on WhatsApp ↗',
          whatsappNumber: '',
          enquiry: 'I am interested in the Signature Brand Manual',
          items: [
            'Everything in Advanced',
            'Photography — people, product, environment and video guidelines',
            'Legal — trademarks, registrations, resolutions and contracts',
            'Team Workshop with Ajay — included',
          ],
        },
      ],
      workshopTitle: 'Team Workshop',
      workshopText:
        'Hands-on leadership alignment with Ajay. Priced on request.',
      workshopCtaLabel: 'Ask about the workshop',
      whatsappNumber: '919210299959',
      deliveredNote:
        'Brand manuals delivered for: J&K Bank · Surya · Gravity · StelMax · Saffron · Pujashree',
    },
  },
  {
    key: 'about',
    label: 'About Ajay',
    order: 7,
    visible: true,
    content: {
      eyebrow: 'Meet your brand guide',
      heading: 'Experience that goes beyond advertising.',
      lead: '“I deliver because I live and breathe branding.”',
      ctaLabel: 'Talk to Ajay ↗',
      ctaHref: 'https://wa.me/919210299959',
      name: 'Ajay Adlakha',
      bioParagraphs: [
        'Managing Director of Infinity Advertising Services Pvt. Ltd., creator of BRANDSHAALA and author. An engineer by education and alumnus of IIM Bangalore and MICA, Ajay brings 30+ years of experience across industries.',
        'A pioneer in rural marketing, he founded Rural & Marketing and received the ACEF Gold as Most Admired Rural Marketing Professional (2020).',
      ],
    },
  },
  {
    key: 'book',
    label: 'The Book',
    order: 8,
    visible: true,
    content: {
      eyebrow: 'The book',
      heading: "The brand isn't born. It's created.",
      lead: 'Explore the myths of branding, human brands versus logo brands, brand value and nine actionable laws for entrepreneurs.',
      coverImageUrl: '',
      coverImageAlt: 'Why Nobody Cares For Your Brand by Ajay Adlakha',
      ctaLabel: 'Book now · ₹499',
      whatsappNumber: '919210299959',
      whatsappMessage: 'I would like to order the book',
    },
  },
  {
    key: 'testimonials',
    label: 'Client Testimonials',
    order: 9,
    visible: true,
    content: {
      eyebrow: 'Client perspective',
      slides: [
        {
          quote: '“Very few understand brand the way Ajay does.”',
          avatarUrl: '',
          name: 'Sougat Chatterjee',
          role: 'CEO, Apollo Hospitals Preventive Health',
        },
        {
          quote: 'Client testimonial pending.',
          avatarUrl: '',
          name: 'Client 2',
          role: 'Name to be confirmed',
        },
        {
          quote: 'Client testimonial pending.',
          avatarUrl: '',
          name: 'Client 3',
          role: 'Name to be confirmed',
        },
      ],
    },
  },
  {
    key: 'insights',
    label: 'Thought Leadership / Blogs Preview',
    order: 10,
    visible: true,
    content: {
      eyebrow: 'Thought leadership',
      heading: 'Ideas for ambitious entrepreneurs.',
      articles: [
        {
          category: 'Foundation',
          title: "What is your brand's role beyond money?",
          iconKey: 'foundation',
        },
        {
          category: 'Positioning',
          title: 'Find a different position — or be ignored.',
          iconKey: 'positioning',
        },
        {
          category: 'Identity',
          title: 'Why your logo should be the last thing you design.',
          iconKey: 'identity',
        },
      ],
      ctaLabel: 'View all articles →',
      ctaHref: '/insights',
    },
  },
  {
    key: 'contact',
    label: 'Contact / Mission CTA',
    order: 11,
    visible: true,
    content: {
      eyebrow: 'The mission',
      heading: 'Build a brand that matters.',
      lead: 'Helping entrepreneurs move beyond daily quick fixes to build magnetic brands — profitable, scalable and valuable.',
      primaryLabel: 'Start a conversation ↗',
      primaryHref: 'https://wa.me/919210299959',
      secondaryLabel: 'Call Ajay',
      secondaryHref: 'tel:+919210299959',
    },
  },
];

const DEFAULT_BLOGS = [
  {
    slug: 'foundation',
    number: '01',
    category: 'foundation',
    categoryLabel: 'Foundation',
    crumbLabel: 'Foundation',
    categorySubtitle: 'Foundation · BRANDSHAALA',
    date: 'Date to be confirmed',
    readTime: '4 min read (est.)',
    detailReadTime: '1 min read (draft)',
    title: "What is your brand's role beyond money?",
    excerpt:
      'Discover how a clear purpose gives your business a direction beyond profit.',
    lead: 'Discover how a clear purpose gives your business a direction beyond profit.',
    draftNote:
      'Editorial draft for design review · not yet approved for publication.',
    illustrationKey: 'foundation',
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
    seoTitle: 'What is your brand’s role beyond money? | Ajay Adlakha',
    seoDescription:
      'Discover how a clear purpose gives your business a direction beyond profit.',
    status: 'published',
    order: 0,
  },
  {
    slug: 'positioning',
    number: '02',
    category: 'positioning',
    categoryLabel: 'Positioning',
    crumbLabel: 'Positioning',
    categorySubtitle: 'Positioning · BRANDSHAALA',
    date: 'Date to be confirmed',
    readTime: '5 min read (est.)',
    detailReadTime: '1 min read (draft)',
    title: 'Find a different position — or be ignored.',
    excerpt:
      'Explore why meaningful differentiation matters in a crowded marketplace.',
    lead: 'Explore why meaningful differentiation matters in a crowded marketplace.',
    draftNote:
      'Editorial draft for design review · not yet approved for publication.',
    illustrationKey: 'positioning',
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
    seoTitle: 'Find a different position — or be ignored. | Ajay Adlakha',
    seoDescription:
      'Explore why meaningful differentiation matters in a crowded marketplace.',
    status: 'published',
    order: 1,
  },
  {
    slug: 'identity',
    number: '03',
    category: 'identity',
    categoryLabel: 'Identity',
    crumbLabel: 'Identity',
    categorySubtitle: 'Identity · BRANDSHAALA',
    date: 'Date to be confirmed',
    readTime: '4 min read (est.)',
    detailReadTime: '1 min read (draft)',
    title: 'Why your logo should be the last thing you design.',
    excerpt:
      'Understand how strategy shapes a visual identity with clarity and consistency.',
    lead: 'Understand how strategy shapes a visual identity with clarity and consistency.',
    draftNote:
      'Editorial draft for design review · not yet approved for publication.',
    illustrationKey: 'identity',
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
    seoTitle:
      'Why your logo should be the last thing you design. | Ajay Adlakha',
    seoDescription:
      'Understand how strategy shapes a visual identity with clarity and consistency.',
    status: 'published',
    order: 2,
  },
];

const DEFAULT_WORKS = [
  { slug: 'aldi-the-feast-of-the-uninvited', client: 'Aldi', title: 'The Feast of the Uninvited', category: 'Brand Film', span: 'span-4', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80', status: 'published', order: 0 },
  { slug: 'tk-maxx-festive-street', client: 'TK Maxx', title: 'Festive Street — Gift Bigger', category: 'Integrated Campaign', span: 'span-6', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80', status: 'published', order: 1 },
  { slug: 'huggies-biggest-releases', client: 'Huggies', title: 'Protection for the Biggest Releases', category: 'OOH & Print', span: 'span-2', image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=700&q=80', status: 'published', order: 2 },
  { slug: 'coca-cola-tiny-tales', client: 'Coca-Cola', title: 'Tiny Tales of Togetherness', category: 'Animation & Social', span: 'span-4', image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1000&q=80', status: 'published', order: 3 },
  { slug: 'ford-built-for-every-detour', client: 'Ford', title: 'Built for Every Detour', category: 'Commercial', span: 'span-4', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80', status: 'published', order: 4 },
  { slug: 'tabasco-handle-the-heat', client: 'Tabasco', title: 'Handle the Heat', category: 'Design & Packaging', span: 'span-2', image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=700&q=80', status: 'published', order: 5 },
  { slug: 'dove-unfiltered-beauty', client: 'Dove', title: 'Unfiltered Beauty', category: 'Digital & PR', span: 'span-2', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80', status: 'published', order: 6 },
  { slug: 'nike-midnight-run-club', client: 'Nike', title: 'Midnight Run Club', category: 'Experiential', span: 'span-2', image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=700&q=80', status: 'published', order: 7 },
  { slug: 'ikea-spaces-that-adapt', client: 'IKEA', title: 'Spaces That Adapt With You', category: 'Brand Identity', span: 'span-6', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80', status: 'published', order: 8 },
  { slug: 'samsung-frame-the-unseen', client: 'Samsung', title: 'Frame the Unseen', category: 'Product Launch', span: 'span-4', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=80', status: 'published', order: 9 },
  { slug: 'spotify-soundtrack-of-the-city', client: 'Spotify', title: 'Soundtrack of the City', category: 'OOH & Digital', span: 'span-6', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1400&q=80', status: 'published', order: 10 },
  { slug: 'loreal-science-meets-glow', client: "L'Oréal", title: 'Science Meets Glow', category: 'Campaign Film', span: 'span-4', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80', status: 'published', order: 11 },
  { slug: 'red-bull-zero-gravity', client: 'Red Bull', title: 'Zero Gravity', category: 'Social Content', span: 'span-2', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=700&q=80', status: 'published', order: 12 },
];

async function seedCms() {
  await connectDB();

  let createdSections = 0;
  for (const section of DEFAULT_HOMEPAGE_SECTIONS) {
    const res = await HomepageSection.updateOne(
      { key: section.key },
      { $setOnInsert: section },
      { upsert: true }
    );
    if (res.upsertedCount > 0) createdSections += 1;
  }

  let createdBlogs = 0;
  for (const blog of DEFAULT_BLOGS) {
    const res = await Blog.updateOne(
      { slug: blog.slug },
      { $setOnInsert: blog },
      { upsert: true }
    );
    if (res.upsertedCount > 0) createdBlogs += 1;
  }

  let createdWorks = 0;
  for (const work of DEFAULT_WORKS) {
    const res = await Work.updateOne(
      { slug: work.slug },
      { $setOnInsert: work },
      { upsert: true }
    );
    if (res.upsertedCount > 0) createdWorks += 1;
  }

  console.log(
    `CMS ready — Sections: +${createdSections}, Blogs: +${createdBlogs}, Works: +${createdWorks}.`
  );
  await mongoose.disconnect();
}

seedCms().catch((err) => {
  console.error('seed:cms failed:', err.message);
  process.exit(1);
});
