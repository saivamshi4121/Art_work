const express = require('express');
const { adminAuth } = require('../middleware/auth');
const supabase = require('../config/supabase');

const router = express.Router();

// Get dashboard statistics (admin only)
router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    // Get total artworks count
    const { count: totalArtworks } = await supabase
      .from('artworks')
      .select('*', { count: 'exact', head: true });

    // Get total artists count
    const { count: totalArtists } = await supabase
      .from('artists')
      .select('*', { count: 'exact', head: true });

    // Get total sales count (assuming you have a sales table)
    const { count: totalSales } = await supabase
      .from('sales')
      .select('*', { count: 'exact', head: true });

    // Get total revenue (sum of all sales)
    const { data: salesData } = await supabase
      .from('sales')
      .select('amount');

    const totalRevenue = salesData?.reduce((sum, sale) => sum + (sale.amount || 0), 0) || 0;

    // Get monthly statistics (last 4 months)
    const currentDate = new Date();
    const months = [];
    for (let i = 3; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      months.push({
        month: date.toLocaleString('default', { month: 'short' }),
        year: date.getFullYear(),
        monthNum: date.getMonth()
      });
    }

    const monthlyStats = [];
    for (const month of months) {
      const startDate = new Date(month.year, month.monthNum, 1);
      const endDate = new Date(month.year, month.monthNum + 1, 0);

      // Get artworks added in this month
      const { count: artworks } = await supabase
        .from('artworks')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString());

      // Get sales in this month
      const { count: sales } = await supabase
        .from('sales')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString());

      // Get revenue in this month
      const { data: monthSales } = await supabase
        .from('sales')
        .select('amount')
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString());

      const revenue = monthSales?.reduce((sum, sale) => sum + (sale.amount || 0), 0) || 0;

      monthlyStats.push({
        month: month.month,
        artworks: artworks || 0,
        sales: sales || 0,
        revenue: revenue
      });
    }

    // Get recent activity (last 10 activities)
    const { data: recentActivity } = await supabase
      .from('activities')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10);

    const stats = {
      totalArtworks: totalArtworks || 0,
      totalArtists: totalArtists || 0,
      totalSales: totalSales || 0,
      totalRevenue: totalRevenue,
      monthlyStats,
      recentActivity: recentActivity || []
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard statistics'
    });
  }
});

// Get recent activity (admin only)
router.get('/activity', adminAuth, async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const { data: recentActivity, error } = await supabase
      .from('activities')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(parseInt(limit));
    
    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error fetching recent activity'
      });
    }
    
    res.json({
      success: true,
      data: recentActivity || []
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching recent activity'
    });
  }
});

// Get monthly statistics (admin only)
router.get('/monthly-stats', adminAuth, async (req, res) => {
  try {
    // Get monthly statistics (last 6 months)
    const currentDate = new Date();
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      months.push({
        month: date.toLocaleString('default', { month: 'short' }),
        year: date.getFullYear(),
        monthNum: date.getMonth()
      });
    }

    const monthlyStats = [];
    for (const month of months) {
      const startDate = new Date(month.year, month.monthNum, 1);
      const endDate = new Date(month.year, month.monthNum + 1, 0);

      // Get artworks added in this month
      const { count: artworks } = await supabase
        .from('artworks')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString());

      // Get sales in this month
      const { count: sales } = await supabase
        .from('sales')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString());

      // Get revenue in this month
      const { data: monthSales } = await supabase
        .from('sales')
        .select('amount')
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString());

      const revenue = monthSales?.reduce((sum, sale) => sum + (sale.amount || 0), 0) || 0;

      monthlyStats.push({
        month: month.month,
        artworks: artworks || 0,
        sales: sales || 0,
        revenue: revenue
      });
    }

    res.json({
      success: true,
      data: monthlyStats
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching monthly statistics'
    });
  }
});

// Get quick stats (admin only)
router.get('/quick-stats', adminAuth, async (req, res) => {
  try {
    // Get total artworks count
    const { count: totalArtworks } = await supabase
      .from('artworks')
      .select('*', { count: 'exact', head: true });

    // Get total artists count
    const { count: totalArtists } = await supabase
      .from('artists')
      .select('*', { count: 'exact', head: true });

    // Get total sales count
    const { count: totalSales } = await supabase
      .from('sales')
      .select('*', { count: 'exact', head: true });

    // Get total revenue
    const { data: salesData } = await supabase
      .from('sales')
      .select('amount');

    const totalRevenue = salesData?.reduce((sum, sale) => sum + (sale.amount || 0), 0) || 0;

    const quickStats = {
      totalArtworks: totalArtworks || 0,
      totalArtists: totalArtists || 0,
      totalSales: totalSales || 0,
      totalRevenue: totalRevenue
    };
    
    res.json({
      success: true,
      data: quickStats
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching quick statistics'
    });
  }
});

module.exports = router; 