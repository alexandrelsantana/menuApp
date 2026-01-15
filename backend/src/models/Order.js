/**
 * Order Model
 * Database operations for orders
 */

import { query, getClient } from '../config/database.js';
import { ORDER_STATUS } from '../config/constants.js';

class Order {
  /**
   * Generate order number
   * @returns {string} Order number
   */
  static generateOrderNumber() {
    const now = new Date();
    const year = now.getFullYear();
    const timestamp = now.getTime();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `ORD-${year}-${timestamp}${random}`;
  }

  /**
   * Create a new order with items (transaction)
   * @param {Object} orderData - Order data with items
   * @returns {Promise<Object>} Created order with ID
   */
  static async create(orderData) {
    const { items, totalAmount } = orderData;
    const orderNumber = this.generateOrderNumber();
    const client = await getClient();

    try {
      await client.query('BEGIN');

      // Insert order
      const orderSql = `
        INSERT INTO orders (order_number, total_amount, status)
        VALUES ($1, $2, $3)
        RETURNING id, order_number as "orderNumber", total_amount as "totalAmount", status, created_at as "createdAt", updated_at as "updatedAt"
      `;
      const orderResult = await client.query(orderSql, [
        orderNumber,
        totalAmount,
        ORDER_STATUS.PENDING,
      ]);
      const order = orderResult.rows[0];

      // Insert order items
      const itemSql = `
        INSERT INTO order_items (order_id, product_id, product_name, product_price, quantity, observations, subtotal)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
      `;

      for (const item of items) {
        // Get product details
        const productSql = 'SELECT name, price FROM products WHERE id = $1';
        const productResult = await client.query(productSql, [item.productId]);
        const product = productResult.rows[0];

        if (!product) {
          throw new Error(`Product with ID ${item.productId} not found`);
        }

        const subtotal = product.price * item.quantity;

        await client.query(itemSql, [
          order.id,
          item.productId,
          product.name,
          product.price,
          item.quantity,
          item.observations || null,
          subtotal,
        ]);
      }

      await client.query('COMMIT');
      return order;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Get order by ID with items
   * @param {number} id - Order ID
   * @returns {Promise<Object|null>} Order with items or null
   */
  static async findById(id) {
    const orderSql = `
      SELECT id, order_number as "orderNumber", total_amount as "totalAmount", status, created_at as "createdAt", updated_at as "updatedAt"
      FROM orders
      WHERE id = $1
    `;
    const orderResult = await query(orderSql, [id]);
    const order = orderResult.rows[0];

    if (!order) {
      return null;
    }

    // Get order items
    const itemsSql = `
      SELECT id, product_id as "productId", product_name as "productName", product_price as "productPrice",
             quantity, observations, subtotal, created_at as "createdAt"
      FROM order_items
      WHERE order_id = $1
      ORDER BY id
    `;
    const itemsResult = await query(itemsSql, [id]);
    order.items = itemsResult.rows;

    return order;
  }

  /**
   * Get all orders
   * @param {number} limit - Limit number of results
   * @param {number} offset - Offset for pagination
   * @returns {Promise<Array>} Array of orders
   */
  static async findAll(limit = 50, offset = 0) {
    const sql = `
      SELECT id, order_number as "orderNumber", total_amount as "totalAmount", status, created_at as "createdAt", updated_at as "updatedAt"
      FROM orders
      ORDER BY created_at DESC
      LIMIT $1 OFFSET $2
    `;
    const result = await query(sql, [limit, offset]);
    return result.rows;
  }

  /**
   * Update order status
   * @param {number} id - Order ID
   * @param {string} status - New status
   * @returns {Promise<Object|null>} Updated order or null
   */
  static async updateStatus(id, status) {
    const sql = `
      UPDATE orders
      SET status = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING id, order_number as "orderNumber", total_amount as "totalAmount", status, created_at as "createdAt", updated_at as "updatedAt"
    `;
    const result = await query(sql, [status, id]);
    return result.rows[0] || null;
  }
}

export default Order;
