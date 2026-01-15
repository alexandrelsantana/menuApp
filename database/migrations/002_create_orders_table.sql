-- Migration: Create Orders Table
-- Description: Creates the orders table for storing customer orders
-- Created: 2026-01-15

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL CHECK (total_amount >= 0),
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for order number lookups
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);

-- Create index for status filtering
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

-- Create index for date range queries
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);

-- Add check constraint for valid status values
ALTER TABLE orders
ADD CONSTRAINT check_valid_status
CHECK (status IN ('pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'));

-- Add comment to table
COMMENT ON TABLE orders IS 'Stores customer orders';
COMMENT ON COLUMN orders.id IS 'Unique order identifier';
COMMENT ON COLUMN orders.order_number IS 'Human-readable order number';
COMMENT ON COLUMN orders.total_amount IS 'Total order amount';
COMMENT ON COLUMN orders.status IS 'Order status (pending, confirmed, preparing, ready, completed, cancelled)';
COMMENT ON COLUMN orders.created_at IS 'Order creation timestamp';
COMMENT ON COLUMN orders.updated_at IS 'Order update timestamp';
