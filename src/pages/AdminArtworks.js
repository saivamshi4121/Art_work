import React, { useState, useEffect } from 'react';
import { 
  Table, 
  Button, 
  Modal, 
  Form, 
  Input, 
  Select, 
  InputNumber, 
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
  Statistic
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  EyeOutlined,
  UploadOutlined,
  PictureOutlined,
  DollarOutlined
} from '@ant-design/icons';
import './AdminArtworks.css';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const AdminArtworks = () => {
  const [artworks, setArtworks] = useState([]);
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingArtwork, setEditingArtwork] = useState(null);
  const [form] = Form.useForm();
  const [imageFile, setImageFile] = useState(null);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    fetchArtworks();
    fetchArtists();
  }, []);

  const fetchArtworks = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:5000/api/artworks', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setArtworks(data.data || []);
      } else {
        message.error('Failed to fetch artworks');
      }
    } catch (error) {
      console.error('Error fetching artworks:', error);
      message.error('Error fetching artworks');
    } finally {
      setLoading(false);
    }
  };

  const fetchArtists = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:5000/api/artists', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setArtists(data.data || []);
      }
    } catch (error) {
      console.error('Error fetching artists:', error);
    }
  };

  const handleCreate = () => {
    setEditingArtwork(null);
    setImageFile(null);
    setImagePreview('');
    form.resetFields();
  };

  const handleEdit = (record) => {
    setEditingArtwork(record);
    setImageFile(null);
    setImagePreview(record.image_url ? `http://localhost:5000${record.image_url}` : '');
    
    // Reset form first, then set values
    form.resetFields();
    form.setFieldsValue({
      title: record.title,
      artist: record.artist,
      artist_id: record.artist_id,
      category: record.category,
      medium: record.medium,
      dimensions: record.dimensions,
      price: record.price,
      year: record.year,
      status: record.status,
      description: record.description,
      featured: record.featured
    });
    
    // Show success message
    message.success(`Editing artwork: ${record.title}`);
  };

  const handleCancelEdit = () => {
    setEditingArtwork(null);
    setImageFile(null);
    setImagePreview('');
    form.resetFields();
    message.info('Edit cancelled');
  };

  const handleDelete = async (id) => {
    try {
      console.log('Deleting artwork with ID:', id);
      const token = localStorage.getItem('adminToken');
      
      if (!token) {
        message.error('No authentication token found');
        return;
      }
      
      const response = await fetch(`http://localhost:5000/api/artworks/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Delete response status:', response.status);
      
      if (response.ok) {
        message.success('Artwork deleted successfully');
        fetchArtworks();
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error('Delete error response:', errorData);
        message.error(`Failed to delete artwork: ${errorData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error deleting artwork:', error);
      message.error('Error deleting artwork');
    }
  };

  const handleSubmit = async (values) => {
    try {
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

      const token = localStorage.getItem('adminToken');
      const url = editingArtwork 
        ? `http://localhost:5000/api/artworks/${editingArtwork.id}`
        : 'http://localhost:5000/api/artworks';
      
      const method = editingArtwork ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        message.success(editingArtwork ? 'Artwork updated successfully' : 'Artwork created successfully');
        form.resetFields();
        setEditingArtwork(null);
        setImageFile(null);
        fetchArtworks();
      } else {
        message.error(editingArtwork ? 'Failed to update artwork' : 'Failed to create artwork');
      }
    } catch (error) {
      console.error('Error saving artwork:', error);
      message.error('Error saving artwork');
    }
  };

  const handleImageUpload = (info) => {
    if (info.file) {
      setImageFile(info.file);
    }
  };

  const handleImageSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        message.error('Please select an image file');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        message.error('Image size should be less than 5MB');
        return;
      }

      setImageFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePreview = (imageUrl) => {
    setPreviewImage(imageUrl);
    setPreviewVisible(true);
  };

  const columns = [
    {
      title: 'Image',
      dataIndex: 'image_url',
      key: 'image',
      width: 100,
      render: (imageUrl) => (
        <div className="artwork-image-cell">
          {imageUrl ? (
            <Image
              src={`http://localhost:5000${imageUrl}`}
              alt="Artwork"
              width={60}
              height={60}
              style={{ objectFit: 'cover', borderRadius: 4 }}
              preview={false}
              onClick={() => handlePreview(`http://localhost:5000${imageUrl}`)}
            />
          ) : (
            <div className="no-image">
              <PictureOutlined />
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: 'Artist',
      dataIndex: 'artist',
      key: 'artist',
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category) => <Tag color="blue">{category}</Tag>,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => (
        <Text strong style={{ color: '#52c41a' }}>
          ${price?.toLocaleString()}
        </Text>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const color = status === 'available' ? 'green' : status === 'sold' ? 'red' : 'orange';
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
            title="Are you sure you want to delete this artwork?"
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
    total: artworks.length,
    available: artworks.filter(a => a.status === 'available').length,
    sold: artworks.filter(a => a.status === 'sold').length,
    featured: artworks.filter(a => a.featured).length,
    totalValue: artworks.reduce((sum, a) => sum + (a.price || 0), 0)
  };

  return (
    <div className="admin-artworks">
      <div className="artworks-header">
        <Title level={2}>ART WORK PAGE</Title>
      </div>

      {/* Direct Form Fields */}
      <Card className={`form-card ${editingArtwork ? 'editing' : ''}`} style={{ marginBottom: 24 }}>
        <div style={{ marginBottom: 16 }}>
          <Title level={4} style={{ margin: 0, color: editingArtwork ? '#1890ff' : '#262626' }}>
            {editingArtwork ? `Editing: ${editingArtwork.title}` : 'Add New Artwork'}
          </Title>
          {editingArtwork && (
            <Button 
              type="link" 
              onClick={handleCancelEdit}
              style={{ padding: 0, marginTop: 4 }}
            >
              Cancel Edit
            </Button>
          )}
        </div>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item
                name="title"
                label="TITLE"
                rules={[{ required: true, message: 'Please enter artwork title' }]}
              >
                <Input placeholder="Artwork title" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="artist_id"
                label="ARTIST ID"
              >
                <Input placeholder="Enter artist ID" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="artist"
                label="ARTIST NAME"
                rules={[{ required: true, message: 'Please enter artist name' }]}
              >
                <Input placeholder="Artist name" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="category"
                label="CATEGORY"
                rules={[{ required: true, message: 'Please enter category' }]}
              >
                <Input placeholder="Enter category" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item
                name="medium"
                label="MEDIUM"
                rules={[{ required: true, message: 'Please enter medium' }]}
              >
                <Input placeholder="Oil, Acrylic, etc." />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="price"
                label="PRICE"
                rules={[{ required: true, message: 'Please enter price' }]}
              >
                <InputNumber 
                  placeholder="0.00" 
                  style={{ width: '100%' }}
                  min={0}
                  formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={value => value.replace(/\$\s?|(,*)/g, '')}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="year"
                label="YEAR"
              >
                <InputNumber 
                  placeholder="2024" 
                  style={{ width: '100%' }}
                  min={1900}
                  max={new Date().getFullYear()}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="dimensions"
                label="DIMENSIONS"
              >
                <Input placeholder="24&quot; x 36&quot;" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="description"
                label="DESCRIPTION"
                rules={[{ required: true, message: 'Please enter description' }]}
              >
                <TextArea 
                  placeholder="Artwork description..." 
                  rows={3}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row>
            <Col span={24}>
              <Text style={{ color: '#666', fontSize: 12, marginBottom: 16, display: 'block' }}>add all fields</Text>
              <Button 
                type="primary" 
                icon={<PlusOutlined />} 
                htmlType="submit"
                size="large"
              >
                {editingArtwork ? 'Update' : 'Add'}
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>

      {/* Image Upload Box */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <div className="image-upload-box">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              style={{ display: 'none' }}
              id="image-upload"
            />
            <label htmlFor="image-upload" className="image-upload-label">
              {imagePreview ? (
                <div className="image-preview">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      borderRadius: '8px'
                    }} 
                  />
                  <div className="image-overlay">
                    <PictureOutlined style={{ fontSize: 20, color: '#ffffff' }} />
                    <div style={{ color: '#ffffff', fontSize: 12, marginTop: 4 }}>Change Image</div>
                  </div>
                </div>
              ) : (
                <div className="image-placeholder">
                  <PictureOutlined style={{ fontSize: 24, color: '#d9d9d9' }} />
                  <div style={{ color: '#999', fontSize: 12, marginTop: 8 }}>Click to upload image</div>
                </div>
              )}
            </label>
          </div>
        </Col>
      </Row>

      {/* Statistics Cards */}
      <Row gutter={[16, 16]} className="stats-row">
        <Col xs={24} sm={12} lg={4}>
          <Card className="stat-card">
            <Statistic
              title="Total Artworks"
              value={stats.total}
              prefix={<PictureOutlined />}
              valueStyle={{ color: '#000000' }}
              titleStyle={{ color: '#000000' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="stat-card">
            <Statistic
              title="Available"
              value={stats.available}
              valueStyle={{ color: '#000000' }}
              titleStyle={{ color: '#000000' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="stat-card">
            <Statistic
              title="Sold"
              value={stats.sold}
              valueStyle={{ color: '#000000' }}
              titleStyle={{ color: '#000000' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="stat-card">
            <Statistic
              title="Featured"
              value={stats.featured}
              valueStyle={{ color: '#000000' }}
              titleStyle={{ color: '#000000' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card className="stat-card">
            <Statistic
              title="Total Value"
              value={stats.totalValue}
              prefix={<DollarOutlined />}
              formatter={(value) => `$${value.toLocaleString()}`}
              valueStyle={{ color: '#000000' }}
              titleStyle={{ color: '#000000' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Artworks Table */}
      <Card className="artworks-table-card">
        <Table
          columns={columns}
          dataSource={artworks}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} of ${total} artworks`,
          }}
        />
      </Card>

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

export default AdminArtworks; 