/**
 * Cart Item Component
 * Individual cart item with quantity controls and remove button
 */

import { formatCurrency } from '../../utils/formatters';
import { UI_CONSTANTS } from '../../utils/constants';
import styles from './CartItem.module.css';

const CartItem = ({ item, onQuantityChange, onRemove }) => {
  const { product, quantity, observations } = item;
  const subtotal = product.price * quantity;

  const handleIncrease = () => {
    if (quantity < UI_CONSTANTS.MAX_QUANTITY) {
      onQuantityChange(product.id, quantity + 1);
    }
  };

  const handleDecrease = () => {
    if (quantity > UI_CONSTANTS.MIN_QUANTITY) {
      onQuantityChange(product.id, quantity - 1);
    }
  };

  const handleRemove = () => {
    onRemove(product.id);
  };

  return (
    <div className={styles.item}>
      <div className={styles.imageContainer}>
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder}>
            <span className={styles.placeholderIcon}>🍽️</span>
          </div>
        )}
      </div>

      <div className={styles.details}>
        <h4 className={styles.name}>{product.name}</h4>
        <p className={styles.price}>{formatCurrency(product.price)}</p>
        {observations && (
          <p className={styles.observations}>
            <strong>Obs:</strong> {observations}
          </p>
        )}
      </div>

      <div className={styles.controls}>
        <div className={styles.quantityControls}>
          <button
            className={styles.quantityButton}
            onClick={handleDecrease}
            disabled={quantity <= UI_CONSTANTS.MIN_QUANTITY}
            aria-label="Diminuir quantidade"
          >
            −
          </button>
          <span className={styles.quantity}>{quantity}</span>
          <button
            className={styles.quantityButton}
            onClick={handleIncrease}
            disabled={quantity >= UI_CONSTANTS.MAX_QUANTITY}
            aria-label="Aumentar quantidade"
          >
            +
          </button>
        </div>

        <div className={styles.subtotal}>{formatCurrency(subtotal)}</div>

        <button
          className={styles.removeButton}
          onClick={handleRemove}
          aria-label="Remover item"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default CartItem;
