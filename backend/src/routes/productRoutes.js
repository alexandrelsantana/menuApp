/**
 * Product Routes
 * API routes for product endpoints
 */

import express from 'express';
import ProductController from '../controllers/productController.js';
import { validateCategory, validateProductId } from '../middleware/requestValidator.js';

const router = express.Router();

// GET /api/products - Get all products
router.get('/', ProductController.getAllProducts);

// GET /api/products/:category - Get products by category
router.get('/:category', validateCategory, ProductController.getProductsByCategory);

// GET /api/products/id/:id - Get single product by ID
router.get('/id/:id', validateProductId, ProductController.getProductById);

export default router;
