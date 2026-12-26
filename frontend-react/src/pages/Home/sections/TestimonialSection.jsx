import { useCallback, useEffect, useRef, useState } from 'react';
import avatar from '@legacy-assets/images/sougat-chatterjee.jpeg';

const SLIDES = [
  {
    quote: '“Very few understand brand the way Ajay does.”',
    avatar,
    attribution: 'CEO, Apollo Hospitals Preventive Health',
    note: null,
  },
  {
    quote: 'Client testimonial pending.',
    avatar,
    attribution: 'Client 2 · Name to be confirmed',
    note: 'Placeholder — approved testimonial and photograph required',
  },
  {
    quote: 'Client testimonial pending.',
    avatar,
    attribution: 'Client 3 · Name to be confirmed',
    note: 'Placeholder — approved testimonial and photograph required',
  },
];

export default function TestimonialSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);

  const show = useCallback((nextIndex) => {
    setIndex((nextIndex + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;

    function stop() {
      clearInterval(timer);
    }

    function start() {
      stop();
      if (!reduced.matches && !document.hidden && !paused) {
        timer = setInterval(() => {
          setIndex((prev) => (prev + 1) % SLIDES.length);
        }, 5000);
      }
    }

    start();
    document.addEventListener('visibilitychange', start);
    reduced.addEventListener('change', start);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', start);
      reduced.removeEventListener('change', start);
    };
  }, [paused]);

  return (
    <section
      ref={sectionRef}
      className="section dark center testimonial-section"
      aria-roledescription="carousel"
      aria-label="Client perspectives"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!sectionRef.current?.contains(e.relatedTarget)) {
          setPaused(false);
        }
      }}
    >
      <div className="wrap">
        <div className="eyebrow">Client perspective</div>
        <div className="testimonial-window">
          <div
            className="testimonial-track"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {SLIDES.map((slide, i) => (
              <div
                key={slide.attribution}
                className="testimonial-slide"
                aria-hidden={i !== index}
              >
                <div className="quote">{slide.quote}</div>
                <img
                  src={slide.avatar}
                  alt="Client profile"
                  className="testimonial-avatar"
                />
                <p>
                  {slide.attribution}
                  {slide.note && (
                    <>
                      <br />
                      <small>{slide.note}</small>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonial-dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => show(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
