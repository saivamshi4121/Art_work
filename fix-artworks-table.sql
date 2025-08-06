-- =====================================================
-- FIX ARTWORKS TABLE - ADD MISSING COLUMNS
-- =====================================================
-- This script adds missing columns to the artworks table
-- =====================================================

-- Add year_created column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.columns WHERE table_name = 'artworks' AND column_name = 'year_created') THEN
        ALTER TABLE artworks ADD COLUMN year_created INTEGER;
        RAISE NOTICE 'year_created column added to artworks table';
    ELSE
        RAISE NOTICE 'year_created column already exists in artworks table';
    END IF;
END $$;

-- Add medium column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.columns WHERE table_name = 'artworks' AND column_name = 'medium') THEN
        ALTER TABLE artworks ADD COLUMN medium VARCHAR(100);
        RAISE NOTICE 'medium column added to artworks table';
    ELSE
        RAISE NOTICE 'medium column already exists in artworks table';
    END IF;
END $$;

-- Add dimensions column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.columns WHERE table_name = 'artworks' AND column_name = 'dimensions') THEN
        ALTER TABLE artworks ADD COLUMN dimensions VARCHAR(100);
        RAISE NOTICE 'dimensions column added to artworks table';
    ELSE
        RAISE NOTICE 'dimensions column already exists in artworks table';
    END IF;
END $$;

-- Add featured column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.columns WHERE table_name = 'artworks' AND column_name = 'featured') THEN
        ALTER TABLE artworks ADD COLUMN featured BOOLEAN DEFAULT false;
        RAISE NOTICE 'featured column added to artworks table';
    ELSE
        RAISE NOTICE 'featured column already exists in artworks table';
    END IF;
END $$;

-- Add artist column if it doesn't exist (for direct artist name storage)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.columns WHERE table_name = 'artworks' AND column_name = 'artist') THEN
        ALTER TABLE artworks ADD COLUMN artist VARCHAR(255);
        RAISE NOTICE 'artist column added to artworks table';
    ELSE
        RAISE NOTICE 'artist column already exists in artworks table';
    END IF;
END $$;

-- =====================================================
-- VERIFY COLUMNS EXIST
-- =====================================================

-- Check which columns exist in artworks table
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'artworks' 
AND table_schema = 'public'
ORDER BY ordinal_position;

-- =====================================================
-- FIX COMPLETE!
-- =====================================================
-- All necessary columns should now exist in the artworks table
-- You can now run the dummy-data.sql script 