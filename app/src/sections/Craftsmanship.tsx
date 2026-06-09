import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Craftsmanship() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll('.animate-in');
    
    // Animate the image and paragraphs
    gsap.from(elements, {
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
      },
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.2,
    });

    // Animate the text characters on scroll
    if (textRef.current) {
      const chars = textRef.current.querySelectorAll('.char');
      gsap.fromTo(
        chars,
        {
          opacity: 0,
          y: 40,
          rotateX: -90,
        },
        {
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          stagger: 0.05,
        }
      );
    }
  }, []);

  const text = "Made by Hand";

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      style={{
        background: 'var(--color-bg-secondary)',
        padding: 'var(--space-2xl) 5vw',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '64px',
          alignItems: 'center',
        }}
        className="md:!grid-cols-[3fr_2fr]"
      >
        {/* Left: Image */}
        <div className="animate-in">
          <img
            src="/images/craft-workshop.jpg"
            alt="Artisan woodworking workshop"
            style={{
              width: '100%',
              aspectRatio: '4/3',
              objectFit: 'cover',
              borderRadius: '12px',
            }}
          />
        </div>

        {/* Right: Text */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span
            className="animate-in"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
            }}
          >
            CRAFTSMANSHIP
          </span>

          {/* Heading */}
          <h2
            ref={textRef}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 'clamp(2.5rem, 4vw, 4rem)',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginTop: '20px',
              whiteSpace: 'nowrap',
              perspective: '400px',
            }}
          >
            {text.split('').map((char, i) => (
              <span
                key={i}
                className="char"
                style={{
                  display: 'inline-block',
                  whiteSpace: char === ' ' ? 'pre' : 'normal',
                  transformOrigin: '50% 50% -20px',
                }}
              >
                {char}
              </span>
            ))}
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
            Our furniture is crafted in small workshops across India, where master artisans combine decades of experience with a passion for innovation. Each joint, each finish, each detail is considered.
          </p>

        </div>
      </div>

      {/* CSS for responsive grid */}
      <style>{`
        @media (min-width: 768px) {
          #craftsmanship .md\\:!grid-cols-\\[3fr_2fr\\] {
            grid-template-columns: 3fr 2fr !important;
          }
        }
      `}</style>
    </section>
  );
}
