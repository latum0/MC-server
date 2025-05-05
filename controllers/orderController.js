import Order from '../models/Order.js';

// Get orders for specific seller
export const getSellerOrders = async (req, res) => {
  try {
    const { sellerId } = req.params;

    const orders = await Order.find({ 'items.seller': sellerId })
      .populate('user', 'name email')
      .populate('items.product', 'name price images')
      .populate('items.seller', 'name email');

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};