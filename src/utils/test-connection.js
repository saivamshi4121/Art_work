import { supabase } from './supabase';

export const testConnection = async () => {
  try {
    console.log('Testing Supabase connection...');
    
    // Test 1: Check if we can connect
    const { error } = await supabase
      .from('artists')
      .select('count')
      .limit(1);
    
    if (error) {
      console.error('Connection test failed:', error);
      return { success: false, error: error.message };
    }
    
    console.log('✅ Supabase connection successful!');
    
    // Test 2: Get actual data
    const { data: artists, error: artistsError } = await supabase
      .from('artists')
      .select('*')
      .limit(5);
    
    if (artistsError) {
      console.error('Data fetch failed:', artistsError);
      return { success: false, error: artistsError.message };
    }
    
    console.log('✅ Data fetch successful!');
    console.log('Artists found:', artists?.length || 0);
    console.log('Sample artist:', artists?.[0]);
    
    return { 
      success: true, 
      artistsCount: artists?.length || 0,
      sampleArtist: artists?.[0]
    };
    
  } catch (err) {
    console.error('Test failed:', err);
    return { success: false, error: err.message };
  }
}; 