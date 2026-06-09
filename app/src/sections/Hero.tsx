export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '600px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        overflow: 'hidden',
        backgroundColor: 'var(--color-bg-primary)',
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url(/light-hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 1,
        }}
      />

      {/* Light overlay to ensure text readability */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to right, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.3) 100%)',
          zIndex: 2,
        }}
      />
      
      {/* Title block */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          textAlign: 'left',
          maxWidth: '800px',
          padding: '0 5vw',
          marginTop: '40px',
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
            display: 'block',
            marginBottom: '20px',
            animation: 'fadeInUp 1s ease forwards 0.2s',
            opacity: 0,
          }}
        >
          Transform Your Space
        </span>
        <h1
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(3rem, 6vw, 6rem)',
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--color-text-primary)',
            marginBottom: '24px',
            animation: 'fadeInUp 1s cubic-bezier(0.16, 1, 1, 1) forwards 0.4s',
            opacity: 0,
          }}
        >
          Elegant, High-Quality<br />Furniture
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(16px, 2vw, 18px)',
            fontWeight: 400,
            lineHeight: 1.6,
            color: 'var(--color-text-secondary)',
            maxWidth: '500px',
            marginBottom: '40px',
            animation: 'fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards 0.6s',
            opacity: 0,
          }}
        >
          Designed for comfort, crafted for durability. Experience the perfect blend of style and function for your home.
        </p>
        <div 
          style={{
            animation: 'fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards 0.8s',
            opacity: 0,
          }}
        >
          <a
            href="/products"
            style={{
              display: 'inline-block',
              textDecoration: 'none',
              background: 'transparent',
              color: 'var(--color-text-primary)',
              border: '2px solid var(--color-text-primary)',
              padding: '16px 40px',
              borderRadius: '100px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-text-primary)';
              e.currentTarget.style.color = 'var(--color-bg-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--color-text-primary)';
            }}
          >
            Explore Collection
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
