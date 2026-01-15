/**
 * Request Validator Middleware
 * Validates incoming request data
 */

import { validationErrorResponse } from '../utils/responseFormatter.js';
import { VALID_CATEGORIES } from '../config/constants.js';

/**
 * Validate order creation request
 */
export const validateOrderCreation = (req, res, next) => {
  const { items, totalAmount } = req.body;
  const errors = [];

  // Validate items array
  if (!items || !Array.isArray(items) || items.length === 0) {
    errors.push('Items array is required and must not be empty');
  } else {
    // Validate each item
    items.forEach((item, index) => {
      if (!item.productId || typeof item.productId !== 'number') {
        errors.push(`Item ${index + 1}: Invalid product ID`);
      }
      if (!item.quantity || typeof item.quantity !== 'number' || item.quantity < 1) {
        errors.push(`Item ${index + 1}: Invalid quantity`);
      }
    });
  }

  // Validate total amount
  if (totalAmount === undefined || totalAmount === null || typeof totalAmount !== 'number' || totalAmount <= 0) {
    errors.push('Valid total amount is required');
  }

  if (errors.length > 0) {
    return res.status(400).json(validationErrorResponse(errors));
  }

  next();
};

/**
 * Validate category parameter
 */
export const validateCategory = (req, res, next) => {
  const { category } = req.params;

  if (!category || !VALID_CATEGORIES.includes(category)) {
    return res.status(400).json(
      validationErrorResponse([
        `Invalid category. Must be one of: ${VALID_CATEGORIES.join(', ')}`,
      ])
    );
  }

  next();
};

/**
 * Validate product ID parameter
 */
export const validateProductId = (req, res, next) => {
  const { id } = req.params;
  const productId = parseInt(id, 10);

  if (isNaN(productId) || productId < 1) {
    return res.status(400).json(
      validationErrorResponse(['Invalid product ID'])
    );
  }

  req.productId = productId;
  next();
};

/**
 * Validate order ID parameter
 */
export const validateOrderId = (req, res, next) => {
  const { id } = req.params;
  const orderId = parseInt(id, 10);

  if (isNaN(orderId) || orderId < 1) {
    return res.status(400).json(
      validationErrorResponse(['Invalid order ID'])
    );
  }

  req.orderId = orderId;
  next();
};

export default {
  validateOrderCreation,
  validateCategory,
  validateProductId,
  validateOrderId,
};
