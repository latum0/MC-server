// routes/productRoutes.js

import express from 'express';

// ✅ Make sure these imports match exactly what's exported
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  getProductsBySeller,
  updateProduct
} from '../controllers/productController.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/seller/:sellerId', getProductsBySeller); // Will be updated later
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;