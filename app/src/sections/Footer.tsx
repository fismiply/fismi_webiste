export default function Footer() {
  const footerLinks = {
    Company: ['About Us', 'Sustainability', 'Careers', 'Press'],
    Support: ['Contact Us', 'Shipping & Returns', 'FAQs', 'Warranty'],
  };

  return (
    <footer
      style={{
        background: 'var(--color-bg-secondary)',
        padding: 'var(--space-xl) 5vw var(--space-lg)',
        color: 'var(--color-text-primary)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '40px',
          }}
        >
          {/* Brand */}
          <div>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '20px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-text-primary)',
              }}
            >
              FISMI
            </span>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                color: 'var(--color-text-secondary)',
                marginTop: '12px',
                lineHeight: 1.5,
                maxWidth: '250px'
              }}
            >
              Factory Direct Designer Furniture Across India.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '14px',
                  fontWeight: 500,
                  color: 'var(--color-text-primary)',
                  marginBottom: '16px',
                }}
              >
                {heading}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {links.map((link) => (
                  <li key={link} style={{ marginBottom: '8px' }}>
                    <a
                      href="#"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '14px',
                        color: 'var(--color-text-secondary)',
                        textDecoration: 'none',
                        lineHeight: 2.2,
                        transition: 'color 0.3s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-accent)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-secondary)')}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div>
            <h4
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '14px',
                fontWeight: 500,
                color: 'var(--color-text-primary)',
                marginBottom: '16px',
              }}
            >
              Visit Us
            </h4>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.8,
            }}>
              <p style={{ marginBottom: '8px' }}>
                <strong>Fismi Furniture And Interiors</strong><br/>
                Badagara, Vatakara<br/>
                Kerala 673101
              </p>
              <p style={{ marginBottom: '8px' }}>
                <strong>Phone:</strong> 094473 39806
              </p>
              <p style={{ marginBottom: '4px' }}><strong>Hours:</strong></p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--color-text-light)', fontSize: '13px' }}>
                <li>Mon – Fri: 8:30 AM – 8:30 PM</li>
                <li>Saturday: 8:30 AM – 9:00 PM</li>
                <li>Sunday: Closed</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            marginTop: 'var(--space-xl)',
            paddingTop: 'var(--space-md)',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              color: 'var(--color-text-light)',
            }}
          >
            &copy; 2025 FISMI. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((text) => (
              <a
                key={text}
                href="#"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  color: 'var(--color-text-secondary)',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-secondary)')}
              >
                {text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
