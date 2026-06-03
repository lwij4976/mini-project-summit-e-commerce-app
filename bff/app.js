import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import productRoutes from "./route/product.route.js";
import cartRoutes from "./route/cart.route.js";
import authRoutes from "./route/auth.route.js";
import userRoutes from "./route/user.route.js";

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

//health check
app.get("/health", (req, res) => {
  res.send("BFF is running");
});

//routes
app.use("/bff/api/v1/products", productRoutes);
app.use("/bff/api/v1/carts", cartRoutes);
app.use("/bff/api/v1/auth", authRoutes);
app.use("/bff/api/v1/users", userRoutes);

//error handler
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(err.status || 500).json({
    errorMessage: err.message,
    errorCode: err.errorCode || "INTERNAL_SERVER_ERROR",
    status: err.status || 500
  });
});

export default app;