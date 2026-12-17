import express from "express";
import userRoutes from "./user.js";
import { getFarms, createFarm, deleteFarm } from "../controllers/farmController.js";
import { getCrops, createCrop, deleteCrop } from "../controllers/cropController.js";
import { getProducts, createProduct } from "../controllers/productController.js";
import { getMyBookings, createBooking } from "../controllers/bookingController.js";
import { getAdminStats } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use("/users", userRoutes);

// Farms
router.get("/farms", protect, getFarms);
router.post("/farms", protect, createFarm);
router.delete("/farms/:id", protect, deleteFarm);

// Crops
router.get("/crops", protect, getCrops);
router.post("/crops", protect, createCrop);
router.delete("/crops/:id", protect, deleteCrop);

// Products
router.get("/products", getProducts);
router.post("/products", protect, adminOnly, createProduct);

// Bookings
router.get("/bookings", protect, getMyBookings);
router.post("/bookings", protect, createBooking);

// Admin analytics
router.get("/admin/stats", protect, adminOnly, getAdminStats);

export default router;
