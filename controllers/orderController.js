// controllers/orderController.js
import mongoose from 'mongoose';
import Order from '../models/Order.js';

/**
 * Create a new order.
 * Expected req.body:
 * {
 *   items: [
 *     { product: "productId", seller: "sellerId", quantity: Number, priceAtPurchase: Number },
 *     ...
 *   ]
 * }
 * The buyer is taken from req.user._id (set by your auth middleware).
 */
export const createOrder = async (req, res) => {
  try {
    const { items } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order must contain at least one item"
      });
    }

    // Calculate the total amount: for each item multiply quantity by priceAtPurchase
    let totalAmount = 0;
    items.forEach(item => {
      totalAmount += item.quantity * item.priceAtPurchase;
    });

    // The buyer comes from the auth middleware (req.user._id)
    const buyerId = req.user._id;
    const orderData = {
      user: buyerId,
      items,
      totalAmount
    };

    const order = await Order.create(orderData);
    // Populate necessary fields for the response
    await order.populate('user', 'name email')
               .populate('items.product', 'name price images')
               .populate('items.seller', 'name email');

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

/**
 * Get orders for the currently authenticated seller.
 * Uses req.user._id (set by auth middleware) instead of a URL parameter.
 */
export const getSellerOrders = async (req, res) => {
  try {
    const sellerId = req.user._id;
    if (!mongoose.Types.ObjectId.isValid(sellerId)) {
      return res.status(400).json({ 
        success: false,
        message: "Invalid seller ID" 
      });
    }

    // Find orders that include items sold by this seller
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
    console.error("Error getting seller orders:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// orderController.js
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .populate('items.product', 'name price images')
      .populate('items.seller', 'name email');

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders // Envoie directement les commandes
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};
