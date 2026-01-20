import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Layout,
  Menu,
  Badge,
  Select,
  Avatar,
  Dropdown,
  Button,
  Space,
  theme,
} from 'antd';
import {
  DashboardOutlined,
  ShoppingCartOutlined,
  LinkOutlined,
  SwapOutlined,
  SettingOutlined,
  BarChartOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  SoundOutlined,
  SoundFilled,
} from '@ant-design/icons';
import { useStore } from '../stores/useStore';
import { branchApi, orderApi } from '../services/api';
import { Branch } from '../types';

const { Header, Sider, Content } = Layout;

const MainLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const {
    selectedBranch,
    setSelectedBranch,
    sidebarCollapsed,
    toggleSidebar,
    newOrdersCount,
    setNewOrdersCount,
    soundEnabled,
    toggleSound,
  } = useStore();

  const [branches, setBranches] = useState<Branch[]>([]);

  useEffect(() => {
    loadBranches();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      loadNewOrdersCount();
    }, 5000);
    loadNewOrdersCount();
    return () => clearInterval(interval);
  }, [selectedBranch]);

  const loadBranches = async () => {
    const data = await branchApi.getAll();
    setBranches(data.filter((b) => b.isActive));
    if (!selectedBranch && data.length > 0) {
      setSelectedBranch(data[0]);
    }
  };

  const loadNewOrdersCount = async () => {
    const count = await orderApi.getNewOrdersCount(selectedBranch?.id);
    setNewOrdersCount(count);
  };

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/orders',
      icon: (
        <Badge count={newOrdersCount} size="small" offset={[5, 0]}>
          <ShoppingCartOutlined />
        </Badge>
      ),
      label: 'Quản lý đơn hàng',
    },
    {
      key: '/accounts',
      icon: <LinkOutlined />,
      label: 'Liên kết tài khoản',
    },
    {
      key: '/mapping',
      icon: <SwapOutlined />,
      label: 'Mapping món ăn',
    },
    {
      key: '/settings',
      icon: <SettingOutlined />,
      label: 'Cấu hình',
    },
    {
      key: '/reports',
      icon: <BarChartOutlined />,
      label: 'Báo cáo',
    },
  ];

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Thông tin cá nhân',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Đăng xuất',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={sidebarCollapsed}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          background: colorBgContainer,
          borderRight: '1px solid #f0f0f0',
        }}
      >
        <div
          style={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '1px solid #f0f0f0',
          }}
        >
          {!sidebarCollapsed ? (
            <h2 style={{ margin: 0, color: '#1890ff' }}>FoodHub</h2>
          ) : (
            <h2 style={{ margin: 0, color: '#1890ff' }}>FH</h2>
          )}
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ borderRight: 0, marginTop: 16 }}
        />
      </Sider>

      <Layout
        style={{
          marginLeft: sidebarCollapsed ? 80 : 200,
          transition: 'margin-left 0.2s',
        }}
      >
        <Header
          style={{
            padding: '0 24px',
            background: colorBgContainer,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #f0f0f0',
            position: 'sticky',
            top: 0,
            zIndex: 1,
          }}
        >
          <Space>
            <Button
              type="text"
              icon={sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={toggleSidebar}
            />
            <Select
              placeholder="Chọn chi nhánh"
              value={selectedBranch?.id}
              onChange={(value) => {
                const branch = branches.find((b) => b.id === value);
                setSelectedBranch(branch || null);
              }}
              style={{ width: 200 }}
              options={branches.map((b) => ({
                value: b.id,
                label: b.name,
              }))}
            />
          </Space>

          <Space size="middle">
            <Button
              type="text"
              icon={soundEnabled ? <SoundFilled /> : <SoundOutlined />}
              onClick={toggleSound}
              title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            />
            <Badge count={newOrdersCount}>
              <Button
                type="text"
                icon={<BellOutlined />}
                onClick={() => navigate('/orders')}
              />
            </Badge>
            <Dropdown
              menu={{
                items: userMenuItems,
                onClick: ({ key }) => {
                  if (key === 'logout') {
                    // Handle logout
                  }
                },
              }}
              placement="bottomRight"
            >
              <Space style={{ cursor: 'pointer' }}>
                <Avatar icon={<UserOutlined />} />
                <span>Admin</span>
              </Space>
            </Dropdown>
          </Space>
        </Header>

        <Content
          style={{
            margin: 24,
            padding: 24,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            minHeight: 'calc(100vh - 64px - 48px)',
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
