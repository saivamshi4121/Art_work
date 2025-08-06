import React, { useState } from 'react';
import { Row, Col, Typography, Form, Input, Button, Card, Space, message } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined, ClockCircleOutlined, SendOutlined } from '@ant-design/icons';
import { colors } from '../assets/styles/theme';
import CustomButton from '../components/CustomButton';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const Contact = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      message.success('Thank you for your message! We will get back to you soon.');
      form.resetFields();
    } catch (error) {
      message.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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
  };

  const contactInfoStyle = {
    padding: '32px',
    backgroundColor: colors.deepEmerald,
    color: colors.cream,
    borderRadius: 12,
    height: '100%',
  };

  const iconStyle = {
    fontSize: '24px',
    color: colors.burnishedGold,
    marginRight: '12px',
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
            Get in Touch
          </Title>
          <Paragraph style={{ fontSize: '20px', color: colors.cream, lineHeight: '1.6' }}>
            Have questions about our artworks or artists? We'd love to hear from you. 
            Send us a message and we'll respond as soon as possible.
          </Paragraph>
        </div>
      </section>

      {/* Contact Form Section */}
      <section style={sectionStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Row gutter={[48, 32]}>
            {/* Contact Form */}
            <Col xs={24} lg={14}>
              <Card style={cardStyle}>
                <Title level={2} style={{ color: colors.charcoalBrown, marginBottom: 32 }}>
                  Send us a Message
                </Title>
                
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={handleSubmit}
                  requiredMark={false}
                >
                  <Row gutter={[16, 16]}>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        name="firstName"
                        label="First Name"
                        rules={[{ required: true, message: 'Please enter your first name' }]}
                      >
                        <Input 
                          size="large" 
                          placeholder="Your first name"
                          style={{ borderRadius: 8 }}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        name="lastName"
                        label="Last Name"
                        rules={[{ required: true, message: 'Please enter your last name' }]}
                      >
                        <Input 
                          size="large" 
                          placeholder="Your last name"
                          style={{ borderRadius: 8 }}
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Form.Item
                    name="email"
                    label="Email Address"
                    rules={[
                      { required: true, message: 'Please enter your email address' },
                      { type: 'email', message: 'Please enter a valid email address' }
                    ]}
                  >
                    <Input 
                      size="large" 
                      placeholder="your.email@example.com"
                      style={{ borderRadius: 8 }}
                    />
                  </Form.Item>

                  <Form.Item
                    name="phone"
                    label="Phone Number (Optional)"
                  >
                    <Input 
                      size="large" 
                      placeholder="Your phone number"
                      style={{ borderRadius: 8 }}
                    />
                  </Form.Item>

                  <Form.Item
                    name="subject"
                    label="Subject"
                    rules={[{ required: true, message: 'Please enter a subject' }]}
                  >
                    <Input 
                      size="large" 
                      placeholder="What is this regarding?"
                      style={{ borderRadius: 8 }}
                    />
                  </Form.Item>

                  <Form.Item
                    name="message"
                    label="Message"
                    rules={[{ required: true, message: 'Please enter your message' }]}
                  >
                    <TextArea 
                      rows={6}
                      placeholder="Tell us about your inquiry..."
                      style={{ borderRadius: 8 }}
                    />
                  </Form.Item>

                  <Form.Item>
                    <CustomButton
                      type="primary"
                      htmlType="submit"
                      variant="gold"
                      size="large"
                      loading={loading}
                      icon={<SendOutlined />}
                      style={{ width: '100%' }}
                    >
                      Send Message
                    </CustomButton>
                  </Form.Item>
                </Form>
              </Card>
            </Col>

            {/* Contact Information */}
            <Col xs={24} lg={10}>
              <div style={contactInfoStyle}>
                <Title level={2} style={{ color: colors.cream, marginBottom: 32 }}>
                  Contact Information
                </Title>

                <Space direction="vertical" size="large" style={{ width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                      <MailOutlined style={iconStyle} />
                      <Text strong style={{ color: colors.cream, fontSize: '16px' }}>
                        Email
                      </Text>
                    </div>
                    <Text style={{ color: colors.cream, fontSize: '14px', marginLeft: 36 }}>
                      info@artgallery.com
                    </Text>
                    <Text style={{ color: colors.cream, fontSize: '14px', marginLeft: 36, display: 'block' }}>
                      sales@artgallery.com
                    </Text>
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                      <PhoneOutlined style={iconStyle} />
                      <Text strong style={{ color: colors.cream, fontSize: '16px' }}>
                        Phone
                      </Text>
                    </div>
                    <Text style={{ color: colors.cream, fontSize: '14px', marginLeft: 36 }}>
                      (555) 123-4567
                    </Text>
                    <Text style={{ color: colors.cream, fontSize: '14px', marginLeft: 36, display: 'block' }}>
                      (555) 123-4568
                    </Text>
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                      <EnvironmentOutlined style={iconStyle} />
                      <Text strong style={{ color: colors.cream, fontSize: '16px' }}>
                        Address
                      </Text>
                    </div>
                    <Text style={{ color: colors.cream, fontSize: '14px', marginLeft: 36, lineHeight: '1.4' }}>
                      123 Art Street<br />
                      Creative District<br />
                      New York, NY 10001
                    </Text>
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                      <ClockCircleOutlined style={iconStyle} />
                      <Text strong style={{ color: colors.cream, fontSize: '16px' }}>
                        Hours
                      </Text>
                    </div>
                    <div style={{ marginLeft: 36 }}>
                      <Text style={{ color: colors.cream, fontSize: '14px', display: 'block' }}>
                        Tuesday - Friday: 10:00 AM - 6:00 PM
                      </Text>
                      <Text style={{ color: colors.cream, fontSize: '14px', display: 'block' }}>
                        Saturday: 11:00 AM - 5:00 PM
                      </Text>
                      <Text style={{ color: colors.cream, fontSize: '14px', display: 'block' }}>
                        Sunday - Monday: Closed
                      </Text>
                    </div>
                  </div>
                </Space>

                <div style={{ marginTop: 32, padding: '20px', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 8 }}>
                  <Text style={{ color: colors.cream, fontSize: '14px', lineHeight: '1.6' }}>
                    <strong>Appointments:</strong> We welcome private appointments outside of regular hours. 
                    Please contact us to schedule a visit.
                  </Text>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ ...sectionStyle, backgroundColor: colors.white }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <Title level={2} style={{ color: colors.charcoalBrown, marginBottom: 16 }}>
            Frequently Asked Questions
          </Title>
          <Text style={{ color: colors.slateGrey, fontSize: '18px', marginBottom: 48 }}>
            Common questions about our gallery and services
          </Text>

          <Row gutter={[32, 24]}>
            <Col xs={24} md={12}>
              <Card style={cardStyle}>
                <Title level={4} style={{ color: colors.charcoalBrown, marginBottom: 12 }}>
                  How do I purchase artwork?
                </Title>
                <Text style={{ color: colors.slateGrey, lineHeight: '1.6' }}>
                  You can purchase artwork directly through our website or by contacting us. 
                  We offer secure payment options and worldwide shipping.
                </Text>
              </Card>
            </Col>
            
            <Col xs={24} md={12}>
              <Card style={cardStyle}>
                <Title level={4} style={{ color: colors.charcoalBrown, marginBottom: 12 }}>
                  Do you ship internationally?
                </Title>
                <Text style={{ color: colors.slateGrey, lineHeight: '1.6' }}>
                  Yes, we ship to most countries worldwide. Shipping costs and delivery times 
                  vary by location and artwork size.
                </Text>
              </Card>
            </Col>
            
            <Col xs={24} md={12}>
              <Card style={cardStyle}>
                <Title level={4} style={{ color: colors.charcoalBrown, marginBottom: 12 }}>
                  Can I commission custom artwork?
                </Title>
                <Text style={{ color: colors.slateGrey, lineHeight: '1.6' }}>
                  Many of our artists accept commissions. Contact us with your requirements 
                  and we'll connect you with the right artist.
                </Text>
              </Card>
            </Col>
            
            <Col xs={24} md={12}>
              <Card style={cardStyle}>
                <Title level={4} style={{ color: colors.charcoalBrown, marginBottom: 12 }}>
                  What is your return policy?
                </Title>
                <Text style={{ color: colors.slateGrey, lineHeight: '1.6' }}>
                  We offer a 30-day return policy for most artworks. Please contact us 
                  within 30 days of delivery for return arrangements.
                </Text>
              </Card>
            </Col>
          </Row>
        </div>
      </section>
    </div>
  );
};

export default Contact; 