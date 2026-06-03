import express from "express";
const router = express.Router();
import authMiddleware from "../middleware/auth.middleware.js";
import userController from "../controller/user.controller.js";

router.get("/:email", authMiddleware.validateToken, userController.getUserByEmail);
router.post("/", userController.createUser);
router.put("/:email/login", authMiddleware.validateToken, userController.updateLastLogin);

export default router;