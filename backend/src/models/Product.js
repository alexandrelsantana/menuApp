/**
 * Product Model
 * Database operations for products
 */

import { query } from '../config/database.js';

class Product {
  /**
   * Get all products
   * @returns {Promise<Array>} Array of products
   */
  static async findAll() {
    const sql = `
      SELECT id, name, description, category, price, image_url as "imageUrl", available, created_at, updated_at
      FROM products
      WHERE available = true
      ORDER BY category, name
    `;
    const result = await query(sql);
    return result.rows;
  }

  /**
   * Get products by category
   * @param {string} category - Product category
   * @returns {Promise<Array>} Array of products in the category
   */
  static async findByCategory(category) {
    const sql = `
      SELECT id, name, description, category, price, image_url as "imageUrl", available, created_at, updated_at
      FROM products
      WHERE category = $1 AND available = true
      ORDER BY name
    `;
    const result = await query(sql, [category]);
    return result.rows;
  }

  /**
   * Get a single product by ID
   * @param {number} id - Product ID
   * @returns {Promise<Object|null>} Product object or null
   */
  static async findById(id) {
    const sql = `
      SELECT id, name, description, category, price, image_url as "imageUrl", available, created_at, updated_at
      FROM products
      WHERE id = $1
    `;
    const result = await query(sql, [id]);
    return result.rows[0] || null;
  }

  /**
   * Get multiple products by IDs
   * @param {Array<number>} ids - Array of product IDs
   * @returns {Promise<Array>} Array of products
   */
  static async findByIds(ids) {
    const sql = `
      SELECT id, name, description, category, price, image_url as "imageUrl", available, created_at, updated_at
      FROM products
      WHERE id = ANY($1)
    `;
    const result = await query(sql, [ids]);
    return result.rows;
  }

  /**
   * Create a new product
   * @param {Object} productData - Product data
   * @returns {Promise<Object>} Created product
   */
  static async create(productData) {
    const { name, description, category, price, imageUrl, available = true } = productData;
    const sql = `
      INSERT INTO products (name, description, category, price, image_url, available)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, name, description, category, price, image_url as "imageUrl", available, created_at, updated_at
    `;
    const result = await query(sql, [name, description, category, price, imageUrl, available]);
    return result.rows[0];
  }

  /**
   * Update a product
   * @param {number} id - Product ID
   * @param {Object} productData - Updated product data
   * @returns {Promise<Object|null>} Updated product or null
   */
  static async update(id, productData) {
    const { name, description, category, price, imageUrl, available } = productData;
    const sql = `
      UPDATE products
      SET name = COALESCE($1, name),
          description = COALESCE($2, description),
          category = COALESCE($3, category),
          price = COALESCE($4, price),
          image_url = COALESCE($5, image_url),
          available = COALESCE($6, available),
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $7
      RETURNING id, name, description, category, price, image_url as "imageUrl", available, created_at, updated_at
    `;
    const result = await query(sql, [name, description, category, price, imageUrl, available, id]);
    return result.rows[0] || null;
  }

  /**
   * Delete a product
   * @param {number} id - Product ID
   * @returns {Promise<boolean>} True if deleted
   */
  static async delete(id) {
    const sql = 'DELETE FROM products WHERE id = $1';
    const result = await query(sql, [id]);
    return result.rowCount > 0;
  }
}

export default Product;
