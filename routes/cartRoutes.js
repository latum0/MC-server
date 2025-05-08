// routes/cartRoutes.js
import express from 'express';
import auth from '../middlewares/auth.js';
import * as cartCtrl from '../controllers/cartController.js';

const router = express.Router();

router.post('/', auth, cartCtrl.addToCart);     // ✅ Function reference
router.get('/', auth, cartCtrl.getCart);        // ✅ Function reference
router.delete('/', auth, cartCtrl.removeFromCart); // ✅ Function reference

export default router;