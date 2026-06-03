import React, { useEffect, useState } from "react";
import { List, Avatar, Button, Typography, Card, message } from "antd";
import { PlusOutlined, MinusOutlined, DeleteOutlined } from "@ant-design/icons";
import {
  getCartItems,
  updateCartItem,
  deleteCartItem,
  getAllProducts,
} from "../services/cart.service";

const { Text } = Typography;

const CartList = () => {
  const [cartItems, setCartItems] = useState([]); // ✅ no hardcoded dummy data
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [msgApi, contextHolder] = message.useMessage();

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      setLoading(true);
      const items = await getCartItems();
      const allProducts = await getAllProducts();

      const productMap = {};
      allProducts.forEach((p) => {
        productMap[p.id] = p;
      });

      setProducts(productMap);
      setCartItems(items);
    } catch (err) {
      console.error("Failed to fetch cart items:", err);
      msgApi.error("Failed to load cart items");
    } finally {
      setLoading(false); // ✅ always clears loading
    }
  };

  const updateQuantity = async (cartId, newQty) => {
    if (newQty <= 0) return removeItem(cartId);
    try {
      const item = cartItems.find(
        (i) => i.cart_id === cartId || i.cartId === cartId
      );
      await updateCartItem(cartId, { ...item, quantity: newQty });
      setCartItems((prev) =>
        prev.map((i) =>
          i.cart_id === cartId || i.cartId === cartId
            ? { ...i, quantity: newQty }
            : i
        )
      );
    } catch (err) {
      console.error("Failed to update quantity:", err);
      msgApi.error("Failed to update item");
    }
  };

  const removeItem = async (cartId) => {
    try {
      await deleteCartItem(cartId);
      setCartItems((prev) =>
        prev.filter((i) => i.cart_id !== cartId && i.cartId !== cartId)
      );
      msgApi.success("Item removed");
    } catch (err) {
      console.error("Failed to remove item:", err);
      msgApi.error("Failed to remove item");
    }
  };

  if (loading) return <Card loading style={{ width: "100%" }} />;

  if (!cartItems.length) return <div>Your cart is empty</div>;

  return (
    <>
      {contextHolder}
      <List
        itemLayout="horizontal"
        dataSource={cartItems}
        renderItem={(item) => {
          const productId = item.product_id || item.productId;
          const product = products[productId];
          const cartId = item.cart_id || item.cartId;

          // ✅ Show fallback row instead of silently dropping the item
          if (!product) {
            return (
              <List.Item>
                <List.Item.Meta
                  title={<Text type="secondary">Unknown product (ID: {productId})</Text>}
                />
              </List.Item>
            );
          }

          return (
            <List.Item
              actions={[
                <Button
                  icon={<MinusOutlined />}
                  onClick={() => updateQuantity(cartId, item.quantity - 1)}
                />,
                <Text>Qty {item.quantity}</Text>,
                <Button
                  icon={<PlusOutlined />}
                  onClick={() => updateQuantity(cartId, item.quantity + 1)}
                />,
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => removeItem(cartId)}
                >
                  Remove
                </Button>,
              ]}
            >
              <List.Item.Meta
                avatar={
                  <Avatar
                    shape="square"
                    size={64}
                    src={
                      product.imageUrl ||
                      product.image_url ||
                      "https://via.placeholder.com/150"
                    }
                  />
                }
                title={product.name}
                description={
                  <Text type="secondary">
                    ₨{product.price.toLocaleString()} each
                  </Text>
                }
              />
              <div style={{ fontWeight: 700 }}>
                ₨{(product.price * item.quantity).toLocaleString()}
              </div>
            </List.Item>
          );
        }}
      />
    </>
  );
};

export default CartList;