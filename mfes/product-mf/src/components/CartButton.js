import { useEffect, useState } from "react";
import { Badge, Button } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";
import ProductService from "../services/ProductService";

const CartButton = () => {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // ✅ Fetch initial cart count on mount
    const loadCartCount = async () => {
      try {
        const data = await ProductService.getCartItems();
        const count = Array.isArray(data)
          ? data.filter((i) => i.quantity > 0).reduce((sum, i) => sum + i.quantity, 0)
          : 0;
        setCartCount(count);
      } catch {
        setCartCount(0);
      }
    };

    loadCartCount();

    // ✅ Listen for cart updates dispatched by cart MFE or addToCart calls
    const handleCartUpdate = (e) => {
      setCartCount(e.detail?.count ?? 0);
    };

    window.addEventListener("cart:count-changed", handleCartUpdate);
    return () => window.removeEventListener("cart:count-changed", handleCartUpdate);
  }, []);

  return (
    <div style={{ position: "fixed", top: 16, right: 24, zIndex: 1000 }}>
      <Badge
        count={cartCount}
        showZero
        // ✅ Empty cart = grey badge, items in cart = red badge
        style={{
          backgroundColor: cartCount > 0 ? "#ff4d4f" : "#d9d9d9",
        }}
      >
        <Button
          type={cartCount > 0 ? "primary" : "default"}
          icon={<ShoppingCartOutlined />}
          size="large"
          onClick={() => (window.location.href = "http://localhost:3002")}
          title="Go to cart"
        >
          {cartCount > 0 ? "View Cart" : "Cart"}
        </Button>
      </Badge>
    </div>
  );
};

export default CartButton;
