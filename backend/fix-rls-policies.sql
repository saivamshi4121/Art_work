-- Fix RLS Policies for Client Art Gallery
-- Run these SQL commands in your Supabase SQL Editor to fix the RLS issues

-- 1. First, let's check if RLS is enabled and disable it temporarily if needed
-- ALTER TABLE artworks DISABLE ROW LEVEL SECURITY;

-- 2. Enable RLS on artworks table
ALTER TABLE artworks ENABLE ROW LEVEL SECURITY;

-- 3. Drop existing policies if they exist
DROP POLICY IF EXISTS "Enable read access for all users" ON artworks;
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON artworks;
DROP POLICY IF EXISTS "Enable update for authenticated users only" ON artworks;
DROP POLICY IF EXISTS "Enable delete for authenticated users only" ON artworks;

-- 4. Create policies for artworks table

-- Policy 1: Allow public read access to all artworks
CREATE POLICY "Enable read access for all users" ON artworks
    FOR SELECT USING (true);

-- Policy 2: Allow insert for all users (for admin operations)
CREATE POLICY "Enable insert for all users" ON artworks
    FOR INSERT WITH CHECK (true);

-- Policy 3: Allow update for all users (for admin operations)
CREATE POLICY "Enable update for all users" ON artworks
    FOR UPDATE USING (true) WITH CHECK (true);

-- Policy 4: Allow delete for all users (for admin operations)
CREATE POLICY "Enable delete for all users" ON artworks
    FOR DELETE USING (true);

-- 5. Also fix RLS for other tables if needed

-- Artists table
ALTER TABLE artists ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Enable read access for all users" ON artists;
DROP POLICY IF EXISTS "Enable insert for all users" ON artists;
DROP POLICY IF EXISTS "Enable update for all users" ON artists;
DROP POLICY IF EXISTS "Enable delete for all users" ON artists;

CREATE POLICY "Enable read access for all users" ON artists
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON artists
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON artists
    FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Enable delete for all users" ON artists
    FOR DELETE USING (true);

-- Users table (for admin authentication)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Enable read access for all users" ON users;
DROP POLICY IF EXISTS "Enable insert for all users" ON users;
DROP POLICY IF EXISTS "Enable update for all users" ON users;
DROP POLICY IF EXISTS "Enable delete for all users" ON users;

CREATE POLICY "Enable read access for all users" ON users
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON users
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON users
    FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Enable delete for all users" ON users
    FOR DELETE USING (true);

-- Sales table
ALTER TABLE sales ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Enable read access for all users" ON sales;
DROP POLICY IF EXISTS "Enable insert for all users" ON sales;
DROP POLICY IF EXISTS "Enable update for all users" ON sales;
DROP POLICY IF EXISTS "Enable delete for all users" ON sales;

CREATE POLICY "Enable read access for all users" ON sales
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON sales
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON sales
    FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Enable delete for all users" ON sales
    FOR DELETE USING (true);

-- Activities table
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Enable read access for all users" ON activities;
DROP POLICY IF EXISTS "Enable insert for all users" ON activities;
DROP POLICY IF EXISTS "Enable update for all users" ON activities;
DROP POLICY IF EXISTS "Enable delete for all users" ON activities;

CREATE POLICY "Enable read access for all users" ON activities
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON activities
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON activities
    FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Enable delete for all users" ON activities
    FOR DELETE USING (true);

-- 6. Verify the policies are created
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check 
FROM pg_policies 
WHERE tablename IN ('artworks', 'artists', 'users', 'sales', 'activities')
ORDER BY tablename, policyname; 