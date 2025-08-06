import React from 'react';
import { Row, Col, Typography, Card, Space, Divider } from 'antd';
import { StarOutlined, HeartOutlined, TrophyOutlined, TeamOutlined, GlobalOutlined, SafetyOutlined } from '@ant-design/icons';
import { colors } from '../assets/styles/theme';

const { Title, Text, Paragraph } = Typography;

const About = () => {
  const sectionStyle = {
    padding: '64px 24px',
    backgroundColor: colors.cream,
  };

  const cardStyle = {
    borderRadius: 12,
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    backgroundColor: colors.white,
    height: '100%',
    textAlign: 'center',
    padding: '32px 24px',
  };

  const iconStyle = {
    fontSize: '48px',
    color: colors.burnishedGold,
    marginBottom: '16px',
  };

  const valueCardStyle = {
    borderRadius: 12,
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    backgroundColor: colors.white,
    height: '100%',
    padding: '24px',
    border: `1px solid ${colors.burnishedGold}`,
  };

  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        background: `linear-gradient(135deg, ${colors.midnightBlue} 0%, ${colors.deepEmerald} 100%)`,
        color: colors.cream,
        padding: '80px 24px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Title level={1} style={{ color: colors.cream, marginBottom: 24, fontSize: '3.5rem' }}>
            About Our Gallery
          </Title>
          <Paragraph style={{ fontSize: '20px', color: colors.cream, lineHeight: '1.6' }}>
            We are passionate about connecting art lovers with exceptional contemporary artists, 
            creating meaningful experiences through beautiful and inspiring artworks.
          </Paragraph>
        </div>
      </section>

      {/* Mission Section */}
      <section style={sectionStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Row gutter={[48, 32]} align="middle">
            <Col xs={24} md={12}>
              <Title level={2} style={{ color: colors.charcoalBrown, marginBottom: 24 }}>
                Our Mission
              </Title>
              <Paragraph style={{ fontSize: '18px', lineHeight: '1.8', color: colors.charcoalBrown, marginBottom: 24 }}>
                To showcase exceptional contemporary art from talented artists around the world, 
                making beautiful and meaningful artworks accessible to art lovers and collectors.
              </Paragraph>
              <Paragraph style={{ fontSize: '16px', lineHeight: '1.8', color: colors.charcoalBrown }}>
                We believe that art has the power to transform spaces, inspire creativity, 
                and connect people across cultures and experiences. Our carefully curated collection 
                represents diverse perspectives and artistic styles, ensuring there's something 
                special for every art enthusiast.
              </Paragraph>
            </Col>
            
            <Col xs={24} md={12}>
              <Row gutter={[24, 24]}>
                <Col xs={12}>
                  <Card style={cardStyle}>
                    <StarOutlined style={iconStyle} />
                    <Title level={4} style={{ color: colors.charcoalBrown, marginBottom: 8 }}>
                      Curated Excellence
                    </Title>
                    <Text style={{ color: colors.slateGrey }}>
                      Handpicked artworks from emerging and established artists
                    </Text>
                  </Card>
                </Col>
                <Col xs={12}>
                  <Card style={cardStyle}>
                    <HeartOutlined style={iconStyle} />
                    <Title level={4} style={{ color: colors.charcoalBrown, marginBottom: 8 }}>
                      Passion for Art
                    </Title>
                    <Text style={{ color: colors.slateGrey }}>
                      Dedicated to promoting artistic expression and creativity
                    </Text>
                  </Card>
                </Col>
                <Col xs={12}>
                  <Card style={cardStyle}>
                    <TrophyOutlined style={iconStyle} />
                    <Title level={4} style={{ color: colors.charcoalBrown, marginBottom: 8 }}>
                      Quality Assured
                    </Title>
                    <Text style={{ color: colors.slateGrey }}>
                      Every artwork meets our high standards for quality
                    </Text>
                  </Card>
                </Col>
                <Col xs={12}>
                  <Card style={cardStyle}>
                    <TeamOutlined style={iconStyle} />
                    <Title level={4} style={{ color: colors.charcoalBrown, marginBottom: 8 }}>
                      Artist Support
                    </Title>
                    <Text style={{ color: colors.slateGrey }}>
                      Supporting artists in their creative journey
                    </Text>
                  </Card>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
      </section>

      {/* Values Section */}
      <section style={{ ...sectionStyle, backgroundColor: colors.white }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <Title level={2} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
              Our Values
            </Title>
            <Text style={{ color: colors.slateGrey, fontSize: '18px' }}>
              The principles that guide everything we do
            </Text>
          </div>

          <Row gutter={[32, 32]}>
            <Col xs={24} md={8}>
              <Card style={valueCardStyle}>
                <Title level={3} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
                  Authenticity
                </Title>
                <Paragraph style={{ color: colors.charcoalBrown, lineHeight: '1.6' }}>
                  We believe in the power of authentic artistic expression. Every artwork in our collection 
                  represents the genuine vision and creativity of its creator, ensuring that each piece 
                  tells a unique and meaningful story.
                </Paragraph>
              </Card>
            </Col>
            
            <Col xs={24} md={8}>
              <Card style={valueCardStyle}>
                <Title level={3} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
                  Diversity
                </Title>
                <Paragraph style={{ color: colors.charcoalBrown, lineHeight: '1.6' }}>
                  We celebrate diversity in artistic styles, perspectives, and backgrounds. Our collection 
                  includes works from artists of different cultures, experiences, and artistic approaches, 
                  creating a rich and inclusive gallery experience.
                </Paragraph>
              </Card>
            </Col>
            
            <Col xs={24} md={8}>
              <Card style={valueCardStyle}>
                <Title level={3} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
                  Excellence
                </Title>
                <Paragraph style={{ color: colors.charcoalBrown, lineHeight: '1.6' }}>
                  We maintain the highest standards of quality in everything we do. From the artworks 
                  we select to the service we provide, excellence is at the heart of our gallery's 
                  commitment to our artists and collectors.
                </Paragraph>
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      {/* Story Section */}
      <section style={sectionStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Row gutter={[48, 32]} align="middle">
            <Col xs={24} md={12}>
              <Title level={2} style={{ color: colors.charcoalBrown, marginBottom: 24 }}>
                Our Story
              </Title>
              <Paragraph style={{ fontSize: '16px', lineHeight: '1.8', color: colors.charcoalBrown, marginBottom: 24 }}>
                Founded with a passion for contemporary art, our gallery began as a small space 
                dedicated to showcasing local artists. Over the years, we've grown into a respected 
                destination for art lovers, expanding our collection to include artists from around the world.
              </Paragraph>
              <Paragraph style={{ fontSize: '16px', lineHeight: '1.8', color: colors.charcoalBrown, marginBottom: 24 }}>
                Today, we continue to build meaningful relationships with artists and collectors, 
                creating a community that celebrates creativity and artistic expression. Our commitment 
                to quality, authenticity, and exceptional service remains at the core of everything we do.
              </Paragraph>
            </Col>
            
            <Col xs={24} md={12}>
              <div style={{ 
                padding: '40px', 
                backgroundColor: colors.deepEmerald, 
                borderRadius: 12,
                color: colors.cream,
                textAlign: 'center',
              }}>
                <GlobalOutlined style={{ fontSize: '64px', marginBottom: '16px' }} />
                <Title level={3} style={{ color: colors.cream, marginBottom: 16 }}>
                  Global Reach, Local Heart
                </Title>
                <Text style={{ fontSize: '16px', lineHeight: '1.6' }}>
                  While we showcase artists from around the world, we maintain the personal touch 
                  and community spirit that makes our gallery special.
                </Text>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Commitment Section */}
      <section style={{ ...sectionStyle, backgroundColor: colors.deepEmerald }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <Title level={2} style={{ color: colors.cream, marginBottom: 24 }}>
            Our Commitment
          </Title>
          <Paragraph style={{ color: colors.cream, fontSize: '18px', lineHeight: '1.6', marginBottom: 32 }}>
            We are committed to providing an exceptional art experience for both artists and collectors. 
            From our carefully curated collection to our personalized service, we strive to make 
            art accessible, meaningful, and inspiring for everyone who visits our gallery.
          </Paragraph>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center' }}>
              <SafetyOutlined style={{ fontSize: '32px', color: colors.burnishedGold, marginBottom: '8px' }} />
              <Text style={{ color: colors.cream, display: 'block' }}>Secure Transactions</Text>
            </div>
            <div style={{ textAlign: 'center' }}>
              <TrophyOutlined style={{ fontSize: '32px', color: colors.burnishedGold, marginBottom: '8px' }} />
              <Text style={{ color: colors.cream, display: 'block' }}>Quality Guarantee</Text>
            </div>
            <div style={{ textAlign: 'center' }}>
              <TeamOutlined style={{ fontSize: '32px', color: colors.burnishedGold, marginBottom: '8px' }} />
              <Text style={{ color: colors.cream, display: 'block' }}>Artist Support</Text>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 