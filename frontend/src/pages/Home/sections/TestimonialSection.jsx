import { useCallback, useEffect, useRef, useState } from 'react';
import avatar from '@/assets/images/sougat-chatterjee.jpeg';

const SLIDES = [
  {
    quote: '“Very few understand brand the way Ajay does.”',
    avatar,
    name: 'Sougat Chatterjee',
    role: 'CEO, Apollo Hospitals Preventive Health',
  },
  {
    quote: 'Client testimonial pending.',
    avatar,
    name: 'Client 2',
    role: 'Name to be confirmed',
  },
  {
    quote: 'Client testimonial pending.',
    avatar,
    name: 'Client 3',
    role: 'Name to be confirmed',
  },
];

export default function TestimonialSection({ data }) {
  const eyebrow = data?.eyebrow || 'Client perspective';
  const slides = data?.slides?.length
    ? data.slides.map((s) => ({
        quote: s.quote,
        avatar: s.avatarUrl || avatar,
        name: s.name || '',
        role: s.role || s.attribution || '',
      }))
    : SLIDES;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);

  const show = useCallback(
    (nextIndex) => {
      setIndex((nextIndex + slides.length) % slides.length);
    },
    [slides.length]
  );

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
          setIndex((prev) => (prev + 1) % slides.length);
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
  }, [paused, slides.length]);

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
        <div className="eyebrow">{eyebrow}</div>
        <div className="testimonial-window">
          <div
            className="testimonial-track"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div
                key={`${i}-${slide.name}-${slide.role}`}
                className="testimonial-slide"
                aria-hidden={i !== index}
              >
                <div className="quote">{slide.quote}</div>
                <img
                  src={slide.avatar}
                  alt={slide.name || 'Client profile'}
                  className="testimonial-avatar"
                />
                <p>
                  {slide.name && (
                    <>
                      <strong style={{ display: 'block', color: '#ffffff' }}>
                        {slide.name}
                      </strong>
                    </>
                  )}
                  {slide.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonial-dots">
          {slides.map((_, i) => (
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
