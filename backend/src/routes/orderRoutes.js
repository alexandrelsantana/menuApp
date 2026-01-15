/**
 * Order Routes
 * API routes for order endpoints
 */

import express from 'express';
import OrderController from '../controllers/orderController.js';
import { validateOrderCreation, validateOrderId } from '../middleware/requestValidator.js';

const router = express.Router();

// POST /api/orders - Create new order
router.post('/', validateOrderCreation, OrderController.createOrder);

// GET /api/orders/:id - Get order by ID
router.get('/:id', validateOrderId, OrderController.getOrderById);

// GET /api/orders - Get all orders
router.get('/', OrderController.getAllOrders);

export default router;
