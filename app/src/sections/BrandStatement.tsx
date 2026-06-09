import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BrandStatement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
      },
    });

    tl.from(section.querySelectorAll('.animate-in'), {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.15,
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      id="brand-statement"
      ref={sectionRef}
      style={{
        background: 'var(--color-bg-primary)',
        padding: 'var(--space-xl) 5vw',
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <span
          className="animate-in"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
          }}
        >
          OUR PHILOSOPHY
        </span>
        <h2
          className="animate-in"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(1.75rem, 4vw, 3rem)',
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--color-text-primary)',
            marginTop: '20px',
          }}
        >
          Designed with intention, built to endure
        </h2>
        <p
          className="animate-in"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '17px',
            fontWeight: 400,
            lineHeight: 1.7,
            color: 'var(--color-text-secondary)',
            marginTop: '24px',
          }}
        >
          Every piece in our collection begins with a simple question: how can furniture improve the way you live? We partner with Indian artisans who share our belief that exceptional design emerges from the dialogue between form, material, and function.
        </p>

      </div>
    </section>
  );
}
