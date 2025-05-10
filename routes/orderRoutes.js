import express from 'express';
import { auth } from '../middlewares/auth.js';
import { 
  createOrder,
  getSellerOrders,
  getBuyerOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getAllOrders
} from '../controllers/orderController.js';

const router = express.Router();

// Buyer creates an order
router.post('/', auth, createOrder);

// For admin to retrieve all orders
router.get('/', auth, getAllOrders);

// Get orders for the currently authenticated seller
router.get('/seller', auth, getSellerOrders);

// Alternatively, if a seller ID is provided in URL
router.get('/seller/:sellerId', getSellerOrders);

// Get orders for the currently authenticated buyer
router.get('/buyer', auth, getBuyerOrders);

// Retrieve a single order by its ID
router.get('/:orderId', auth, getOrderById);

// Update the status of an order (seller/admin)
router.put('/:orderId/status', auth, updateOrderStatus);

// Cancel an order (only if its status is 'Pending')
router.delete('/:orderId/cancel', auth, cancelOrder);

export default router;
