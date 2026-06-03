import { useState, useEffect } from "react";
import { List, Avatar, Button, Typography, Card, message, Empty, Row, Col, Tag } from "antd";
import { PlusOutlined, MinusOutlined, DeleteOutlined, ShoppingCartOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import {
  getCartItems,
  updateCartItem,
  deleteCartItem,
  getAllProducts,
} from "../services/cart.service";
import Checkout from "./Checkout";
import "../styles/cart.css";

const { Title, Text } = Typography;

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [msgApi, contextHolder] = message.useMessage();

  const dispatchCartCount = (count) => {
    try {
      window.dispatchEvent(new CustomEvent("cart:count-changed", { detail: { count } }));
    } catch {}
  };

  const computeCount = (items) => items.reduce((sum, it) => sum + (it.quantity || 0), 0);

  useEffect(() => { fetchCartItems(); }, []);

  const fetchCartItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const cartData = await getCartItems();
      const allProducts = await getAllProducts();
      const productsMap = {};
      allProducts.forEach((p) => { productsMap[p.id] = p; });
      setProducts(productsMap);
      setCartItems(cartData);
      dispatchCartCount(computeCount(cartData));
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Failed to load cart items");
    } finally {
      setLoading(false);
    }
  };

  const updateCartItemQuantity = async (cartId, newQuantity) => {
    if (newQuantity <= 0) return removeCartItem(cartId);
    try {
      const cartItem = cartItems.find((i) => i.cart_id === cartId || i.cartId === cartId);
      await updateCartItem(cartId, { ...cartItem, quantity: newQuantity });
      setCartItems((items) => {
        const updated = items.map((i) =>
          i.cart_id === cartId || i.cartId === cartId ? { ...i, quantity: newQuantity } : i
        );
        dispatchCartCount(computeCount(updated));
        return updated;
      });
    } catch (e) {
      msgApi.error("Failed to update item");
    }
  };

  const removeCartItem = async (cartId) => {
    try {
      await deleteCartItem(cartId);
      setCartItems((items) => {
        const updated = items.filter((i) => i.cart_id !== cartId && i.cartId !== cartId);
        dispatchCartCount(computeCount(updated));
        return updated;
      });
      msgApi.success("Item removed");
    } catch (e) {
      msgApi.error("Failed to remove item");
    }
  };

  const getTotal = () => cartItems.reduce((total, item) => {
    const product = products[item.product_id || item.productId];
    return total + (product ? product.price * item.quantity : 0);
  }, 0);

  if (showCheckout) return <Checkout total={getTotal()} onBack={() => setShowCheckout(false)} />;

  if (loading) return (
    <div className="cart-loading">
      <div className="cart-loading-spinner" />
    </div>
  );

  if (error) return (
    <div className="cart-page">
      <div className="cart-error">
        <p>{error}</p>
        <button className="cart-retry-btn" onClick={fetchCartItems}>Retry</button>
      </div>
    </div>
  );

  if (!cartItems.length) return (
    <div className="cart-page">
      <div className="cart-empty">
        <ShoppingCartOutlined className="cart-empty-icon" />
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <button
          className="cart-browse-btn"
          onClick={() => (window.location.href = "/products")}
        >
          Browse Products
        </button>
      </div>
    </div>
  );

  return (
    <div className="cart-page">
      {contextHolder}

      {/* Page header */}
      <div className="cart-header">
        <div className="cart-header-inner">
          <div className="cart-title-wrap">
            <h1 className="cart-title">Shopping Cart</h1>
            <span className="cart-count-badge">{cartItems.length} item{cartItems.length !== 1 ? "s" : ""}</span>
          </div>
          <button
            className="cart-continue-btn"
            onClick={() => (window.location.href = "/products")}
          >
            <ArrowLeftOutlined style={{ marginRight: 6 }} />
            Continue Shopping
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="cart-body">
        {/* Cart items */}
        <div className="cart-items-wrap">
          {cartItems.map((item) => {
            const productId = item.product_id || item.productId;
            const cartId = item.cart_id || item.cartId;
            const product = products[productId];

            if (!product) return (
              <div key={cartId} className="cart-item cart-item-missing">
                <Text type="secondary">Product not found <Tag color="red">ID: {productId}</Tag></Text>
                <button className="cart-remove-btn" onClick={() => removeCartItem(cartId)}>
                  <DeleteOutlined /> Remove
                </button>
              </div>
            );

            return (
              <div key={cartId} className="cart-item">
                <img
                  className="cart-item-img"
                  src={product.imageUrl || product.image_url || "https://via.placeholder.com/100"}
                  alt={product.name}
                />
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{product.name}</h3>
                  <p className="cart-item-price">₨{product.price.toLocaleString()} each</p>
                </div>
                <div className="cart-item-qty">
                  <button className="qty-btn" onClick={() => updateCartItemQuantity(cartId, item.quantity - 1)}>
                    <MinusOutlined />
                  </button>
                  <span className="qty-val">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateCartItemQuantity(cartId, item.quantity + 1)}>
                    <PlusOutlined />
                  </button>
                </div>
                <div className="cart-item-subtotal">
                  ₨{(product.price * item.quantity).toLocaleString()}
                </div>
                <button className="cart-remove-btn" onClick={() => removeCartItem(cartId)}>
                  <DeleteOutlined />
                </button>
              </div>
            );
          })}
        </div>

        {/* Order summary */}
        <div className="cart-summary">
          <h2 className="summary-title">Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₨{getTotal().toLocaleString()}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span className="summary-muted">Calculated at checkout</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>₨{getTotal().toLocaleString()}</span>
          </div>

          <button className="checkout-btn" onClick={() => setShowCheckout(true)}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;