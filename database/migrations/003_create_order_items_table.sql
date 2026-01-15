-- Migration: Create Order Items Table
-- Description: Creates the order_items table for storing individual items within orders
-- Created: 2026-01-15

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id),
  product_name VARCHAR(255) NOT NULL,
  product_price DECIMAL(10, 2) NOT NULL CHECK (product_price >= 0),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  observations TEXT,
  subtotal DECIMAL(10, 2) NOT NULL CHECK (subtotal >= 0),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for order lookups
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- Create index for product lookups
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);

-- Add comment to table
COMMENT ON TABLE order_items IS 'Stores individual items within orders';
COMMENT ON COLUMN order_items.id IS 'Unique order item identifier';
COMMENT ON COLUMN order_items.order_id IS 'Foreign key to orders table';
COMMENT ON COLUMN order_items.product_id IS 'Foreign key to products table';
COMMENT ON COLUMN order_items.product_name IS 'Product name snapshot at time of order';
COMMENT ON COLUMN order_items.product_price IS 'Product price snapshot at time of order';
COMMENT ON COLUMN order_items.quantity IS 'Quantity ordered';
COMMENT ON COLUMN order_items.observations IS 'Customer observations/notes';
COMMENT ON COLUMN order_items.subtotal IS 'Subtotal for this item (price * quantity)';
COMMENT ON COLUMN order_items.created_at IS 'Record creation timestamp';
