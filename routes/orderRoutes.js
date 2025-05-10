// routes/orderRoutes.js
import express from 'express';
import { 
  createOrder,
  getSellerOrders,
  getBuyerOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getAllOrders
} from '../controllers/orderController.js';
import { auth } from '../middlewares/auth.js';


// Create a new order (buyer creates an order)
router.post('/', auth, createOrder);
import { getSellerOrders , getAllOrders } from '../controllers/orderController.js';

const router = express.Router();

// GET /api/orders/seller/680becbed8e2df4e5773466c

router.get('/', getAllOrders); 
router.get('/seller/:sellerId', getSellerOrders);

// Get all orders (admin use)
router.get('/', auth, getAllOrders);

// Get orders for the currently authenticated seller
router.get('/seller', auth, getSellerOrders);

// Get orders for the currently authenticated buyer
router.get('/buyer', auth, getBuyerOrders);

// Retrieve a single order by its ID
router.get('/:orderId', auth, getOrderById);

// Update the status of an order (seller/admin)
router.put('/:orderId/status', auth, updateOrderStatus);

// Cancel an order (only if its status is 'Pending')
router.delete('/:orderId/cancel', auth, cancelOrder);

export default router;
