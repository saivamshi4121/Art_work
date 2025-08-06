import React from 'react';
import { Layout, Row, Col, Typography, Divider, Button } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined, InstagramOutlined, FacebookOutlined, TwitterOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { colors } from '../assets/styles/theme';

const { Footer: AntFooter } = Layout;
const { Title, Text, Link } = Typography;

const Footer = () => {
  const navigate = useNavigate();

  const footerStyle = {
    background: 'linear-gradient(135deg, #0A1128 0%, #1a2a4a 100%)',
    color: colors.creamyOffWhite,
    padding: '80px 24px 40px',
    marginTop: 'auto',
    position: 'relative',
    overflow: 'hidden',
  };

  const footerOverlay = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 20% 80%, rgba(191, 161, 111, 0.1) 0%, transparent 50%)',
    pointerEvents: 'none',
  };

  const sectionStyle = {
    marginBottom: '32px',
  };

  const linkStyle = {
    color: colors.creamyOffWhite,
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    display: 'block',
    padding: '8px 0',
    fontSize: '15px',
    opacity: 0.9,
    '&:hover': {
      color: colors.mutedGold,
      opacity: 1,
      transform: 'translateX(8px)',
    },
  };

  const iconStyle = {
    fontSize: '18px',
    marginRight: '12px',
    color: colors.mutedGold,
    background: 'rgba(191, 161, 111, 0.1)',
    padding: '8px',
    borderRadius: '50%',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const socialIconStyle = {
    fontSize: '20px',
    marginRight: '16px',
    color: colors.creamyOffWhite,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    background: 'rgba(240, 240, 216, 0.1)',
    padding: '12px',
    borderRadius: '50%',
    width: '44px',
    height: '44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&:hover': {
      color: colors.mutedGold,
      background: 'rgba(191, 161, 111, 0.2)',
      transform: 'translateY(-3px)',
    },
  };

  const contactItemStyle = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '16px',
    padding: '12px 16px',
    background: 'rgba(240, 240, 216, 0.05)',
    borderRadius: '12px',
    border: '1px solid rgba(240, 240, 216, 0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'rgba(240, 240, 216, 0.08)',
      border: '1px solid rgba(191, 161, 111, 0.3)',
      transform: 'translateX(4px)',
    },
  };

  return (
    <AntFooter style={footerStyle}>
      <div style={footerOverlay} />
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <Row gutter={[48, 48]}>
          {/* Gallery Info */}
          <Col xs={24} sm={12} md={8}>
            <div style={sectionStyle}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(45deg, #BFA16F, #F4C2C2)',
                  borderRadius: '12px',
                  marginRight: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '20px', color: '#0A1128', fontWeight: 'bold' }}>A</span>
                </div>
                <Title level={3} style={{ 
                  color: colors.creamyOffWhite, 
                  margin: 0, 
                  fontWeight: 700,
                  fontSize: '24px',
                }}>
                  Art Gallery
                </Title>
              </div>
              <Text style={{ 
                color: colors.creamyOffWhite, 
                lineHeight: '1.8', 
                opacity: 0.9,
                fontSize: '16px',
                marginBottom: '24px',
                display: 'block',
              }}>
                Showcasing exceptional contemporary art from emerging and established artists. 
                Discover unique pieces that inspire and transform spaces.
              </Text>
              <Button
                type="primary"
                size="large"
                onClick={() => navigate('/contact')}
                style={{
                  background: 'linear-gradient(45deg, #BFA16F, #F4C2C2)',
                  border: 'none',
                  borderRadius: '12px',
                  height: '48px',
                  padding: '0 24px',
                  fontWeight: 600,
                  boxShadow: '0 4px 15px rgba(191, 161, 111, 0.3)',
                }}
              >
                Get in Touch
                <ArrowRightOutlined style={{ marginLeft: 8 }} />
              </Button>
            </div>
          </Col>

          {/* Quick Links */}
          <Col xs={24} sm={12} md={4}>
            <div style={sectionStyle}>
              <Title level={4} style={{ 
                color: colors.creamyOffWhite, 
                marginBottom: '24px',
                fontWeight: 600,
                fontSize: '18px',
                position: 'relative',
              }}>
                Quick Links
                <div style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  width: '40px',
                  height: '3px',
                  background: 'linear-gradient(45deg, #BFA16F, #F4C2C2)',
                  borderRadius: '2px',
                }} />
              </Title>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <Link 
                  style={linkStyle} 
                  onClick={() => navigate('/')}
                >
                  Home
                </Link>
                <Link 
                  style={linkStyle} 
                  onClick={() => navigate('/gallery')}
                >
                  Gallery
                </Link>
                <Link 
                  style={linkStyle} 
                  onClick={() => navigate('/artists')}
                >
                  Artists
                </Link>
                <Link 
                  style={linkStyle} 
                  onClick={() => navigate('/about')}
                >
                  About
                </Link>
                <Link 
                  style={linkStyle} 
                  onClick={() => navigate('/contact')}
                >
                  Contact
                </Link>
              </div>
            </div>
          </Col>

          {/* Contact Info */}
          <Col xs={24} sm={12} md={6}>
            <div style={sectionStyle}>
              <Title level={4} style={{ 
                color: colors.creamyOffWhite, 
                marginBottom: '24px',
                fontWeight: 600,
                fontSize: '18px',
                position: 'relative',
              }}>
                Contact
                <div style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  width: '40px',
                  height: '3px',
                  background: 'linear-gradient(45deg, #BFA16F, #F4C2C2)',
                  borderRadius: '2px',
                }} />
              </Title>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={contactItemStyle}>
                  <MailOutlined style={iconStyle} />
                  <Text style={{ color: colors.creamyOffWhite, opacity: 0.9, fontSize: '15px' }}>
                    info@artgallery.com
                  </Text>
                </div>
                <div style={contactItemStyle}>
                  <PhoneOutlined style={iconStyle} />
                  <Text style={{ color: colors.creamyOffWhite, opacity: 0.9, fontSize: '15px' }}>
                    (555) 123-4567
                  </Text>
                </div>
                <div style={contactItemStyle}>
                  <EnvironmentOutlined style={iconStyle} />
                  <Text style={{ color: colors.creamyOffWhite, opacity: 0.9, fontSize: '15px' }}>
                    123 Art Street<br />
                    Creative District<br />
                    New York, NY 10001
                  </Text>
                </div>
              </div>
            </div>
          </Col>

          {/* Social Media */}
          <Col xs={24} sm={12} md={6}>
            <div style={sectionStyle}>
              <Title level={4} style={{ 
                color: colors.creamyOffWhite, 
                marginBottom: '24px',
                fontWeight: 600,
                fontSize: '18px',
                position: 'relative',
              }}>
                Follow Us
                <div style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  width: '40px',
                  height: '3px',
                  background: 'linear-gradient(45deg, #BFA16F, #F4C2C2)',
                  borderRadius: '2px',
                }} />
              </Title>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px', gap: '8px' }}>
                <div style={socialIconStyle}>
                  <InstagramOutlined />
                </div>
                <div style={socialIconStyle}>
                  <FacebookOutlined />
                </div>
                <div style={socialIconStyle}>
                  <TwitterOutlined />
                </div>
              </div>
              <Text style={{ 
                color: colors.creamyOffWhite, 
                fontSize: '15px', 
                opacity: 0.9,
                lineHeight: '1.6',
              }}>
                Stay updated with our latest exhibitions and artist features.
              </Text>
            </div>
          </Col>
        </Row>

        <Divider style={{ 
          borderColor: 'rgba(191, 161, 111, 0.3)', 
          margin: '48px 0 24px',
          borderWidth: '1px',
        }} />

        {/* Copyright */}
        <Row justify="space-between" align="middle">
          <Col xs={24} sm={12}>
            <Text style={{ 
              color: colors.creamyOffWhite, 
              fontSize: '14px', 
              opacity: 0.7,
            }}>
              © 2024 Art Gallery. All rights reserved.
            </Text>
          </Col>
          <Col xs={24} sm={12} style={{ textAlign: 'right' }}>
            <Text style={{ 
              color: colors.creamyOffWhite, 
              fontSize: '14px', 
              opacity: 0.7,
            }}>
              Designed with ❤️ for art lovers
            </Text>
          </Col>
        </Row>
      </div>
    </AntFooter>
  );
};

export default Footer; 