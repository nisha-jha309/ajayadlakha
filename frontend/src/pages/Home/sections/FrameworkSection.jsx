import { SiteIcon } from '@/components/common/IconRegistry';

const DEFAULT_STEPS = [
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
];

const MNEMONIC_HEIGHTS = [12, 20, 28, 36, 44, 52, 60];

export default function FrameworkSection({ data }) {
  const eyebrow = data?.eyebrow || 'The proprietary seven-step framework';
  const heading = data?.heading || 'Strategy first. Design last.';
  const lead =
    data?.lead ||
    'Six strategic steps lay the foundation. The seventh translates the strategy into a coherent brand identity.';
  const steps = data?.steps?.length ? data.steps : DEFAULT_STEPS;

  return (
    <section className="section" id="framework">
      <div className="wrap">
        <div className="mnemonic">
          {MNEMONIC_HEIGHTS.map((h) => (
            <span key={h} style={{ height: `${h}px` }} />
          ))}
        </div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{heading}</h2>
        <p className="lead">{lead}</p>
        <div className="steps">
          {steps.map(({ num, title, text, iconKey }, i) => (
            <article className="step" key={num || i}>
              <div className="step-marker">
                <span className="num">{num || String(i + 1).padStart(2, '0')}</span>
                <SiteIcon
                  name={iconKey}
                  fallback={DEFAULT_STEPS[i % DEFAULT_STEPS.length].iconKey}
                />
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
