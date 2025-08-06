import React, { useState, useMemo } from 'react';
import { Row, Col, Select, Input, Empty, Spin, Typography, Space } from 'antd';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons';
import { colors } from '../assets/styles/theme';
import { filterArtworksByCategory, searchArtworks } from '../utils/helpers';
import ArtworkCard from './ArtworkCard';

const { Search } = Input;
const { Title, Text } = Typography;
const { Option } = Select;

const ArtworkGallery = ({ 
  artworks, 
  categories, 
  onViewArtwork, 
  onFavoriteArtwork, 
  favoritedArtworks = [],
  loading = false 
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter and search artworks
  const filteredArtworks = useMemo(() => {
    let filtered = artworks;
    
    // Filter by category
    if (selectedCategory && selectedCategory !== 'All') {
      filtered = filterArtworksByCategory(filtered, selectedCategory);
    }
    
    // Search by term
    filtered = searchArtworks(filtered, searchTerm);
    
    return filtered;
  }, [artworks, selectedCategory, searchTerm]);

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  const isArtworkFavorited = (artworkId) => {
    return favoritedArtworks.includes(artworkId);
  };

  const containerStyle = {
    padding: '24px',
    backgroundColor: colors.cream,
    minHeight: '100vh',
  };

  const headerStyle = {
    marginBottom: '32px',
    textAlign: 'center',
  };

  const filtersStyle = {
    marginBottom: '32px',
    padding: '24px',
    backgroundColor: colors.white,
    borderRadius: 12,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  };

  const emptyStyle = {
    padding: '48px 24px',
    textAlign: 'center',
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ textAlign: 'center', padding: '48px' }}>
          <Spin size="large" />
          <div style={{ marginTop: 16 }}>
            <Text style={{ color: colors.slateGrey }}>
              Loading artworks...
            </Text>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={headerStyle}>
          <Title level={2} style={{ color: colors.charcoalBrown, marginBottom: 8 }}>
            Art Gallery
          </Title>
          <Text style={{ color: colors.slateGrey, fontSize: '16px' }}>
            Discover exceptional contemporary art from talented artists
          </Text>
        </div>

        {/* Filters */}
        <div style={filtersStyle}>
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={12} md={8}>
              <Space direction="vertical" style={{ width: '100%' }}>
                <Text strong style={{ color: colors.charcoalBrown }}>
                  <FilterOutlined style={{ marginRight: 8 }} />
                  Category
                </Text>
                <Select
                  value={selectedCategory}
                  onChange={handleCategoryChange}
                  style={{ width: '100%' }}
                  placeholder="Select category"
                >
                  {categories && categories.map(category => (
                    <Option key={category.id || category} value={category.name || category}>
                      {category.name || category}
                    </Option>
                  ))}
                </Select>
              </Space>
            </Col>
            
            <Col xs={24} sm={12} md={16}>
              <Space direction="vertical" style={{ width: '100%' }}>
                <Text strong style={{ color: colors.charcoalBrown }}>
                  <SearchOutlined style={{ marginRight: 8 }} />
                  Search
                </Text>
                <Search
                  placeholder="Search by title, artist, or description..."
                  allowClear
                  enterButton
                  size="large"
                  onSearch={handleSearch}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </Space>
            </Col>
          </Row>
        </div>

        {/* Results count */}
        <div style={{ marginBottom: '24px' }}>
          <Text style={{ color: colors.slateGrey }}>
            Showing {filteredArtworks.length} of {artworks.length} artworks
          </Text>
        </div>

        {/* Artworks Grid */}
        {filteredArtworks.length > 0 ? (
          <Row gutter={[24, 24]}>
            {filteredArtworks.map(artwork => (
              <Col xs={24} sm={12} md={8} lg={6} key={artwork.id}>
                <ArtworkCard
                  artwork={artwork}
                  onView={onViewArtwork}
                  onFavorite={onFavoriteArtwork}
                  isFavorited={isArtworkFavorited(artwork.id)}
                />
              </Col>
            ))}
          </Row>
        ) : (
          <div style={emptyStyle}>
            <Empty
              description={
                <div>
                  <Text style={{ color: colors.slateGrey, fontSize: '16px' }}>
                    No artworks found
                  </Text>
                  <br />
                  <Text style={{ color: colors.slateGrey }}>
                    Try adjusting your search criteria or browse all categories
                  </Text>
                </div>
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ArtworkGallery; 