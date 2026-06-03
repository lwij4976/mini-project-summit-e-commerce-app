import express from "express";
import {
  getProducts,
  createProduct,
  getProduct,
  updateProduct,
  updateProductStatus,
  getCategories,
  deleteProduct,
} from "../controller/product.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router
  .route("/")
  .get(getProducts)
  .post(authMiddleware.validateToken, createProduct);

router.route("/categories").get(getCategories);

router
  .route("/:id")
  .get(getProduct)
  .put(authMiddleware.validateToken, updateProduct)
  .delete(authMiddleware.validateToken, deleteProduct)
  .patch(authMiddleware.validateToken, updateProductStatus);

export default router;