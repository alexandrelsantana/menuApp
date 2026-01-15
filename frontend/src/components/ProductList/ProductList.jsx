/**
 * Product List Component
 * Displays list of products, optionally filtered by category
 */

import ProductCard from '../ProductCard/ProductCard';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import styles from './ProductList.module.css';

const ProductList = ({ products, loading, error, onProductAdd, onRetry }) => {
  if (loading) {
    return <LoadingSpinner message="Carregando produtos..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (!products || products.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyIcon}>🍽️</p>
        <p className={styles.emptyMessage}>
          Nenhum produto disponível no momento.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddClick={onProductAdd}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
