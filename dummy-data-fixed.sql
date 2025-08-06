-- =====================================================
-- DUMMY DATA FOR ART GALLERY DATABASE (FIXED VERSION)
-- =====================================================
-- This file contains extensive dummy data for testing the Artwork List page
-- Fixed to include artist names to avoid NOT NULL constraint errors
-- =====================================================

-- Clear existing data (optional - uncomment if you want to start fresh)
-- DELETE FROM orders;
-- DELETE FROM artworks;
-- DELETE FROM artists;
-- DELETE FROM categories;

-- =====================================================
-- 1. INSERT ARTISTS
-- =====================================================

INSERT INTO artists (name, email, bio, specialization, status) VALUES
('Elena Rodriguez', 'elena@example.com', 'Contemporary landscape painter inspired by nature and light.', 'Landscape Painting', 'active'),
('Marcus Chen', 'marcus@example.com', 'Abstract expressionist exploring emotions through bold brushstrokes.', 'Abstract Art', 'active'),
('Sophia Williams', 'sophia@example.com', 'Classical portrait artist with modern sensibilities.', 'Portrait Painting', 'active'),
('Alex Thompson', 'alex@example.com', 'Sculptor working with stone and metal to create dynamic forms.', 'Sculpture', 'active'),
('Maria Garcia', 'maria@example.com', 'Photographer capturing the essence of urban life and culture.', 'Photography', 'active'),
('James Wilson', 'james@example.com', 'Digital artist creating immersive virtual experiences.', 'Digital Art', 'active'),
('Anna Kim', 'anna@example.com', 'Mixed media artist combining traditional and contemporary techniques.', 'Mixed Media', 'active'),
('Robert Davis', 'robert@example.com', 'Watercolor specialist painting serene natural scenes.', 'Watercolor', 'active'),
('Lisa Anderson', 'lisa@example.com', 'Ceramic artist creating functional and decorative pieces.', 'Ceramics', 'active'),
('David Brown', 'david@example.com', 'Oil painter focusing on still life and interior scenes.', 'Still Life', 'active'),
('Sarah Johnson', 'sarah@example.com', 'Contemporary abstract painter with 15 years of experience.', 'Abstract Painting', 'active'),
('Michael Chen', 'michael@example.com', 'Sculptor specializing in bronze and marble works.', 'Sculpture', 'active'),
('Emma Rodriguez', 'emma@example.com', 'Digital artist creating immersive installations.', 'Digital Art', 'active'),
('David Kim', 'david@example.com', 'Photographer capturing urban landscapes and portraits.', 'Photography', 'active'),
('Lisa Thompson', 'lisa@example.com', 'Mixed media artist exploring texture and color.', 'Mixed Media', 'active');

-- =====================================================
-- 2. INSERT CATEGORIES
-- =====================================================

INSERT INTO categories (name, description) VALUES
('Landscape', 'Artworks depicting natural scenery and outdoor environments'),
('Abstract', 'Non-representational art focusing on form, color, and composition'),
('Portrait', 'Artworks depicting people and human subjects'),
('Sculpture', 'Three-dimensional artworks in various materials'),
('Photography', 'Captured images using various photographic techniques'),
('Digital Art', 'Art created using digital technology'),
('Mixed Media', 'Artworks combining multiple materials and techniques'),
('Watercolor', 'Paintings created with water-soluble pigments'),
('Ceramics', 'Artworks created from clay and ceramic materials'),
('Still Life', 'Artworks depicting inanimate objects and arrangements'),
('Nature', 'Artworks inspired by natural elements and wildlife'),
('Urban', 'Artworks depicting city life and urban environments'),
('Contemporary', 'Modern artworks reflecting current artistic trends'),
('Classical', 'Traditional artworks following classical artistic principles'),
('Experimental', 'Innovative artworks exploring new techniques and concepts');

-- =====================================================
-- 3. INSERT ARTWORKS (FIXED WITH ARTIST NAMES)
-- =====================================================

