import { useState, useEffect } from 'react';
import Navigation from '../sections/Navigation';
import Footer from '../sections/Footer';
import { ShoppingCart, Check, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { allProducts, type Product } from '../data/products';

interface ProductDetailsProps {
  productName: string;
}

export default function ProductDetails({ productName }: ProductDetailsProps) {
  const { items, addToCart, toggleDrawer, updateQuantity, removeFromCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [localQty, setLocalQty] = useState(1);

  useEffect(() => {
    const found = allProducts.find(p => p.name === productName);
    setProduct(found || null);
  }, [productName]);

  if (!product) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg-primary)' }}>
        <Navigation onNavigate={() => {}} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <h1 style={{ color: 'var(--color-text-primary)' }}>Product not found</h1>
        </div>
        <Footer />
      </div>
    );
  }

  const cartItem = items.find(item => item.id === product.name);
  const displayQty = cartItem ? cartItem.quantity : localQty;

  const handleDecrement = () => {
    if (cartItem) {
      if (cartItem.quantity > 1) {
        updateQuantity(product.name, cartItem.quantity - 1);
      } else {
        removeFromCart(product.name);
      }
    } else {
      setLocalQty(prev => Math.max(1, prev - 1));
    }
  };

  const handleIncrement = () => {
    if (cartItem) {
      updateQuantity(product.name, cartItem.quantity + 1);
    } else {
      setLocalQty(prev => prev + 1);
    }
  };

  const handleBuy = () => {
    if (!cartItem) {
      // Add to cart
      addToCart({
        id: product.name,
        name: product.name,
        price: product.price,
        image: product.image
      });
      // If localQty > 1, we must update it after a tiny delay to ensure state updated
      if (localQty > 1) {
        setTimeout(() => {
          updateQuantity(product.name, localQty);
        }, 50);
      }
    }
    toggleDrawer();
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg-primary)' }}>
      <Navigation onNavigate={() => {}} />
      
      <main style={{ flex: 1, paddingTop: '120px', paddingBottom: '60px', paddingLeft: '5vw', paddingRight: '5vw' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Back Button */}
          <button 
            onClick={() => window.history.back()}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              marginBottom: '40px',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px' }}>
            
            {/* Image Gallery */}
            <div style={{ width: '100%' }}>
              <div style={{ 
                aspectRatio: '3/4', 
                borderRadius: '8px', 
                overflow: 'hidden', 
                background: 'rgba(255, 255, 255, 0.05)',
                boxShadow: '0 10px 30px var(--color-shadow)',
                position: 'relative'
              }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!cartItem) {
                      addToCart({
                        id: product.name,
                        name: product.name,
                        price: product.price,
                        image: product.image
                      });
                      if (localQty > 1) {
                        setTimeout(() => {
                          updateQuantity(product.name, localQty);
                        }, 50);
                      }
                    } else {
                      removeFromCart(product.name);
                    }
                  }}
                  style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    background: cartItem ? 'var(--color-text-primary)' : 'var(--color-bg-primary)',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    zIndex: 10,
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {cartItem ? (
                    <Check size={18} color="var(--color-bg-primary)" />
                  ) : (
                    <ShoppingCart size={18} color="var(--color-text-primary)" />
                  )}
                </button>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
            </div>

            {/* Product Info */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

              <h1 style={{ 
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: 'var(--color-text-primary)',
                marginBottom: '24px',
                lineHeight: 1.1
              }}>
                {product.name}
              </h1>
              
              <p style={{ 
                fontFamily: "'Inter', sans-serif",
                fontSize: '16px',
                color: 'var(--color-text-secondary)',
                lineHeight: 1.6,
                marginBottom: '40px'
              }}>
                {product.description || "Premium quality and excellent craftsmanship define this piece, designed to elevate your living space with enduring style."}
              </p>

              {/* Action */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <button
                  onClick={handleBuy}
                  style={{
                    background: 'transparent',
                    color: 'var(--color-text-primary)',
                    border: `1px solid var(--color-text-primary)`,
                    padding: '12px 32px',
                    borderRadius: '30px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '14px',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease',
                    width: 'fit-content'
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
                  Buy
                </button>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid var(--color-border)',
                  borderRadius: '30px',
                  padding: '4px 8px'
                }}>
                  <button
                    onClick={handleDecrement}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--color-text-primary)',
                      cursor: 'pointer',
                      width: '32px',
                      height: '32px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px'
                    }}
                  >
                    −
                  </button>
                  <span style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    fontWeight: 500,
                    color: 'var(--color-text-primary)',
                    minWidth: '24px',
                    textAlign: 'center'
                  }}>
                    {displayQty}
                  </span>
                  <button
                    onClick={handleIncrement}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--color-text-primary)',
                      cursor: 'pointer',
                      width: '32px',
                      height: '32px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px'
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
