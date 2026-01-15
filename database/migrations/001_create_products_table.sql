-- Migration: Create Products Table
-- Description: Creates the products table for storing cafeteria products
-- Created: 2026-01-15

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL,
  price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
  image_url VARCHAR(500),
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for category filtering
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);

-- Create index for available products
CREATE INDEX IF NOT EXISTS idx_products_available ON products(available);

-- Add check constraint for valid categories
ALTER TABLE products
ADD CONSTRAINT check_valid_category
CHECK (category IN ('cafés', 'bebidas', 'lanches'));

-- Add comment to table
COMMENT ON TABLE products IS 'Stores all cafeteria products';
COMMENT ON COLUMN products.id IS 'Unique product identifier';
COMMENT ON COLUMN products.name IS 'Product name';
COMMENT ON COLUMN products.description IS 'Product description';
COMMENT ON COLUMN products.category IS 'Product category (cafés, bebidas, lanches)';
COMMENT ON COLUMN products.price IS 'Product price';
COMMENT ON COLUMN products.image_url IS 'URL to product image';
COMMENT ON COLUMN products.available IS 'Product availability status';
COMMENT ON COLUMN products.created_at IS 'Record creation timestamp';
COMMENT ON COLUMN products.updated_at IS 'Record update timestamp';
