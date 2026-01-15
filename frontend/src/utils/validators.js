/**
 * Validation Utility Functions
 * Functions for validating user inputs and data
 */

import { UI_CONSTANTS } from './constants';

/**
 * Validate quantity value
 * @param {number} quantity - The quantity to validate
 * @returns {boolean} True if valid
 */
export const isValidQuantity = (quantity) => {
  return (
    typeof quantity === 'number' &&
    !isNaN(quantity) &&
    quantity >= UI_CONSTANTS.MIN_QUANTITY &&
    quantity <= UI_CONSTANTS.MAX_QUANTITY
  );
};

/**
 * Validate observation text
 * @param {string} observation - The observation text to validate
 * @returns {boolean} True if valid
 */
export const isValidObservation = (observation) => {
  if (!observation) return true; // Empty observations are valid
  return (
    typeof observation === 'string' &&
    observation.length <= UI_CONSTANTS.MAX_OBSERVATION_LENGTH
  );
};

/**
 * Validate price value
 * @param {number} price - The price to validate
 * @returns {boolean} True if valid
 */
export const isValidPrice = (price) => {
  return typeof price === 'number' && !isNaN(price) && price >= 0;
};

/**
 * Validate product ID
 * @param {number} productId - The product ID to validate
 * @returns {boolean} True if valid
 */
export const isValidProductId = (productId) => {
  return (
    typeof productId === 'number' &&
    !isNaN(productId) &&
    productId > 0 &&
    Number.isInteger(productId)
  );
};

/**
 * Validate cart item structure
 * @param {object} item - The cart item to validate
 * @returns {boolean} True if valid
 */
export const isValidCartItem = (item) => {
  if (!item || typeof item !== 'object') return false;

  return (
    isValidProductId(item.productId) &&
    isValidQuantity(item.quantity) &&
    isValidObservation(item.observations) &&
    item.product &&
    typeof item.product === 'object'
  );
};

/**
 * Validate email format
 * @param {string} email - The email to validate
 * @returns {boolean} True if valid
 */
export const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') return false;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Sanitize text input (remove potentially harmful characters)
 * @param {string} text - The text to sanitize
 * @returns {string} Sanitized text
 */
export const sanitizeText = (text) => {
  if (!text || typeof text !== 'string') return '';

  // Remove HTML tags and trim
  return text.replace(/<[^>]*>/g, '').trim();
};

/**
 * Validate order data before submission
 * @param {object} orderData - The order data to validate
 * @returns {object} { valid: boolean, errors: array }
 */
export const validateOrderData = (orderData) => {
  const errors = [];

  if (!orderData || typeof orderData !== 'object') {
    errors.push('Dados do pedido inválidos');
    return { valid: false, errors };
  }

  if (!Array.isArray(orderData.items) || orderData.items.length === 0) {
    errors.push('O carrinho está vazio');
  }

  if (!isValidPrice(orderData.totalAmount) || orderData.totalAmount <= 0) {
    errors.push('Valor total inválido');
  }

  // Validate each item
  if (Array.isArray(orderData.items)) {
    orderData.items.forEach((item, index) => {
      if (!isValidProductId(item.productId)) {
        errors.push(`Item ${index + 1}: ID do produto inválido`);
      }
      if (!isValidQuantity(item.quantity)) {
        errors.push(`Item ${index + 1}: Quantidade inválida`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
