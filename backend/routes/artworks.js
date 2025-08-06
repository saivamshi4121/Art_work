const express = require('express');
const { adminAuth } = require('../middleware/auth');
const { uploadSingle } = require('../middleware/upload');
const supabase = require('../config/supabase');

const router = express.Router();

// Get all artworks (public)
router.get('/', async (req, res) => {
  try {
    const { category, artist, status, featured, limit = 20, page = 1 } = req.query;
    
    let query = supabase
      .from('artworks')
      .select('*');
    
    // Apply filters
    if (category) {
      query = query.ilike('category', `%${category}%`);
    }
    
    if (artist) {
      query = query.ilike('artist', `%${artist}%`);
    }
    
    if (status) {
      query = query.eq('status', status);
    }
    
    if (featured === 'true') {
      query = query.eq('featured', true);
    }
    
    // Pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);
    
    const { data: artworks, error, count } = await query;
    
    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error fetching artworks'
      });
    }
    
    res.json({
      success: true,
      data: artworks || [],
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil((count || 0) / limit),
        totalItems: count || 0,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching artworks'
    });
  }
});

// Get single artwork (public)
router.get('/:id', async (req, res) => {
  try {
    const { data: artwork, error } = await supabase
      .from('artworks')
      .select('*')
      .eq('id', req.params.id)
      .single();
    
    if (error || !artwork) {
      return res.status(404).json({
        success: false,
        message: 'Artwork not found'
      });
    }
    
    res.json({
      success: true,
      data: artwork
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching artwork'
    });
  }
});

// Create artwork (admin only)
router.post('/', adminAuth, uploadSingle, async (req, res) => {
  try {
    const {
      title,
      artist,
      artist_id,
      description,
      category,
      medium,
      dimensions,
      price,
      year,
      status = 'available',
      featured = false
    } = req.body;

    if (!title || !artist || !description || !category || !medium || !price) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    const artworkData = {
      title,
      artist,
      artist_id: parseInt(artist_id),
      description,
      category,
      medium,
      dimensions,
      price: parseFloat(price),
      year: parseInt(year),
      image_url: req.file ? `/uploads/${req.file.filename}` : null,
      status,
      featured: featured === 'true'
    };

    const { data: newArtwork, error } = await supabase
      .from('artworks')
      .insert([artworkData])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error creating artwork'
      });
    }

    res.status(201).json({
      success: true,
      message: 'Artwork created successfully',
      data: newArtwork
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating artwork'
    });
  }
});

// Update artwork (admin only)
router.put('/:id', adminAuth, uploadSingle, async (req, res) => {
  try {
    const {
      title,
      artist,
      artist_id,
      description,
      category,
      medium,
      dimensions,
      price,
      year,
      status,
      featured
    } = req.body;

    const updateData = {
      ...req.body,
      artist_id: artist_id ? parseInt(artist_id) : undefined,
      price: price ? parseFloat(price) : undefined,
      year: year ? parseInt(year) : undefined,
      featured: featured === 'true',
      image_url: req.file ? `/uploads/${req.file.filename}` : undefined
    };

    // Remove undefined values
    Object.keys(updateData).forEach(key => 
      updateData[key] === undefined && delete updateData[key]
    );

    const { data: updatedArtwork, error } = await supabase
      .from('artworks')
      .update(updateData)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error || !updatedArtwork) {
      return res.status(404).json({
        success: false,
        message: 'Artwork not found'
      });
    }

    res.json({
      success: true,
      message: 'Artwork updated successfully',
      data: updatedArtwork
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating artwork'
    });
  }
});

// Delete artwork (admin only)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const { data: deletedArtwork, error } = await supabase
      .from('artworks')
      .delete()
      .eq('id', req.params.id)
      .select()
      .single();

    if (error || !deletedArtwork) {
      return res.status(404).json({
        success: false,
        message: 'Artwork not found'
      });
    }

    res.json({
      success: true,
      message: 'Artwork deleted successfully',
      data: deletedArtwork
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting artwork'
    });
  }
});

module.exports = router; 