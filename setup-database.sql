-- =====================================================
-- SUPABASE DATABASE SETUP FOR ART GALLERY ADMIN DASHBOARD
-- =====================================================
-- Copy and paste these commands into your Supabase SQL Editor
-- =====================================================

-- 1. CREATE TABLES
-- =====================================================

-- Artists table
CREATE TABLE artists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  bio TEXT,
  specialization VARCHAR(255),
  avatar_url TEXT,
  website_url TEXT,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Artworks table
CREATE TABLE artworks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2),
  image_url TEXT,
  artist_id UUID REFERENCES artists(id) ON DELETE CASCADE,
  category VARCHAR(100),
  medium VARCHAR(100),
  dimensions VARCHAR(100),
  year_created INTEGER,
  status VARCHAR(50) DEFAULT 'available',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(50),
  artwork_id UUID REFERENCES artworks(id) ON DELETE SET NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories table
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Users table (for admin authentication)
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 2. CREATE STORAGE BUCKETS
-- =====================================================

-- Create storage buckets for file uploads
INSERT INTO storage.buckets (id, name, public) VALUES ('artworks', 'artworks', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('artists', 'artists', true);

-- =====================================================
-- 3. SET UP ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE artists ENABLE ROW LEVEL SECURITY;
ALTER TABLE artworks ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public read access" ON artists FOR SELECT USING (true);
CREATE POLICY "Public read access" ON artworks FOR SELECT USING (true);
CREATE POLICY "Public read access" ON categories FOR SELECT USING (true);

-- Create policies for authenticated users (admin access)
CREATE POLICY "Admin full access" ON artists FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON artworks FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON orders FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON users FOR ALL USING (auth.role() = 'authenticated');

-- =====================================================
-- 4. INSERT SAMPLE DATA
-- =====================================================

-- Insert sample artists
INSERT INTO artists (name, email, bio, specialization, status) VALUES
('Sarah Johnson', 'sarah@example.com', 'Contemporary abstract painter with 15 years of experience.', 'Abstract Painting', 'active'),
('Michael Chen', 'michael@example.com', 'Sculptor specializing in bronze and marble works.', 'Sculpture', 'active'),
('Emma Rodriguez', 'emma@example.com', 'Digital artist creating immersive installations.', 'Digital Art', 'active'),
('David Kim', 'david@example.com', 'Photographer capturing urban landscapes and portraits.', 'Photography', 'active'),
('Lisa Thompson', 'lisa@example.com', 'Mixed media artist exploring texture and color.', 'Mixed Media', 'active');

-- Insert sample artworks
INSERT INTO artworks (title, description, price, artist_id, category, medium, dimensions, year_created, status) VALUES
('Abstract Harmony', 'A vibrant abstract composition exploring color relationships.', 2500.00, (SELECT id FROM artists WHERE name = 'Sarah Johnson'), 'Abstract', 'Oil on Canvas', '48" x 36"', 2023, 'available'),
('Bronze Serenity', 'Elegant bronze sculpture representing human form.', 8500.00, (SELECT id FROM artists WHERE name = 'Michael Chen'), 'Sculpture', 'Bronze', '24" x 18" x 12"', 2022, 'available'),
('Digital Dreams', 'Immersive digital installation exploring virtual reality.', 12000.00, (SELECT id FROM artists WHERE name = 'Emma Rodriguez'), 'Digital', 'Digital Installation', 'Variable', 2024, 'available'),
('Urban Portrait', 'Striking black and white portrait of city life.', 1800.00, (SELECT id FROM artists WHERE name = 'David Kim'), 'Photography', 'Digital Print', '24" x 36"', 2023, 'available'),
('Textured Memories', 'Mixed media piece combining paint, fabric, and found objects.', 3200.00, (SELECT id FROM artists WHERE name = 'Lisa Thompson'), 'Mixed Media', 'Mixed Media', '40" x 30"', 2023, 'available');

-- Insert sample categories
INSERT INTO categories (name, description) VALUES
('Abstract', 'Non-representational art focusing on form, color, and composition'),
('Sculpture', 'Three-dimensional artworks in various materials'),
('Photography', 'Captured images using various photographic techniques'),
('Digital Art', 'Art created using digital technology'),
('Mixed Media', 'Artworks combining multiple materials and techniques');

-- Insert sample orders
INSERT INTO orders (customer_name, customer_email, artwork_id, total_amount, status) VALUES
('John Smith', 'john@example.com', (SELECT id FROM artworks WHERE title = 'Abstract Harmony'), 2500.00, 'completed'),
('Jane Doe', 'jane@example.com', (SELECT id FROM artworks WHERE title = 'Bronze Serenity'), 8500.00, 'pending'),
('Bob Wilson', 'bob@example.com', (SELECT id FROM artworks WHERE title = 'Urban Portrait'), 1800.00, 'completed');

-- =====================================================
-- 5. VERIFY SETUP
-- =====================================================

-- Check if tables were created successfully
SELECT 'artists' as table_name, COUNT(*) as record_count FROM artists
UNION ALL
SELECT 'artworks' as table_name, COUNT(*) as record_count FROM artworks
UNION ALL
SELECT 'orders' as table_name, COUNT(*) as record_count FROM orders
UNION ALL
SELECT 'categories' as table_name, COUNT(*) as record_count FROM categories;

-- =====================================================
-- SETUP COMPLETE!
-- =====================================================
-- Your database is now ready for the admin dashboard.
-- Return to your React app and refresh the admin dashboard.
-- You should see real data instead of the demo mode. 