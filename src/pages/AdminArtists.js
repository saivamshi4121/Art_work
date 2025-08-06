import React, { useState, useEffect } from 'react';
import { 
  Table, 
  Button, 
  Modal, 
  Form, 
  Input, 
  Select, 
  Upload, 
  Switch, 
  Space, 
  Card, 
  Typography, 
  message, 
  Popconfirm,
  Tag,
  Image,
  Row,
  Col,
  Statistic,
  Avatar
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  EyeOutlined,
  UploadOutlined,
  UserOutlined,
  TrophyOutlined,
  GlobalOutlined
} from '@ant-design/icons';
import './AdminArtists.css';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const AdminArtists = () => {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingArtist, setEditingArtist] = useState(null);
  const [form] = Form.useForm();
  const [imageFile, setImageFile] = useState(null);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState('');

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:5000/api/artists', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setArtists(data.data || []);
      } else {
        message.error('Failed to fetch artists');
      }
    } catch (error) {
      console.error('Error fetching artists:', error);
      message.error('Error fetching artists');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingArtist(null);
    setImageFile(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record) => {
    setEditingArtist(record);
    form.setFieldsValue({
      name: record.name,
      email: record.email,
      bio: record.bio,
      specialization: record.specialization,
      website: record.website,
      instagram: record.instagram,
      facebook: record.facebook,
      status: record.status,
      featured: record.featured
    });
    setModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:5000/api/artists/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        message.success('Artist deleted successfully');
        fetchArtists();
      } else {
        message.error('Failed to delete artist');
      }
    } catch (error) {
      console.error('Error deleting artist:', error);
      message.error('Error deleting artist');
    }
  };

  const handleSubmit = async (values) => {
    try {
      const token = localStorage.getItem('adminToken');
      const formData = new FormData();

      // Add form fields to FormData
      Object.keys(values).forEach(key => {
        if (values[key] !== undefined && values[key] !== null) {
          formData.append(key, values[key]);
        }
      });

      // Add image file if selected
      if (imageFile) {
        formData.append('image', imageFile);
      }

      const url = editingArtist 
        ? `http://localhost:5000/api/artists/${editingArtist.id}`
        : 'http://localhost:5000/api/artists';
      
      const method = editingArtist ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        message.success(`Artist ${editingArtist ? 'updated' : 'created'} successfully`);
        setModalVisible(false);
        fetchArtists();
      } else {
        const errorData = await response.json();
        message.error(errorData.message || 'Failed to save artist');
      }
    } catch (error) {
      console.error('Error saving artist:', error);
      message.error('Error saving artist');
    }
  };

  const handleImageUpload = (info) => {
    if (info.file.status === 'done') {
      setImageFile(info.file.originFileObj);
      message.success('Image uploaded successfully');
    }
  };

  const handlePreview = (imageUrl) => {
    setPreviewImage(imageUrl);
    setPreviewVisible(true);
  };

  const columns = [
    {
      title: 'Photo',
      dataIndex: 'image_url',
      key: 'image',
      width: 80,
      render: (imageUrl) => (
        <div className="artist-image-cell">
          {imageUrl ? (
            <Avatar
              src={`http://localhost:5000${imageUrl}`}
              size={50}
              onClick={() => handlePreview(`http://localhost:5000${imageUrl}`)}
              style={{ cursor: 'pointer' }}
            />
          ) : (
            <Avatar size={50} icon={<UserOutlined />} />
          )}
        </div>
      ),
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Specialization',
      dataIndex: 'specialization',
      key: 'specialization',
      render: (specialization) => <Tag color="purple">{specialization}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const color = status === 'active' ? 'green' : 'red';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: 'Featured',
      dataIndex: 'featured',
      key: 'featured',
      render: (featured) => (
        <Tag color={featured ? 'gold' : 'default'}>
          {featured ? 'Featured' : 'Regular'}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => handlePreview(`http://localhost:5000${record.image_url}`)}
            disabled={!record.image_url}
          />
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
          <Popconfirm
            title="Are you sure you want to delete this artist?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const stats = {
    total: artists.length,
    active: artists.filter(a => a.status === 'active').length,
    featured: artists.filter(a => a.featured).length,
    specializations: [...new Set(artists.map(a => a.specialization))].length
  };

  return (
    <div className="admin-artists">
      <div className="artists-header">
        <Title level={2}>Artists Management</Title>
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={handleCreate}
          size="large"
        >
          Add Artist
        </Button>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[16, 16]} className="stats-row">
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Total Artists"
              value={stats.total}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Active Artists"
              value={stats.active}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Featured Artists"
              value={stats.featured}
              prefix={<TrophyOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Specializations"
              value={stats.specializations}
              prefix={<GlobalOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Artists Table */}
      <Card className="artists-table-card">
        <Table
          columns={columns}
          dataSource={artists}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} of ${total} artists`,
          }}
        />
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        title={editingArtist ? 'Edit Artist' : 'Add New Artist'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={800}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="Full Name"
                rules={[{ required: true, message: 'Please enter artist name' }]}
              >
                <Input placeholder="Artist full name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: 'Please enter email' },
                  { type: 'email', message: 'Please enter a valid email' }
                ]}
              >
                <Input placeholder="artist@example.com" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="specialization"
                label="Specialization"
                rules={[{ required: true, message: 'Please select specialization' }]}
              >
                <Select placeholder="Select specialization">
                  <Option value="Abstract Art">Abstract Art</Option>
                  <Option value="Landscape Painting">Landscape Painting</Option>
                  <Option value="Portrait Art">Portrait Art</Option>
                  <Option value="Sculpture">Sculpture</Option>
                  <Option value="Digital Art">Digital Art</Option>
                  <Option value="Photography">Photography</Option>
                  <Option value="Mixed Media">Mixed Media</Option>
                  <Option value="Contemporary Art">Contemporary Art</Option>
                  <Option value="Traditional Art">Traditional Art</Option>
                  <Option value="Street Art">Street Art</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="status"
                label="Status"
                rules={[{ required: true, message: 'Please select status' }]}
              >
                <Select placeholder="Select status">
                  <Option value="active">Active</Option>
                  <Option value="inactive">Inactive</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="website"
                label="Website"
              >
                <Input placeholder="https://artist-website.com" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="instagram"
                label="Instagram"
              >
                <Input placeholder="@artist_handle" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="facebook"
            label="Facebook"
          >
            <Input placeholder="https://facebook.com/artist-page" />
          </Form.Item>

          <Form.Item
            name="bio"
            label="Biography"
            rules={[{ required: true, message: 'Please enter biography' }]}
          >
            <TextArea rows={4} placeholder="Artist biography and background..." />
          </Form.Item>

          <Form.Item
            name="featured"
            label="Featured Artist"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item
            label="Artist Photo"
          >
            <Upload
              name="image"
              listType="picture-card"
              showUploadList={false}
              beforeUpload={() => false}
              onChange={handleImageUpload}
            >
              {imageFile ? (
                <img 
                  src={URL.createObjectURL(imageFile)} 
                  alt="Preview" 
                  style={{ width: '100%' }} 
                />
              ) : (
                <div>
                  <UploadOutlined />
                  <div style={{ marginTop: 8 }}>Upload Photo</div>
                </div>
              )}
            </Upload>
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {editingArtist ? 'Update Artist' : 'Create Artist'}
              </Button>
              <Button onClick={() => setModalVisible(false)}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Image Preview Modal */}
      <Modal
        open={previewVisible}
        footer={null}
        onCancel={() => setPreviewVisible(false)}
      >
        <img alt="Preview" style={{ width: '100%' }} src={previewImage} />
      </Modal>
    </div>
  );
};

export default AdminArtists; 