const DEFAULT_QUESTIONS = [
  'Can the next generation take your business forward?',
  'Is it hard to attract and retain strong talent?',
  'Does your price fail to reflect the value you deliver?',
  'Does your team lack the passion you have for your vision?',
  'Do you know what your brand is actually worth?',
  'Are you unsure how to take your business to the next level?',
  'Does your marketing spend feel wasted?',
];

export default function ChallengeSection({ data }) {
  const eyebrow = data?.eyebrow || 'The challenge';
  const heading =
    data?.heading || "You've built a business. Is your brand keeping up?";
  const lead =
    data?.lead ||
    'Upscaling a brand is a science. The right questions are the first step towards realising your business potential.';
  const questions = data?.questions?.length ? data.questions : DEFAULT_QUESTIONS;

  return (
    <section className="section">
      <div className="wrap split">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h2>{heading}</h2>
          <p className="lead">{lead}</p>
        </div>
        <div className="questions">
          {questions.map((q, idx) => (
            <div className="question" key={`${idx}-${q}`}>
              {q}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
