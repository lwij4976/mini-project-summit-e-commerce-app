import express from "express";
import {
  getCartItems,
  addCartItem,
  deleteCartItem,
  updateCartItem,
  getCartByUserId,
} from "../controller/cart.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

// ✅ Specific routes MUST come before parameterised /:id routes
// otherwise Express matches /user/:userId as /:id
router.route("/user/:userId").get(authMiddleware.validateToken, getCartByUserId);

router.route("/").get(authMiddleware.validateToken, getCartItems);
router.route("/").post(authMiddleware.validateToken, addCartItem);

router.route("/:id").delete(authMiddleware.validateToken, deleteCartItem);
router.route("/:id").put(authMiddleware.validateToken, updateCartItem); // ✅ added

export default router;