INSERT INTO artworks (title, description, price, artist_id, artist, category, medium, dimensions, year_created, status, featured) VALUES
-- Elena Rodriguez - Landscapes
('Mountain Serenity', 'Peaceful mountain landscape with misty peaks and flowing streams.', 3500.00, (SELECT id FROM artists WHERE name = 'Elena Rodriguez'), 'Elena Rodriguez', 'Landscape', 'Oil on Canvas', '48" x 36"', 2023, 'available', true),
('Ocean Waves', 'Dynamic seascape capturing the power and beauty of ocean waves.', 2800.00, (SELECT id FROM artists WHERE name = 'Elena Rodriguez'), 'Elena Rodriguez', 'Landscape', 'Oil on Canvas', '40" x 30"', 2023, 'available', false),
('Forest Path', 'Tranquil forest scene with dappled sunlight through trees.', 2200.00, (SELECT id FROM artists WHERE name = 'Elena Rodriguez'), 'Elena Rodriguez', 'Landscape', 'Oil on Canvas', '36" x 24"', 2022, 'sold', false),

-- Marcus Chen - Abstract
('Color Symphony', 'Vibrant abstract composition with bold colors and dynamic movement.', 4200.00, (SELECT id FROM artists WHERE name = 'Marcus Chen'), 'Marcus Chen', 'Abstract', 'Acrylic on Canvas', '60" x 48"', 2024, 'available', true),
('Emotional Flow', 'Expressive abstract piece exploring human emotions through color.', 3800.00, (SELECT id FROM artists WHERE name = 'Marcus Chen'), 'Marcus Chen', 'Abstract', 'Acrylic on Canvas', '48" x 36"', 2023, 'available', false),
('Urban Rhythm', 'Abstract interpretation of city life and movement.', 3200.00, (SELECT id FROM artists WHERE name = 'Marcus Chen'), 'Marcus Chen', 'Abstract', 'Mixed Media', '50" x 40"', 2023, 'available', false),

-- Sophia Williams - Portraits
('The Thinker', 'Classical portrait of a contemplative figure in dramatic lighting.', 4500.00, (SELECT id FROM artists WHERE name = 'Sophia Williams'), 'Sophia Williams', 'Portrait', 'Oil on Canvas', '40" x 30"', 2023, 'available', true),
('Young Artist', 'Portrait of a creative soul with artistic tools and inspiration.', 3800.00, (SELECT id FROM artists WHERE name = 'Sophia Williams'), 'Sophia Williams', 'Portrait', 'Oil on Canvas', '36" x 28"', 2023, 'available', false),
('Elder Wisdom', 'Respectful portrait capturing the wisdom and experience of age.', 5200.00, (SELECT id FROM artists WHERE name = 'Sophia Williams'), 'Sophia Williams', 'Portrait', 'Oil on Canvas', '44" x 32"', 2022, 'sold', false),

-- Alex Thompson - Sculptures
('Dancing Forms', 'Dynamic bronze sculpture capturing movement and grace.', 8500.00, (SELECT id FROM artists WHERE name = 'Alex Thompson'), 'Alex Thompson', 'Sculpture', 'Bronze', '24" x 18" x 12"', 2023, 'available', true),
('Stone Harmony', 'Elegant marble sculpture representing balance and peace.', 12000.00, (SELECT id FROM artists WHERE name = 'Alex Thompson'), 'Alex Thompson', 'Sculpture', 'Marble', '36" x 20" x 16"', 2023, 'available', false),
('Metal Flow', 'Contemporary metal sculpture with flowing, organic forms.', 6800.00, (SELECT id FROM artists WHERE name = 'Alex Thompson'), 'Alex Thompson', 'Sculpture', 'Steel', '30" x 24" x 18"', 2022, 'sold', false),

