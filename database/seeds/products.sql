-- Seed Data: Products
-- Description: Sample product data for all three categories
-- Created: 2026-01-15

-- Clear existing data (be careful with this in production!)
TRUNCATE TABLE products RESTART IDENTITY CASCADE;

-- Insert Cafés (Coffees)
INSERT INTO products (name, description, category, price, image_url, available) VALUES
('Café Expresso', 'Café expresso tradicional, forte e aromático', 'cafés', 5.00, '/images/expresso.jpg', true),
('Café Americano', 'Café expresso diluído em água quente', 'cafés', 6.00, '/images/americano.jpg', true),
('Cappuccino', 'Café expresso com leite vaporizado e espuma', 'cafés', 7.50, '/images/cappuccino.jpg', true),
('Café Latte', 'Café expresso com leite vaporizado', 'cafés', 7.00, '/images/latte.jpg', true),
('Macchiato', 'Café expresso com uma pequena quantidade de leite', 'cafés', 6.50, '/images/macchiato.jpg', true),
('Mocha', 'Café expresso com chocolate e leite vaporizado', 'cafés', 8.50, '/images/mocha.jpg', true),
('Café Gelado', 'Café expresso servido gelado com gelo', 'cafés', 7.00, '/images/iced-coffee.jpg', true);

-- Insert Bebidas (Beverages)
INSERT INTO products (name, description, category, price, image_url, available) VALUES
('Suco de Laranja', 'Suco natural de laranja espremida na hora', 'bebidas', 6.00, '/images/orange-juice.jpg', true),
('Suco de Morango', 'Suco natural de morango', 'bebidas', 7.00, '/images/strawberry-juice.jpg', true),
('Suco de Abacaxi', 'Suco natural de abacaxi', 'bebidas', 6.50, '/images/pineapple-juice.jpg', true),
('Suco Verde', 'Suco detox com couve, limão e gengibre', 'bebidas', 8.00, '/images/green-juice.jpg', true),
('Água Mineral', 'Água mineral 500ml', 'bebidas', 3.00, '/images/water.jpg', true),
('Água de Coco', 'Água de coco natural', 'bebidas', 5.00, '/images/coconut-water.jpg', true),
('Refrigerante', 'Refrigerante lata 350ml', 'bebidas', 4.50, '/images/soda.jpg', true),
('Chá Gelado', 'Chá gelado de limão', 'bebidas', 5.50, '/images/iced-tea.jpg', true),
('Smoothie de Frutas', 'Smoothie cremoso de frutas variadas', 'bebidas', 9.00, '/images/smoothie.jpg', true),
('Chocolate Quente', 'Chocolate quente cremoso', 'bebidas', 7.50, '/images/hot-chocolate.jpg', true);

-- Insert Lanches (Snacks)
INSERT INTO products (name, description, category, price, image_url, available) VALUES
('Pão de Queijo', 'Pão de queijo mineiro tradicional', 'lanches', 4.50, '/images/pao-de-queijo.jpg', true),
('Croissant', 'Croissant francês folhado', 'lanches', 6.00, '/images/croissant.jpg', true),
('Sanduíche Natural', 'Sanduíche natural com peito de peru e salada', 'lanches', 10.00, '/images/sandwich.jpg', true),
('Bolo de Cenoura', 'Fatia de bolo de cenoura com cobertura de chocolate', 'lanches', 6.50, '/images/carrot-cake.jpg', true),
('Muffin de Blueberry', 'Muffin recheado com blueberries', 'lanches', 7.00, '/images/muffin.jpg', true),
('Torta de Frango', 'Torta de frango com requeijão', 'lanches', 8.50, '/images/chicken-pie.jpg', true),
('Coxinha', 'Coxinha de frango crocante', 'lanches', 5.00, '/images/coxinha.jpg', true),
('Empada', 'Empada de palmito', 'lanches', 5.50, '/images/empada.jpg', true),
('Cookie', 'Cookie de chocolate chips', 'lanches', 4.00, '/images/cookie.jpg', true),
('Brownie', 'Brownie de chocolate', 'lanches', 6.00, '/images/brownie.jpg', true),
('Salada de Frutas', 'Salada de frutas frescas da estação', 'lanches', 8.00, '/images/fruit-salad.jpg', true),
('Wrap de Frango', 'Wrap integral com frango grelhado', 'lanches', 12.00, '/images/wrap.jpg', true);

-- Verify the data
SELECT category, COUNT(*) as product_count FROM products GROUP BY category;
