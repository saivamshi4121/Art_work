import React, { useState, useEffect } from 'react';
import { Row, Col, Typography, Button, Card, Space, Divider, Spin, Alert } from 'antd';
import { ArrowRightOutlined, StarOutlined, UserOutlined, PictureOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { colors } from '../assets/styles/theme';
import { supabaseHelpers } from '../utils/supabase';
import ArtworkCard from '../components/ArtworkCard';
import CustomButton from '../components/CustomButton';

const { Title, Text, Paragraph } = Typography;

const Home = ({ onViewArtwork, onFavoriteArtwork, favoritedArtworks = [] }) => {
  const navigate = useNavigate();
  const [featuredArtworks, setFeaturedArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadFeaturedArtworks();
  }, []);

  const loadFeaturedArtworks = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load artworks from database and take the first 6 as featured
      const artworksData = await supabaseHelpers.getArtworks();
      setFeaturedArtworks(artworksData?.slice(0, 6) || []);

    } catch (err) {
      console.error('Error loading featured artworks:', err);
      setError('Failed to load featured artworks. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const heroStyle = {
    position: 'relative',
    color: colors.creamyOffWhite,
    padding: '80px 24px',
    textAlign: 'center',
    overflow: 'hidden',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const videoStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: 0,
  };

  const heroOverlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(10, 17, 40, 0.6)',
    zIndex: 1,
  };

  const heroContentStyle = {
    position: 'relative',
    zIndex: 2,
    maxWidth: '800px',
    margin: '0 auto',
    animation: 'fadeInUp 1s ease-out',
  };

  const sectionStyle = {
    padding: '64px 24px',
    backgroundColor: colors.creamyOffWhite,
  };

  const cardStyle = {
    borderRadius: 12,
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    backgroundColor: colors.white,
    height: '100%',
  };

  const featureCardStyle = {
    textAlign: 'center',
    padding: '32px 24px',
    borderRadius: 12,
    backgroundColor: colors.white,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    height: '100%',
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
    },
  };

  const iconStyle = {
    fontSize: '48px',
    color: colors.mutedGold,
    marginBottom: '16px',
  };

  const isArtworkFavorited = (artworkId) => {
    return favoritedArtworks.includes(artworkId);
  };

  return (
    <div>
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }

          .floating-element {
            animation: float 3s ease-in-out infinite;
          }

          .gradient-text {
            background: linear-gradient(45deg, #BFA16F, #F4C2C2, #BFA16F);
            background-size: 200% 200%;
            animation: gradientShift 3s ease infinite;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
        `}
      </style>

      {/* Hero Section with Video Background */}
      <section style={heroStyle}>
        <video
          autoPlay
          muted
          loop
          playsInline
          style={videoStyle}
        >
          <source src={require('../assets/bannervideo.mp4')} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div style={heroOverlayStyle} />
        <div style={heroContentStyle}>
          <Title 
            level={1} 
            style={{ 
              color: colors.creamyOffWhite, 
              marginBottom: 24, 
              fontSize: '3.5rem',
              textShadow: '0 4px 8px rgba(0, 0, 0, 0.5)',
            }}
            className="floating-element"
          >
            Discover Exceptional Art
          </Title>
          <Paragraph 
            style={{ 
              fontSize: '20px', 
              color: colors.creamyOffWhite, 
              marginBottom: 32, 
              lineHeight: '1.6',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
            }}
            className="floating-element"
          >
            Explore a curated collection of contemporary artworks from talented artists. 
            Each piece tells a unique story and brings beauty to your space.
          </Paragraph>
          <Space size="large" className="floating-element">
            <CustomButton
              variant="gold"
              size="large"
              onClick={() => navigate('/gallery')}
              style={{ 
                fontSize: '18px', 
                padding: '12px 32px',
                background: 'linear-gradient(45deg, #BFA16F, #F4C2C2)',
                border: 'none',
                boxShadow: '0 4px 15px rgba(191, 161, 111, 0.4)',
                transition: 'all 0.3s ease',
              }}
            >
              Explore Gallery
              <ArrowRightOutlined style={{ marginLeft: 8 }} />
            </CustomButton>
            <CustomButton
              variant="outline"
              size="large"
              onClick={() => navigate('/artists')}
              style={{ 
                fontSize: '18px', 
                padding: '12px 32px',
                border: '2px solid rgba(240, 240, 216, 0.8)',
                color: colors.creamyOffWhite,
                background: 'rgba(240, 240, 216, 0.1)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
              }}
            >
              Meet Artists
            </CustomButton>
          </Space>
        </div>
      </section>

      {/* Featured Artworks */}
      <section style={sectionStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <Title 
              level={2} 
              style={{ 
                color: colors.deepSapphireBlue, 
                marginBottom: 16,
                fontSize: '2.5rem',
                fontWeight: 700,
              }}
            >
              Featured Artworks
            </Title>
            <Text style={{ color: '#666666', fontSize: '18px', lineHeight: '1.6' }}>
              Handpicked pieces that showcase the diversity and talent of our artists
            </Text>
          </div>

          {loading && (
            <Spin tip="Loading featured artworks..." style={{ margin: '50px auto' }}>
              <Alert
                message="Loading featured artworks..."
                description="Please wait while we fetch the latest featured artworks."
                type="info"
                showIcon
              />
            </Spin>
          )}

          {error && (
            <Alert
              message="Error"
              description={error}
              type="error"
              showIcon
              style={{ margin: '50px auto' }}
            />
          )}

          {!loading && !error && (
            <Row gutter={[32, 32]}>
              {featuredArtworks.map(artwork => (
                <Col xs={24} sm={12} md={8} key={artwork.id}>
                  <ArtworkCard
                    artwork={artwork}
                    onView={onViewArtwork}
                    onFavorite={onFavoriteArtwork}
                    isFavorited={isArtworkFavorited(artwork.id)}
                  />
                </Col>
              ))}
            </Row>
          )}

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <CustomButton
              variant="gold"
              size="large"
              onClick={() => navigate('/gallery')}
              style={{
                background: 'linear-gradient(45deg, #BFA16F, #F4C2C2)',
                border: 'none',
                boxShadow: '0 4px 15px rgba(191, 161, 111, 0.4)',
                color: '#FFFFFF',
                fontWeight: 600,
              }}
            >
              View All Artworks
              <ArrowRightOutlined style={{ marginLeft: 8 }} />
            </CustomButton>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={{ ...sectionStyle, backgroundColor: colors.white }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Row gutter={[48, 32]} align="middle">
            <Col xs={24} md={12}>
              <Title 
                level={2} 
                style={{ 
                  color: colors.deepSapphireBlue, 
                  marginBottom: 24,
                  fontSize: '2.5rem',
                  fontWeight: 700,
                }}
              >
                About Our Gallery
              </Title>
              <Paragraph style={{ fontSize: '16px', lineHeight: '1.8', color: '#666666', marginBottom: 24 }}>
                We are passionate about connecting art lovers with exceptional contemporary artists. 
                Our gallery showcases a diverse collection of paintings, sculptures, and mixed media works 
                that reflect the creativity and vision of talented artists from around the world.
              </Paragraph>
              <Paragraph style={{ fontSize: '16px', lineHeight: '1.8', color: '#666666', marginBottom: 32 }}>
                Whether you're a seasoned collector or just beginning your art journey, 
                we're here to help you discover pieces that resonate with your personal style and space.
              </Paragraph>
              <CustomButton
                variant="outline"
                size="large"
                onClick={() => navigate('/about')}
                style={{
                  border: '2px solid #0A1128',
                  color: '#0A1128',
                  background: 'rgba(10, 17, 40, 0.05)',
                  fontWeight: 600,
                }}
              >
                Learn More About Us
              </CustomButton>
            </Col>
            
            <Col xs={24} md={12}>
              <Row gutter={[24, 24]}>
                <Col xs={12}>
                  <Card style={featureCardStyle}>
                    <StarOutlined style={iconStyle} />
                    <Title level={4} style={{ color: colors.deepSapphireBlue, marginBottom: 8, fontWeight: 600 }}>
                      Curated Collection
                    </Title>
                    <Text style={{ color: '#666666', lineHeight: '1.6' }}>
                      Handpicked artworks from emerging and established artists
                    </Text>
                  </Card>
                </Col>
                <Col xs={12}>
                  <Card style={featureCardStyle}>
                    <UserOutlined style={iconStyle} />
                    <Title level={4} style={{ color: colors.deepSapphireBlue, marginBottom: 8, fontWeight: 600 }}>
                      Artist Stories
                    </Title>
                    <Text style={{ color: '#666666', lineHeight: '1.6' }}>
                      Connect with the creators behind each unique piece
                    </Text>
                  </Card>
                </Col>
                <Col xs={12}>
                  <Card style={featureCardStyle}>
                    <PictureOutlined style={iconStyle} />
                    <Title level={4} style={{ color: colors.deepSapphireBlue, marginBottom: 8, fontWeight: 600 }}>
                      Quality Assured
                    </Title>
                    <Text style={{ color: '#666666', lineHeight: '1.6' }}>
                      Every artwork meets our high standards for quality and authenticity
                    </Text>
                  </Card>
                </Col>
                <Col xs={12}>
                  <Card style={featureCardStyle}>
                    <ArrowRightOutlined style={iconStyle} />
                    <Title level={4} style={{ color: colors.deepSapphireBlue, marginBottom: 8, fontWeight: 600 }}>
                      Easy Experience
                    </Title>
                    <Text style={{ color: '#666666', lineHeight: '1.6' }}>
                      Simple browsing, secure purchasing, and reliable shipping
                    </Text>
                  </Card>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
      </section>

      {/* Newsletter Section */}
      <section style={{ 
        ...sectionStyle, 
        background: 'linear-gradient(135deg, #0A1128 0%, #BFA16F 100%)',
        backgroundSize: '200% 200%',
        animation: 'gradientShift 8s ease infinite',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <Title 
            level={2} 
            style={{ 
              color: colors.creamyOffWhite, 
              marginBottom: 16,
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
              fontSize: '2.5rem',
              fontWeight: 700,
            }}
          >
            Stay Updated
          </Title>
          <Paragraph style={{ color: colors.creamyOffWhite, fontSize: '18px', marginBottom: 32, lineHeight: '1.6' }}>
            Subscribe to our newsletter for the latest exhibitions, artist features, and exclusive offers.
          </Paragraph>
          <CustomButton
            variant="gold"
            size="large"
            onClick={() => navigate('/contact')}
            style={{ 
              fontSize: '18px', 
              padding: '12px 32px',
              background: 'linear-gradient(45deg, #BFA16F, #F4C2C2)',
              border: 'none',
              boxShadow: '0 4px 15px rgba(191, 161, 111, 0.4)',
              color: '#FFFFFF',
              fontWeight: 600,
            }}
          >
            Get in Touch
          </CustomButton>
        </div>
      </section>
    </div>
  );
};

export default Home; 