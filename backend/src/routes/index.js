/**
 * Main Router
 * Aggregates all API routes
 */

import express from 'express';
import productRoutes from './productRoutes.js';
import orderRoutes from './orderRoutes.js';

const router = express.Router();

// Mount route modules
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);

// API info endpoint
router.get('/', (req, res) => {
  res.json({
    name: 'MenuApp API',
    version: '1.0.0',
    endpoints: {
      products: {
        getAll: 'GET /api/products',
        getByCategory: 'GET /api/products/:category',
        getById: 'GET /api/products/id/:id',
      },
      orders: {
        create: 'POST /api/orders',
        getById: 'GET /api/orders/:id',
        getAll: 'GET /api/orders',
      },
    },
  });
});

export default router;
