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

/**
 * Get orders for the currently authenticated buyer.
 */
export const getBuyerOrders = async (req, res) => {
  try {
    const buyerId = req.user._id;
    const orders = await Order.find({ user: buyerId })
      .populate('user', 'name email')
      .populate('items.product', 'name price images')
      .populate('items.seller', 'name email');

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error("Error getting buyer orders:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * Retrieve a single order by its ID.
 */
export const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ success: false, message: "Invalid order ID" });
    }
    const order = await Order.findById(orderId)
      .populate('user', 'name email')
      .populate('items.product', 'name price images')
      .populate('items.seller', 'name email');

    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    
    res.status(200).json({ success: true, data: order });
  } catch (error) {
    console.error("Error retrieving order:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * Update the status of an order.
 */
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ success: false, message: "Invalid order ID" });
    }
    const validStatuses = ['Pending', 'Paid', 'Shipped', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }
    const order = await Order.findByIdAndUpdate(orderId, { status }, { new: true })
      .populate('user', 'name email')
      .populate('items.product', 'name price images')
      .populate('items.seller', 'name email');

    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    
    res.status(200).json({ success: true, data: order, message: "Order status updated" });
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * Cancel an order.
 */
export const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid order ID" 
      });
    }
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ 
        success: false, 
        message: "Order not found" 
      });
    }

    // Only allow cancellation if the order is still pending
    if (order.status !== 'Pending') {
      return res.status(400).json({ 
        success: false, 
        message: "Only pending orders can be cancelled" 
      });
    }
    
    order.status = 'Cancelled';
    await order.save();

    await order.populate('user', 'name email')
               .populate('items.product', 'name price images')
               .populate('items.seller', 'name email');

    res.status(200).json({ 
      success: true, 
      data: order, 
      message: "Order cancelled" 
    });
  } catch (error) {
    console.error("Error cancelling order:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

/**
 * Retrieve all orders.
 * For admin use.
 */
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('items.product', 'name price images')
      .populate('items.seller', 'name email');

    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    console.error("Error retrieving all orders:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
