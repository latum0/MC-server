// cartController.js
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

export const addToCart = async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const userId = req.user?.id || '65d5f8a1e3f7a8c1f0d3f7a8'; // Temporary hardcoded user

  try {
    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    let cart = await Cart.findOne({ user: userId }).populate('items.product');

    if (!cart) {
      // Create new cart
      cart = new Cart({
        user: userId,
        items: [{ product: productId, quantity }]
      });
    } else {
      // Check if product already in cart
      const existingItem = cart.items.find(item => 
        item.product._id.toString() === productId
      );

      if (existingItem) {
        // Update quantity
        existingItem.quantity += quantity;
      } else {
        // Add new item
        cart.items.push({ product: productId, quantity });
      }
    }

    await cart.save();
    await cart.populate('items.product', 'title price imageUrls');
    
    res.status(200).json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const getCart = async (req, res) => {
  const userId = req.user?.id || '65d5f8a1e3f7a8c1f0d3f7a8'; // Temporary hardcoded user

  try {
    const cart = await Cart.findOne({ user: userId })
      .populate('items.product', 'title price imageUrls');
    
    if (!cart) {
      return res.status(200).json({ items: [] });
    }

    res.status(200).json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const removeFromCart = async (req, res) => {
  const { productId } = req.body;
  const userId = req.user?.id || '65d5f8a1e3f7a8c1f0d3f7a8'; // Temporary hardcoded user

  try {
    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );

    await cart.save();
    await cart.populate('items.product', 'title price imageUrls');
    
    res.status(200).json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};