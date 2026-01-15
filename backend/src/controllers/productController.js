/**
 * Product Controller
 * Request handlers for product endpoints
 */

import ProductService from '../services/productService.js';
import { successResponse, errorResponse } from '../utils/responseFormatter.js';
import { ERROR_CODES } from '../utils/errorCodes.js';

class ProductController {
  /**
   * Get all products
   * GET /api/products
   */
  static async getAllProducts(req, res, next) {
    try {
      const products = await ProductService.getAllProducts();
      res.json(successResponse(products));
    } catch (error) {
      console.error('Error in getAllProducts:', error);
      next(error);
    }
  }

  /**
   * Get products by category
   * GET /api/products/:category
   */
  static async getProductsByCategory(req, res, next) {
    try {
      const { category } = req.params;
      const products = await ProductService.getProductsByCategory(category);
      res.json(successResponse(products, null));
    } catch (error) {
      console.error('Error in getProductsByCategory:', error);
      next(error);
    }
  }

  /**
   * Get single product by ID
   * GET /api/products/:id
   */
  static async getProductById(req, res, next) {
    try {
      const productId = req.productId; // Set by validator middleware
      const product = await ProductService.getProductById(productId);

      if (!product) {
        return res.status(404).json(
          errorResponse(ERROR_CODES.PRODUCT_NOT_FOUND, 'Product not found')
        );
      }

      res.json(successResponse(product));
    } catch (error) {
      console.error('Error in getProductById:', error);
      next(error);
    }
  }
}

export default ProductController;