-- Maria Garcia - Photography
('Street Life', 'Captivating street photography capturing urban culture and diversity.', 1800.00, (SELECT id FROM artists WHERE name = 'Maria Garcia'), 'Maria Garcia', 'Photography', 'Digital Print', '24" x 36"', 2024, 'available', true),
('Nature Close-up', 'Intimate macro photography of natural textures and patterns.', 1500.00, (SELECT id FROM artists WHERE name = 'Maria Garcia'), 'Maria Garcia', 'Photography', 'Digital Print', '20" x 30"', 2023, 'available', false),
('City Lights', 'Night photography of cityscapes with dramatic lighting.', 2200.00, (SELECT id FROM artists WHERE name = 'Maria Garcia'), 'Maria Garcia', 'Photography', 'Digital Print', '30" x 40"', 2023, 'available', false),

-- James Wilson - Digital Art
('Virtual Reality', 'Immersive digital artwork exploring futuristic landscapes.', 15000.00, (SELECT id FROM artists WHERE name = 'James Wilson'), 'James Wilson', 'Digital Art', 'Digital Installation', 'Variable', 2024, 'available', true),
('Digital Dreams', 'Surreal digital composition blending reality and imagination.', 8500.00, (SELECT id FROM artists WHERE name = 'James Wilson'), 'James Wilson', 'Digital Art', 'Digital Print', '48" x 36"', 2023, 'available', false),
('Cyber World', 'Futuristic digital artwork depicting advanced technology.', 12000.00, (SELECT id FROM artists WHERE name = 'James Wilson'), 'James Wilson', 'Digital Art', 'Digital Installation', 'Variable', 2023, 'available', false),

-- Anna Kim - Mixed Media
('Textured Memories', 'Mixed media piece combining paint, fabric, and found objects.', 4200.00, (SELECT id FROM artists WHERE name = 'Anna Kim'), 'Anna Kim', 'Mixed Media', 'Mixed Media', '40" x 30"', 2023, 'available', true),
('Cultural Fusion', 'Mixed media artwork celebrating diverse cultural influences.', 3800.00, (SELECT id FROM artists WHERE name = 'Anna Kim'), 'Anna Kim', 'Mixed Media', 'Mixed Media', '44" x 32"', 2023, 'available', false),
('Urban Texture', 'Mixed media piece exploring the textures of city life.', 3500.00, (SELECT id FROM artists WHERE name = 'Anna Kim'), 'Anna Kim', 'Mixed Media', 'Mixed Media', '36" x 28"', 2022, 'sold', false),

-- Robert Davis - Watercolor
('Garden Blooms', 'Delicate watercolor painting of spring flowers in bloom.', 1800.00, (SELECT id FROM artists WHERE name = 'Robert Davis'), 'Robert Davis', 'Watercolor', 'Watercolor on Paper', '22" x 30"', 2023, 'available', true),
('Mountain Mist', 'Atmospheric watercolor landscape with soft, ethereal quality.', 2200.00, (SELECT id FROM artists WHERE name = 'Robert Davis'), 'Robert Davis', 'Watercolor', 'Watercolor on Paper', '24" x 36"', 2023, 'available', false),
('Coastal Breeze', 'Serene watercolor seascape with gentle waves and sky.', 1600.00, (SELECT id FROM artists WHERE name = 'Robert Davis'), 'Robert Davis', 'Watercolor', 'Watercolor on Paper', '20" x 28"', 2022, 'sold', false),

-- Lisa Anderson - Ceramics
('Organic Vase', 'Handcrafted ceramic vase with organic, flowing forms.', 1200.00, (SELECT id FROM artists WHERE name = 'Lisa Anderson'), 'Lisa Anderson', 'Ceramics', 'Ceramic', '18" x 12" x 8"', 2023, 'available', true),
('Sculptural Bowl', 'Artistic ceramic bowl with sculptural elements and texture.', 950.00, (SELECT id FROM artists WHERE name = 'Lisa Anderson'), 'Lisa Anderson', 'Ceramics', 'Ceramic', '14" x 10" x 6"', 2023, 'available', false),
('Wall Tiles', 'Decorative ceramic wall tiles with intricate patterns.', 800.00, (SELECT id FROM artists WHERE name = 'Lisa Anderson'), 'Lisa Anderson', 'Ceramics', 'Ceramic', '12" x 12" each', 2023, 'available', false),

