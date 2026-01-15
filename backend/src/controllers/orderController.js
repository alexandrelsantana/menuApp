/**
 * Order Controller
 * Request handlers for order endpoints
 */

import OrderService from '../services/orderService.js';
import { successResponse, errorResponse } from '../utils/responseFormatter.js';
import { ERROR_CODES } from '../utils/errorCodes.js';

class OrderController {
  /**
   * Create a new order
   * POST /api/orders
   */
  static async createOrder(req, res, next) {
    try {
      const orderData = req.body;
      const order = await OrderService.createOrder(orderData);

      res.status(201).json(successResponse(order, 'Order created successfully'));
    } catch (error) {
      console.error('Error in createOrder:', error);

      if (error.code === 'VALIDATION_ERROR' || error.code === 'INVALID_TOTAL') {
        return res.status(error.status || 400).json(
          errorResponse(error.code, error.message, error.details)
        );
      }

      next(error);
    }
  }

  /**
   * Get order by ID
   * GET /api/orders/:id
   */
  static async getOrderById(req, res, next) {
    try {
      const orderId = req.orderId; // Set by validator middleware
      const order = await OrderService.getOrderById(orderId);

      if (!order) {
        return res.status(404).json(
          errorResponse(ERROR_CODES.ORDER_NOT_FOUND, 'Order not found')
        );
      }

      res.json(successResponse(order));
    } catch (error) {
      console.error('Error in getOrderById:', error);
      next(error);
    }
  }

  /**
   * Get all orders
   * GET /api/orders
   */
  static async getAllOrders(req, res, next) {
    try {
      const limit = parseInt(req.query.limit, 10) || 50;
      const offset = parseInt(req.query.offset, 10) || 0;

      const orders = await OrderService.getAllOrders(limit, offset);
      res.json(successResponse(orders));
    } catch (error) {
      console.error('Error in getAllOrders:', error);
      next(error);
    }
  }
}

export default OrderController;
