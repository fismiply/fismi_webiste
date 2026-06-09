import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: "Farzin Muhd",
    role: "Google Review",
    content: "Really loved the variety here! Whether you’re setting up a new home or just upgrading a few pieces, they’ve got so many options to choose from. The staff were helpful, and the overall experience felt easy and relaxed. Definitely worth a visit!",
    rating: 5,
  },
  {
    id: 2,
    name: "MOHAN Villiappally",
    role: "Google Review",
    content: "I have purchased so many furniture items from this shop since 2015 onwards. Good and durable products they have.",
    rating: 5,
  },
  {
    id: 3,
    name: "Customer Review",
    role: "Google Review",
    content: "Excellent service and high quality furniture. Highly recommended for anyone looking for durable and stylish interior solutions.",
    rating: 5,
  }
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(
      cardsRef.current,
      {
        y: 60,
        opacity: 0,
      },
      {
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.2,
      }
    );
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      style={{
        background: 'var(--color-bg-primary)',
        padding: 'var(--space-2xl) 5vw',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
            display: 'block',
            marginBottom: '16px'
          }}>
            Client Stories
          </span>
          <h2 style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.02em',
          }}>
            What Our Customers Say
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px',
        }}>
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.id}
              ref={el => { cardsRef.current[i] = el; }}
              style={{
                background: 'var(--color-bg-secondary)',
                padding: '40px',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                border: '1px solid var(--color-border)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 12px 24px var(--color-shadow)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ display: 'flex', gap: '4px' }}>
                {[...Array(testimonial.rating)].map((_, idx) => (
                  <Star key={idx} size={16} fill="var(--color-accent)" color="var(--color-accent)" />
                ))}
              </div>
              
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '16px',
                lineHeight: 1.6,
                color: 'var(--color-text-primary)',
                flex: 1,
              }}>
                "{testimonial.content}"
              </p>

              <div>
                <h4 style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '16px',
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  marginBottom: '4px'
                }}>
                  {testimonial.name}
                </h4>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  color: 'var(--color-text-secondary)'
                }}>
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
