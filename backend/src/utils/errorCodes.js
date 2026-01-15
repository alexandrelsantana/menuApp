/**
 * Error Code Constants
 * Centralized error codes for the application
 */

export const ERROR_CODES = {
  // Validation errors
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  INVALID_REQUEST: 'INVALID_REQUEST',
  INVALID_PRODUCT_ID: 'INVALID_PRODUCT_ID',
  INVALID_QUANTITY: 'INVALID_QUANTITY',
  INVALID_CATEGORY: 'INVALID_CATEGORY',
  EMPTY_CART: 'EMPTY_CART',

  // Not found errors
  NOT_FOUND: 'NOT_FOUND',
  PRODUCT_NOT_FOUND: 'PRODUCT_NOT_FOUND',
  ORDER_NOT_FOUND: 'ORDER_NOT_FOUND',

  // Database errors
  DATABASE_ERROR: 'DATABASE_ERROR',
  TRANSACTION_FAILED: 'TRANSACTION_FAILED',

  // Server errors
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
};

export const ERROR_MESSAGES = {
  [ERROR_CODES.VALIDATION_ERROR]: 'Request validation failed',
  [ERROR_CODES.INVALID_REQUEST]: 'Invalid request data',
  [ERROR_CODES.INVALID_PRODUCT_ID]: 'Invalid product ID',
  [ERROR_CODES.INVALID_QUANTITY]: 'Invalid quantity',
  [ERROR_CODES.INVALID_CATEGORY]: 'Invalid category',
  [ERROR_CODES.EMPTY_CART]: 'Cart is empty',
  [ERROR_CODES.NOT_FOUND]: 'Resource not found',
  [ERROR_CODES.PRODUCT_NOT_FOUND]: 'Product not found',
  [ERROR_CODES.ORDER_NOT_FOUND]: 'Order not found',
  [ERROR_CODES.DATABASE_ERROR]: 'Database error occurred',
  [ERROR_CODES.TRANSACTION_FAILED]: 'Transaction failed',
  [ERROR_CODES.INTERNAL_ERROR]: 'Internal server error',
  [ERROR_CODES.SERVICE_UNAVAILABLE]: 'Service temporarily unavailable',
};

export default ERROR_CODES;
