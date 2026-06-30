import express from "express";
import {
  getProducts,
  getProductById,
  getCategories,
} from "../controllers/productController.js";

const router = express.Router();

// Browsing products is public (like Flipkart — you can look before logging in).
router.get("/", getProducts);
router.get("/meta/categories", getCategories);
router.get("/:id", getProductById);

export default router;
