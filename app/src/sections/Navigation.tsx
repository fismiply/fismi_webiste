import { useState, useEffect } from 'react';
import { ShoppingCart, Search, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { allProducts } from '../data/products';

interface NavigationProps {
  onNavigate: (id: string) => void;
}

export default function Navigation({ onNavigate }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { toggleDrawer, items, addToCart } = useCart();
  
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut listener for Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll when search modal is open
  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [searchOpen]);

  const filteredProducts = allProducts.filter(product => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return false;
    return (
      product.name.toLowerCase().includes(q) ||
      (product.description && product.description.toLowerCase().includes(q))
    );
  });

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'New Arrivals', id: 'new-arrivals' },
    { label: 'Transformations', id: 'featured' },
    { label: 'About Us', id: 'brand-statement' },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'hero') {
      window.location.href = '/';
      return;
    }
    
    if (window.location.pathname !== '/') {
      window.location.href = `/#${id}`;
    } else {
      onNavigate(id);
    }
    setMobileOpen(false);
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'all 0.3s ease',
          backgroundColor: scrolled ? 'var(--color-bg-primary)' : 'transparent',
          boxShadow: scrolled ? '0 2px 10px var(--color-shadow)' : 'none',
        }}
      >
        {/* Top utility bar */}
        {!scrolled && (
          <div
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              color: 'var(--color-text-primary)',
              borderBottom: '1px solid var(--color-border)',
              padding: '8px 5vw',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '12px',
              fontFamily: "'Inter', sans-serif",
              letterSpacing: '0.05em',
            }}
          >
            <div>
              Factory Direct Designer Furniture Across India.
            </div>
          </div>
        )}

        {/* Main Navigation */}
        <nav
          style={{
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            padding: '0 5vw',
            backgroundColor: scrolled ? 'var(--color-bg-primary)' : 'rgba(255, 255, 255, 0.95)',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <div
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            {/* Mobile Hamburger Menu Icon aligned on left side */}
            <div className="mobile-hamburger-container">
              <button
                onClick={() => setMobileOpen(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                aria-label="Open Menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-primary)" strokeWidth="1.5" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>

            {/* Left side: Logo */}
            <div className="nav-left" style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
              <a
                onClick={() => handleNavClick('hero')}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '24px',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-primary)',
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
              >
                FISMI
              </a>
            </div>

            {/* Center: Desktop links */}
            <div className="nav-center" style={{ flex: 2, display: 'flex', justifyContent: 'center' }}>
              <div className="desktop-only" style={{ gap: '32px' }}>
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    style={{
                      cursor: 'pointer',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      fontWeight: 500,
                      color: 'var(--color-text-primary)',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right side: Desktop actions / Mobile hamburger */}
            <div className="nav-right" style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
              <div className="desktop-only" style={{ gap: '24px', alignItems: 'center' }}>
                <button
                  onClick={() => setSearchOpen(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-text-primary)',
                    transition: 'transform 0.2s ease',
                  }}
                  aria-label="Search"
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <Search size={20} strokeWidth={1.5} />
                </button>
                <button
                  onClick={toggleDrawer}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-text-primary)',
                    position: 'relative'
                  }}
                  aria-label="Cart"
                >
                  <ShoppingCart size={20} strokeWidth={1.5} />
                  {totalItems > 0 && (
                    <span style={{
                      position: 'absolute',
                      top: '-6px',
                      right: '-8px',
                      background: 'var(--color-text-primary)',
                      color: 'var(--color-bg-primary)',
                      fontSize: '10px',
                      fontWeight: 600,
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {totalItems}
                    </span>
                  )}
                </button>
              </div>
              
              <div className="mobile-only" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <button
                  onClick={() => setSearchOpen(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-text-primary)',
                    padding: '4px',
                  }}
                  aria-label="Search"
                >
                  <Search size={22} strokeWidth={1.5} />
                </button>
                <button
                  onClick={toggleDrawer}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-text-primary)',
                    padding: '4px',
                    position: 'relative'
                  }}
                  aria-label="Cart"
                >
                  <ShoppingCart size={22} strokeWidth={1.5} />
                  {totalItems > 0 && (
                    <span style={{
                      position: 'absolute',
                      top: '0px',
                      right: '0px',
                      background: 'var(--color-text-primary)',
                      color: 'var(--color-bg-primary)',
                      fontSize: '10px',
                      fontWeight: 600,
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {totalItems}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="mobile-only-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'var(--color-bg-primary)',
            zIndex: 200,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '32px',
          }}
        >
          <button
            onClick={() => setMobileOpen(false)}
            style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '24px',
              color: 'var(--color-text-primary)',
              padding: '8px',
            }}
          >
            &#x2715;
          </button>
          {navLinks.map((link) => (
            <a
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '24px',
                fontWeight: 400,
                color: 'var(--color-text-primary)',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        .desktop-only { display: none !important; }
        .mobile-only { display: flex !important; }
        .mobile-hamburger-container { display: none !important; }
        @media (max-width: 767px) {
          .nav-left {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            flex: unset !important;
          }
          .mobile-hamburger-container {
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            display: flex !important;
          }
          .nav-right {
            position: absolute;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            flex: unset !important;
          }
        }
        @media (min-width: 768px) {
          .desktop-only { display: flex !important; }
          .mobile-only { display: none !important; }
          .mobile-only-overlay { display: none !important; }
        }
      `}</style>

      {/* Premium Glassmorphic Search Overlay */}
      {searchOpen && (
        <div
          className="search-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'var(--color-overlay)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            paddingTop: '12vh',
            animation: 'fadeIn 0.25s ease-out',
            color: 'var(--color-text-primary)'
          }}
          onClick={() => setSearchOpen(false)}
        >
          <div
            style={{
              width: '90%',
              maxWidth: '700px',
              backgroundColor: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              maxHeight: '75vh',
              animation: 'slideDown 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Area */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              borderBottom: '1px solid var(--color-border)',
              paddingBottom: '16px',
              marginBottom: '20px',
              position: 'relative'
            }}>
              <Search size={22} color="var(--color-accent)" style={{ minWidth: '22px' }} />
              <input
                type="text"
                autoFocus
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '18px',
                  fontFamily: "'Inter', sans-serif",
                  color: 'var(--color-text-primary)',
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-text-light)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px',
                    marginRight: '8px',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-light)'}
                >
                  <X size={16} />
                </button>
              )}
              <span style={{
                fontSize: '10px',
                color: 'var(--color-text-secondary)',
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border)',
                padding: '2px 6px',
                borderRadius: '4px',
                fontFamily: "'Inter', sans-serif",
                marginRight: '12px',
                pointerEvents: 'none',
                userSelect: 'none'
              }}>
                ESC
              </span>
              <button
                onClick={() => setSearchOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-text-light)',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-light)'}
              >
                <X size={22} />
              </button>
            </div>

            {/* Scrollable Content Area */}
            <div
              className="custom-scrollbar"
              style={{
                flex: 1,
                overflowY: 'auto',
                paddingRight: '6px',
              }}
            >
              {searchQuery.trim() === '' ? (
                <div>
                  {/* Suggested Searches */}
                  <h5 style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--color-accent)',
                    marginBottom: '12px'
                  }}>
                    Suggested Searches
                  </h5>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '28px'
                  }}>
                    {['Lounge', 'Chair', 'Table', 'Sofa', 'Lamp', 'Decor', 'Vase'].map((term) => (
                      <button
                        key={term}
                        onClick={() => setSearchQuery(term)}
                        style={{
                          background: 'var(--color-bg-secondary)',
                          color: 'var(--color-text-secondary)',
                          border: '1px solid var(--color-border)',
                          borderRadius: '20px',
                          padding: '6px 14px',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '13px',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--color-accent)';
                          e.currentTarget.style.borderColor = 'var(--color-accent)';
                          e.currentTarget.style.color = '#FFFFFF';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--color-bg-secondary)';
                          e.currentTarget.style.borderColor = 'var(--color-border)';
                          e.currentTarget.style.color = 'var(--color-text-secondary)';
                        }}
                      >
                        {term}
                      </button>
                    ))}
                  </div>

                  {/* Featured / Popular Products */}
                  <h5 style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '16px'
                  }}>
                    Popular Products
                  </h5>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {allProducts.slice(0, 4).map((product) => {
                      const inCart = items.some(item => item.id === product.name);
                      return (
                        <div
                          key={product.name}
                          onClick={() => {
                            window.location.href = `/product/${encodeURIComponent(product.name)}`;
                            setSearchOpen(false);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px',
                            padding: '8px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            border: '1px solid transparent',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--color-bg-secondary)';
                            e.currentTarget.style.borderColor = 'var(--color-border)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.borderColor = 'transparent';
                          }}
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            style={{
                              width: '48px',
                              height: '48px',
                              objectFit: 'cover',
                              borderRadius: '4px',
                              backgroundColor: 'var(--color-bg-secondary)'
                            }}
                          />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)' }}>{product.name}</div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart({
                                id: product.name,
                                name: product.name,
                                price: product.price,
                                image: product.image
                              });
                              toggleDrawer();
                              setSearchOpen(false);
                            }}
                            style={{
                              background: inCart ? 'var(--color-text-primary)' : 'transparent',
                              color: inCart ? 'var(--color-bg-primary)' : 'var(--color-text-primary)',
                              border: `1px solid ${inCart ? 'var(--color-text-primary)' : 'var(--color-border)'}`,
                              borderRadius: '20px',
                              padding: '6px 12px',
                              fontSize: '11px',
                              fontWeight: 600,
                              fontFamily: "'DM Sans', sans-serif",
                              textTransform: 'uppercase',
                              letterSpacing: '0.05em',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                              if (!inCart) {
                                e.currentTarget.style.borderColor = 'var(--color-text-primary)';
                                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.05)';
                              }
                            }}
                            onMouseLeave={(e) => {
                              if (!inCart) {
                                e.currentTarget.style.borderColor = 'var(--color-border)';
                                e.currentTarget.style.background = 'transparent';
                              }
                            }}
                          >
                            {inCart ? 'In Cart' : 'Buy'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Search Results */
                <div>
                  {filteredProducts.length === 0 ? (
                    <div style={{
                      textAlign: 'center',
                      padding: '40px 20px',
                      color: 'var(--color-text-secondary)',
                      fontFamily: "'Inter', sans-serif"
                    }}>
                      <div style={{ fontSize: '16px', marginBottom: '8px', color: 'var(--color-text-primary)' }}>No results found for "{searchQuery}"</div>
                      <div style={{ fontSize: '13px' }}>Check the spelling or try searching for another term.</div>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {filteredProducts.map((product) => {
                        const inCart = items.some(item => item.id === product.name);
                        return (
                           <div
                            key={product.name}
                            onClick={() => {
                              window.location.href = `/product/${encodeURIComponent(product.name)}`;
                              setSearchOpen(false);
                            }}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '16px',
                              padding: '10px',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              backgroundColor: 'var(--color-bg-secondary)',
                              border: '1px solid var(--color-border)',
                              transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = 'var(--color-bg-primary)';
                              e.currentTarget.style.borderColor = 'var(--color-accent)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = 'var(--color-bg-secondary)';
                              e.currentTarget.style.borderColor = 'var(--color-border)';
                            }}
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              style={{
                                width: '56px',
                                height: '56px',
                                objectFit: 'cover',
                                borderRadius: '4px',
                                backgroundColor: 'var(--color-bg-secondary)'
                              }}
                            />
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '15px', fontWeight: 500, color: 'var(--color-text-primary)' }}>{product.name}</div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  addToCart({
                                    id: product.name,
                                    name: product.name,
                                    price: product.price,
                                    image: product.image
                                  });
                                  toggleDrawer();
                                  setSearchOpen(false);
                                }}
                                style={{
                                  background: inCart ? 'var(--color-text-primary)' : 'transparent',
                                  color: inCart ? 'var(--color-bg-primary)' : 'var(--color-text-primary)',
                                  border: `1px solid ${inCart ? 'var(--color-text-primary)' : 'var(--color-border)'}`,
                                  borderRadius: '20px',
                                  padding: '6px 12px',
                                  fontSize: '11px',
                                  fontWeight: 600,
                                  fontFamily: "'DM Sans', sans-serif",
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.05em',
                                  cursor: 'pointer',
                                  transition: 'all 0.2s ease',
                                }}
                                onMouseEnter={(e) => {
                                  if (!inCart) {
                                    e.currentTarget.style.borderColor = 'var(--color-text-primary)';
                                    e.currentTarget.style.background = 'rgba(0, 0, 0, 0.05)';
                                  }
                                }}
                                onMouseLeave={(e) => {
                                  if (!inCart) {
                                    e.currentTarget.style.borderColor = 'var(--color-border)';
                                    e.currentTarget.style.background = 'transparent';
                                  }
                                }}
                              >
                                {inCart ? 'In Cart' : 'Buy'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideDown {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .search-input::placeholder {
          color: var(--color-text-light);
          opacity: 0.8;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: var(--color-bg-secondary);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--color-border);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: var(--color-text-light);
        }
      `}</style>
    </>
  );
}
