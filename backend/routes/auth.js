const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { adminAuth } = require('../middleware/auth');
const supabase = require('../config/supabase');

const router = express.Router();

// Fallback admin user (for development)
const fallbackAdminUser = {
  id: 'admin-1',
  username: 'admin',
  email: 'admin@clientart.com',
  password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
  role: 'admin'
};

// Admin Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      });
    }

    let adminUser = null;

    // Try to get admin user from Supabase first
    try {
      const { data: supabaseUser, error } = await supabase
        .from('users')
        .select('*')
        .eq('username', username)
        .eq('role', 'admin')
        .single();

      if (!error && supabaseUser) {
        adminUser = supabaseUser;
      }
    } catch (dbError) {
      console.log('Database lookup failed, using fallback user');
    }

    // If no user found in database, use fallback
    if (!adminUser) {
      if (username === fallbackAdminUser.username) {
        adminUser = fallbackAdminUser;
      } else {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, adminUser.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        id: adminUser.id, 
        username: adminUser.username, 
        email: adminUser.email,
        role: adminUser.role 
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: adminUser.id,
        username: adminUser.username,
        email: adminUser.email,
        role: adminUser.role
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Verify Token
router.get('/verify', adminAuth, (req, res) => {
  res.json({
    success: true,
    message: 'Token is valid',
    user: req.user
  });
});

// Logout (client-side token removal)
router.post('/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Logout successful'
  });
});

module.exports = router; 