-- David Brown - Still Life
('Morning Still Life', 'Classical still life with fruits, flowers, and morning light.', 2800.00, (SELECT id FROM artists WHERE name = 'David Brown'), 'David Brown', 'Still Life', 'Oil on Canvas', '32" x 24"', 2023, 'available', true),
('Antique Collection', 'Still life featuring vintage objects and warm lighting.', 3500.00, (SELECT id FROM artists WHERE name = 'David Brown'), 'David Brown', 'Still Life', 'Oil on Canvas', '36" x 28"', 2023, 'available', false),
('Kitchen Scene', 'Cozy kitchen still life with cooking utensils and ingredients.', 2200.00, (SELECT id FROM artists WHERE name = 'David Brown'), 'David Brown', 'Still Life', 'Oil on Canvas', '30" x 24"', 2022, 'sold', false),

-- Sarah Johnson - Abstract (additional)
('Abstract Harmony', 'A vibrant abstract composition exploring color relationships.', 2500.00, (SELECT id FROM artists WHERE name = 'Sarah Johnson'), 'Sarah Johnson', 'Abstract', 'Oil on Canvas', '48" x 36"', 2023, 'available', false),
('Color Fields', 'Minimalist abstract with large color fields and subtle variations.', 3200.00, (SELECT id FROM artists WHERE name = 'Sarah Johnson'), 'Sarah Johnson', 'Abstract', 'Acrylic on Canvas', '50" x 40"', 2023, 'available', false),
('Geometric Balance', 'Abstract composition with geometric shapes and perfect balance.', 2800.00, (SELECT id FROM artists WHERE name = 'Sarah Johnson'), 'Sarah Johnson', 'Abstract', 'Oil on Canvas', '44" x 32"', 2022, 'sold', false),

-- Michael Chen - Sculpture (additional)
('Bronze Serenity', 'Elegant bronze sculpture representing the human form.', 8500.00, (SELECT id FROM artists WHERE name = 'Michael Chen'), 'Michael Chen', 'Sculpture', 'Bronze', '24" x 18" x 12"', 2022, 'available', false),
('Marble Grace', 'Classical marble sculpture with flowing, graceful lines.', 15000.00, (SELECT id FROM artists WHERE name = 'Michael Chen'), 'Michael Chen', 'Sculpture', 'Marble', '40" x 24" x 16"', 2023, 'available', false),
('Abstract Form', 'Contemporary abstract sculpture in polished steel.', 6800.00, (SELECT id FROM artists WHERE name = 'Michael Chen'), 'Michael Chen', 'Sculpture', 'Steel', '28" x 20" x 14"', 2023, 'available', false),

-- Emma Rodriguez - Digital Art (additional)
('Digital Dreams', 'Immersive digital installation exploring virtual reality.', 12000.00, (SELECT id FROM artists WHERE name = 'Emma Rodriguez'), 'Emma Rodriguez', 'Digital Art', 'Digital Installation', 'Variable', 2024, 'available', false),
('Virtual Landscape', 'Digital artwork creating an otherworldly landscape.', 9500.00, (SELECT id FROM artists WHERE name = 'Emma Rodriguez'), 'Emma Rodriguez', 'Digital Art', 'Digital Print', '48" x 36"', 2023, 'available', false),
('Interactive Art', 'Digital installation that responds to viewer movement.', 18000.00, (SELECT id FROM artists WHERE name = 'Emma Rodriguez'), 'Emma Rodriguez', 'Digital Art', 'Digital Installation', 'Variable', 2024, 'available', false),

-- David Kim - Photography (additional)
('Urban Portrait', 'Striking black and white portrait of city life.', 1800.00, (SELECT id FROM artists WHERE name = 'David Kim'), 'David Kim', 'Photography', 'Digital Print', '24" x 36"', 2023, 'available', false),
('Street Stories', 'Documentary photography capturing urban narratives.', 2200.00, (SELECT id FROM artists WHERE name = 'David Kim'), 'David Kim', 'Photography', 'Digital Print', '30" x 40"', 2023, 'available', false),
('Architectural Lines', 'Photography focusing on architectural forms and lines.', 1600.00, (SELECT id FROM artists WHERE name = 'David Kim'), 'David Kim', 'Photography', 'Digital Print', '28" x 36"', 2022, 'sold', false),

