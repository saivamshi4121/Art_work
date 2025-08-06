// Filter artworks by category
export const filterArtworksByCategory = (artworks, category) => {
  if (category === 'All') return artworks;
  return artworks.filter(artwork => artwork.category === category);
};

// Filter artworks by artist
export const filterArtworksByArtist = (artworks, artistId) => {
  return artworks.filter(artwork => artwork.artist_id === artistId);
};

// Search artworks by title, artist, or description
export const searchArtworks = (artworks, searchTerm) => {
  if (!searchTerm.trim()) return artworks;
  
  const term = searchTerm.toLowerCase();
  return artworks.filter(artwork => 
    artwork.title.toLowerCase().includes(term) ||
    (artwork.artist && artwork.artist.name && artwork.artist.name.toLowerCase().includes(term)) ||
    artwork.description.toLowerCase().includes(term)
  );
};

// Format price for display
export const formatPrice = (price) => {
  if (typeof price === 'string') return price;
  return `$${price.toLocaleString()}`;
};

// Get artist by ID
export const getArtistById = (artists, artistId) => {
  return artists.find(artist => artist.id === artistId);
};

// Get artwork by ID
export const getArtworkById = (artworks, artworkId) => {
  return artworks.find(artwork => artwork.id === artworkId);
};

// Generate random ID for new items
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

// Format dimensions for display
export const formatDimensions = (dimensions) => {
  if (!dimensions) return '';
  return dimensions.replace(/"/g, '"');
};

// Truncate text for preview
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

// Get category color for styling
export const getCategoryColor = (category) => {
  const colors = {
    'Landscape': '#014421', // Deep Emerald
    'Abstract': '#B2975C', // Burnished Gold
    'Portrait': '#9B1B30', // Imperial Red
    'Seascape': '#191970', // Midnight Blue
    'Mixed Media': '#58616A', // Slate Grey
    'Still Life': '#014421', // Deep Emerald
    'Surreal': '#B2975C', // Burnished Gold
  };
  return colors[category] || '#58616A';
};

// Format date for display
export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Debounce function for search
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}; 