import axios from "axios";
import config from "../config.json";
import logger from "../utils/logger";

const API_BASE_URL = config.API_BASE_URL;

const getAuthHeaders = () => {
  // ✅ Auth bypass on BFF handles auth — these headers are optional
  // but we send them if available for when real auth is re-enabled
  const token =
    sessionStorage.getItem("authToken") ||
    localStorage.getItem("authToken");
  const userData =
    sessionStorage.getItem("userData") ||
    localStorage.getItem("userData");

  let headers = {};

  if (token) headers.Authorization = `Bearer ${token}`;

  if (userData) {
    try {
      const user = JSON.parse(userData);
      const userId = user.userId || user.cognitoId || user.sub;
      if (userId) headers["X-User-ID"] = String(userId);
    } catch (e) {
      logger.error("Failed to parse user data:", e);
    }
  }

  return headers;
};

export const getCartItems = async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/carts`, {
      headers: getAuthHeaders(),
    });
    const raw = res.data?.data || res.data || [];
    // ✅ Filter out corrupted rows with zero or negative quantities
    return Array.isArray(raw) ? raw.filter((item) => item.quantity > 0) : [];
  } catch (err) {
    logger.error("[cart.service] getCartItems failed", err);
    throw err;
  }
};

export const updateCartItem = async (id, payload) => {
  try {
    const res = await axios.put(`${API_BASE_URL}/carts/${id}`, payload, {
      headers: getAuthHeaders(),
    });
    return res.data?.data || res.data || payload;
  } catch (err) {
    logger.error("[cart.service] updateCartItem failed", err);
    throw err;
  }
};

export const deleteCartItem = async (id) => {
  try {
    const res = await axios.delete(`${API_BASE_URL}/carts/${id}`, {
      headers: getAuthHeaders(),
    });
    return res.data;
  } catch (err) {
    logger.error("[cart.service] deleteCartItem failed", err);
    throw err;
  }
};

export const getAllProducts = async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/products`);
    const raw = res.data?.data || res.data || [];
    return Array.isArray(raw) ? raw : [];
  } catch (err) {
    logger.error("[cart.service] getAllProducts failed", err);
    throw err;
  }
};