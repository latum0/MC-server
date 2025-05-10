// routes/productRoutes.js
import express from "express";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  getProductsBySeller,
  updateProduct,
} from "../controllers/productController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/seller", auth, getProductsBySeller); // Protected route for seller products
router.get("/:id", getProductById);
router.post("/", auth, createProduct);
router.put("/:id", auth, updateProduct);
router.delete("/:id", auth, deleteProduct);

export default router;
