import React, { useState } from 'react';
import { Card, Tag, Typography, Space, Button } from 'antd';
import { EyeOutlined, HeartOutlined, HeartFilled } from '@ant-design/icons';
import { colors } from '../assets/styles/theme';
import { getCategoryColor, truncateText } from '../utils/helpers';

const { Meta } = Card;
const { Title, Text } = Typography;

const ArtworkCard = ({ artwork, onView, onFavorite, isFavorited = false }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const cardStyle = {
    borderRadius: 12,
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '1px solid transparent',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
      border: `1px solid ${colors.burnishedGold}`,
    },
  };

  const imageStyle = {
    height: 300,
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'scale(1.05)',
    },
  };

  const placeholderStyle = {
    height: 300,
    backgroundColor: colors.cream,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: colors.slateGrey,
  };

  const tagStyle = {
    backgroundColor: getCategoryColor(artwork.category),
    color: colors.white,
    border: 'none',
    borderRadius: 6,
    fontWeight: 500,
  };

  const priceStyle = {
    color: colors.burnishedGold,
    fontSize: '18px',
    fontWeight: 'bold',
  };

  const artistStyle = {
    color: colors.slateGrey,
    fontSize: '14px',
    fontStyle: 'italic',
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onFavorite && onFavorite(artwork.id);
  };

  return (
    <Card
      hoverable
      style={cardStyle}
      cover={
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          {!imageError ? (
            <img
              alt={artwork.title}
              src={artwork.image_url || artwork.imageUrl}
              style={imageStyle}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          ) : (
            <div style={placeholderStyle}>
              <Text>Image not available</Text>
            </div>
          )}
          
          {/* Overlay with actions */}
          <div
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              display: 'flex',
              gap: 8,
            }}
          >
            <Button
              type="text"
              icon={isFavorited ? <HeartFilled /> : <HeartOutlined />}
              onClick={handleFavoriteClick}
              style={{
                color: isFavorited ? colors.imperialRed : colors.white,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                border: 'none',
              }}
            />
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => onView && onView(artwork)}
              style={{
                color: colors.white,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                border: 'none',
              }}
            />
          </div>
        </div>
      }
      onClick={() => onView && onView(artwork)}
    >
      <Meta
        title={
          <div style={{ marginBottom: 8 }}>
            <Title level={4} style={{ color: colors.charcoalBrown, margin: 0 }}>
              {artwork.title}
            </Title>
            <Text style={artistStyle}>
              by {artwork.artist?.name || artwork.artist || 'Unknown Artist'}
            </Text>
          </div>
        }
        description={
          <div>
            <div style={{ marginBottom: 12 }}>
              <Space wrap>
                <Tag style={tagStyle}>
                  {artwork.category}
                </Tag>
                {artwork.medium && (
                  <Tag style={{ backgroundColor: colors.deepEmerald, color: colors.white, border: 'none' }}>
                    {artwork.medium}
                  </Tag>
                )}
              </Space>
            </div>
            
            <div style={{ marginBottom: 12 }}>
              <Text style={{ color: colors.slateGrey, fontSize: '14px' }}>
                {truncateText(artwork.description, 80)}
              </Text>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={priceStyle}>
                ${artwork.price?.toLocaleString() || '0'}
              </Text>
              <Text style={{ color: colors.slateGrey, fontSize: '12px' }}>
                {artwork.year_created || artwork.year}
              </Text>
            </div>
          </div>
        }
      />
    </Card>
  );
};

export default ArtworkCard; 