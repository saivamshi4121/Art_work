import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

// Debug logging to help troubleshoot
console.log('Environment variables check:');
console.log('REACT_APP_SUPABASE_URL:', supabaseUrl ? 'Set' : 'Not set');
console.log('REACT_APP_SUPABASE_ANON_KEY:', supabaseAnonKey ? 'Set' : 'Not set');

// Check if environment variables are set
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Missing Supabase environment variables. Please set REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY in your .env file');
  console.warn('For now, using placeholder values. Please update your .env file with actual Supabase credentials.');
}

// Use placeholder values if environment variables are not set
const finalSupabaseUrl = supabaseUrl || 'https://placeholder.supabase.co';
const finalSupabaseAnonKey = supabaseAnonKey || 'placeholder_key';

export const supabase = createClient(finalSupabaseUrl, finalSupabaseAnonKey);

// Database table names
export const TABLES = {
  ARTWORKS: 'artworks',
  ARTISTS: 'artists',
  USERS: 'users',
  ORDERS: 'orders',
  CATEGORIES: 'categories',
};

// Mock data for development/testing
const mockData = {
  artists: [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      bio: 'Contemporary abstract painter with 15 years of experience.',
      specialization: 'Abstract Painting',
      avatar_url: null,
      status: 'active',
      created_at: '2024-01-15T10:00:00Z',
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael@example.com',
      bio: 'Sculptor specializing in bronze and marble works.',
      specialization: 'Sculpture',
      avatar_url: null,
      status: 'active',
      created_at: '2024-01-10T14:30:00Z',
    },
    {
      id: '3',
      name: 'Emma Rodriguez',
      email: 'emma@example.com',
      bio: 'Digital artist creating immersive installations.',
      specialization: 'Digital Art',
      avatar_url: null,
      status: 'active',
      created_at: '2024-01-05T09:15:00Z',
    },
    {
      id: '4',
      name: 'David Kim',
      email: 'david@example.com',
      bio: 'Photographer capturing urban landscapes and portraits.',
      specialization: 'Photography',
      avatar_url: null,
      status: 'active',
      created_at: '2024-01-01T16:45:00Z',
    },
    {
      id: '5',
      name: 'Lisa Thompson',
      email: 'lisa@example.com',
      bio: 'Mixed media artist exploring texture and color.',
      specialization: 'Mixed Media',
      avatar_url: null,
      status: 'active',
      created_at: '2023-12-28T11:20:00Z',
    },
  ],
  artworks: [
    {
      id: '1',
      title: 'Abstract Harmony',
      description: 'A vibrant abstract composition exploring color relationships.',
      price: 2500.00,
      image_url: null,
      artist_id: '1',
      category: 'Abstract',
      medium: 'Oil on Canvas',
      dimensions: '48" x 36"',
      year_created: 2023,
      status: 'available',
      created_at: '2024-01-20T10:00:00Z',
      artist: { name: 'Sarah Johnson' },
    },
    {
      id: '2',
      title: 'Bronze Serenity',
      description: 'Elegant bronze sculpture representing human form.',
      price: 8500.00,
      image_url: null,
      artist_id: '2',
      category: 'Sculpture',
      medium: 'Bronze',
      dimensions: '24" x 18" x 12"',
      year_created: 2022,
      status: 'available',
      created_at: '2024-01-18T14:30:00Z',
      artist: { name: 'Michael Chen' },
    },
    {
      id: '3',
      title: 'Digital Dreams',
      description: 'Immersive digital installation exploring virtual reality.',
      price: 12000.00,
      image_url: null,
      artist_id: '3',
      category: 'Digital',
      medium: 'Digital Installation',
      dimensions: 'Variable',
      year_created: 2024,
      status: 'available',
      created_at: '2024-01-15T09:15:00Z',
      artist: { name: 'Emma Rodriguez' },
    },
    {
      id: '4',
      title: 'Urban Portrait',
      description: 'Striking black and white portrait of city life.',
      price: 1800.00,
      image_url: null,
      artist_id: '4',
      category: 'Photography',
      medium: 'Digital Print',
      dimensions: '24" x 36"',
      year_created: 2023,
      status: 'available',
      created_at: '2024-01-12T16:45:00Z',
      artist: { name: 'David Kim' },
    },
    {
      id: '5',
      title: 'Textured Memories',
      description: 'Mixed media piece combining paint, fabric, and found objects.',
      price: 3200.00,
      image_url: null,
      artist_id: '5',
      category: 'Mixed Media',
      medium: 'Mixed Media',
      dimensions: '40" x 30"',
      year_created: 2023,
      status: 'available',
      created_at: '2024-01-10T11:20:00Z',
      artist: { name: 'Lisa Thompson' },
    },
  ],
  orders: [
    {
      id: '1',
      customer_name: 'John Smith',
      customer_email: 'john@example.com',
      total_amount: 2500.00,
      status: 'completed',
      created_at: '2024-01-25T10:00:00Z',
    },
    {
      id: '2',
      customer_name: 'Jane Doe',
      customer_email: 'jane@example.com',
      total_amount: 8500.00,
      status: 'pending',
      created_at: '2024-01-24T14:30:00Z',
    },
    {
      id: '3',
      customer_name: 'Bob Wilson',
      customer_email: 'bob@example.com',
      total_amount: 1800.00,
      status: 'completed',
      created_at: '2024-01-23T09:15:00Z',
    },
  ],
};

