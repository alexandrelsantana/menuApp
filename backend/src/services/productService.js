/**
 * Product Service
 * Business logic for product operations
 */

import Product from '../models/Product.js';

class ProductService {
  /**
   * Get all products
   * @returns {Promise<Array>} Array of products
   */
  static async getAllProducts() {
    return await Product.findAll();
  }

  /**
   * Get products by category
   * @param {string} category - Product category
   * @returns {Promise<Array>} Array of products
   */
  static async getProductsByCategory(category) {
    return await Product.findByCategory(category);
  }

  /**
   * Get single product by ID
   * @param {number} id - Product ID
   * @returns {Promise<Object|null>} Product or null
   */
  static async getProductById(id) {
    return await Product.findById(id);
  }

  /**
   * Validate product availability for order
   * @param {Array} items - Order items with productId and quantity
   * @returns {Promise<Object>} Validation result
   */
  static async validateProductsForOrder(items) {
    const productIds = items.map((item) => item.productId);
    const products = await Product.findByIds(productIds);

    const errors = [];

    items.forEach((item) => {
      const product = products.find((p) => p.id === item.productId);

      if (!product) {
        errors.push(`Product with ID ${item.productId} not found`);
      } else if (!product.available) {
        errors.push(`Product "${product.name}" is not available`);
      }
    });

    return {
      valid: errors.length === 0,
      errors,
      products,
    };
  }
}

export default ProductService;
