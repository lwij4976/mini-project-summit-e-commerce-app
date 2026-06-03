import { useState, useEffect } from 'react';
import { Tabs, Form, Input, Button, Avatar, Card, List, Tag, Typography, message, Empty, Descriptions } from 'antd';
import { UserOutlined, ShoppingOutlined, HeartOutlined, EnvironmentOutlined, CreditCardOutlined, SettingOutlined } from '@ant-design/icons';
import useAuth from '../hooks/useAuth';
import '../styles/user.css';

const { Title, Text } = Typography;

const UserProfile = () => {
  const [activeKey, setActiveKey] = useState('profile');
  const [msgApi, contextHolder] = message.useMessage();
  const { user: authUser, getToken } = useAuth();

  const [user, setUser] = useState({
    name: authUser?.email?.split('@')[0] || 'User',
    email: authUser?.email || '',
    phone: '',
    address: '',
    avatar: '',
    role: authUser?.role || 'customer'
  });

  const [orders] = useState([
    { id: 1, date: '2024-01-15', status: 'Delivered', total: 129.99, items: ['Wireless Headphones', 'Phone Case'] },
    { id: 2, date: '2024-01-10', status: 'Shipped', total: 79.99, items: ['Bluetooth Speaker'] },
    { id: 3, date: '2024-01-05', status: 'Processing', total: 199.99, items: ['Smart Watch', 'Charging Cable'] },
  ]);

  useEffect(() => {
    if (authUser) {
      setUser(prevUser => ({
        ...prevUser,
        name: authUser.email?.split('@')[0] || 'User',
        email: authUser.email || '',
        role: authUser.role || 'customer'
      }));
    }
  }, [authUser]);

  const statusTag = (status) => {
    const map = { Delivered: 'green', Shipped: 'blue', Processing: 'gold' };
    return <Tag color={map[status] || 'default'}>{status}</Tag>;
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'red';
      case 'customer': return 'blue';
      default: return 'default';
    }
  };

  const ProfileTab = (
    <div className="container" style={{ paddingTop: 16 }}>
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <Avatar size={72} icon={<UserOutlined />} src={user.avatar || undefined} />
          <div>
            <Title level={4} style={{ margin: 0 }}>{user.name}</Title>
            <Text type="secondary">{user.email}</Text>
            <div style={{ marginTop: 8 }}>
              <Tag color={getRoleColor(user.role)}>{user.role.toUpperCase()}</Tag>
            </div>
          </div>
        </div>

        <Descriptions title="Account Information" bordered column={1}>
          <Descriptions.Item label="Email">{user.email}</Descriptions.Item>
          <Descriptions.Item label="Role">
            <Tag color={getRoleColor(user.role)}>{user.role.toUpperCase()}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Cognito ID">{authUser?.cognitoId || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label="Phone">{user.phone || 'Not provided'}</Descriptions.Item>
          <Descriptions.Item label="Address">{user.address || 'Not provided'}</Descriptions.Item>
        </Descriptions>

        <div style={{ marginTop: 24 }}>
          <Title level={5}>Update Profile</Title>
          <Form
            layout="vertical"
            initialValues={user}
            onFinish={(vals) => { 
              setUser({ ...user, ...vals }); 
              msgApi.success('Profile saved successfully');
            }}
          >
            <Form.Item name="name" label="Display Name" rules={[{ required: true }]}> 
              <Input />
            </Form.Item>
            <Form.Item name="phone" label="Phone"> 
              <Input />
            </Form.Item>
            <Form.Item name="address" label="Address"> 
              <Input />
            </Form.Item>
            <Button type="primary" htmlType="submit">Save Changes</Button>
          </Form>
        </div>
      </Card>
      {contextHolder}
    </div>
  );

  const ComingSoon = (title) => (
    <div className="container" style={{ padding: '48px 0' }}>
      <Empty description={`${title} is coming soon`} />
    </div>
  );

  const items = [
    { key: 'profile', label: 'Profile', icon: <UserOutlined />, children: ProfileTab },
    { key: 'settings', label: 'Settings', icon: <SettingOutlined />, children: ComingSoon('Settings') },
  ]

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 24 }}>
      <Card>
        <Tabs
          activeKey={activeKey}
          onChange={(k) => setActiveKey(k)}
          items={items}
        />
      </Card>
    </div>
  );
};

export default UserProfile;