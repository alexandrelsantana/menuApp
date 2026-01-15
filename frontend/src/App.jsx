/**
 * App Component
 * Root React component with routing setup and global providers
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { UIProvider } from './context/UIContext';
import Header from './components/Header/Header';
import MenuPage from './pages/MenuPage/MenuPage';
import CartPage from './pages/CartPage/CartPage';
import OrderSuccessPage from './pages/OrderSuccessPage/OrderSuccessPage';
import './App.css';

function App() {
  return (
    <Router>
      <UIProvider>
        <ProductProvider>
          <CartProvider>
            <div className="app">
              <Header />
              <main className="main-content">
                <Routes>
                  <Route path="/" element={<MenuPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/order-success" element={<OrderSuccessPage />} />
                </Routes>
              </main>
            </div>
          </CartProvider>
        </ProductProvider>
      </UIProvider>
    </Router>
  );
}

export default App;
