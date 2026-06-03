import { useNavigate } from "react-router-dom";
import { Button, Form, Input, InputNumber, message } from "antd";
import ProductService from "../services/ProductService";
import logger from "../utils/logger";

// This component handles adding a new product (supplier flow)
const AddProduct = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [msg, contextHolder] = message.useMessage();

  const handleSubmit = async (values) => {
    try {
      await ProductService.addProduct(values);
      msg.success("Product submitted for approval");
      form.resetFields();
      navigate("/");
    } catch (e) {
      logger.error("Failed to add product", e);
      msg.error("Failed to submit product");
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 600 }}>
      {contextHolder}
      <h2>Add New Product</h2>

      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item name="name" label="Product Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="description" label="Description" rules={[{ required: true }]}>
          <Input.TextArea rows={3} />
        </Form.Item>

        <Form.Item name="price" label="Price (₨)" rules={[{ required: true }]}>
          <InputNumber min={0} style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="imageUrl" label="Image URL">
          <Input />
        </Form.Item>

        <Form.Item name="category" label="Category">
          <Input />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Submit for Approval
        </Button>

        <Button style={{ marginLeft: 10 }} onClick={() => navigate(-1)}>
          Cancel
        </Button>
      </Form>
    </div>
  );
};

export default AddProduct;