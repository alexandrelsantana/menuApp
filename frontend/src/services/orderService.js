/**
 * Order Service
 * API calls related to orders
 */

import api from './api';
import { API_ENDPOINTS, ERROR_MESSAGES } from '../utils/constants';
import { validateOrderData } from '../utils/validators';

/**
 * Create a new order
 * @param {Object} orderData - The order data
 * @param {Array} orderData.items - Array of items with productId, quantity, and observations
 * @param {number} orderData.totalAmount - Total amount of the order
 * @returns {Promise<Object>} Created order object
 */
export const createOrder = async (orderData) => {
  try {
    // Validate order data
    const validation = validateOrderData(orderData);
    if (!validation.valid) {
      throw new Error(validation.errors.join(', '));
    }

    const response = await api.post(API_ENDPOINTS.ORDERS, orderData);
    return response.data || response;
  } catch (error) {
    console.error('Error creating order:', error);
    throw new Error(error.message || ERROR_MESSAGES.CREATE_ORDER_FAILED);
  }
};

/**
 * Get order by ID
 * @param {number} orderId - The order ID
 * @returns {Promise<Object>} Order object
 */
export const getOrderById = async (orderId) => {
  try {
    if (!orderId) {
      throw new Error('Order ID is required');
    }

    const response = await api.get(API_ENDPOINTS.ORDER_BY_ID(orderId));
    return response.data || response;
  } catch (error) {
    console.error(`Error fetching order ${orderId}:`, error);
    throw new Error(error.message || ERROR_MESSAGES.GENERIC_ERROR);
  }
};
