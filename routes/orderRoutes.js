const router = require('express').Router();
const auth = require('../middlewares/auth');
const {
  placeOrder,
  getOrders,
  getOrderById
} = require('../controllers/orderController');

router.post('/', auth, placeOrder);
router.get('/', auth, getOrders);
router.get('/:id', auth, getOrderById);

module.exports = router;