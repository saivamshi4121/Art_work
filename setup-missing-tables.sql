-- =====================================================
-- SETUP MISSING TABLES FOR ART GALLERY DATABASE
-- =====================================================
-- This script creates any missing tables that might not exist
-- =====================================================

-- Check if categories table exists, if not create it
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'categories') THEN
        CREATE TABLE categories (
            id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
            name VARCHAR(100) NOT NULL UNIQUE,
            description TEXT,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
        
        -- Enable RLS on categories table
        ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
        
        -- Create policies for categories table
        CREATE POLICY "Public read access" ON categories FOR SELECT USING (true);
        CREATE POLICY "Admin full access" ON categories FOR ALL USING (auth.role() = 'authenticated');
        
        RAISE NOTICE 'Categories table created successfully';
    ELSE
        RAISE NOTICE 'Categories table already exists';
    END IF;
END $$;

-- Check if artists table exists, if not create it
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'artists') THEN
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
        
        -- Enable RLS on artists table
        ALTER TABLE artists ENABLE ROW LEVEL SECURITY;
        
        -- Create policies for artists table
        CREATE POLICY "Public read access" ON artists FOR SELECT USING (true);
        CREATE POLICY "Admin full access" ON artists FOR ALL USING (auth.role() = 'authenticated');
        
        RAISE NOTICE 'Artists table created successfully';
    ELSE
        RAISE NOTICE 'Artists table already exists';
    END IF;
END $$;

-- Check if artworks table exists, if not create it
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'artworks') THEN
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
            featured BOOLEAN DEFAULT false,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
        
        -- Enable RLS on artworks table
        ALTER TABLE artworks ENABLE ROW LEVEL SECURITY;
        
        -- Create policies for artworks table
        CREATE POLICY "Public read access" ON artworks FOR SELECT USING (true);
        CREATE POLICY "Admin full access" ON artworks FOR ALL USING (auth.role() = 'authenticated');
        
        RAISE NOTICE 'Artworks table created successfully';
    ELSE
        RAISE NOTICE 'Artworks table already exists';
    END IF;
END $$;

-- Check if orders table exists, if not create it
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'orders') THEN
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
        
        -- Enable RLS on orders table
        ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
        
        -- Create policies for orders table
        CREATE POLICY "Admin full access" ON orders FOR ALL USING (auth.role() = 'authenticated');
        
        RAISE NOTICE 'Orders table created successfully';
    ELSE
        RAISE NOTICE 'Orders table already exists';
    END IF;
END $$;

-- Check if users table exists, if not create it
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'users') THEN
        CREATE TABLE users (
            id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
            email VARCHAR(255) UNIQUE NOT NULL,
            role VARCHAR(50) DEFAULT 'admin',
            created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
        
        -- Enable RLS on users table
        ALTER TABLE users ENABLE ROW LEVEL SECURITY;
        
        -- Create policies for users table
        CREATE POLICY "Admin full access" ON users FOR ALL USING (auth.role() = 'authenticated');
        
        RAISE NOTICE 'Users table created successfully';
    ELSE
        RAISE NOTICE 'Users table already exists';
    END IF;
END $$;

-- Add featured column to artworks table if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.columns WHERE table_name = 'artworks' AND column_name = 'featured') THEN
        ALTER TABLE artworks ADD COLUMN featured BOOLEAN DEFAULT false;
        RAISE NOTICE 'Featured column added to artworks table';
    ELSE
        RAISE NOTICE 'Featured column already exists in artworks table';
    END IF;
END $$;

-- =====================================================
-- VERIFY TABLES EXIST
-- =====================================================

-- Check which tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('artists', 'artworks', 'categories', 'orders', 'users')
ORDER BY table_name;

-- =====================================================
-- SETUP COMPLETE!
-- =====================================================
-- All necessary tables should now exist
-- You can now run the dummy-data.sql script 