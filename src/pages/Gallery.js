import React, { useState, useEffect } from 'react';
import { Modal, Typography, Row, Col, Space, Tag, Button, Divider, Spin, Alert } from 'antd';
import { HeartOutlined, HeartFilled, MailOutlined, GlobalOutlined } from '@ant-design/icons';
import { colors } from '../assets/styles/theme';
import { supabaseHelpers } from '../utils/supabase';
import { getArtistById } from '../utils/helpers';
import ArtworkGallery from '../components/ArtworkGallery';
import CustomButton from '../components/CustomButton';

const { Title, Text, Paragraph } = Typography;

const Gallery = () => {
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [favoritedArtworks, setFavoritedArtworks] = useState([]);
  const [artworks, setArtworks] = useState([]);
  const [artists, setArtists] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadGalleryData();
  }, []);

  const loadGalleryData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load artworks, artists, and categories from database
      const [artworksData, artistsData, categoriesData] = await Promise.all([
        supabaseHelpers.getArtworks(),
        supabaseHelpers.getArtists(),
        supabaseHelpers.getCategories ? supabaseHelpers.getCategories() : Promise.resolve([])
      ]);

      setArtworks(artworksData || []);
      setArtists(artistsData || []);
      // Add "All" option to categories
      const allCategories = [{ id: 'all', name: 'All' }, ...(categoriesData || [])];
      setCategories(allCategories);

    } catch (err) {
      console.error('Error loading gallery data:', err);
      setError('Failed to load gallery data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewArtwork = (artwork) => {
    setSelectedArtwork(artwork);
    setModalVisible(true);
  };

  const handleFavoriteArtwork = (artworkId) => {
    setFavoritedArtworks(prev => {
      if (prev.includes(artworkId)) {
        return prev.filter(id => id !== artworkId);
      } else {
        return [...prev, artworkId];
      }
    });
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedArtwork(null);
  };

  const isArtworkFavorited = (artworkId) => {
    return favoritedArtworks.includes(artworkId);
  };

  const getArtist = (artistId) => {
    return getArtistById(artists, artistId);
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh',
        padding: '24px'
      }}>
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '24px' }}>
        <Alert
          message="Error Loading Gallery"
          description={error}
          type="error"
          showIcon
          action={
            <Button size="small" onClick={loadGalleryData}>
              Retry
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div>
      <ArtworkGallery
        artworks={artworks}
        categories={categories}
        onViewArtwork={handleViewArtwork}
        onFavoriteArtwork={handleFavoriteArtwork}
        favoritedArtworks={favoritedArtworks}
      />

      {/* Artwork Detail Modal */}
      <Modal
        open={modalVisible}
        onCancel={handleCloseModal}
        footer={null}
        width={800}
        style={{ top: 20 }}
        bodyStyle={{ padding: 0 }}
      >
        {selectedArtwork && (
          <div>
            {/* Image Section */}
            <div style={{ position: 'relative' }}>
              <img
                src={selectedArtwork.image_url || selectedArtwork.imageUrl}
                alt={selectedArtwork.title}
                style={{
                  width: '100%',
                  height: '400px',
                  objectFit: 'cover',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  display: 'flex',
                  gap: 8,
                }}
              >
                <Button
                  type="text"
                  icon={isArtworkFavorited(selectedArtwork.id) ? <HeartFilled /> : <HeartOutlined />}
                  onClick={() => handleFavoriteArtwork(selectedArtwork.id)}
                  style={{
                    color: isArtworkFavorited(selectedArtwork.id) ? colors.imperialRed : colors.white,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  }}
                />
              </div>
            </div>

            {/* Details Section */}
            <div style={{ padding: '24px' }}>
              <Row gutter={[24, 16]}>
                <Col xs={24} md={16}>
                  <Title level={2} style={{ color: colors.charcoalBrown, marginBottom: 8 }}>
                    {selectedArtwork.title}
                  </Title>
                  <Text style={{ color: colors.slateGrey, fontSize: '16px', fontStyle: 'italic' }}>
                    by {selectedArtwork.artist}
                  </Text>
                  
                  <div style={{ marginTop: 16 }}>
                    <Space wrap>
                      <Tag style={{ backgroundColor: colors.burnishedGold, color: colors.white, border: 'none' }}>
                        {selectedArtwork.category}
                      </Tag>
                      <Tag style={{ backgroundColor: colors.deepEmerald, color: colors.white, border: 'none' }}>
                        {selectedArtwork.medium}
                      </Tag>
                    </Space>
                  </div>

                  <div style={{ marginTop: 16 }}>
                    <Paragraph style={{ fontSize: '16px', lineHeight: '1.6', color: colors.charcoalBrown }}>
                      {selectedArtwork.description}
                    </Paragraph>
                  </div>

                  <div style={{ marginTop: 16 }}>
                    <Row gutter={[16, 8]}>
                      <Col xs={12}>
                        <Text strong style={{ color: colors.charcoalBrown }}>Dimensions:</Text>
                        <br />
                        <Text style={{ color: colors.slateGrey }}>{selectedArtwork.dimensions}</Text>
                      </Col>
                      <Col xs={12}>
                        <Text strong style={{ color: colors.charcoalBrown }}>Year:</Text>
                        <br />
                        <Text style={{ color: colors.slateGrey }}>{selectedArtwork.year}</Text>
                      </Col>
                    </Row>
                  </div>
                </Col>

                <Col xs={24} md={8}>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: colors.cream, 
                    borderRadius: 12,
                    border: `1px solid ${colors.burnishedGold}`,
                  }}>
                    <Title level={3} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
                      {selectedArtwork.price}
                    </Title>
                    
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <CustomButton
                        variant="gold"
                        size="large"
                        style={{ width: '100%' }}
                        onClick={() => {
                          // Handle purchase logic
                          console.log('Purchase artwork:', selectedArtwork.id);
                        }}
                      >
                        Purchase Artwork
                      </CustomButton>
                      
                      <CustomButton
                        variant="outline"
                        size="large"
                        style={{ width: '100%' }}
                        onClick={() => {
                          // Handle inquiry logic
                          console.log('Inquire about artwork:', selectedArtwork.id);
                        }}
                      >
                        Make Inquiry
                      </CustomButton>
                    </Space>

                    <Divider style={{ margin: '16px 0' }} />

                    {/* Artist Info */}
                    {getArtist(selectedArtwork.artistId) && (
                      <div>
                        <Text strong style={{ color: colors.charcoalBrown, fontSize: '14px' }}>
                          Artist Information
                        </Text>
                        <div style={{ marginTop: 8 }}>
                          <Text style={{ color: colors.slateGrey, fontSize: '14px' }}>
                            {getArtist(selectedArtwork.artistId).location}
                          </Text>
                        </div>
                        <div style={{ marginTop: 8 }}>
                          <Space>
                            <Button
                              type="text"
                              icon={<MailOutlined />}
                              size="small"
                              onClick={() => window.open(`mailto:${getArtist(selectedArtwork.artistId).email}`)}
                              style={{ color: colors.burnishedGold, padding: 0 }}
                            >
                              Contact
                            </Button>
                            {getArtist(selectedArtwork.artistId).website && (
                              <Button
                                type="text"
                                icon={<GlobalOutlined />}
                                size="small"
                                onClick={() => window.open(getArtist(selectedArtwork.artistId).website, '_blank')}
                                style={{ color: colors.imperialRed, padding: 0 }}
                              >
                                Website
                              </Button>
                            )}
                          </Space>
                        </div>
                      </div>
                    )}
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Gallery; 