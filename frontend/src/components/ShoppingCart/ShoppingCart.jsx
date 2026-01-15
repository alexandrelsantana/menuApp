/**
 * Shopping Cart Component
 * Shopping cart display with items, totals, and checkout button
 */

import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../CartItem/CartItem';
import { formatCurrency } from '../../utils/formatters';
import styles from './ShoppingCart.module.css';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const { cartItems, total, updateQuantity, removeFromCart } = useCart();

  const handleCheckout = () => {
    navigate('/cart');
  };

  const handleContinueShopping = () => {
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <div className={styles.emptyIcon}>🛒</div>
        <h2 className={styles.emptyTitle}>Seu carrinho está vazio</h2>
        <p className={styles.emptyMessage}>
          Adicione produtos para começar seu pedido
        </p>
        <button className={styles.continueButton} onClick={handleContinueShopping}>
          Ver Cardápio
        </button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Seu Carrinho</h2>
        <span className={styles.itemCount}>
          {cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'}
        </span>
      </div>

      <div className={styles.items}>
        {cartItems.map((item) => (
          <CartItem
            key={item.productId}
            item={item}
            onQuantityChange={updateQuantity}
            onRemove={removeFromCart}
          />
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Total:</span>
          <span className={styles.totalValue}>{formatCurrency(total)}</span>
        </div>
        <button className={styles.checkoutButton} onClick={handleCheckout}>
          Finalizar Pedido
        </button>
        <button className={styles.continueShoppingButton} onClick={handleContinueShopping}>
          Continuar Comprando
        </button>
      </div>
    </div>
  );
};

export default ShoppingCart;
