import express from 'express';
import { getSellerOrders } from '../controllers/orderController.js';

const router = express.Router();

// GET /api/orders/seller/680becbed8e2df4e5773466c
router.get('/seller/:sellerId', getSellerOrders);

export default router;