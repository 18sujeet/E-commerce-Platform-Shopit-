-- Run this file to initialise the database
-- psql -U postgres -d ecommerce_db -f schema.sql

CREATE TABLE IF NOT EXISTS users (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(150) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,
  role        VARCHAR(20) DEFAULT 'customer',
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categories (
  id    SERIAL PRIMARY KEY,
  name  VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id           SERIAL PRIMARY KEY,
  name         VARCHAR(200) NOT NULL,
  description  TEXT,
  price        NUMERIC(10,2) NOT NULL,
  stock        INTEGER DEFAULT 0,
  image_url    VARCHAR(500),
  category_id  INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  created_at   TIMESTAMP DEFAULT NOW()
);

-- Index for faster product searches
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_price    ON products(price);

CREATE TABLE IF NOT EXISTS orders (
  id           SERIAL PRIMARY KEY,
  user_id      INTEGER REFERENCES users(id) ON DELETE CASCADE,
  total_amount NUMERIC(10,2) NOT NULL,
  status       VARCHAR(50) DEFAULT 'pending',
  created_at   TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id          SERIAL PRIMARY KEY,
  order_id    INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id  INTEGER REFERENCES products(id) ON DELETE SET NULL,
  quantity    INTEGER NOT NULL,
  unit_price  NUMERIC(10,2) NOT NULL
);

-- Seed categories
INSERT INTO categories (name) VALUES
  ('Electronics'), ('Clothing'), ('Books'), ('Home & Kitchen')
ON CONFLICT DO NOTHING;

-- Seed sample products
INSERT INTO products (name, description, price, stock, image_url, category_id) VALUES
  ('Wireless Headphones', 'Noise-cancelling Bluetooth headphones with 30hr battery', 2999.00, 50,
   'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 1),
  ('Mechanical Keyboard', 'RGB backlit mechanical keyboard with tactile switches', 4499.00, 30,
   'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', 1),
  ('Running Shoes', 'Lightweight running shoes with cushioned sole', 1899.00, 100,
   'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', 2),
  ('Clean Code Book', 'A handbook of agile software craftsmanship by Robert C. Martin', 799.00, 75,
   'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 3),
  ('Coffee Maker', 'Programmable drip coffee maker with thermal carafe', 3299.00, 20,
   'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', 4)
ON CONFLICT DO NOTHING;
