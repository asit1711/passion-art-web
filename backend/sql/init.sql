CREATE TABLE IF NOT EXISTS artworks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  slug VARCHAR(220) UNIQUE NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(80) NOT NULL,
  medium VARCHAR(120) DEFAULT '',
  dimensions VARCHAR(120) DEFAULT '',
  price NUMERIC(10,2) NOT NULL,
  stock INTEGER NOT NULL DEFAULT 1,
  image_url TEXT DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  artwork_id INTEGER NOT NULL REFERENCES artworks(id),
  customer_name VARCHAR(120) NOT NULL,
  customer_email VARCHAR(180) NOT NULL,
  customer_phone VARCHAR(40) DEFAULT '',
  shipping_address TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price NUMERIC(10,2) NOT NULL,
  total_price NUMERIC(10,2) NOT NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'pending',
  notes TEXT DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL,
  subject VARCHAR(180) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM artworks LIMIT 1) THEN
    INSERT INTO artworks (title, slug, description, category, medium, dimensions, price, stock, image_url)
    VALUES
      (
        'Sunrise Over Silence',
        'sunrise-over-silence-001',
        'A warm acrylic landscape inspired by golden morning light and open silence.',
        'Painting',
        'Acrylic on Canvas',
        '24 x 36 in',
        420.00,
        1,
        'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80'
      ),
      (
        'Still Motion Study',
        'still-motion-study-002',
        'Charcoal sketch exploring movement and stillness through abstract lines.',
        'Sketch',
        'Charcoal on Paper',
        '18 x 24 in',
        180.00,
        4,
        'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80'
      ),
      (
        'Echoes Of Indigo',
        'echoes-of-indigo-003',
        'Mixed-media composition with deep indigo textures and metallic highlights.',
        'Mixed Media',
        'Ink, Acrylic, Gold Leaf',
        '30 x 30 in',
        520.00,
        2,
        'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80'
      );
  END IF;
END;
$$;
