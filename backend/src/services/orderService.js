/**
 * Order Service
 * Business logic for order operations
 */

import Order from '../models/Order.js';
import ProductService from './productService.js';

class OrderService {
  /**
   * Create a new order
   * @param {Object} orderData - Order data
   * @returns {Promise<Object>} Created order
   */
  static async createOrder(orderData) {
    const { items, totalAmount } = orderData;

    // Validate products
    const validation = await ProductService.validateProductsForOrder(items);
    if (!validation.valid) {
      const error = new Error('Product validation failed');
      error.status = 400;
      error.code = 'VALIDATION_ERROR';
      error.details = validation.errors;
      throw error;
    }

    // Calculate and verify total
    const calculatedTotal = items.reduce((sum, item) => {
      const product = validation.products.find((p) => p.id === item.productId);
      return sum + product.price * item.quantity;
    }, 0);

    // Allow small rounding differences (0.01)
    if (Math.abs(calculatedTotal - totalAmount) > 0.01) {
      const error = new Error(
        `Total amount mismatch. Expected ${calculatedTotal.toFixed(2)}, got ${totalAmount.toFixed(2)}`
      );
      error.status = 400;
      error.code = 'INVALID_TOTAL';
      throw error;
    }

    // Create order
    try {
      const order = await Order.create({ items, totalAmount: calculatedTotal });
      return order;
    } catch (error) {
      console.error('Error creating order:', error);
      const dbError = new Error('Failed to create order');
      dbError.status = 500;
      dbError.code = 'DATABASE_ERROR';
      throw dbError;
    }
  }

  /**
   * Get order by ID
   * @param {number} id - Order ID
   * @returns {Promise<Object|null>} Order with items or null
   */
  static async getOrderById(id) {
    return await Order.findById(id);
  }

  /**
   * Get all orders
   * @param {number} limit - Limit results
   * @param {number} offset - Offset for pagination
   * @returns {Promise<Array>} Array of orders
   */
  static async getAllOrders(limit, offset) {
    return await Order.findAll(limit, offset);
  }

  /**
   * Update order status
   * @param {number} id - Order ID
   * @param {string} status - New status
   * @returns {Promise<Object|null>} Updated order or null
   */
  static async updateOrderStatus(id, status) {
    return await Order.updateStatus(id, status);
  }
}

export default OrderService;