-- Lisa Thompson - Mixed Media (additional)
('Textured Memories', 'Mixed media piece combining paint, fabric, and found objects.', 3200.00, (SELECT id FROM artists WHERE name = 'Lisa Thompson'), 'Lisa Thompson', 'Mixed Media', 'Mixed Media', '40" x 30"', 2023, 'available', false),
('Cultural Tapestry', 'Mixed media artwork celebrating cultural diversity.', 3800.00, (SELECT id FROM artists WHERE name = 'Lisa Thompson'), 'Lisa Thompson', 'Mixed Media', 'Mixed Media', '44" x 32"', 2023, 'available', false),
('Urban Collage', 'Mixed media collage exploring city textures and materials.', 2800.00, (SELECT id FROM artists WHERE name = 'Lisa Thompson'), 'Lisa Thompson', 'Mixed Media', 'Mixed Media', '36" x 28"', 2022, 'sold', false);

-- =====================================================
-- 4. INSERT SAMPLE ORDERS
-- =====================================================

INSERT INTO orders (customer_name, customer_email, artwork_id, total_amount, status) VALUES
('John Smith', 'john@example.com', (SELECT id FROM artworks WHERE title = 'Mountain Serenity'), 3500.00, 'completed'),
('Jane Doe', 'jane@example.com', (SELECT id FROM artworks WHERE title = 'Color Symphony'), 4200.00, 'pending'),
('Bob Wilson', 'bob@example.com', (SELECT id FROM artworks WHERE title = 'The Thinker'), 4500.00, 'completed'),
('Alice Brown', 'alice@example.com', (SELECT id FROM artworks WHERE title = 'Dancing Forms'), 8500.00, 'pending'),
('Charlie Davis', 'charlie@example.com', (SELECT id FROM artworks WHERE title = 'Street Life'), 1800.00, 'completed'),
('Diana Evans', 'diana@example.com', (SELECT id FROM artworks WHERE title = 'Virtual Reality'), 15000.00, 'pending'),
('Frank Garcia', 'frank@example.com', (SELECT id FROM artworks WHERE title = 'Textured Memories'), 4200.00, 'completed'),
('Grace Harris', 'grace@example.com', (SELECT id FROM artworks WHERE title = 'Garden Blooms'), 1800.00, 'pending'),
('Henry Lee', 'henry@example.com', (SELECT id FROM artworks WHERE title = 'Organic Vase'), 1200.00, 'completed'),
('Ivy Martinez', 'ivy@example.com', (SELECT id FROM artworks WHERE title = 'Morning Still Life'), 2800.00, 'pending');

-- =====================================================
-- 5. VERIFY DATA INSERTION
-- =====================================================

-- Check record counts
SELECT 'artists' as table_name, COUNT(*) as record_count FROM artists
UNION ALL
SELECT 'artworks' as table_name, COUNT(*) as record_count FROM artworks
UNION ALL
SELECT 'orders' as table_name, COUNT(*) as record_count FROM orders
UNION ALL
SELECT 'categories' as table_name, COUNT(*) as record_count FROM categories;

-- Check artworks by status
SELECT status, COUNT(*) as count FROM artworks GROUP BY status;

-- Check featured artworks
SELECT COUNT(*) as featured_count FROM artworks WHERE featured = true;

-- Check artworks by category
SELECT category, COUNT(*) as count FROM artworks GROUP BY category ORDER BY count DESC;

-- =====================================================
-- DUMMY DATA INSERTION COMPLETE!
-- =====================================================
-- Your database now contains:
-- - 15 artists
-- - 15 categories  
-- - 45+ artworks with various statuses and prices
-- - 10 sample orders
-- 
-- The Artwork List page should now display real data!
-- Navigate to /artwork-list to see the populated table. 