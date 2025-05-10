// routes/cartRoutes.js
import express from 'express';
import { auth } from '../middlewares/auth.js';  // ensure this middleware correctly sets req.user
import * as cartCtrl from '../controllers/cartController.js';

const router = express.Router();

// Route to add an item to the cart
router.post('/', auth, cartCtrl.addToCart);     

// Route to get the current user's cart
router.get('/', auth, cartCtrl.getCart);        

// Route to remove an item from the cart; expects productId in the body
router.delete('/', auth, cartCtrl.removeFromCart); 

export default router;
