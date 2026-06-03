import { useState } from "react";
import {
  Form, Input, Button, Card, Row, Col,
  Typography, Divider, Select, message,
} from "antd";
import {
  CreditCardOutlined,
  EnvironmentOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;
const { Option } = Select;

const Checkout = ({ total, onBack }) => {
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [msgApi, contextHolder] = message.useMessage();

  const handleSubmit = async (values) => {
    try {
      setSubmitting(true);
      // Simulate order submission — replace with real order API call later
      await new Promise((res) => setTimeout(res, 1500));
      setSubmitted(true);
    } catch (e) {
      msgApi.error("Failed to place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="container"
        style={{ paddingTop: 64, paddingBottom: 64, textAlign: "center" }}
      >
        <CheckCircleOutlined style={{ fontSize: 64, color: "#52c41a" }} />
        <Title level={2} style={{ marginTop: 24 }}>
          Order Placed Successfully!
        </Title>
        <Text type="secondary">
          Thank you for your order. You will receive a confirmation shortly.
        </Text>
        <br />
        <Button
          type="primary"
          style={{ marginTop: 32 }}
          onClick={() => (window.location.href = "http://localhost:3001")}
        >
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 24 }}>
      {contextHolder}
      <Title level={2}>Checkout</Title>

      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Row gutter={[24, 0]}>

          {/* LEFT — shipping + payment */}
          <Col xs={24} md={16}>

            <Card
              title={<span><EnvironmentOutlined style={{ marginRight: 8 }} />Shipping Address</span>}
              style={{ marginBottom: 16 }}
            >
              <Row gutter={[16, 0]}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="firstName"
                    label="First Name"
                    rules={[{ required: true, message: "Required" }]}
                  >
                    <Input placeholder="John" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="lastName"
                    label="Last Name"
                    rules={[{ required: true, message: "Required" }]}
                  >
                    <Input placeholder="Doe" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: "Required" },
                  { type: "email", message: "Enter a valid email" },
                ]}
              >
                <Input placeholder="john@example.com" />
              </Form.Item>

              <Form.Item
                name="phone"
                label="Phone Number"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input placeholder="+94 300000000" />
              </Form.Item>

              <Form.Item
                name="address"
                label="Street Address"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input placeholder="123 Main Street" />
              </Form.Item>

              <Row gutter={[16, 0]}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="city"
                    label="City"
                    rules={[{ required: true, message: "Required" }]}
                  >
                    <Input placeholder="Colombo" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="postalCode"
                    label="Postal Code"
                    rules={[{ required: true, message: "Required" }]}
                  >
                    <Input placeholder="10500" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="country"
                label="Country"
                initialValue="Sri Lanka"
                rules={[{ required: true, message: "Required" }]}
              >
                <Select>
                  <Option value="Sri Lanka">Sri Lanka</Option>
                  <Option value="India">India</Option>
                  <Option value="UK">UK</Option>
                  <Option value="USA">USA</Option>
                </Select>
              </Form.Item>
            </Card>

            <Card
              title={<span><CreditCardOutlined style={{ marginRight: 8 }} />Payment Details</span>}
              style={{ marginBottom: 16 }}
            >
              <Form.Item
                name="cardName"
                label="Name on Card"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input placeholder="John Doe" />
              </Form.Item>

              <Form.Item
                name="cardNumber"
                label="Card Number"
                rules={[
                  { required: true, message: "Required" },
                  { pattern: /^\d{16}$/, message: "Must be 16 digits" },
                ]}
              >
                <Input placeholder="1234567890123456" maxLength={16} />
              </Form.Item>

              <Row gutter={[16, 0]}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="expiryDate"
                    label="Expiry Date"
                    rules={[
                      { required: true, message: "Required" },
                      { pattern: /^(0[1-9]|1[0-2])\/\d{2}$/, message: "Format: MM/YY" },
                    ]}
                  >
                    <Input placeholder="MM/YY" maxLength={5} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="cvv"
                    label="CVV"
                    rules={[
                      { required: true, message: "Required" },
                      { pattern: /^\d{3,4}$/, message: "3 or 4 digits" },
                    ]}
                  >
                    <Input placeholder="123" maxLength={4} />
                  </Form.Item>
                </Col>
              </Row>
            </Card>
          </Col>

          {/* RIGHT — order summary */}
          <Col xs={24} md={8}>
            <Card title="Order Summary" style={{ position: "sticky", top: 24 }}>
              <Text type="secondary">
                Review your order before placing it.
              </Text>

              <Divider />

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <Text>Subtotal</Text>
                <Text>₨{total.toLocaleString()}</Text>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <Text>Shipping</Text>
                <Text type="secondary">Calculated at delivery</Text>
              </div>

              <Divider />

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <Text strong>Total</Text>
                <Text strong>₨{total.toLocaleString()}</Text>
              </div>

              <Button
                type="primary"
                htmlType="submit"
                block
                loading={submitting}
                style={{ marginBottom: 8 }}
              >
                Place Order
              </Button>

              <Button block onClick={onBack}>
                Back to Cart
              </Button>
            </Card>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default Checkout;