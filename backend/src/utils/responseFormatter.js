/**
 * Response Formatter Utility
 * Standardized API response formatting
 */

/**
 * Format success response
 * @param {*} data - Response data
 * @param {string} message - Optional success message
 * @returns {Object} Formatted success response
 */
export const successResponse = (data, message = null) => {
  const response = {
    success: true,
    data,
  };

  if (message) {
    response.message = message;
  }

  return response;
};

/**
 * Format error response
 * @param {string} code - Error code
 * @param {string} message - Error message
 * @param {Array} details - Optional error details
 * @returns {Object} Formatted error response
 */
export const errorResponse = (code, message, details = null) => {
  const response = {
    success: false,
    error: {
      code,
      message,
    },
  };

  if (details) {
    response.error.details = details;
  }

  return response;
};

/**
 * Format validation error response
 * @param {Array} errors - Validation errors
 * @returns {Object} Formatted validation error response
 */
export const validationErrorResponse = (errors) => {
  return {
    success: false,
    error: {
      code: 'VALIDATION_ERROR',
      message: 'Request validation failed',
      details: errors,
    },
  };
};

export default {
  successResponse,
  errorResponse,
  validationErrorResponse,
};
