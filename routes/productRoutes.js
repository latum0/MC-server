import express from 'express';
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  getProductsBySeller,
  updateProduct
} from '../controllers/productController.js';

const router = express.Router();

// Get all products (with optional category filter)
router.get('/', getProducts);

// Get products by seller ID
router.get('/seller/:sellerId', getProductsBySeller);

// Get single product by ID
router.get('/:id', getProductById);

// Create new product
router.post('/', createProduct);

// Update product
router.put('/:id', updateProduct);

// Delete product
router.delete('/:id', deleteProduct);

export default router;