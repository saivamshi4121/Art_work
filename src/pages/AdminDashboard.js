import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic, Table, Typography, Spin, Alert, Button } from 'antd';
import {
  PictureOutlined,
  UserOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
  TrendingUpOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import { Line, Column } from '@ant-design/plots';
import './AdminDashboard.css';

const { Title, Text } = Typography;

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      
      // Fetch dashboard stats
      const statsResponse = await fetch('http://localhost:5000/api/admin/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!statsResponse.ok) {
        throw new Error('Failed to fetch dashboard data');
      }

      const statsData = await statsResponse.json();
      setStats(statsData.data);

      // Fetch recent activity
      const activityResponse = await fetch('http://localhost:5000/api/admin/activity?limit=5', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (activityResponse.ok) {
        const activityData = await activityResponse.json();
        setRecentActivity(activityData.data);
      }

    } catch (error) {
      console.error('Dashboard error:', error);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'artwork_added':
        return <PictureOutlined style={{ color: '#52c41a' }} />;
      case 'sale_completed':
        return <ShoppingCartOutlined style={{ color: '#1890ff' }} />;
      case 'artist_registered':
        return <UserOutlined style={{ color: '#722ed1' }} />;
      default:
        return <ClockCircleOutlined style={{ color: '#faad14' }} />;
    }
  };

  const activityColumns = [
    {
      title: 'Activity',
      dataIndex: 'message',
      key: 'message',
      render: (text, record) => (
        <div className="activity-item">
          {getActivityIcon(record.type)}
          <span className="activity-message">{text}</span>
        </div>
      ),
    },
    {
      title: 'Time',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (timestamp) => new Date(timestamp).toLocaleString(),
      width: 200,
    },
  ];

  const monthlyData = stats?.monthlyStats?.map(item => ({
    month: item.month,
    value: item.revenue,
    type: 'Revenue'
  })) || [];

  const artworkData = stats?.monthlyStats?.map(item => ({
    month: item.month,
    value: item.artworks,
    type: 'Artworks'
  })) || [];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <Spin size="large" />
        <Text>Loading dashboard...</Text>
      </div>
    );
  }

  if (error) {
    return (
      <Alert
        message="Error"
        description={error}
        type="error"
        showIcon
        action={
          <Button size="small" onClick={fetchDashboardData}>
            Retry
          </Button>
        }
      />
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <Title level={2}>Dashboard</Title>
        <Text type="secondary">Welcome back! Here's what's happening with your gallery.</Text>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[16, 16]} className="stats-row">
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Total Artworks"
              value={stats?.totalArtworks || 0}
              prefix={<PictureOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Total Artists"
              value={stats?.totalArtists || 0}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Total Sales"
              value={stats?.totalSales || 0}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Total Revenue"
              value={stats?.totalRevenue || 0}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#faad14' }}
              formatter={(value) => `$${value.toLocaleString()}`}
            />
          </Card>
        </Col>
      </Row>

      {/* Charts Row */}
      <Row gutter={[16, 16]} className="charts-row">
        <Col xs={24} lg={16}>
          <Card title="Revenue Trend" className="chart-card">
            <Line
              data={monthlyData}
              xField="month"
              yField="value"
              seriesField="type"
              height={300}
              smooth
              point={{
                size: 5,
                shape: 'diamond',
              }}
              color="#1890ff"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Artworks Added" className="chart-card">
            <Column
              data={artworkData}
              xField="month"
              yField="value"
              height={300}
              color="#52c41a"
            />
          </Card>
        </Col>
      </Row>

      {/* Recent Activity */}
      <Row gutter={[16, 16]} className="activity-row">
        <Col xs={24}>
          <Card title="Recent Activity" className="activity-card">
            <Table
              dataSource={recentActivity}
              columns={activityColumns}
              pagination={false}
              rowKey="id"
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard; 