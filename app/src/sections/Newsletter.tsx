import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll('.animate-in');
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
      },
    });

    tl.from(elements, {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const subject = encodeURIComponent('Newsletter Subscription');
    const body = encodeURIComponent(`Please add me to your newsletter. My email address is: ${email}`);
    window.location.href = `mailto:fismiply@gmail.com?subject=${subject}&body=${body}`;
    setEmail('');
  };

  return (
    <section
      id="subscribe"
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
        <h2
          className="animate-in"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(1.75rem, 4vw, 3rem)',
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--color-text-primary)',
          }}
        >
          Join the FISMI world
        </h2>
        <p
          className="animate-in"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '17px',
            fontWeight: 400,
            lineHeight: 1.6,
            color: 'var(--color-text-secondary)',
            marginTop: '16px',
          }}
        >
          Be the first to know about new collections, exclusive offers, and stories from our artisans.
        </p>

        <form
          onSubmit={handleSubmit}
          className="animate-in"
          style={{
            marginTop: '32px',
            display: 'flex',
            gap: '12px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            required
            style={{
              height: '52px',
              padding: '0 20px',
              border: '1px solid var(--color-border)',
              borderRadius: '9999px',
              background: 'transparent',
              width: '100%',
              maxWidth: '400px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '15px',
              color: 'var(--color-text-primary)',
              outline: 'none',
              transition: 'border-color 0.3s ease',
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-accent)')}
            onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
          />
          <button
            type="submit"
            style={{
              height: '52px',
              padding: '0 32px',
              background: 'transparent',
              border: '1px solid var(--color-text-primary)',
              borderRadius: '9999px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--color-text-primary)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-text-primary)';
              e.currentTarget.style.color = 'var(--color-bg-primary)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--color-text-primary)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
