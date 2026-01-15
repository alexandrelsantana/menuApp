/**
 * Menu Page
 * Main menu page with product listing and categories
 */

import { useProducts } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import CategoryTabs from '../../components/CategoryTabs/CategoryTabs';
import ProductList from '../../components/ProductList/ProductList';
import ObservationModal from '../../components/ObservationModal/ObservationModal';
import { SUCCESS_MESSAGES } from '../../utils/constants';
import styles from './MenuPage.module.css';

const MenuPage = () => {
  const {
    filteredProducts,
    loading,
    error,
    activeCategory,
    filterByCategory,
    refreshProducts,
  } = useProducts();

  const { addToCart } = useCart();
  const { isModalOpen, selectedProduct, openModal, closeModal, showNotification } = useUI();

  const handleProductAdd = (product) => {
    openModal(product);
  };

  const handleModalConfirm = (product, quantity, observations) => {
    const success = addToCart(product, quantity, observations);
    if (success) {
      showNotification(SUCCESS_MESSAGES.ITEM_ADDED, 'success');
      closeModal();
    } else {
      showNotification('Erro ao adicionar item ao carrinho', 'error');
    }
  };

  const handleRetry = () => {
    refreshProducts();
  };

  return (
    <div className={styles.page}>
      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={filterByCategory}
      />
      <ProductList
        products={filteredProducts}
        loading={loading}
        error={error}
        onProductAdd={handleProductAdd}
        onRetry={handleRetry}
      />
      <ObservationModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onConfirm={handleModalConfirm}
        onCancel={closeModal}
      />
    </div>
  );
};

export default MenuPage;
