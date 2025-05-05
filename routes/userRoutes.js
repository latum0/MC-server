import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Get all sellers
router.get('/sellers', async (req, res) => {
  try {
    const sellers = await User.find({ role: 'seller' }).select('-passwordHash');
    res.json({
      success: true,
      count: sellers.length,
      data: sellers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

export default router;