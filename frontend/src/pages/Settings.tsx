import React, { useEffect, useState } from 'react';
import {
  Card,
  Form,
  Switch,
  InputNumber,
  Select,
  Button,
  Space,
  Typography,
  Row,
  Col,
  Divider,
  message,
  Alert,
  Tabs,
  Input,
  Table,
  Tag,
  Modal,
  Popconfirm,
} from 'antd';
import {
  SettingOutlined,
  PrinterOutlined,
  BellOutlined,
  ClockCircleOutlined,
  SaveOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ShopOutlined,
} from '@ant-design/icons';
import { orderConfigApi, branchApi } from '../services/api';
import { OrderConfig, Branch, BranchFormData } from '../types';
import { useStore } from '../stores/useStore';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

const Settings: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [config, setConfig] = useState<OrderConfig | null>(null);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [branchModalVisible, setBranchModalVisible] = useState(false);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);

  const [orderForm] = Form.useForm();
  const [branchForm] = Form.useForm();
  const { selectedBranch } = useStore();

  useEffect(() => {
    loadData();
  }, [selectedBranch]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [configData, branchesData] = await Promise.all([
        selectedBranch ? orderConfigApi.getByBranch(selectedBranch.id) : Promise.resolve(null),
        branchApi.getAll(),
      ]);
      setConfig(configData || null);
      setBranches(branchesData);

      if (configData) {
        orderForm.setFieldsValue({
          autoConfirm: configData.autoConfirm,
          autoConfirmDelay: configData.autoConfirmDelay,
          printBill: configData.printBill,
          printItems: configData.printItems,
          printLabels: configData.printLabels,
          soundEnabled: configData.notificationSettings.soundEnabled,
          soundFile: configData.notificationSettings.soundFile,
          pushEnabled: configData.notificationSettings.pushEnabled,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveOrderConfig = async (values: {
    autoConfirm: boolean;
    autoConfirmDelay: number;
    printBill: boolean;
    printItems: boolean;
    printLabels: boolean;
    soundEnabled: boolean;
    soundFile: string;
    pushEnabled: boolean;
  }) => {
    if (!selectedBranch) return;

    setSaving(true);
    try {
      await orderConfigApi.update(selectedBranch.id, {
        autoConfirm: values.autoConfirm,
        autoConfirmDelay: values.autoConfirmDelay,
        printBill: values.printBill,
        printItems: values.printItems,
        printLabels: values.printLabels,
        notificationSettings: {
          soundEnabled: values.soundEnabled,
          soundFile: values.soundFile,
          pushEnabled: values.pushEnabled,
        },
      });
      message.success('Lưu cấu hình thành công');
    } catch {
      message.error('Lưu cấu hình thất bại');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveBranch = async (values: BranchFormData) => {
    try {
      if (editingBranch) {
        await branchApi.update(editingBranch.id, values);
        message.success('Cập nhật chi nhánh thành công');
      } else {
        await branchApi.create(values);
        message.success('Thêm chi nhánh thành công');
      }
      setBranchModalVisible(false);
      branchForm.resetFields();
      setEditingBranch(null);
      loadData();
    } catch {
      message.error('Có lỗi xảy ra');
    }
  };

  const handleDeleteBranch = async (id: string) => {
    try {
      await branchApi.delete(id);
      message.success('Xoá chi nhánh thành công');
      loadData();
    } catch {
      message.error('Xoá thất bại');
    }
  };

  const branchColumns = [
    {
      title: 'Tên chi nhánh',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: Branch) => (
        <Space>
          <ShopOutlined />
          <strong>{name}</strong>
          {!record.isActive && <Tag color="default">Tạm ngưng</Tag>}
        </Space>
      ),
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Điện thoại',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 120,
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'green' : 'default'}>
          {isActive ? 'Hoạt động' : 'Tạm ngưng'}
        </Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 120,
      render: (_: unknown, record: Branch) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            size="small"
            onClick={() => {
              setEditingBranch(record);
              branchForm.setFieldsValue(record);
              setBranchModalVisible(true);
            }}
          />
          <Popconfirm
            title="Xác nhận xoá chi nhánh này?"
            onConfirm={() => handleDeleteBranch(record.id)}
            okText="Xoá"
            cancelText="Huỷ"
          >
            <Button icon={<DeleteOutlined />} size="small" danger />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>
        <SettingOutlined /> Cấu hình hệ thống
      </Title>

      <Tabs defaultActiveKey="order" type="card">
        {/* Order Config Tab */}
        <TabPane
          tab={
            <span>
              <ClockCircleOutlined /> Cấu hình đơn hàng
            </span>
          }
          key="order"
        >
          {!selectedBranch ? (
            <Alert
              message="Vui lòng chọn chi nhánh để cấu hình"
              type="warning"
              showIcon
            />
          ) : (
            <Form
              form={orderForm}
              layout="vertical"
              onFinish={handleSaveOrderConfig}
              initialValues={{
                autoConfirm: false,
                autoConfirmDelay: 30,
                printBill: true,
                printItems: true,
                printLabels: false,
                soundEnabled: true,
                soundFile: 'new_order.mp3',
                pushEnabled: true,
              }}
            >
              <Row gutter={24}>
                <Col xs={24} lg={12}>
                  <Card
                    title={
                      <Space>
                        <ClockCircleOutlined />
                        <span>Xác nhận đơn hàng</span>
                      </Space>
                    }
                    style={{ marginBottom: 16 }}
                  >
                    <Form.Item
                      name="autoConfirm"
                      label="Tự động xác nhận đơn"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="Bật" unCheckedChildren="Tắt" />
                    </Form.Item>

                    <Form.Item
                      noStyle
                      shouldUpdate={(prev, curr) =>
                        prev.autoConfirm !== curr.autoConfirm
                      }
                    >
                      {({ getFieldValue }) =>
                        getFieldValue('autoConfirm') && (
                          <Form.Item
                            name="autoConfirmDelay"
                            label="Thời gian chờ trước khi tự động xác nhận (giây)"
                          >
                            <InputNumber
                              min={0}
                              max={300}
                              style={{ width: '100%' }}
                              addonAfter="giây"
                            />
                          </Form.Item>
                        )
                      }
                    </Form.Item>

                    <Alert
                      message="Khi bật tự động xác nhận, hệ thống sẽ tự động gọi API xác nhận đơn hàng sau thời gian chờ."
                      type="info"
                      showIcon
                      style={{ marginTop: 16 }}
                    />
                  </Card>
                </Col>

                <Col xs={24} lg={12}>
                  <Card
                    title={
                      <Space>
                        <PrinterOutlined />
                        <span>Cấu hình in</span>
                      </Space>
                    }
                    style={{ marginBottom: 16 }}
                  >
                    <Form.Item
                      name="printBill"
                      label="In bill khi có đơn mới"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="Bật" unCheckedChildren="Tắt" />
                    </Form.Item>

                    <Form.Item
                      name="printItems"
                      label="In phiếu bếp (danh sách món)"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="Bật" unCheckedChildren="Tắt" />
                    </Form.Item>

                    <Form.Item
                      name="printLabels"
                      label="In tem dán (nhãn sản phẩm)"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="Bật" unCheckedChildren="Tắt" />
                    </Form.Item>
                  </Card>
                </Col>
              </Row>

              <Row gutter={24}>
                <Col xs={24} lg={12}>
                  <Card
                    title={
                      <Space>
                        <BellOutlined />
                        <span>Thông báo</span>
                      </Space>
                    }
                  >
                    <Form.Item
                      name="soundEnabled"
                      label="Phát âm thanh khi có đơn mới"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="Bật" unCheckedChildren="Tắt" />
                    </Form.Item>

                    <Form.Item
                      noStyle
                      shouldUpdate={(prev, curr) =>
                        prev.soundEnabled !== curr.soundEnabled
                      }
                    >
                      {({ getFieldValue }) =>
                        getFieldValue('soundEnabled') && (
                          <Form.Item name="soundFile" label="Âm thanh thông báo">
                            <Select
                              options={[
                                { value: 'new_order.mp3', label: 'Tiếng chuông đơn hàng' },
                                { value: 'bell.mp3', label: 'Tiếng chuông' },
                                { value: 'ding.mp3', label: 'Tiếng ding' },
                                { value: 'notification.mp3', label: 'Thông báo mặc định' },
                              ]}
                            />
                          </Form.Item>
                        )
                      }
                    </Form.Item>

                    <Form.Item
                      name="pushEnabled"
                      label="Push notification"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="Bật" unCheckedChildren="Tắt" />
                    </Form.Item>
                  </Card>
                </Col>
              </Row>

              <Divider />

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<SaveOutlined />}
                  loading={saving}
                  size="large"
                >
                  Lưu cấu hình
                </Button>
              </Form.Item>
            </Form>
          )}
        </TabPane>

        {/* Branch Management Tab */}
        <TabPane
          tab={
            <span>
              <ShopOutlined /> Quản lý chi nhánh
            </span>
          }
          key="branches"
        >
          <Card
            title="Danh sách chi nhánh"
            extra={
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  setEditingBranch(null);
                  branchForm.resetFields();
                  setBranchModalVisible(true);
                }}
              >
                Thêm chi nhánh
              </Button>
            }
          >
            <Table
              columns={branchColumns}
              dataSource={branches}
              rowKey="id"
              loading={loading}
              pagination={false}
            />
          </Card>
        </TabPane>
      </Tabs>

      {/* Branch Modal */}
      <Modal
        title={editingBranch ? 'Chỉnh sửa chi nhánh' : 'Thêm chi nhánh mới'}
        open={branchModalVisible}
        onCancel={() => {
          setBranchModalVisible(false);
          branchForm.resetFields();
          setEditingBranch(null);
        }}
        footer={null}
      >
        <Form
          form={branchForm}
          layout="vertical"
          onFinish={handleSaveBranch}
          initialValues={{ isActive: true }}
        >
          <Form.Item
            name="name"
            label="Tên chi nhánh"
            rules={[{ required: true, message: 'Vui lòng nhập tên chi nhánh' }]}
          >
            <Input placeholder="VD: Chi nhánh Quận 1" />
          </Form.Item>

          <Form.Item
            name="address"
            label="Địa chỉ"
            rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
          >
            <Input.TextArea placeholder="Nhập địa chỉ chi nhánh" rows={2} />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Số điện thoại"
            rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
          >
            <Input placeholder="VD: 028 1234 5678" />
          </Form.Item>

          <Form.Item name="isActive" label="Trạng thái" valuePropName="checked">
            <Switch checkedChildren="Hoạt động" unCheckedChildren="Tạm ngưng" />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button
                onClick={() => {
                  setBranchModalVisible(false);
                  branchForm.resetFields();
                  setEditingBranch(null);
                }}
              >
                Huỷ
              </Button>
              <Button type="primary" htmlType="submit">
                {editingBranch ? 'Cập nhật' : 'Thêm mới'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Settings;
