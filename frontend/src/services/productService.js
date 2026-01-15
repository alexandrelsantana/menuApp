/**
 * Product Service
 * API calls related to products
 */

import api from './api';
import { API_ENDPOINTS, ERROR_MESSAGES } from '../utils/constants';

/**
 * Fetch all products
 * @returns {Promise<Array>} Array of products
 */
export const getProducts = async () => {
  try {
    const response = await api.get(API_ENDPOINTS.PRODUCTS);
    return response.data || response;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw new Error(error.message || ERROR_MESSAGES.FETCH_PRODUCTS_FAILED);
  }
};

/**
 * Fetch products by category
 * @param {string} category - The category to filter by (cafés, bebidas, lanches)
 * @returns {Promise<Array>} Array of products in the specified category
 */
export const getProductsByCategory = async (category) => {
  try {
    if (!category) {
      throw new Error('Category is required');
    }

    const response = await api.get(API_ENDPOINTS.PRODUCTS_BY_CATEGORY(category));
    return response.data || response;
  } catch (error) {
    console.error(`Error fetching products for category ${category}:`, error);
    throw new Error(error.message || ERROR_MESSAGES.FETCH_PRODUCTS_FAILED);
  }
};

/**
 * Fetch a single product by ID
 * @param {number} productId - The product ID
 * @returns {Promise<Object>} Product object
 */
export const getProductById = async (productId) => {
  try {
    if (!productId) {
      throw new Error('Product ID is required');
    }

    const response = await api.get(`${API_ENDPOINTS.PRODUCTS}/${productId}`);
    return response.data || response;
  } catch (error) {
    console.error(`Error fetching product ${productId}:`, error);
    throw new Error(error.message || ERROR_MESSAGES.FETCH_PRODUCTS_FAILED);
  }
};
