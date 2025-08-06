# Supabase Setup Guide

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Create a new project
4. Note down your project URL and anon key

## 2. Environment Variables

Create a `.env` file in your project root with:

```env
REACT_APP_SUPABASE_URL=your_supabase_project_url_here
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

## 3. Database Schema

Run these SQL commands in your Supabase SQL editor:

### Create Tables

```sql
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
```

### Create Storage Buckets

```sql
-- Create storage buckets for file uploads
INSERT INTO storage.buckets (id, name, public) VALUES ('artworks', 'artworks', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('artists', 'artists', true);
```

### Set up Row Level Security (RLS)

```sql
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
```

## 4. Insert Sample Data

```sql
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
```

## 5. Features Included

The admin dashboard includes:

- **Real-time Statistics**: Total artworks, artists, value, orders, and revenue
- **Recent Data Tables**: Latest artworks and artists with actions
- **Progress Indicators**: Sales, engagement, and satisfaction metrics
- **Error Handling**: Graceful error handling with user feedback
- **Loading States**: Smooth loading animations
- **Responsive Design**: Works on all device sizes
- **Modern UI**: Clean, professional interface with your color scheme

## 6. Next Steps

1. Add your Supabase credentials to `.env`
2. Run the SQL commands in your Supabase dashboard
3. Test the admin dashboard functionality
4. Customize the dashboard based on your needs
5. Add authentication for admin access
6. Implement CRUD operations for artworks and artists

## 7. Troubleshooting

- **Connection Issues**: Check your Supabase URL and anon key
- **Missing Data**: Ensure tables are created and sample data is inserted
- **Permission Errors**: Verify RLS policies are set up correctly
- **Build Errors**: Make sure environment variables are properly set 