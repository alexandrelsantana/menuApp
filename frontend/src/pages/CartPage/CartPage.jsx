/**
 * Cart Page
 * Shopping cart page with checkout functionality
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import CartItem from '../../components/CartItem/CartItem';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { formatCurrency } from '../../utils/formatters';
import { createOrder } from '../../services/orderService';
import { ERROR_MESSAGES } from '../../utils/constants';
import styles from './CartPage.module.css';

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, total, updateQuantity, removeFromCart, clearCart, getCartForOrder } = useCart();
  const { showNotification } = useUI();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      showNotification(ERROR_MESSAGES.EMPTY_CART, 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderData = getCartForOrder();
      const result = await createOrder(orderData);

      // Clear cart and navigate to success page
      clearCart();
      navigate('/order-success', { state: { order: result } });
    } catch (error) {
      console.error('Checkout error:', error);
      showNotification(
        error.message || ERROR_MESSAGES.CREATE_ORDER_FAILED,
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContinueShopping = () => {
    navigate('/');
  };

  if (isSubmitting) {
    return (
      <div className={styles.loadingContainer}>
        <LoadingSpinner message="Finalizando seu pedido..." />
      </div>
    );
  }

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
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Seu Carrinho</h1>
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
          <button
            className={styles.checkoutButton}
            onClick={handleCheckout}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Processando...' : 'Finalizar Pedido'}
          </button>
          <button
            className={styles.continueShoppingButton}
            onClick={handleContinueShopping}
            disabled={isSubmitting}
          >
            Continuar Comprando
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
