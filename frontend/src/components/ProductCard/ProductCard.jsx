/**
 * Product Card Component
 * Individual product card with image, details, and add button
 */

import { formatCurrency } from '../../utils/formatters';
import styles from './ProductCard.module.css';

const ProductCard = ({ product, onAddClick }) => {
  const handleAddClick = () => {
    onAddClick(product);
  };

  return (
    <div className={styles.card}>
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
        {!product.available && (
          <div className={styles.unavailableBadge}>Indisponível</div>
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.name}>{product.name}</h3>
        {product.description && (
          <p className={styles.description}>{product.description}</p>
        )}
        <div className={styles.footer}>
          <span className={styles.price}>{formatCurrency(product.price)}</span>
          <button
            className={styles.addButton}
            onClick={handleAddClick}
            disabled={!product.available}
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <span className={styles.addIcon}>+</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