// Helper functions for common operations
export const supabaseHelpers = {
  // Check if Supabase is properly configured
  isConfigured() {
    const hasUrl = supabaseUrl && supabaseUrl.trim() !== '';
    const hasKey = supabaseAnonKey && supabaseAnonKey.trim() !== '';
    const notPlaceholder = supabaseUrl !== 'your_supabase_project_url_here' && 
                          supabaseAnonKey !== 'your_supabase_anon_key_here';
    
    console.log('Configuration check:', {
      hasUrl,
      hasKey,
      notPlaceholder,
      urlLength: supabaseUrl?.length,
      keyLength: supabaseAnonKey?.length
    });
    
    return hasUrl && hasKey && notPlaceholder;
  },

  // Artworks
  async getArtworks() {
    // If Supabase is not configured, return mock data
    if (!this.isConfigured()) {
      console.log('Using mock data - Supabase not configured');
      return mockData.artworks;
    }

    console.log('Fetching artworks from Supabase...');
    const { data, error } = await supabase
      .from(TABLES.ARTWORKS)
      .select('*, artists(*)')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase error:', error);
      // Don't throw error, return mock data instead
      console.log('Falling back to mock data due to error');
      return mockData.artworks;
    }
    
    console.log('Artworks fetched successfully:', data?.length || 0);
    return data || [];
  },

  async createArtwork(artwork) {
    if (!this.isConfigured()) {
      throw new Error('Supabase credentials not configured. Please set REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY in your .env file');
    }

    const { data, error } = await supabase
      .from(TABLES.ARTWORKS)
      .insert(artwork)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateArtwork(id, updates) {
    if (!this.isConfigured()) {
      throw new Error('Supabase credentials not configured. Please set REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY in your .env file');
    }

    const { data, error } = await supabase
      .from(TABLES.ARTWORKS)
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async deleteArtwork(id) {
    if (!this.isConfigured()) {
      throw new Error('Supabase credentials not configured. Please set REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY in your .env file');
    }

    const { error } = await supabase
      .from(TABLES.ARTWORKS)
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  },

  // Artists
  async getArtists() {
    // If Supabase is not configured, return mock data
    if (!this.isConfigured()) {
      console.log('Using mock data - Supabase not configured');
      return mockData.artists;
    }

    console.log('Fetching artists from Supabase...');
    const { data, error } = await supabase
      .from(TABLES.ARTISTS)
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase error:', error);
      // Don't throw error, return mock data instead
      console.log('Falling back to mock data due to error');
      return mockData.artists;
    }
    
    console.log('Artists fetched successfully:', data?.length || 0);
    return data || [];
  },

  // Categories
  async getCategories() {
    // If Supabase is not configured, return mock data
    if (!this.isConfigured()) {
      console.log('Using mock data - Supabase not configured');
      return [
        { id: '1', name: 'Abstract', description: 'Non-representational art' },
        { id: '2', name: 'Sculpture', description: 'Three-dimensional artworks' },
        { id: '3', name: 'Photography', description: 'Captured images' },
        { id: '4', name: 'Digital Art', description: 'Art created using digital technology' },
        { id: '5', name: 'Mixed Media', description: 'Artworks combining multiple materials' },
      ];
    }

    console.log('Fetching categories from Supabase...');
    const { data, error } = await supabase
      .from(TABLES.CATEGORIES)
      .select('*')
      .order('name', { ascending: true });
    
    if (error) {
      console.error('Supabase error:', error);
      // Don't throw error, return mock data instead
      console.log('Falling back to mock data due to error');
      return [
        { id: '1', name: 'Abstract', description: 'Non-representational art' },
        { id: '2', name: 'Sculpture', description: 'Three-dimensional artworks' },
        { id: '3', name: 'Photography', description: 'Captured images' },
        { id: '4', name: 'Digital Art', description: 'Art created using digital technology' },
        { id: '5', name: 'Mixed Media', description: 'Artworks combining multiple materials' },
      ];
    }
    
    console.log('Categories fetched successfully:', data?.length || 0);
    return data || [];
  },

  async createArtist(artist) {
    if (!this.isConfigured()) {
      throw new Error('Supabase credentials not configured. Please set REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY in your .env file');
    }

    const { data, error } = await supabase
      .from(TABLES.ARTISTS)
      .insert(artist)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateArtist(id, updates) {
    if (!this.isConfigured()) {
      throw new Error('Supabase credentials not configured. Please set REACT_APP_SUPABASE_ANON_KEY in your .env file');
    }

    const { data, error } = await supabase
      .from(TABLES.ARTISTS)
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async deleteArtist(id) {
    if (!this.isConfigured()) {
      throw new Error('Supabase credentials not configured. Please set REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY in your .env file');
    }

    const { error } = await supabase
      .from(TABLES.ARTISTS)
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  },

  // Dashboard Stats
  async getDashboardStats() {
    // If Supabase is not configured, return mock stats
    if (!this.isConfigured()) {
      console.log('Using mock data - Supabase not configured');
      const totalArtworks = mockData.artworks.length;
      const totalArtists = mockData.artists.length;
      const totalValue = mockData.artworks.reduce((sum, artwork) => sum + artwork.price, 0);
      const totalOrders = mockData.orders.length;
      const totalRevenue = mockData.orders.reduce((sum, order) => sum + order.total_amount, 0);

      return {
        totalArtworks,
        totalArtists,
        totalValue,
        totalOrders,
        totalRevenue,
      };
    }

    console.log('Fetching dashboard stats from Supabase...');
    
    try {
      const [artworksResult, artistsResult, ordersResult] = await Promise.all([
        supabase.from(TABLES.ARTWORKS).select('id, price'),
        supabase.from(TABLES.ARTISTS).select('id'),
        supabase.from(TABLES.ORDERS).select('id, total_amount'),
      ]);

      // Check for errors in each query
      if (artworksResult.error) {
        console.error('Error fetching artworks:', artworksResult.error);
        throw artworksResult.error;
      }
      if (artistsResult.error) {
        console.error('Error fetching artists:', artistsResult.error);
        throw artistsResult.error;
      }
      if (ordersResult.error) {
        console.error('Error fetching orders:', ordersResult.error);
        throw ordersResult.error;
      }

      const totalArtworks = artworksResult.data?.length || 0;
      const totalArtists = artistsResult.data?.length || 0;
      const totalValue = artworksResult.data?.reduce((sum, artwork) => {
        const price = parseFloat(artwork.price?.replace(/[$,]/g, '') || 0);
        return sum + price;
      }, 0) || 0;
      const totalOrders = ordersResult.data?.length || 0;
      const totalRevenue = ordersResult.data?.reduce((sum, order) => {
        return sum + parseFloat(order.total_amount || 0);
      }, 0) || 0;

      console.log('Dashboard stats fetched successfully:', {
        totalArtworks,
        totalArtists,
        totalValue,
        totalOrders,
        totalRevenue,
      });

      return {
        totalArtworks,
        totalArtists,
        totalValue,
        totalOrders,
        totalRevenue,
      };
    } catch (error) {
      console.error('Error in getDashboardStats, falling back to mock data:', error);
      // Return mock stats instead of throwing
      const totalArtworks = mockData.artworks.length;
      const totalArtists = mockData.artists.length;
      const totalValue = mockData.artworks.reduce((sum, artwork) => sum + artwork.price, 0);
      const totalOrders = mockData.orders.length;
      const totalRevenue = mockData.orders.reduce((sum, order) => sum + order.total_amount, 0);

      return {
        totalArtworks,
        totalArtists,
        totalValue,
        totalOrders,
        totalRevenue,
      };
    }
  },

  // File Upload
  async uploadImage(file, bucket = 'artworks') {
    if (!this.isConfigured()) {
      throw new Error('Supabase credentials not configured. Please set REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY in your .env file');
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${bucket}/${fileName}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file);

    if (error) throw error;

    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return data.publicUrl;
  },
}; 