/**
 * Category Tabs Component
 * Navigation tabs for product categories
 */

import { CATEGORY_LIST } from '../../utils/constants';
import styles from './CategoryTabs.module.css';

const CategoryTabs = ({ activeCategory, onCategoryChange }) => {
  const handleCategoryClick = (categoryId) => {
    onCategoryChange(categoryId);
  };

  const handleAllClick = () => {
    onCategoryChange(null);
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${!activeCategory ? styles.active : ''}`}
          onClick={handleAllClick}
        >
          Todos
        </button>
        {CATEGORY_LIST.map((category) => (
          <button
            key={category.id}
            className={`${styles.tab} ${
              activeCategory === category.id ? styles.active : ''
            }`}
            onClick={() => handleCategoryClick(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryTabs;
