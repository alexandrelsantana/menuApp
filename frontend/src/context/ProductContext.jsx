/**
 * Product Context
 * Global state management for products
 */

import { createContext, useContext, useState, useEffect } from 'react';
import { getProducts, getProductsByCategory } from '../services/productService';
import { CATEGORIES } from '../utils/constants';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  // Fetch all products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter products when category changes
  useEffect(() => {
    if (activeCategory) {
      const filtered = products.filter(
        (product) => product.category === activeCategory
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [activeCategory, products]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProducts();
      setProducts(data);
      setFilteredProducts(data);
    } catch (err) {
      setError(err.message);
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductsByCategory = async (category) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProductsByCategory(category);
      setFilteredProducts(data);
      setActiveCategory(category);
    } catch (err) {
      setError(err.message);
      console.error(`Failed to fetch products for category ${category}:`, err);
    } finally {
      setLoading(false);
    }
  };

  const filterByCategory = (category) => {
    if (category === activeCategory) {
      // Toggle off - show all products
      setActiveCategory(null);
      setFilteredProducts(products);
    } else {
      setActiveCategory(category);
    }
  };

  const getProductById = (productId) => {
    return products.find((product) => product.id === productId);
  };

  const getProductsByCategory = (category) => {
    return products.filter((product) => product.category === category);
  };

  const refreshProducts = () => {
    fetchProducts();
  };

  const value = {
    products,
    filteredProducts,
    loading,
    error,
    activeCategory,
    fetchProducts,
    fetchProductsByCategory,
    filterByCategory,
    getProductById,
    getProductsByCategory,
    refreshProducts,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export default ProductContext;
