CREATE TABLE IF NOT EXISTS prices (
  product_id TEXT PRIMARY KEY,
  price REAL NOT NULL CHECK (price >= 0),
  unit TEXT NOT NULL DEFAULT 'kg',
  updated_at TEXT NOT NULL
);