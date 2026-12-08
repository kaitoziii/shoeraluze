CREATE TABLE IF NOT EXISTS products (
  id text PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  "function" text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  packaging text NOT NULL DEFAULT '',
  price text NOT NULL,
  image text NOT NULL,
  marketplace text NOT NULL DEFAULT '',
  stock text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  customer_wa text NOT NULL,
  address text NOT NULL DEFAULT '',
  district text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  shipping_method text NOT NULL DEFAULT 'kirim',
  courier text NOT NULL DEFAULT '',
  shipping_cost integer NOT NULL DEFAULT 0,
  subtotal integer NOT NULL,
  total integer NOT NULL,
  status text NOT NULL DEFAULT 'menunggu_bayar',
  payment_ref text,
  tracking_number text,
  created_at timestamptz NOT NULL DEFAULT now(),
  paid_at timestamptz
);

CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id text,
  product_name text NOT NULL,
  price integer NOT NULL,
  qty integer NOT NULL
);

CREATE TABLE IF NOT EXISTS admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_code ON orders(code);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
