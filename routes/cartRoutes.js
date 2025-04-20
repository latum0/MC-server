// cartRoutes.js
import express from 'express';
import auth from '../middlewares/auth.js';
import { addToCart, getCart, removeFromCart } from '../controllers/cartController.js';

const router = express.Router();

// Protected routes
router.post('/', auth, addToCart);
router.get('/', auth, getCart);
router.delete('/', auth, removeFromCart);

export default router;