import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Form, 
  Input, 
  Button, 
  Switch, 
  Select, 
  InputNumber, 
  Typography, 
  Divider, 
  Row, 
  Col, 
  message, 
  Space,
  Upload,
  Avatar,
  Tabs,
  Alert,
  Tag
} from 'antd';
import { 
  SaveOutlined, 
  UploadOutlined, 
  UserOutlined, 
  SettingOutlined,
  SecurityScanOutlined,
  BellOutlined,
  GlobalOutlined,
  PictureOutlined
} from '@ant-design/icons';
import './AdminSettings.css';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;
const { TabPane } = Tabs;

const AdminSettings = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [logoFile, setLogoFile] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    fetchCurrentUser();
    loadSettings();
  }, []);

  const fetchCurrentUser = () => {
    const user = localStorage.getItem('adminUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
  };

  const loadSettings = () => {
    // Load saved settings from localStorage or API
    const savedSettings = localStorage.getItem('adminSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      form.setFieldsValue(settings);
    }
  };

  const handleSaveSettings = async (values) => {
    try {
      setLoading(true);
      
      // Save settings to localStorage (in real app, save to API)
      localStorage.setItem('adminSettings', JSON.stringify(values));
      
      message.success('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
      message.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleLogoUpload = (info) => {
    if (info.file.status === 'done') {
      setLogoFile(info.file.originFileObj);
      message.success('Logo uploaded successfully');
    }
  };

  const handlePasswordChange = async (values) => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      
      const response = await fetch('http://localhost:5000/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(values)
      });

      if (response.ok) {
        message.success('Password changed successfully');
        form.resetFields(['currentPassword', 'newPassword', 'confirmPassword']);
      } else {
        message.error('Failed to change password');
      }
    } catch (error) {
      console.error('Error changing password:', error);
      message.error('Error changing password');
    } finally {
      setLoading(false);
    }
  };

  const generalSettings = (
    <div className="settings-section">
      <Title level={4}>General Settings</Title>
      <Paragraph type="secondary">
        Configure your gallery's basic information and appearance.
      </Paragraph>
      
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSaveSettings}
        initialValues={{
          galleryName: 'Client Art Gallery',
          galleryDescription: 'A premier art gallery showcasing contemporary and traditional artworks.',
          contactEmail: 'info@clientart.com',
          contactPhone: '+1 (555) 123-4567',
          address: '123 Art Street, Creative City, CC 12345',
          currency: 'USD',
          timezone: 'America/New_York',
          language: 'en',
          maintenanceMode: false,
          allowRegistration: true
        }}
      >
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item
              name="galleryName"
              label="Gallery Name"
              rules={[{ required: true, message: 'Please enter gallery name' }]}
            >
              <Input placeholder="Your Gallery Name" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="contactEmail"
              label="Contact Email"
              rules={[
                { required: true, message: 'Please enter contact email' },
                { type: 'email', message: 'Please enter a valid email' }
              ]}
            >
              <Input placeholder="info@gallery.com" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item
              name="contactPhone"
              label="Contact Phone"
            >
              <Input placeholder="+1 (555) 123-4567" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="currency"
              label="Currency"
            >
              <Select placeholder="Select currency">
                <Option value="USD">USD ($)</Option>
                <Option value="EUR">EUR (€)</Option>
                <Option value="GBP">GBP (£)</Option>
                <Option value="CAD">CAD (C$)</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="galleryDescription"
          label="Gallery Description"
        >
          <TextArea rows={3} placeholder="Brief description of your gallery..." />
        </Form.Item>

        <Form.Item
          name="address"
          label="Address"
        >
          <TextArea rows={2} placeholder="Gallery address..." />
        </Form.Item>

        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item
              name="timezone"
              label="Timezone"
            >
              <Select placeholder="Select timezone">
                <Option value="America/New_York">Eastern Time</Option>
                <Option value="America/Chicago">Central Time</Option>
                <Option value="America/Denver">Mountain Time</Option>
                <Option value="America/Los_Angeles">Pacific Time</Option>
                <Option value="Europe/London">London</Option>
                <Option value="Europe/Paris">Paris</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="language"
              label="Language"
            >
              <Select placeholder="Select language">
                <Option value="en">English</Option>
                <Option value="es">Spanish</Option>
                <Option value="fr">French</Option>
                <Option value="de">German</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Divider />

        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item
              name="maintenanceMode"
              label="Maintenance Mode"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
            <Text type="secondary">Enable maintenance mode to temporarily disable the site</Text>
          </Col>
          <Col span={12}>
            <Form.Item
              name="allowRegistration"
              label="Allow User Registration"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
            <Text type="secondary">Allow new users to register accounts</Text>
          </Col>
        </Row>

        <Form.Item>
          <Button 
            type="primary" 
            htmlType="submit" 
            icon={<SaveOutlined />}
            loading={loading}
            size="large"
          >
            Save General Settings
          </Button>
        </Form.Item>
      </Form>
    </div>
  );

  const appearanceSettings = (
    <div className="settings-section">
      <Title level={4}>Appearance</Title>
      <Paragraph type="secondary">
        Customize the look and feel of your gallery.
      </Paragraph>

      <Form layout="vertical">
        <Form.Item label="Gallery Logo">
          <Upload
            name="logo"
            listType="picture-card"
            showUploadList={false}
            beforeUpload={() => false}
            onChange={handleLogoUpload}
          >
            {logoFile ? (
              <img 
                src={URL.createObjectURL(logoFile)} 
                alt="Logo Preview" 
                style={{ width: '100%' }} 
              />
            ) : (
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>Upload Logo</div>
              </div>
            )}
          </Upload>
          <Text type="secondary">Recommended size: 200x80px, PNG or JPG</Text>
        </Form.Item>

        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item label="Primary Color">
              <Input type="color" defaultValue="#1890ff" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Secondary Color">
              <Input type="color" defaultValue="#52c41a" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item label="Theme">
          <Select defaultValue="light" placeholder="Select theme">
            <Option value="light">Light Theme</Option>
            <Option value="dark">Dark Theme</Option>
            <Option value="auto">Auto (System)</Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Button 
            type="primary" 
            icon={<SaveOutlined />}
            size="large"
          >
            Save Appearance Settings
          </Button>
        </Form.Item>
      </Form>
    </div>
  );

  const securitySettings = (
    <div className="settings-section">
      <Title level={4}>Security & Privacy</Title>
      <Paragraph type="secondary">
        Manage your account security and privacy settings.
      </Paragraph>

      {currentUser && (
        <Card className="user-info-card">
          <div className="user-info">
            <Avatar size={64} icon={<UserOutlined />} />
            <div className="user-details">
              <Title level={5}>{currentUser.username}</Title>
              <Text type="secondary">{currentUser.email}</Text>
              <Tag color="blue">{currentUser.role}</Tag>
            </div>
          </div>
        </Card>
      )}

      <Divider />

      <Form layout="vertical" onFinish={handlePasswordChange}>
        <Title level={5}>Change Password</Title>
        
        <Form.Item
          name="currentPassword"
          label="Current Password"
          rules={[{ required: true, message: 'Please enter current password' }]}
        >
          <Input.Password placeholder="Enter current password" />
        </Form.Item>

        <Form.Item
          name="newPassword"
          label="New Password"
          rules={[
            { required: true, message: 'Please enter new password' },
            { min: 8, message: 'Password must be at least 8 characters' }
          ]}
        >
          <Input.Password placeholder="Enter new password" />
        </Form.Item>

        <Form.Item
          name="confirmPassword"
          label="Confirm New Password"
          dependencies={['newPassword']}
          rules={[
            { required: true, message: 'Please confirm new password' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('newPassword') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('Passwords do not match'));
              },
            }),
          ]}
        >
          <Input.Password placeholder="Confirm new password" />
        </Form.Item>

        <Form.Item>
          <Button 
            type="primary" 
            htmlType="submit" 
            icon={<SecurityScanOutlined />}
            loading={loading}
            size="large"
          >
            Change Password
          </Button>
        </Form.Item>
      </Form>

      <Divider />

      <div className="security-options">
        <Title level={5}>Security Options</Title>
        
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item label="Two-Factor Authentication" valuePropName="checked">
              <Switch />
            </Form.Item>
            <Text type="secondary">Add an extra layer of security to your account</Text>
          </Col>
          <Col span={12}>
            <Form.Item label="Session Timeout (minutes)">
              <InputNumber min={5} max={480} defaultValue={30} />
            </Form.Item>
            <Text type="secondary">Automatically log out after inactivity</Text>
          </Col>
        </Row>

        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item label="Login Notifications" valuePropName="checked">
              <Switch defaultChecked />
            </Form.Item>
            <Text type="secondary">Receive email notifications for new logins</Text>
          </Col>
          <Col span={12}>
            <Form.Item label="Failed Login Attempts">
              <InputNumber min={3} max={10} defaultValue={5} />
            </Form.Item>
            <Text type="secondary">Lock account after failed attempts</Text>
          </Col>
        </Row>
      </div>
    </div>
  );

  const notificationSettings = (
    <div className="settings-section">
      <Title level={4}>Notifications</Title>
      <Paragraph type="secondary">
        Configure how and when you receive notifications.
      </Paragraph>

      <Form layout="vertical">
        <Title level={5}>Email Notifications</Title>
        
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item label="New Artwork Submissions" valuePropName="checked">
              <Switch defaultChecked />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="New Artist Registrations" valuePropName="checked">
              <Switch defaultChecked />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item label="Sales Notifications" valuePropName="checked">
              <Switch defaultChecked />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="System Updates" valuePropName="checked">
              <Switch />
            </Form.Item>
          </Col>
        </Row>

        <Divider />

        <Title level={5}>In-App Notifications</Title>
        
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item label="Dashboard Alerts" valuePropName="checked">
              <Switch defaultChecked />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Sound Notifications" valuePropName="checked">
              <Switch />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item>
          <Button 
            type="primary" 
            icon={<BellOutlined />}
            size="large"
          >
            Save Notification Settings
          </Button>
        </Form.Item>
      </Form>
    </div>
  );

  return (
    <div className="admin-settings">
      <div className="settings-header">
        <Title level={2}>
          <SettingOutlined /> Settings
        </Title>
        <Text type="secondary">
          Manage your gallery configuration and preferences
        </Text>
      </div>

      <Alert
        message="Settings Information"
        description="Changes made here will affect your entire gallery. Some settings may require a page refresh to take effect."
        type="info"
        showIcon
        style={{ marginBottom: 24 }}
      />

      <Tabs defaultActiveKey="general" size="large">
        <TabPane 
          tab={
            <span>
              <GlobalOutlined />
              General
            </span>
          } 
          key="general"
        >
          {generalSettings}
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <PictureOutlined />
              Appearance
            </span>
          } 
          key="appearance"
        >
          {appearanceSettings}
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <SecurityScanOutlined />
              Security
            </span>
          } 
          key="security"
        >
          {securitySettings}
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <BellOutlined />
              Notifications
            </span>
          } 
          key="notifications"
        >
          {notificationSettings}
        </TabPane>
      </Tabs>
    </div>
  );
};

export default AdminSettings; 