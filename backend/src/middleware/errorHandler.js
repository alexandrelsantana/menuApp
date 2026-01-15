/**
 * Error Handler Middleware
 * Global error handling for Express
 */

import { errorResponse } from '../utils/responseFormatter.js';
import { ERROR_CODES } from '../utils/errorCodes.js';

const errorHandler = (err, req, res, next) => {
  console.error('Error occurred:', err);

  // Default error status and response
  let status = err.status || 500;
  let code = err.code || ERROR_CODES.INTERNAL_ERROR;
  let message = err.message || 'Internal server error';

  // Handle specific error types
  if (err.name === 'ValidationError') {
    status = 400;
    code = ERROR_CODES.VALIDATION_ERROR;
  } else if (err.name === 'DatabaseError') {
    status = 500;
    code = ERROR_CODES.DATABASE_ERROR;
  }

  // Don't expose internal errors in production
  if (status === 500 && process.env.NODE_ENV === 'production') {
    message = 'Internal server error';
  }

  res.status(status).json(errorResponse(code, message, err.details));
};

export default errorHandler;
