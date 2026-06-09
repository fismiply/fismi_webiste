import Navigation from '../sections/Navigation';
import Footer from '../sections/Footer';
import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

import { allProducts } from '../data/products';
export default function Products() {
  const { items, addToCart, toggleDrawer } = useCart();

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.stopPropagation();
    addToCart({
      id: product.name,
      name: product.name,
      price: product.price,
      image: product.image
    });
    toggleDrawer(); // open drawer on add
  };

  const filteredProducts = allProducts;

  return (
    <div>
      <Navigation onNavigate={() => { }} />
      <div style={{ paddingTop: '100px', minHeight: '80vh', background: 'var(--color-bg-primary)', padding: '120px 5vw 60px' }}>
        <h1 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '3rem', color: 'var(--color-text-primary)', textAlign: 'center' }}>
          All Products
        </h1>
        <p style={{ fontFamily: "'Inter', sans-serif", textAlign: 'center', color: 'var(--color-text-secondary)', marginTop: '16px' }}>
          Our complete collection of handcrafted Italian furniture.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '32px',
          maxWidth: '1200px',
          margin: '64px auto 0'
        }}>
          {filteredProducts.map((product, i) => (
            <div
              key={`${product.name}-${i}`}
              onClick={() => window.location.href = `/product/${encodeURIComponent(product.name)}`}
              style={{
                cursor: 'pointer',
                transition: 'box-shadow 0.3s ease',
                borderRadius: '4px',
              }}
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector('img');
                if (img) img.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.4)';
              }}
              onMouseLeave={(e) => {
                const img = e.currentTarget.querySelector('img');
                if (img) img.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Image container */}
              <div
                style={{
                  aspectRatio: '3/4',
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                />
                <button
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '50%',
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: 'var(--color-text-primary)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    transition: 'all 0.3s ease',
                    zIndex: 10
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                    e.currentTarget.style.background = 'var(--color-text-primary)';
                    e.currentTarget.style.color = 'var(--color-bg-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.background = 'var(--color-bg-primary)';
                    e.currentTarget.style.color = 'var(--color-text-primary)';
                  }}
                  onClick={(e) => handleAddToCart(e, product)}
                >
                  {items.some(item => item.id === product.name) ? (
                    <Check size={16} strokeWidth={2} style={{ animation: 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }} />
                  ) : (
                    <ShoppingCart size={16} strokeWidth={2} />
                  )}
                </button>
              </div>
              {/* Info */}
              <div style={{ paddingTop: '16px', paddingBottom: '16px', paddingLeft: '8px', paddingRight: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h4
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '15px',
                      fontWeight: 500,
                      color: 'var(--color-text-primary)',
                      flex: 1
                    }}
                  >
                    {product.name}
                  </h4>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginTop: '16px' }}>
                  <button
                    style={{
                      background: 'transparent',
                      border: '1px solid var(--color-text-primary)',
                      borderRadius: '20px',
                      padding: '6px 20px',
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '12px',
                      fontWeight: 500,
                      color: 'var(--color-text-primary)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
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
                    onClick={(e) => {
                      e.stopPropagation();
                      // We can decide later if 'Buy' navigates directly to checkout, but for now it adds to cart
                      handleAddToCart(e, product);
                    }}
                  >
                    Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
      <style>{`
        @keyframes popIn {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
