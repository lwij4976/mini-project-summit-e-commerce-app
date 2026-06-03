import express from "express";
const router = express.Router();
import authController from "../controller/auth.controller.js";

router.post("/signup", authController.signUp);
router.post("/signin", authController.signIn);
router.post("/verify-email", authController.verifyEmail);
router.post("/refresh-token", authController.refreshToken);
router.post("/forgot-password", authController.forgotPassword);
router.post("/confirm-forgot-password", authController.confirmForgotPassword);
export default router;