/**
 * Header Component
 * Application header with branding and cart icon
 */

import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Header.module.css';

const Header = () => {
  const navigate = useNavigate();
  const { itemCount } = useCart();

  const handleCartClick = () => {
    navigate('/cart');
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo} onClick={handleLogoClick}>
          <span className={styles.logoIcon}>🍽️</span>
          <span className={styles.logoText}>MenuApp</span>
        </div>

        <button
          className={styles.cartButton}
          onClick={handleCartClick}
          aria-label="Carrinho de compras"
        >
          <span className={styles.cartIcon}>🛒</span>
          {itemCount > 0 && (
            <span className={styles.cartBadge}>{itemCount}</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
