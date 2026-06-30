import express from "express";
import { createOrder, getMyOrders } from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Both routes require login — you can't check out or see orders as a guest.
router.post("/", protect, createOrder);
router.get("/mine", protect, getMyOrders);

export default router;
