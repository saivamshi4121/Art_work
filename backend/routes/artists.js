const express = require('express');
const { adminAuth } = require('../middleware/auth');
const { uploadSingle } = require('../middleware/upload');
const supabase = require('../config/supabase');

const router = express.Router();

// Get all artists (public)
router.get('/', async (req, res) => {
  try {
    const { specialization, status, featured, limit = 20, page = 1 } = req.query;
    
    let query = supabase
      .from('artists')
      .select('*');
    
    // Apply filters
    if (specialization) {
      query = query.ilike('specialization', `%${specialization}%`);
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
    
    const { data: artists, error, count } = await query;
    
    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error fetching artists'
      });
    }
    
    res.json({
      success: true,
      data: artists || [],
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
      message: 'Error fetching artists'
    });
  }
});

// Get single artist (public)
router.get('/:id', async (req, res) => {
  try {
    const { data: artist, error } = await supabase
      .from('artists')
      .select('*')
      .eq('id', req.params.id)
      .single();
    
    if (error || !artist) {
      return res.status(404).json({
        success: false,
        message: 'Artist not found'
      });
    }
    
    res.json({
      success: true,
      data: artist
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching artist'
    });
  }
});

// Create artist (admin only)
router.post('/', adminAuth, uploadSingle, async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      bio,
      specialization,
      website,
      instagram,
      facebook,
      twitter,
      status = 'active',
      featured = false
    } = req.body;

    if (!name || !email || !bio || !specialization) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    const artistData = {
      name,
      email,
      phone,
      bio,
      specialization,
      website,
      social_media: {
        instagram: instagram || '',
        facebook: facebook || '',
        twitter: twitter || ''
      },
      profile_image: req.file ? `/uploads/${req.file.filename}` : null,
      status,
      featured: featured === 'true'
    };

    const { data: newArtist, error } = await supabase
      .from('artists')
      .insert([artistData])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error creating artist'
      });
    }

    res.status(201).json({
      success: true,
      message: 'Artist created successfully',
      data: newArtist
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating artist'
    });
  }
});

// Update artist (admin only)
router.put('/:id', adminAuth, uploadSingle, async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      bio,
      specialization,
      website,
      instagram,
      facebook,
      twitter,
      status,
      featured
    } = req.body;

    const updateData = {
      ...req.body,
      featured: featured === 'true',
      profile_image: req.file ? `/uploads/${req.file.filename}` : undefined
    };

    // Handle social media separately
    if (instagram || facebook || twitter) {
      updateData.social_media = {
        instagram: instagram || '',
        facebook: facebook || '',
        twitter: twitter || ''
      };
    }

    // Remove undefined values
    Object.keys(updateData).forEach(key => 
      updateData[key] === undefined && delete updateData[key]
    );

    const { data: updatedArtist, error } = await supabase
      .from('artists')
      .update(updateData)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error || !updatedArtist) {
      return res.status(404).json({
        success: false,
        message: 'Artist not found'
      });
    }

    res.json({
      success: true,
      message: 'Artist updated successfully',
      data: updatedArtist
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating artist'
    });
  }
});

// Delete artist (admin only)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const { data: deletedArtist, error } = await supabase
      .from('artists')
      .delete()
      .eq('id', req.params.id)
      .select()
      .single();

    if (error || !deletedArtist) {
      return res.status(404).json({
        success: false,
        message: 'Artist not found'
      });
    }

    res.json({
      success: true,
      message: 'Artist deleted successfully',
      data: deletedArtist
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting artist'
    });
  }
});

module.exports = router; 