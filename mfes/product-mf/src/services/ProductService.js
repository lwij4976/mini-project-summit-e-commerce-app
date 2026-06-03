import axios from "axios";
import config from "../config.json";
import logger from "../utils/logger";

const API = axios.create({
  baseURL: config.API_BASE_URL,
});

API.interceptors.request.use(
  (reqConfig) => {
    const token =
      sessionStorage.getItem("authToken") ||
      localStorage.getItem("authToken") ||
      localStorage.getItem("jwt");
    if (token) {
      reqConfig.headers.Authorization = `Bearer ${token}`;
    }

    const userData =
      sessionStorage.getItem("userData") ||
      localStorage.getItem("userData");
    if (userData) {
      try {
        const user = JSON.parse(userData);
        const userId = user.userId || user.cognitoId || user.sub;
        if (userId) reqConfig.headers["X-User-ID"] = String(userId);
      } catch {}
    }

    return reqConfig;
  },
  (error) => Promise.reject(error)
);

const ProductService = {
  getApprovedProducts: async () => {
    try {
      const res = await API.get("/products");
      return res.data.data;
    } catch (error) {
      logger.error("Failed to fetch products", error);
      throw error;
    }
  },

  searchProducts: async (name) => {
    try {
      const res = await API.get(`/products/search?name=${encodeURIComponent(name)}`);
      return res.data.data;
    } catch (error) {
      logger.error("Search failed", error);
      throw error;
    }
  },

  getProductById: async (id) => {
    try {
      const res = await API.get(`/products/${id}`);
      return res.data.data;
    } catch (error) {
      logger.error("Failed to fetch product details", error);
      throw error;
    }
  },

  addProduct: async (product) => {
    try {
      const res = await API.post("/products", product);
      return res.data.data;
    } catch (error) {
      logger.error("Failed to add product", error);
      throw error;
    }
  },

  addToCart: async ({ productId, quantity }) => {
    try {
      const res = await API.post("/carts", {
        product_id: productId,
        quantity,
      });

      // ✅ After adding, dispatch count update so CartButton updates immediately
      const updated = await ProductService.getCartItems();
      const count = Array.isArray(updated)
        ? updated.filter((i) => i.quantity > 0).reduce((sum, i) => sum + i.quantity, 0)
        : 0;
      window.dispatchEvent(
        new CustomEvent("cart:count-changed", { detail: { count } })
      );

      return res.data.data;
    } catch (error) {
      logger.error("Failed to add to cart", error);
      throw error;
    }
  },

  // ✅ New — fetch cart items for count display in CartButton
  getCartItems: async () => {
    try {
      const res = await API.get("/carts");
      const raw = res.data?.data || res.data || [];
      return Array.isArray(raw) ? raw : [];
    } catch (error) {
      logger.error("Failed to fetch cart items", error);
      return []; // ✅ Return empty array, don't throw — CartButton handles gracefully
    }
  },

  approveProduct: async (id) => {
    try {
      const res = await API.put(`/products/${id}/approve`);
      return res.data.data;
    } catch (error) {
      logger.error("Failed to approve product", error);
      throw error;
    }
  },

  rejectProduct: async (id) => {
    try {
      const res = await API.put(`/products/${id}/reject`);
      return res.data.data;
    } catch (error) {
      logger.error("Failed to reject product", error);
      throw error;
    }
  },
};

export default ProductService;