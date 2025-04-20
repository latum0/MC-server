const router = require('express').Router();
const auth = require('../middlewares/auth');
const { 
  addToCart,
  getCart,
  removeFromCart
} = require('../controllers/cartController');

// Protected routes
router.post('/', auth, addToCart);
router.get('/', auth, getCart);
router.delete('/', auth, removeFromCart);

module.exports = router;