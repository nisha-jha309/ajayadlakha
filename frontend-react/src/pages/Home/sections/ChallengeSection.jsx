const QUESTIONS = [
  'Can the next generation take your business forward?',
  'Is it hard to attract and retain strong talent?',
  'Does your price fail to reflect the value you deliver?',
  'Does your team lack the passion you have for your vision?',
  'Do you know what your brand is actually worth?',
  'Are you unsure how to take your business to the next level?',
  'Does your marketing spend feel wasted?',
];

export default function ChallengeSection() {
  return (
    <section className="section">
      <div className="wrap split">
        <div>
          <div className="eyebrow">The challenge</div>
          <h2>
            You&apos;ve built a business.
            <br />
            Is your brand keeping up?
          </h2>
          <p className="lead">
            Upscaling a brand is a science. The right questions are the first
            step towards realising your business potential.
          </p>
        </div>
        <div className="questions">
          {QUESTIONS.map((q) => (
            <div className="question" key={q}>
              {q}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
