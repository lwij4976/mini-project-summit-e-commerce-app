import { useState, useEffect } from "react";
import {
  Card, Row, Col, Tag, Button, message, Empty, Spin,
} from "antd";
import {
  ShoppingCartOutlined, HeartOutlined, HeartFilled,
  EyeOutlined, CheckOutlined, PlusOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import ProductService from "../services/ProductService";
import CartButton from "../components/CartButton";
import logger from "../utils/logger";
import "../styles/product.css";

const Product = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState(new Set());
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [msg, contextHolder] = message.useMessage();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const productsData = await ProductService.getApprovedProducts();
        setProducts(productsData || []);
      } catch (e) {
        logger.error("Error loading products", e);
      } finally {
        setLoading(false);
      }
    };

    const authData = sessionStorage.getItem("userData");
    if (authData) {
      try {
        const user = JSON.parse(authData);
        setIsAdmin(user.role?.toLowerCase() === "admin");
      } catch {}
    }

    loadData();
  }, []);

  const addToCart = async (productId) => {
    try {
      await ProductService.addToCart({ productId, quantity: 1 });
      msg.success("Added to cart");
    } catch (e) {
      logger.error("Add to cart failed", e);
      msg.error("Failed to add to cart");
    }
  };

  const toggleFavorite = (productId) => {
    const newFavs = new Set(favorites);
    newFavs.has(productId) ? newFavs.delete(productId) : newFavs.add(productId);
    setFavorites(newFavs);
  };

  const handleApproveProduct = async (productId) => {
    try {
      await ProductService.approveProduct(productId);
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, status: "ACTIVE" } : p))
      );
      msg.success("Product approved");
    } catch (e) {
      logger.error("Approve failed", e);
      msg.error("Failed to approve product");
    }
  };

  const handleViewProduct = (productId) => {
    navigate(`/products/${productId}`);
  };

  const filteredProducts = products.filter((p) => {
    const visibilityMatch = isAdmin || p.status === "ACTIVE";
    const categoryMatch =
      selectedCategory === "all" || p.category === selectedCategory;
    return visibilityMatch && categoryMatch;
  });

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: 40 }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!filteredProducts.length) {
    return (
      <>
        {contextHolder}
        <CartButton /> {/* ✅ show even on empty state */}
        <div style={{ padding: 24 }}>
          <Button
            icon={<PlusOutlined />}
            onClick={() => navigate("/add-product")}
            style={{ marginBottom: 16 }}
          >
            Add Product
          </Button>
          <Empty description="No products available" />
        </div>
      </>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      {contextHolder}
      <CartButton /> {/* ✅ fixed position top-right, always visible */}

      <Button
        icon={<PlusOutlined />}
        onClick={() => navigate("/add-product")}
        style={{ marginBottom: 16 }}
      >
        Add Product
      </Button>

      <Row gutter={[16, 16]}>
        {filteredProducts.map((p) => (
          <Col xs={24} sm={12} md={8} lg={6} key={p.id}>
            <Card
              hoverable
              cover={
                <div
                  style={{ position: "relative" }}
                  onClick={() => handleViewProduct(p.id)}
                >
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    style={{ width: "100%", height: 200, objectFit: "cover" }}
                  />
                  <Tag
                    color={p.status === "ACTIVE" ? "green" : "orange"}
                    style={{ position: "absolute", top: 8, right: 8 }}
                  >
                    {p.status}
                  </Tag>
                </div>
              }
              actions={[
                favorites.has(p.id) ? (
                  <HeartFilled style={{ color: "red" }} onClick={() => toggleFavorite(p.id)} />
                ) : (
                  <HeartOutlined onClick={() => toggleFavorite(p.id)} />
                ),
                <EyeOutlined onClick={() => handleViewProduct(p.id)} />,
                isAdmin && p.status === "PENDING" ? (
                  <CheckOutlined onClick={() => handleApproveProduct(p.id)} />
                ) : (
                  <ShoppingCartOutlined onClick={() => addToCart(p.id)} />
                ),
              ]}
            >
              <Card.Meta
                title={p.name}
                description={
                  <>
                    {p.description}
                    <br />₨{p.price?.toLocaleString() || 0}
                  </>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Product;