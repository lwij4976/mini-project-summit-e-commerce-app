import { useState, useEffect } from "react";
import {
  Card, Row, Col, Button, Rate, Tag,
  Image, InputNumber, message, Spin, Alert,
} from "antd";
import { ShoppingCartOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useParams, useNavigate } from "react-router-dom";
import ProductService from "../services/ProductService";
import CartButton from "../components/CartButton";
import logger from "../utils/logger";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [msg, contextHolder] = message.useMessage();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await ProductService.getProductById(id);
        setProduct(data);
      } catch (err) {
        logger.error("Error loading product", err);
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    if (id) loadProduct();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await ProductService.addToCart({ productId: product.id, quantity });
      msg.success("Added to cart");
    } catch (err) {
      logger.error("Add to cart failed", err);
      msg.error("Failed to add to cart");
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: 40 }}>
        <Spin size="large" />
      </div>
    );
  }

  if (error || !product) {
    return <Alert message="Error" description={error} type="error" />;
  }

  return (
    <div style={{ padding: 24 }}>
      {contextHolder}
      <CartButton /> {/* ✅ visible on product detail page too */}

      <Row gutter={32}>
        <Col md={12}>
          <Card>
            <Image width="100%" src={product.imageUrl} alt={product.name} />
          </Card>
        </Col>

        <Col md={12}>
          <h1>{product.name}</h1>

          <Tag color={product.status === "ACTIVE" ? "green" : "red"}>
            {product.status}
          </Tag>

          {product.rating != null && <Rate disabled value={product.rating} />}

          <h2>₨{product.price?.toLocaleString() || 0}</h2>

          <p>{product.description}</p>

          <InputNumber min={1} value={quantity} onChange={setQuantity} />

          <div style={{ marginTop: 16 }}>
            <Button
              type="primary"
              icon={<ShoppingCartOutlined />}
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>

            <Button
              style={{ marginLeft: 10 }}
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default ProductDetails;
