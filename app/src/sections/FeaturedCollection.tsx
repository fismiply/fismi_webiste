import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const panels = [
  {
    title: 'Living Room',
    imageEmpty: '/images/room-living-empty.png',
    imageFurnished: '/images/room-living.jpg',
    count: '24 pieces',
  },
  {
    title: 'Bedroom',
    imageEmpty: '/images/room-bedroom-empty.png',
    imageFurnished: '/images/room-bedroom.jpg',
    count: '18 pieces',
  },
  {
    title: 'Dining',
    imageEmpty: '/images/room-dining-empty.png',
    imageFurnished: '/images/room-dining.jpg',
    count: '16 pieces',
  },
  {
    title: 'Workspace',
    imageEmpty: '/images/room-workspace-empty.png',
    imageFurnished: '/images/room-workspace.jpg',
    count: '12 pieces',
  },
];

export default function FeaturedCollection() {
  const [hovered, setHovered] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll('.panel-card');
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
      },
    });

    tl.from(cards, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.1,
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      id="featured"
      ref={sectionRef}
      style={{
        background: 'var(--color-bg-primary)',
        padding: 'var(--space-xl) 5vw var(--space-lg)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
              }}
            >
              SPACE TRANSFORMATION
            </span>
            <h2
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: 'var(--color-text-primary)',
                marginTop: '12px',
              }}
            >
              Shape Your Room
            </h2>
          </div>
        </div>

        {/* Panels Slider */}
        <div
          ref={sliderRef}
          className="panels-container hide-scrollbar"
        >
          {panels.map((panel, i) => (
            <div
              key={i}
              className="panel-card"
              style={{
                position: 'relative',
                height: '480px',
                overflow: 'hidden',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Base Image (Empty Room) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `url(${panel.imageEmpty})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '8px',
                  zIndex: 0,
                }}
              />
              
              {/* Hover Image (Furnished Room) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `url(${panel.imageFurnished})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '8px',
                  opacity: hovered === i ? 1 : 0,
                  transition: 'opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  transform: hovered === i ? 'scale(1.03)' : 'scale(1)',
                  zIndex: 1,
                }}
              />

              {/* Overlay */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '50%',
                  background: 'linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent)',
                  borderRadius: '0 0 8px 8px',
                  zIndex: 2,
                }}
              />

              {/* Text */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '32px',
                  left: '32px',
                  zIndex: 3,
                  transform: hovered === i ? 'translateY(-5px)' : 'translateY(0)',
                  transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
              >
                <h3
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '24px',
                    fontWeight: 500,
                    color: 'var(--color-text-light)',
                  }}
                >
                  {panel.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    color: 'rgba(255, 255, 255, 0.7)',
                    marginTop: '4px',
                  }}
                >
                  {panel.count}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="mobile-arrows" style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '24px' }}>
          <button
            onClick={() => scroll('left')}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: '1px solid var(--color-border)',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              color: 'var(--color-text-primary)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-accent)';
              e.currentTarget.style.color = 'var(--color-bg-primary)';
              e.currentTarget.style.borderColor = 'var(--color-accent)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--color-text-primary)';
              e.currentTarget.style.borderColor = 'var(--color-border)';
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: '1px solid var(--color-border)',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              color: 'var(--color-text-primary)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-accent)';
              e.currentTarget.style.color = 'var(--color-bg-primary)';
              e.currentTarget.style.borderColor = 'var(--color-accent)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--color-text-primary)';
              e.currentTarget.style.borderColor = 'var(--color-border)';
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .panels-container {
          display: flex;
          gap: 24px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding-bottom: 16px;
        }
        .panel-card {
          flex: 0 0 85%;
          max-width: 400px;
          scroll-snap-align: start;
        }
        @media (min-width: 768px) {
          .panels-container {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            overflow-x: visible;
            scroll-snap-type: none;
            padding-bottom: 0;
          }
          .panel-card {
            flex: unset;
            max-width: none;
          }
          .mobile-arrows {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
