import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Products from './pages/Products.tsx'
import { CartProvider } from './context/CartContext.tsx'
import CartDrawer from './components/CartDrawer.tsx'
import ProductDetails from './pages/ProductDetails.tsx'

const path = window.location.pathname;

let component;
if (path === '/products') {
  component = <Products />;
} else if (path.startsWith('/product/')) {
  const productName = decodeURIComponent(path.split('/product/')[1]);
  component = <ProductDetails productName={productName} />;
} else {
  component = <App />;
}

createRoot(document.getElementById('root')!).render(
  <CartProvider>
    {component}
    <CartDrawer />
  </CartProvider>
)
