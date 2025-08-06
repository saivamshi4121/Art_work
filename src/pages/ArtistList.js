import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Avatar, Typography, Tag, Space, Button, Input, Spin, Alert } from 'antd';
import { SearchOutlined, EnvironmentOutlined, MailOutlined, GlobalOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { colors } from '../assets/styles/theme';
import { supabaseHelpers } from '../utils/supabase';
import { filterArtworksByArtist } from '../utils/helpers';
import CustomButton from '../components/CustomButton';

const { Title, Text, Paragraph } = Typography;
const { Search } = Input;

const ArtistList = ({ onViewArtwork, onFavoriteArtwork, favoritedArtworks = [] }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [artists, setArtists] = useState([]);
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadArtistData();
  }, []);

  const loadArtistData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load artists and artworks from database
      const [artistsData, artworksData] = await Promise.all([
        supabaseHelpers.getArtists(),
        supabaseHelpers.getArtworks()
      ]);

      setArtists(artistsData || []);
      setArtworks(artworksData || []);

    } catch (err) {
      console.error('Error loading artist data:', err);
      setError('Failed to load artist data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const filteredArtists = artists.filter(artist =>
    artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (artist.specialization && artist.specialization.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getArtistArtworks = (artistId) => {
    return filterArtworksByArtist(artworks, artistId);
  };

  const cardStyle = {
    borderRadius: 12,
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    backgroundColor: colors.white,
    height: '100%',
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
    },
  };

  const avatarStyle = {
    width: 80,
    height: 80,
    border: `3px solid ${colors.burnishedGold}`,
  };

  const specialtyTagStyle = {
    backgroundColor: colors.deepEmerald,
    color: colors.white,
    border: 'none',
    borderRadius: 6,
    fontWeight: 500,
  };

  const iconStyle = {
    color: colors.burnishedGold,
    marginRight: 8,
  };

  const containerStyle = {
    padding: '24px',
    backgroundColor: colors.cream,
    minHeight: '100vh',
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '48px',
  };

  const searchStyle = {
    maxWidth: '600px',
    margin: '0 auto 48px',
  };

  return (
    <div style={containerStyle}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={headerStyle}>
          <Title level={2} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
            Meet Our Artists
          </Title>
          <Text style={{ color: colors.slateGrey, fontSize: '18px' }}>
            Discover the talented creators behind our exceptional art collection
          </Text>
        </div>

        {/* Search */}
        <div style={searchStyle}>
          <Search
            placeholder="Search artists by name or specialization..."
            allowClear
            enterButton
            size="large"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            prefix={<SearchOutlined style={{ color: colors.slateGrey }} />}
          />
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '48px' }}>
            <Spin size="large" />
          </div>
        )}

        {error && (
          <Alert
            message="Error"
            description={error}
            type="error"
            showIcon
            style={{ marginBottom: '24px', maxWidth: '600px', margin: '0 auto 24px' }}
          />
        )}

        {!loading && !error && (
          <>
            {/* Artists Grid */}
            <Row gutter={[32, 32]}>
              {filteredArtists.map(artist => {
                const artistArtworks = getArtistArtworks(artist.id);
                return (
                  <Col xs={24} md={12} lg={8} key={artist.id}>
                    <Card style={cardStyle}>
                      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                        <Avatar
                          size={80}
                          src={artist.avatar_url}
                          icon={<UserOutlined />}
                          style={avatarStyle}
                        />
                        <Title level={3} style={{ color: colors.charcoalBrown, marginTop: 16, marginBottom: 8 }}>
                          {artist.name}
                        </Title>
                        
                        <div style={{ marginBottom: 16 }}>
                          <Space wrap>
                            {artist.specialization && (
                              <Tag style={specialtyTagStyle}>
                                {artist.specialization}
                              </Tag>
                            )}
                          </Space>
                        </div>

                        <div style={{ marginBottom: 16 }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
                            <EnvironmentOutlined style={iconStyle} />
                            <Text style={{ color: colors.slateGrey }}>
                              {artist.location || 'Location not specified'}
                            </Text>
                          </div>
                        </div>
                      </div>

                      <Paragraph style={{ 
                        fontSize: '14px', 
                        lineHeight: '1.6', 
                        color: colors.charcoalBrown,
                        marginBottom: '24px',
                        textAlign: 'center'
                      }}>
                        {artist.bio && artist.bio.length > 150 
                          ? `${artist.bio.substring(0, 150)}...` 
                          : artist.bio || 'No bio available'
                        }
                      </Paragraph>

                      <div style={{ marginBottom: '24px' }}>
                        <Text style={{ color: colors.slateGrey, fontSize: '14px' }}>
                          <strong>{artistArtworks.length}</strong> artworks available
                        </Text>
                      </div>

                      <Space direction="vertical" style={{ width: '100%' }}>
                        <CustomButton
                          variant="gold"
                          onClick={() => navigate(`/artists/${artist.id}`)}
                          style={{ width: '100%' }}
                        >
                          View Profile
                        </CustomButton>
                        
                        <div style={{ display: 'flex', gap: 8 }}>
                          <Button
                            type="text"
                            icon={<MailOutlined />}
                            onClick={() => window.open(`mailto:${artist.email}`)}
                            style={{ 
                              flex: 1, 
                              color: colors.burnishedGold,
                              border: `1px solid ${colors.burnishedGold}`,
                            }}
                          >
                            Contact
                          </Button>
                        </div>
                      </Space>
                    </Card>
                  </Col>
                );
              })}
            </Row>

            {filteredArtists.length === 0 && (
              <div style={{ textAlign: 'center', padding: '48px' }}>
                <Text style={{ color: colors.slateGrey, fontSize: '16px' }}>
                  No artists found matching your search criteria.
                </Text>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ArtistList; 