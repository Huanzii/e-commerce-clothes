import exprees from "express";
import authRoutes from "./authRoute.js";
import userRoutes from "./userRoute.js";
import productRoutes from "./productRoute.js";
import cartRoutes from "./cartRoute.js";
import orderRoutes from "./orderRoute.js";
import reviewRoutes from "./reviewRoute.js";
import adminUserRoutes from "./adminUserRoute.js";
import { protectedRoute } from "../middlewares/authMiddleware.js";

const router = (app) => {
  app.use("/api/auth", authRoutes);
  app.use("/api/products", productRoutes); // public
  app.use("/api/reviews", reviewRoutes); // GET public, POST protected

  app.use(protectedRoute);
  app.use("/api/users", userRoutes);
  app.use("/api/users/admin", adminUserRoutes);

  app.use("/api/cart", cartRoutes);
  app.use("/api/orders", orderRoutes);
};

export default router;
