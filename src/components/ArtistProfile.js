import React from 'react';
import { Card, Avatar, Typography, Tag, Divider, Row, Col, Space, Button } from 'antd';
import { EnvironmentOutlined, MailOutlined, GlobalOutlined, TrophyOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { colors } from '../assets/styles/theme';
import { filterArtworksByArtist } from '../utils/helpers';
import ArtworkCard from './ArtworkCard';

const { Title, Text, Paragraph } = Typography;

const ArtistProfile = ({ artist, artworks, onViewArtwork, onFavoriteArtwork, favoritedArtworks = [] }) => {
  const navigate = useNavigate();
  
  const artistArtworks = filterArtworksByArtist(artworks, artist.id);

  const cardStyle = {
    borderRadius: 12,
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    backgroundColor: colors.white,
  };

  const avatarStyle = {
    width: 120,
    height: 120,
    border: `4px solid ${colors.burnishedGold}`,
  };

  const tagStyle = {
    backgroundColor: colors.burnishedGold,
    color: colors.white,
    border: 'none',
    borderRadius: 6,
    fontWeight: 500,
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

  const isArtworkFavorited = (artworkId) => {
    return favoritedArtworks.includes(artworkId);
  };

  return (
    <div style={{ padding: '24px', backgroundColor: colors.cream, minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Artist Header */}
        <Card style={cardStyle}>
          <Row gutter={[32, 24]} align="middle">
            <Col xs={24} md={8} style={{ textAlign: 'center' }}>
              <Avatar
                size={120}
                src={artist.imageUrl}
                style={avatarStyle}
              />
            </Col>
            
            <Col xs={24} md={16}>
              <Title level={2} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
                {artist.name}
              </Title>
              
              <div style={{ marginBottom: 16 }}>
                <Space wrap>
                  {artist.specialties.map(specialty => (
                    <Tag key={specialty} style={specialtyTagStyle}>
                      {specialty}
                    </Tag>
                  ))}
                </Space>
              </div>

              <div style={{ marginBottom: 16 }}>
                <Space direction="vertical" size="small">
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <EnvironmentOutlined style={iconStyle} />
                    <Text style={{ color: colors.slateGrey }}>
                      {artist.location}
                    </Text>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <TrophyOutlined style={iconStyle} />
                    <Text style={{ color: colors.slateGrey }}>
                      {artist.education}
                    </Text>
                  </div>
                </Space>
              </div>

              <Space>
                <Button
                  type="primary"
                  icon={<MailOutlined />}
                  style={{
                    backgroundColor: colors.burnishedGold,
                    borderColor: colors.burnishedGold,
                  }}
                  onClick={() => window.open(`mailto:${artist.email}`)}
                >
                  Contact Artist
                </Button>
                
                {artist.website && (
                  <Button
                    icon={<GlobalOutlined />}
                    onClick={() => window.open(artist.website, '_blank')}
                    style={{
                      borderColor: colors.imperialRed,
                      color: colors.imperialRed,
                    }}
                  >
                    Visit Website
                  </Button>
                )}
              </Space>
            </Col>
          </Row>
        </Card>

        {/* Artist Bio */}
        <Card style={{ ...cardStyle, marginTop: 24 }}>
          <Title level={3} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
            About {artist.name}
          </Title>
          <Paragraph style={{ fontSize: '16px', lineHeight: '1.8', color: colors.charcoalBrown }}>
            {artist.bio}
          </Paragraph>
        </Card>

        {/* Recent Exhibitions */}
        {artist.exhibitions && artist.exhibitions.length > 0 && (
          <Card style={{ ...cardStyle, marginTop: 24 }}>
            <Title level={3} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
              Recent Exhibitions
            </Title>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {artist.exhibitions.map((exhibition, index) => (
                <div key={index} style={{ 
                  padding: '12px 16px', 
                  backgroundColor: colors.cream, 
                  borderRadius: 8,
                  border: `1px solid ${colors.burnishedGold}`,
                }}>
                  <Text style={{ color: colors.charcoalBrown, fontWeight: 500 }}>
                    {exhibition}
                  </Text>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Artist's Artworks */}
        {artistArtworks.length > 0 && (
          <Card style={{ ...cardStyle, marginTop: 24 }}>
            <Title level={3} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
              Artworks by {artist.name}
            </Title>
            
            <Row gutter={[24, 24]}>
              {artistArtworks.slice(0, 6).map(artwork => (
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

            {artistArtworks.length > 6 && (
              <div style={{ textAlign: 'center', marginTop: 24 }}>
                <Button
                  type="primary"
                  size="large"
                  onClick={() => navigate('/gallery', { state: { artistFilter: artist.id } })}
                  style={{
                    backgroundColor: colors.burnishedGold,
                    borderColor: colors.burnishedGold,
                  }}
                >
                  View All Artworks by {artist.name}
                </Button>
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
};

export default ArtistProfile; 